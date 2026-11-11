---
name: precision-design
description: >-
  Use this skill whenever creating, styling, reviewing, or refining UI/UX components,
  page layouts, graphics, posters, or digital designs. Enforces mathematical spacing scales,
  typographic hierarchy, WCAG contrast compliance, optical alignment, and pixel-perfect accuracy.
---

# Precision Design & Layout Engineering

This skill guides the creation of high-fidelity, mathematically precise, visually harmonious, and accessible designs across both code (React, HTML/CSS, Tailwind) and visual layouts (Canva, SVG, graphics).

---

## 1. Core Principles of Accurate Designing

1. **Mathematical Consistency**: Every dimension, margin, padding, and gap must belong to a defined spatial scale. No arbitrary "magic numbers".
2. **Optical Balance Over Pure Geometry**: Mathematical centering often looks visually off-center due to asymmetrical visual weight. Always adjust optically (e.g., triangle play buttons, cap-height baseline alignment).
3. **Strict Hierarchy**: Every screen or canvas must have an unambiguous visual path:
   - **Level 1 (Focal Anchor)**: The primary hook (H1, hero visual, primary CTA).
   - **Level 2 (Context & Navigation)**: Section headers, supporting cards, secondary actions.
   - **Level 3 (Body & Metadata)**: Descriptive copy, timestamps, badges, captions.
4. **Accessibility First**: Design must be legible under varying ambient light and for all visual abilities (WCAG AA minimum, AAA preferred).

---

## 2. Spatial Grid & Layout Architecture

### The 4pt / 8pt Spatial Scale
All spacing (padding, margin, gap, component heights) must snap to the 4pt/8pt scale:

| Token | Size | Typical Use Case |
|---|---|---|
| `2xs` | 2px / 0.125rem | Micro borders, tight badge padding |
| `xs` | 4px / 0.25rem | Icon-to-text spacing, compact tag padding |
| `sm` | 8px / 0.5rem | Internal card padding, inline list gaps |
| `md` | 16px / 1rem | Standard container padding, form field gaps |
| `lg` | 24px / 1.5rem | Card-to-card spacing, section subdivision |
| `xl` | 32px / 2rem | Component group margins, sub-section breaks |
| `2xl` | 48px / 3rem | Major section separation |
| `3xl` | 64px / 4rem | Hero spacing, page section vertical margins |
| `4xl` | 96px / 6rem | High-impact breathing room on widescreen |

### Layout Rules
- **Container Maximum Widths**:
  - Content reading measure: `65ch`–`75ch` (characters) or `640px`–`720px` to maintain optimal line reading comfort.
  - Standard application layout: `1200px` to `1280px` (`max-w-7xl`).
  - Compact dashboard card: `320px` to `480px`.
- **The Law of Proximity (Gestalt)**:
  - Spacing *between related elements* (e.g., label and its input) must always be $\le \frac{1}{2}$ the spacing *between unrelated elements* (e.g., input and the next section header).
- **Symmetry & Alignment**:
  - Never place elements floating without an anchored horizontal or vertical grid line.
  - Multi-column cards must align titles, content, and CTA bottoms along shared baseline tracks.

---

## 3. Typographic Precision

### Mathematical Modular Scale (Major Third - 1.250)
Use a disciplined scale for typography. Avoid picking arbitrary font sizes:

- **Caption / Meta**: `12px` (0.75rem) · Line-height: `16px` (1.33)
- **Small / Secondary**: `14px` (0.875rem) · Line-height: `20px` (1.42)
- **Body / Base**: `16px` (1.000rem) · Line-height: `24px` (1.50)
- **Subheading (H4)**: `20px` (1.250rem) · Line-height: `28px` (1.40)
- **Heading (H3)**: `25px` (1.563rem) · Line-height: `32px` (1.28)
- **Title (H2)**: `31px` (1.953rem) · Line-height: `38px` (1.22)
- **Display (H1 / Hero)**: `39px` (2.441rem) to `48px` (3.000rem) · Line-height: `1.15`

### Letter Spacing (Tracking) & Leading
- **Headings & Display ($\ge 24px$)**: Apply negative tracking (`tracking-tight` or `-0.02em` to `-0.015em`). Large letters have excessive optical space between them.
- **Body Copy ($14px$–$18px$)**: Normal tracking (`tracking-normal` / `0`).
- **All-Caps / Sub-labels ($\le 12px$)**: Apply generous positive tracking (`tracking-wider` or `+0.05em` to `+0.1em`) to maintain legibility.
- **Line Length**: Never exceed 75 characters per line for body copy. Use `max-w-prose` or explicit container bounds.

---

## 4. Color Harmony & Perceptual Contrast

### The 60-30-10 Composition Formula
- **60% Dominant Base**: Neutral surfaces (clean whites, deep slates, or subtle dark backdrops).
- **30% Secondary Structure**: Card backgrounds, borders, subtle muted text, icons, navigation bars.
- **10% High-Intent Accent**: Primary action buttons, badges, status highlights, key callout indicators.

### Strict Contrast Thresholds (WCAG 2.1)
- **Normal Text (< 18.5px bold or < 24px regular)**:
  - Minimum contrast ratio: **4.5:1** (WCAG AA).
  - Target contrast ratio: **7.0:1** (WCAG AAA).
- **Large Text ($\ge 18.5px$ bold or $\ge 24px$ regular)**: Minimum **3.0:1**.
- **Interactive Controls & Graphic Boundaries**: Minimum **3.0:1** against adjacent backgrounds.
- **Never use pure `#000000` text on pure `#ffffff`**: Use a softened slate/zinc (e.g., `#0f172a` or `#18181b`) to prevent harsh optical halation and eye fatigue.

### Shadows & Elevation
- Avoid dark, muddy, opaque shadows (e.g., `rgba(0,0,0,0.5)`).
- Use layered, multi-stop ambient shadows tinted with the brand hue:
  ```css
  box-shadow: 
    0 1px 2px 0 rgba(15, 23, 42, 0.05),
    0 4px 12px -2px rgba(15, 23, 42, 0.08);
  ```

---

## 5. Micro-Interactions & Touch Targets

- **Minimum Tap Target**: Interactive elements (buttons, icons, toggles) must have a clickable area of at least **44x44px** (iOS/Android human interface standard), even if the visual icon inside is only 16px or 20px.
- **Focus Rings**: Always provide distinct keyboard focus rings (`focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-primary-500`).
- **State Feedback**: Every interactive component must provide visual confirmation for all 4 states: *default*, *hover*, *active/pressed*, and *disabled*.

---

## 6. Pre-Delivery Design Audit (The 6-Point Checklist)

Before presenting any UI, mockup, layout, or graphic, run through this verification checklist:

1. [ ] **Grid Check**: Are all paddings, margins, gaps, and heights multiples of 4px/8px?
2. [ ] **Typography Check**: Are headings clamped or scaled proportionally? Is line-height balanced without text clipping?
3. [ ] **Contrast Check**: Does all text exceed the 4.5:1 ratio against its exact background?
4. [ ] **Alignment Check**: Are left edges consistently aligned? Do icons vertically align with the optical center of adjacent text?
5. [ ] **Density & Whitespace**: Does the design feel intentional with adequate negative space, or is it cramped?
6. [ ] **Responsiveness & Scalability**: Does the design gracefully adapt from mobile (360px) to desktop (1440px+) without horizontal scrollbars or broken wraps?
