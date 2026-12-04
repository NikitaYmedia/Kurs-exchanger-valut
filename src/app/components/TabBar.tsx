import type { Tab } from '../types'

interface Props {
  tab: Tab
  onChange: (tab: Tab) => void
}

const tabs: { id: Tab; label: string; icon: string }[] = [
  { id: 'convert', label: 'Convert', icon: 'convert' },
  { id: 'favourites', label: 'Favourites', icon: 'star' },
  { id: 'chart', label: 'Chart', icon: 'chart' },
]

function TabBar({ tab, onChange }: Props) {
  return (
    <nav className="tabbar" aria-label="App">
      {tabs.map((t) => (
        <button
          key={t.id}
          type="button"
          className={t.id === tab ? 'tabbar__item tabbar__item--active' : 'tabbar__item'}
          aria-current={t.id === tab ? 'page' : undefined}
          onClick={() => onChange(t.id)}
        >
          <span className="tabbar__pill">
            <span className={`icon icon--${t.id === tab && t.icon === 'star' ? 'star-filled' : t.icon}`} aria-hidden="true" />
          </span>
          {t.label}
        </button>
      ))}
      <span className="tabbar__item tabbar__item--soon" aria-label="Alerts — coming soon">
        <span className="tabbar__pill">
          <span className="icon icon--bell" aria-hidden="true" />
          <span className="tabbar__soon">Soon</span>
        </span>
        Alerts
      </span>
    </nav>
  )
}

export default TabBar
