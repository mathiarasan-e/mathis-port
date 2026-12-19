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
  resumeUrl: '/resume.png',
  resumeImage: '/resume.png', // shown in the About card when no photo is set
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
      'A browser-based three-angle face scan that turns a validated front capture into experimental skin-texture insights and product recommendations.',
    description:
      'A web app that uses MediaPipe Face Landmarker in the browser to track a 478-point face mesh and guide a three-angle scan (front, left, right). The front capture is sent to a Flask + OpenCV backend that checks image quality — exposure, lighting, blur — and computes an experimental skin-texture signal with tailored product recommendations.',
    year: '2026',
    role: 'AI & Computer Vision',
    stack: ['Python', 'Flask', 'OpenCV', 'MediaPipe', 'Web Technologies'],
    highlights: [
      'Guides a three-angle (front · left · right) scan using a 478-point face mesh tracked live in the browser',
      'Server-side OpenCV pipeline rejects blurry, poorly lit, or unevenly exposed captures before analysis',
      'Computes an experimental skin-texture signal and serves product recommendations',
      'Deployed on Zoho Catalyst AppSail as an HTTPS demo usable from phone or desktop',
    ],
    links: {
      live: 'https://dermavisionai-50047975474.development.catalystappsail.in',
      code: 'https://github.com/mathiarasan-e/dermavisionai',
    },
    featured: true,
  },
  {
    slug: 'lexforge',
    title: 'LexForge',
    tagline:
      'Evidence-first regulatory conflict intelligence — proves cross-border data-rule conflicts with verbatim statutory text and proposes controls that survive regulatory change.',
    description:
      'A hackathon prototype that detects conflicts between cross-border data rules across India, the EU, Singapore, and the US, proves each finding with verbatim statutory text, and proposes technical controls linked to the findings they close. Built with a Flask API, a curated JSON statute corpus, deterministic conflict logic, and an optional Groq narrative layer that can explain but never invent a citation.',
    year: '2026',
    role: 'Full-Stack & AI',
    stack: ['Python', 'Flask', 'Groq', 'Vanilla JS', 'Zoho Catalyst AppSail'],
    highlights: [
      'Returns 6 findings across four jurisdictions — including 3 high-severity conflicts — each backed by verbatim evidence',
      'Deterministic signal extraction and obligation-pair rules keep verdicts reproducible; the LLM layer can reason but cannot add a statute',
      'Amendment simulator re-runs the conflict matrix when a regulation changes and flags controls that no longer hold',
      'Hardened with strict CSP headers, same-origin CORS, rate limiting, and input caps',
    ],
    links: {
      live: 'https://lexforgeapi-50048538312.development.catalystappsail.in',
      code: 'https://github.com/mathiarasan-e/lexforge',
    },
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
    items: ['FastAPI', 'Flask', 'Flutter', 'OpenCV', 'MediaPipe', 'Groq', 'Computer Vision', 'AI/ML Fundamentals'],
  },
  { title: 'Data & Tools', items: ['PostgreSQL', 'Git', 'GitHub', 'VS Code', 'Zoho Catalyst'] },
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
