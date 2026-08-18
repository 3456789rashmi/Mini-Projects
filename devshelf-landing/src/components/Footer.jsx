export default function Footer() {
  return (
    <footer className="px-6 py-10 border-t border-[var(--border)] max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-[var(--muted)]">
      <p>Built with MERN. Designed for focus.</p>

      <a
        href="#showcase"
        className="px-4 py-2 rounded-xl border border-[var(--border)] bg-[var(--surface)] hover:bg-[var(--surface-strong)] transition-colors"
      >
        Start free
      </a>
    </footer>
  )
}