import { useEffect, useLayoutEffect, useRef, useState, type PointerEvent } from 'react'
import { fetchHistory, hasHistory, historyRanges, type HistoryPoint, type HistoryRange } from '../api/history'
import { formatNumber, type CurrencyCode } from '../data/rates'

interface Props {
  base: CurrencyCode
  quote: CurrencyCode
}

type Status = 'loading' | 'ready' | 'error' | 'none'

function shortDate(date: string, range: HistoryRange) {
  const d = new Date(`${date}T12:00:00`)
  return d.toLocaleDateString('en-US', range === '1Y' || range === '6M'
    ? { month: 'short', day: 'numeric', year: '2-digit' }
    : { month: 'short', day: 'numeric' })
}

// Turns history into chart coordinates (in %). Drawing itself is done in CSS (trends.css):
// the component only passes coordinates to CSS custom properties.
function toCssShapes(points: HistoryPoint[]) {
  const values = points.map((p) => p.value)
  const min = Math.min(...values)
  const max = Math.max(...values)
  const spread = max - min || 1
  const coords = points.map((p, i) => ({
    x: (i / (points.length - 1)) * 100,
    y: 12 + (1 - (p.value - min) / spread) * 76,
  }))
  const f = (n: number) => n.toFixed(2)
  const top = coords.map((c) => `${f(c.x)}% calc(${f(c.y)}% - 1.5px)`)
  const bottom = [...coords].reverse().map((c) => `${f(c.x)}% calc(${f(c.y)}% + 1.5px)`)
  return {
    coords,
    area: `polygon(0% 100%, ${coords.map((c) => `${f(c.x)}% ${f(c.y)}%`).join(', ')}, 100% 100%)`,
    line: `polygon(${[...top, ...bottom].join(', ')})`,
    min,
    max,
  }
}

function RateChart({ base, quote }: Props) {
  const [range, setRange] = useState<HistoryRange>('1M')
  const [reload, setReload] = useState(0)
  const [result, setResult] = useState<{ key: string; points: HistoryPoint[]; error: boolean } | null>(null)
  const [hover, setHover] = useState<{ key: string; index: number } | null>(null)
  const chartRef = useRef<HTMLDivElement>(null)

  const available = hasHistory(base, quote)
  const requestKey = `${base}-${quote}-${range}-${reload}`

  useEffect(() => {
    if (!available) return
    const controller = new AbortController()
    fetchHistory(base, quote, range, controller.signal)
      .then((data) => setResult({ key: requestKey, points: data, error: false }))
      .catch(() => {
        if (!controller.signal.aborted) setResult({ key: requestKey, points: [], error: true })
      })
    return () => controller.abort()
  }, [base, quote, range, available, requestKey])

  let status: Status = 'loading'
  if (!available) status = 'none'
  else if (result?.key === requestKey) status = result.error ? 'error' : 'ready'

  const points = status === 'ready' && result ? result.points : []
  const ready = points.length > 1
  const shapes = ready ? toCssShapes(points) : null
  const activeIndex = hover?.key === requestKey ? hover.index : points.length - 1
  const active = ready ? points[activeIndex] : null

  // Pass coordinates to CSS
  useLayoutEffect(() => {
    const el = chartRef.current
    if (!el || !shapes) return
    const c = shapes.coords[activeIndex]
    el.style.setProperty('--area', shapes.area)
    el.style.setProperty('--line', shapes.line)
    el.style.setProperty('--point-x', `${c.x}%`)
    el.style.setProperty('--point-y', `${c.y}%`)
  })

  const handleMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!ready) return
    const rect = e.currentTarget.getBoundingClientRect()
    const ratio = Math.min(Math.max((e.clientX - rect.left) / rect.width, 0), 1)
    setHover({ key: requestKey, index: Math.round(ratio * (points.length - 1)) })
  }

  const first = ready ? points[0].value : 0
  const last = ready ? points[points.length - 1].value : 0
  const change = ready ? (last / first - 1) * 100 : 0

  let chartState = 'chart--loading'
  if (status === 'none' || status === 'error') chartState = 'chart--empty'
  else if (ready) chartState = 'chart--ready'

  return (
    <div className="trends__chart-area">
      <div className="trends__chart-top">
        <div className="trends__current">
          <span className="trends__pair">
            {base} → {quote}
          </span>
          {ready && (
            <>
              <span className="trends__last">{formatNumber(last, 4)}</span>
              <span className={change >= 0 ? 'trends__change trends__change--up' : 'trends__change trends__change--down'}>
                {change >= 0 ? '+' : '−'}
                {Math.abs(change).toFixed(2)}% · {range}
              </span>
            </>
          )}
        </div>
        <div className="trends__ranges" role="tablist" aria-label="Chart period">
          {historyRanges.map((r) => (
            <button
              key={r}
              type="button"
              role="tab"
              aria-selected={r === range}
              className={r === range ? 'trends__range trends__range--active' : 'trends__range'}
              onClick={() => setRange(r)}
            >
              {r}
            </button>
          ))}
        </div>
      </div>

      <div
        ref={chartRef}
        className={`chart ${chartState}`}
        role="img"
        aria-label={
          ready
            ? `${base} to ${quote} for ${range}: from ${formatNumber(first, 4)} to ${formatNumber(last, 4)}`
            : `${base} to ${quote} chart`
        }
        onPointerMove={handleMove}
        onPointerLeave={() => setHover(null)}
      >
        {ready && shapes && active && (
          <>
            <span key={`${base}${quote}${range}-area`} className="chart__area" aria-hidden="true" />
            <span key={`${base}${quote}${range}-line`} className="chart__line" aria-hidden="true" />
            <span className="chart__label chart__label--max">{formatNumber(shapes.max, 4)}</span>
            <span className="chart__label chart__label--min">{formatNumber(shapes.min, 4)}</span>
            <span className="chart__label chart__label--start">{shortDate(points[0].date, range)}</span>
            <span className="chart__label chart__label--end">{shortDate(points[points.length - 1].date, range)}</span>
            <span className="chart__guide" aria-hidden="true" />
            <span className="chart__point" aria-hidden="true" />
            <span className="chart__tooltip">
              {shortDate(active.date, range)} · {formatNumber(active.value, 4)}
            </span>
          </>
        )}

        {available && status === 'error' && (
          <p className="chart__message">
            Could not load history.{' '}
            <button type="button" className="chart__retry" onClick={() => setReload((n) => n + 1)}>
              Retry
            </button>
          </p>
        )}

        {!available && (
          <p className="chart__message">
            History for {base} / {quote} is not available yet.
            <span className="badge-soon">Coming soon</span>
          </p>
        )}
      </div>

      <p className="trends__source">Daily rates · European Central Bank via Frankfurter</p>
    </div>
  )
}

export default RateChart
