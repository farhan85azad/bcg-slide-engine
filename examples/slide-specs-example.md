# Slide Specification Example

## Slide 10: Before / After Comparison

### Action Title
"Before AI: 47-min ER waits, 18% readmission rate, 67% physician burnout. After AI: 12-min waits, 14% readmission, 41% burnout."

---

### Full Specification

```
Background:  2D2D2D (charcoal)
Master:      BCG_DARK

TITLE:
  Content:   "AI transforms hospital operations from crisis-mode to
              sustainable — across every metric that matters"
  Font:      Calibri, 28pt, Bold
  Color:     FFFFFF
  Position:  x=0.5, y=0.3, w=12.33, h=0.9
  Align:     left

LEFT PANEL — "WITHOUT AI":
  Label:     "WITHOUT AI"
  Font:      Calibri, 12pt, Bold, ALL CAPS
  Color:     E8712B (orange)
  Position:  x=0.5, y=1.5

  Metric 1:
    Value:   "47 min"
    Font:    Calibri, 36pt, Bold
    Color:   E8712B
    Label:   "AVG ER WAIT TIME"
    Label Font: Calibri, 11pt, Bold, ALL CAPS
    Label Color: E8712B
    Position: x=0.8, y=2.0

  Metric 2:
    Value:   "18%"
    Font:    Calibri, 36pt, Bold
    Color:   E8712B
    Label:   "30-DAY READMISSION RATE"
    Position: x=0.8, y=3.2

  Metric 3:
    Value:   "67%"
    Font:    Calibri, 36pt, Bold
    Color:   E8712B
    Label:   "PHYSICIAN BURNOUT RATE"
    Position: x=0.8, y=4.4

  Summary:
    Content: "→ UNSUSTAINABLE"
    Font:    Calibri, 14pt, Bold
    Color:   E8712B
    Position: x=0.8, y=5.6

DIVIDER LINE:
  Position:  x=6.66, y=1.5, w=0, h=4.5
  Color:     4D4D4D
  Width:     1pt

RIGHT PANEL — "WITH AI":
  Label:     "WITH AI"
  Font:      Calibri, 12pt, Bold, ALL CAPS
  Color:     00A651 (green)
  Position:  x=7.0, y=1.5

  Metric 1:
    Value:   "12 min"
    Font:    Calibri, 36pt, Bold
    Color:   00A651
    Label:   "AVG ER WAIT TIME"
    Position: x=7.3, y=2.0

  Metric 2:
    Value:   "14%"
    Font:    Calibri, 36pt, Bold
    Color:   00A651
    Label:   "30-DAY READMISSION RATE"
    Position: x=7.3, y=3.2

  Metric 3:
    Value:   "41%"
    Font:    Calibri, 36pt, Bold
    Color:   00A651
    Label:   "PHYSICIAN BURNOUT RATE"
    Position: x=7.3, y=4.4

  Summary:
    Content: "→ SUSTAINABLE"
    Font:    Calibri, 14pt, Bold
    Color:   00A651
    Position: x=7.3, y=5.6

SOURCE:
  Content:  "Source: Memorial Health System; AHA Physician Burnout Survey 2024"
  Font:     Calibri, 9pt, Italic
  Color:    999999
  Position: x=0.5, y=6.7

FOOTER: Standard BCG_DARK master (auto-included)
SLIDE NUMBER: Bottom-right (auto-included)
```

---

### PptxGenJS Implementation

```javascript
const { COLORS, FONTS } = require("./src/slide-master");
const { addSource } = require("./src/helpers");

let slide = pres.addSlide({ masterName: "BCG_DARK" });

// Title
slide.addText(
  "AI transforms hospital operations from crisis-mode to sustainable — across every metric that matters",
  { x: 0.5, y: 0.3, w: 12.33, h: 0.9, fontSize: 28, fontFace: "Calibri", bold: true, color: "FFFFFF" }
);

// Left panel — WITHOUT AI
slide.addText("WITHOUT AI", { x: 0.5, y: 1.5, w: 5.5, h: 0.4, fontSize: 12, fontFace: "Calibri", bold: true, color: "E8712B" });

const leftMetrics = [
  { value: "47 min", label: "AVG ER WAIT TIME", y: 2.0 },
  { value: "18%", label: "30-DAY READMISSION RATE", y: 3.2 },
  { value: "67%", label: "PHYSICIAN BURNOUT RATE", y: 4.4 },
];

leftMetrics.forEach(m => {
  slide.addText(m.value, { x: 0.8, y: m.y, w: 5, h: 0.6, fontSize: 36, fontFace: "Calibri", bold: true, color: "E8712B", margin: 0 });
  slide.addText(m.label, { x: 0.8, y: m.y + 0.6, w: 5, h: 0.3, fontSize: 11, fontFace: "Calibri", bold: true, color: "E8712B", margin: 0 });
});

slide.addText("→ UNSUSTAINABLE", { x: 0.8, y: 5.6, w: 5, h: 0.4, fontSize: 14, fontFace: "Calibri", bold: true, color: "E8712B" });

// Divider
slide.addShape(pres.shapes.LINE, { x: 6.66, y: 1.5, w: 0, h: 4.5, line: { color: "4D4D4D", width: 1 } });

// Right panel — WITH AI
slide.addText("WITH AI", { x: 7.0, y: 1.5, w: 5.5, h: 0.4, fontSize: 12, fontFace: "Calibri", bold: true, color: "00A651" });

const rightMetrics = [
  { value: "12 min", label: "AVG ER WAIT TIME", y: 2.0 },
  { value: "14%", label: "30-DAY READMISSION RATE", y: 3.2 },
  { value: "41%", label: "PHYSICIAN BURNOUT RATE", y: 4.4 },
];

rightMetrics.forEach(m => {
  slide.addText(m.value, { x: 7.3, y: m.y, w: 5, h: 0.6, fontSize: 36, fontFace: "Calibri", bold: true, color: "00A651", margin: 0 });
  slide.addText(m.label, { x: 7.3, y: m.y + 0.6, w: 5, h: 0.3, fontSize: 11, fontFace: "Calibri", bold: true, color: "00A651", margin: 0 });
});

slide.addText("→ SUSTAINABLE", { x: 7.3, y: 5.6, w: 5, h: 0.4, fontSize: 14, fontFace: "Calibri", bold: true, color: "00A651" });

// Source
addSource(slide, "Source: Memorial Health System; AHA Physician Burnout Survey 2024");
```
