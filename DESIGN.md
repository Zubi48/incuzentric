---
name: Incuzentric LLC
description: The company website of a U.S. software company that builds for businesses and runs its own products; serious, unthemed, not a portfolio.
colors:
  white: "#ffffff"
  band: "#f5f7f6"
  ink: "#141917"
  text: "#2a312f"
  muted: "#5a6461"
  rule: "#dfe4e2"
  rule-strong: "#c4ccc9"
  accent: "#1e5d56"
  accent-hover: "#164943"
  accent-tint: "#e6f0ee"
  brand: "#4e9f96"
typography:
  display:
    fontFamily: "Public Sans, ui-sans-serif, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "clamp(2.25rem, 1.4rem + 2.6vw, 3.5rem)"
    fontWeight: 650
    lineHeight: 1.1
    letterSpacing: "-0.022em"
  headline:
    fontFamily: "Public Sans, ui-sans-serif, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "clamp(1.75rem, 1.3rem + 1.2vw, 2.25rem)"
    fontWeight: 650
    lineHeight: 1.15
    letterSpacing: "-0.015em"
  title:
    fontFamily: "Public Sans, ui-sans-serif, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "1.375rem"
    fontWeight: 650
    letterSpacing: "-0.01em"
  row-title:
    fontFamily: "Public Sans, ui-sans-serif, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 600
    lineHeight: 1.45
  lede:
    fontFamily: "Public Sans, ui-sans-serif, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "1.1875rem"
    fontWeight: 400
    lineHeight: 1.6
  body:
    fontFamily: "Public Sans, ui-sans-serif, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.65
  small:
    fontFamily: "Public Sans, ui-sans-serif, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: "Public Sans, ui-sans-serif, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 600
  status:
    fontFamily: "Public Sans, ui-sans-serif, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 600
    lineHeight: 1
rounded:
  focus: "2px"
  control: "6px"
  pill: "999px"
spacing:
  s1: "4px"
  s2: "8px"
  s3: "12px"
  s4: "16px"
  s5: "24px"
  s6: "32px"
  s7: "48px"
  s8: "64px"
  s9: "96px"
  s10: "128px"
components:
  button-primary:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.white}"
    rounded: "{rounded.control}"
    padding: "0 24px"
    height: "48px"
  button-primary-hover:
    backgroundColor: "{colors.accent-hover}"
    textColor: "{colors.white}"
  button-primary-sm:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.white}"
    rounded: "{rounded.control}"
    padding: "0 16px"
    height: "40px"
  link-arrow:
    textColor: "{colors.accent}"
  nav-link:
    textColor: "{colors.text}"
    typography: "{typography.small}"
  nav-link-hover:
    textColor: "{colors.accent}"
  status:
    backgroundColor: "{colors.white}"
    textColor: "{colors.muted}"
    typography: "{typography.status}"
    rounded: "{rounded.pill}"
    padding: "0.45em 0.7em"
  status-live:
    backgroundColor: "{colors.accent-tint}"
    textColor: "{colors.accent}"
    typography: "{typography.status}"
    rounded: "{rounded.pill}"
    padding: "0.45em 0.7em"
  details-row:
    textColor: "{colors.ink}"
    typography: "{typography.small}"
    padding: "16px 0"
  ruled-row:
    textColor: "{colors.text}"
    padding: "24px 0"
---

# Design System: Incuzentric LLC

## Overview

**Creative North Star: "The Company Register"**

The site reads like a well-kept company record: plain statements of what the company does, who it serves, what it runs and who leads it, set in one sober typeface on white paper and separated by hairlines. Nothing is themed. There is no metaphor in the layout, no hero image, no showcase; the company's own products are listed as entries with a status and a link, the same way its services are. Authority comes from restraint, legibility and exact spacing, at the craft level of small software firms rather than from any visual idea.

Hierarchy is carried by weight and size inside a single family, by the 4/7 split between a section's heading column and its content, and by hairline rules that turn every list into a register. Colour is almost absent: near-black ink, cool greys, and one deep teal reserved for things you can act on.

Rejected outright: themed worlds (the previous record-label treatment), portfolio layouts with large screenshots and case-study cards, card grids, icon tiles, decorative shadows, invented clients, numbers or testimonials.

**Key Characteristics:**
- One family (Public Sans), weight-led hierarchy, tight scale.
- White ground alternating with a near-white band; near-black ink.
- Deep teal only for links, the primary button, focus and the "Live" status.
- Hairline-ruled lists and definition lists instead of cards.
- Two-column split: sticky heading column left, content right.
- Flat: the only shadow is the sticky header once the page scrolls.

## Colors

A near-monochrome palette of ink and cool grey on white, with a single deep teal that marks interaction.

### Primary
- **Working Teal** (#1e5d56): links, the primary "Contact us" button, focus outlines, text of the "Live" status. Never a background fill for sections or large areas.
- **Working Teal, Pressed** (#164943): hover state for links and the primary button.
- **Teal Wash** (#e6f0ee): text selection background and the fill of the "Live" status pill.

### Neutral
- **Paper White** (#ffffff): page ground and the header (at 96% opacity).
- **Band** (#f5f7f6): alternating section bands (Products, Company) and the footer.
- **Ink** (#141917): headings, definition-list values, contact lede.
- **Text** (#2a312f): body copy, nav links, row descriptions.
- **Muted** (#5a6461): section intros, definition-list terms, status pill text, legal line, pending placeholders.
- **Rule** (#dfe4e2): hairlines between rows and under the scrolled header.
- **Rule Strong** (#c4ccc9): the top rule that opens each ruled list and product entry; the status pill border.

### Brand
- **Logo Teal** (#4e9f96): exists only inside the logo artwork (`assets/img/logoIncu.png`). It is declared as `--brand` but no rule paints with it.

### Named Rules
**The One Accent Rule.** Deep teal (#1e5d56) means "you can act on this" (link, button, focus) plus the single "Live" status. If a teal surface is not interactive and is not the Live pill, it is wrong.

**The Logo Keeps Its Teal Rule.** The lighter logo teal (#4e9f96) appears in the logo and nowhere else; UI uses the deeper teal.

## Typography

**Font:** Public Sans (self-hosted variable woff2, weights 100 to 900, latin and latin-ext subsets, `font-display: swap`), falling back to `ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif`. A sober American workhorse face; it carries the whole site, display to legal line.

### Hierarchy
- **Display** (650, clamp(2.25rem, 1.4rem + 2.6vw, 3.5rem), line-height 1.1, -0.022em, max 18ch): the single H1 in the intro.
- **Headline** (650, clamp(1.75rem, 1.3rem + 1.2vw, 2.25rem), 1.15, -0.015em): section H2s in the split heading column.
- **Title** (650, 1.375rem, -0.01em): product names.
- **Row title** (600, 1.0625rem, 1.45): H3s in ruled rows (services, how we work).
- **Lede** (400, 1.1875rem, 1.6, max 56ch; 1.0625rem under 640px): the intro lede and the contact lede.
- **Body** (400, 1.0625rem, 1.65): all running text, held to 60 to 64ch.
- **Small** (0.9375rem, 1.5): nav, footer nav, small button.
- **Label** (600, 0.875rem, muted): small captions; sentence case, never uppercase, never tracked.
- **Status** (600, 0.8125rem, line-height 1): product status pills.

### Named Rules
**The Weight Does It Rule.** Hierarchy comes from weight (400 / 600 / 650) and size within Public Sans. No second family, no italic display, no uppercase tracking; italic appears only on the pending-email placeholder.

## Layout

- **Container:** `min(100% - 48px, 1180px)`, centred.
- **Header:** sticky, 72px tall; anchor targets get `scroll-padding-top` of header height plus 16px.
- **Intro:** a single left-aligned column: H1 (max 18ch), lede and actions, with open space to the right.
- **Sections:** 96px vertical padding (64px under 960px; 48px top / 64px bottom under 640px). White and band backgrounds alternate: Services white, Products band, How we work white, Company band, Contact white, footer band.
- **Split:** every section below the intro is a 4fr / 7fr grid with a 96px gap; the heading column is sticky at header height plus 32px. Under 960px it collapses to one column and the heading stops sticking.
- **Ruled rows:** 15rem title column beside the description, 32px gap; stacked under 960px.
- **Spacing scale:** 4, 8, 12, 16, 24, 32, 48, 64, 96, 128px (`--s1` to `--s10`). Use the scale; do not introduce in-between values.
- **Breakpoints:** 960px (split and intro collapse), 640px (header wraps: logo and Contact button on the first row, the three nav links on a full-width second row; logo 26px; anchor offset grows to 128px).

## Elevation & Depth

Flat. Depth comes from the white/band alternation and from hairlines, never from layered surfaces.

**Shadow Vocabulary:**
- `0 1px 8px rgb(20 25 23 / 0.06)`: the sticky header after the page scrolls past 8px, paired with a Rule-coloured bottom border. This is the only shadow on the site.

**The Scrolled Header Only Rule.** No element other than the scrolled header casts a shadow.

## Shapes

- Hairlines (1px) are the primary form language: Rule Strong opens a list, Rule separates its rows.
- Buttons have softly rounded corners (6px).
- Status labels are full pills (999px).
- Focus outlines are 2px Working Teal, offset 3px, with a 2px radius.
- No cards, no bordered boxes, no image frames.

## Components

### Buttons
Quiet and solid. One variant exists: primary, Working Teal fill, white 600-weight text, 6px radius, 1px transparent border, 48px min height with 24px side padding; the small size (header) is 40px tall with 16px padding at 0.9375rem. Hover darkens to Working Teal, Pressed over 0.2s. There is no secondary button; the secondary action is an arrow link.

### Arrow link
A text link in Working Teal, 600 weight, no underline at rest, underlined on hover, followed by a 16px stroked SVG arrow (1.75 stroke, round caps) that shifts 2px right on hover. A right arrow for in-page links, a diagonal arrow for external product links.

### Navigation
Logo (32px tall) left; three text links (0.9375rem, 500, Text colour, Teal on hover, 32px apart) pushed right, then the small primary button 24px after them. Under 640px the header wraps: logo and button on the first row, the links on a full-width second row 24px apart; no link is hidden. Footer repeats the nav on the band with a 24px logo and a ruled legal line.

### Contact details (definition list)
A Rule Strong hairline, then rows of term (muted, 7.5rem column) and value (Ink), each closed by a Rule hairline, at 16px row padding.

### Ruled rows
The services and approach lists: a Rule Strong top line, then rows with 24px vertical padding and a Rule bottom line, title (row title) left, description (body, max 60ch) right.

### Product entry (signature)
Each product is a register entry, not a card: Rule Strong top line, name (title) with a status pill aligned to its baseline on the right, a description (max 62ch), and an external arrow link to the live product. Entries stack 48px apart.

### Status pill
0.8125rem, 600, pill radius, 1px border. Default (Pre-launch): Muted text on white with a Rule Strong border. Live: Working Teal text on Teal Wash with a #a9cbc6 border.

### Interactive layer (2026-12-20)

The landing now follows mockup 3 ("Interactive"), which Carlos chose: a rotating phrase in the hero, a services explorer (vertical tabs and a panel), a pinned horizontal "How we work" track on wide screens, and product tabs with a sliding underline. All motion is gated by `.js` and `prefers-reduced-motion`; below 900px the track becomes a plain list.

**Product logos.** Each product panel opens with a logo plate: 20:7, at most 320px wide (full width on phones), 8px radius, 1px rule border. Logos are the products' own files, never redrawn or recolored: `assets/img/products/amorea.svg` (coral wordmark, on a white plate) and `assets/img/products/hardblog.webp` (white and yellow wordmark, on an ink plate, as on hardblog.net). Heights are optically balanced: Amorea 46px, HardBlog 36px.

## Do's and Don'ts

### Do:
- **Do** set every surface in Public Sans and build hierarchy with weights 400, 600 and 650.
- **Do** keep Working Teal (#1e5d56) for links, the primary button, focus and the Live status only.
- **Do** present lists (services, products, approach, contact) as hairline-ruled rows: Rule Strong (#c4ccc9) on top, Rule (#dfe4e2) between.
- **Do** use the 4fr / 7fr split with a sticky heading column for every content section.
- **Do** alternate Paper White (#ffffff) and Band (#f5f7f6) sections.
- **Do** list the company's products with an honest status and a link to the live site.
- **Do** keep a visible 2px Working Teal focus outline on every interactive element.

### Don't:
- **Don't** add a theme, metaphor or decorative world; the site is a company record.
- **Don't** show the owner's name, photo or any personal detail; the site presents the company only.
- **Don't** use cards, icon tiles, large product screenshots or case-study layouts.
- **Don't** add shadows other than the scrolled header's `0 1px 8px rgb(20 25 23 / 0.06)`.
- **Don't** paint UI with the logo teal (#4e9f96).
- **Don't** introduce a second typeface, uppercase tracked labels or eyebrows above headings.
- **Don't** invent clients, counts, testimonials or dates.
