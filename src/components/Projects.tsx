import { useCallback, useEffect, useState } from 'react'
import { AnimatePresence } from 'motion/react'
import { ArrowUpRight } from 'lucide-react'
import { projects, type Project } from '@/data/portfolio'
import { cn } from '@/lib/cn'
import { Section } from './ui/Section'
import { Ghost, GhostLine } from './ui/Ghost'
import { ProjectModal } from './ui/ProjectModal'

function ProjectCard({ project, onOpen }: { project: Project; onOpen: (slug: string) => void }) {
  return (
    <button
      type="button"
      onClick={() => onOpen(project.slug)}
      className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-hairline bg-panel/40 p-6 text-left transition-all duration-500 hover:-translate-y-1 hover:border-azure/30 hover:bg-panel/70"
    >
      <span className="sheen pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100" aria-hidden="true" />
      <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.28em] text-mist/60">
        <span>{project.year}</span>
        <ArrowUpRight
          className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
          aria-hidden="true"
        />
      </div>
      <h3 className="mt-6 font-display text-2xl tracking-tight">{project.title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-mist">{project.tagline}</p>
      <div className="mt-auto flex flex-wrap gap-1.5 pt-6">
        {project.stack.slice(0, 4).map((tech) => (
          <span key={tech} className="rounded-full border border-hairline px-2.5 py-1 text-[11px] text-mist">
            {tech}
          </span>
        ))}
      </div>
    </button>
  )
}

function FeaturedCard({ project, onOpen }: { project: Project; onOpen: (slug: string) => void }) {
  return (
    <button
      type="button"
      onClick={() => onOpen(project.slug)}
      className="group relative w-full overflow-hidden rounded-3xl border border-hairline bg-panel/40 p-8 text-left transition-colors duration-500 hover:border-azure/30 sm:p-12"
    >
      <div
        className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-sapphire/20 opacity-60 blur-[100px] transition-opacity duration-700 group-hover:opacity-100"
        aria-hidden="true"
      />
      <div className="relative">
        <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-glacier/70">
          Featured — {project.year}
        </p>
        <h3 className="mt-4 max-w-2xl font-display text-4xl tracking-tight sm:text-5xl">
          {project.title}
        </h3>
        <p className="mt-4 max-w-xl text-pretty leading-relaxed text-mist">{project.tagline}</p>
        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
          <span className="inline-flex items-center gap-1.5 text-sm text-chalk">
            View case study
            <ArrowUpRight
              className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </span>
          <div className="flex flex-wrap gap-1.5">
            {project.stack.map((tech) => (
              <span key={tech} className="rounded-full border border-hairline px-2.5 py-1 text-[11px] text-mist">
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>
    </button>
  )
}

function EmptyFeatured() {
  return (
    <Ghost label="Featured project" className="w-full rounded-3xl p-8 sm:p-12">
      <div className="flex min-h-64 flex-col justify-end gap-4" aria-hidden="true">
        <GhostLine className="h-9 w-2/3 bg-white/[0.06]" />
        <GhostLine className="w-1/2" />
        <div className="mt-4 flex gap-2">
          {[0, 1, 2].map((i) => (
            <div key={i} className="h-6 w-20 rounded-full bg-white/[0.04]" />
          ))}
        </div>
      </div>
    </Ghost>
  )
}

function EmptyCard({ index }: { index: number }) {
  return (
    <Ghost label={`Project ${index}`} className="min-h-56 p-6">
      <div className="flex h-full flex-col justify-end gap-3 pt-10" aria-hidden="true">
        <GhostLine className="h-5 w-2/3 bg-white/[0.06]" />
        <GhostLine className="w-full" />
        <GhostLine className="w-4/5" />
      </div>
    </Ghost>
  )
}

export function Projects() {
  const [openSlug, setOpenSlug] = useState<string | null>(null)

  const close = useCallback(() => {
    history.pushState(null, '', window.location.pathname + window.location.search)
    setOpenSlug(null)
  }, [])

  useEffect(() => {
    const sync = () => {
      const slug = decodeURIComponent(window.location.hash.replace(/^#/, ''))
      setOpenSlug(projects.some((project) => project.slug === slug) ? slug : null)
    }
    sync()
    window.addEventListener('hashchange', sync)
    return () => window.removeEventListener('hashchange', sync)
  }, [])

  useEffect(() => {
    if (!openSlug) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') close()
    }
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [openSlug, close])

  const open = (slug: string) => {
    window.location.hash = slug
  }

  const featured = projects.find((project) => project.featured) ?? projects[0]
  const rest = projects.filter((project) => project !== featured)
  const active = projects.find((project) => project.slug === openSlug) ?? null

  return (
    <Section
      id="work"
      index="03"
      label="Selected Work"
      title={
        <>
          Things I've <span className="italic text-glacier">built</span>.
        </>
      }
      intro="A few projects that show how I think — the problem, the build, and what came of it."
    >
      {projects.length === 0 ? (
        <div className="space-y-6">
          <EmptyFeatured />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <EmptyCard index={2} />
            <EmptyCard index={3} />
            <EmptyCard index={4} />
          </div>
        </div>
      ) : (
        <div className="space-y-6">
          {featured ? <FeaturedCard project={featured} onOpen={open} /> : null}
          {rest.length > 0 ? (
            <div
              className={cn(
                'grid gap-6 sm:grid-cols-2',
                rest.length > 2 && 'lg:grid-cols-3',
              )}
            >
              {rest.map((project) => (
                <ProjectCard key={project.slug} project={project} onOpen={open} />
              ))}
            </div>
          ) : null}
        </div>
      )}

      <AnimatePresence>
        {active ? <ProjectModal project={active} onClose={close} /> : null}
      </AnimatePresence>
    </Section>
  )
}
