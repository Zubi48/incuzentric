---
name: Incuzentric
description: The incubator bench. Products are cultures on labelled petri plates.
colors:
  bench: "#edf1f0"
  paper: "#ffffff"
  crystal-violet: "#3a1d6b"
  crystal-violet-deep: "#24113f"
  violet-soft: "#d9cfee"
  agar: "#e9b04a"
  agar-deep: "#b97c12"
  agar-light: "#f6d48c"
  safranin: "#c8335d"
  incubator-teal: "#4e9f96"
  incubator-teal-ink: "#2b6a62"
  ink: "#1d1530"
  ink-2: "#4a4060"
typography:
  display:
    fontFamily: "Anybody, Hanken Grotesk, system-ui, sans-serif"
    fontSize: "clamp(2.5rem, 1.3rem + 3.9vw, 4.8rem)"
    fontWeight: 800
    lineHeight: 0.98
    letterSpacing: "-0.03em"
    fontVariation: "'wdth' 112"
  headline:
    fontFamily: "Anybody, Hanken Grotesk, system-ui, sans-serif"
    fontSize: "clamp(2.1rem, 1.3rem + 3vw, 3.9rem)"
    fontWeight: 800
    lineHeight: 1
    letterSpacing: "-0.025em"
    fontVariation: "'wdth' 115"
  field-label:
    fontFamily: "Anybody, Hanken Grotesk, system-ui, sans-serif"
    fontSize: "0.74rem"
    fontWeight: 700
    lineHeight: 1.6
    letterSpacing: "0.08em"
    fontVariation: "'wdth' 125"
  body:
    fontFamily: "Hanken Grotesk, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.6
  lid-label:
    fontFamily: "Caveat, cursive"
    fontSize: "1.45rem"
    fontWeight: 700
    lineHeight: 1
rounded:
  sm: "6px"
  md: "10px"
  plate: "50%"
spacing:
  grid: "20px"
  section: "120px"
components:
  button-primary:
    backgroundColor: "{colors.crystal-violet}"
    textColor: "{colors.paper}"
    rounded: "{rounded.sm}"
    padding: "0 26px"
    height: "52px"
  button-primary-hover:
    backgroundColor: "{colors.crystal-violet-deep}"
  button-agar:
    backgroundColor: "{colors.agar}"
    textColor: "{colors.crystal-violet-deep}"
    rounded: "{rounded.sm}"
    height: "52px"
  label-sheet:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.sm}"
    padding: "30px"
---

# Design System: Incuzentric

## Overview

**North star: The Incubator Bench.** Incuzentric is a technology hub incubator, so the site is a microbiology bench: a cool white lab surface ruled with a 5 mm graticule, petri plates of amber agar, crystal-violet stain for ink, and paper specimen labels with ruled fields. Each product is a culture that visibly grew; an empty plate invites the next one. The world refuses the dark agency page with a gradient hero and a grid of service cards.

Key characteristics:
- Every element sits on one 20 px graticule; major lines every 100 px.
- Whole regions commit to one colour: bench white, drenched crystal violet, drenched agar amber.
- Plates are circles of agar with a glass rim and a hand-lettered lid label; colonies grow on them in canvas.
- Facts live on label sheets as ruled field/value rows.

## Colors

### Primary
- **Crystal violet** (`crystal-violet`) is the ink: headlines, primary buttons, and the drenched products bench. `crystal-violet-deep` is hover and the footer.

### Secondary
- **Agar** (`agar`, `agar-light`, `agar-deep`) fills plates, step markers, and the drenched closing section.

### Tertiary
- **Safranin** (`safranin`) marks "live" status only.
- **Incubator teal** (`incubator-teal`) is the brand colour from the logo: colonies, focus rings. White text sits on `incubator-teal-ink`, never on the lighter teal.

### Neutral
- `bench` ground with violet-tinted grid lines, `paper` for label sheets, `ink` / `ink-2` for text. On violet, secondary text is `violet-soft`, never gray.

### Named Rules
**The Stain Rule.** Violet is a stain, not a gradient: it is flat ink on text and a flat drenched field with a white graticule, never a purple-to-anything gradient.

**The Live Rule.** Safranin appears only beside something that is running in production right now.

## Typography

Anybody (variable width) is the label voice: wide, heavy, set tight for headlines and widest for small uppercase field labels. Hanken Grotesk carries all reading text. Caveat appears only on plate-lid labels and the one plate hint, as a marker would.

### Hierarchy
- **display**: hero and closing headline only.
- **headline**: section titles; label-sheet product names at 1.9 to 2.6 rem, width 120.
- **field-label**: uppercase field names on label sheets and roles, in `incubator-teal-ink`.
- **body**: paragraphs, max ~34 to 36 em.
- **lid-label**: plate lids.

## Layout

A 1200 px wrap with 20 px gutters on the graticule. Sections breathe at about 120 px vertical padding. The hero splits 1.2 : 1 between copy and the hub plate. Products alternate screenshot and label sheet, with the phone capture overlapping the desktop capture's corner. Below 980 px everything stacks; below 720 px nav links collapse to the Contact button and field rows stack.

## Elevation & Depth

Depth is physical lab equipment: plates carry an inset white rim (glass), an inner shadow (agar depth), and a soft drop shadow on the bench. Screenshots and label sheets lift with long, soft offset shadows. There are no hard offset shadows and no glow.

## Shapes

Label sheets and buttons have 6 px radii. Screenshots have 10 px radii and phones 18 px. Plates, colonies and step markers are perfect circles.

## Components

- **Hub plate**: a 560 px agar plate with a canvas where colonies grow along the logo's hexagon mark. Pointer movement inoculates new colonies (capped at 160). Reduced motion renders the grown state.
- **Label sheet**: a paper card with a mini culture plate, the product name, a live status line, a description, ruled field rows, and a visit button.
- **Empty plate**: a dashed-outline invitation with an empty agar plate labelled "yours?".
- **Protocol steps**: numbered agar dots under a violet rule. The numbers carry real sequence.
- **Buttons**: violet primary, agar on violet grounds, and an underlined arrow link as the secondary action.

## Do's and Don'ts

- Do give every new product a plate, a label sheet with real fields, and a link to the live product.
- Do keep the graticule visible on bench and violet grounds.
- Do label demonstration material and keep claims to what is real.
- Don't add eyebrow kickers, gradient text, or icon-card grids.
- Don't put white text on the light teal or gray text on violet.
- Don't use Caveat for anything but lid labels.
