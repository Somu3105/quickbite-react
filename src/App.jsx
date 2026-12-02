import { useEffect, useState } from 'react'
import { ArrowRight, Bike, Utensils } from 'lucide-react'
import './App.css'

function Brand({ compact = false }) {
  return (
    <div className={`brand ${compact ? 'brand-compact' : ''}`}>
      <span className="brand-mark"><Utensils size={compact ? 22 : 34} strokeWidth={2.6} /></span>
      <span>Quick<span>Bite</span></span>
    </div>
  )
}

function SplashScreen({ onContinue }) {
  return (
    <main className="splash-screen">
      <div className="splash-status"><span>9:41</span><span>● ● ● ▰</span></div>
      <div className="splash-center">
        <Brand />
        <p>Food Delivered Fast</p>
      </div>
      <div className="splash-wave splash-wave-back" />
      <div className="splash-wave splash-wave-front" />
      <button className="splash-continue" onClick={onContinue} aria-label="Continue to QuickBite">
        <ArrowRight size={22} />
      </button>
      <div className="splash-tagline"><Bike size={16} /> Your cravings, our priority</div>
    </main>
  )
}

export default function App() {
  const [screen, setScreen] = useState('splash')

  useEffect(() => {
    document.title = 'QuickBite — Food Delivered Fast'
  }, [])

  return (
    <div className="app-shell">
      {screen === 'splash' && <SplashScreen onContinue={() => setScreen('login')} />}
      {screen !== 'splash' && (
        <main className="placeholder-screen">
          <Brand compact />
          <h1>QuickBite</h1>
          <p>The next screen is coming soon.</p>
          <button className="primary-button" onClick={() => setScreen('splash')}>Back to Splash</button>
        </main>
      )}
    </div>
  )
}
