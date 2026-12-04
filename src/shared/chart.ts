import type { HistoryPoint } from './api/history'

// Turns history into chart coordinates (in %). Drawing itself is done in CSS (site: trends.css, app: chart.css):
// the component only passes coordinates to CSS custom properties.
export function toCssShapes(points: HistoryPoint[], lineWidth = 3) {
  const values = points.map((p) => p.value)
  const min = Math.min(...values)
  const max = Math.max(...values)
  const spread = max - min || 1
  const coords = points.map((p, i) => ({
    x: (i / (points.length - 1)) * 100,
    y: 12 + (1 - (p.value - min) / spread) * 76,
  }))
  const f = (n: number) => n.toFixed(2)
  const half = lineWidth / 2
  const top = coords.map((c) => `${f(c.x)}% calc(${f(c.y)}% - ${half}px)`)
  const bottom = [...coords].reverse().map((c) => `${f(c.x)}% calc(${f(c.y)}% + ${half}px)`)
  return {
    coords,
    area: `polygon(0% 100%, ${coords.map((c) => `${f(c.x)}% ${f(c.y)}%`).join(', ')}, 100% 100%)`,
    line: `polygon(${[...top, ...bottom].join(', ')})`,
    min,
    max,
  }
}
