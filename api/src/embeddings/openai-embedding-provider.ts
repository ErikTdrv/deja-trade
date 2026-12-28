import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import OpenAI from 'openai';
import { Env } from '../config/env';
import { EmbeddingProvider } from './embedding-provider';

@Injectable()
export class OpenAIEmbeddingProvider extends EmbeddingProvider {
  private static readonly MAX_INPUTS_PER_REQUEST = 2048;

  readonly model = 'text-embedding-3-small';
  private readonly client: OpenAI;

  constructor(config: ConfigService<Env, true>) {
    super();
    this.client = new OpenAI({
      apiKey: config.get('OPENAI_API_KEY', { infer: true }),
    });
  }

  async bulkEmbed(texts: string[]): Promise<number[][]> {
    const max = OpenAIEmbeddingProvider.MAX_INPUTS_PER_REQUEST;
    const embeddings: number[][] = [];

    for (let i = 0; i < texts.length; i += max) {
      const chunk = texts.slice(i, i + max);
      const response = await this.client.embeddings.create({
        model: this.model,
        input: chunk,
        dimensions: 1536
      });
      const ordered = [...response.data].sort((a, b) => a.index - b.index);
      embeddings.push(...ordered.map((item) => item.embedding));
    }


    return embeddings;
  }
}
