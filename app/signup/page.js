'use client'
import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'

export default function SignupPage() {
  const router = useRouter()
  const [form, setForm] = useState({ firstName:'', lastName:'', email:'', mobile:'', password:'' })
  const [loading, setLoading] = useState(false)
  const [agreed, setAgreed] = useState(false)
  const [showPass, setShowPass] = useState(false)
  const [error, setError] = useState('')

  const getStrength = (p) => {
    let s = 0
    if (p.length >= 8) s++
    if (/[A-Z]/.test(p)) s++
    if (/[0-9]/.test(p)) s++
    if (/[^A-Za-z0-9]/.test(p)) s++
    return s
  }
  const strength = getStrength(form.password)
  const strengthColors = ['#FF6B6B','#FFB347','#FFB347','#00C896']
  const strengthLabels = ['Weak','Fair','Good','Strong ✓']

  const handleSignup = (e) => {
    e.preventDefault()
    if (!form.firstName || !form.mobile || !form.password) { setError('Please fill all required fields'); return }
    if (!agreed) { setError('Please agree to Terms & Privacy Policy'); return }
    if (strength < 2) { setError('Please use a stronger password'); return }
    setError('')
    setLoading(true)
    setTimeout(() => {
      localStorage.setItem('ws_user', JSON.stringify({
        ...form,
        name: `${form.firstName} ${form.lastName}`.trim(),
        kycDone: false,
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
            Start your<br/>
            <span style={{color:'#00C896'}}>wealth journey.</span>
          </h2>
          <p className="text-blue-300 text-lg mb-10">Create your free account in 2 minutes. No credit card required.</p>
          {[
            {icon:'✅', text:'Free forever plan'},
            {icon:'✅', text:'Complete KYC in 3 minutes'},
            {icon:'✅', text:'AI-powered financial advice'},
            {icon:'✅', text:'SEBI & RBI compliant'},
          ].map((item,i) => (
            <div key={i} className="flex items-center gap-3 mb-3">
              <span>{item.icon}</span>
              <span className="text-blue-200 font-600">{item.text}</span>
            </div>
          ))}
        </div>
        <p className="text-blue-400 text-sm">© 2026 WealthSpring. All rights reserved.</p>
      </div>

      {/* Right panel */}
      <div className="flex-1 flex items-center justify-center p-6 overflow-y-auto">
        <div className="w-full max-w-md py-6">
          <div className="bg-white rounded-3xl p-8 shadow-2xl">
            <div className="text-center mb-8">
              <div className="text-5xl mb-3">🌱</div>
              <h1 className="font-display text-2xl font-800 text-primary">Create Account</h1>
              <p className="text-gray-500 text-sm mt-1">Start your wealth journey today</p>
            </div>

            {error && (
              <div className="bg-red-50 border border-red-200 text-red-600 text-sm rounded-xl p-3 mb-4">
                ⚠️ {error}
              </div>
            )}

            <form onSubmit={handleSignup} className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-700 text-gray-600 uppercase tracking-wide mb-2">First Name *</label>
                  <input className="ws-input" placeholder="Nikhil"
                    value={form.firstName} onChange={e => setForm({...form, firstName: e.target.value})} />
                </div>
                <div>
                  <label className="block text-xs font-700 text-gray-600 uppercase tracking-wide mb-2">Last Name</label>
                  <input className="ws-input" placeholder="Borse"
                    value={form.lastName} onChange={e => setForm({...form, lastName: e.target.value})} />
                </div>
              </div>
              <div>
                <label className="block text-xs font-700 text-gray-600 uppercase tracking-wide mb-2">Email Address</label>
                <input className="ws-input" placeholder="nikhil@example.com" type="email"
                  value={form.email} onChange={e => setForm({...form, email: e.target.value})} />
              </div>
              <div>
                <label className="block text-xs font-700 text-gray-600 uppercase tracking-wide mb-2">Mobile Number *</label>
                <input className="ws-input" placeholder="+91 98765 43210" type="tel"
                  value={form.mobile} onChange={e => setForm({...form, mobile: e.target.value})} />
              </div>
              <div>
                <label className="block text-xs font-700 text-gray-600 uppercase tracking-wide mb-2">Password *</label>
                <div className="relative">
                  <input className="ws-input pr-12" placeholder="Min 8 characters"
                    type={showPass ? 'text' : 'password'}
                    value={form.password} onChange={e => setForm({...form, password: e.target.value})} />
                  <button type="button" onClick={() => setShowPass(!showPass)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 text-xl">
                    {showPass ? '🙈' : '👁️'}
                  </button>
                </div>
                {form.password.length > 0 && (
                  <div className="mt-2">
                    <div className="flex gap-1 mb-1">
                      {[0,1,2,3].map(i => (
                        <div key={i} className="flex-1 h-1 rounded-full transition-all" style={{background: i < strength ? strengthColors[strength-1] : '#E8EDF2'}} />
                      ))}
                    </div>
                    <p className="text-xs font-600" style={{color: strengthColors[strength-1] || '#8A9BB0'}}>
                      {strength > 0 ? `Strength: ${strengthLabels[strength-1]}` : ''}
                    </p>
                  </div>
                )}
              </div>

              <label className="flex items-start gap-3 cursor-pointer">
                <div onClick={() => setAgreed(!agreed)}
                  className="w-5 h-5 rounded flex items-center justify-center flex-shrink-0 mt-0.5 border-2 transition-colors"
                  style={{background: agreed ? '#00C896' : 'white', borderColor: agreed ? '#00C896' : '#E8EDF2'}}>
                  {agreed && <span className="text-white text-xs font-800">✓</span>}
                </div>
                <span className="text-sm text-gray-600">
                  I agree to the{' '}
                  <a href="#" className="font-700" style={{color:'#00C896'}}>Terms of Service</a>
                  {' '}and{' '}
                  <a href="#" className="font-700" style={{color:'#00C896'}}>Privacy Policy</a>
                </span>
              </label>

              <button type="submit" className="btn-primary w-full py-4 text-base" disabled={loading}>
                {loading ? (
                  <span className="flex items-center justify-center gap-2">
                    <svg className="animate-spin w-5 h-5" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
                    </svg>
                    Creating account...
                  </span>
                ) : 'Create Account →'}
              </button>
            </form>

            <p className="text-center text-sm text-gray-500 mt-6">
              Already have an account?{' '}
              <Link href="/login" className="font-700" style={{color:'#00C896'}}>Login</Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
