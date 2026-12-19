/**
 * ─────────────────────────────────────────────────────────────
 *  CONTENT LIVES HERE
 *  The whole site reads from this file. Fill in the slots below
 *  and the layout updates itself — no component edits needed.
 *  Empty arrays render intentional "empty" placeholders.
 * ─────────────────────────────────────────────────────────────
 */

export const site = {
  name: 'Mathiarasan E',
  brand: "Mathi's Port",
  monogram: 'ME',
  role: '', // e.g. "Computer Science Student & Builder"
  tagline: '', // one line: what you build, and why it matters
  status: 'Open to opportunities',
  location: '',
  email: '',
  resumeUrl: '',
}

export const links = [
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Work', href: '#work' },
  { label: 'Skills', href: '#skills' },
  { label: 'Contact', href: '#contact' },
]

export type Social = { label: string; href: string }

export const socials: Social[] = [
  // { label: 'GitHub', href: 'https://github.com/...' },
  // { label: 'LinkedIn', href: 'https://linkedin.com/in/...' },
]

export const facts: Array<{ label: string; value: string }> = [
  { label: 'Based in', value: '' },
  { label: 'Focus', value: '' },
  { label: 'Graduating', value: '' },
  { label: 'Currently', value: '' },
]

export type ExperienceItem = {
  period: string
  role: string
  org: string
  summary: string
  tags: string[]
}

export const experience: ExperienceItem[] = [
  // {
  //   period: '2026 — Present',
  //   role: 'Software Engineering Intern',
  //   org: 'Company',
  //   summary: 'What you built and the impact it had.',
  //   tags: ['React', 'Node'],
  // },
]

export type EducationItem = {
  period: string
  degree: string
  school: string
  detail: string
}

export const education: EducationItem[] = [
  // {
  //   period: '2023 — 2027',
  //   degree: 'B.Tech, Computer Science',
  //   school: 'University',
  //   detail: 'CGPA / honours / relevant coursework',
  // },
]

export type Project = {
  slug: string
  title: string
  tagline: string
  description: string
  year: string
  role: string
  stack: string[]
  highlights: string[]
  links: { live?: string; code?: string }
  featured?: boolean
}

export const projects: Project[] = [
  // {
  //   slug: 'project-one',
  //   title: 'Project One',
  //   tagline: 'One line that makes someone want to click.',
  //   description: 'The problem, your approach, and the result.',
  //   year: '2026',
  //   role: 'Solo build',
  //   stack: ['TypeScript', 'React'],
  //   highlights: ['Measurable outcome', 'Technical challenge you solved'],
  //   links: { live: 'https://...', code: 'https://github.com/...' },
  //   featured: true,
  // },
]

export type SkillGroup = { title: string; items: string[] }

export const skills: SkillGroup[] = [
  { title: 'Languages', items: [] },
  { title: 'Frameworks & Libraries', items: [] },
  { title: 'Tools & Platforms', items: [] },
]

export type Highlight = { kicker: string; title: string; body: string }

export const highlights: Highlight[] = [
  // { kicker: 'Award', title: 'Hackathon winner', body: 'What you did.' },
]
