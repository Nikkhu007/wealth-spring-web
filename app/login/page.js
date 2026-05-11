'use client'
import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'

export default function LoginPage() {
  const router = useRouter()
  const [form, setForm] = useState({ mobile: '', password: '' })
  const [loading, setLoading] = useState(false)
  const [showPass, setShowPass] = useState(false)
  const [error, setError] = useState('')

  const handleLogin = (e) => {
    e.preventDefault()
    if (!form.mobile || !form.password) { setError('Please fill all fields'); return }
    setError('')
    setLoading(true)
    setTimeout(() => {
      localStorage.setItem('ws_user', JSON.stringify({
        name: 'Nikhil Borse', mobile: form.mobile,
        email: 'nikhil@example.com', kycDone: false,
        income: 50000, expenses: 30000, savedAmount: 10000, goal: 100000, risk: 'Medium',
      }))
      setLoading(false)
      router.push('/kyc')
    }, 1500)
  }

  return (
    <div className="min-h-screen flex" style={{background:'linear-gradient(135deg,#0A2540 0%,#0d3060 100%)'}}>
      {/* Left panel */}
      <div className="hidden lg:flex flex-col justify-between w-1/2 p-12">
        <Link href="/" className="flex items-center gap-2">
          <span className="text-3xl">🌱</span>
          <span className="font-display text-2xl font-800 text-white">WealthSpring</span>
        </Link>
        <div>
          <h2 className="font-display text-4xl font-800 text-white mb-4 leading-tight">
            Your wealth.<br/>
            <span style={{color:'#00C896'}}>Growing daily.</span>
          </h2>
          <p className="text-blue-300 text-lg mb-10">India's most trusted wealth management platform with full KYC compliance.</p>
          {[
            {icon:'🛡️', text:'RBI & SEBI Compliant'},
            {icon:'🔒', text:'256-bit SSL Encryption'},
            {icon:'⚡', text:'KYC in under 3 minutes'},
          ].map((item,i) => (
            <div key={i} className="flex items-center gap-3 mb-4">
              <span className="text-xl">{item.icon}</span>
              <span className="text-blue-200 font-600">{item.text}</span>
            </div>
          ))}
        </div>
        <p className="text-blue-400 text-sm">© 2026 WealthSpring. All rights reserved.</p>
      </div>

      {/* Right panel */}
      <div className="flex-1 flex items-center justify-center p-6">
        <div className="w-full max-w-md">
          <div className="bg-white rounded-3xl p-8 shadow-2xl">
            <div className="text-center mb-8">
              <div className="text-5xl mb-3">👋</div>
              <h1 className="font-display text-2xl font-800 text-primary">Welcome Back</h1>
              <p className="text-gray-500 text-sm mt-1">Login to your WealthSpring account</p>
            </div>

            {error && (
              <div className="bg-red-50 border border-red-200 text-red-600 text-sm rounded-xl p-3 mb-4 flex items-center gap-2">
                <span>⚠️</span> {error}
              </div>
            )}

            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label className="block text-xs font-700 text-gray-600 uppercase tracking-wide mb-2">Mobile Number</label>
                <input className="ws-input" placeholder="+91 98765 43210" type="tel"
                  value={form.mobile} onChange={e => setForm({...form, mobile: e.target.value})} />
              </div>
              <div>
                <label className="block text-xs font-700 text-gray-600 uppercase tracking-wide mb-2">Password</label>
                <div className="relative">
                  <input className="ws-input pr-12" placeholder="Enter password"
                    type={showPass ? 'text' : 'password'}
                    value={form.password} onChange={e => setForm({...form, password: e.target.value})} />
                  <button type="button" onClick={() => setShowPass(!showPass)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 text-xl">
                    {showPass ? '🙈' : '👁️'}
                  </button>
                </div>
              </div>
              <div className="text-right">
                <a href="#" className="text-sm font-600" style={{color:'#00C896'}}>Forgot Password?</a>
              </div>
              <button type="submit" className="btn-primary w-full py-4 text-base" disabled={loading}>
                {loading ? (
                  <span className="flex items-center justify-center gap-2">
                    <svg className="animate-spin w-5 h-5" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
                    </svg>
                    Logging in...
                  </span>
                ) : 'Login Securely 🔒'}
              </button>
            </form>

            <div className="flex items-center gap-3 my-5">
              <div className="flex-1 h-px bg-gray-200" />
              <span className="text-gray-400 text-sm">or</span>
              <div className="flex-1 h-px bg-gray-200" />
            </div>

            <button className="w-full py-3.5 rounded-xl border border-gray-200 text-sm font-600 text-primary flex items-center justify-center gap-2 hover:bg-gray-50 transition-colors">
              🔑 Login with MPIN
            </button>

            <p className="text-center text-sm text-gray-500 mt-6">
              Don't have an account?{' '}
              <Link href="/signup" className="font-700" style={{color:'#00C896'}}>Sign Up</Link>
            </p>
          </div>

          <p className="text-center text-blue-300 text-xs mt-6">
            🛡️ 256-bit SSL · RBI Compliant · SEBI Registered
          </p>
        </div>
      </div>
    </div>
  )
}
