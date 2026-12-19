# Mathi's Port — Mathiarasan E

A dark, "sapphire noir" portfolio scaffold built with **Vite + React 19 + TypeScript + Tailwind CSS v4 + Motion**.

Right now it's the **outline**: every section, layout, animation and interaction is in place, and the
content slots are intentionally empty. Fill in one file and the site comes alive.

## Run it

```bash
npm install
npm run dev      # local dev server
npm run build    # type-check + production build → dist/
npm run preview  # preview the production build
```

> On Windows PowerShell, if `npm` is blocked by the script execution policy, run commands through
> `cmd /c "npm run dev"` (or use Command Prompt / Git Bash).

## Add your content

Everything lives in **`src/data/portfolio.ts`**. Nothing else needs editing.

| Field | What it controls |
| --- | --- |
| `site.role`, `site.tagline` | Hero copy |
| `site.status`, `site.location` | Hero status pill & location |
| `site.email` | Contact card (enables copy-to-clipboard + mailto button) |
| `site.resumeUrl` | Shows the "Résumé" button in the navbar |
| `facts` | About section fact grid |
| `experience` | Experience timeline |
| `education` | Education timeline |
| `projects` | Featured card + project grid + case-study modal (`featured: true` for the big one) |
| `skills` | Three toolkit groups |
| `highlights` | Awards / activities cards |
| `socials` | Contact links |

Project modals are deep-linkable: `yoursite.com/#project-slug` opens that project directly.

## Structure

```
src/
  data/portfolio.ts        ← all content
  lib/                     ← cn() helper, shared easing
  components/
    Nav, Hero, About, Experience, Projects, Skills, Highlights, Contact, Footer
    CursorGlow, ScrollProgress
    ui/                    ← Section, Reveal, Ghost (wireframe slot), ProjectModal
  App.tsx                  ← section order + ambient background layers
  index.css                ← design tokens, base styles, noise / glass / sheen
public/favicon.svg
```

## Design tokens

Defined in `src/index.css` under `@theme` (Tailwind v4 CSS-first config):

- `ink #05070c`, `panel #0a0f1a`, `hairline #ffffff14`
- `sapphire #2563eb`, `azure #3b82f6`, `glacier #7dd3fc`
- `chalk #f5f7fa`, `mist #8a94a6`
- Fonts: Instrument Serif (display), Inter (body), JetBrains Mono (labels)

## Deployment

| | |
| --- | --- |
| **GitHub** | https://github.com/mathiarasan-e/mathis-port |
| **Live (Catalyst Slate)** | https://mathis-port-lonaqmxo.onslate.in |
| **Catalyst project** | `Mathi-Portfolio` (`101881000000117001`), Development environment |

The site is hosted on **Zoho Catalyst Slate**. Catalyst config lives in the repo:
`catalyst.json` (links the app to the Catalyst project), `.catalyst/slate-config.toml`
(framework, build command, build path), and `cli-config.json` (local dev command).

To publish changes after editing content:

```bash
cmd /c "npm run build"
cmd /c "catalyst deploy slate mathis-port -m "update content" -ni"
```

Catalyst rebuilds the app on its side from the pushed source, so make sure changes are
committed and pushed to GitHub as well.

> `.catalystrc` is local CLI state (project selection for this folder) and is gitignored.
> `catalyst.json` stores the absolute path of this folder; on a different machine,
> re-run `catalyst slate:link` or update the `source` path.
