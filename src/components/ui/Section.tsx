import type { ReactNode } from 'react'
import { cn } from '@/lib/cn'
import { Reveal } from './Reveal'

type SectionProps = {
  id: string
  index: string
  label: string
  title?: ReactNode
  intro?: ReactNode
  children: ReactNode
  className?: string
}

export function Section({ id, index, label, title, intro, children, className }: SectionProps) {
  return (
    <section
      id={id}
      className={cn('relative mx-auto w-full max-w-6xl scroll-mt-24 px-6 py-24 sm:py-32', className)}
    >
      <Reveal>
        <div className="flex items-center gap-4">
          <span className="font-mono text-[11px] tracking-[0.35em] text-glacier/80">{index}</span>
          <span className="h-px flex-1 bg-hairline" />
          <span className="font-mono text-[11px] uppercase tracking-[0.35em] text-mist">{label}</span>
        </div>

        {title ? (
          <h2 className="mt-8 max-w-3xl text-balance font-display text-4xl leading-[1.05] tracking-tight sm:text-5xl md:text-6xl">
            {title}
          </h2>
        ) : null}

        {intro ? (
          <p className="mt-5 max-w-2xl text-pretty leading-relaxed text-mist">{intro}</p>
        ) : null}
      </Reveal>

      <div className="mt-14">{children}</div>
    </section>
  )
}
