# Use Cases

Five workflows for different starting points. Each follows the same structural discipline but adapts the process to what the user provides.

---

## Workflow A: Content → Deck

**You have content. You need a presentation.**

### Input
Raw text, notes, bullet points, a document, a brief, meeting notes, a strategy memo.

### Process

1. **Read everything.** Identify the core thesis — the single sentence that summarizes what the audience should do.

2. **Frame your response:**
   - **Situation**: What you received, what you understand about the audience
   - **Ask**: What you'll build — slide count, structure, emphasis
   - **Why It Matters**: What this deck will accomplish for the stakeholder

3. **Write the ghost deck.** Action titles only. Present to the user as a numbered list.
   - Wait for approval before building any content
   - Iterate titles until the user confirms

4. **Validate against mandatory slides.** Check for: Executive Summary, Impact Synthesis, Before/After, CTA. Add any that are missing.

5. **Scan for anti-patterns.** Fix violations before proceeding.

6. **Build full slide specifications** with background colors, text elements, fonts, sizes, colors, layout positions, and source citations.

7. **Generate `.pptx`** via PptxGenJS.

8. **Run QA.** Convert to images, inspect every slide, fix issues, re-verify.

### Example Prompt
```
Here are my notes from the board meeting about our digital transformation initiative.
Create a 15-slide deck for the executive committee.
[paste notes]
```

---

## Workflow B: Quick Build

**Fast turnaround. Skip the outline review.**

### Input
Topic + audience + approximate slide count + a signal to skip the outline ("just build it," "skip the outline," "I trust you").

### Process

1. **Internally write the ghost deck** (don't present — user trusts the defaults)
2. **Validate mandatory slides** are covered
3. **Build and deliver** the `.pptx` directly
4. **Offer to iterate**: "Here's the deck. Want to adjust any slides?"

### Example Prompt
```
Build me a 10-slide deck on supply chain resilience for a logistics CEO. Just build it.
```

### When to Use
- Tight deadlines
- Low-stakes internal presentations
- User has a clear vision and doesn't want the back-and-forth
- Follow-up iterations are expected

---

## Workflow C: Data Visualization

**Raw data needs to become a visual story.**

### Input
CSV files, tables, raw metrics, financial data, survey results, benchmarks.

### Process

1. **Find the story in the data.** What changed? What's the trend? What's the gap? What's the outlier?

2. **Write action titles** that state the data's conclusion — not the data's existence.
   - Bad: "Q3 Revenue by Region"
   - Good: "APAC revenue grew 47% in Q3 — outpacing every other region by 3x"

3. **Select chart types:**
   - Bars for comparison
   - Lines for trends
   - Stacked horizontal bars for composition (never pie)
   - Waterfall for cost/savings build-up
   - Harvey Balls for competitive evaluation

4. **Build Data Exhibit slides** (Type 4) with "so what?" callout boxes.

5. **Add a synthesis slide** totaling all metrics on one slide.

6. **Source every data point** — citation on the slide, not just in the appendix.

### Example Prompt
```
Here's our Q3 financial data [CSV]. Create a board-ready deck showing
performance vs. plan, with emphasis on the APAC growth story.
```

---

## Workflow D: Research → Present

**No source content. Just a topic.**

### Input
A topic or question — "Create a deck about [X]."

### Process

1. **Research the topic** using web search. Find recent, credible data.

2. **Identify 3-5 key findings** with supporting statistics from authoritative sources.

3. **Structure as SCR arc:**
   - Situation: What's the current state?
   - Complication: What tensions/risks exist?
   - Resolution: What should be done?

4. **Write ghost deck.** Present action titles for approval.

5. **Build the full deck** with sourced data on every slide.

6. **Flag claims that need stronger sourcing** — be transparent about data confidence levels.

### Example Prompt
```
Create a presentation on the impact of generative AI on legal services.
Audience: managing partners at a mid-size law firm. 12 slides.
```

### Important
- Every statistic must have a source citation
- Distinguish between hard data and estimates
- If data is weak for a key claim, say so — don't paper over it
- Prefer recent sources (last 12 months) for fast-moving topics

---

## Workflow E: Document Conversion

**Turn an existing document into a presentation.**

### Input
A `.docx`, `.pdf`, report, white paper, or memo to convert into slides.

### Process

1. **Extract content** using markitdown (for `.docx`/`.pptx`) or PDF reader.

2. **Identify the document's core arguments** and supporting evidence. Most documents bury their conclusions — find them.

3. **Restructure into Pyramid Principle format.** The original document likely doesn't follow it:
   - Pull the conclusion to the front (Executive Summary)
   - Group supporting evidence under 2-4 key arguments
   - Move background/methodology to appendix

4. **Write ghost deck** with action titles that capture the document's insights.

5. **Build slides** — compress document sections into slide-appropriate density:
   - 1 page of text → 1 slide with 3-5 key points
   - Tables → Data Exhibit slides with chart visualization
   - Lists of recommendations → Framework/Grid slides

6. **Preserve all data points and source citations** from the original document.

### Example Prompt
```
Convert this 30-page market research report into a 12-slide executive briefing.
Keep all the data but make it scannable.
[upload report.pdf]
```

### Compression Guidelines

| Document Element | Slide Treatment |
|---|---|
| Executive summary paragraph | Slide 2: Executive Summary with structured findings |
| Background section | 1-2 Situation slides (compress to key context) |
| Multi-page analysis | 1 slide per key finding with action title |
| Data tables | Data Exhibit slides with charts |
| Recommendations list | Framework/Grid slide or numbered steps |
| Appendices | Keep in slide appendix if relevant |

### The Test
Can someone who hasn't read the original document make a decision from the slides alone? If not, the conversion isn't complete.
