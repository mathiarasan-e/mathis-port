import { highlights } from '@/data/portfolio'
import { Section } from './ui/Section'
import { GhostLine } from './ui/Ghost'

export function Highlights() {
  return (
    <Section
      id="highlights"
      index="05"
      label="Highlights"
      title={
        <>
          Beyond the <span className="italic text-glacier">codebase</span>.
        </>
      }
    >
      {highlights.length > 0 ? (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {highlights.map((item) => (
            <article
              key={item.title}
              className="rounded-2xl border border-hairline bg-panel/40 p-6 transition-colors duration-300 hover:border-azure/30"
            >
              <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-glacier/70">
                {item.kicker}
              </p>
              <h3 className="mt-4 font-display text-2xl tracking-tight">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-mist">{item.body}</p>
            </article>
          ))}
        </div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className="rounded-2xl border border-dashed border-white/10 bg-white/[0.015] p-6"
            >
              <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-mist/40">
                Award / Activity
              </p>
              <div className="mt-5 space-y-3" aria-hidden="true">
                <GhostLine className="h-4 w-3/4 bg-white/[0.06]" />
                <GhostLine className="w-full" />
                <GhostLine className="w-2/3" />
              </div>
            </div>
          ))}
        </div>
      )}
    </Section>
  )
}
