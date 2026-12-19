import { skills } from '@/data/portfolio'
import { Section } from './ui/Section'

export function Skills() {
  return (
    <Section
      id="skills"
      index="04"
      label="Toolkit"
      title={
        <>
          The tools I reach for <span className="italic text-glacier">first</span>.
        </>
      }
    >
      <div className="grid gap-10 sm:grid-cols-3 sm:gap-8">
        {skills.map((group) => (
          <div key={group.title}>
            <h3 className="font-mono text-[11px] uppercase tracking-[0.3em] text-mist">
              {group.title}
            </h3>
            <div className="mt-5 flex flex-wrap gap-2">
              {group.items.length > 0
                ? group.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-hairline bg-panel/40 px-3 py-1.5 text-[13px] text-chalk/90 transition-colors duration-300 hover:border-azure/40 hover:text-chalk"
                    >
                      {item}
                    </span>
                  ))
                : Array.from({ length: 6 }).map((_, i) => (
                    <span
                      key={i}
                      aria-hidden="true"
                      className="h-8 w-20 rounded-full border border-dashed border-white/10 bg-white/[0.015]"
                    />
                  ))}
            </div>
          </div>
        ))}
      </div>
    </Section>
  )
}
