# Design System & Build Spec: AI-Accelerated Developer Portfolio
**Stack:** Next.js (App Router), Tailwind CSS, Framer Motion
**Status:** Component-by-component build spec integrating specific content requirements with the reference visual identity.

---

## 1. Design Tokens

### 1.1 Color Tokens
| Token | Hex | Usage |
|---|---|---|
| `--color-bg` | `#FFFFFF` | Default page/section background (Philosophy, Timeline, Projects, FAQ) |
| `--color-bg-tint` | `#E6F2FF` | Light-blue tinted section backgrounds (Tech Stack, Process) |
| `--color-bg-dark` | `#12151D` | Dark section backgrounds (Hero, Footer) |
| `--color-primary` | `#0A70EB` | **The single accent color.** All buttons, active links, process icon tiles, stats background strip |
| `--color-primary-text` | `#FFFFFF` | Text/icon color placed on top of `--color-primary` fills |
| `--color-ink` | `#101314` | Primary heading/body text on light backgrounds |
| `--color-text-muted` | `#6B7280` | Secondary/body text on light and tinted backgrounds (descriptions, tags, meta text) |
| `--color-text-on-dark` | `#FFFFFF` | Primary text on dark backgrounds (Hero, Footer headings) |
| `--color-border` | `#E5E7EB` | Thin dividers between stacked rows (Timeline, FAQ) |

**Accent discipline:** `--color-primary` (blue) is the only non-neutral color. There is no secondary accent. No CSS gradients or drop shadows on cards—everything is flat and modern.

### 1.2 Typography Tokens
- **Heading font:** Poppins or Plus Jakarta Sans (SemiBold–Bold). Used for Hero name, section H2s, card titles, and CTA lines.
- **Body font:** Inter (Regular/Medium). Used for paragraphs, nav links, tags, and FAQ answers.

### 1.3 Shape, Spacing & Elevation
- **Buttons:** Small radius (`8px`).
- **Icon tiles (Tech Stack, Process):** Rounded-square (`~14px` radius), solid `--color-primary` fill, white linework icon centered.
- **Cards/Images (Projects, Industries):** `12–16px` radius, no border, flat neutral-gray placeholder background visible around inset images.
- **Elevation:** Flat design. No drop shadows.
- **Container:** Max-width `1200–1280px`, centered, `1.5rem` mobile / `3–4rem` desktop side padding.
- **Vertical rhythm:** `5–7rem` padding top/bottom on tinted/dark sections; `6–8rem` between white sections.

---

## 2. Global Layout & Component Specifications

Build these sections in order, mapping the UI to the YAML frontmatter provided in `pagecontent.md`.

### 2.1 `Navbar`
- Sits transparently on top of the dark Hero.
- **Left:** Site Name (`site_meta.name`).
- **Center:** Navigation links anchoring to sections.
- **Right:** Social links (`socials` array) mapped as clean icons, plus the Primary CTA button (`8px` radius, `--color-primary` fill).

### 2.2 `Hero`
- **Background:** Full-bleed dark navy (`--color-bg-dark`).
- **Layout (CSS Grid/Flexbox):**
  - **Left:** H1 (`site_meta.name`), massive typography, white.
  - **Center:** Profile image (`hero.profile_image`), cropped cleanly with no borders, integrating seamlessly into the dark background.
  - **Right:** H2 headline (`hero.headline`) in `--color-primary`, followed by the description (`hero.description`) in muted white.
  - **Right (Bottom):** Group the 3 CTA buttons here. Primary gets `--color-primary` fill; Secondary/Tertiary get translucent/outline styles.

### 2.3 `Stats` (Replaces Trust Logos Strip)
- Full-width band directly beneath the hero, solid `--color-primary` blue background.
- Row of 4 stats (`stats` array). Values are bold/large, labels are smaller text. All rendered in flat white so they read consistently against the blue fill.

### 2.4 `Philosophy` & `Timeline` (White Background)
- **Philosophy:** Left-aligned H2. Render the paragraphs (`philosophy.paragraphs`) in `--color-text-muted` with generous line-height (`1.6`).
- **Timeline:** Render as a stacked list. Each timeline item is separated by a full-width `1px solid --color-border` divider. Time on the left (muted), Title (bold ink) and Description (muted) on the right.

### 2.5 `Tech Stack` (Tinted Background)
- Full-width `--color-bg-tint` (light blue) section.
- Centered H2.
- Map the `tech_stack` categories into a grid. For each skill, use a small rounded icon tile (`8px`) in `--color-primary` paired with the skill name.

### 2.6 `Industries` & `Projects` (White Background)
- **Industries:** 4-column grid. Each card contains the SVG image (`industries.image`), bold title, and muted description.
- **Projects:** 2-column grid. Generous gutter between cards. No card background/shadow.
  - *Thumbnail:* Flat neutral-gray panel with the `preview_image` inset (`12-16px` radius).
  - *Tags:* Render tags as a row of small, flat pills or simple text with inline icons below the title.
  - *Text:* Bold project title, muted pitch, and a "--color-primary" text link for `link`.

### 2.7 `Process` (Tinted Background)
- Full-width `--color-bg-tint` section. Centered H2.
- 3-column grid mapping the `process` array.
- Center-aligned content: Step Label (`Step 1`) in `--color-primary` -> Blue rounded-square icon tile -> Bold Title -> Muted Description.

### 2.8 `FAQ` (White Background)
- Centered H2.
- Narrow max-width container (e.g., `800px`) for readability.
- Render `faq` array as a clean, flat accordion. Questions in bold `--color-ink`, separated by `--color-border` dividers. Expand to reveal muted answers.

### 2.9 `Footer`
- Full-bleed dark navy (`--color-bg-dark`).
- **Top Block:** Massive white H2 CTA (`footer.heading`). Below it, render the two Footer CTAs as buttons.
- **Bottom Bar:** Separated by a subtle dark border. Left: Copyright. Right: Email (`contact.email`) and Socials.