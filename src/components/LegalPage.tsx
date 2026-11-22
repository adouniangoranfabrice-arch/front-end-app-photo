import { useEffect, useState, type ReactNode } from 'react'
import Header from './Header'
import Footer from './Footer'

/** Mise en évidence des informations restant à compléter avant publication */
export function Todo({ children }: { children: ReactNode }) {
  return (
    <mark className="rounded bg-brand-500/15 px-1 py-0.5 font-medium text-brand-300">
      {children}
    </mark>
  )
}

export function P({ children }: { children: ReactNode }) {
  return <p className="mt-3 text-[15px] leading-7 text-ink-300">{children}</p>
}

export function List({ items }: { items: ReactNode[] }) {
  return (
    <ul className="mt-3 space-y-2">
      {items.map((item, i) => (
        <li key={i} className="flex gap-3 text-[15px] leading-7 text-ink-300">
          <span className="mt-[11px] h-1.5 w-1.5 shrink-0 rounded-full bg-brand-400" aria-hidden="true" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  )
}

export const strong = (text: string) => <strong className="font-semibold text-ink-100">{text}</strong>

export function Highlight({ children }: { children: ReactNode }) {
  return (
    <div className="mt-4 flex gap-3 rounded-2xl border border-emerald-500/20 bg-emerald-500/[0.06] p-4">
      <svg viewBox="0 0 24 24" width="20" height="20" fill="none" aria-hidden="true" className="mt-0.5 shrink-0 text-emerald-400">
        <path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6l8-3z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
        <path d="M9 12l2 2 4-4" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <p className="text-[15px] leading-7 text-ink-200">{children}</p>
    </div>
  )
}

export function Table({ head, rows }: { head: string[]; rows: ReactNode[][] }) {
  return (
    <div className="mt-5 overflow-x-auto rounded-2xl border border-overlay/[0.08]">
      <table className="w-full min-w-[560px] text-left text-sm">
        <thead className="bg-ink-900/60 text-xs uppercase tracking-wider text-ink-500">
          <tr>
            {head.map((h) => (
              <th key={h} className="px-4 py-3 font-semibold">{h}</th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-overlay/[0.06] text-ink-300">
          {rows.map((row, i) => (
            <tr key={i}>
              {row.map((cell, j) => (
                <td key={j} className={`px-4 py-3 align-top ${j === 0 ? 'text-ink-200' : ''}`}>{cell}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export interface LegalSection {
  id: string
  title: string
  content: ReactNode
}

interface LegalPageProps {
  documentTitle: string
  kicker?: string
  title: string
  intro: ReactNode
  updated: ReactNode
  sections: LegalSection[]
  contact: ReactNode
}

/** Mise en page commune des pages légales : en-tête, sommaire fixe, sections numérotées. */
export default function LegalPage({
  documentTitle,
  kicker = 'Informations légales',
  title,
  intro,
  updated,
  sections,
  contact,
}: LegalPageProps) {
  const [active, setActive] = useState(sections[0]?.id)

  // Arrivée sur la page : en haut, ou sur la section demandée dans l'adresse (#...)
  useEffect(() => {
    document.title = `${documentTitle} · Photiva`
    const hash = window.location.hash.slice(1)
    if (hash) document.getElementById(hash)?.scrollIntoView()
    else window.scrollTo(0, 0)
  }, [documentTitle])

  // Sommaire : met en évidence la section en cours de lecture
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting)
        if (visible.length) setActive(visible[0].target.id)
      },
      { rootMargin: '-20% 0px -70% 0px' },
    )
    sections.forEach((s) => {
      const el = document.getElementById(s.id)
      if (el) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [sections])

  return (
    <>
      <Header />
      <main className="pb-20 pt-28 md:pt-36">
        <div className="container-page">
          <div className="max-w-3xl">
            <p className="kicker mb-6">{kicker}</p>
            <h1 className="font-display text-[2.4rem] font-bold leading-[1.05] tracking-tight text-ink-50 sm:text-5xl">
              {title}
            </h1>
            <p className="lead mt-5">{intro}</p>
            <p className="mt-4 text-sm text-ink-500">Dernière mise à jour : {updated}</p>
          </div>

          <div className="mt-14 grid gap-12 lg:grid-cols-[240px_1fr] lg:gap-16">
            <nav aria-label="Sommaire" className="hidden lg:block">
              <div className="sticky top-28">
                <p className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-ink-500">Sommaire</p>
                <ol className="space-y-1 border-l border-overlay/[0.08]">
                  {sections.map((s, i) => (
                    <li key={s.id}>
                      <a
                        href={`#${s.id}`}
                        className={`-ml-px flex gap-2 border-l-2 py-1.5 pl-4 text-sm transition-colors ${
                          active === s.id
                            ? 'border-brand-500 font-medium text-ink-50'
                            : 'border-transparent text-ink-400 hover:text-ink-100'
                        }`}
                      >
                        <span className="tabular-nums text-ink-600">{i + 1}.</span>
                        {s.title}
                      </a>
                    </li>
                  ))}
                </ol>
              </div>
            </nav>

            <article className="min-w-0 max-w-3xl">
              {sections.map((s, i) => (
                <section
                  key={s.id}
                  id={s.id}
                  className="scroll-mt-28 border-b border-overlay/[0.06] py-9 first:pt-0 last:border-0"
                >
                  <h2 className="flex items-baseline gap-3 font-display text-2xl font-semibold text-ink-50">
                    <span className="font-display text-lg italic text-brand-400">{String(i + 1).padStart(2, '0')}</span>
                    {s.title}
                  </h2>
                  {s.content}
                </section>
              ))}

              <div className="mt-6 rounded-2xl border border-overlay/[0.08] bg-ink-900/50 p-6">{contact}</div>
            </article>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
