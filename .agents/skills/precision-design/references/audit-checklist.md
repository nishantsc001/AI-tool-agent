# Precision Design Audit Checklist

Use this checklist to perform a comprehensive quality-control audit on any UI screen, component, or layout graphic.

---

## 1. Spatial & Grid Alignment
- [ ] **Base Grid Unit**: Every margin, padding, gap, and dimension snaps strictly to 4px/8px increments.
- [ ] **Container Bounds**: Max-width is constrained (e.g., `1200px` for main content, `65ch` for long-form reading).
- [ ] **Proximity Law**: Grouped elements (e.g., label + input) have less space between them than independent sections.
- [ ] **Vertical Rhythm**: Headers have more spacing above them than below them to visually bind to their section.
- [ ] **Optical Centering**: Asymmetrical shapes (triangles, play icons) and capital-height text are optically aligned rather than solely geometrically centered.

---

## 2. Typography & Hierarchy
- [ ] **Type Scale**: Font sizes follow a mathematical ratio (e.g. Major Third 1.25x or Perfect Fourth 1.33x).
- [ ] **Line-Height (Leading)**:
  - Display / H1: 1.1x – 1.2x
  - H2 / H3: 1.2x – 1.3x
  - Body Text: 1.45x – 1.6x
- [ ] **Letter Spacing (Tracking)**:
  - Titles (> 24px) tightened: `-0.015em` to `-0.025em`
  - Small uppercase badges/labels (< 12px) widened: `+0.05em` to `+0.1em`
- [ ] **Line Measure**: Body text spans no more than 45–75 characters per line (prevents reader eye fatigue).
- [ ] **Font Family Discipline**: No more than 2 distinct typefaces per layout.

---

## 3. Color & Contrast Compliance (WCAG 2.1)
- [ ] **Body Text Contrast**: Minimum `4.5:1` (WCAG AA) / Target `7:1` (WCAG AAA).
- [ ] **Large Text Contrast**: Minimum `3.0:1` for text $\ge 24px$ (or $\ge 18.5px$ bold).
- [ ] **Interactive Elements**: Form borders, button boundaries, and active icons have at least `3.0:1` contrast against adjacent backgrounds.
- [ ] **Color Palette Ratio (60-30-10)**:
  - 60% dominant base/neutral
  - 30% structural/secondary
  - 10% intentional accent/call-to-action
- [ ] **No Pure Black on Pure White**: High contrast uses soft charcoal/slate (`#0f172a` or `#18181b`) on white to prevent glare and halation.

---

## 4. Component Ergonomics & Interaction
- [ ] **Tap Target Area**: All clickable/tappable elements are at least `44x44px` on mobile/touch interfaces.
- [ ] **Interactive States Defined**:
  - Normal / Default
  - Hover
  - Focus-visible (distinct keyboard ring with 2px offset)
  - Active / Pressed
  - Disabled (with `aria-disabled="true"`)
- [ ] **Elevation & Shadows**: Shadows are multi-layered and tinted with ambient hue rather than flat black.
