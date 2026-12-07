export type TradeDirection = 'BUY' | 'SELL'

export interface CreateTradeAnalysisRequest {
  instrument: string
  direction: TradeDirection
  description: string
}

export interface SimilarTrade {
  journalTradeId: number
  tradedAt: string
  instrument: string
  direction: TradeDirection
  resultPct: number
  realizedR: number | null
  description: string
  similarity: number
}

export interface TradeStats {
  count: number
  winRate: number | null
  avgR: number | null
}

export interface TradeAnalysisResponse {
  analysis: string
  stats: {
    overall: TradeStats
    sameInstrument: TradeStats
    sameDirection: TradeStats
  }
  similarTrades: SimilarTrade[]
}

export async function createTradeAnalysis(
  request: CreateTradeAnalysisRequest,
): Promise<TradeAnalysisResponse> {
  const response = await fetch('/v1/trade-analyses', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(request),
  })
  if (!response.ok) {
    const body = (await response.json().catch(() => null)) as {
      message?: string | string[]
    } | null
    const message = Array.isArray(body?.message)
      ? body.message.join(', ')
      : (body?.message ?? `Request failed (${response.status})`)
    throw new Error(message)
  }
  return (await response.json()) as TradeAnalysisResponse
}
