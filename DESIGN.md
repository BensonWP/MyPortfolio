# Design direction

Reading this as: a personal portfolio for a full stack developer, in a calm editorial
teal style, dial ENERGY 3 / RHYTHM 3 / MOTION 2.

## Identity

- **Personality:** precise, calm, slightly editorial. The work and the writing do the bragging.
- **Type:** Inter for UI text because it holds up at small sizes, Playfair Display italic as the
  human counterpoint in headlines and project titles. The serif italic is the repeated motif.
- **Palette:** cool grey background, near-black ink, teal as the single accent. Teal was chosen
  because it reads as considered and technical without the default blue-purple AI gradient.
  Contrast is WCAG AA in both themes.
- **Themes:** light and dark both ship, because visitors read portfolios at night too. Both use
  the same tokens, only swapped values.

## Reasons for specific choices

- **Header and footer surfaces:** the fixed navbar turns solid (`surface` at 96% + blur + a
  soft shadow) once scrolled, so navigation stays legible over content; the footer is a
  `surface` band closed by a `border-strong` rule. No glass cards.
- **Control outlines:** `--border-strong` (`#6e869c` light / `#5a7284` dark, at least 3:1
  against both background and surface) is reserved for input outlines, the theme and language
  toggles, and the header/footer rules. Decorative card borders stay on the softer `--border`,
  which is far too faint to carry a control on its own.
- **Glow and shadow:** one soft shadow on the single portrait card to make it the focal point of
  the hero. Everything else sits flat.
- **Portrait print:** the hero photo is framed like a physical print: cream paper in both
  themes, one tape strip, one status sticker, a small rotation that straightens on hover.
  Cursor parallax applies to fine pointers only and stops for reduced motion.
- **Cursor ring:** a thin accent-text ring appears only over interactive elements. The native
  cursor is never hidden, and the ring is disabled on touch and for reduced motion. Over teal
  bands (`data-tone="on-primary"`) the ring and the keyboard focus outline turn white, because
  the accent colour disappears against the teal.
- **Project detail pages:** structure adapted from a product detail page (teal band header,
  feature grid, build band, problem and approach rows, outcome cards, lessons list, preview
  gallery, previous and next project cards, closing band), but kept in the site palette and
  type. No video slot or store badge is faked; the build section uses a framed screen and the
  closing band links back to the project list and contact. Text and chips on teal are solid
  white on a darkened teal fill, never white at reduced opacity, so every line clears 4.5:1.
- **Marquee:** only in the hero, showing the actual tools used. No logo bar with invented clients.
- **Section rhythm:** hero is asymmetric two-column, about is sticky text plus a list,
  projects lead with one featured entry then two cards, experience is a timeline, contact is a
  copy block plus a working form. No two sections share a composition.
- **Screenshots:** project images are real captures from the running apps, taken on a phone
  with clearly-labelled sample data ("Contoh ...") in demo builds, so no real balances, plates,
  or customer names are published. Covers are 1600x1000 compositions of the lead screenshot in a
  phone frame. The portrait photo is still the "Ben" monogram placeholder until a real photo exists.
  Nothing claims a real customer, metric, or logo.
- **Languages:** the site ships Indonesian first with an English toggle. Facts that must not
  differ per language (URLs, image paths, tags, years) live once in `src/content/shared.ts`;
  only prose is duplicated per locale. Experience is an alternating timeline with the real
  internship at CV Akses Digital (taken from the internship report) and the D4 studies at
  Politeknik Negeri Indramayu, never invented roles. Claims follow the showcased projects:
  Flutter apps for the personal work, Laravel systems for the internship.

## Color theme

One palette ships: teal `#0B7F77` in light mode, `#35C9BA` accent text in dark mode. Values
live in `:root` and `.dark` in `src/index.css`. The earlier experimental palettes (Terracotta,
Olive) and their picker were removed once teal was chosen. Primary buttons hover to the darker
`--primary-strong` (`#0A6B64`) token instead of fading the primary colour with opacity, so white
label text stays above 6:1 in both themes. Form errors use the ochre `--highlight` token with an
icon, and success uses accent text, keeping the palette to teal and its supporting neutrals.

## Content rules

- No statistics without a real source.
- No testimonials until real ones exist.
- No navigation item without a section behind it.
- Contact form composes a `mailto:` draft, so nothing is silently lost or stored.
