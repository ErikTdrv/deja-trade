import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { TradeEmbedding } from './trade-embedding.entity';
import { Repository } from 'typeorm';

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
}
