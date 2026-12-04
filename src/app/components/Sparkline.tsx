import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { fetchHistory, hasHistory, type HistoryPoint, type HistoryRange } from '../../shared/api/history'
import { toCssShapes } from '../../shared/chart'
import type { PairKey } from '../types'

interface Props {
  pair: PairKey
  range?: HistoryRange
  variant?: 'row' | 'card'
}

// Small trend line. Coordinates go to CSS custom properties, the drawing is in CSS (favourites.css).
function Sparkline({ pair, range = '1W', variant = 'row' }: Props) {
  const key = `${pair.base}-${pair.quote}-${range}`
  const [data, setData] = useState<{ key: string; points: HistoryPoint[] } | null>(null)
  const ref = useRef<HTMLSpanElement>(null)
  const available = hasHistory(pair.base, pair.quote)

  useEffect(() => {
    if (!available) return
    const controller = new AbortController()
    fetchHistory(pair.base, pair.quote, range, controller.signal)
      .then((points) => setData({ key, points }))
      .catch(() => {})
    return () => controller.abort()
  }, [pair.base, pair.quote, range, available, key])

  const points = data?.key === key ? data.points : null
  const up = points ? points[points.length - 1].value >= points[0].value : true

  useLayoutEffect(() => {
    if (!ref.current || !points) return
    ref.current.style.setProperty('--line', toCssShapes(points, variant === 'card' ? 2.5 : 2).line)
  })

  if (!available) return <span className={`spark spark--${variant} spark--none`}>no history</span>

  return (
    <span
      ref={ref}
      className={`spark spark--${variant} ${points ? (up ? 'spark--up' : 'spark--down') : 'spark--loading'}`}
      aria-hidden="true"
    />
  )
}

export default Sparkline
