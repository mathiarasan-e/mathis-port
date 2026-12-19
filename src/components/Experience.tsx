import { education, experience } from '@/data/portfolio'
import { Section } from './ui/Section'
import { GhostLine } from './ui/Ghost'

function EmptyEntry({ label }: { label: string }) {
  return (
    <li className="relative grid gap-x-8 gap-y-3 sm:grid-cols-[7rem_1fr]">
      <div className="font-mono text-[11px] tracking-[0.2em] text-mist/40 sm:pt-1.5">— — — —</div>
      <div className="relative border-l border-hairline pb-9 pl-6">
        <span className="absolute -left-[3.5px] top-2 h-[7px] w-[7px] rounded-full border border-glacier/40 bg-ink" />
        <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-mist/40">{label}</p>
        <div className="mt-3 space-y-2.5" aria-hidden="true">
          <GhostLine className="h-4 w-1/2 bg-white/[0.07]" />
          <GhostLine className="w-4/5" />
          <GhostLine className="w-2/3" />
        </div>
      </div>
    </li>
  )
}

export function Experience() {
  return (
    <Section
      id="experience"
      index="02"
      label="Experience"
      title={
        <>
          Where I've <span className="italic text-glacier">shipped</span> and learned.
        </>
      }
    >
      <div className="space-y-16">
        <div>
          <h3 className="font-mono text-[11px] uppercase tracking-[0.3em] text-mist">Experience</h3>
          <ol className="mt-8">
            {experience.length > 0 ? (
              experience.map((item) => (
                <li key={`${item.role}-${item.org}`} className="relative grid gap-x-8 gap-y-3 sm:grid-cols-[7rem_1fr]">
                  <div className="font-mono text-[11px] tracking-[0.18em] text-mist/70 sm:pt-1.5">
                    {item.period}
                  </div>
                  <div className="relative border-l border-hairline pb-9 pl-6">
                    <span className="absolute -left-[3.5px] top-2 h-[7px] w-[7px] rounded-full bg-glacier shadow-[0_0_12px_2px_rgba(125,211,252,0.4)]" />
                    <h4 className="text-lg text-chalk">{item.role}</h4>
                    <p className="mt-0.5 text-sm text-glacier/80">{item.org}</p>
                    <p className="mt-2 max-w-prose text-sm leading-relaxed text-mist">{item.summary}</p>
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {item.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-hairline px-2.5 py-1 text-[11px] text-mist"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </li>
              ))
            ) : (
              <>
                <EmptyEntry label="Role — Organisation" />
                <EmptyEntry label="Role — Organisation" />
              </>
            )}
          </ol>
        </div>

        <div>
          <h3 className="font-mono text-[11px] uppercase tracking-[0.3em] text-mist">Education</h3>
          <ol className="mt-8">
            {education.length > 0 ? (
              education.map((item) => (
                <li key={`${item.degree}-${item.school}`} className="relative grid gap-x-8 gap-y-3 sm:grid-cols-[7rem_1fr]">
                  <div className="font-mono text-[11px] tracking-[0.18em] text-mist/70 sm:pt-1.5">
                    {item.period}
                  </div>
                  <div className="relative border-l border-hairline pb-2 pl-6">
                    <span className="absolute -left-[3.5px] top-2 h-[7px] w-[7px] rounded-full bg-azure" />
                    <h4 className="text-lg text-chalk">{item.degree}</h4>
                    <p className="mt-0.5 text-sm text-glacier/80">{item.school}</p>
                    <p className="mt-2 max-w-prose text-sm leading-relaxed text-mist">{item.detail}</p>
                  </div>
                </li>
              ))
            ) : (
              <EmptyEntry label="Degree — Institution" />
            )}
          </ol>
        </div>
      </div>
    </Section>
  )
}
