export default function Hero({ dark, setDark }) {
  return (
    <header className="relative isolate px-6 pt-6 pb-20 md:pt-8 md:pb-28 max-w-5xl mx-auto overflow-hidden">
      <nav className="flex items-center justify-between mb-14 md:mb-20">
        <span className="font-semibold tracking-tight text-lg">DevShelf</span>
        <button
          onClick={() => setDark(!dark)}
          className="text-sm px-3.5 py-1.5 rounded-full border border-[var(--border)] bg-[var(--surface)] hover:bg-[var(--surface-strong)] transition-colors"
        >
          {dark ? 'Warm paper' : 'Indigo'}
        </button>
      </nav>

      <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-[0.12em] bg-[var(--surface)] border border-[var(--border)] text-[var(--muted)] mb-6">
        Lamp light productivity
      </span>

      <h1 className="text-4xl md:text-6xl font-bold tracking-tight leading-[1.05] max-w-3xl">
        Your projects. Your learning.
        <br />
        One calm shelf.
      </h1>

      <p className="mt-6 text-lg text-[var(--muted)] max-w-xl leading-relaxed">
        Stop losing side projects and tutorials in seventeen browser tabs.
        DevShelf keeps everything searchable and in one place.
      </p>

      <div className="mt-9 flex flex-wrap items-center gap-3">
        <a
          href="#showcase"
          className="inline-block px-6 py-3 rounded-xl bg-[var(--accent)] text-[#2b1f0e] font-semibold shadow-[0_10px_30px_-14px_rgba(232,163,61,0.65)] hover:-translate-y-0.5 transition-all"
        >
          Start free
        </a>

        <a
          href="#showcase"
          className="inline-block px-5 py-3 rounded-xl border border-[var(--border)] bg-[var(--surface)] text-[var(--text)] font-medium hover:bg-[var(--surface-strong)] transition-colors"
        >
          See the shelf
        </a>
      </div>
    </header>
  )
}