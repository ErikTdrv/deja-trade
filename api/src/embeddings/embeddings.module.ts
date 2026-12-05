import { Module } from '@nestjs/common';
import { EmbeddingProvider } from './embedding-provider';
import { OpenAIEmbeddingProvider } from './openai-embedding-provider';
import { TypeOrmModule } from '@nestjs/typeorm';
import { TradeEmbedding } from './trade-embedding.entity';
import { TradeEmbeddingService } from './trade-embedding.service';

@Module({
  imports: [TypeOrmModule.forFeature([TradeEmbedding])],
  providers: [
    { provide: EmbeddingProvider, useClass: OpenAIEmbeddingProvider },
    TradeEmbeddingService,
  ],
  exports: [EmbeddingProvider, TradeEmbeddingService],
})
export class EmbeddingsModule {}
