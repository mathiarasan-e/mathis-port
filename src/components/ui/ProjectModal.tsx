import { useEffect, useRef } from 'react'
import { motion } from 'motion/react'
import { ArrowUpRight, X } from 'lucide-react'
import type { Project } from '@/data/portfolio'
import { EASE } from '@/lib/motion'

type ProjectModalProps = {
  project: Project
  onClose: () => void
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const closeRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    closeRef.current?.focus()
  }, [])

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-[60] overflow-y-auto bg-ink/85 p-4 backdrop-blur-md sm:p-8"
    >
      <motion.div
        initial={{ opacity: 0, y: 24, scale: 0.985 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 16, scale: 0.985 }}
        transition={{ duration: 0.4, ease: EASE }}
        onClick={(event) => event.stopPropagation()}
        className="relative mx-auto my-6 w-full max-w-2xl rounded-3xl border border-hairline bg-panel p-6 shadow-2xl sm:p-10"
      >
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="Close project"
          className="absolute right-4 top-4 grid h-9 w-9 place-items-center rounded-full border border-hairline text-mist transition-colors hover:border-azure/40 hover:text-chalk"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>

        <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-mist/60">
          {project.year} · {project.role}
        </p>
        <h3 id="project-modal-title" className="mt-3 font-display text-3xl tracking-tight sm:text-4xl">
          {project.title}
        </h3>
        <p className="mt-4 text-pretty leading-relaxed text-mist">{project.description}</p>

        {project.highlights.length > 0 ? (
          <ul className="mt-6 space-y-2.5">
            {project.highlights.map((item) => (
              <li key={item} className="flex gap-3 text-sm leading-relaxed text-mist">
                <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-glacier" aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>
        ) : null}

        <div className="mt-6 flex flex-wrap gap-1.5">
          {project.stack.map((tech) => (
            <span key={tech} className="rounded-full border border-hairline px-2.5 py-1 text-[11px] text-mist">
              {tech}
            </span>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap gap-3">
          {project.links.live ? (
            <a
              href={project.links.live}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full bg-azure px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-sapphire"
            >
              Live site
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          ) : null}
          {project.links.code ? (
            <a
              href={project.links.code}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-hairline px-5 py-2.5 text-sm text-chalk transition-colors hover:border-azure/40"
            >
              Source
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          ) : null}
        </div>
      </motion.div>
    </motion.div>
  )
}
