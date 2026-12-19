import { ArrowDown, ArrowUpRight } from 'lucide-react'
import { site } from '@/data/portfolio'
import { Reveal } from './ui/Reveal'

export function Hero() {
  return (
    <section id="top" className="relative isolate flex min-h-[92svh] items-center overflow-hidden pt-24">
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -right-16 top-1/2 hidden -translate-y-1/2 select-none font-display text-[26rem] leading-none text-white/[0.02] lg:block"
      >
        {site.monogram}
      </span>

      <div className="mx-auto w-full max-w-6xl px-6">
        <Reveal>
          <p className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.35em] text-mist">
            <span className="h-px w-8 bg-glacier/50" />
            {site.brand} — 2026
          </p>
        </Reveal>

        <Reveal delay={0.08}>
          <h1 className="mt-8 font-display text-[clamp(3.25rem,11vw,8.5rem)] leading-[0.92] tracking-[-0.02em]">
            Mathiarasan <span className="italic text-glacier">E</span>
          </h1>
        </Reveal>

        {site.role ? (
          <Reveal delay={0.13}>
            <p className="mt-6 font-mono text-xs uppercase tracking-[0.32em] text-glacier/90">
              {site.role}
            </p>
          </Reveal>
        ) : null}

        <Reveal delay={0.18}>
          <p className="mt-8 max-w-xl text-pretty text-lg leading-relaxed text-mist sm:text-xl">
            {site.tagline || (
              <span className="text-mist/60">
                One line about what you build and why it matters — set <code className="font-mono text-sm text-glacier/80">site.tagline</code> in{' '}
                <code className="font-mono text-sm text-glacier/80">src/data/portfolio.ts</code>.
              </span>
            )}
          </p>
        </Reveal>

        <Reveal delay={0.24}>
          <div className="mt-10 flex flex-wrap items-center gap-3">
            <a
              href="#work"
              className="group inline-flex items-center gap-2 rounded-full bg-azure px-6 py-3 text-sm font-medium text-white shadow-[0_12px_40px_-12px_rgba(37,99,235,0.9)] transition-all duration-300 hover:bg-sapphire hover:shadow-[0_16px_50px_-10px_rgba(37,99,235,0.9)]"
            >
              View work
              <ArrowUpRight
                className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full border border-hairline bg-panel/50 px-6 py-3 text-sm text-chalk transition-colors duration-300 hover:border-azure/40 hover:bg-panel"
            >
              Get in touch
            </a>
          </div>
        </Reveal>

        <Reveal delay={0.32}>
          <div className="mt-14 flex flex-wrap items-center gap-x-6 gap-y-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-hairline bg-panel/40 px-3.5 py-1.5 text-xs text-mist">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-glacier opacity-60" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-glacier" />
              </span>
              {site.status}
            </span>
            {site.location ? <span className="text-xs text-mist/70">{site.location}</span> : null}
          </div>
        </Reveal>
      </div>

      <a
        href="#about"
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-mist/60 transition-colors duration-300 hover:text-chalk sm:flex"
      >
        <span className="font-mono text-[10px] uppercase tracking-[0.35em]">Scroll</span>
        <ArrowDown className="h-4 w-4 animate-bounce" aria-hidden="true" />
      </a>
    </section>
  )
}
