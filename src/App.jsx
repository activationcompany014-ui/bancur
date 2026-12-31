import { useEffect, useMemo, useState } from 'react'
import { BrowserRouter, NavLink, Route, Routes, useNavigate, useParams } from 'react-router-dom'
import {
  ArrowUpRight, Bell, ChevronDown, Eye, EyeOff,
  Menu, Search, WalletCards, X, Zap
} from 'lucide-react'
import './index.css'

const COINS = [
  { symbol: 'BTC', name: 'Bitcoin', price: 67482.30, change: 2.84, icon: '₿', color: '#f7931a' },
  { symbol: 'ETH', name: 'Ethereum', price: 3528.64, change: 1.72, icon: '◆', color: '#627eea' },
  { symbol: 'SOL', name: 'Solana', price: 148.92, change: 5.31, icon: 'S', color: '#9945ff' },
  { symbol: 'XRP', name: 'XRP', price: 0.5284, change: -0.48, icon: 'X', color: '#e6e8ea' },
  { symbol: 'BNB', name: 'BNB', price: 604.18, change: 1.08, icon: 'B', color: '#f3ba2f' },
  { symbol: 'USDT', name: 'Tether', price: 1.0001, change: 0.02, icon: '₮', color: '#26a17b' },
]

function formatMoney(value, digits = 2) {
  return new Intl.NumberFormat('en-US', {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  }).format(value)
}

function Header() {
  const [open, setOpen] = useState(false)
  const [search, setSearch] = useState('')
  const nav = [
    ['/', 'Discover'], ['/markets', 'Markets'], ['/trade/BTC', 'Trade'],
    ['/wallet', 'Wallet'], ['/portfolio', 'Portfolio'],
  ]
  return (
    <header className="topbar">
      <div className="nav-left">
        <button className="mobile-menu" onClick={() => setOpen(!open)} aria-label="Open menu">
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
        <NavLink to="/" className="brand"><span>B</span>BANCUR</NavLink>
        <nav className={open ? 'main-nav open' : 'main-nav'}>
          {nav.map(([to, label]) => (
            <NavLink key={to} to={to} onClick={() => setOpen(false)}
              className={({ isActive }) => isActive ? 'active' : ''}>{label}</NavLink>
          ))}
        </nav>
      </div>
      <div className="nav-right">
        <label className="search">
          <Search size={16} />
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search" />
        </label>
        <button className="icon-button" aria-label="Notifications"><Bell size={18} /></button>
        <NavLink to="/login" className="btn-ghost">Log In</NavLink>
        <NavLink to="/signup" className="btn-primary">Sign Up</NavLink>
      </div>
    </header>
  )
}

function Ticker({ coins }) {
  return (
    <div className="ticker">
      <div className="ticker-track">
        {[...coins, ...coins].map((coin, i) => (
          <div className="ticker-item" key={`${coin.symbol}-${i}`}>
            <strong>{coin.symbol}</strong>
            <span>{coin.symbol === 'USDT' ? `$${formatMoney(coin.price, 4)}` : `$${formatMoney(coin.price)}`}</span>
            <b className={coin.change >= 0 ? 'positive' : 'negative'}>
              {coin.change >= 0 ? '+' : ''}{coin.change.toFixed(2)}%
            </b>
          </div>
        ))}
      </div>
    </div>
  )
}

function CoinIcon({ coin, size = 36 }) {
  return <span className="coin-icon" style={{ width: size, height: size, background: coin.color, color: coin.symbol === 'XRP' ? '#111' : '#fff' }}>{coin.icon}</span>
}

function Sparkline({ positive = true }) {
  const points = positive
    ? '0,28 12,25 24,27 36,17 48,20 60,12 72,15 84,7 96,10 108,3'
    : '0,8 12,11 24,9 36,17 48,14 60,22 72,20 84,27 96,24 108,31'
  return (
    <svg viewBox="0 0 108 34" className="spark" aria-hidden="true">
      <polyline points={points} fill="none" stroke={positive ? '#0ecb81' : '#f6465d'} strokeWidth="2" />
    </svg>
  )
}

function Home({ coins }) {
  const gainers = [...coins].sort((a, b) => b.change - a.change).slice(0, 5)
  const losers = [...coins].sort((a, b) => a.change - b.change).slice(0, 5)
  return (
    <main>
      <section className="hero-section">
        <div className="hero-copy">
          <span className="eyebrow"><Zap size={14} /> THE NEXT-GEN EXCHANGE</span>
          <h1>Buy crypto.<br /><em>Trade with confidence.</em></h1>
          <p>Join BANCUR and explore the digital asset market in a fast, simple demo environment.</p>
          <div className="hero-actions">
            <NavLink to="/signup" className="hero-primary">Create Account</NavLink>
            <NavLink to="/trade/BTC" className="hero-secondary">Start Demo Trading</NavLink>
          </div>
          <div className="trust-row"><span>100K USDT demo</span><i /><span>Spot & margin-style UI</span><i /><span>24/7 simulated market</span></div>
        </div>
        <div className="hero-card">
          <div className="hero-card-head"><span>Popular cryptocurrencies</span><NavLink to="/markets">View Markets <ArrowUpRight size={14} /></NavLink></div>
          {coins.slice(0, 4).map(coin => (
            <NavLink to={`/trade/${coin.symbol}`} className="hero-coin" key={coin.symbol}>
              <CoinIcon coin={coin} />
              <div><strong>{coin.name}</strong><small>{coin.symbol}/USDT</small></div>
              <Sparkline positive={coin.change >= 0} />
              <div className="hero-price"><strong>${formatMoney(coin.price)}</strong><small className={coin.change >= 0 ? 'positive' : 'negative'}>{coin.change >= 0 ? '+' : ''}{coin.change}%</small></div>
            </NavLink>
          ))}
        </div>
      </section>
      <Ticker coins={coins} />
      <section className="section market-highlights">
        <div className="section-heading"><h2>Market Highlights</h2><NavLink to="/markets">View all markets <ArrowUpRight size={15} /></NavLink></div>
        <div className="market-grid">
          {[['Top Gainers', gainers], ['Top Losers', losers]].map(([title, rows]) => (
            <div className="market-panel" key={title}>
              <h3>{title}</h3>
              {rows.map(coin => (
                <NavLink to={`/trade/${coin.symbol}`} className="market-row" key={coin.symbol}>
                  <CoinIcon coin={coin} size={32} />
                  <div><strong>{coin.symbol}</strong><small>{coin.name}</small></div>
                  <b>${formatMoney(coin.price)}</b>
                  <span className={coin.change >= 0 ? 'positive' : 'negative'}>{coin.change >= 0 ? '+' : ''}{coin.change}%</span>
                </NavLink>
              ))}
            </div>
          ))}
        </div>
      </section>
    </main>
  )
}

function Markets({ coins }) {
  const [tab, setTab] = useState('All')
  return (
    <main className="page-container">
      <div className="page-title"><div><h1>Markets</h1><p>Explore live demo crypto prices</p></div><span className="live-pill"><i /> Market live</span></div>
      <div className="market-toolbar">
        <div className="tabs">{['All', 'Gainers', 'Losers'].map(t => <button className={tab === t ? 'active' : ''} onClick={() => setTab(t)} key={t}>{t}</button>)}</div>
        <label className="table-search"><Search size={16} /><input placeholder="Search coin" /></label>
      </div>
      <div className="table-wrap">
        <table className="markets-table">
          <thead><tr><th>#</th><th>Name</th><th>Price</th><th>24h Change</th><th>Market Trend</th><th></th></tr></thead>
          <tbody>
            {coins.map((coin, i) => (
              <tr key={coin.symbol}>
                <td>{i + 1}</td>
                <td><div className="coin-name"><CoinIcon coin={coin} size={34} /><div><strong>{coin.name}</strong><small>{coin.symbol}</small></div></div></td>
                <td><strong>${formatMoney(coin.price)}</strong></td>
                <td><span className={coin.change >= 0 ? 'positive' : 'negative'}>{coin.change >= 0 ? '+' : ''}{coin.change.toFixed(2)}%</span></td>
                <td><Sparkline positive={coin.change >= 0} /></td>
                <td><NavLink to={`/trade/${coin.symbol}`} className="trade-button">Trade</NavLink></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </main>
  )
}

function CandlestickChart({ coin }) {
  const candles = useMemo(() => {
    let last = coin.price * 0.985
    return Array.from({ length: 52 }, (_, i) => {
      const drift = (Math.sin(i * 1.7) * 0.003) + ((coin.change / 100) * 0.001)
      const open = last
      const close = open * (1 + drift + ((i % 5) - 2) * 0.0008)
      const high = Math.max(open, close) * (1 + 0.002 + (i % 3) * 0.0005)
      const low = Math.min(open, close) * (1 - 0.002 - (i % 4) * 0.0004)
      last = close
      return { open, close, high, low }
    })
  }, [coin])
  const min = Math.min(...candles.map(c => c.low)) * 0.999
  const max = Math.max(...candles.map(c => c.high)) * 1.001
  const y = v => 210 - ((v - min) / (max - min)) * 190
  return (
    <div className="chart">
      <div className="chart-toolbar"><b>{coin.symbol}/USDT</b><div><button>1m</button><button>5m</button><button className="active">15m</button><button>1H</button><button>4H</button><button>1D</button></div></div>
      <svg viewBox="0 0 700 240" preserveAspectRatio="none" role="img" aria-label={`${coin.name} candlestick chart`}>
        {[25, 75, 125, 175, 225].map(v => <line key={v} x1="0" x2="700" y1={v} y2={v} stroke="#1e2329" strokeWidth="1" />)}
        {candles.map((c, i) => {
          const x = i * 13 + 8
          const up = c.close >= c.open
          return <g key={i}>
            <line x1={x} x2={x} y1={y(c.high)} y2={y(c.low)} stroke={up ? '#0ecb81' : '#f6465d'} strokeWidth="1" />
            <rect x={x - 4} y={Math.min(y(c.open), y(c.close))} width="8" height={Math.max(3, Math.abs(y(c.open) - y(c.close)))} fill={up ? '#0ecb81' : '#f6465d'} rx="1" />
          </g>
        })}
      </svg>
    </div>
  )
}

function OrderBook({ coin }) {
  const asks = Array.from({ length: 6 }, (_, i) => [coin.price * (1 + (6 - i) * 0.00012), 0.02 + i * 0.037])
  const bids = Array.from({ length: 6 }, (_, i) => [coin.price * (1 - (i + 1) * 0.00012), 0.015 + i * 0.041])
  return (
    <aside className="orderbook">
      <div className="panel-title"><b>Order Book</b><button>0.01 <ChevronDown size={13} /></button></div>
      <div className="book-head"><span>Price(USDT)</span><span>Amount({coin.symbol})</span></div>
      <div className="book-rows asks">{asks.map((r, i) => <div key={i}><span>{formatMoney(r[0], coin.price < 10 ? 4 : 2)}</span><span>{r[1].toFixed(4)}</span></div>)}</div>
      <div className="book-mid">{formatMoney(coin.price)} <ArrowUpRight size={14} /></div>
      <div className="book-rows bids">{bids.map((r, i) => <div key={i}><span>{formatMoney(r[0], coin.price < 10 ? 4 : 2)}</span><span>{r[1].toFixed(4)}</span></div>)}</div>
    </aside>
  )
}

function TradeBox({ coin, onTrade, balance }) {
  const [side, setSide] = useState('Buy')
  const [mode, setMode] = useState('Limit')
  const [amount, setAmount] = useState('')
  const [price, setPrice] = useState(coin.price.toFixed(coin.price < 10 ? 4 : 2))
  const total = (Number(amount) || 0) * (Number(price) || 0)
  return (
    <aside className="trade-box">
      <div className="trade-side"><button className={side === 'Buy' ? 'buy active' : 'buy'} onClick={() => setSide('Buy')}>Buy</button><button className={side === 'Sell' ? 'sell active' : 'sell'} onClick={() => setSide('Sell')}>Sell</button></div>
      <div className="order-types">{['Limit', 'Market', 'Stop'].map(t => <button key={t} className={mode === t ? 'active' : ''} onClick={() => setMode(t)}>{t}</button>)}</div>
      {mode !== 'Market' && <label className="input-label"><span>Price</span><div><input value={price} onChange={e => setPrice(e.target.value)} /><b>USDT</b></div></label>}
      {mode === 'Market' && <div className="market-price"><span>Price</span><b>Market</b></div>}
      <label className="input-label"><span>Amount</span><div><input value={amount} onChange={e => setAmount(e.target.value)} placeholder="0.00" /><b>{coin.symbol}</b></div></label>
      <div className="percent-row">{[25, 50, 75, 100].map(v => <button key={v} onClick={() => setAmount(((balance * v / 100) / (Number(price) || coin.price)).toFixed(6))}>{v}%</button>)}</div>
      <div className="available"><span>Available</span><b>{formatMoney(balance)} USDT</b></div>
      <div className="total"><span>Total</span><b>{formatMoney(total)} USDT</b></div>
      <button className={`place-order ${side.toLowerCase() === 'sell' ? 'sell' : ''}`} onClick={() => onTrade({ side, coin, amount: Number(amount), price: mode === 'Market' ? coin.price : Number(price) })}>
        {side} {coin.symbol}
      </button>
    </aside>
  )
}

function Trading({ coins, portfolio, setPortfolio }) {
  const { symbol: pathCoin } = useParams()
  const navigate = useNavigate()
  const selected = pathCoin && coins.find(c => c.symbol === pathCoin) ? pathCoin : 'BTC'
  const coin = coins.find(c => c.symbol === selected) || coins[0]
  const [balance, setBalance] = useState(() => Number(localStorage.getItem('bancur-usdt') || 100000))
  const [notice, setNotice] = useState('')
  const trade = ({ side, coin, amount, price }) => {
    if (!amount || amount <= 0 || !price || price <= 0) {
      setNotice('Enter a valid amount')
      return
    }
    const total = amount * price
    if (side === 'Buy') {
      if (total > balance) { setNotice('Insufficient demo USDT'); return }
      setBalance(prev => { const next = prev - total; localStorage.setItem('bancur-usdt', next); return next })
      setPortfolio(prev => {
        const next = prev.map(p => p.symbol === coin.symbol ? { ...p, amount: p.amount + amount, cost: p.cost + total } : p)
        if (!prev.find(p => p.symbol === coin.symbol)) next.push({ symbol: coin.symbol, name: coin.name, amount, cost: total, icon: coin.icon, color: coin.color })
        localStorage.setItem('bancur-portfolio', JSON.stringify(next))
        return next
      })
    } else {
      const holding = portfolio.find(p => p.symbol === coin.symbol)
      if (!holding || holding.amount < amount) { setNotice('Insufficient coin balance'); return }
      setBalance(prev => { const next = prev + total; localStorage.setItem('bancur-usdt', next); return next })
      setPortfolio(prev => {
        const next = prev.map(p => p.symbol === coin.symbol ? { ...p, amount: p.amount - amount, cost: p.cost * ((p.amount - amount) / p.amount) } : p).filter(p => p.amount > 0.0000001)
        localStorage.setItem('bancur-portfolio', JSON.stringify(next))
        return next
      })
    }
    setNotice(`${side} order completed in demo mode`)
  }
  return (
    <main className="trade-page">
      <div className="pair-bar">
        <button className="pair-selector"><CoinIcon coin={coin} size={30} /><div><b>{coin.symbol}/USDT</b><small>{coin.name}</small></div><ChevronDown size={15} /></button>
        <div className="pair-stat"><span>Last price</span><b>{formatMoney(coin.price)}</b></div>
        <div className="pair-stat"><span>24h change</span><b className={coin.change >= 0 ? 'positive' : 'negative'}>{coin.change >= 0 ? '+' : ''}{coin.change}%</b></div>
        <div className="pair-stat desktop-stat"><span>24h high</span><b>{formatMoney(coin.price * 1.012)}</b></div>
        <div className="pair-stat desktop-stat"><span>24h low</span><b>{formatMoney(coin.price * 0.988)}</b></div>
        <select className="pair-mobile-select" value={selected} onChange={e => navigate(`/trade/${e.target.value}`)}>{coins.map(c => <option key={c.symbol} value={c.symbol}>{c.symbol}/USDT</option>)}</select>
      </div>
      {notice && <div className="trade-notice">{notice}<button onClick={() => setNotice('')}><X size={14} /></button></div>}
      <div className="trade-layout">
        <CandlestickChart coin={coin} />
        <OrderBook coin={coin} />
        <TradeBox key={coin.symbol} coin={coin} onTrade={trade} balance={balance} />
      </div>
      <section className="recent-section">
        <h3>Recent trades</h3>
        <div className="recent-grid">
          <div className="recent-head"><span>Price(USDT)</span><span>Amount({coin.symbol})</span><span>Time</span></div>
          {Array.from({ length: 8 }, (_, i) => (
            <div className="recent-row" key={i}><span className={i % 3 ? 'positive' : 'negative'}>{formatMoney(coin.price * (1 + (i % 4 - 1) * 0.0001))}</span><span>{(0.01 + i * 0.007).toFixed(4)}</span><span>{`${12}:${String(48 - i).padStart(2, '0')}:${String(20 - i * 2).padStart(2, '0')}`}</span></div>
          ))}
        </div>
      </section>
    </main>
  )
}

function AuthPage({ mode }) {
  const [show, setShow] = useState(false)
  const navigate = useNavigate()
  const isLogin = mode === 'login'
  return (
    <main className="auth-page">
      <form className="auth-card" onSubmit={e => { e.preventDefault(); navigate('/portfolio') }}>
        <NavLink to="/" className="auth-brand"><span>B</span>BANCUR</NavLink>
        <h1>{isLogin ? 'Welcome back' : 'Create your account'}</h1>
        <p>{isLogin ? 'Log in to continue trading in demo mode.' : 'Start with 100,000 USDT in simulated funds.'}</p>
        {!isLogin && <label>Email or phone<button type="button"><ChevronDown size={14} /> US <b /></button></label>}
        {isLogin && <label>Email address</label>}
        <input type="email" placeholder={isLogin ? 'name@example.com' : 'Email address'} required />
        <label>Password</label>
        <div className="password-field"><input type={show ? 'text' : 'password'} placeholder="Enter password" required /><button type="button" onClick={() => setShow(!show)}>{show ? <EyeOff size={18} /> : <Eye size={18} />}</button></div>
        {isLogin && <div className="auth-meta"><label><input type="checkbox" /> Remember me</label><button type="button">Forgot password?</button></div>}
        <button className="auth-submit" type="submit">{isLogin ? 'Log In' : 'Sign Up'}</button>
        <div className="auth-switch">{isLogin ? 'New to BANCUR?' : 'Already have an account?'} <NavLink to={isLogin ? '/signup' : '/login'}>{isLogin ? 'Register now' : 'Log in'}</NavLink></div>
      </form>
    </main>
  )
}

function Wallet({ portfolio }) {
  const [hide, setHide] = useState(false)
  const balance = Number(localStorage.getItem('bancur-usdt') || 100000)
  const coinValue = portfolio.reduce((sum, p) => sum + p.amount * (COINS.find(c => c.symbol === p.symbol)?.price || 0), 0)
  return (
    <main className="page-container">
      <div className="page-title"><div><h1>Wallet</h1><p>Demo account overview</p></div><span className="demo-badge">DEMO MODE</span></div>
      <div className="wallet-hero">
        <div><span>Estimated balance <button onClick={() => setHide(!hide)}>{hide ? <EyeOff size={16} /> : <Eye size={16} />}</button></span><h2>{hide ? '••••••••' : `$${formatMoney(balance + coinValue)}`}</h2><p>{hide ? '•••• USDT' : `${formatMoney(balance + coinValue)} USDT`}</p></div>
        <div className="wallet-actions"><button>Deposit</button><button>Transfer</button><button>Withdraw</button></div>
      </div>
      <div className="wallet-tabs"><button className="active">Spot Account</button><button>Funding Account</button></div>
      <div className="asset-list">
        <div className="asset-head"><span>Coin</span><span>Available</span><span>Value</span></div>
        <div className="asset-row"><div className="coin-name"><CoinIcon coin={COINS[5]} size={34} /><div><strong>Tether</strong><small>USDT</small></div></div><strong>{hide ? '••••' : formatMoney(balance, 4)}</strong><span>{hide ? '••••' : `$${formatMoney(balance)}`}</span></div>
        {portfolio.map(p => {
          const live = COINS.find(c => c.symbol === p.symbol)
          const value = p.amount * (live?.price || 0)
          return <div className="asset-row" key={p.symbol}><div className="coin-name"><CoinIcon coin={live} size={34} /><div><strong>{p.name}</strong><small>{p.symbol}</small></div></div><strong>{hide ? '••••' : p.amount.toFixed(6)}</strong><span>{hide ? '••••' : `$${formatMoney(value)}`}</span></div>
        })}
      </div>
    </main>
  )
}

function Portfolio({ portfolio, coins }) {
  const balance = Number(localStorage.getItem('bancur-usdt') || 100000)
  const total = portfolio.reduce((sum, p) => sum + p.amount * (coins.find(c => c.symbol === p.symbol)?.price || 0), 0)
  return (
    <main className="page-container">
      <div className="page-title"><div><h1>Portfolio</h1><p>Your simulated spot holdings</p></div><NavLink to="/trade/BTC" className="btn-primary">Start Trading</NavLink></div>
      <div className="portfolio-summary">
        <div><span>Total crypto value</span><h2>${formatMoney(total)}</h2></div>
        <div><span>Available USDT</span><h2>${formatMoney(balance)}</h2></div>
        <div><span>Open positions</span><h2>{portfolio.length}</h2></div>
      </div>
      <div className="portfolio-card">
        <div className="panel-title"><b>Your assets</b></div>
        {portfolio.length === 0 ? (
          <div className="empty-state"><WalletCards size={38} /><h3>No assets yet</h3><p>Buy a coin in demo trading to add it to your portfolio.</p><NavLink to="/trade/BTC" className="hero-primary">Trade Now</NavLink></div>
        ) : (
          <div className="table-wrap"><table className="markets-table"><thead><tr><th>Asset</th><th>Holdings</th><th>Avg. cost</th><th>Current value</th><th>Profit/Loss</th><th></th></tr></thead><tbody>{portfolio.map(p => {
            const coin = coins.find(c => c.symbol === p.symbol)
            const avg = p.cost / p.amount
            const value = p.amount * coin.price
            const pnl = value - p.cost
            return <tr key={p.symbol}><td><div className="coin-name"><CoinIcon coin={coin} size={34} /><div><strong>{p.name}</strong><small>{p.symbol}</small></div></div></td><td>{p.amount.toFixed(6)} {p.symbol}</td><td>${formatMoney(avg)}</td><td>${formatMoney(value)}</td><td className={pnl >= 0 ? 'positive' : 'negative'}>{pnl >= 0 ? '+' : ''}${formatMoney(pnl)}</td><td><NavLink to={`/trade/${p.symbol}`} className="trade-button">Trade</NavLink></td></tr>
          })}</tbody></table></div>
        )}
      </div>
    </main>
  )
}

function App() {
  const [coins, setCoins] = useState(COINS)
  const [portfolio, setPortfolio] = useState(() => {
    try { return JSON.parse(localStorage.getItem('bancur-portfolio')) || [] } catch { return [] }
  })
  useEffect(() => {
    const interval = setInterval(() => {
      setCoins(prev => prev.map(coin => {
        const move = (Math.random() - 0.48) * (coin.symbol === 'USDT' ? 0.0002 : 0.0018)
        const next = coin.price * (1 + move)
        return { ...coin, price: next, change: +(coin.change + move * 100).toFixed(2) }
      }))
    }, 2000)
    return () => clearInterval(interval)
  }, [])
  return (
    <BrowserRouter>
      <Header />
      <Routes>
        <Route path="/" element={<Home coins={coins} />} />
        <Route path="/markets" element={<Markets coins={coins} />} />
        <Route path="/trade/:symbol" element={<Trading coins={coins} portfolio={portfolio} setPortfolio={setPortfolio} />} />
        <Route path="/login" element={<AuthPage mode="login" />} />
        <Route path="/signup" element={<AuthPage mode="signup" />} />
        <Route path="/wallet" element={<Wallet portfolio={portfolio} />} />
        <Route path="/portfolio" element={<Portfolio portfolio={portfolio} coins={coins} />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
