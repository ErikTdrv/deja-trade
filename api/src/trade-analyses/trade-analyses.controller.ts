import { Body, Controller, Post } from '@nestjs/common';
import { CreateTradeAnalysisDto } from './dto/create-trade-analysis.dto';
import type { TradeAnalysisResponseDto } from './dto/trade-analysis-response.dto';
import { TradeAnalysesService } from './trade-analyses.service';

// TODO(auth): take the user from the authenticated request.
const DEV_USER_ID = '00000000-0000-0000-0000-000000000001';

@Controller({ path: 'trade-analyses', version: '1' })
export class TradeAnalysesController {
  constructor(private readonly tradeAnalysesService: TradeAnalysesService) {}

  @Post()
  create(
    @Body() dto: CreateTradeAnalysisDto,
  ): Promise<TradeAnalysisResponseDto> {
    return this.tradeAnalysesService.analyze(DEV_USER_ID, dto);
  }
}
