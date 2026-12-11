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
typography:
  display:
    fontFamily: '"Rubik", sans-serif'
    fontSize: "clamp(3.75rem, 6.6vw, 6rem)"
    fontWeight: 700
    lineHeight: 1
    letterSpacing: "-.04em"
  headline:
    fontFamily: '"Rubik", sans-serif'
    fontSize: "clamp(2.25rem, 4.5vw, 3.875rem)"
    fontWeight: 600
    lineHeight: 1.1
    letterSpacing: "-.035em"
  title:
    fontFamily: '"Rubik", sans-serif'
    fontSize: "clamp(1.75rem, 3vw, 2.625rem)"
    fontWeight: 600
    lineHeight: 1.15
    letterSpacing: "-.03em"
  body:
    fontFamily: '"PT Serif", Georgia, serif'
    fontSize: "1.1875rem"
    fontWeight: 400
    lineHeight: 1.65
  summary:
    fontFamily: '"PT Serif", Georgia, serif'
    fontSize: "1.1875rem"
    lineHeight: 1.5
  code:
    fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace'
    fontSize: ".9375rem"
    lineHeight: 1.6
  label:
    fontFamily: '"Rubik", sans-serif'
    fontSize: ".875rem"
    lineHeight: 1.6
spacing:
  small: "12px"
  medium: "16px"
  gap: "20px"
  section: "24px"
  large: "32px"
components:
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

- **Eggplant** supplies the identity field, reading text and links.
- **Lime** marks the wordmark, text selection and the leading homepage title underline. It also supplies focus contrast on the identity field.

### Secondary

- **Lavender** supplies identity text.

### Neutral

- **Paper**, **Surface**, **Muted** and **Line** distinguish the reading background, quotations/code, supporting text and dividers.
- **Sidebar Line** separates the identity footer without using the reading-surface divider.
- **Focus** supplies the keyboard outline on the reading surface; the identity field uses Lime.

**Light presentation.** The white reading surface and eggplant identity field form the current design. On 10 December 2026 the author chose one light presentation. Reintroducing a dark mode requires a new design decision.

## Typography

**Display Font:** Rubik, sans-serif fallback.
**Body Font:** PT Serif, Georgia, serif fallback.
**Code Font:** ui-monospace, SFMono-Regular, Menlo, monospace.

Rubik’s compact, substantial headings contrast with a more conversational serif reading voice. Headings use balanced wrapping; prose can break long words to remain within the reading surface.

### Hierarchy

- **Display:** the Knotra wordmark uses the display token; it scales down at the documented breakpoints.
- **Headline:** article and page titles use the headline token.
- **Title:** publication rows use the title token. The first homepage title is larger and heavier (clamp(36px, 4.2vw, 60px), weight 700, line height 1.07).
- **Body:** prose uses the body token. Summaries use the summary token, capped at 65ch. Article introductions are larger (1.3125rem / 21px at the default root) with muted color.
- **Label:** dates and reading time use the label token. Navigation is 15px with line height 1.4; author attribution is 15px with line height 1.5 and weight 500.
- **Internal headings:** Rubik at 32px, 26px and 22px; line height 1.25, with generous space before each section.

## Layout

The shared container is at most 1180px wide with 2rem side clearance. Articles are capped at `--reading-width: 44rem` (704px at the default root); archive columns use `--archive-width: 47.5rem` (760px). Article titles, introductions, attribution and prose share that alignment.

The implemented desktop home is a top-aligned split composition: a sticky identity field at 34% (minimum 320px) beside the chronological feed, within a 1680px shell. The identity field fills at least the viewport height. Feed gutters scale from 28px to 64px. These are homepage patterns, not a universal page shell; inner pages use a compact masthead.

At 1100px the identity share becomes 31% and surrounding spacing tightens. At 800px the split stacks, the identity becomes a compact header, and author details move into native disclosure. Shared side gutters become 20px; homepage gutters are 24px. Article body text stays at 1.1875rem / 1.65; publication summaries become 1.125rem (18px at the default root). At 440px typography and navigation gaps tighten again; homepage language links remain unbroken with no maximum character width. The article header is 38px below 800px and 34px below 440px.

Spacing uses repeated 12px, 16px, 20px, 24px and 32px steps alongside context-specific editorial margins. Do not impose a new global scale over the existing responsive values.

## Elevation & Depth

Surfaces are flat with no box shadows. Tonal fields, thin dividers and typography separate regions. Quotations and code sit on the surface tone; tables and the contents disclosure use explicit borders.

## Shapes

Editorial blocks and images have square corners. Publication rows are open text regions with bottom rules rather than enclosed tiles. Images retain their proportions and are capped by available width.

## Components

### Identity and masthead

The homepage wordmark is lime on eggplant, with lavender supporting text. The inner-page masthead uses a compact Rubik wordmark in the current text color. Author attribution retains a distinct role from the site name. Mobile author details use a native disclosure and remain keyboard operable.

### Navigation

Plain text links use regular Rubik. Current navigation has a thicker underline; hover adds an underline. The header includes the language link. Inner-page navigation wraps onto its own row below 800px.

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
- **Do** preserve the white reading surface and eggplant identity field.
- **Do** align article titles, summaries, metadata and prose to the same reading column.
- **Do** preserve explicit author attribution alongside the Knotra identity.
- **Do** keep navigation and publication structure derived from the published corpus.
- **Do** preserve image proportions and the existing restrained color transitions.

### Don't:
- **Don’t** add shadows, rounded publication cards or decorative gradients to these flat editorial surfaces.
- **Don’t** turn text tags into filled pills without a further design decision.
- **Don’t** describe Knotra as a studio, team or service business before the author resolves its meaning.
- **Don’t** use the homepage sidebar as a requirement for every page type.

### Research thread navigation

Published promoted threads appear in a compact surface-tone block before the home feed (up to three, with an index link when more exist). Each entry shows its computed published-note count. Linked publications identify their thread in previews and above the article title. After the article body, a separated navigation block links the thread and its other published notes, excluding the current note and preserving the collection order. These links use current-language relation metadata; unpublished or candidate threads do not gain navigation. The existing main-menu threshold remains unchanged.

### Type roles and reading density (11 December 2026)

All site font-size declarations use purpose-based custom properties in `assets/css/site.css`, except inline code's local `.88em` ratio. Fixed role sizes use rem; existing fluid display roles retain their vw interpolation with rem bounds. The browser root is left unset. Responsive role overrides live together in each breakpoint's `:root`.

- `--text-body`: 1.1875rem, with `--leading-body: 1.65` and `--paragraph-gap: 1.25em`.
- `--text-summary`: follows body on desktop, 1.125rem on mobile.
- `--text-intro`: body + .125rem on desktop, 1.25rem on mobile.
- Metadata, navigation, attribution, code, labels, headings and identity each have explicit roles. Their sizes do not scale from article body.
- `--reading-width`: 44rem. Keep title, summary, attribution and body aligned within the same column.
- Heading scale and font families retain the approved identity. The smallest homepage language link is now .75rem (12px at the default root), matching other mobile language links.

The 19px body and 704px column replace the previous desktop 21px / 1.7 and 760px column. These pixel equivalents describe a 16px browser root, not a fixed root declaration.
