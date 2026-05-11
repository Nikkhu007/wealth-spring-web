'use client'
import Link from 'next/link'
import { useState, useEffect } from 'react'

function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', fn)
    return () => window.removeEventListener('scroll', fn)
  }, [])
  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-white/95 backdrop-blur-md shadow-sm border-b border-gray-100' : 'bg-transparent'}`}>
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-2xl">🌱</span>
          <span className="font-display text-xl font-800 text-primary">WealthSpring</span>
        </div>
        <div className="hidden md:flex items-center gap-8">
          <a href="#features" className="nav-link">Features</a>
          <a href="#kyc" className="nav-link">KYC Process</a>
          <a href="#security" className="nav-link">Security</a>
          <a href="#about" className="nav-link">About</a>
        </div>
        <div className="flex items-center gap-3">
          <Link href="/login" className="btn-outline text-sm px-5 py-2.5">Login</Link>
          <Link href="/signup" className="btn-primary text-sm px-5 py-2.5">Get Started</Link>
        </div>
      </div>
    </nav>
  )
}

function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden" style={{background:'linear-gradient(135deg,#0A2540 0%,#0d3060 50%,#0A2540 100%)'}}>
      <div className="absolute inset-0 grid-bg" />
      <div className="absolute top-20 right-20 w-96 h-96 rounded-full opacity-10" style={{background:'radial-gradient(circle,#00C896,transparent)'}} />
      <div className="absolute bottom-20 left-10 w-64 h-64 rounded-full opacity-8" style={{background:'radial-gradient(circle,#0078FF,transparent)'}} />

      <div className="max-w-6xl mx-auto px-6 pt-20 pb-10 w-full">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <div className="badge badge-green mb-6 animate-fade-up" style={{opacity:0}}>
              <span>🛡️</span> SEBI Registered · RBI Compliant
            </div>
            <h1 className="font-display text-5xl lg:text-6xl font-800 text-white leading-tight mb-6 animate-fade-up delay-100" style={{opacity:0}}>
              Grow Your Money
              <span className="block gradient-text">Smarter, Not Harder</span>
            </h1>
            <p className="text-lg text-blue-200 leading-relaxed mb-8 animate-fade-up delay-200" style={{opacity:0}}>
              India's most trusted wealth management platform. Track expenses, plan budgets, invest smart, and complete KYC in under 3 minutes.
            </p>
            <div className="flex flex-wrap gap-4 animate-fade-up delay-300" style={{opacity:0}}>
              <Link href="/signup" className="btn-primary text-base px-8 py-4">
                Start for Free 🚀
              </Link>
              <Link href="/dashboard" className="btn-outline text-base px-8 py-4" style={{color:'white',borderColor:'rgba(255,255,255,0.3)'}}>
                View Dashboard →
              </Link>
            </div>
            <div className="flex items-center gap-6 mt-10 animate-fade-up delay-400" style={{opacity:0}}>
              {[['50K+','Users'],['₹200Cr+','Managed'],['4.8★','Rating']].map(([val,label]) => (
                <div key={label}>
                  <div className="font-display text-2xl font-800 text-secondary">{val}</div>
                  <div className="text-sm text-blue-300">{label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Hero card mockup */}
          <div className="hidden lg:block animate-float">
            <div className="relative">
              <div className="glass rounded-3xl p-6 shadow-2xl">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <p className="text-blue-300 text-sm font-600">Good morning,</p>
                    <p className="text-white text-xl font-display font-700">Nikhil Borse 👋</p>
                  </div>
                  <div className="w-10 h-10 rounded-full flex items-center justify-center text-primary font-800" style={{background:'#00C896'}}>N</div>
                </div>
                <div className="rounded-2xl p-5 mb-4" style={{background:'rgba(0,200,150,0.15)',border:'1px solid rgba(0,200,150,0.2)'}}>
                  <p className="text-blue-300 text-xs font-600 mb-1">MONTHLY NET SAVINGS</p>
                  <p className="text-white font-display text-4xl font-800">₹20,000</p>
                  <p className="text-secondary text-sm mt-1">▲ 40% savings rate</p>
                </div>
                <div className="grid grid-cols-2 gap-3 mb-4">
                  {[['🛡️','KYC Verified','Active'],['📈','Investments','₹1.2L'],['💰','Budget','On Track'],['🤖','AI Advisor','Ready']].map(([icon,label,val]) => (
                    <div key={label} className="rounded-xl p-3" style={{background:'rgba(255,255,255,0.06)'}}>
                      <span className="text-lg">{icon}</span>
                      <p className="text-blue-300 text-xs mt-1">{label}</p>
                      <p className="text-white text-sm font-700">{val}</p>
                    </div>
                  ))}
                </div>
                <div className="flex items-center gap-2 rounded-xl p-3" style={{background:'rgba(0,200,150,0.1)',border:'1px solid rgba(0,200,150,0.2)'}}>
                  <span>✅</span>
                  <span className="text-secondary text-sm font-600">PAN · Aadhaar · Face · Bank verified</span>
                </div>
              </div>
              {/* Floating badges */}
              <div className="absolute -top-4 -right-4 glass rounded-xl px-4 py-2 text-white text-sm font-600">
                🔒 256-bit SSL
              </div>
              <div className="absolute -bottom-4 -left-4 glass rounded-xl px-4 py-2 text-secondary text-sm font-600">
                ₹1 Penny Drop ✓
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function FeaturesSection() {
  const features = [
    { icon:'📊', title:'Smart Budget Tracking', desc:'Track every rupee. Get AI-powered insights on where your money goes and where to cut.' },
    { icon:'📈', title:'Intelligent Investing', desc:'Personalized investment recommendations based on your risk profile. SIPs, ETFs, FDs — all in one place.' },
    { icon:'🤖', title:'AI Financial Advisor', desc:'24/7 AI advisor that understands your financial goals and gives actionable advice in plain Hindi/English.' },
    { icon:'🛡️', title:'Full KYC Compliance', desc:'PAN verification, Aadhaar OTP, face liveness check, and bank penny drop — all under 3 minutes.' },
    { icon:'🏦', title:'Bank Account Linking', desc:'Securely link your bank via penny drop verification. NPCI & RBI compliant process.' },
    { icon:'🗓️', title:'1-on-1 Advisor Booking', desc:'Book sessions with SEBI-registered human advisors for personalized wealth planning.' },
  ]
  return (
    <section id="features" className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <div className="badge badge-green mb-4 mx-auto">Everything You Need</div>
          <h2 className="font-display text-4xl font-800 text-primary mb-4">Built for Modern India</h2>
          <p className="text-gray-500 text-lg max-w-2xl mx-auto">From salary tracking to smart investing — WealthSpring covers every aspect of your financial life.</p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f,i) => (
            <div key={i} className="ws-card group">
              <div className="text-4xl mb-4">{f.icon}</div>
              <h3 className="font-display text-lg font-700 text-primary mb-2">{f.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function KYCSection() {
  const steps = [
    { icon:'🪪', title:'PAN Verification', desc:'10-digit PAN verified against NSDL/CDSL database in real-time.', badge:'Instant' },
    { icon:'📋', title:'Aadhaar + OTP', desc:'UIDAI-based Aadhaar verification with OTP on your registered mobile.', badge:'Secure' },
    { icon:'🤳', title:'Face Liveness Check', desc:'AI-powered face match with 98%+ accuracy. Anti-spoofing enabled.', badge:'AI Powered' },
    { icon:'🏦', title:'Bank Penny Drop', desc:'₹1 refundable penny drop via NPCI/IMPS to verify your bank account.', badge:'Verified' },
  ]
  return (
    <section id="kyc" className="py-24" style={{background:'#F8FAFB'}}>
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <div className="badge badge-green mb-4">RBI Mandated</div>
            <h2 className="font-display text-4xl font-800 text-primary mb-4">KYC in Under 3 Minutes</h2>
            <p className="text-gray-500 text-lg mb-10 leading-relaxed">
              Our streamlined KYC process is fully compliant with RBI & SEBI regulations. Complete your verification once and unlock all features.
            </p>
            <div className="space-y-4">
              {steps.map((step, i) => (
                <div key={i} className="flex items-start gap-4 bg-white rounded-2xl p-4 border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl flex-shrink-0" style={{background:'rgba(0,200,150,0.1)'}}>
                    {step.icon}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h4 className="font-700 text-primary text-sm">{step.title}</h4>
                      <span className="badge badge-green text-xs py-0.5 px-2">{step.badge}</span>
                    </div>
                    <p className="text-gray-500 text-xs leading-relaxed">{step.desc}</p>
                  </div>
                  <div className="w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0" style={{background:'#00C896'}}>
                    <span className="text-white text-xs font-700">{i+1}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="relative">
            <div className="ws-card p-8">
              <div className="text-center mb-6">
                <div className="w-20 h-20 rounded-full mx-auto mb-4 flex items-center justify-center text-4xl" style={{background:'rgba(0,200,150,0.1)',border:'3px solid rgba(0,200,150,0.3)'}}>
                  🎉
                </div>
                <h3 className="font-display text-2xl font-800 text-primary">KYC Complete!</h3>
                <p className="text-gray-500 text-sm mt-1">Your account is fully verified</p>
              </div>
              {[
                {icon:'🪪', label:'PAN Verification', detail:'ABCDE1234F · NSDL Verified'},
                {icon:'📋', label:'Aadhaar', detail:'****9012 · UIDAI OTP Verified'},
                {icon:'🤳', label:'Face Match', detail:'98.4% match · Liveness passed'},
                {icon:'🏦', label:'Bank Account', detail:'HDFC ****3456 · Penny drop done'},
              ].map((item,i) => (
                <div key={i} className="flex items-center gap-3 py-3 border-b border-gray-50 last:border-0">
                  <span className="text-xl">{item.icon}</span>
                  <div className="flex-1">
                    <p className="text-xs text-gray-400 font-600">{item.label}</p>
                    <p className="text-sm font-700 text-primary">{item.detail}</p>
                  </div>
                  <div className="w-6 h-6 rounded-full flex items-center justify-center text-white text-xs font-800" style={{background:'#00C896'}}>✓</div>
                </div>
              ))}
              <Link href="/kyc" className="btn-primary w-full mt-6 block text-center">
                Start KYC Now →
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function SecuritySection() {
  return (
    <section id="security" className="py-24" style={{background:'linear-gradient(135deg,#0A2540,#0d3060)'}}>
      <div className="max-w-6xl mx-auto px-6 text-center">
        <div className="badge badge-green mb-6 mx-auto">Bank-Grade Security</div>
        <h2 className="font-display text-4xl font-800 text-white mb-4">Your Money. Your Data. Protected.</h2>
        <p className="text-blue-300 text-lg mb-16 max-w-2xl mx-auto">We use the same security standards as India's top banks. Your data is never sold, never shared.</p>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            {icon:'🔒', title:'256-bit SSL', desc:'All data encrypted in transit and at rest'},
            {icon:'🛡️', title:'RBI Compliant', desc:'Fully compliant with RBI data protection norms'},
            {icon:'🏛️', title:'SEBI Registered', desc:'Registered investment advisor under SEBI'},
            {icon:'🔐', title:'2FA Security', desc:'Two-factor authentication on every login'},
          ].map((item,i) => (
            <div key={i} className="glass rounded-2xl p-6 text-center">
              <div className="text-4xl mb-3">{item.icon}</div>
              <h4 className="font-display font-700 text-white mb-2">{item.title}</h4>
              <p className="text-blue-300 text-sm leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function CTASection() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <div className="text-6xl mb-6">🌱</div>
        <h2 className="font-display text-5xl font-800 text-primary mb-6">
          Start Your Wealth Journey
          <span className="block gradient-text">Today. For Free.</span>
        </h2>
        <p className="text-gray-500 text-lg mb-10">Join 50,000+ Indians who trust WealthSpring with their financial future.</p>
        <div className="flex flex-wrap gap-4 justify-center">
          <Link href="/signup" className="btn-primary text-lg px-10 py-5">
            Create Free Account 🚀
          </Link>
          <Link href="/login" className="btn-outline text-lg px-10 py-5">
            Login to Dashboard
          </Link>
        </div>
        <p className="text-gray-400 text-sm mt-6">No credit card required · Free forever plan · Cancel anytime</p>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="border-t border-gray-100 py-12" style={{background:'#F8FAFB'}}>
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="text-2xl">🌱</span>
              <span className="font-display text-lg font-800 text-primary">WealthSpring</span>
            </div>
            <p className="text-gray-500 text-sm leading-relaxed">Grow your money smarter, not harder. India's trusted wealth platform.</p>
          </div>
          {[
            {title:'Product', links:['Features','KYC Process','Dashboard','AI Advisor']},
            {title:'Company', links:['About Us','Careers','Blog','Press']},
            {title:'Legal', links:['Privacy Policy','Terms of Service','SEBI Disclosure','RBI Guidelines']},
          ].map(col => (
            <div key={col.title}>
              <h4 className="font-700 text-primary text-sm mb-4">{col.title}</h4>
              <ul className="space-y-2">
                {col.links.map(link => (
                  <li key={link}><a href="#" className="text-gray-500 text-sm hover:text-secondary transition-colors">{link}</a></li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="border-t border-gray-100 pt-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-400 text-sm">© 2026 WealthSpring. All rights reserved.</p>
          <div className="flex items-center gap-4 text-xs text-gray-400">
            <span>🛡️ SEBI Registered</span>
            <span>·</span>
            <span>🏛️ RBI Compliant</span>
            <span>·</span>
            <span>🔒 256-bit SSL</span>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default function HomePage() {
  return (
    <main>
      <Navbar />
      <HeroSection />
      <FeaturesSection />
      <KYCSection />
      <SecuritySection />
      <CTASection />
      <Footer />
    </main>
  )
}
