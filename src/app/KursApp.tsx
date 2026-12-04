import { useEffect, useState } from 'react'
import RatesProvider from '../shared/context/RatesProvider'
import type { CurrencyCode } from '../shared/data/rates'
import CurrencyPicker from './components/CurrencyPicker'
import TabBar from './components/TabBar'
import ChartScreen from './screens/ChartScreen'
import ConvertScreen from './screens/ConvertScreen'
import FavouritesScreen from './screens/FavouritesScreen'
import { useSaved } from './storage'
import type { PairKey, PickerTarget, Tab } from './types'

const defaultFavourites: PairKey[] = [
  { base: 'USD', quote: 'EUR' },
  { base: 'EUR', quote: 'DKK' },
  { base: 'USD', quote: 'UAH' },
  { base: 'GBP', quote: 'USD' },
  { base: 'USD', quote: 'JPY' },
]

type Theme = 'light' | 'dark'

function systemTheme(): Theme {
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

function KursApp() {
  const [tab, setTab] = useState<Tab>('convert')
  const [theme, setTheme] = useSaved<Theme>('kurs-app-theme', systemTheme())
  const [pair, setPair] = useSaved<PairKey>('kurs-app-pair', { base: 'USD', quote: 'EUR' })
  const [amount, setAmount] = useSaved('kurs-app-amount', '100')
  const [favourites, setFavourites] = useSaved<PairKey[]>('kurs-app-favourites', defaultFavourites)
  const [chartPair, setChartPair] = useSaved<PairKey>('kurs-app-chart', { base: 'USD', quote: 'EUR' })
  const [picker, setPicker] = useState<PickerTarget | null>(null)

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'dark' ? '#0b1511' : '#0d5c3c')
  }, [theme])

  const openChart = (p: PairKey) => {
    setChartPair(p)
    setTab('chart')
  }

  const handlePick = (code: CurrencyCode) => {
    if (!picker) return
    if (picker.kind === 'from') {
      setPair({ ...pair, base: code })
      setPicker(null)
    } else if (picker.kind === 'to') {
      setPair({ ...pair, quote: code })
      setPicker(null)
    } else if (!picker.base) {
      setPicker({ ...picker, base: code }) // step 2: choose the second currency
    } else {
      const next = { base: picker.base, quote: code }
      if (picker.purpose === 'chart') setChartPair(next)
      else if (!favourites.some((f) => f.base === next.base && f.quote === next.quote)) {
        setFavourites([...favourites, next])
      }
      setPicker(null)
    }
  }

  let pickerTitle = 'Choose currency'
  let pickerSelected: CurrencyCode | undefined
  if (picker?.kind === 'from') {
    pickerTitle = 'You send'
    pickerSelected = pair.base
  } else if (picker?.kind === 'to') {
    pickerTitle = 'You get'
    pickerSelected = pair.quote
  } else if (picker?.kind === 'pair') {
    const what = picker.purpose === 'chart' ? 'Chart' : 'New pair'
    pickerTitle = picker.base ? `${what}: ${picker.base} → ?` : `${what}: from`
  }

  return (
    <RatesProvider>
      <div className="kurs-app">
        <main className="kurs-app__screen">
          {tab === 'convert' && (
            <ConvertScreen
              pair={pair}
              amount={amount}
              favourites={favourites}
              theme={theme}
              onAmount={setAmount}
              onSwap={() => setPair({ base: pair.quote, quote: pair.base })}
              onPick={(kind) => setPicker({ kind })}
              onToggleTheme={() => setTheme(theme === 'light' ? 'dark' : 'light')}
              onOpenFavourites={() => setTab('favourites')}
              onOpenChart={openChart}
            />
          )}
          {tab === 'favourites' && (
            <FavouritesScreen
              favourites={favourites}
              onChange={setFavourites}
              onAdd={() => setPicker({ kind: 'pair', purpose: 'favourite' })}
              onOpenChart={openChart}
            />
          )}
          {tab === 'chart' && (
            <ChartScreen pair={chartPair} onChangePair={() => setPicker({ kind: 'pair', purpose: 'chart' })} />
          )}
        </main>

        <TabBar tab={tab} onChange={setTab} />

        {picker && (
          <CurrencyPicker
            key={picker.kind === 'pair' ? `pair-${picker.base ?? ''}` : picker.kind}
            title={pickerTitle}
            selected={pickerSelected}
            exclude={picker.kind === 'pair' ? picker.base : undefined}
            onSelect={handlePick}
            onClose={() => setPicker(null)}
          />
        )}
      </div>
    </RatesProvider>
  )
}

export default KursApp
