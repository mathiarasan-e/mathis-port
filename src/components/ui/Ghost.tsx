import { cn } from '@/lib/cn'

type GhostProps = {
  label?: string
  className?: string
  children?: React.ReactNode
}

/** Wireframe slot — marks where real content will go. */
export function Ghost({ label, className, children }: GhostProps) {
  return (
    <div
      className={cn(
        'relative overflow-hidden rounded-xl border border-dashed border-white/10 bg-white/[0.015]',
        className,
      )}
    >
      {label ? (
        <span className="absolute left-4 top-3 font-mono text-[10px] uppercase tracking-[0.28em] text-mist/50">
          {label}
        </span>
      ) : null}
      {children}
    </div>
  )
}

/** Neutral text bar standing in for a line of copy. */
export function GhostLine({ className }: { className?: string }) {
  return <div className={cn('h-3 rounded-full bg-white/[0.05]', className)} />
}
