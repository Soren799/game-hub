import { StrictMode, useEffect, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { ArrowUpRight, ChevronLeft, ChevronRight, Clock3, Dices, Gamepad2, Heart,
  LayoutGrid, List, Search, SearchX, Sparkles, X } from 'lucide-react'
import { categories, cover, featured, games, type Category, type Game } from './data/games'
import './style.css'

const tabs = [
  { label: '游戏大厅', icon: Gamepad2 },
  { label: '我的收藏', icon: Heart },
  { label: '最近浏览', icon: Clock3 }
]
function useHistoryList(key: string) {
  const [ids, setIds] = useState<string[]>(() => {
    try {
      const stored = JSON.parse(localStorage.getItem(key) || '[]')
      return Array.isArray(stored) ? stored.filter(id => games.some(g => g.id === id)) : []
    } catch { return [] }
  })
  useEffect(() => {
    try { localStorage.setItem(key, JSON.stringify(ids)) } catch { /* 私密模式下只保留本次记录 */ }
  }, [ids, key])
  return [ids, setIds] as const
}

function Details({ game, saved, toggle, close }: {
  game: Game, saved: boolean, toggle: () => void, close: () => void
}) {
  const dialog = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const element = dialog.current!
    element.showModal()
    return () => element.close()
  }, [])
  return <dialog ref={dialog} aria-labelledby="detail-title" onCancel={close}
    onClick={e => { if (e.target === dialog.current) close() }}>
    <article>
      <img className={'art ' + game.id} src={cover(game)} alt="" />
      <button className="circle close" onClick={close} aria-label="关闭详情"><X /></button>
      <div className="p-6 sm:p-8">
        <div className="flex items-center gap-3"><h2 id="detail-title">{game.title}</h2>
          <span className="tag">{game.category}</span>
        </div>
        <p className="summary">{game.description}</p>
        <div className="flex items-center justify-between gap-2">
          {game.url ? <a className="primary" href={game.url}>开始游戏<ArrowUpRight /></a> : <span className="status">示例展示 · 待接入</span>}
          <button className={game.url ? "secondary" : "primary"} onClick={toggle} aria-pressed={saved}>
            <Heart fill={saved ? 'currentColor' : 'none'} />{saved ? '已收藏' : '加入收藏'}
          </button>
        </div>
      </div>
    </article>
  </dialog>
}

function App() {
  const [tab, setTab] = useState(0)
  const [query, setQuery] = useState('')
  const [filter, setFilter] = useState<Category>('全部')
  const [list, setList] = useState(false)
  const [slide, setSlide] = useState(0)
  const [selected, setSelected] = useState<Game>()
  const [saved, setSaved] = useHistoryList('gamehub:favorites')
  const [recent, setRecent] = useHistoryList('gamehub:recent')
  const search = useRef<HTMLInputElement>(null)
  const term = query.toLowerCase().trim()
  const hero = featured[slide]
  const ids = tab === 1 ? saved : recent
  const library = tab === 0 ? games : ids.flatMap(id => games.filter(g => g.id === id))
  const visible = library.filter(game =>
    (filter === '全部' || game.category === filter) &&
    (game.title + game.category + game.id).toLowerCase().includes(term))
  const switchTab = (index: number) => {
    setQuery('')
    setFilter('全部')
    setTab(index)
    window.scrollTo({ top: 0 })
  }
  const remember = (game: Game) => {
    const next = [game.id, ...recent.filter(id => id !== game.id)]
    setRecent(next)
    // Persist before a direct navigation leaves the lobby.
    try { localStorage.setItem('gamehub:recent', JSON.stringify(next)) } catch { /* 本次记录仍可用 */ }
  }
  const open = (game: Game) => {
    setSelected(game)
    remember(game)
  }
  const toggle = (game: Game) => setSaved(prev => prev.includes(game.id)
    ? prev.filter(id => id !== game.id) : [game.id, ...prev])
  const favorite = (game: Game) => {
    const active = saved.includes(game.id)
    const label = (active ? '取消收藏' : '收藏') + game.title
    return <button className="circle heart" title={label} aria-label={label}
      aria-pressed={active} onClick={() => toggle(game)}>
      <Heart fill={active ? 'currentColor' : 'none'} />
    </button>
  }
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === '/' && !e.ctrlKey && !e.metaKey && !e.altKey &&
         !document.querySelector('dialog[open]') && document.activeElement !== search.current) {
        e.preventDefault()
        search.current?.focus()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  return <>
    <header>
      <div className="wrap topbar">
        <button className="logo" onClick={() => switchTab(0)} aria-label="GameHub 首页">
          <img src="/logo.svg" alt="" /><span>Game<b>Hub</b></span>
        </button>
        <nav aria-label="主导航">
          {tabs.map(({label, icon: Icon}, index) =>
            <button key={label} aria-current={tab === index ? 'page' : undefined}
              onClick={() => switchTab(index)}><Icon />{label}</button>)}
        </nav>
        <div className="utilities flex gap-3 items-center">
          <label className="search">
            <Search />
            <input value={query} ref={search} placeholder="搜索游戏..." aria-label="搜索游戏"
              onChange={e => setQuery(e.target.value)}
              onKeyDown={e => { if (e.key === 'Escape') setQuery('') }} />
            {query ? <button aria-label="清空搜索" onClick={() => setQuery('')}><X /></button> : <kbd>/</kbd>}
          </label>
          <button className="random" title="随机看看" aria-label="随机看看" onClick={() => {
            const pool = games.filter(game => game.id !== recent[0])
            open(pool[Math.floor(Math.random() * pool.length)] || games[0])
          }}><Dices /><span>随机看看</span></button>
        </div>
      </div>
    </header>
    <main className="wrap">
      {!tab && !term && hero && <section className="hero" aria-label="精选游戏">
        <div key={hero.id} className={'scene ' + hero.id} aria-hidden="true">
          <img src={cover(hero)} alt="" />
        </div>
        <div className="copy" aria-live="polite">
          <span className="eyebrow"><Sparkles size={16} fill="currentColor" />精选推荐</span>
          <h1>{hero.title}</h1>
          <p>{hero.description}</p>
          <div className="flex items-center gap-3">
            {hero.url
              ? <a className="primary" href={hero.url} onClick={() => remember(hero)}>开始游戏<ArrowUpRight /></a>
              : <button className="primary" onClick={() => open(hero)}>查看详情<ArrowUpRight /></button>}
            {favorite(hero)}
          </div>
        </div>
        <div className="dots">
          {featured.map((game, index) =>
            <button key={game.id} aria-label={'展示' + game.title} aria-pressed={index === slide}
             onClick={() => setSlide(index)}><i /></button>)}
        </div>
        <div className="arrows flex gap-2">
          <button className="circle" aria-label="上一张" onClick={() => setSlide((slide + featured.length - 1) % featured.length)}><ChevronLeft /></button>
          <button className="circle" aria-label="下一张" onClick={() => setSlide((slide + 1) % featured.length)}><ChevronRight /></button>
        </div>
      </section>}

      <section className="library" aria-label="游戏列表">
        <div className="tools">
          <h2>{term ? '搜索结果' : tab ? tabs[tab].label : '游戏库'}<small aria-live="polite">{visible.length}</small></h2>
          <div className="filters flex" role="group" aria-label="游戏分类">
            {categories.map(category => <button key={category}
              aria-pressed={category === filter} onClick={() => setFilter(category)}>{category}</button>)}
          </div>
          <div className="modes flex" role="group" aria-label="排列方式">
            <button aria-pressed={!list} onClick={() => setList(false)} aria-label="网格视图"><LayoutGrid /></button>
            <button aria-pressed={list} onClick={() => setList(true)} aria-label="列表视图"><List /></button>
          </div>
        </div>
        <div className={'collection ' + (list ? 'rows' : 'tiles')}>
          {visible.map(game => <article className="game" key={game.id}>
            <button className="show" onClick={() => open(game)} aria-label={'查看' + game.title}>
              <div className="frame">
                <img src={cover(game)} className={'art ' + game.id} alt="" />
                <span className={'game-status' + (game.url ? ' playable' : '')}>{game.url ? '可玩' : '示例'}</span>
              </div>
              <div className="info">
                <h3>{game.title}</h3>
                <span>{game.category}</span>
                {list && <p>{game.description}</p>}
              </div>
            </button>
            {favorite(game)}
          </article>)}
        </div>
        {!visible.length && <div className="empty">
          {library.length ? <SearchX /> : tab === 1 ? <Heart /> : <Clock3 />}
          <h3>{library.length ? '没有符合条件的游戏' : tab === 1 ? '还没有收藏游戏' : '还没有浏览记录'}</h3>
          <p>{library.length ? '试试其他关键词或分类。' : tab === 1 ? '点击封面上的爱心，把喜欢的游戏存到这里。' : '查看游戏详情后，就能在这里找到它。'}</p>
          <button className="primary" onClick={() => switchTab(library.length ? tab : 0)}>{library.length ? '清除筛选' : '去游戏大厅'}</button>
        </div>}
      </section>
    </main>
    <footer className="wrap flex items-center justify-between"><span>GameHub</span><span>标有「示例」的游戏尚未接入</span></footer>
    {selected && <Details game={selected} saved={saved.includes(selected.id)}
      toggle={() => toggle(selected)} close={() => setSelected(undefined)} />}
  </>
}
createRoot(document.getElementById('root')!).render(<StrictMode><App /></StrictMode>)