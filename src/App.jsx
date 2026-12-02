import { useEffect, useMemo, useState } from 'react'
import {
  ArrowLeft, ArrowRight, Bike, Bell, CheckCircle2, ChefHat, ChevronDown,
  Clock3, Compass, Heart, Home, MapPin, Search, ShoppingBag, ShoppingCart,
  Utensils, UserRound, Wallet
} from 'lucide-react'
import './App.css'

function Brand({ compact = false }) {
  return (
    <div className={`brand ${compact ? 'brand-compact' : ''}`}>
      <span className="brand-mark"><ChefHat size={compact ? 22 : 34} strokeWidth={2.6} /></span>
      <span>Quick<span>Bite</span></span>
    </div>
  )
}

function SplashScreen({ onContinue }) {
  return (
    <main className="splash-screen">
      <div className="splash-status"><span>9:41</span><span>● ● ● ▰</span></div>
      <div className="splash-center"><Brand /><p>Food Delivered Fast</p></div>
      <div className="splash-wave splash-wave-back" />
      <div className="splash-wave splash-wave-front" />
      <button className="splash-continue" onClick={onContinue} aria-label="Continue to QuickBite"><ArrowRight size={22} /></button>
      <div className="splash-tagline"><Bike size={16} /> Your cravings, our priority</div>
    </main>
  )
}

function LoginScreen({ onBack, onLogin }) {
  const [phone, setPhone] = useState('98765 43210')
  const [otp, setOtp] = useState('')
  const [otpSent, setOtpSent] = useState(false)
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')

  const sendOtp = () => {
    if (phone.replace(/\D/g, '').length !== 10) return setError('Enter a valid 10-digit mobile number.')
    setError('')
    setOtpSent(true)
    setNotice('Demo OTP sent. Use 123456 to continue.')
  }
  const verifyOtp = () => otp === '123456' ? onLogin() : setError('For this demo, enter OTP 123456.')

  return (
    <main className="login-screen">
      <div className="login-status"><span>9:41</span><span>● ● ● ▰</span></div>
      <button className="login-back" onClick={onBack} aria-label="Back to splash"><ArrowLeft size={20} /></button>
      <section className="login-content">
        <Brand compact />
        <h1>Login to QuickBite</h1>
        <p className="login-subtitle">Enter your phone number to get OTP</p>
        <label className="phone-field">
          <span className="india-flag">🇮🇳</span><span className="country-code">+91</span><span className="field-divider" />
          <input aria-label="Phone number" inputMode="numeric" maxLength={11} value={phone} onChange={e => setPhone(e.target.value.replace(/[^0-9 ]/g, ''))} placeholder="98765 43210" />
        </label>
        {!otpSent ? <button className="login-primary" onClick={sendOtp}>Send OTP</button> : (
          <div className="otp-panel">
            <div className="otp-heading"><CheckCircle2 size={17} /> OTP verification</div>
            <p>Enter the 6-digit code sent to +91 {phone}</p>
            <input className="otp-input" aria-label="One-time password" inputMode="numeric" maxLength={6} value={otp} onChange={e => setOtp(e.target.value.replace(/\D/g, ''))} placeholder="• • • • • •" />
            <button className="login-primary" onClick={verifyOtp}>Verify & Continue</button>
            <button className="resend-button" onClick={() => { setOtp(''); setNotice('Demo OTP resent. Use 123456 to continue.') }}>Resend OTP</button>
          </div>
        )}
        {error && <p className="login-error" role="alert">{error}</p>}
        {notice && <p className="login-notice" role="status">{notice}</p>}
        {!otpSent && <><div className="login-or"><span />or<span /></div><button className="google-login" onClick={() => setNotice('Google sign-in will be connected later.')}><span className="google-g">G</span> Continue with Google</button></>}
      </section>
      <div className="login-city" aria-hidden="true"><div className="city-skyline"><i /><i /><i /><i /><i /></div><div className="delivery-scooter">🛵</div><div className="city-pin">●</div></div>
    </main>
  )
}

const categories = [
  { name: 'All', icon: '▦' }, { name: 'South Indian', icon: '🥞' },
  { name: 'North Indian', icon: '🍛' }, { name: 'Chinese', icon: '🍜' },
  { name: 'Snacks', icon: '🥟' }, { name: 'Beverages', icon: '🥤' }, { name: 'Desserts', icon: '🍰' },
]
const restaurants = [
  { id: 1, name: 'Aasife Biryani', cuisine: 'Biryani · South Indian', rating: '4.6', reviews: '12.4K+', time: '30–35 min', distance: '1.2 km', price: '₹40', category: 'South Indian', image: 'https://images.unsplash.com/photo-1563379091339-03246963d96a?w=700&auto=format&fit=crop&q=85', offer: '20% OFF up to ₹100' },
  { id: 2, name: 'Sree Ananda Bhavan', cuisine: 'South Indian · Vegetarian', rating: '4.5', reviews: '8.2K+', time: '20–25 min', distance: '1.5 km', price: '₹30', category: 'South Indian', image: 'https://images.unsplash.com/photo-1589301760014-d929f3979 problems?w=700&auto=format&fit=crop&q=85', offer: 'Free delivery' },
  { id: 3, name: 'Pizza Corner', cuisine: 'Pizza · Italian', rating: '4.4', reviews: '2.8K+', time: '30–35 min', distance: '2.1 km', price: '₹50', category: 'Snacks', image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=700&auto=format&fit=crop&q=85', offer: 'Buy 1 Get 1' },
  { id: 4, name: 'China Town', cuisine: 'Chinese · Noodles', rating: '4.3', reviews: '1.9K+', time: '25–30 min', distance: '2.5 km', price: '₹40', category: 'Chinese', image: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=700&auto=format&fit=crop&q=85', offer: '15% OFF' },
]
function HomeScreen({ onLogout }) {
  const [category, setCategory] = useState('All')
  const [search, setSearch] = useState('')
  const [favorites, setFavorites] = useState([])
  const [activeNav, setActiveNav] = useState('Home')
  const [cartCount, setCartCount] = useState(3)
  const filtered = useMemo(() => restaurants.filter(r => {
    const categoryMatch = category === 'All' || r.category === category || (category === 'North Indian' && r.id === 1) || (category === 'Beverages' && false) || (category === 'Desserts' && false)
    const searchMatch = `${r.name} ${r.cuisine}`.toLowerCase().includes(search.toLowerCase())
    return categoryMatch && searchMatch
  }), [category, search])
  const toggleFavorite = id => setFavorites(current => current.includes(id) ? current.filter(x => x !== id) : [...current, id])

  return (
    <main className="home-screen">
      <header className="home-header">
        <Brand compact />
        <button className="location-pill"><MapPin size={18} /><span><small>Deliver to</small>Kotturpuram, Chennai</span><ChevronDown size={16} /></button>
        <div className="header-actions">
          <button aria-label="Notifications" className="icon-action"><Bell size={21} /><i /></button>
          <button aria-label="Shopping cart" className="icon-action cart-action" onClick={() => setCartCount(c => c + 1)}><ShoppingCart size={22} /><b>{cartCount}</b></button>
          <button aria-label="Profile" className="avatar-button" onClick={onLogout}><UserRound size={20} /></button>
        </div>
      </header>

      <label className="home-search"><Search size={20} /><input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search for food, restaurants, cuisines..." /><kbd>⌘ K</kbd></label>

      <section className="promo-banner">
        <div className="promo-copy">
          <span className="promo-eyebrow">HOT & FRESH · JUST FOR YOU</span>
          <h1>Delicious Food<br />Delivered Fast!</h1>
          <p>Order from your favorite restaurants<br className="desktop-break" /> near you.</p>
          <button onClick={() => document.getElementById('popular-restaurants')?.scrollIntoView({ behavior: 'smooth' })}>Order Now <ArrowRight size={17} /></button>
        </div>
        <div className="promo-food" role="img" aria-label="Delicious chicken biryani" />
        <span className="promo-spark spark-one">✳</span><span className="promo-spark spark-two">✳</span>
      </section>

      <section className="category-section" aria-label="Food categories">
        {categories.map(item => <button key={item.name} className={`category-tile ${category === item.name ? 'selected' : ''}`} onClick={() => setCategory(item.name)}>
          <span className="category-icon">{item.icon}</span><span>{item.name}</span>
        </button>)}
      </section>

      <section className="popular-section" id="popular-restaurants">
        <div className="section-heading"><div><span className="flame">♨</span><h2>Popular Near You</h2></div><button onClick={() => setCategory('All')}>See All <ArrowRight size={17} /></button></div>
        <div className="restaurant-grid">
          {filtered.map(restaurant => <article className="restaurant-card" key={restaurant.id}>
            <div className="restaurant-photo"><img src={restaurant.image} alt={restaurant.name} loading="lazy" /><span className="offer-tag">{restaurant.offer}</span></div>
            <div className="restaurant-info">
              <div className="restaurant-title-row"><h3>{restaurant.name}</h3><button className={`favorite-button ${favorites.includes(restaurant.id) ? 'favorited' : ''}`} onClick={() => toggleFavorite(restaurant.id)} aria-label={favorites.includes(restaurant.id) ? 'Remove from favorites' : 'Add to favorites'}><Heart size={19} fill={favorites.includes(restaurant.id) ? 'currentColor' : 'none'} /></button></div>
              <p className="restaurant-cuisine">{restaurant.cuisine}</p>
              <div className="restaurant-meta"><span className="rating">★ {restaurant.rating} <small>({restaurant.reviews})</small></span><span>{restaurant.distance}</span></div>
              <div className="restaurant-delivery"><span><Bike size={15} /> {restaurant.time}</span><span>{restaurant.price} delivery</span></div>
            </div>
          </article>)}
          {filtered.length === 0 && <div className="empty-search">No restaurants found. Try another search or category.</div>}
        </div>
      </section>

      <nav className="bottom-nav" aria-label="Main navigation">
        {[['Home', Home], ['Explore', Compass], ['Orders', ShoppingBag], ['Profile', UserRound]].map(([label, Icon]) => <button key={label} className={activeNav === label ? 'active' : ''} onClick={() => setActiveNav(label)}><Icon size={21} /><span>{label}</span></button>)}
      </nav>
    </main>
  )
}

export default function App() {
  const [screen, setScreen] = useState('splash')
  useEffect(() => { document.title = 'QuickBite — Food Delivered Fast' }, [])
  return <div className="app-shell">
    {screen === 'splash' && <SplashScreen onContinue={() => setScreen('login')} />}
    {screen === 'login' && <LoginScreen onBack={() => setScreen('splash')} onLogin={() => setScreen('home')} />}
    {screen === 'home' && <HomeScreen onLogout={() => setScreen('login')} />}
  </div>
}
