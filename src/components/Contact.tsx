import { useState } from 'react'
import { ArrowUpRight, Check, Copy, Mail } from 'lucide-react'
import { site, socials } from '@/data/portfolio'
import { Section } from './ui/Section'

function CopyEmail({ email }: { email: string }) {
  const [copied, setCopied] = useState(false)

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1600)
    } catch {
      /* clipboard unavailable — the mailto link still works */
    }
  }

  return (
    <button
      type="button"
      onClick={copy}
      aria-label={copied ? 'Email copied' : `Copy email address ${email}`}
      className="group inline-flex items-center gap-3 rounded-full border border-hairline bg-panel/50 px-5 py-3 text-sm text-chalk transition-colors duration-300 hover:border-azure/40 hover:bg-panel"
    >
      <Mail className="h-4 w-4 text-glacier" aria-hidden="true" />
      <span className="font-mono text-[13px]">{email}</span>
      {copied ? (
        <Check className="h-4 w-4 text-glacier" aria-hidden="true" />
      ) : (
        <Copy className="h-4 w-4 text-mist transition-colors group-hover:text-chalk" aria-hidden="true" />
      )}
    </button>
  )
}

export function Contact() {
  return (
    <Section
      id="contact"
      index="06"
      label="Contact"
      title={
        <>
          Let's make something <span className="italic text-glacier">worth shipping</span>.
        </>
      }
      intro="Open to internships, new-grad roles, and interesting side projects. The fastest way to reach me is email."
    >
      <div className="relative overflow-hidden rounded-3xl border border-hairline bg-panel/40 p-8 sm:p-12">
        <div
          className="pointer-events-none absolute -left-20 -top-20 h-64 w-64 rounded-full bg-sapphire/15 blur-[100px]"
          aria-hidden="true"
        />

        <div className="relative">
          {site.email ? (
            <div className="flex flex-wrap items-center gap-3">
              <CopyEmail email={site.email} />
              <a
                href={`mailto:${site.email}`}
                className="inline-flex items-center gap-1.5 rounded-full bg-azure px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-sapphire"
              >
                Say hello
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          ) : (
            <p className="font-mono text-sm text-mist/60">
              Set <code className="text-glacier/80">site.email</code> in{' '}
              <code className="text-glacier/80">src/data/portfolio.ts</code> to show your address here.
            </p>
          )}

          <div className="mt-10 border-t border-hairline pt-8">
            <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-mist/60">Elsewhere</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {socials.length > 0
                ? socials.map((social) => (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full border border-hairline px-4 py-2 text-sm text-mist transition-colors duration-300 hover:border-azure/40 hover:text-chalk"
                    >
                      {social.label}
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  ))
                : ['GitHub', 'LinkedIn', 'X'].map((label) => (
                    <span
                      key={label}
                      className="inline-flex items-center gap-1.5 rounded-full border border-dashed border-white/10 px-4 py-2 text-sm text-mist/40"
                    >
                      {label}
                    </span>
                  ))}
            </div>
          </div>
        </div>
      </div>
    </Section>
  )
}
