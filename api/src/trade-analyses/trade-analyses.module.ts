import { Module } from '@nestjs/common';
import { TradeAnalysesController } from './trade-analyses.controller';
import { TradeAnalysesService } from './trade-analyses.service';

@Module({
  controllers: [TradeAnalysesController],
  providers: [TradeAnalysesService],
})
export class TradeAnalysesModule {}
