import { useEffect, useLayoutEffect, useRef, useState, type PointerEvent } from 'react'
import { fetchHistory, hasHistory, historyRanges, type HistoryPoint, type HistoryRange } from '../../shared/api/history'
import { toCssShapes } from '../../shared/chart'
import { formatNumber } from '../../shared/data/rates'
import type { PairKey } from '../types'
import '../styles/chart.css'

interface Props {
  pair: PairKey
  onChangePair: () => void
}

const rangeLabel: Record<HistoryRange, string> = {
  '1W': 'past week',
  '1M': 'past month',
  '6M': 'past 6 months',
  '1Y': 'past year',
}

function shortDate(date: string) {
  return new Date(`${date}T12:00:00`).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
}

function ChartScreen({ pair, onChangePair }: Props) {
  const [range, setRange] = useState<HistoryRange>('1M')
  const [reload, setReload] = useState(0)
  const [result, setResult] = useState<{ key: string; points: HistoryPoint[]; error: boolean } | null>(null)
  const [hover, setHover] = useState<{ key: string; index: number } | null>(null)
  const chartRef = useRef<HTMLDivElement>(null)

  const available = hasHistory(pair.base, pair.quote)
  const key = `${pair.base}-${pair.quote}-${range}-${reload}`

  useEffect(() => {
    if (!available) return
    const controller = new AbortController()
    fetchHistory(pair.base, pair.quote, range, controller.signal)
      .then((points) => setResult({ key, points, error: false }))
      .catch(() => {
        if (!controller.signal.aborted) setResult({ key, points: [], error: true })
      })
    return () => controller.abort()
  }, [pair.base, pair.quote, range, available, key])

  const loaded = result?.key === key
  const points = loaded && !result.error ? result.points : []
  const ready = available && points.length > 1
  const shapes = ready ? toCssShapes(points, 3) : null
  const active = ready ? (hover?.key === key ? hover.index : points.length - 1) : 0

  useLayoutEffect(() => {
    const el = chartRef.current
    if (!el || !shapes) return
    const c = shapes.coords[active]
    el.style.setProperty('--area', shapes.area)
    el.style.setProperty('--line', shapes.line)
    el.style.setProperty('--point-x', `${c.x}%`)
    el.style.setProperty('--point-y', `${c.y}%`)
  })

  const handleMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!ready) return
    const rect = e.currentTarget.getBoundingClientRect()
    const ratio = Math.min(Math.max((e.clientX - rect.left) / rect.width, 0), 1)
    setHover({ key, index: Math.round(ratio * (points.length - 1)) })
  }

  const first = ready ? points[0].value : 0
  const last = ready ? points[points.length - 1].value : 0
  const change = ready ? (last / first - 1) * 100 : 0
  const values = points.map((p) => p.value)
  const average = values.length ? values.reduce((s, v) => s + v, 0) / values.length : 0

  let state = 'chart--loading'
  if (!available || (loaded && result.error)) state = 'chart--empty'
  else if (ready) state = 'chart--ready'

  return (
    <div className="chart-screen">
      <header className="screen-head">
        <h1 className="screen-head__title">Chart</h1>
        <button type="button" className="outline-button outline-button--pair" onClick={onChangePair}>
          {pair.base} → {pair.quote}
          <span className="icon icon--chevron" aria-hidden="true" />
        </button>
      </header>

      <div className="chart-screen__price">
        <span className="chart-screen__last">{ready ? formatNumber(last, 4) : '—'}</span>
        {ready && (
          <span className="chart-screen__meta">
            <span className={change >= 0 ? 'badge badge--up' : 'badge badge--down'}>
              {change >= 0 ? '▲ +' : '▼ −'}
              {Math.abs(change).toFixed(2)}%
            </span>
            {rangeLabel[range]}
          </span>
        )}
      </div>

      <div className="segmented" role="tablist" aria-label="Period">
        {historyRanges.map((r) => (
          <button
            key={r}
            type="button"
            role="tab"
            aria-selected={r === range}
            className={r === range ? 'segmented__item segmented__item--active' : 'segmented__item'}
            onClick={() => setRange(r)}
          >
            {r}
          </button>
        ))}
      </div>

      <div
        ref={chartRef}
        className={`app-chart ${state}`}
        role="img"
        aria-label={ready ? `${pair.base} to ${pair.quote}, ${rangeLabel[range]}: from ${formatNumber(first, 4)} to ${formatNumber(last, 4)}` : 'Chart'}
        onPointerDown={handleMove}
        onPointerMove={handleMove}
        onPointerLeave={() => setHover(null)}
      >
        {ready && shapes && (
          <>
            <span key={`${key}-a`} className="app-chart__area" aria-hidden="true" />
            <span key={`${key}-l`} className="app-chart__line" aria-hidden="true" />
            <span className="app-chart__guide" aria-hidden="true" />
            <span className="app-chart__point" aria-hidden="true" />
            <span className="app-chart__tooltip">
              {shortDate(points[active].date)} · {formatNumber(points[active].value, 4)}
            </span>
            <span className="app-chart__date app-chart__date--start">{shortDate(points[0].date)}</span>
            <span className="app-chart__date app-chart__date--end">{shortDate(points[points.length - 1].date)}</span>
          </>
        )}
        {available && loaded && result.error && (
          <p className="app-chart__message">
            Could not load history.{' '}
            <button type="button" className="text-button" onClick={() => setReload(reload + 1)}>
              Retry
            </button>
          </p>
        )}
        {!available && (
          <p className="app-chart__message">
            History for {pair.base} / {pair.quote} is not available yet.
            <span className="soon-badge">Coming soon</span>
          </p>
        )}
      </div>

      {ready && shapes && (
        <dl className="chart-screen__stats">
          <div>
            <dt>High</dt>
            <dd>{formatNumber(shapes.max, 4)}</dd>
          </div>
          <div>
            <dt>Low</dt>
            <dd>{formatNumber(shapes.min, 4)}</dd>
          </div>
          <div>
            <dt>Average</dt>
            <dd>{formatNumber(average, 4)}</dd>
          </div>
        </dl>
      )}

      <p className="chart-screen__note">Daily rates · European Central Bank via Frankfurter. Touch and drag to see any day.</p>
    </div>
  )
}

export default ChartScreen
