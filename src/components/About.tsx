import { ArrowUpRight } from 'lucide-react'
import { facts, site } from '@/data/portfolio'
import { Section } from './ui/Section'

export function About() {
  return (
    <Section
      id="about"
      index="01"
      label="About"
      title={
        <>
          A builder with a taste for <span className="italic text-glacier">craft</span>.
        </>
      }
    >
      <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        {site.photo ? (
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl border border-hairline bg-panel/40">
            <img
              src={site.photo}
              alt={`Portrait of ${site.name}`}
              className="h-full w-full object-cover"
            />
          </div>
        ) : site.resumeImage ? (
          <a
            href={site.resumeUrl || site.resumeImage}
            target="_blank"
            rel="noreferrer"
            aria-label="View the full résumé in a new tab"
            className="group relative block self-start overflow-hidden rounded-2xl border border-hairline bg-panel/40 p-3 shadow-[0_30px_90px_-35px_rgba(37,99,235,0.55)] transition-all duration-500 hover:-translate-y-1 hover:border-azure/40"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -left-16 -top-16 h-48 w-48 rounded-full bg-sapphire/25 blur-[70px]"
            />
            <div className="relative overflow-hidden rounded-xl bg-white">
              <img
                src={site.resumeImage}
                alt={`Résumé of ${site.name}`}
                className="block h-auto w-full transition-transform duration-700 group-hover:scale-[1.015]"
              />
            </div>
            <div className="relative flex items-center justify-between px-1 pt-3 font-mono text-[10px] uppercase tracking-[0.28em] text-mist">
              <span>Résumé — {site.name}</span>
              <span className="inline-flex items-center gap-1 text-glacier">
                Open
                <ArrowUpRight
                  className="h-3 w-3 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </span>
            </div>
          </a>
        ) : (
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl border border-hairline bg-panel/40">
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(37,99,235,0.35),transparent_60%)]"
            />
            <div
              aria-hidden="true"
              className="absolute -bottom-16 -right-10 h-56 w-56 rounded-full bg-sapphire/25 blur-[80px]"
            />
            <div aria-hidden="true" className="noise absolute inset-0 opacity-[0.05]" />
            <div className="relative flex h-full flex-col items-center justify-center gap-4">
              <span className="font-mono text-[10px] uppercase tracking-[0.35em] text-glacier/70">
                {site.brand}
              </span>
              <span className="font-display text-[7rem] leading-none text-chalk">
                {site.monogram}
              </span>
              <span className="font-mono text-[10px] uppercase tracking-[0.28em] text-mist">
                {site.location}
              </span>
            </div>
            <span
              aria-hidden="true"
              className="absolute inset-3 rounded-xl border border-white/[0.06]"
            />
          </div>
        )}

        <div>
          <p className="max-w-prose text-pretty leading-relaxed text-mist sm:text-lg">
            {site.bio}
          </p>

          <dl className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-hairline bg-hairline">
            {facts.map((fact) => (
              <div key={fact.label} className="bg-ink/70 p-5">
                <dt className="font-mono text-[10px] uppercase tracking-[0.28em] text-mist/60">
                  {fact.label}
                </dt>
                <dd className="mt-2 text-sm text-chalk/90">{fact.value || '—'}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </Section>
  )
}
