# Data Storytelling

## The Stat Presentation Pattern

Every statistic follows this hierarchy:

```
HERO STAT          ← 48-60pt Bold, BCG Green
ALL CAPS LABEL     ← 11-12pt Bold, BCG Green
Context sentence   ← 12pt Regular
→ Implication      ← 12pt, "so what?" statement
```

### The Rule

**Every hero stat must be followed by an implication.** Never leave a number hanging without a "so what?" sentence.

| Bad | Good |
|-----|------|
| `73% OF CUSTOMERS PREFER SELF-SERVICE` | `73% OF CUSTOMERS PREFER SELF-SERVICE → Your current system only reaches them by phone — you're missing 3 out of 4 preferred channels` |
| `$2.8M IN ANNUAL LOSSES` | `$2.8M IN ANNUAL LOSSES → That's 12 FTEs worth of budget disappearing into preventable inefficiency` |

---

## Chart Selection

| Data Type | Chart | Why |
|-----------|-------|-----|
| Comparison (A vs B vs C) | Horizontal bar | Easy to scan, labels readable |
| Trend over time | Line chart | Shows direction and velocity |
| Composition (parts of whole) | Stacked horizontal bar | **Never pie charts** |
| Before/after | Two-panel with paired metrics | Direct visual contrast |
| Correlation | Scatter | Shows relationship strength |
| Cost/savings build-up | Waterfall | Shows additive/subtractive flow |
| Competitive evaluation | Harvey Ball matrix | Clean, scannable comparison |

### Why No Pie Charts

Pie charts fail at their one job — comparing sizes. Human eyes are bad at comparing angles and areas. A horizontal stacked bar shows the same data but makes differences immediately obvious.

---

## Chart Formatting Rules

1. **Titles are assertions** — "Revenue tripled in 18 months" not "Revenue by Quarter"
2. **Direct labels** — label lines/bars in-place, no separate legends
3. **Max 5-7 data series** — if you have more, consolidate into "Other"
4. **One accent color against grays** — BCG Green primary, gray for everything else
5. **Remove gridlines** — or keep only subtle horizontal lines
6. **Source everything** — `Source: [name]; Analysis` in 8-9pt italic, bottom-left
7. **Every chart gets a "so what?" callout** — a highlighted box stating the implication

### PptxGenJS Chart Styling

```javascript
slide.addChart(pres.charts.BAR, chartData, {
  x: 0.5, y: 1, w: 8, h: 4,
  barDir: "col",

  // BCG palette
  chartColors: ["00A651", "4A6FA5", "E0E0E0"],

  // Clean background
  chartArea: { fill: { color: "FFFFFF" }, roundedCorners: true },

  // Muted axis labels
  catAxisLabelColor: "999999",
  valAxisLabelColor: "999999",

  // Subtle grid
  valGridLine: { color: "E0E0E0", size: 0.5 },
  catGridLine: { style: "none" },

  // Data labels
  showValue: true,
  dataLabelPosition: "outEnd",
  dataLabelColor: "333333",

  showLegend: false,
});
```

---

## Waterfall Charts

Use for cost build-ups and savings calculations.

- Positive contributions in BCG Green `00A651`
- Negative contributions in Orange `E8712B`
- Label each bar with value AND brief descriptor
- Title: assertion — "Three factors drive $178k in avoidable costs"

---

## Harvey Ball Comparison Matrix

Use for competitive or vendor evaluation.

```
              | Criterion 1 | Criterion 2 | Criterion 3 | Criterion 4 |
Your Solution |      ●      |      ●      |      ●      |      ●      |
Competitor A  |      ◐      |      ○      |      ◐      |      ○      |
Competitor B  |      ○      |      ○      |      ◐      |      ○      |
```

### Rules
- ● = fully meets, ◐ = partially meets, ○ = does not meet
- Maximum 5-6 criteria columns
- Your row gets a subtle green background highlight
- Include a "bottom line" summary row
- Belongs in the main narrative, not just the appendix

---

## Number Formatting

- Always specific: `~40%` not "around 40%", `$4.2M` not "over $4 million"
- Dollar amounts: `$59k`, `$1.4M` (abbreviated with lowercase k/M)
- Percentages: always include the `%` sign
- Use em-dashes for emphasis, parentheses for caveats
- No hedge words: reject "significant," "substantial," "many," "a wide range"

---

## Source Citations

Every slide that presents a statistic MUST cite its source.

### Format

```
Source: [Primary source]; [Secondary source]; Analysis
```

- Font: 8-9pt Italic
- Color: `999999`
- Position: Bottom-left of slide
- **If a statistic appears on a slide, its source MUST appear on that slide.**

### Unsourced stats destroy credibility. No exceptions.
