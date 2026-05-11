'use client'
import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'

const STEPS = ['PAN', 'Aadhaar', 'Selfie', 'Bank', 'Done']

function Stepper({ current }) {
  return (
    <div className="flex items-center justify-center gap-0 mb-10">
      {STEPS.map((label, i) => {
        const done = i < current
        const active = i === current
        return (
          <div key={i} className="flex items-center">
            <div className="flex flex-col items-center">
              <div className={`step-dot ${done ? 'done' : active ? 'active' : ''}`}>
                {done ? '✓' : i + 1}
              </div>
              <span className="text-xs mt-1 font-600" style={{color: active ? '#00C896' : done ? '#00C896' : '#8A9BB0'}}>{label}</span>
            </div>
            {i < STEPS.length - 1 && (
              <div className="h-0.5 w-12 mb-5 mx-1 transition-colors" style={{background: done ? '#00C896' : '#E8EDF2'}} />
            )}
          </div>
        )
      })}
    </div>
  )
}

function VerifyingScreen({ title, steps, onDone }) {
  const [idx, setIdx] = useState(0)
  useState(() => {
    let i = 0
    const t = setInterval(() => {
      i++
      if (i < steps.length) setIdx(i)
      else { clearInterval(t); setTimeout(onDone, 800) }
    }, 1200)
    return () => clearInterval(t)
  }, [])
  return (
    <div className="flex flex-col items-center justify-center py-12">
      <div className="w-16 h-16 rounded-full border-4 border-t-secondary border-gray-200 animate-spin mb-6" />
      <h3 className="font-display text-xl font-800 text-primary mb-6">{title}</h3>
      <div className="space-y-3 w-full max-w-xs">
        {steps.map((step, i) => (
          <div key={i} className="flex items-center gap-3 text-sm">
            <span>{i < idx ? '✅' : i === idx ? '⏳' : '⬜'}</span>
            <span style={{color: i <= idx ? '#0A2540' : '#8A9BB0'}} className="font-500">{step}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

function PANStep({ onNext, onSave }) {
  const [pan, setPan] = useState('')
  const [name, setName] = useState('')
  const [dob, setDob] = useState('')
  const [uploaded, setUploaded] = useState(false)
  const [verifying, setVerifying] = useState(false)
  const [error, setError] = useState('')

  const validate = () => {
    if (!/^[A-Z]{5}[0-9]{4}[A-Z]{1}$/.test(pan.toUpperCase())) { setError('Enter valid 10-character PAN (e.g. ABCDE1234F)'); return }
    if (!name || !dob) { setError('Please fill all fields'); return }
    setError('')
    onSave({ pan: pan.toUpperCase(), panName: name })
    setVerifying(true)
  }

  if (verifying) return <VerifyingScreen title="Verifying PAN with NSDL..."
    steps={['Checking PAN format','Cross-checking NSDL database','Verifying DOB match','PAN Verified ✓']} onDone={onNext} />

  return (
    <div>
      <div className="text-4xl mb-3">🪪</div>
      <h2 className="font-display text-2xl font-800 text-primary mb-2">PAN Verification</h2>
      <p className="text-gray-500 text-sm mb-6">Enter your Permanent Account Number for income tax identity verification</p>

      {error && <div className="bg-red-50 border border-red-200 text-red-600 text-sm rounded-xl p-3 mb-4">⚠️ {error}</div>}

      <div className="space-y-4">
        <div>
          <label className="block text-xs font-700 text-gray-600 uppercase tracking-wide mb-2">PAN Number *</label>
          <input className="ws-input font-700 tracking-widest text-lg uppercase" placeholder="ABCDE1234F"
            maxLength={10} value={pan} onChange={e => setPan(e.target.value.toUpperCase())} />
        </div>
        <div>
          <label className="block text-xs font-700 text-gray-600 uppercase tracking-wide mb-2">Full Name (as on PAN) *</label>
          <input className="ws-input uppercase font-600" placeholder="NIKHIL BORSE"
            value={name} onChange={e => setName(e.target.value.toUpperCase())} />
        </div>
        <div>
          <label className="block text-xs font-700 text-gray-600 uppercase tracking-wide mb-2">Date of Birth *</label>
          <input className="ws-input" type="date" value={dob} onChange={e => setDob(e.target.value)} />
        </div>
        <div>
          <label className="block text-xs font-700 text-gray-600 uppercase tracking-wide mb-2">Upload PAN Card</label>
          <div onClick={() => setUploaded(true)}
            className={`border-2 border-dashed rounded-xl p-6 text-center cursor-pointer transition-all ${uploaded ? 'border-secondary bg-green-50' : 'border-gray-200 hover:border-secondary hover:bg-gray-50'}`}>
            <div className="text-3xl mb-2">{uploaded ? '✅' : '📤'}</div>
            <p className="text-sm font-600" style={{color: uploaded ? '#00C896' : '#8A9BB0'}}>
              {uploaded ? 'pan_card.jpg uploaded!' : 'Click to upload PAN card photo'}
            </p>
            <p className="text-xs text-gray-400 mt-1">{uploaded ? '1.2 MB' : 'JPG, PNG or PDF · Max 5MB'}</p>
          </div>
        </div>
        <div className="rounded-xl p-3 text-sm" style={{background:'rgba(0,120,255,0.06)',border:'1px solid rgba(0,120,255,0.15)',color:'#0066CC'}}>
          🔍 PAN details will be verified with NSDL / CDSL database
        </div>
        <button className="btn-primary w-full py-4" onClick={validate}>Verify PAN →</button>
      </div>
    </div>
  )
}

function AadhaarStep({ onNext, onSave }) {
  const [aadhaar, setAadhaar] = useState('')
  const [otpSent, setOtpSent] = useState(false)
  const [otp, setOtp] = useState(['','','','','',''])
  const [consent, setConsent] = useState(false)
  const [verifying, setVerifying] = useState(false)
  const [error, setError] = useState('')

  const fmt = v => { const d = v.replace(/\D/g,'').slice(0,12); return d.replace(/(\d{4})(\d{0,4})(\d{0,4})/,(_,a,b,c)=>[a,b,c].filter(Boolean).join(' ')) }

  const sendOTP = () => {
    if (aadhaar.replace(/\s/g,'').length !== 12) { setError('Enter valid 12-digit Aadhaar number'); return }
    if (!consent) { setError('Please provide consent'); return }
    setError('')
    onSave({ aadhaarLast: aadhaar.replace(/\s/g,'').slice(-4) })
    setOtpSent(true)
  }

  const handleOtp = (val, i) => {
    const n = [...otp]; n[i] = val; setOtp(n)
    if (val && i < 5) document.getElementById(`otp-${i+1}`)?.focus()
  }

  const verifyOTP = () => {
    if (otp.join('').length !== 6) { setError('Enter complete 6-digit OTP'); return }
    setError('')
    setVerifying(true)
  }

  if (verifying) return <VerifyingScreen title="Verifying Aadhaar OTP..."
    steps={['Validating OTP with UIDAI','Fetching Aadhaar details','Matching name & DOB','Aadhaar Verified ✓']} onDone={onNext} />

  if (otpSent) return (
    <div>
      <div className="text-4xl mb-3">📱</div>
      <h2 className="font-display text-2xl font-800 text-primary mb-2">Enter OTP</h2>
      <p className="text-gray-500 text-sm mb-6">
        6-digit OTP sent to your Aadhaar-registered mobile ending in <strong style={{color:'#00C896'}}>***7654</strong>
      </p>
      {error && <div className="bg-red-50 border border-red-200 text-red-600 text-sm rounded-xl p-3 mb-4">⚠️ {error}</div>}
      <div className="flex gap-3 justify-center mb-6">
        {otp.map((val,i) => (
          <input key={i} id={`otp-${i}`} className={`otp-input ${val ? 'filled' : ''}`}
            maxLength={1} value={val}
            onChange={e => handleOtp(e.target.value, i)}
            onKeyDown={e => e.key==='Backspace' && !val && i>0 && document.getElementById(`otp-${i-1}`)?.focus()} />
        ))}
      </div>
      <div className="rounded-xl p-3 text-sm mb-4" style={{background:'rgba(0,120,255,0.06)',border:'1px solid rgba(0,120,255,0.15)',color:'#0066CC'}}>
        💡 For demo: enter any 6 digits to continue
      </div>
      <button className="btn-primary w-full py-4 mb-3" onClick={verifyOTP}>Verify Aadhaar OTP →</button>
      <button className="btn-outline w-full py-3.5" onClick={() => setOtpSent(false)}>← Change Aadhaar</button>
    </div>
  )

  return (
    <div>
      <div className="text-4xl mb-3">📋</div>
      <h2 className="font-display text-2xl font-800 text-primary mb-2">Aadhaar Verification</h2>
      <p className="text-gray-500 text-sm mb-6">UIDAI-based verification via OTP on your Aadhaar-linked mobile</p>
      {error && <div className="bg-red-50 border border-red-200 text-red-600 text-sm rounded-xl p-3 mb-4">⚠️ {error}</div>}
      <div className="space-y-4">
        <div>
          <label className="block text-xs font-700 text-gray-600 uppercase tracking-wide mb-2">Aadhaar Number *</label>
          <input className="ws-input font-700 tracking-widest text-lg" placeholder="1234 5678 9012"
            value={aadhaar} onChange={e => setAadhaar(fmt(e.target.value))} />
        </div>
        <div className="rounded-xl p-3 text-sm" style={{background:'rgba(255,179,71,0.08)',border:'1px solid rgba(255,179,71,0.2)',color:'#CC8800'}}>
          ⚠️ OTP will be sent to your Aadhaar-registered mobile number
        </div>
        <label className="flex items-start gap-3 cursor-pointer" onClick={() => setConsent(!consent)}>
          <div className="w-5 h-5 rounded flex items-center justify-center flex-shrink-0 mt-0.5 border-2 transition-colors"
            style={{background: consent ? '#00C896' : 'white', borderColor: consent ? '#00C896' : '#E8EDF2'}}>
            {consent && <span className="text-white text-xs font-800">✓</span>}
          </div>
          <span className="text-sm text-gray-600">I consent to UIDAI verification as per the IT Act 2000</span>
        </label>
        <button className="btn-primary w-full py-4" onClick={sendOTP}>Send OTP to Aadhaar Mobile →</button>
      </div>
    </div>
  )
}

function SelfieStep({ onNext }) {
  const [captured, setCaptured] = useState(false)
  const [verifying, setVerifying] = useState(false)

  if (verifying) return <VerifyingScreen title="Running Face Match AI..."
    steps={['Detecting face landmarks','Liveness check passed','Matching with Aadhaar photo','Face Verified ✓ (98.4% match)']} onDone={onNext} />

  return (
    <div className="text-center">
      <div className="text-4xl mb-3">🤳</div>
      <h2 className="font-display text-2xl font-800 text-primary mb-2">Liveness Check</h2>
      <p className="text-gray-500 text-sm mb-8">Take a selfie for face verification against your Aadhaar photo</p>

      <div onClick={() => !captured && setCaptured(true)}
        className={`w-48 h-48 rounded-full mx-auto mb-6 flex flex-col items-center justify-center cursor-pointer border-4 border-dashed transition-all ${captured ? 'border-secondary bg-green-50' : 'border-gray-300 hover:border-secondary bg-gray-50'}`}>
        <span className="text-6xl">{captured ? '✅' : '👤'}</span>
        {captured && <span className="text-secondary text-sm font-600 mt-2">Captured!</span>}
      </div>

      <p className="text-gray-500 text-sm mb-6">
        {captured ? 'Great! Click verify to continue' : 'Click the circle to capture selfie'}
      </p>

      <div className="rounded-xl p-4 text-sm text-left mb-6" style={{background:'rgba(0,120,255,0.06)',border:'1px solid rgba(0,120,255,0.15)',color:'#0066CC'}}>
        ✅ Good lighting, face clearly visible<br/>
        ✅ Look directly at camera<br/>
        ✅ No glasses or mask
      </div>

      {!captured ? (
        <button className="btn-primary w-full py-4" onClick={() => setCaptured(true)}>📷 Capture Selfie</button>
      ) : (
        <button className="btn-primary w-full py-4" onClick={() => setVerifying(true)}>✅ Verify & Continue →</button>
      )}
    </div>
  )
}

function BankStep({ onNext, onSave }) {
  const [tab, setTab] = useState('account')
  const [form, setForm] = useState({ holderName:'', accountNo:'', confirmNo:'', ifsc:'', upi:'' })
  const [verifying, setVerifying] = useState(false)
  const [error, setError] = useState('')

  const verify = () => {
    if (tab === 'account') {
      if (!form.holderName || !form.accountNo || !form.ifsc) { setError('Please fill all bank details'); return }
      if (form.accountNo !== form.confirmNo) { setError('Account numbers do not match'); return }
      onSave({ bankName: form.ifsc.slice(0,4), bankLast: form.accountNo.slice(-4), bankIfsc: form.ifsc })
    } else {
      if (!form.upi) { setError('Please enter UPI ID'); return }
      onSave({ bankName: 'UPI', bankLast: '****' })
    }
    setError('')
    setVerifying(true)
  }

  if (verifying) return <VerifyingScreen title="Verifying Bank Account..."
    steps={['Validating IFSC code with RBI','Initiating ₹1 penny drop','Processing via NPCI/IMPS','Bank Account Verified ✓']} onDone={onNext} />

  return (
    <div>
      <div className="text-4xl mb-3">🏦</div>
      <h2 className="font-display text-2xl font-800 text-primary mb-2">Link Bank Account</h2>
      <p className="text-gray-500 text-sm mb-6">Penny drop verification — ₹1 test deposit will be made and refunded</p>
      {error && <div className="bg-red-50 border border-red-200 text-red-600 text-sm rounded-xl p-3 mb-4">⚠️ {error}</div>}

      <div className="flex bg-gray-100 rounded-xl p-1 mb-6">
        {['account','upi'].map(t => (
          <button key={t} onClick={() => setTab(t)}
            className={`flex-1 py-2.5 rounded-xl text-sm font-600 transition-all ${tab===t ? 'bg-white shadow text-primary' : 'text-gray-500'}`}>
            {t === 'account' ? 'Account Details' : 'UPI ID'}
          </button>
        ))}
      </div>

      <div className="space-y-4">
        {tab === 'account' ? (<>
          <div>
            <label className="block text-xs font-700 text-gray-600 uppercase tracking-wide mb-2">Account Holder Name *</label>
            <input className="ws-input uppercase font-600" placeholder="NIKHIL BORSE"
              value={form.holderName} onChange={e => setForm({...form, holderName: e.target.value.toUpperCase()})} />
          </div>
          <div>
            <label className="block text-xs font-700 text-gray-600 uppercase tracking-wide mb-2">Account Number *</label>
            <input className="ws-input font-700 tracking-wider" placeholder="Enter account number" type="password"
              value={form.accountNo} onChange={e => setForm({...form, accountNo: e.target.value})} />
          </div>
          <div>
            <label className="block text-xs font-700 text-gray-600 uppercase tracking-wide mb-2">Confirm Account Number *</label>
            <input className="ws-input font-700 tracking-wider" placeholder="Re-enter account number"
              value={form.confirmNo} onChange={e => setForm({...form, confirmNo: e.target.value})} />
          </div>
          <div>
            <label className="block text-xs font-700 text-gray-600 uppercase tracking-wide mb-2">IFSC Code *</label>
            <input className="ws-input uppercase font-700 tracking-wider" placeholder="HDFC0001234"
              value={form.ifsc} onChange={e => setForm({...form, ifsc: e.target.value.toUpperCase()})} />
          </div>
        </>) : (
          <div>
            <label className="block text-xs font-700 text-gray-600 uppercase tracking-wide mb-2">UPI ID *</label>
            <input className="ws-input" placeholder="yourname@upi"
              value={form.upi} onChange={e => setForm({...form, upi: e.target.value})} />
          </div>
        )}
        <div className="rounded-xl p-3 text-sm" style={{background:'rgba(255,179,71,0.08)',border:'1px solid rgba(255,179,71,0.2)',color:'#CC8800'}}>
          🔄 A refundable ₹1 will be sent to verify your account
        </div>
        <button className="btn-primary w-full py-4" onClick={verify}>Verify Bank Account →</button>
      </div>
    </div>
  )
}

function SuccessStep({ kycData, router }) {
  const items = [
    {icon:'🪪', title:'PAN Verification', detail:`${kycData.pan || 'ABCDE1234F'} · NSDL Verified`},
    {icon:'📋', title:'Aadhaar Verification', detail:`****${kycData.aadhaarLast || '9012'} · UIDAI OTP Verified`},
    {icon:'🤳', title:'Face Match', detail:'98.4% match · Liveness passed'},
    {icon:'🏦', title:'Bank Account', detail:`${kycData.bankName || 'HDFC'} ****${kycData.bankLast || '3456'} · Penny drop done`},
  ]

  const complete = () => {
    const user = JSON.parse(localStorage.getItem('ws_user') || '{}')
    localStorage.setItem('ws_user', JSON.stringify({ ...user, ...kycData, kycDone: true }))
    router.push('/dashboard')
  }

  return (
    <div className="text-center">
      <div className="text-7xl mb-4">🎉</div>
      <h2 className="font-display text-3xl font-800 text-primary mb-2">
        KYC <span style={{color:'#00C896'}}>Complete!</span>
      </h2>
      <p className="text-gray-500 text-sm mb-8">Your account is fully verified and activated</p>

      <div className="space-y-3 mb-8 text-left">
        {items.map((item,i) => (
          <div key={i} className="flex items-center gap-3 p-4 bg-gray-50 rounded-xl border border-gray-100">
            <span className="text-2xl">{item.icon}</span>
            <div className="flex-1">
              <p className="text-xs text-gray-400 font-600">{item.title}</p>
              <p className="text-sm font-700 text-primary">{item.detail}</p>
            </div>
            <div className="w-7 h-7 rounded-full flex items-center justify-center text-white text-xs font-800" style={{background:'#00C896'}}>✓</div>
          </div>
        ))}
      </div>

      <button className="btn-primary w-full py-4 text-base" onClick={complete}>
        Go to Dashboard 🚀
      </button>
    </div>
  )
}

export default function KYCPage() {
  const router = useRouter()
  const [step, setStep] = useState(0)
  const [kycData, setKycData] = useState({})
  const save = (data) => setKycData(p => ({...p,...data}))
  const next = () => setStep(s => s+1)

  return (
    <div className="min-h-screen" style={{background:'#F8FAFB'}}>
      {/* Header */}
      <div className="sticky top-0 z-10 bg-white border-b border-gray-100 shadow-sm">
        <div className="max-w-2xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <span className="text-2xl">🌱</span>
            <span className="font-display text-lg font-800 text-primary">WealthSpring</span>
          </Link>
          <div className="badge badge-blue">🛡️ KYC Verification</div>
        </div>
      </div>

      <div className="max-w-lg mx-auto px-6 py-10">
        <Stepper current={step} />
        <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
          {step === 0 && <PANStep onNext={next} onSave={save} />}
          {step === 1 && <AadhaarStep onNext={next} onSave={save} />}
          {step === 2 && <SelfieStep onNext={next} />}
          {step === 3 && <BankStep onNext={next} onSave={save} />}
          {step === 4 && <SuccessStep kycData={kycData} router={router} />}
        </div>
        <p className="text-center text-gray-400 text-xs mt-6">
          🔒 256-bit SSL Encrypted · RBI Compliant · SEBI Registered
        </p>
      </div>
    </div>
  )
}
