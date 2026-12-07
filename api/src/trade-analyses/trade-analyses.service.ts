import { Injectable, NotImplementedException } from '@nestjs/common';
import type { CreateTradeAnalysisDto } from './dto/create-trade-analysis.dto';
import type { TradeAnalysisResponseDto } from './dto/trade-analysis-response.dto';

@Injectable()
export class TradeAnalysesService {
  analyze(
    userId: string,
    dto: CreateTradeAnalysisDto,
  ): Promise<TradeAnalysisResponseDto> {
    throw new NotImplementedException();
  }
}
