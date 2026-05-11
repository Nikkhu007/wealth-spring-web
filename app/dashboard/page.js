'use client'
import { useState, useEffect } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'

const DEFAULT_USER = {
  name: 'User', mobile: '', email: '',
  income: 50000, expenses: 30000, savedAmount: 10000,
  goal: 100000, risk: 'Medium', kycDone: false,
  pan: 'ABCDE1234F', aadhaarLast: '9012',
  bankName: 'HDFC', bankLast: '3456',
}

function Sidebar({ active, setActive, user, onLogout }) {
  const items = [
    { id: 'dashboard', icon: '🏠', label: 'Dashboard' },
    { id: 'identity', icon: '🔐', label: 'Verified Identity' },
    { id: 'budget', icon: '📊', label: 'Budget' },
    { id: 'invest', icon: '📈', label: 'Investments' },
    { id: 'ai', icon: '🤖', label: 'AI Advisor' },
    { id: 'profile', icon: '👤', label: 'Profile' },
    { id: 'advisor', icon: '🗓️', label: 'Book Advisor' },
  ]
  return (
    <aside className="w-64 min-h-screen border-r border-gray-100 flex flex-col" style={{ background: '#0A2540' }}>
      <div className="p-6 border-b border-white/10">
        <Link href="/" className="flex items-center gap-2">
          <span className="text-2xl">🌱</span>
          <span className="font-display text-xl font-800 text-white">WealthSpring</span>
        </Link>
      </div>

      <div className="p-4 border-b border-white/10">
        <div className="flex items-center gap-3 p-3 rounded-xl" style={{ background: 'rgba(255,255,255,0.06)' }}>
          <div className="w-10 h-10 rounded-full flex items-center justify-center font-800 text-primary flex-shrink-0" style={{ background: '#00C896' }}>
            {(user?.name?.[0] || 'U').toUpperCase()}
          </div>
          <div className="overflow-hidden">
            <p className="text-white text-sm font-700 truncate">{user?.name || 'User'}</p>
            <p className="text-blue-300 text-xs truncate">{user?.mobile || 'Not set'}</p>
          </div>
        </div>
        {user?.kycDone && (
          <div className="flex items-center gap-2 mt-2 px-2">
            <div className="w-2 h-2 rounded-full animate-pulse-green" style={{ background: '#00C896' }} />
            <span className="text-xs font-600" style={{ color: '#00C896' }}>KYC Verified</span>
          </div>
        )}
      </div>

      <nav className="flex-1 p-4 space-y-1">
        {items.map(item => (
          <button key={item.id} onClick={() => setActive(item.id)}
            className={`sidebar-item w-full text-left ${active === item.id ? 'active' : ''}`}
            style={active === item.id ? { background: 'rgba(0,200,150,0.15)', color: '#00C896' } : { color: 'rgba(255,255,255,0.6)' }}>
            <span className="text-lg">{item.icon}</span>
            <span>{item.label}</span>
          </button>
        ))}
      </nav>

      <div className="p-4 border-t border-white/10">
        <button onClick={onLogout} className="sidebar-item w-full text-left" style={{ color: 'rgba(255,100,100,0.8)' }}>
          <span className="text-lg">🚪</span>
          <span>Logout</span>
        </button>
      </div>
    </aside>
  )
}

function DashboardHome({ user }) {
  const income = Number(user.income) || 50000
  const expenses = Number(user.expenses) || 30000
  const savedAmount = Number(user.savedAmount) || 10000
  const goal = Number(user.goal) || 100000
  const savings = income - expenses
  const savingsRate = income > 0 ? (savings / income) * 100 : 0
  const goalProgress = Math.min(100, (savedAmount / goal) * 100)

  const monthLabels = ['Aug', 'Sep', 'Oct', 'Nov', 'Dec', 'Jan']
  const mockSavings = [savings * 0.7, savings * 0.8, savings * 0.75, savings * 0.9, savings * 0.85, savings].map(v => Math.max(100, v))
  const maxVal = Math.max(...mockSavings)

  return (
    <div className="space-y-6">
      {/* KYC Banner */}
      {user.kycDone && (
        <div className="flex items-center justify-between p-4 rounded-xl border" style={{ background: 'rgba(0,200,150,0.06)', borderColor: 'rgba(0,200,150,0.2)' }}>
          <div className="flex items-center gap-3">
            <span className="text-xl">🛡️</span>
            <div>
              <p className="text-sm font-700" style={{ color: '#00C896' }}>KYC Verified Account</p>
              <p className="text-xs text-gray-500">PAN · Aadhaar · Face · Bank — all verified</p>
            </div>
          </div>
          <div className="badge badge-green">✓ Active</div>
        </div>
      )}

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Monthly Income', value: `₹${income.toLocaleString('en-IN')}`, icon: '💰', color: '#00C896' },
          { label: 'Monthly Expenses', value: `₹${expenses.toLocaleString('en-IN')}`, icon: '💸', color: '#FF6B6B' },
          { label: 'Net Savings', value: `₹${savings.toLocaleString('en-IN')}`, icon: '📈', color: '#0078FF' },
          { label: 'Savings Rate', value: `${savingsRate.toFixed(1)}%`, icon: '⚡', color: '#FFB347' },
        ].map((stat, i) => (
          <div key={i} className="metric-card">
            <p className="text-xs text-gray-400 font-600 uppercase tracking-wide mb-2">{stat.label}</p>
            <p className="font-display text-2xl font-800" style={{ color: stat.color }}>{stat.value}</p>
            <span className="text-xl">{stat.icon}</span>
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Goal Progress */}
        <div className="ws-card">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-display text-lg font-800 text-primary">Emergency Fund Goal</h3>
            <span className="badge badge-green">{goalProgress.toFixed(0)}%</span>
          </div>
          <div className="progress-bar mb-3">
            <div className="progress-fill" style={{ width: `${Math.max(2, goalProgress)}%` }} />
          </div>
          <div className="flex justify-between text-sm text-gray-500">
            <span>₹{savedAmount.toLocaleString('en-IN')} saved</span>
            <span>Goal: ₹{goal.toLocaleString('en-IN')}</span>
          </div>
        </div>

        {/* Savings Chart */}
        <div className="ws-card">
          <h3 className="font-display text-lg font-800 text-primary mb-4">Savings Trend</h3>
          <div className="flex items-end gap-2 h-24">
            {mockSavings.map((val, i) => (
              <div key={i} className="flex-1 flex flex-col items-center gap-1">
                <div className="w-full rounded-t-md transition-all" style={{
                  height: `${Math.max(4, (val / maxVal) * 80)}px`,
                  background: i === mockSavings.length - 1 ? '#00C896' : 'rgba(10,37,64,0.15)',
                }} />
                <span className="text-xs text-gray-400">{monthLabels[i]}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Quick Tips */}
      <div className="ws-card">
        <h3 className="font-display text-lg font-800 text-primary mb-4">💡 AI Quick Tips</h3>
        <div className="space-y-3">
          {[
            { icon: '🎯', tip: `Save ₹${Math.round(savings * 0.3).toLocaleString('en-IN')} more to hit 40% savings rate` },
            { icon: '📈', tip: `${user.risk} risk profile — ${user.risk === 'Low' ? 'FDs & bonds suit you best' : user.risk === 'Medium' ? 'Balanced mutual funds recommended' : 'Equity SIPs are ideal for you'}` },
            { icon: '🏦', tip: 'Set up auto-debit SIP on salary day for consistent investing' },
          ].map((tip, i) => (
            <div key={i} className="flex items-start gap-3 p-3 rounded-xl" style={{ background: '#F8FAFB' }}>
              <span className="text-xl flex-shrink-0">{tip.icon}</span>
              <p className="text-sm text-gray-600 leading-relaxed">{tip.tip}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

function VerifiedIdentity({ user }) {
  const items = [
    { icon: '🪪', label: 'PAN Number', value: user.pan || 'ABCDE1234F', status: 'NSDL Verified' },
    { icon: '📋', label: 'Aadhaar Number', value: `XXXX XXXX ${user.aadhaarLast || '9012'}`, status: 'UIDAI OTP Verified' },
    { icon: '🤳', label: 'Face Liveness', value: '98.4% match confidence', status: 'AI Verified' },
    { icon: '🏦', label: 'Bank Account', value: `${user.bankName || 'HDFC'} ****${user.bankLast || '3456'}`, status: 'Penny Drop Done' },
    { icon: '📱', label: 'Registered Mobile', value: user.mobile || 'Not set', status: 'Verified' },
    { icon: '📧', label: 'Email Address', value: user.email || 'Not set', status: 'Verified' },
  ]

  return (
    <div className="space-y-6">
      <div className="ws-card" style={{ background: 'linear-gradient(135deg,#0A2540,#0d3060)', border: 'none' }}>
        <div className="flex items-center gap-4">
          <div className="text-5xl">🛡️</div>
          <div>
            <h2 className="font-display text-2xl font-800 text-white">Verified Identity</h2>
            <p className="text-blue-300 text-sm mt-1">All your KYC documents are verified and secure</p>
          </div>
          <div className="ml-auto badge badge-green">✓ Fully Verified</div>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        {items.map((item, i) => (
          <div key={i} className="ws-card flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl flex-shrink-0" style={{ background: 'rgba(0,200,150,0.1)' }}>
              {item.icon}
            </div>
            <div className="flex-1 overflow-hidden">
              <p className="text-xs text-gray-400 font-600 uppercase tracking-wide">{item.label}</p>
              <p className="text-base font-700 text-primary truncate">{item.value}</p>
              <p className="text-xs mt-0.5" style={{ color: '#00C896' }}>✓ {item.status}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="ws-card">
        <h3 className="font-display text-lg font-800 text-primary mb-4">🔒 Security Activity</h3>
        <table className="ws-table">
          <thead>
            <tr>
              <th>Event</th>
              <th>Date</th>
              <th>Device</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {[
              { event: 'KYC Completed', date: 'Today', device: 'Chrome · Windows', status: 'success' },
              { event: 'Account Login', date: 'Today', device: 'Chrome · Windows', status: 'success' },
              { event: 'PAN Verified', date: 'Today', device: 'NSDL API', status: 'success' },
              { event: 'Bank Linked', date: 'Today', device: 'NPCI · IMPS', status: 'success' },
            ].map((row, i) => (
              <tr key={i}>
                <td className="font-600 text-primary">{row.event}</td>
                <td className="text-gray-500">{row.date}</td>
                <td className="text-gray-500">{row.device}</td>
                <td><span className="badge badge-green text-xs py-1">✓ {row.status}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

function BudgetTab({ user }) {
  const income = Number(user.income) || 50000
  const expenses = Number(user.expenses) || 30000
  const categories = [
    { name: 'Housing', amount: Math.round(expenses * 0.35), color: '#0078FF' },
    { name: 'Food', amount: Math.round(expenses * 0.2), color: '#00C896' },
    { name: 'Transport', amount: Math.round(expenses * 0.15), color: '#FFB347' },
    { name: 'Entertainment', amount: Math.round(expenses * 0.1), color: '#FF6B6B' },
    { name: 'Others', amount: Math.round(expenses * 0.2), color: '#8A9BB0' },
  ]
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-3 gap-4">
        {[
          { label: 'Total Income', value: `₹${income.toLocaleString('en-IN')}`, color: '#00C896' },
          { label: 'Total Expenses', value: `₹${expenses.toLocaleString('en-IN')}`, color: '#FF6B6B' },
          { label: 'Net Balance', value: `₹${(income - expenses).toLocaleString('en-IN')}`, color: '#0078FF' },
        ].map((s, i) => (
          <div key={i} className="metric-card text-center">
            <p className="text-xs text-gray-400 font-600 uppercase tracking-wide mb-2">{s.label}</p>
            <p className="font-display text-2xl font-800" style={{ color: s.color }}>{s.value}</p>
          </div>
        ))}
      </div>
      <div className="ws-card">
        <h3 className="font-display text-lg font-800 text-primary mb-4">Expense Breakdown</h3>
        <div className="space-y-4">
          {categories.map((cat, i) => (
            <div key={i}>
              <div className="flex justify-between text-sm mb-1">
                <span className="font-600 text-primary">{cat.name}</span>
                <span className="text-gray-500">₹{cat.amount.toLocaleString('en-IN')} ({Math.round(cat.amount / expenses * 100)}%)</span>
              </div>
              <div className="progress-bar">
                <div className="progress-fill" style={{ width: `${cat.amount / expenses * 100}%`, background: cat.color }} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

function InvestTab({ user }) {
  const investments = [
    { name: 'HDFC Flexi Cap Fund', type: 'Mutual Fund', value: '₹1,25,000', change: '+7.2%', up: true, logo: 'HDFC', color: '#0078FF' },
    { name: 'Nifty 50 Index ETF', type: 'ETF · NSE', value: '₹87,250', change: '+3.1%', up: true, logo: 'NIFTY', color: '#FFB347' },
    { name: 'SBI Fixed Deposit', type: 'FD · 7.25% p.a.', value: '₹72,500', change: '7.25% p.a.', up: true, logo: 'FD', color: '#00C896' },
  ]
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-3 gap-4">
        {[
          { label: 'Total Invested', value: '₹2,84,750', color: '#0A2540' },
          { label: 'Total Returns', value: '+₹22,340', color: '#00C896' },
          { label: 'XIRR', value: '12.4%', color: '#0078FF' },
        ].map((s, i) => (
          <div key={i} className="metric-card text-center">
            <p className="text-xs text-gray-400 font-600 uppercase tracking-wide mb-2">{s.label}</p>
            <p className="font-display text-2xl font-800" style={{ color: s.color }}>{s.value}</p>
          </div>
        ))}
      </div>
      <div className="ws-card">
        <h3 className="font-display text-lg font-800 text-primary mb-4">Your Portfolio</h3>
        <table className="ws-table">
          <thead><tr><th>Investment</th><th>Type</th><th>Value</th><th>Returns</th></tr></thead>
          <tbody>
            {investments.map((inv, i) => (
              <tr key={i}>
                <td>
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-xl flex items-center justify-center text-xs font-800 text-white flex-shrink-0" style={{ background: inv.color }}>
                      {inv.logo}
                    </div>
                    <span className="font-600 text-primary text-sm">{inv.name}</span>
                  </div>
                </td>
                <td className="text-gray-500 text-sm">{inv.type}</td>
                <td className="font-700 text-primary">{inv.value}</td>
                <td><span className="font-700 text-sm" style={{ color: inv.up ? '#00C896' : '#FF6B6B' }}>
                  {inv.up ? '▲' : '▼'} {inv.change}
                </span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

function AITab({ user }) {
  const [messages, setMessages] = useState([
    { role: 'ai', text: `Hi ${user?.name?.split(' ')[0] || 'there'}! 👋 I'm your AI financial advisor. Based on your profile, here's what I recommend:\n\n• Your savings rate is ${user.income > 0 ? ((user.income - user.expenses) / user.income * 100).toFixed(1) : 40}% — great!\n• Consider SIP in equity funds given your ${user.risk} risk profile\n• Set up an emergency fund of 6 months expenses\n\nWhat would you like to know?` }
  ])
  const [input, setInput] = useState('')

  const send = () => {
    if (!input.trim()) return
    const userMsg = { role: 'user', text: input }
    const aiMsg = { role: 'ai', text: `Great question about "${input}"! Based on your financial profile with ₹${(Number(user.income) || 50000).toLocaleString('en-IN')} income and ${user.risk} risk appetite, I recommend consulting with a SEBI-registered advisor for personalized advice. Would you like to book a 1-on-1 session?` }
    setMessages(prev => [...prev, userMsg, aiMsg])
    setInput('')
  }

  return (
    <div className="ws-card flex flex-col" style={{ height: '70vh' }}>
      <div className="flex items-center gap-3 pb-4 border-b border-gray-100 mb-4">
        <div className="w-10 h-10 rounded-xl flex items-center justify-center text-xl" style={{ background: 'rgba(0,200,150,0.1)' }}>🤖</div>
        <div>
          <h3 className="font-display font-800 text-primary">AI Financial Advisor</h3>
          <p className="text-xs text-green-500 font-600">● Online</p>
        </div>
      </div>
      <div className="flex-1 overflow-y-auto space-y-4 mb-4">
        {messages.map((msg, i) => (
          <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-sm rounded-2xl px-4 py-3 text-sm leading-relaxed whitespace-pre-line ${msg.role === 'user' ? 'text-white' : 'bg-gray-50 text-gray-700'}`}
              style={msg.role === 'user' ? { background: '#0A2540' } : {}}>
              {msg.text}
            </div>
          </div>
        ))}
      </div>
      <div className="flex gap-3">
        <input className="ws-input flex-1" placeholder="Ask me anything about your finances..."
          value={input} onChange={e => setInput(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && send()} />
        <button className="btn-primary px-5" onClick={send}>Send</button>
      </div>
    </div>
  )
}

function ProfileTab({ user, onLogout }) {
  return (
    <div className="space-y-6">
      <div className="ws-card text-center">
        <div className="w-20 h-20 rounded-full mx-auto mb-4 flex items-center justify-center font-display text-3xl font-800 text-primary" style={{ background: '#00C896' }}>
          {(user?.name?.[0] || 'U').toUpperCase()}
        </div>
        <h2 className="font-display text-2xl font-800 text-primary">{user.name || 'User'}</h2>
        <p className="text-gray-500 text-sm mt-1">{user.email || 'No email set'}</p>
        {user.kycDone && <div className="badge badge-green mx-auto mt-3">🛡️ KYC Verified</div>}
      </div>
      <div className="ws-card">
        <h3 className="font-display text-lg font-800 text-primary mb-4">Account Details</h3>
        <div className="space-y-3">
          {[
            ['Mobile', user.mobile || 'Not set'],
            ['Email', user.email || 'Not set'],
            ['PAN', user.pan || 'Not verified'],
            ['Risk Profile', user.risk || 'Medium'],
            ['Account Status', user.kycDone ? 'KYC Verified ✓' : 'Pending KYC'],
          ].map(([label, value]) => (
            <div key={label} className="flex justify-between items-center py-2 border-b border-gray-50 last:border-0">
              <span className="text-sm text-gray-500 font-600">{label}</span>
              <span className="text-sm font-700 text-primary">{value}</span>
            </div>
          ))}
        </div>
      </div>
      <button onClick={onLogout} className="w-full py-3.5 rounded-xl text-sm font-700 transition-colors"
        style={{ background: 'rgba(255,100,100,0.08)', border: '1px solid rgba(255,100,100,0.2)', color: '#CC3333' }}>
        🚪 Logout
      </button>
    </div>
  )
}

function AdvisorTab() {
  const slots = ['Mon 10:00 AM', 'Mon 2:00 PM', 'Tue 11:00 AM', 'Tue 4:00 PM', 'Wed 9:00 AM', 'Wed 3:00 PM']
  const [selected, setSelected] = useState(null)
  return (
    <div className="space-y-6">
      <div className="ws-card">
        <h3 className="font-display text-xl font-800 text-primary mb-2">Book 1-on-1 Advisor Session</h3>
        <p className="text-gray-500 text-sm mb-6">Connect with a SEBI-registered human financial advisor for personalized wealth planning.</p>
        <div className="grid grid-cols-3 gap-3 mb-6">
          {slots.map((slot, i) => (
            <button key={i} onClick={() => setSelected(slot)}
              className={`py-3 rounded-xl text-sm font-600 border transition-all ${selected === slot ? 'border-secondary text-secondary bg-green-50' : 'border-gray-200 text-gray-600 hover:border-secondary hover:text-secondary'}`}>
              {slot}
            </button>
          ))}
        </div>
        <button className="btn-primary w-full py-4">
          {selected ? `Book: ${selected} →` : 'Select a time slot →'}
        </button>
      </div>
    </div>
  )
}

export default function DashboardPage() {
  const router = useRouter()
  const [active, setActive] = useState('dashboard')
  const [user, setUser] = useState(DEFAULT_USER)
  const [sidebarOpen, setSidebarOpen] = useState(false)

  useEffect(() => {
    const stored = localStorage.getItem('ws_user')
    if (stored) {
      setUser({ ...DEFAULT_USER, ...JSON.parse(stored) })
    }
  }, [])

  const handleLogout = () => {
    localStorage.removeItem('ws_user')
    router.push('/login')
  }

  const titles = {
    dashboard: '🏠 Dashboard',
    identity: '🔐 Verified Identity',
    budget: '📊 Budget',
    invest: '📈 Investments',
    ai: '🤖 AI Advisor',
    profile: '👤 Profile',
    advisor: '🗓️ Book Advisor',
  }

  return (
    <div className="flex min-h-screen bg-gray-50">
      {/* Desktop sidebar */}
      <div className="hidden lg:block sticky top-0 h-screen overflow-y-auto">
        <Sidebar active={active} setActive={setActive} user={user} onLogout={handleLogout} />
      </div>

      {/* Mobile sidebar */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-black/50" onClick={() => setSidebarOpen(false)} />
          <div className="absolute left-0 top-0 bottom-0">
            <Sidebar active={active} setActive={(id) => { setActive(id); setSidebarOpen(false) }} user={user} onLogout={handleLogout} />
          </div>
        </div>
      )}

      {/* Main content */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top bar */}
        <header className="sticky top-0 z-10 bg-white border-b border-gray-100 px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button className="lg:hidden" onClick={() => setSidebarOpen(true)}>
              <span className="text-2xl">☰</span>
            </button>
            <h1 className="font-display text-xl font-800 text-primary">{titles[active]}</h1>
          </div>
          <div className="flex items-center gap-3">
            {user.kycDone && <div className="badge badge-green hidden sm:flex">🛡️ Verified</div>}
            <div className="w-9 h-9 rounded-full flex items-center justify-center font-800 text-primary text-sm" style={{ background: '#00C896' }}>
              {(user?.name?.[0] || 'U').toUpperCase()}
            </div>
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1 p-6 overflow-y-auto">
          {active === 'dashboard' && <DashboardHome user={user} />}
          {active === 'identity' && <VerifiedIdentity user={user} />}
          {active === 'budget' && <BudgetTab user={user} />}
          {active === 'invest' && <InvestTab user={user} />}
          {active === 'ai' && <AITab user={user} />}
          {active === 'profile' && <ProfileTab user={user} onLogout={handleLogout} />}
          {active === 'advisor' && <AdvisorTab />}
        </main>
      </div>
    </div>
  )
}
