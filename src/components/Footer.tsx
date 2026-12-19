import { ArrowUp } from 'lucide-react'
import { site } from '@/data/portfolio'

export function Footer() {
  return (
    <footer className="relative z-10 border-t border-hairline">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-6 py-10 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <span className="grid h-8 w-8 place-items-center rounded-lg border border-hairline bg-panel/70 font-display text-sm text-glacier">
            {site.monogram}
          </span>
          <div>
            <p className="text-sm text-chalk/90">{site.name}</p>
            <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-mist/60">
              © {new Date().getFullYear()} — All rights reserved
            </p>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-mist/50">
            Built with React · Tailwind
          </p>
          <a
            href="#top"
            aria-label="Back to top"
            className="grid h-9 w-9 place-items-center rounded-full border border-hairline text-mist transition-colors hover:border-azure/40 hover:text-chalk"
          >
            <ArrowUp className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  )
}
