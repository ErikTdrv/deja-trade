import { Injectable, NotImplementedException } from '@nestjs/common';
import type { CreateTradeAnalysisDto } from './dto/create-trade-analysis.dto';
import type { TradeAnalysisResponseDto } from './dto/trade-analysis-response.dto';
import { EmbeddingProvider } from 'src/embeddings/embedding-provider';

@Injectable()
export class TradeAnalysesService {

  constructor(private readonly embeddingService: EmbeddingProvider) {}
  analyze(
    userId: string,
    dto: CreateTradeAnalysisDto,
  ): Promise<TradeAnalysisResponseDto> {
    // 1. Embed the description
    // 2. Filter user embeddings by userId, model and do similarity search
    // 3. Take similar trades(minimum similarity 0.60, limit of trades 15), compute stats
    // 4. Pass data to an LLM
    // 5. Return response to the FE
    throw new NotImplementedException();
  }
}
