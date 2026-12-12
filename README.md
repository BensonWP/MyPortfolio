# MyPorto

Personal portfolio built with Vite, React, TypeScript, Tailwind CSS v4, and Framer Motion.

## Run

```bash
npm install
npm run dev
```

Open http://localhost:5173.

```bash
npm run build
npm run preview
```

## Where to edit

Content lives in `src/content/`, split so language and facts never mix:

- `shared.ts`: values identical in both languages (name, initials, email,
  location, socials, tech stack, and per-project slug, cover, tags, year,
  and `links` with `repo`/`live` URLs)
- `en.ts` / `id.ts`: all prose per language (roles, headline, intro, about,
  per-project title, summary, role, status label, and the `detail` object:
  timeline, problem, approach, outcome, lessons, features, highlights,
  screen captions)
- `types.ts` / `index.ts`: types and `getContent(locale)` /
  `getAdjacentProjects(locale, slug)` resolvers

The site ships in Indonesian by default with an English toggle in the navbar
(`src/i18n/`). The choice persists in `localStorage("locale")` and updates
`<html lang>`. The Experience timeline (`experience` in both content files) lists
the CV Akses Digital internship and the D4 studies at Politeknik Negeri Indramayu.

Assets in `public/`:

- `profile-placeholder.svg` is the placeholder portrait. To use your own photo,
  point `portraitSrc` in `src/content/shared.ts` at it. A 4/5 crop works best.
- `projects/<slug>.webp` are the 1600x1000 covers: the lead screenshot inside a
  phone frame over a teal gradient, referenced from `shared.ts`.
- `projects/screens/<slug>-*.webp` are real app screenshots (720px wide, WebP),
  four per project, referenced by `screens` in `shared.ts`. They were captured
  from demo builds with sample data, so no real balances or plates are published.

## Structure

| File | Purpose |
| --- | --- |
| `src/components/Navbar.tsx` | Fixed nav, theme and language toggles, mobile menu |
| `src/components/ThemeToggle.tsx` | Light/dark toggle button |
| `src/i18n/` | Locale provider, UI copy per language, language toggle |
| `src/components/Hero.tsx` | Intro, portrait, socials, tech marquee |
| `src/components/PortraitPrint.tsx` | Photo print frame, tape strip, status sticker, cursor parallax |
| `src/components/About.tsx` | Bio, services, quick facts |
| `src/components/Projects.tsx` | Featured project plus two entries |
| `src/components/Experience.tsx` | Timeline |
| `src/components/Contact.tsx` | Validated form that opens a mail draft |
| `src/components/Footer.tsx` | Footer nav and back to top |
| `src/components/ScrollToTop.tsx` | Scroll reset on route change, hash scrolling |
| `src/pages/HomePage.tsx` | Home sections assembled |
| `src/pages/ProjectDetail.tsx` | Project detail page at `/projects/:slug` |
| `src/pages/NotFound.tsx` | 404 page |
| `src/hooks/useTheme.ts` | Light/dark theme with localStorage |
| `DESIGN.md` | Direction, dials, and reasons for visual decisions |

## Routing and deployment

Routes: `/` (home), `/projects/:slug` (project detail), `*` (404). Nav links
point at home anchors (`/#about` and friends), so they work from detail
pages too.

`npm run dev` and `npm run preview` handle the SPA fallback themselves.
Production static hosts need a fallback to `index.html`:

- Netlify: `public/_redirects` is included (`/* /index.html 200`).
- Vercel: add a rewrite from `/(.*)` to `/index.html`.
- Other hosts: configure the equivalent fallback rule.

## Color

Teal is the single accent, `#0B7F77` in light mode and `#35C9BA` accent text in dark mode.
Both values live in `src/index.css` under `:root` and `.dark`.
