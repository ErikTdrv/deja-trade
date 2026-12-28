import { KafkaJS } from '@confluentinc/kafka-javascript';
import { Injectable, OnApplicationBootstrap } from '@nestjs/common';
import { EventEnvelope } from '../../kafka/event-envelope';
import { KafkaService } from '../../kafka/kafka.service';
import { TOPICS } from '../../kafka/topics';
import {
  TRADE_CREATED,
  TradeCreatedPayload,
} from '../../trades/trade-created.event';
import { Trade } from '../../trades/trade.entity';
import { TradesService } from '../../trades/trades.service';
import { EmbeddingProvider } from '../embedding-provider';
import { TradeEmbeddingService } from '../trade-embedding.service';
import { Translator } from '../../translator/translator';

@Injectable()
export class EmbeddingWorker implements OnApplicationBootstrap {
  constructor(
    private readonly kafkaService: KafkaService,
    private readonly tradesService: TradesService,
    private readonly embeddingProviderService: EmbeddingProvider,
    private readonly tradeEmbeddingService: TradeEmbeddingService,
    private readonly translator: Translator,
  ) {}

  async onApplicationBootstrap() {
    const consumer = this.kafkaService.createConsumer('embedding-worker');
    await consumer.connect();
    await consumer.subscribe({ topics: [TOPICS.TRADES_CREATED] });
    await consumer.run({
      eachBatch: (payload) => this.handleBatch(payload),
    });
  }

  async handleBatch({ batch }: KafkaJS.EachBatchPayload) {
    const tradeIds: string[] = [];

    for (const message of batch.messages) {
      const event = JSON.parse(
        message.value!.toString(),
      ) as EventEnvelope<TradeCreatedPayload>;
      if (event.eventType !== TRADE_CREATED) continue;
      tradeIds.push(event.payload.tradeId);
    }
    if (!tradeIds.length) return;
    const trades = await this.tradesService.findByIds(tradeIds);
    const embeddableTrades = trades.filter(
      (trade): trade is Trade & { description: string } =>
        trade.description !== null && trade.description.trim() !== '',
    );
    if (!embeddableTrades.length) return;

    const translatedEmbeddableTrades = await this.translator.bulkTranslate(
      embeddableTrades.map((trade) => ({
        id: trade.id,
        description: trade.description,
      })),
    );

    const vectors = await this.embeddingProviderService.bulkEmbed(
      translatedEmbeddableTrades.map((trade) => trade.description),
    );

    await this.tradeEmbeddingService.saveMany(
      translatedEmbeddableTrades.map((trade, i) => ({
        tradeId: trade.id,
        embedding: vectors[i],
      })),
      this.embeddingProviderService.model,
    );
  }
}
