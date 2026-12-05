import { Module } from '@nestjs/common';
import { KafkaModule } from '../../kafka/kafka.module';
import { TradesModule } from '../../trades/trades.module';
import { EmbeddingsModule } from '../embeddings.module';
import { EmbeddingWorker } from './embeddingWorker.service';

@Module({
  imports: [EmbeddingsModule, KafkaModule, TradesModule],
  providers: [EmbeddingWorker],
})
export class EmbeddingWorkerModule {}
