import type { TradeDirection } from '../../trades/trade.entity';

export interface SimilarTradeDto {
  journalTradeId: number;
  tradedAt: string;
  instrument: string;
  direction: TradeDirection;
  resultPct: number;
  realizedR: number | null;
  description: string;
  similarity: number;
}

export interface TradeStatsDto {
  count: number;
  winRate: number | null;
  avgR: number | null;
}

export interface TradeAnalysisResponseDto {
  analysis: string;
  stats: {
    overall: TradeStatsDto;
    sameInstrument: TradeStatsDto;
    sameDirection: TradeStatsDto;
  };
  similarTrades: SimilarTradeDto[];
}
