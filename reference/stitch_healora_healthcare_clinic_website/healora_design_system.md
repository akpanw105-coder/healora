---
name: "Healora Healthcare Design System"
description: "Timeless, editorial light-mode design system for Healora, pairing Crimson Pro and Commissioner with deep navy (#17243B) and restrained cyan (#12BBD6) and purple (#8739D4) accents."
---

## Overview

Healora is a refined digital healthcare clinic built on **Modern Editorial Restraint**. Rather than relying on decorative cards, pastel blobs, or SaaS-style chrome, the interface lets confident serif typography, generous negative space, crisp hairline dividers, and authentic clinical photography establish trust and calm. Brand cyan (`#12BBD6`) and purple (`#8739D4`) are reserved with surgical restraint for primary actions, active focus indicators, and key state cues.

## Colors

Deep navy (`#17243B`) and muted slate (`#525F78`) anchor a crisp white (`#FFFFFF`) and cool alabaster (`#F7FAFC`) surface hierarchy. Brand cyan (`#12BBD6`) and brand purple (`#8739D4`) are used selectively without heavy gradients or decorative fills.

```yaml
colors:
  brand-cyan: "#12BBD6"
  on-brand-cyan: "#17243B"
  brand-cyan-dark: "#006878"
  brand-purple: "#8739D4"
  on-brand-purple: "#FFFFFF"
  deep-navy: "#17243B"
  on-deep-navy: "#FFFFFF"
  soft-bg: "#F7FAFC"
  surface-white: "#FFFFFF"
  muted-text: "#525F78"
  light-cyan: "#EAF9FC"
  on-light-cyan: "#17243B"
  light-lavender: "#F4EDFC"
  on-light-lavender: "#17243B"
  border-subtle: "#E8EDF3"
  success: "#0D7A5F"
  on-success: "#FFFFFF"
  success-container: "#E6F7F2"
  on-success-container: "#064E3B"
  error: "#BA1A1A"
  on-error: "#FFFFFF"
  error-container: "#FFEDEA"
  on-error-container: "#690005"
  warning-container: "#FFF8EB"
  on-warning-container: "#7A4F01"
  light:
    primary: "#12BBD6"
    on-primary: "#17243B"
    secondary: "#8739D4"
    on-secondary: "#FFFFFF"
    surface: "#F7FAFC"
    on-surface: "#17243B"
    surface-container: "#FFFFFF"
    on-surface-container: "#17243B"
    surface-variant: "#EAF9FC"
    on-surface-variant: "#17243B"
    outline: "#E8EDF3"
    outline-variant: "#525F78"
```

## Typography

Healora uses strictly **two font families**: **Crimson Pro** (a refined Old Style serif) for display and section headlines, and **Commissioner** (a humanist sans-serif) for UI titles, body copy, labels, and tabular numerals.

```yaml
typography:
  display-lg:
    fontFamily: "Crimson Pro"
    fontSize: 54px
    fontWeight: 600
    lineHeight: 60px
    letterSpacing: -0.75px
  display-lg-mobile:
    fontFamily: "Crimson Pro"
    fontSize: 32px
    fontWeight: 600
    lineHeight: 38px
    letterSpacing: -0.5px
  headline-lg:
    fontFamily: "Crimson Pro"
    fontSize: 40px
    fontWeight: 600
    lineHeight: 46px
    letterSpacing: -0.5px
  headline-lg-mobile:
    fontFamily: "Crimson Pro"
    fontSize: 28px
    fontWeight: 600
    lineHeight: 34px
    letterSpacing: -0.25px
  headline-md:
    fontFamily: "Crimson Pro"
    fontSize: 28px
    fontWeight: 600
    lineHeight: 34px
    letterSpacing: -0.25px
  title-lg:
    fontFamily: "Commissioner"
    fontSize: 20px
    fontWeight: 600
    lineHeight: 28px
    letterSpacing: -0.1px
  title-md:
    fontFamily: "Commissioner"
    fontSize: 17px
    fontWeight: 600
    lineHeight: 24px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Commissioner"
    fontSize: 17px
    fontWeight: 400
    lineHeight: 28px
    letterSpacing: 0px
  body-md:
    fontFamily: "Commissioner"
    fontSize: 15px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0px
  body-sm:
    fontFamily: "Commissioner"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0px
  label-lg:
    fontFamily: "Commissioner"
    fontSize: 15px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0px
  label-md:
    fontFamily: "Commissioner"
    fontSize: 13px
    fontWeight: 600
    lineHeight: 18px
    letterSpacing: 0.2px
  label-sm:
    fontFamily: "Commissioner"
    fontSize: 12px
    fontWeight: 600
    lineHeight: 16px
    letterSpacing: 0.8px
  mono-md:
    fontFamily: "Commissioner"
    fontSize: 14px
    fontWeight: 500
    lineHeight: 20px
    letterSpacing: 0px
```

## Layout & Spacing

Desktop uses an asymmetric 12-column editorial grid (`max-w-[1200px]`) with generous vertical rhythm (`96px` section padding on desktop, `56px` on mobile) and hairline `1px` dividers (`#E8EDF3`) instead of repetitive card wrappers.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section-sm: 48px
  section-lg: 80px
  page-margin: 20px
```

## Elevation & Depth

Structure is communicated primarily through **hairline `1px` borders** (`#E8EDF3`), tonal surface shifts (`#FFFFFF` vs `#F7FAFC`), and generous whitespace. Shadows are reserved strictly for the floating patient assistant window and subtle interactive focus states. No glassmorphism or backdrop blur.

## Shapes

Corner radii are crisp, architectural, and restrained: `6px` for inputs and interactive rows, `8px` for cards and photography frames, `12px` for primary containers, and `9999px` for pill buttons where appropriate.

```yaml
rounded:
  sm: 4px
  DEFAULT: 6px
  md: 8px
  lg: 12px
  xl: 12px
  2xl: 16px
  full: 9999px
```

## Motion & Micro-interaction

Transitions are quiet and immediate (`150ms` `ease-out` for hover/focus, `250ms` `cubic-bezier(0.2, 0, 0, 1)` for accordion and chat drawer state changes). No continuous animations or decorative motion.

```yaml
motion:
  state-change:
    duration: 150ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 250ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  surface-exit:
    duration: 150ms
    delay: 0ms
    timingFunction: cubic-bezier(0.3, 0, 1, 1)
```

## Voice & Content Strategy

- **Tone of voice:** Calm, assured, editorial, and human. No clinical clichés or marketing hype.
- **Appointment clarity:** Clearly distinguish an *appointment request* from a *confirmed appointment*.
- **Chatbot boundaries:** Informational and booking assistance only; always include the emergency disclaimer.

## Components

Component implementations live as individual HTML sticker sheet files in `components/`.

- **Accordion** → `@components/accordion.html` — `accordion-single`, `accordion-group`
- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Input Field** → `@components/input-field.html` — `input-field-text`, `input-field-icon`
- **Typography** → `@components/typography.html` — `typography-display`, `typography-body`, `typography-label`
