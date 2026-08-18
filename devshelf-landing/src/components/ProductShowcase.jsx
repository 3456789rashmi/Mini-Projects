import { useState, useEffect, useRef } from 'react'

const projects = [
  { title: 'Auth microservice', tags: ['node', 'jwt'], status: 'In Progress' },
  { title: 'React dashboard boilerplate', tags: ['react', 'tailwind'], status: 'Done' },
  { title: 'MongoDB aggregation notes', tags: ['mongo', 'learning'], status: 'Idea' },
  { title: 'Rate limiter side project', tags: ['express', 'redis'], status: 'In Progress' },
  { title: 'CSS Grid course', tags: ['css', 'learning'], status: 'Done' },
  { title: 'Personal CLI tool', tags: ['node', 'side-project'], status: 'Archived' },
]

const statusColor = {
  'In Progress': 'bg-[var(--accent)]/20 text-[#8d5502] dark:text-[#f2c678]',
  Done: 'bg-[var(--secondary)]/16 text-[var(--secondary)] dark:text-[#b8b0ff]',
  Idea: 'bg-[var(--surface-strong)] text-[var(--muted)]',
  Archived: 'bg-[var(--surface-strong)]/70 text-[var(--muted)]/90',
}

export default function ProductShowcase() {
  const [query, setQuery] = useState('')
  const [visible, setVisible] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([entry]) => entry.isIntersecting && setVisible(true),
      { threshold: 0.2 }
    )
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [])

  const filtered = projects.filter(
    (p) =>
      p.title.toLowerCase().includes(query.toLowerCase()) ||
      p.tags.some((t) => t.includes(query.toLowerCase()))
  )

  return (
    <section id="showcase" ref={ref} className="px-6 max-w-5xl mx-auto pb-24">
      <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-2">
        See it in action
      </h2>
      <p className="text-[var(--muted)] mb-8 max-w-xl leading-relaxed">
        A clean view of your projects and learning — no clutter, just what matters.
      </p>

      <div
        className={`rounded-3xl border border-[var(--border)] bg-[var(--surface)]/85 backdrop-blur-sm p-4 md:p-6 shadow-[0_20px_50px_-38px_rgba(20,18,31,0.8)] transition-all duration-700 ease-out ${
          visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
        }`}
      >
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search by name or tag..."
          className="w-full mb-4 px-4 py-2.5 rounded-xl border border-[var(--border)] bg-[var(--bg)] text-sm placeholder:text-[var(--muted)]/75 focus:outline-none focus:ring-2 focus:ring-[var(--secondary)]/35"
        />

        <div className="grid gap-3 sm:grid-cols-2">
          {filtered.map((p) => (
            <div
              key={p.title}
              className="p-4 rounded-2xl bg-[var(--bg)]/55 border border-[var(--border)] hover:-translate-y-0.5 hover:border-[var(--secondary)]/35 transition-all"
            >
              <div className="flex items-start justify-between gap-2">
                <h3 className="font-medium text-sm">{p.title}</h3>
                <span className={`text-xs px-2 py-0.5 rounded-full whitespace-nowrap ${statusColor[p.status]}`}>
                  {p.status}
                </span>
              </div>
              <div className="flex gap-1.5 mt-3 flex-wrap">
                {p.tags.map((t) => (
                  <span
                    key={t}
                    className="text-xs px-2 py-0.5 rounded-md bg-[var(--surface-strong)] text-[var(--muted)]"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          ))}
          {filtered.length === 0 && (
            <p className="text-sm text-[var(--muted)] col-span-2 py-6 text-center">
              Nothing matches "{query}" yet.
            </p>
          )}
        </div>
      </div>
    </section>
  )
}