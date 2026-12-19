/**
 * ─────────────────────────────────────────────────────────────
 *  CONTENT LIVES HERE
 *  The whole site reads from this file. Edit the values below
 *  and the layout updates itself — no component edits needed.
 * ─────────────────────────────────────────────────────────────
 */

export const site = {
  name: 'Mathiarasan E',
  brand: "Mathi's Port",
  monogram: 'ME',
  role: 'Aspiring AI/ML Enthusiast',
  tagline:
    'Turning ideas into practical AI and software prototypes — from computer vision experiments to full-stack apps.',
  status: '1st year CSE student · Open to opportunities',
  location: 'Sriperumbudur, Chennai',
  email: 'mathiarasan.e08@gmail.com',
  resumeUrl: '',
  photo: '', // e.g. '/me.jpg' — put the image in the public/ folder
  bio: "First-year Computer Science and Engineering undergraduate at Sri Venkateswara College of Engineering, drawn to artificial intelligence, machine learning, and computer vision. I like turning ideas into working prototypes — a computer-vision skin analysis concept, a full-stack attendance platform — and I'm always picking up whatever tools the problem calls for, from Python and OpenCV to FastAPI, Flutter, and Dart.",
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
  { label: 'GitHub', href: 'https://github.com/mathiarasan-e' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/mathiarasan-e-040a5441a' },
]

export const facts: Array<{ label: string; value: string }> = [
  { label: 'Based in', value: 'Sriperumbudur, Chennai' },
  { label: 'Focus', value: 'AI/ML · Computer Vision · Full-Stack' },
  { label: 'Graduating', value: '2030' },
  { label: 'Currently', value: 'Building DermaVision AI' },
]

export type ExperienceItem = {
  period: string
  role: string
  org: string
  summary: string
  tags: string[]
}

export const experience: ExperienceItem[] = [
  {
    period: '2026 — Present',
    role: 'Independent Developer',
    org: 'Self-directed projects',
    summary:
      'Designing and building AI and full-stack prototypes end to end — currently developing DermaVision AI, a computer-vision skin analysis concept, while sharpening Python, OpenCV, and backend skills.',
    tags: ['Python', 'OpenCV', 'FastAPI', 'Flutter'],
  },
  {
    period: '2026',
    role: '2nd Place — SVCT Hackathon',
    org: 'Hack2Skills · Sri Venkateswara College of Engineering',
    summary:
      'Built a functional application prototype in five days while independently learning unfamiliar technologies, including FastAPI, Flutter, and Dart.',
    tags: ['FastAPI', 'Flutter', 'Dart'],
  },
]

export type EducationItem = {
  period: string
  degree: string
  school: string
  detail: string
}

export const education: EducationItem[] = [
  {
    period: '2025 — 2030',
    degree: 'B.E. Computer Science and Engineering',
    school: 'Sri Venkateswara College of Engineering, Chennai',
    detail: 'Currently pursuing — first year. Focused on AI/ML, computer vision, and software development.',
  },
  {
    period: 'HSC',
    degree: 'Higher Secondary Certificate (HSC)',
    school: 'Sri Ramana Vidyalaya',
    detail: 'Scored 90%.',
  },
  {
    period: 'SSLC',
    degree: 'Secondary School Leaving Certificate (SSLC)',
    school: 'Sri Ramana Vidyalaya',
    detail: 'Scored 89%.',
  },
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
  {
    slug: 'dermavision-ai',
    title: 'DermaVision AI',
    tagline:
      'Computer-vision skin analysis — multi-angle facial capture, routine recommendations, and progress tracking over time.',
    description:
      'A web-based skin analysis concept that uses multi-angle facial image capture and computer vision to identify visible skin concerns, generate personalised routine recommendations, and track changes over time through periodic image comparisons.',
    year: '2026',
    role: 'AI & Computer Vision',
    stack: ['Python', 'OpenCV', 'Computer Vision', 'Web Technologies'],
    highlights: [
      'Multi-angle facial image capture pipeline to capture consistent views of the skin',
      'Identifies visible skin concerns and generates tailored routine recommendations',
      'Tracks changes over time through periodic image comparisons',
    ],
    links: {},
    featured: true,
  },
  {
    slug: 'college-attendance',
    title: 'College Attendance Management System',
    tagline:
      'A full-stack student and staff portal for digital attendance, with unique attendee codes and location-based validation.',
    description:
      'Built a student and staff portal for digital attendance management. Backend services in Python and FastAPI pair with a Flutter and Dart frontend and PostgreSQL storage; attendance is verified with unique attendee codes and location-based validation, with expiry handled by the backend.',
    year: '2026',
    role: 'Full-Stack Developer',
    stack: ['Python', 'FastAPI', 'Flutter', 'Dart', 'PostgreSQL'],
    highlights: [
      'Student and staff portal covering the full digital attendance workflow',
      'Backend services built with Python and FastAPI, with a Flutter and Dart frontend',
      'Unique attendee-code verification and location-based validation, with expiry enforced by the backend',
    ],
    links: {},
  },
]

export type SkillGroup = { title: string; items: string[] }

export const skills: SkillGroup[] = [
  { title: 'Languages', items: ['Python', 'C', 'Java', 'Dart', 'JavaScript', 'HTML', 'CSS'] },
  {
    title: 'Frameworks & AI',
    items: ['FastAPI', 'Flutter', 'OpenCV', 'Computer Vision', 'AI/ML Fundamentals'],
  },
  { title: 'Data & Tools', items: ['PostgreSQL', 'Git', 'GitHub', 'VS Code'] },
]

export type Highlight = { kicker: string; title: string; body: string }

export const highlights: Highlight[] = [
  {
    kicker: 'Award',
    title: '2nd place — SVCT Hackathon',
    body: 'Secured 2nd place at the SVCT Hackathon organised by Hack2Skills with a working application prototype.',
  },
  {
    kicker: 'Achievement',
    title: 'Prototype in five days',
    body: 'Went from zero to a functional app prototype in five days while independently learning FastAPI, Flutter, and Dart.',
  },
  {
    kicker: 'Languages',
    title: 'Tamil & English',
    body: 'Comfortable collaborating and communicating in both Tamil and English.',
  },
]
