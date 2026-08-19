import { useState } from 'react'
import { ArrowRight, Check, ChevronDown, CirclePlay, Database, GitBranch, Menu, Moon, Network, ShieldCheck, Sparkles, Sun, X } from 'lucide-react'
import './App.css'

function App() {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [theme, setTheme] = useState(() => localStorage.getItem('nodal-theme') || 'dark')

  function toggleTheme() {
    const nextTheme = theme === 'dark' ? 'light' : 'dark'
    setTheme(nextTheme)
    localStorage.setItem('nodal-theme', nextTheme)
  }

  function handleSubmit(event) {
    event.preventDefault()
    setSubmitted(true)
  }

  return (
    <main data-theme={theme}>
      <nav className="nav shell"><a className="brand" href="#top" aria-label="Nodal home"><span className="brand-mark"><Network size={17} /></span>NODAL</a><div className={`nav-links ${menuOpen ? 'is-open' : ''}`}><a href="#platform">Platform</a><a href="#workflow">How it works</a><a href="#security">Security</a><a className="nav-cta" href="#join">Request access <ArrowRight size={15} /></a></div><div className="nav-actions"><button className="theme-toggle" onClick={toggleTheme} aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`} title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}>{theme === 'dark' ? <Sun size={17} /> : <Moon size={17} />}</button><button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">{menuOpen ? <X size={21} /> : <Menu size={21} />}</button></div></nav>
      <section className="hero shell" id="top"><div className="hero-copy"><div className="eyebrow"><span className="pulse-dot" /> The agentic workflow layer</div><h1>Make your data<br /><em>do the work.</em></h1><p className="hero-text">Nodal gives your team a visual command center for building, deploying, and observing autonomous workflows.</p><form className="signup-form" onSubmit={handleSubmit} id="join"><label className="sr-only" htmlFor="email">Work email</label><input id="email" type="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="Work email address" required /><button className="button button-primary" type="submit">{submitted ? <><Check size={17} /> You’re on the list</> : <>Get early access <ArrowRight size={17} /></>}</button></form><div className="trust-line"><ShieldCheck size={15} /> No credit card required <span /> Built for teams that ship</div></div>
        <div className="workflow-window" id="workflow"><div className="window-top"><div className="window-dots"><i /><i /><i /></div><span>workspace / customer-insights</span><span className="live-status"><b /> Live</span></div><div className="window-body"><div className="window-sidebar"><div className="side-logo"><Network size={16} /></div><div className="side-item active"><GitBranch size={16} /></div><div className="side-item"><Database size={16} /></div><div className="side-item"><Sparkles size={16} /></div></div><div className="canvas"><div className="canvas-heading"><div><small>ACTIVE WORKFLOW</small><strong>Customer signal router</strong></div><button className="run-button"><CirclePlay size={14} /> Run</button></div><div className="canvas-grid"><div className="connector first" /><div className="connector second" /><div className="flow-node source"><span className="node-icon blue"><Database size={16} /></span><div><small>TRIGGER</small><strong>New feedback</strong><p>Support inbox</p></div><span className="node-check"><Check size={12} /></span></div><div className="flow-node agent"><span className="node-icon orange"><Sparkles size={16} /></span><div><small>AGENT</small><strong>Understand intent</strong><p>Claude 3.5 Sonnet</p></div><span className="agent-live">thinking</span></div><div className="flow-node output"><span className="node-icon green"><ArrowRight size={16} /></span><div><small>ACTION</small><strong>Route to team</strong><p>Linear + Slack</p></div><span className="node-check"><Check size={12} /></span></div></div><div className="canvas-footer"><span><b /> 3 nodes active</span><span>Last run 2m ago <ChevronDown size={13} /></span></div></div></div></div>
      </section>
      <section className="proof-bar shell" id="platform"><p>One workspace for your entire agent stack</p><div className="proof-items"><span>01 <b>Connect</b></span><span>02 <b>Reason</b></span><span>03 <b>Act</b></span><span>04 <b>Observe</b></span></div></section><section className="lower-section shell" id="security"><div><small className="section-label">BUILT FOR MOMENTUM</small><h2>From raw signal<br />to real <em>outcome.</em></h2></div><p>Give every team the leverage of an operations engineer. Nodal handles the repetitive paths so people can focus on the decisions that move the business forward.</p></section><footer className="footer shell"><a className="brand" href="#top"><span className="brand-mark"><Network size={17} /></span>NODAL</a><span>Autonomous workflows, made legible.</span><span>© 2025 Nodal Systems</span></footer>
    </main>
  )
}

export default App
