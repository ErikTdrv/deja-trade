import { Module } from '@nestjs/common';
import { TradeAnalysesController } from './trade-analyses.controller';
import { TradeAnalysesService } from './trade-analyses.service';
import { EmbeddingsModule } from 'src/embeddings/embeddings.module';

@Module({
  imports: [EmbeddingsModule],
  controllers: [TradeAnalysesController],
  providers: [TradeAnalysesService],
})
export class TradeAnalysesModule {}
