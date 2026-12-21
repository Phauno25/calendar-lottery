---
name: "La llegada de Olivia"
description: "An airy editorial prediction pool grounded by a calm calendar and a circular family-photo collage."
colors:
  warm-ivory: "oklch(0.972 0.012 88)"
  editorial-ink: "oklch(0.29 0.018 110)"
  clean-white: "oklch(0.995 0.004 90)"
  accessible-sage: "oklch(0.52 0.055 136)"
  sage-foreground: "oklch(0.99 0.004 90)"
  oat-wash: "oklch(0.936 0.022 88)"
  oat-ink: "oklch(0.39 0.027 103)"
  quiet-wash: "oklch(0.955 0.012 92)"
  supporting-ink: "oklch(0.49 0.02 108)"
  sage-wash: "oklch(0.9 0.032 136)"
  sage-ink: "oklch(0.31 0.032 136)"
  warm-rule: "oklch(0.89 0.012 88)"
  field-rule: "oklch(0.88 0.014 88)"
  quiet-red: "oklch(0.54 0.13 29)"
typography:
  display:
    fontFamily: "Cormorant Garamond, Georgia, serif"
    fontSize: "clamp(3rem, 6vw, 4.5rem)"
    fontWeight: 600
    lineHeight: 0.88
    letterSpacing: "-0.035em"
  headline:
    fontFamily: "Cormorant Garamond, Georgia, serif"
    fontSize: "clamp(1.875rem, 4vw, 2.25rem)"
    fontWeight: 600
    lineHeight: 1.05
    letterSpacing: "-0.02em"
  title:
    fontFamily: "Cormorant Garamond, Georgia, serif"
    fontSize: "1.5rem"
    fontWeight: 600
    lineHeight: 1.15
    letterSpacing: "-0.02em"
  body:
    fontFamily: "Manrope, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.625
  label:
    fontFamily: "Manrope, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 600
    lineHeight: 1
    letterSpacing: "0.02em"
rounded:
  control: "0.75rem"
  card: "1rem"
  surface: "1.5rem"
  pill: "9999px"
spacing:
  xs: "0.25rem"
  sm: "0.5rem"
  md: "0.75rem"
  lg: "1rem"
  xl: "1.5rem"
  2xl: "2rem"
  3xl: "3rem"
components:
  button-primary:
    backgroundColor: "{colors.accessible-sage}"
    textColor: "{colors.sage-foreground}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "0.625rem 1.25rem"
    height: "2.75rem"
  button-outline:
    backgroundColor: "{colors.clean-white}"
    textColor: "{colors.editorial-ink}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "0.5rem 1rem"
    height: "2.25rem"
  input:
    backgroundColor: "{colors.clean-white}"
    textColor: "{colors.editorial-ink}"
    typography: "{typography.body}"
    rounded: "{rounded.control}"
    padding: "0.5rem 0.75rem"
    height: "2.5rem"
  surface-card:
    backgroundColor: "{colors.clean-white}"
    textColor: "{colors.editorial-ink}"
    rounded: "{rounded.card}"
    padding: "1.5rem"
  calendar-surface:
    backgroundColor: "{colors.clean-white}"
    textColor: "{colors.editorial-ink}"
    rounded: "{rounded.surface}"
    padding: "2rem"
  secondary-badge:
    backgroundColor: "{colors.oat-wash}"
    textColor: "{colors.oat-ink}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "0.125rem 0.5rem"
    height: "1.25rem"
---

# Design System: La llegada de Olivia

## Overview

**Creative North Star: "La mesa editorial"**

The interface is an airy editorial composition for a private family prediction pool. Generous warm-ivory space, sculptural serif typography, clean white surfaces, muted accessible sage, and three overlapping circular family photos create a calm sense of occasion while keeping the calendar unmistakably central. The baby-shower reference informs softness only; the product remains a prediction game.

The system is polished rather than handmade. Fine low-opacity rules, ambient shadows, disciplined spacing, and compact calendar detail provide structure without rough paper, visible wood treatments, brass hardware, or decorative craft effects. Cormorant Garamond carries the expressive voice; Manrope keeps actions, dates, forms, and administration clear.

**Key Characteristics:**

- Airy editorial composition with generous warm-ivory negative space.
- Cormorant Garamond display type paired with practical Manrope UI copy.
- Clean white surfaces with ambient lift and minimal visible borders.
- Muted, accessible sage reserved for action and present-state emphasis.
- Three overlapping circular family photos supporting the hero as one composed collage.
- One dominant calendar surface with sequential full-width months and participants below.
- Seven-column mobile calendars with no horizontal scrolling.

## Colors

The palette is quiet and high-key: warm ivory and clean white dominate, sage guides action, and low-chroma ink keeps the experience soft without sacrificing clarity.

### Primary

- **Accessible Sage:** Primary actions, active emphasis, focus rings, and selected or current states.
- **Sage Wash:** Low-intensity current-day, success, and gentle emphasis surfaces.

### Secondary

- **Oat Wash:** Compact date-range and contextual badges, plus quiet supporting bands.

### Neutral

- **Warm Ivory:** The global page field and source of the layout's breathing room.
- **Clean White:** Calendar, card, form, and input surfaces.
- **Editorial Ink:** Primary text and icons; warmer than pure black.
- **Supporting Ink:** Descriptions, metadata, form help, and quiet status text.
- **Quiet Wash:** Subtle inactive cells, admin callouts, and low-priority grouping.
- **Warm Rule:** Dividers and calendar lines at reduced opacity.
- **Field Rule:** Input boundaries where an affordance needs slightly more definition.
- **Quiet Red:** Destructive actions and errors only.

### Named Rules

**The White-on-Ivory Rule.** Establish hierarchy through clean white surfaces on warm ivory before adding a border; visible rules remain thin and low-opacity.

**The Sage Signal Rule.** Sage marks the primary action or meaningful state, never a decorative field of color.

## Typography

**Display Font:** Cormorant Garamond (with Georgia and serif fallbacks)  
**Body Font:** Manrope (with system sans-serif fallbacks)

**Character:** Cormorant Garamond gives titles an elegant editorial cadence with restrained italics for one meaningful word or name. Manrope is quiet, open, and dependable in every operational layer.

### Hierarchy

- **Display** (600, responsive 3rem–4.5rem, 0.88 line-height): The single primary page statement; one word may use a medium italic sage treatment.
- **Headline** (600, responsive 1.875rem–2.25rem, 1.05 line-height): Major calendar, rules, form, and administration landmarks.
- **Title** (600, 1.5rem, 1.15 line-height): Month names, participant-section headings, and local card titles.
- **Body** (400, 1rem, 1.625 line-height): Explanations and instructions, generally held to 54–68 characters per line.
- **Label** (600, 0.75rem, 0.02em tracking): Buttons, badges, calendar metadata, and concise control labels.

### Named Rules

**The Editorial Pair Rule.** Cormorant Garamond creates hierarchy; Manrope communicates and operates. Do not introduce script, handwriting, or a third display family.

**The Context-Not-Eyebrow Rule.** “Prode oficial” stays beside the authentication guidance as contextual text; never promote it to an eyebrow above the hero title.

## Layout

Pages use centered containers up to 80rem wide, with 1rem mobile gutters, 1.5rem medium gutters, and 2rem desktop gutters. Vertical spacing opens from 2rem on mobile to 4rem on large screens, allowing the warm-ivory field to remain visible around primary content.

The public hero becomes two balanced editorial columns on desktop: title, explanation, authentication action, and contextual guidance on the left; a composed collage of three overlapping circular photos on the right. Mobile preserves that order and places the collage after the action and guidance. The circles read as one supportive family portrait, not a carousel, gallery, or background layer.

The calendar is the dominant white surface. Months appear sequentially at full available width as continuous rounded grids with an integrated warm weekday band, generous date cells, and clear breathing room between month sections. The participant section follows the complete calendar inside the same surface, expanding into a responsive multi-column list on larger screens. Rules remain unboxed beneath a fine top divider. Forms and admin states reuse clean cards selectively rather than wrapping every section.

Each month always uses seven equal columns separated by one-pixel rules and no horizontal scrolling. Mobile cells keep a generous five-rem minimum height while reducing participant detail; cells reach seven rem from the small breakpoint upward and do not grow further on large screens. Configurable multi-month ranges always continue vertically in chronological order.

**The One-Calendar Rule.** Calendar months and participant activity belong to one dominant surface, not a field of competing cards.

**The Seven-Column Rule.** Compress secondary detail before changing the week model; horizontal calendar scrolling is never permitted.

## Elevation & Depth

Depth is ambient and sparse. White cards separate naturally from the ivory field through soft long-tail shadows; thin warm rules organize internal content. Borders are reserved for controls, calendar grids, alerts, and necessary separators rather than outlining every surface.

### Shadow Vocabulary

- **Micro Lift:** `0 1px 2px oklch(0.35 0.035 70 / 0.05)` for inputs and tiny controls.
- **Card Air:** `0 8px 24px -16px oklch(0.35 0.025 80 / 0.16)` for ordinary white cards and the calendar surface.
- **Hero Air:** `0 20px 48px -30px oklch(0.35 0.025 80 / 0.22)` for the circular photo collage and the most prominent standalone panels.

**The Ambient-Only Rule.** Shadows should feel like diffused daylight. Avoid hard offsets, dark rims, and stacked elevation inside already elevated surfaces.

**The Border-by-Need Rule.** Start with whitespace and tonal contrast; add a rule only when it clarifies grouping, interaction, or calendar structure.

## Shapes

The form language combines editorial restraint with soft, contemporary geometry. Buttons are full pills, inputs and alerts use 0.75rem corners, cards use 1rem, and the dominant calendar surface uses 1.5rem. Avatars remain exact circles. Calendar grids clip to 0.75rem while retaining precise internal rules.

Corners are clean and unornamented. There are no pins, rails, scallops, torn edges, rough paper silhouettes, or literal craft hardware. The hero's three circular crops are the only large decorative geometry; white rings and soft shadows separate their overlaps from the ivory field.

## Components

### Buttons

- **Shape:** Full pills with compact, balanced horizontal padding.
- **Primary:** Accessible Sage with white text; large calls to action are 2.75rem high and may fill a constrained hero or form column.
- **Hover / Focus:** Hover softens the sage through controlled opacity; focus adds a visible three-pixel sage ring; active press moves down one pixel.
- **Secondary / Outline:** Clean White with a low-opacity Warm Rule; hover introduces a faint Sage Wash and slightly stronger sage-tinted edge.
- **Destructive:** A Quiet Red tint with red text, reserved for deletion and destructive errors.

### Chips

- **Style:** Compact pills in Oat Wash, Sage Wash, or translucent Clean White; labels stay sentence-case unless the calendar requires an abbreviated day.
- **State:** Use Sage Wash for today or success, outline treatment for quiet status, and Quiet Red only for genuine destructive or error states.

### Cards / Containers

- **Corner Style:** Soft cards (1rem) and a more generous dominant calendar surface (1.5rem).
- **Background:** Clean White on Warm Ivory.
- **Shadow Strategy:** Card Air by default; Hero Air only for the photo collage and prominent isolated panels.
- **Border:** None at the outer edge unless interaction or error semantics require it; internal dividers use Warm Rule at reduced opacity.
- **Internal Padding:** 1.5rem on mobile and 2rem–2.5rem for major desktop content.

### Inputs / Fields

- **Style:** Clean White field, subtle Field Rule, 0.75rem radius, 2.5rem height, and 0.75rem horizontal padding.
- **Focus:** Border shifts to Accessible Sage and gains a three-pixel translucent sage ring.
- **Error / Disabled:** Quiet Red border and ring for errors; quiet tinted fill and reduced opacity for disabled states.

### Hero Photo Collage

- **Images:** Three replaceable decorative files at `/assets/img/1.jpg`, `/assets/img/2.jpg`, and `/assets/img/3.jpg`. The current fallback repeats the same family photo in all three paths until distinct files are supplied; all use empty alt text.
- **Treatment:** A large centered circle overlaps with two smaller corner circles. Four-pixel Clean White rings and ambient shadows keep the crops distinct, while a 680ms soft reveal is disabled under reduced motion.

### Calendar

- **Structure:** Sequential full-width months at every breakpoint. Each month is one softly rounded seven-column grid with a warm weekday band and fine internal rules; individual days never become separate cards.
- **Today:** Sage Wash fills the cell and a tiny “Hoy” label reinforces the state without relying on color alone.
- **Past / Empty:** Past dates and out-of-range slots use very light Quiet Wash; available future dates stay Clean White.
- **Density:** Cells remain at least 5rem tall on mobile and expand to 7rem from medium widths upward, preserving space for names without stretching the page.

### Participant Section

- **Style:** A full-width section after all calendar months, introduced by one fine top rule. Its heading and description lead the entries rather than occupying a side rail.
- **Rows:** Circular avatar, concise name and date, plus a small status chip. Entries use whitespace and responsive columns—two at small widths and four at extra-large widths—not nested cards.

### Rules List

- **Style:** Unboxed and editorial. A section-level top divider introduces the group, and each rule uses a sage icon, short copy, and its own light top rule.

## Do's and Don'ts

### Do:

- **Do** keep the page field visibly warm ivory and reserve white for purposeful surfaces.
- **Do** use Cormorant Garamond for expressive hierarchy and Manrope for all operational content.
- **Do** keep the hero collage to three overlapping circular photos loaded from the replaceable asset paths.
- **Do** render calendar months sequentially at full width with warm weekday headers and spacious cells.
- **Do** place participants below the completed calendar inside the same dominant surface.
- **Do** retain seven equal calendar columns without horizontal scroll on mobile.
- **Do** keep “Prode oficial” beside authentication guidance as contextual text.

### Don't:

- **Don't** restore rough paper texture, pale-oak rails, brass pins, or handmade stationery effects.
- **Don't** outline every card or section with harsh default borders.
- **Don't** turn rules, participant rows, or every admin group into separate floating cards.
- **Don't** replace the circular hero collage with a rectangular crop, carousel, or background image.
- **Don't** compress multiple months into one row or move participants beside the calendar.
- **Don't** add decorative baby-shower motifs, script fonts, or saturated colors.
- **Don't** use “Prode oficial” as an eyebrow above the main title.
- **Don't** allow names, avatars, badges, or admin controls to widen calendar columns.
