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

All placeholder content lives in `src/lib/data.ts`. Replace:

- `profile` (name, initials, roles, headline, intro, email, location)
- `socials` (GitHub and LinkedIn URLs)
- `projects` (title, summary, tags, role, cover image, and the `detail`
  object: year, timeline, problem, approach, outcome, lessons, features,
  highlights, screens, and optional `links` with `repo` and `live` URLs)
- `experience` (role, company, period, bullet points)

Assets in `public/`:

- `profile-placeholder.svg` is the placeholder portrait. To use your own photo,
  point `portrait.src` in `src/lib/data.ts` at it. A 4/5 crop works best.
- `projects/project-*.svg` are placeholder covers.
- `projects/screens/screen-*.svg` are placeholder preview screens (4/5).
  Point `detail.screens` at real captures when you have them.

## Structure

| File | Purpose |
| --- | --- |
| `src/components/Navbar.tsx` | Fixed nav, theme toggle, mobile menu |
| `src/components/ThemeToggle.tsx` | Light/dark toggle button |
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
