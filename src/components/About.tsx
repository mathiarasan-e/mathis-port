import { facts, site } from '@/data/portfolio'
import { Section } from './ui/Section'
import { Ghost, GhostLine } from './ui/Ghost'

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
        <div>
          <Ghost label="Portrait" className="aspect-[4/5] w-full">
            <div className="grid h-full place-items-center">
              <span className="font-display text-7xl text-white/[0.06]">{site.monogram}</span>
            </div>
          </Ghost>
        </div>

        <div>
          <p className="max-w-prose text-pretty leading-relaxed text-mist">
            Two or three sentences about who you are, what you study, and the kind of problems you
            like to solve.
          </p>

          <div className="mt-6 max-w-prose space-y-3" aria-hidden="true">
            <GhostLine className="w-full" />
            <GhostLine className="w-11/12" />
            <GhostLine className="w-3/4" />
          </div>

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
