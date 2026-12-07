import { useState, type FormEvent } from 'react'
import {
  createTradeAnalysis,
  type TradeAnalysisResponse,
  type TradeDirection,
  type TradeStats,
} from './api'
import './App.css'

const INSTRUMENTS = ['EURUSD', 'GBPUSD', 'XAUUSD', 'NAS100', 'US30']

const percent = (value: number | null) =>
  value === null ? '—' : `${Math.round(value * 100)}%`
const rMultiple = (value: number | null) =>
  value === null ? '—' : `${value.toFixed(2)}R`

function StatsCard({ title, stats }: { title: string; stats: TradeStats }) {
  return (
    <div className="stat">
      <h3>{title}</h3>
      <p>{stats.count} trades</p>
      <p>Win rate {percent(stats.winRate)}</p>
      <p>Avg {rMultiple(stats.avgR)}</p>
    </div>
  )
}

export default function App() {
  const [instrument, setInstrument] = useState(INSTRUMENTS[0])
  const [direction, setDirection] = useState<TradeDirection>('BUY')
  const [description, setDescription] = useState('')
  const [result, setResult] = useState<TradeAnalysisResponse | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  async function handleSubmit(event: FormEvent) {
    event.preventDefault()
    setLoading(true)
    setError(null)
    try {
      setResult(await createTradeAnalysis({ instrument, direction, description }))
    } catch (e) {
      setResult(null)
      setError(e instanceof Error ? e.message : 'Something went wrong')
    } finally {
      setLoading(false)
    }
  }

  return (
    <main>
      <h1>Deja Trade</h1>
      <p className="subtitle">Describe the trade you're about to take.</p>

      <form onSubmit={handleSubmit}>
        <div className="row">
          <label>
            Instrument
            <select value={instrument} onChange={(e) => setInstrument(e.target.value)}>
              {INSTRUMENTS.map((i) => (
                <option key={i}>{i}</option>
              ))}
            </select>
          </label>
          <label>
            Direction
            <select
              value={direction}
              onChange={(e) => setDirection(e.target.value as TradeDirection)}
            >
              <option value="BUY">Long</option>
              <option value="SELL">Short</option>
            </select>
          </label>
        </div>
        <label>
          Why are you entering?
          <textarea
            rows={5}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Liquidity sweep below Asian low, BOS on M15, entry on FVG retest..."
          />
        </label>
        <button type="submit" disabled={loading || description.trim() === ''}>
          {loading ? 'Analyzing…' : 'Analyze'}
        </button>
      </form>

      {error && <p className="error">{error}</p>}

      {result && (
        <section>
          <h2>Analysis</h2>
          <p className="analysis">{result.analysis}</p>

          <div className="stats">
            <StatsCard title="All similar" stats={result.stats.overall} />
            <StatsCard title={`On ${instrument}`} stats={result.stats.sameInstrument} />
            <StatsCard
              title={direction === 'BUY' ? 'Longs' : 'Shorts'}
              stats={result.stats.sameDirection}
            />
          </div>

          <h2>Similar trades</h2>
          {result.similarTrades.length === 0 ? (
            <p>No similar trades found.</p>
          ) : (
            <table>
              <thead>
                <tr>
                  <th>#</th>
                  <th>Date</th>
                  <th>Instrument</th>
                  <th>Direction</th>
                  <th>Result</th>
                  <th>R</th>
                  <th>Similarity</th>
                  <th>Description</th>
                </tr>
              </thead>
              <tbody>
                {result.similarTrades.map((t) => (
                  <tr key={t.journalTradeId}>
                    <td>{t.journalTradeId}</td>
                    <td>{t.tradedAt.slice(0, 10)}</td>
                    <td>{t.instrument}</td>
                    <td>{t.direction === 'BUY' ? 'Long' : 'Short'}</td>
                    <td className={t.resultPct >= 0 ? 'win' : 'loss'}>{t.resultPct}%</td>
                    <td>{rMultiple(t.realizedR)}</td>
                    <td>{percent(t.similarity)}</td>
                    <td className="description">{t.description}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </section>
      )}
    </main>
  )
}
