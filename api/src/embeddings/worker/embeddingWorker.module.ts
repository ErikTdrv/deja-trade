import { Module } from '@nestjs/common';
import { KafkaModule } from '../../kafka/kafka.module';
import { TradesModule } from '../../trades/trades.module';
import { EmbeddingsModule } from '../embeddings.module';
import { EmbeddingWorker } from './embeddingWorker.service';
import { TranslatorModule } from '../../translator/translator.module';

@Module({
  imports: [EmbeddingsModule, KafkaModule, TradesModule, TranslatorModule],
  providers: [EmbeddingWorker],
})
export class EmbeddingWorkerModule {}
