# BCG Slide Engine

**An AI-powered presentation system that generates consulting-grade slide decks in the style of Boston Consulting Group.**

Every output follows BCG's design DNA — insight-first storytelling, data-rich layouts, and the structural discipline that makes a $500/hr deck look like a $500/hr deck.

---

## What This Does

You give it content. It gives you a `.pptx` file that looks like it came from a top-3 strategy firm.

- **Action titles**, not topic labels — every slide states its conclusion
- **Pyramid Principle** structure — answer first, then evidence
- **Situation → Complication → Resolution** narrative arc
- **BCG visual standards** — green accents, exhibit-style charts, generous white space
- **7 slide templates** — from executive summaries to Harvey Ball comparisons

---

## Use Cases

| Mode | Input | Output | When To Use |
|------|-------|--------|-------------|
| **Content → Deck** | Raw text, notes, bullet points | Full structured `.pptx` | You have the content, need the structure |
| **Quick Build** | Topic + audience + slide count | Complete deck (skips outline review) | Fast turnaround, trusted defaults |
| **Data Viz** | CSV, tables, metrics | Chart-driven slides with annotations | Financial reviews, performance reports |
| **Research → Present** | Topic only | Researched + designed deck | Starting from scratch on any subject |
| **Doc Conversion** | `.docx`, `.pdf`, reports | Slide deck preserving key insights | Turning a document into a presentation |

---

## Quick Start

### 1. Clone and install

```bash
git clone https://github.com/YOUR_USERNAME/bcg-slide-engine.git
cd bcg-slide-engine
npm install -g pptxgenjs react-icons react react-dom sharp
pip install "markitdown[pptx]" Pillow
```

### 2. Use with Claude

Copy the system prompt from [`prompts/system-prompt.md`](prompts/system-prompt.md) into a Claude Project as custom instructions. Upload any BCG reference PDFs to the project knowledge base.

### 3. Generate a deck

Tell Claude what you need:

```
Create a 12-slide deck on AI adoption in healthcare for a hospital C-suite.
Focus on ROI, implementation risk, and competitive pressure.
```

Claude will:
1. Write a ghost deck (action titles only) for your approval
2. Validate against BCG's mandatory slide skeleton
3. Build the full `.pptx` with proper formatting
4. Run visual QA and fix issues before delivering

---

## Project Structure

```
bcg-slide-engine/
├── README.md                          # You are here
├── prompts/
│   └── system-prompt.md               # Full system prompt for Claude
├── docs/
│   ├── design-system.md               # BCG colors, typography, layout rules
│   ├── slide-types.md                 # 7 mandatory slide templates
│   ├── narrative-structure.md         # Pyramid Principle, SCR arc, ghost deck
│   ├── data-storytelling.md           # Chart rules, stat presentation, anti-patterns
│   ├── quality-checklist.md           # Pre-delivery verification
│   └── use-cases.md                   # Detailed guide for each workflow
├── src/
│   ├── slide-master.js                # PptxGenJS slide master definitions
│   └── helpers.js                     # Icon rendering, color utilities
├── examples/
│   ├── ghost-deck-example.md          # Sample ghost deck with title-only storyline
│   └── slide-specs-example.md         # Sample full slide specifications
└── assets/
    └── color-palette.svg              # Visual reference for BCG palette
```

---

## The System Prompt

The full system prompt lives at [`prompts/system-prompt.md`](prompts/system-prompt.md). It covers:

1. **Design System** — BCG Green (`#00A651`), dark/light alternation, typography scale
2. **7 Slide Types** — Cover, Executive Summary, Section Divider, Data Exhibit, Framework, Before/After, CTA
3. **Narrative Rules** — Pyramid Principle, SCR arc, ghost deck validation
4. **Technical Execution** — PptxGenJS code patterns, font handling, QA workflow
5. **Communication Style** — Short, clear, crisp. Situation → Ask → Why It Matters framing

### Design Philosophy

> A slide that requires explanation has failed.
> A deck that buries its conclusion has failed harder.
> A presentation that looks generic has failed hardest.

---

## BCG Design DNA

### Color Palette

| Role | Color | Hex | Usage |
|------|-------|-----|-------|
| Primary Accent | BCG Green | `#00A651` | Hero stats, key highlights, accent bars |
| Title Text | Near Black | `#333333` | All headings and titles |
| Body Text | Dark Gray | `#4D4D4D` | Paragraphs, descriptions |
| Light Background | Off-White | `#F5F5F5` | Content slide backgrounds, callout boxes |
| Secondary Accent | Blue-Gray | `#4A6FA5` | Secondary data series, supporting elements |
| Alert/Contrast | Warm Orange | `#E8712B` | Warning states, "before" metrics |
| Dark Background | Charcoal | `#2D2D2D` | Cover slides, section dividers |

### Typography Scale

| Element | Size | Weight | Notes |
|---------|------|--------|-------|
| Slide Title | 28–36pt | Bold | Left-aligned, action title (complete sentence) |
| Hero Statistic | 48–60pt | Bold | BCG Green or contextual color |
| Section Header | 18–22pt | Bold | Category labels |
| Body Text | 12–14pt | Regular | Left-aligned, generous line spacing |
| Source/Caption | 8–10pt | Regular | Gray italic, bottom-left |

### Layout Rules

- **13.33" × 7.5"** (16:9 widescreen)
- **One idea per slide** — if the title has "and," split it
- **20–25% white space minimum**
- **Charts occupy 60–70%** of slide area
- **No pie charts** — use horizontal stacked bars
- **Source citations on every data slide**
- **Alternate dark/light backgrounds** for visual rhythm

---

## How It Works

### Step 1: Ghost Deck
Every deck starts with a title-only outline. Read the titles as a paragraph — they must form a coherent argument. If they don't, the storyline is broken.

### Step 2: Structural Validation
Check against the mandatory slide skeleton:
- Executive Summary (never skip)
- ROI/Impact Synthesis (never skip)
- Before/After Comparison (never skip)
- Call to Action (never skip)

### Step 3: Content Build
Each slide gets a full specification: background color, every text element with font/size/color, layout positions, source citations.

### Step 4: Technical Generation
PptxGenJS renders the `.pptx`. Key rules:
- No `#` prefix on hex colors
- Fresh option objects for every element (PptxGenJS mutates in-place)
- `bullet: true` not unicode `•`
- `breakLine: true` between text array items

### Step 5: Visual QA
Convert to images, inspect every slide, fix issues, re-verify. First render is never correct.

---

## Anti-Patterns (Things This System Prevents)

| Anti-Pattern | What Goes Wrong | How We Fix It |
|---|---|---|
| Topic titles in back half | "Comprehensive engagement suite" says nothing | Every title must be a complete sentence with a specific claim |
| Reopening problems after solution | Confuses the narrative | SCR arc is enforced — complication ends before resolution starts |
| Duplicate titles | Signals lazy thinking | Every slide must make a distinct claim |
| Orphaned data | Individual metrics never totaled | ROI synthesis slide aggregates all savings streams |
| Anonymous case studies | "A large utility" is not credible | Named customers, specific metrics, direct quotes |
| Buried urgency | Regulatory risk hidden in appendix | Urgency triggers belong in main narrative |
| Missing sources | Unsourced stats destroy credibility | Every data slide requires a citation |
| Ending on pricing | Pricing kills momentum | Always close with Next Steps / CTA |
| Hedge words | "Significant" means nothing | Specific numbers only — $59k, 35%, 160+ |
| Typos on credibility slides | Destroys trust on compliance/security topics | Double-check every character |

---

## Contributing

This is a personal project showcasing AI-driven presentation generation. If you find it useful or want to adapt it for your own brand guidelines, feel free to fork it.

---

## License

MIT License. See [LICENSE](LICENSE).

---

## Credits

- **Design reference**: BCG public reports (2023–2025), including Global Wealth Report, Global Payments Report, and WEF collaborations
- **Narrative framework**: Pyramid Principle (Barbara Minto), SCR Arc (McKinsey), Challenger Sale methodology
- **Technical engine**: [PptxGenJS](https://github.com/gitbrent/PptxGenJS) for `.pptx` generation
- **AI backbone**: Claude (Anthropic) with custom system prompts

---

*Built by Farhan — combining consulting-grade storytelling with AI to make every stakeholder conversation count.*
