# BCG Design System Reference

## Color Palette

### Primary Colors

| Swatch | Name | Hex | RGB | Usage |
|--------|------|-----|-----|-------|
| 🟩 | BCG Green | `#00A651` | 0, 166, 81 | Hero stats, accent bars, highlights, key callouts |
| ⬛ | Near Black | `#333333` | 51, 51, 51 | All titles and headings on light backgrounds |
| 🔲 | Dark Gray | `#4D4D4D` | 77, 77, 77 | Body text on light backgrounds |
| ⬜ | Off-White | `#F5F5F5` | 245, 245, 245 | Content backgrounds, callout box fills |
| ⬜ | White | `#FFFFFF` | 255, 255, 255 | Primary light background, text on dark |

### Accent Colors

| Swatch | Name | Hex | RGB | Usage |
|--------|------|-----|-----|-------|
| 🔵 | Blue-Gray | `#4A6FA5` | 74, 111, 165 | Secondary data series, supporting elements |
| 🟧 | Warm Orange | `#E8712B` | 232, 113, 43 | Warnings, "before" metrics, risk data |
| 🟫 | Charcoal | `#2D2D2D` | 45, 45, 45 | Dark backgrounds (covers, dividers) |
| ⬜ | Light Gray | `#E0E0E0` | 224, 224, 224 | Borders, subtle dividers, table gridlines |
| 🟩 | Muted Green | `#7AB648` | 122, 182, 72 | Secondary positive data in multi-series charts |

### Color Usage Rules

1. **Maximum 4 non-neutral colors per slide** (gray and white don't count)
2. **BCG Green is the primary accent** — use it for the most important element on each slide
3. **Orange signals warning or "before" state** — never use it for positive metrics
4. **Alternate dark/light backgrounds** for visual rhythm throughout the deck
5. **60-20-10 rule**: 60% background, 20% secondary, 10% accent

---

## Typography

### Font: Calibri

Calibri ships with every OS and renders identically everywhere. It's clean, professional, and BCG-appropriate.

If you have access to BCG's actual brand fonts, swap them in — the size scale and weight rules still apply.

### Type Scale

| Element | Size | Weight | Line Spacing | Color (Light BG) | Color (Dark BG) |
|---------|------|--------|-------------|-------------------|------------------|
| Slide Title | 28-36pt | Bold | 1.1× | `333333` | `FFFFFF` |
| Hero Statistic | 48-60pt | Bold | 1.0× | `00A651` | `00A651` |
| Stat Label | 11-12pt | Bold, ALL CAPS | 1.2× | `00A651` | `00A651` |
| Section Header | 18-22pt | Bold | 1.2× | `333333` | `FFFFFF` |
| Body Text | 12-14pt | Regular | 1.4× | `4D4D4D` | `FFFFFF` |
| Bullet Text | 11-13pt | Regular | 1.3× | `4D4D4D` | `FFFFFF` |
| Source/Caption | 8-10pt | Italic | 1.2× | `999999` | `999999` |
| Footer | 8pt | Regular | 1.0× | `999999` | `999999` |

### Typography Rules

1. **Titles are left-aligned** — never centered (exception: cover slide)
2. **Body text is left-aligned** — always
3. **Stats in callout boxes are centered**
4. **Bold the single most important phrase** in each text block
5. **ALL CAPS only for**: stat labels, section labels (USE CASES, KPIs), feature category names
6. **No more than 3 font sizes per slide** (title + body + caption)

---

## Layout

### Slide Dimensions

```
Format:          16:9 Widescreen (LAYOUT_WIDE)
Dimensions:      13.33" × 7.50"
Margins:         0.5" minimum from all edges
Content area:    12.33" × 6.50" usable
```

### Grid System

| Layout | Left Column | Gap | Right Column | Best For |
|--------|-------------|-----|-------------|----------|
| 50/50 | 6.0" | 0.33" | 6.0" | Before/after, comparison |
| 60/40 | 7.2" | 0.33" | 4.8" | Chart + annotation |
| 70/30 | 8.4" | 0.33" | 3.6" | Data exhibit + callout |
| 3-column | 3.8" ea | 0.33" | — | Framework, grid |

### Spacing Constants

| Element | Spacing |
|---------|---------|
| Title to content | 0.4-0.5" |
| Between content blocks | 0.3-0.5" |
| Content to footer | 0.3" minimum |
| Card internal padding | 0.2-0.3" |
| Between cards | 0.3" |
| Minimum edge margin | 0.5" |

### Layout Principles

1. **One idea per slide** — if the title has "and," split it
2. **20-25% white space minimum** — dense slides get split
3. **Charts occupy 60-70%** of the slide area
4. **Strong size contrast** — 48pt stat vs 12pt label
5. **No pie charts** — use horizontal stacked bars
6. **No clip art or stock photos** — data viz, product screenshots, or icons
7. **No animations or transitions**
8. **Slide numbers on every slide** (bottom-right)
