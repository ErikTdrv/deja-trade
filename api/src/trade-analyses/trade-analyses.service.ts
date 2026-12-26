import { Injectable } from '@nestjs/common';
import { EmbeddingProvider } from '../embeddings/embedding-provider';
import {
  type SimilarTradeRow,
  TradeEmbeddingService,
} from '../embeddings/trade-embedding.service';
import type { CreateTradeAnalysisDto } from './dto/create-trade-analysis.dto';
import type {
  SimilarTradeDto,
  TradeAnalysisResponseDto,
  TradeStatsDto,
} from './dto/trade-analysis-response.dto';

@Injectable()
export class TradeAnalysesService {
  constructor(
    private readonly embeddingService: EmbeddingProvider,
    private readonly tradeEmbeddingService: TradeEmbeddingService
  ) {}
  async analyze(
    userId: string,
    dto: CreateTradeAnalysisDto,
  ): Promise<TradeAnalysisResponseDto> {
    // 1. Embed the description
    const { description, instrument, direction } = dto;
    const [embedding] = await this.embeddingService.bulkEmbed([description]);
    // 2. Filter user embeddings by userId, model and do similarity search
    const similarTrades = await this.tradeEmbeddingService.findSimilar(userId, embedding, this.embeddingService.model, 40)
    // 3. Take similar trades(minimum similarity 0.60, limit of trades 15), compute stats
    // 4. Pass data to an LLM
    // 5. Return response to the FE
    return {
      analysis: '',
      stats: {
        overall: EMPTY_STATS,
        sameInstrument: EMPTY_STATS,
        sameDirection: EMPTY_STATS,
      },
      similarTrades: similarTrades.map(toSimilarTradeDto),
    };
  }
}

const EMPTY_STATS: TradeStatsDto = { count: 0, winRate: null, avgR: null };

function toSimilarTradeDto(row: SimilarTradeRow): SimilarTradeDto {
  return {
    journalTradeId: row.journalTradeId,
    tradedAt: row.tradedAt.toISOString(),
    instrument: row.instrument,
    direction: row.direction,
    resultPct: Number(row.resultPct),
    realizedR: row.realizedR === null ? null : Number(row.realizedR),
    description: row.description ?? '',
    similarity: row.similarity,
  };
}
