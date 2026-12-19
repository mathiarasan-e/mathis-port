import { CursorGlow } from './components/CursorGlow'
import { ScrollProgress } from './components/ScrollProgress'
import { Nav } from './components/Nav'
import { Hero } from './components/Hero'
import { About } from './components/About'
import { Experience } from './components/Experience'
import { Projects } from './components/Projects'
import { Skills } from './components/Skills'
import { Highlights } from './components/Highlights'
import { Contact } from './components/Contact'
import { Footer } from './components/Footer'

export default function App() {
  return (
    <div className="relative min-h-screen overflow-x-clip bg-ink">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:rounded-lg focus:bg-panel focus:px-4 focus:py-2 focus:text-sm focus:text-chalk"
      >
        Skip to content
      </a>

      {/* Ambient light */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0">
        <div className="absolute inset-x-0 top-0 h-[70vh] bg-[radial-gradient(ellipse_at_top,rgba(37,99,235,0.14),transparent_60%)]" />
        <div className="absolute -left-48 top-[18%] h-[34rem] w-[34rem] rounded-full bg-sapphire/10 blur-[130px]" />
        <div className="absolute -right-40 top-[55%] h-[30rem] w-[30rem] rounded-full bg-azure/[0.07] blur-[140px]" />
      </div>

      {/* Film grain */}
      <div
        aria-hidden="true"
        className="noise pointer-events-none fixed inset-0 z-[1] opacity-[0.035] mix-blend-soft-light"
      />

      <CursorGlow />
      <ScrollProgress />
      <Nav />

      <main id="main" className="relative z-10">
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Skills />
        <Highlights />
        <Contact />
      </main>

      <Footer />
    </div>
  )
}
