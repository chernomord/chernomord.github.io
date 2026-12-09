---
name: Knotra
description: A recognizable editorial frame for Slava Komarov’s observations.
colors:
  eggplant: "#34204d"
  lavender: "#e9dff5"
  lime: "#d6ef68"
  paper: "#fff"
  surface: "#f4eff8"
  muted: "#675775"
  line: "#d7cddd"
  focus: "#684894"
  sidebar-line: "#76628b"
  dark-paper: "#21192c"
  dark-surface: "#30233d"
  dark-text: "#eee7f5"
  dark-muted: "#c2b3cf"
  dark-line: "#554363"
  dark-underline: "#718a2d"
typography:
  display:
    fontFamily: '"Rubik", sans-serif'
    fontSize: "clamp(60px, 6.6vw, 96px)"
    fontWeight: 700
    lineHeight: 1
    letterSpacing: "-.04em"
  headline:
    fontFamily: '"Rubik", sans-serif'
    fontSize: "clamp(36px, 4.5vw, 62px)"
    fontWeight: 600
    lineHeight: 1.1
    letterSpacing: "-.035em"
  title:
    fontFamily: '"Rubik", sans-serif'
    fontSize: "clamp(28px, 3vw, 42px)"
    fontWeight: 600
    lineHeight: 1.15
    letterSpacing: "-.03em"
  body:
    fontFamily: '"PT Serif", Georgia, serif'
    fontSize: "21px"
    fontWeight: 400
    lineHeight: 1.7
  summary:
    fontFamily: '"PT Serif", Georgia, serif'
    fontSize: "21px"
    lineHeight: 1.5
  label:
    fontFamily: '"Rubik", sans-serif'
    fontSize: "14px"
    lineHeight: 1.6
rounded:
  round: "50%"
spacing:
  small: "12px"
  medium: "16px"
  gap: "20px"
  section: "24px"
  large: "32px"
components:
  theme-toggle:
    textColor: "{colors.eggplant}"
    rounded: "{rounded.round}"
    padding: "0"
    width: "40px"
    height: "40px"
  theme-toggle-hover:
    backgroundColor: "{colors.surface}"
  navigation:
    textColor: "{colors.eggplant}"
    padding: "10px 0"
  publication-row:
    textColor: "{colors.eggplant}"
    padding: "28px 0 32px"
  quotation:
    backgroundColor: "{colors.surface}"
    padding: "20px 24px"
  contents:
    padding: "16px 20px"
---

# Design System: Knotra

## Overview

**Creative North Star: "An author’s recognizable frame"**

Knotra frames Slava Komarov’s observations with a strong typographic identity and a quiet reading surface. Eggplant and lavender establish the frame; lime marks the wordmark and the leading publication. The visual voice is direct, personal and editorial.

Rubik supplies structure while PT Serif carries the author’s prose. Flat surfaces, restrained rules and aligned text keep attention on the writing. Knotra’s organizational meaning remains open; the design preserves explicit authorship without implying a studio, team or service offering.

**Key Characteristics:**
- A saturated identity frame around a quiet reading surface.
- Rubik structure and PT Serif prose.
- Flat publication rows and visible keyboard focus.

## Colors

### Primary

- **Eggplant** supplies the identity field, light-theme text and links.
- **Lime** marks the wordmark, text selection and the leading homepage title underline. It also supplies focus contrast on the identity field.

### Secondary

- **Lavender** supplies identity text and dark-theme link color.

### Neutral

- **Paper**, **Surface**, **Muted** and **Line** distinguish the reading background, quotations/code, supporting text and dividers.
- **Sidebar Line** separates the identity footer without using the reading-surface divider.
- **Dark Paper**, **Dark Surface**, **Dark Text**, **Dark Muted** and **Dark Line** replace their light-theme counterparts. **Dark Underline** preserves a subdued title marker behind light text.
- **Focus** supplies the light-theme keyboard outline; dark mode uses Lime.

**The Theme Pairing Rule.** Switch text, background, surface and divider roles together using the existing theme variables; preserve the eggplant identity field.

## Typography

**Display Font:** Rubik, sans-serif fallback.
**Body Font:** PT Serif, Georgia, serif fallback.
**Code Font:** ui-monospace, SFMono-Regular, Menlo, monospace.

Rubik’s compact, substantial headings contrast with a more conversational serif reading voice. Headings use balanced wrapping; prose can break long words to remain within the reading surface.

### Hierarchy

- **Display:** the Knotra wordmark uses the display token; it scales down at the documented breakpoints.
- **Headline:** article and page titles use the headline token.
- **Title:** publication rows use the title token. The first homepage title is larger and heavier (clamp(36px, 4.2vw, 60px), weight 700, line height 1.07).
- **Body:** prose uses the body token. Summaries use the summary token, capped at 65ch. Article introductions are larger (23px) with muted color.
- **Label:** dates and reading time use the label token. Navigation is 15px with line height 1.4; author attribution is 15px with line height 1.5 and weight 500.
- **Internal headings:** Rubik at 32px, 26px and 22px; line height 1.25, with generous space before each section.

## Layout

The shared container is at most 1180px wide with 2rem side clearance. Article and archive reading columns are capped at 760px. Article titles, introductions, attribution and prose share that alignment.

The implemented desktop home is a top-aligned split composition: a sticky identity field at 34% (minimum 320px) beside the chronological feed, within a 1680px shell. The identity field fills at least the viewport height. Feed gutters scale from 28px to 64px. These are homepage patterns, not a universal page shell; inner pages use a compact masthead.

At 1100px the identity share becomes 31% and surrounding spacing tightens. At 800px the split stacks, the identity becomes a compact header, and author details move into native disclosure. Shared side gutters become 20px; homepage gutters are 24px. Article body text becomes 19px at line height 1.65; publication summaries become 18px. At 440px typography and navigation gaps tighten again; homepage language links remain unbroken with no maximum character width and header tools retain a 10px gap. The article header is 38px below 800px and 34px below 440px.

Spacing uses repeated 12px, 16px, 20px, 24px and 32px steps alongside context-specific editorial margins. Do not impose a new global scale over the existing responsive values.

## Elevation & Depth

Surfaces are flat with no box shadows. Tonal fields, thin dividers and typography separate regions. Quotations and code sit on the surface tone; tables and the contents disclosure use explicit borders.

## Shapes

Editorial blocks and images have square corners. The theme control is circular; it is the recurring rounded exception. Publication rows are open text regions with bottom rules rather than enclosed tiles. Images retain their proportions and are capped by available width.

## Components

### Identity and masthead

The homepage wordmark is lime on eggplant, with lavender supporting text. The inner-page masthead uses a compact Rubik wordmark in the current text color. Author attribution retains a distinct role from the site name. Mobile author details use a native disclosure and remain keyboard operable.

### Navigation

Plain text links use regular Rubik. Current navigation has a thicker underline; hover adds an underline. Header tools collect the language link and circular theme control. Inner-page navigation wraps onto its own row below 800px.

### Theme control

A transparent circular button has a thin divider-color border and a two-tone circle icon. Hover uses the current surface tone. Desktop size is 40px, falling to 36px below 800px and 32px below 440px. It appears only when JavaScript can operate it.

### Publication rows

A small date/reading-time line precedes a substantial linked title, followed by optional serif summary and image. A bottom divider separates rows. The first row starts without top padding; the leading homepage title has the signature lime underline. Other titles gain an underline on hover. All title links preserve the common keyboard outline.

### Reading blocks

Quotations use a surface-color rectangular field with 20px by 24px padding. Code uses the same surface tone and horizontally scrolls when needed. The copy button is a small bordered rectangle. Tables scroll horizontally within their available width and use tabular numerals. Captions return to small Rubik in the muted color.

### Contents and tags

The contents block is a bordered native disclosure with 16px by 20px padding. Tags remain ordinary text links in a wrapping list, above which a divider establishes separation from the article. There is no input-field component in the current implementation.

### Interaction

Links, buttons and summaries receive a 3px focus outline offset by 5px. Sidebar focus uses lime. Links and buttons transition color and background over .15s with ease-out only when reduced motion is not requested. Do not add motion to disclosure height or publication positioning.

## Do's and Don'ts

### Do:
- **Do** use the existing theme variables for both light and dark surfaces.
- **Do** align article titles, summaries, metadata and prose to the same reading column.
- **Do** preserve explicit author attribution alongside the Knotra identity.
- **Do** keep navigation and publication structure derived from the published corpus.
- **Do** preserve image proportions and the existing restrained color transitions.

### Don't:
- **Don’t** add shadows, rounded publication cards or decorative gradients to these flat editorial surfaces.
- **Don’t** turn text tags into filled pills without a further design decision.
- **Don’t** describe Knotra as a studio, team or service business before the author resolves its meaning.
- **Don’t** use the homepage sidebar as a requirement for every page type.
