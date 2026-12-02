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
  { id: 2, name: 'Sree Ananda Bhavan', cuisine: 'South Indian · Vegetarian', rating: '4.5', reviews: '8.2K+', time: '20–25 min', distance: '1.5 km', price: '₹30', category: 'South Indian', image: 'https://images.unsplash.com/photo-1630383249896-424e482df921?w=700&auto=format&fit=crop&q=85', offer: 'Free delivery' },
  { id: 3, name: 'Pizza Corner', cuisine: 'Pizza · Italian', rating: '4.4', reviews: '2.8K+', time: '30–35 min', distance: '2.1 km', price: '₹50', category: 'Snacks', image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=700&auto=format&fit=crop&q=85', offer: 'Buy 1 Get 1' },
  { id: 4, name: 'China Town', cuisine: 'Chinese · Noodles', rating: '4.3', reviews: '1.9K+', time: '25–30 min', distance: '2.5 km', price: '₹40', category: 'Chinese', image: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=700&auto=format&fit=crop&q=85', offer: '15% OFF' },
]
function HomeScreen({ onLogout, onSelectRestaurant, onProfile }) {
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
          {filtered.map(restaurant => <article className="restaurant-card" key={restaurant.id} onClick={() => onSelectRestaurant(restaurant)}>
            <div className="restaurant-photo"><img src={restaurant.image} alt={restaurant.name} loading="lazy" /><span className="offer-tag">{restaurant.offer}</span></div>
            <div className="restaurant-info">
              <div className="restaurant-title-row"><h3>{restaurant.name}</h3><button className={`favorite-button ${favorites.includes(restaurant.id) ? 'favorited' : ''}`} onClick={e => { e.stopPropagation(); toggleFavorite(restaurant.id) }} aria-label={favorites.includes(restaurant.id) ? 'Remove from favorites' : 'Add to favorites'}><Heart size={19} fill={favorites.includes(restaurant.id) ? 'currentColor' : 'none'} /></button></div>
              <p className="restaurant-cuisine">{restaurant.cuisine}</p>
              <div className="restaurant-meta"><span className="rating">★ {restaurant.rating} <small>({restaurant.reviews})</small></span><span>{restaurant.distance}</span></div>
              <div className="restaurant-delivery"><span><Bike size={15} /> {restaurant.time}</span><span>{restaurant.price} delivery</span></div>
            </div>
          </article>)}
          {filtered.length === 0 && <div className="empty-search">No restaurants found. Try another search or category.</div>}
        </div>
      </section>

      <nav className="bottom-nav" aria-label="Main navigation">
        {[['Home', Home], ['Explore', Compass], ['Orders', ShoppingBag], ['Profile', UserRound]].map(([label, Icon]) => <button key={label} className={activeNav === label ? 'active' : ''} onClick={() => label === 'Profile' ? onProfile() : setActiveNav(label)}><Icon size={21} /><span>{label}</span></button>)}
      </nav>
    </main>
  )
}

const menuItems = [
 {id:1,name:'Chicken Biryani',description:'Aromatic basmati rice with tender chicken',price:270,tag:'Bestseller',category:'Bestsellers',image:'https://images.unsplash.com/photo-1563379091339-03246963d96a?w=360&auto=format&fit=crop&q=85'},
 {id:2,name:'Mutton Biryani',description:'Slow-cooked mutton with fragrant spices',price:360,tag:'Popular',category:'Bestsellers',image:'https://images.unsplash.com/photo-1633945274405-b6c8069047b0?w=360&auto=format&fit=crop&q=85'},
 {id:3,name:'Egg Biryani',description:'Classic biryani served with boiled egg',price:220,tag:'',category:'Recommended',image:'https://images.unsplash.com/photo-1567337710282-00832b415979?w=360&auto=format&fit=crop&q=85'},
 {id:4,name:'Chicken 65',description:'Crispy, spicy chicken bites',price:190,tag:'',category:'Recommended',image:'https://images.unsplash.com/photo-1608039829572-78524f79c4c7?w=360&auto=format&fit=crop&q=85'},
 {id:5,name:'Family Biryani Combo',description:'Chicken biryani, sides and refreshing drinks',price:699,tag:'Save ₹120',category:'Combos',image:'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=360&auto=format&fit=crop&q=85'}
]
function RestaurantMenuScreen({restaurant,onBack,onViewCart}) {
 const [tab,setTab]=useState('Recommended')
 const [quantities,setQuantities]=useState({})
 const [liked,setLiked]=useState(false)
 const items=menuItems.filter(item=>tab==='Recommended'?item.category==='Recommended'||item.category==='Bestsellers':item.category===tab)
 const count=Object.values(quantities).reduce((sum,n)=>sum+n,0)
 const total=menuItems.reduce((sum,item)=>sum+item.price*(quantities[item.id]||0),0)
 const changeQty=(id,delta)=>setQuantities(current=>({...current,[id]:Math.max(0,(current[id]||0)+delta)}))
 const name=restaurant?.name||'Aasife Biryani'
 return <main className="menu-screen">
  <section className="menu-hero"><img src={restaurant?.image||menuItems[0].image} alt={name}/><div className="menu-hero-shade"/>
   <button className="menu-back" onClick={onBack}><ArrowLeft size={21}/></button>
   <button className="menu-heart" onClick={()=>setLiked(v=>!v)}><Heart size={20} fill={liked?'currentColor':'none'}/></button>
   <span className="menu-open-label">● OPEN NOW</span>
  </section>
  <section className="menu-details">
   <div className="menu-name-row"><div><h1>{name}</h1><p>{restaurant?.cuisine||'Biryani · South Indian'}</p></div><span className="menu-rating">★ {restaurant?.rating||'4.6'} <small>({restaurant?.reviews||'12.4K+'})</small></span></div>
   <div className="menu-delivery-meta"><span><Clock3 size={16}/> {restaurant?.time||'30–35 min'}</span><span><Bike size={16}/> {restaurant?.price||'₹40'} delivery</span><span><MapPin size={16}/> {restaurant?.distance||'1.2 km'}</span></div>
   <div className="menu-offer"><b>20% OFF up to ₹100</b><small>Use code QUICKBITE · On orders above ₹199</small></div>
  </section>
  <section className="menu-list-section">
   <div className="menu-list-heading"><div><h2>Our Menu</h2><p>Freshly prepared, just for you</p></div></div>
   <div className="menu-tabs">{['Recommended','Bestsellers','Combos'].map(t=><button key={t} className={tab===t?'active':''} onClick={()=>setTab(t)}>{t}</button>)}</div>
   <div className="menu-items">{items.map(item=><article className="menu-item" key={item.id}>
    <img src={item.image} alt={item.name} loading="lazy"/>
    <div className="menu-item-info">{item.tag&&<span className="item-tag">{item.tag}</span>}<h3>{item.name}</h3><b>₹{item.price}</b><p>{item.description}</p></div>
    <div className="menu-add-area">{(quantities[item.id]||0)===0?<button className="menu-add" onClick={()=>changeQty(item.id,1)}>ADD ＋</button>:<div className="quantity-control"><button onClick={()=>changeQty(item.id,-1)}>−</button><b>{quantities[item.id]}</b><button onClick={()=>changeQty(item.id,1)}>＋</button></div>}</div>
   </article>)}</div>
  </section>
  {count>0&&<div className="cart-summary"><div><b>{count} item{count>1?'s':''} added</b><small>₹{total} plus taxes</small></div><button onClick={()=>onViewCart({quantities,total,count})}>View Cart <ArrowRight size={17}/></button></div>}
 </main>
}


function CartCheckoutScreen({restaurant,cartData,onBack,onContinue}) {
 const [quantities,setQuantities]=useState(cartData?.quantities||{})
 const [address,setAddress]=useState('Home · Kotturpuram, Chennai')
 const [instructions,setInstructions]=useState('')
 const subtotal=menuItems.reduce((sum,item)=>sum+item.price*(quantities[item.id]||0),0)
 const delivery=40, platform=5, taxes=Math.round(subtotal*.05), grandTotal=subtotal+delivery+platform+taxes
 const count=Object.values(quantities).reduce((sum,n)=>sum+n,0)
 const changeQty=(id,delta)=>setQuantities(current=>({...current,[id]:Math.max(0,(current[id]||0)+delta)}))
 return <main className="checkout-screen">
  <header className="checkout-header"><button onClick={onBack}><ArrowLeft size={20}/></button><div><h1>Your Cart</h1><p>Review your items before checkout</p></div><span className="checkout-step">1 of 2</span></header>
  <div className="checkout-layout">
   <section className="checkout-main">
    <div className="checkout-restaurant"><div className="checkout-restaurant-icon">🍽️</div><div><b>{restaurant?.name||'Aasife Biryani'}</b><small>Delivering in {restaurant?.time||'30–35 min'}</small></div><span>✓ Verified</span></div>
    <div className="checkout-card"><div className="checkout-card-title"><h2>Order items</h2><button onClick={onBack}>＋ Add more</button></div>
     {menuItems.filter(item=>(quantities[item.id]||0)>0).map(item=><div className="checkout-item" key={item.id}><img src={item.image} alt={item.name}/><div className="checkout-item-info"><b>{item.name}</b><small>₹{item.price} each</small></div><div className="quantity-control"><button onClick={()=>changeQty(item.id,-1)}>−</button><b>{quantities[item.id]}</b><button onClick={()=>changeQty(item.id,1)}>＋</button></div><strong>₹{item.price*quantities[item.id]}</strong></div>)}
     {count===0&&<p className="checkout-empty">Your cart is empty. Go back and add something delicious.</p>}
    </div>
    <div className="checkout-card"><div className="checkout-card-title"><h2>Delivery address</h2><button onClick={()=>setAddress(address.startsWith('Home')?'Work · Adyar, Chennai':'Home · Kotturpuram, Chennai')}>Change</button></div>
     <div className="address-option"><MapPin size={20}/><div><b>{address.split(' · ')[0]}</b><p>{address.split(' · ')[1]} · Chennai, Tamil Nadu</p></div><span>✓</span></div>
     <input className="delivery-instructions" value={instructions} onChange={e=>setInstructions(e.target.value)} placeholder="Add delivery instructions (optional)"/>
    </div>
    <div className="checkout-card"><div className="checkout-card-title"><h2>Payment method</h2></div><div className="payment-preview"><Wallet size={20}/><div><b>Choose payment at next step</b><small>UPI, cards, net banking and cash</small></div><span>›</span></div></div>
   </section>
   <aside className="checkout-summary"><h2>Bill details</h2><div><span>Item total ({count} items)</span><b>₹{subtotal}</b></div><div><span>Delivery fee</span><b>₹{delivery}</b></div><div><span>Platform fee</span><b>₹{platform}</b></div><div><span>Taxes (5%)</span><b>₹{taxes}</b></div><div className="checkout-discount"><span>Restaurant offer</span><b>−₹0</b></div><div className="checkout-grand"><span>To pay</span><b>₹{grandTotal}</b></div><p>Inclusive of all applicable charges</p><button disabled={count===0} onClick={()=>onContinue({quantities,subtotal,delivery,platform,taxes,grandTotal,count,address,instructions})}>Proceed to Payment <ArrowRight size={18}/></button></aside>
  </div>
 </main>
}

function PaymentScreen({checkout,onBack,onSuccess}) {
 const [method,setMethod]=useState('upi'),[upi,setUpi]=useState(''),[error,setError]=useState('')
 const total=checkout?.grandTotal||0
 const confirm=()=>{if(method==='upi'&&!/^[\\w.-]+@[\\w.-]+$/.test(upi)){setError('Enter a valid UPI ID.');return}setError('');onSuccess({reference:'QB'+Date.now().toString().slice(-8),total,method})}
 return <main className="payment-screen"><header className="payment-header"><button onClick={onBack}><ArrowLeft/></button><div><h1>Payment</h1><p>Choose your preferred payment method</p></div></header><div className="payment-layout"><section className="payment-options"><div className="secure-payment"><CheckCircle2/><div><b>Safe & secure payments</b><small>Demo checkout · No real charge</small></div></div><h2>Payment methods</h2>{[['upi','UPI','Google Pay, PhonePe, Paytm'],['card','Credit / Debit Card','Visa, Mastercard, RuPay'],['netbanking','Net Banking','All major Indian banks'],['cod','Cash on Delivery','Pay when your order arrives']].map(([id,title,desc])=><button key={id} className={method===id?'payment-method selected':'payment-method'} onClick={()=>{setMethod(id);setError('')}}><span className="method-icon">{id==='upi'?'UPI':id==='card'?'▰':id==='netbanking'?'▥':'₹'}</span><span><b>{title}</b><small>{desc}</small></span><i>{method===id?'●':'○'}</i></button>)}{method==='upi'&&<div className="method-fields"><label>UPI ID</label><input value={upi} onChange={e=>setUpi(e.target.value)} placeholder="yourname@upi"/></div>}{error&&<p className="payment-error">{error}</p>}</section><aside className="payment-total"><h2>Order summary</h2><div><span>Items ({checkout?.count||0})</span><b>₹{checkout?.subtotal||0}</b></div><div><span>Delivery & platform</span><b>₹{(checkout?.delivery||0)+(checkout?.platform||0)}</b></div><div><span>Taxes</span><b>₹{checkout?.taxes||0}</b></div><div className="payment-grand"><span>Total payable</span><b>₹{total}</b></div><button onClick={confirm}>Pay ₹{total} <ArrowRight/></button><p>Demo only · No real payment processed</p></aside></div></main>
}
\nfunction OrderSuccessScreen({restaurant,checkout,payment,onHome}) {
 const steps=[['Order confirmed','Restaurant received your order','Just now',true],['Preparing your food','The kitchen is preparing your meal','5–10 min',true],['Out for delivery','Your delivery partner will pick it up','15–20 min',false],['Delivered','Enjoy your meal!','30–35 min',false]]
 return <main className="success-screen"><div className="success-top"><Brand compact/><button onClick={onHome}>Close ✕</button></div><section className="success-hero"><div className="success-check"><CheckCircle2 size={42}/></div><span className="success-kicker">ORDER PLACED SUCCESSFULLY</span><h1>Your food is on<br/>the way!</h1><p>Thank you for ordering with QuickBite.</p></section><section className="success-content"><div className="success-order-card"><div><small>ORDER ID</small><b>#{payment?.reference||'QB82461935'}</b></div><div><small>ESTIMATED DELIVERY</small><b>30–35 minutes</b></div><div><small>AMOUNT</small><b>₹{checkout?.grandTotal||0}</b></div></div><div className="tracking-card"><div className="tracking-heading"><div><h2>Order tracking</h2><p>{restaurant?.name||'Aasife Biryani'} · Chennai</p></div><span className="live-pill">● LIVE</span></div><div className="tracking-map"><div className="map-road road-one"/><div className="map-road road-two"/><span className="map-pin restaurant-pin">🍴</span><span className="map-pin home-pin">⌂</span><span className="map-rider">🛵</span><small>YOUR DELIVERY ROUTE</small></div><div className="tracking-steps">{steps.map((step,i)=><div className={step[3]?'tracking-step done':'tracking-step'} key={step[0]}><span className="tracking-marker">{step[3]?'✓':i+1}</span><div className="tracking-step-copy"><b>{step[0]}</b><small>{step[1]}</small></div><span>{step[2]}</span></div>)}</div></div><div className="delivery-person"><span className="delivery-avatar">🛵</span><div><b>Delivery partner</b><small>Partner details will appear once assigned</small></div></div><button className="success-home-button" onClick={onHome}>Continue shopping <ArrowRight size={17}/></button></section></main>
}
\n
function ProfileScreen({onBack,onLogout,orders}) {
 const [tab,setTab]=useState('orders')
 const pastOrders=orders||[
  {id:'QB82461935',restaurant:'Aasife Biryani',date:'Today · 11:30 AM',items:'Chicken Biryani × 2, Chicken 65 × 1',amount:730,status:'Delivered',image:'https://images.unsplash.com/photo-1563379091339-03246963d96a?w=240&auto=format&fit=crop&q=80'},
  {id:'QB73192046',restaurant:'Sree Ananda Bhavan',date:'Yesterday · 8:15 PM',items:'Masala Dosa × 2, Filter Coffee × 1',amount:260,status:'Delivered',image:'https://images.unsplash.com/photo-1630383249896-424e482df921?w=240&auto=format&fit=crop&q=80'},
  {id:'QB61938420',restaurant:'Pizza Corner',date:'28 Nov 2026 · 7:45 PM',items:'Farmhouse Pizza × 1',amount:349,status:'Delivered',image:'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=240&auto=format&fit=crop&q=80'}
 ]
 return <main className="profile-screen"><header className="profile-header"><button onClick={onBack}><ArrowLeft size={20}/></button><h1>My Profile</h1><button onClick={onLogout}>Log out</button></header>
 <section className="profile-banner"><div className="profile-avatar"><UserRound size={34}/></div><div><h2>Somu S</h2><p>+91 98765 43210</p><span>QuickBite member</span></div><button aria-label="Edit profile">✎</button></section>
 <section className="profile-stats"><div><b>08</b><small>Total orders</small></div><div><b>03</b><small>Favourites</small></div><div><b>₹2.4K</b><small>Total saved</small></div></section>
 <div className="profile-tabs"><button className={tab==='orders'?'active':''} onClick={()=>setTab('orders')}>Past Orders</button><button className={tab==='details'?'active':''} onClick={()=>setTab('details')}>Account Details</button></div>
 {tab==='orders'?<section className="past-orders"><div className="profile-section-heading"><h2>Recent orders</h2><span>3 orders</span></div>{pastOrders.map(order=><article className="past-order-card" key={order.id}><img src={order.image} alt={order.restaurant}/><div className="past-order-info"><div className="past-order-title"><b>{order.restaurant}</b><span>✓ {order.status}</span></div><small>{order.date}</small><p>{order.items}</p><strong>₹{order.amount}</strong><div className="past-order-actions"><button onClick={()=>{}}>View details</button><button onClick={()=>{}}>Reorder</button></div></div></article>)}</section>:<section className="account-details"><h2>Personal information</h2><div><small>Full name</small><b>Somu S</b></div><div><small>Mobile number</small><b>+91 98765 43210</b></div><div><small>Email address</small><b>Not added</b></div><div><small>Saved address</small><b>Kotturpuram, Chennai</b></div><button> Edit profile details </button></section>}
 <section className="profile-links"><button><MapPin/> Saved addresses <span>›</span></button><button><Heart/> Favourite restaurants <span>›</span></button><button><Bell/> Notifications <span>›</span></button><button><Wallet/> Payment methods <span>›</span></button><button><Utensils/> Help & support <span>›</span></button></section>
 </main>
}
\nexport default function App() {
  const [screen, setScreen] = useState('splash')
  const [selectedRestaurant, setSelectedRestaurant] = useState(restaurants[0])
  const [cartData, setCartData] = useState(null)\n  const [checkoutData, setCheckoutData] = useState(null)\n  const [paymentResult, setPaymentResult] = useState(null)
  useEffect(() => { document.title = 'QuickBite — Food Delivered Fast' }, [])
  return <div className="app-shell">
    {screen === 'splash' && <SplashScreen onContinue={() => setScreen('login')} />}
    {screen === 'login' && <LoginScreen onBack={() => setScreen('splash')} onLogin={() => setScreen('home')} />}
    {screen === 'home' && <HomeScreen onLogout={() => setScreen('login')} onProfile={() => setScreen('profile')} onSelectRestaurant={r => { setSelectedRestaurant(r); setScreen('menu') }} />}
    {screen === 'menu' && <RestaurantMenuScreen restaurant={selectedRestaurant} onBack={() => setScreen('home')} onViewCart={data => { setCartData(data); setScreen('cart') }} />}
    {screen === 'cart' && <CartCheckoutScreen restaurant={selectedRestaurant} cartData={cartData} onBack={() => setScreen('menu')} onContinue={data => { setCheckoutData(data); setScreen('payment') }} />}
    {screen === 'payment' && <PaymentScreen checkout={checkoutData} onBack={() => setScreen('cart')} onSuccess={result => { setPaymentResult(result); setScreen('success') }} />}\n    {screen === 'success' && <OrderSuccessScreen restaurant={selectedRestaurant} checkout={checkoutData} payment={paymentResult} onHome={() => setScreen('home')} />}\n    {screen === 'profile' && <ProfileScreen onBack={() => setScreen('home')} onLogout={() => setScreen('login')} />}
  </div>
}
