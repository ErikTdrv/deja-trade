import { Transform } from 'class-transformer';
import { IsIn, IsNotEmpty, IsString, MaxLength } from 'class-validator';
import type { TradeDirection } from '../../trades/trade.entity';

const trim = ({ value }: { value: unknown }) =>
  typeof value === 'string' ? value.trim() : value;

export class CreateTradeAnalysisDto {
  @Transform(({ value }: { value: unknown }) =>
    typeof value === 'string' ? value.trim().toUpperCase() : value,
  )
  @IsString()
  @IsNotEmpty()
  instrument: string;

  @IsIn(['BUY', 'SELL'])
  direction: TradeDirection;

  @Transform(trim)
  @IsString()
  @IsNotEmpty()
  @MaxLength(4000)
  description: string;
}
