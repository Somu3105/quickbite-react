import { useEffect, useState } from 'react'
import { ArrowLeft, ArrowRight, Bike, CheckCircle2, Utensils } from 'lucide-react'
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

function LoginScreen({ onBack, onLogin }) {
  const [phone, setPhone] = useState('98765 43210')
  const [otp, setOtp] = useState('')
  const [otpSent, setOtpSent] = useState(false)
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')

  const sendOtp = () => {
    const digits = phone.replace(/\D/g, '')
    if (digits.length !== 10) {
      setError('Enter a valid 10-digit mobile number.')
      return
    }
    setError('')
    setOtpSent(true)
    setNotice('Demo OTP sent. Use 123456 to continue.')
  }

  const verifyOtp = () => {
    if (otp === '123456') {
      setError('')
      onLogin()
      return
    }
    setError('For this demo, enter OTP 123456.')
  }

  return (
    <main className="login-screen">
      <div className="login-status"><span>9:41</span><span>● ● ● ▰</span></div>
      <button className="login-back" onClick={onBack} aria-label="Back to splash"><ArrowLeft size={20} /></button>
      <section className="login-content">
        <Brand compact />
        <h1>Login to QuickBite</h1>
        <p className="login-subtitle">Enter your phone number to get OTP</p>

        <label className="phone-field">
          <span className="india-flag">🇮🇳</span>
          <span className="country-code">+91</span>
          <span className="field-divider" />
          <input
            aria-label="Phone number"
            inputMode="numeric"
            maxLength={11}
            value={phone}
            onChange={(event) => setPhone(event.target.value.replace(/[^0-9 ]/g, ''))}
            placeholder="98765 43210"
          />
        </label>

        {!otpSent ? (
          <button className="login-primary" onClick={sendOtp}>Send OTP</button>
        ) : (
          <div className="otp-panel">
            <div className="otp-heading"><CheckCircle2 size={17} /> OTP verification</div>
            <p>Enter the 6-digit code sent to +91 {phone}</p>
            <input
              className="otp-input"
              aria-label="One-time password"
              inputMode="numeric"
              maxLength={6}
              value={otp}
              onChange={(event) => setOtp(event.target.value.replace(/\D/g, ''))}
              placeholder="• • • • • •"
            />
            <button className="login-primary" onClick={verifyOtp}>Verify & Continue</button>
            <button className="resend-button" onClick={() => { setOtp(''); setNotice('Demo OTP resent. Use 123456 to continue.') }}>Resend OTP</button>
          </div>
        )}

        {error && <p className="login-error" role="alert">{error}</p>}
        {notice && <p className="login-notice" role="status">{notice}</p>}

        {!otpSent && (
          <>
            <div className="login-or"><span />or<span /></div>
            <button className="google-login" onClick={() => setNotice('Google sign-in will be connected in a later step.')}>
              <span className="google-g">G</span> Continue with Google
            </button>
          </>
        )}
      </section>
      <div className="login-city" aria-hidden="true">
        <div className="city-skyline"><i /><i /><i /><i /><i /></div>
        <div className="delivery-scooter">🛵</div>
        <div className="city-pin">●</div>
      </div>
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
      {screen === 'login' && (
        <LoginScreen onBack={() => setScreen('splash')} onLogin={() => setScreen('home')} />
      )}
      {screen === 'home' && (
        <main className="placeholder-screen">
          <Brand compact />
          <h1>Login successful</h1>
          <p>Screen 3 — Home is next.</p>
          <button className="primary-button" onClick={() => setScreen('login')}>Back to Login</button>
        </main>
      )}
    </div>
  )
}
