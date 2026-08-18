export default function Nav({ theme, toggleTheme }) {
  return (
    <nav>
      <div className="wrap nav-inner">
        <div className="logo">
          <svg className="logo-mark" viewBox="0 0 24 24" fill="none">
            <path d="M3 17 Q7 9 12 13 T21 5" stroke="var(--accent)" strokeWidth="2" strokeLinecap="round" />
          </svg>
          <span className="display">Halcyon</span>
        </div>
        <button className="theme-toggle" onClick={toggleTheme} aria-label="Toggle dark mode">
          <div className="knob"></div>
        </button>
      </div>
    </nav>
  )
}