import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { TradeEmbedding } from './trade-embedding.entity';
import { Repository } from 'typeorm';
import { Trade } from 'src/trades/trade.entity';

export type SimilarTradeRow = Pick<
  Trade,
  | 'journalTradeId'
  | 'tradedAt'
  | 'instrument'
  | 'direction'
  | 'resultPct'
  | 'realizedR'
  | 'description'
> & { similarity: number };

@Injectable()
export class TradeEmbeddingService {
  constructor(
    @InjectRepository(TradeEmbedding)
    private readonly tradeEmbeddingRepository: Repository<TradeEmbedding>,
  ) {}

  async saveMany(
    embeddings: { tradeId: string; embedding: number[] }[],
    model: string,
  ): Promise<void> {
    if (embeddings.length === 0) return;
    const embeddingsWithModel = embeddings.map((embedding) => ({
      ...embedding,
      model,
    }));
    await this.tradeEmbeddingRepository
      .createQueryBuilder()
      .insert()
      .values(embeddingsWithModel)
      .orIgnore()
      .execute();
  }

  async findSimilar(
    userId: string,
    vector: number[],
    model: string,
    limit: number,
  ): Promise<SimilarTradeRow[]> {
    return this.tradeEmbeddingRepository
      .createQueryBuilder('te')
      .select('t.journalTradeId', 'journalTradeId')
      .addSelect('t.tradedAt', 'tradedAt')
      .addSelect('t.instrument', 'instrument')
      .addSelect('t.direction', 'direction')
      .addSelect('t.resultPct', 'resultPct')
      .addSelect('t.realizedR', 'realizedR')
      .addSelect('t.description', 'description')
      .addSelect('1 - (te.embedding <=> CAST(:vector AS vector))', 'similarity')
      .innerJoin(Trade, 't', 'te.tradeId = t.id')
      .where('t.userId = :userId', { userId })
      .andWhere('te.model = :model', { model })
      .orderBy('te.embedding <=> CAST(:vector AS vector)')
      .limit(limit)
      .setParameter('vector', JSON.stringify(vector))
      .getRawMany<SimilarTradeRow>();
  }
}

