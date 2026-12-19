---
name: Incuzentric
description: An independent software studio run like a record label; its own releases under catalog numbers, production for others.
colors:
  house: "#43918a"
  house-deep: "#2d6d65"
  house-ink: "#0f2a27"
  ink: "#121615"
  ink-soft: "#3b4341"
  stock: "#e8ebe7"
  paper: "#f6f7f4"
  rule: "rgb(18 22 21 / 0.16)"
  sleeve-white: "#fafaf7"
  amorea-red: "#b83c3c"
  amorea-ivory: "#fbf4ec"
  hardblog-charcoal: "#23262d"
  hardblog-yellow: "#ffd369"
  hardblog-flame: "#f2843a"
typography:
  hook:
    fontFamily: "Archivo, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(2.1rem, 1rem + 3.6vw, 4.4rem)"
    fontWeight: 850
    lineHeight: 0.98
    letterSpacing: "-0.03em"
    fontVariation: "'wdth' 125"
  release-title:
    fontFamily: "Archivo, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(2.6rem, 1.4rem + 3.6vw, 4.6rem)"
    fontWeight: 850
    lineHeight: 0.95
    letterSpacing: "-0.03em"
    fontVariation: "'wdth' 125"
  section-title:
    fontFamily: "Archivo, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(2rem, 1.3rem + 2.4vw, 3.4rem)"
    fontWeight: 850
    lineHeight: 1
    letterSpacing: "-0.025em"
    fontVariation: "'wdth' 125"
  index-title:
    fontFamily: "Archivo, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(1.4rem, 1rem + 1.2vw, 2.2rem)"
    fontWeight: 800
    lineHeight: 1
    letterSpacing: "-0.02em"
    fontVariation: "'wdth' 125"
  lede:
    fontFamily: "Archivo, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.2rem"
    fontWeight: 400
    lineHeight: 1.5
    fontVariation: "'wdth' 100"
  body:
    fontFamily: "Archivo, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.6
    fontFeature: "'tnum' 1"
    fontVariation: "'wdth' 100"
  catalog-label:
    fontFamily: "Archivo, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.78rem"
    fontWeight: 650
    lineHeight: 1
    letterSpacing: "0.08em"
    fontVariation: "'wdth' 72"
  button:
    fontFamily: "Archivo, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 700
    lineHeight: 1
    letterSpacing: "0.01em"
    fontVariation: "'wdth' 100"
rounded:
  stamp: "3px"
  focus: "2px"
  placeholder: "4px"
  pill: "999px"
  disc: "50%"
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
  button-ink:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    typography: "{typography.button}"
    rounded: "{rounded.pill}"
    padding: "0 24px"
    height: "48px"
  button-ink-hover:
    backgroundColor: "{colors.house-ink}"
    textColor: "{colors.paper}"
  button-line:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    typography: "{typography.button}"
    rounded: "{rounded.pill}"
    padding: "0 24px"
    height: "48px"
  button-line-hover:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.house}"
  masthead:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    height: "68px"
  stamp-solid:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    typography: "{typography.catalog-label}"
    rounded: "{rounded.stamp}"
    padding: "0.5em 0.8em"
  stamp-outline:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    typography: "{typography.catalog-label}"
    rounded: "{rounded.stamp}"
    padding: "0.5em 0.8em"
  stamp-dashed:
    backgroundColor: "transparent"
    textColor: "{colors.ink-soft}"
    typography: "{typography.catalog-label}"
    rounded: "{rounded.stamp}"
    padding: "0.5em 0.8em"
  index-row:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    padding: "24px 12px"
  index-row-hover:
    backgroundColor: "{colors.paper}"
  sleeve-amorea:
    backgroundColor: "{colors.amorea-red}"
    textColor: "{colors.amorea-ivory}"
  sleeve-hardblog:
    backgroundColor: "{colors.hardblog-charcoal}"
    textColor: "{colors.hardblog-yellow}"
  sleeve-blank:
    backgroundColor: "{colors.sleeve-white}"
    textColor: "{colors.ink-soft}"
  disc-label-amorea:
    backgroundColor: "{colors.amorea-ivory}"
    textColor: "{colors.amorea-red}"
    rounded: "{rounded.disc}"
  disc-label-hardblog:
    backgroundColor: "{colors.hardblog-yellow}"
    textColor: "{colors.hardblog-charcoal}"
    rounded: "{rounded.disc}"
  disc-label-blank:
    backgroundColor: "{colors.house}"
    textColor: "{colors.house-ink}"
    rounded: "{rounded.disc}"
---

# Design System: Incuzentric

## Overview

**Creative North Star: "The Independent Label"**

Incuzentric presents itself the way a small independent record label presents its back catalog. The studio's own products are releases with catalog numbers (INC-001 Amorea, INC-002 HardBlog), each pressed into a square sleeve in that product's own colours, with a disc that slides out and a set of liner notes: tracklist for features, credits for the stack, a stamp for status. The next number (INC-003) is a plain white die-cut sleeve, an open slot offered to a client. Services are a credits list ("Production"), the founder note is "Liner notes", and the footer is a colophon.

The world has two grounds. The house-sleeve teal drenches the opening and the closing contact, so the page is bracketed by the label's own colour; between them the catalog runs on cool grey insert stock with near-black ink, hairline rules and tabular figures, like the printed insert tucked into a sleeve. Product colour lives only on the product's own sleeve and disc label, never on the surrounding interface. It deliberately refuses the dark agency page with a gradient hero and a grid of service cards.

One typeface, Archivo, carries every voice by moving along its width axis: expanded black for titles, normal width for reading, condensed caps for spines, catalog numbers and stamps. Motion is physical and sparse: the opening sleeves are dealt onto the table, and discs slide half out of their sleeves when a release enters view and turn slowly on hover.

**Key Characteristics:**
- Drenched house teal at the opening and the close; grey insert stock for the catalog in between.
- Square flat-colour sleeves with vinyl discs as the only illustration; each in its product's own palette.
- One family, three widths (125%, 100%, 72%), no second typeface.
- Hairline rules, tabular catalog numbers and status stamps instead of cards and badges.
- Only physical objects (sleeves, discs, screenshots, the founder photo) cast shadows; the interface is flat.

## Colors

A cool, mineral label palette: one teal house colour, near-black ink on two pale grey papers, and product colours confined to their sleeves.

### Primary
- **House-Sleeve Teal** (#43918a): the label's own colour, from the logo. Drenches the opening (`.house`) and the contact close (`.contact`); fills the blank sleeve's die-cut hole and the INC-003 disc label; headline colour for the section title on the dark Production band; the text colour of `::selection` and of the line button's hover.
- **House Deep** (#2d6d65) and **House Ink** (#0f2a27): darker steps of the house colour. House Ink is the ink button's hover ground and the text on the teal disc label.

### Neutral
- **Ink** (#121615): body text, primary buttons, stamp fills, the 2px catalog rules, the dark Production band and colophon, focus rings.
- **Soft Ink** (#3b4341): secondary text, catalog numbers, captions, credit labels, the dashed "Open" stamp.
- **Insert Stock** (#e8ebe7): the page ground for the catalog, releases and founder note.
- **Paper** (#f6f7f4): the masthead, the open INC-003 spread, row hover, and light text on ink or teal.
- **Rule** (ink at 16%): every hairline between rows, tracks and sections.
- **Sleeve White** (#fafaf7): the plain white die-cut sleeve of the open slot only.

### Release palettes (sleeve-bound)
- **Amorea Red** (#b83c3c) on **Amorea Ivory** (#fbf4ec): INC-001's sleeve, disc label and its release title.
- **HardBlog Charcoal** (#23262d), **HardBlog Yellow** (#ffd369) and **HardBlog Flame** (#f2843a, the dot after "Blog" only): INC-002's sleeve and disc label.

### Named Rules
**The Sleeve-Bound Colour Rule.** A product's colours appear only on that product's sleeve, disc label and release title; buttons, stamps, rules and grounds stay house teal, ink and paper.

**The Two Grounds Rule.** Teal is a drenched ground that opens and closes the page; it is never used as a small accent chip on the grey stock. The catalog between them is ink on grey.

## Typography

**Display, Body and Label Font:** Archivo (variable, weight 100 to 900, width 62% to 125%, self-hosted woff2), falling back to `ui-sans-serif, system-ui, sans-serif`.

One family ranked by width rather than by mixing faces: expanded black reads as a sleeve title, normal width as liner text, condensed caps as the printing on a spine. Tabular numerals are on for the whole body so catalog numbers align.

### Hierarchy
- **Hook** (850, expanded 125%, clamp 2.1 to 4.4rem, line-height 0.98, -0.03em, balanced wrap): the opening sentence and, at clamp 2.8 to 6rem, the contact close. A second clause may drop to Paper on the teal ground.
- **Release Title** (850, expanded, clamp 2.6 to 4.6rem, line-height 0.95, -0.03em): the H2 of each release spread.
- **Section Title** (850, expanded, clamp 2 to 3.4rem, line-height 1, -0.025em): Catalog, Production, Liner notes.
- **Index Title** (800, expanded, clamp 1.4 to 2.2rem, line-height 1): product names in the catalog index.
- **Lede** (400, normal width, 1.15 to 1.2rem, line-height 1.5 to 1.55, 46 to 52ch): the opening paragraph and each release's first paragraph.
- **Body** (400, normal width, 1.0625rem, line-height 1.6): all reading text; founder quote steps up to clamp 1.25 to 1.7rem at weight 500, 38ch.
- **Catalog Label** (650, condensed 72%, uppercase, 0.08em tracking, 0.75 to 1rem): spines, catalog numbers, stamps, track-side headings, credit and role terms, figure captions.
- **Button** (700, normal width, 1rem, 0.01em).

### Named Rules
**The Width-Axis Rule.** Hierarchy comes from Archivo's width axis plus weight; never introduce a second family, and never set reading text expanded or condensed.

**The Catalog-Number Rule.** Condensed caps are reserved for things a label would actually print: catalog numbers, spines, stamps, side names, credit terms and captions. They are not a generic small label above headings.

## Layout

A single centred column (`min(100% - 48px, 1240px)`) holding asymmetric two-column grids: the opening is 7fr / 5fr (copy, then the fanned sleeve stack), section heads are 5fr / 7fr (title, then note), release spreads are 5fr / 6fr with the record art sticky beside the liner notes, the founder note is 4fr / 7fr, and Production lists roles in three columns. The spacing scale is a 4px-based ramp (4, 8, 12, 16, 24, 32, 48, 64, 96, 128px); sections breathe at 96 to 128px vertically, 64 to 96px on small screens.

Breakpoints: at 960px every grid collapses to one column, the sleeve stack moves above the copy, the record art stops being sticky and roles go to two columns. At 720px the masthead keeps only the logo and the "Start a project" pill, catalog rows restack (number, title and stamp on one line, description below), tracks and roles go to one column, and credit terms sit above their values.

The masthead is sticky at 68px on Paper with a hairline under it; anchor scrolling is offset 80px.

## Elevation & Depth

The interface is flat: rows, stamps, buttons and the masthead have no shadows and separate by hairline rules and ground changes. Depth belongs only to physical objects on the table.

**Shadow Vocabulary:**
- **Sleeve** (`0 1px 0 rgb(255 255 255 / 0.25) inset, 0 18px 40px -16px rgb(10 20 18 / 0.55), 0 2px 6px rgb(10 20 18 / 0.18)`): every sleeve; a lit top edge plus a soft cast shadow.
- **Disc** (`0 10px 30px -12px rgb(0 0 0 / 0.6)`): vinyl discs behind their sleeves.
- **Print** (`0 20px 40px -24px rgb(10 20 18 / 0.45)`): live-site screenshots; the founder photo uses `0 18px 40px -20px rgb(10 20 18 / 0.5)`.
- **Die-cut** (`inset 0 2px 6px rgb(0 0 0 / 0.25)`): the hole in the blank sleeve.

### Named Rules
**The Only Objects Cast Shadows Rule.** A shadow means "this is a thing you could pick up": sleeves, discs, prints, photos. Interface elements never get one.

## Shapes

Sleeves are exact squares with sharp corners and a hairline spine down their left 13%. Discs and disc labels are perfect circles with grooves drawn by a repeating radial gradient and a conic sheen. Buttons are full pills (999px) with a 2px ink border. Stamps are nearly square (3px) with a 2px border. The contact placeholder is a 4px dashed box. Rules come in two weights: 2px ink to open a list (catalog index, tracklist) and 1px Rule between items. In the opening stack the sleeves are rotated (-8deg, -5deg, 7deg) as if dealt onto a table; elsewhere nothing is tilted.

## Components

### Buttons
Pill-shaped, confident, ink-bordered.
- **Ink** (primary): Ink ground, Paper text, 48px min height, 0 24px padding, 2px Ink border, pill radius. Hover goes to House Ink. Used for "Start a project" and "Visit amorea.net / hardblog.net".
- **Line** (secondary): transparent with Ink text and 2px Ink border; hover fills Ink with teal text.
- **Go** variant: a 16px stroked arrow icon (inline SVG, 1.8 stroke) that nudges up-right 2px on hover; for links leaving the site.
- All buttons press down 1px on `:active`; transitions are 0.25s on the house ease.

### Status Stamps (signature)
State is carried by the stamp's form, never by hue: **Live** is solid Ink with Paper text; **Pre-launch** is an Ink outline; **Open** is a dashed Soft Ink outline. Condensed caps, 0.78rem, 3px radius, 2px border.

### Sleeve and Disc (signature)
A square sleeve in the product's palette with a condensed-caps spine carrying the catalog number, a cover wordmark set in Archivo (Amorea: weight 800 lower-case with two interlocking ring outlines; HardBlog: expanded 900 caps stacked, "Hard" in Paper, with a Flame dot), and an optional cover line. Behind it sits a black disc whose centre label repeats the product name and catalog number in the product's colours. The open slot is a Sleeve White sleeve with a teal-lined die-cut hole and a teal disc label reading "Your project". Sleeves are decorative (`aria-hidden` in the stack); the real names are in the text.

### Catalog Index
An ordered list opened by a 2px Ink rule: each row is a full-width link with catalog number, expanded title, description and stamp (8rem / 2fr / 4fr / auto). Hover lifts the row to Paper. The open row's title is in Soft Ink.

### Liner Notes
Catalog number, release title, lede, status line with stamp, then a two-column tracklist (Side A / Side B, track numbers A1, B2 in condensed bold Soft Ink, each line separated by Rule), a credits definition list (11rem term column), the live-site screenshot with a caption naming the domain and month, and the visit button.

### Masthead
Sticky Paper bar, 68px, logo at 34px height, three text links (underline on hover) and a pill "Start a project" link that fills Ink on hover.

### Production Roles
On the Ink band: a definition list in three columns, teal condensed-caps terms over pale reading text, separated by translucent Paper hairlines.

### Focus
Every focusable element shows a 3px Ink outline offset 3px; on the Ink Production band and the teal contact it switches to Paper.

## Do's and Don'ts

### Do:
- **Do** give every new product a catalog number in sequence (INC-004 next) and its own sleeve in its own colours, plus a stamp for its status.
- **Do** keep house teal (#43918a) as a drenched ground for opening and closing moments, and keep the catalog on Insert Stock (#e8ebe7) with Ink (#121615).
- **Do** build hierarchy with Archivo's width axis: 125% for titles, 100% for reading, 72% caps for printed catalog details.
- **Do** separate list items with 1px Rule hairlines and open lists with a 2px Ink rule.
- **Do** link every release to its live product and caption every screenshot with the domain and month it was captured.
- **Do** keep the disc motion physical: slide out on entering view (1.4s, `cubic-bezier(0.16, 1, 0.3, 1)`), turn on hover, and rest half out under reduced motion.

### Don't:
- **Don't** wrap services or products in a grid of cards; services are a credits list.
- **Don't** use a gradient hero, a dark agency palette or glow effects.
- **Don't** signal status with colour (green for live, amber for pre-launch); use the solid, outline and dashed stamp forms.
- **Don't** let product colours leak into buttons, rules, stamps or section grounds.
- **Don't** add a second typeface or set body text in the condensed or expanded widths.
- **Don't** put shadows on interface elements; shadows are for sleeves, discs, prints and photos.
- **Don't** use the condensed-caps catalog voice as a generic kicker above headings.
- **Don't** invent stats, clients, testimonials or dates to fill a catalog slot; an empty number is shown as an open, blank sleeve.
