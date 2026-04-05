/**
 * BCG Slide Engine — Demo Deck
 *
 * Generates a 5-slide sample deck demonstrating all core slide types.
 * Run: node examples/demo-deck.js
 *
 * Output: demo-output.pptx
 */

const pptxgen = require("pptxgenjs");
const { defineMasters, COLORS, FONTS, LAYOUT } = require("../src/slide-master");
const { addSource } = require("../src/helpers");

async function buildDemoDeck() {
  let pres = new pptxgen();
  pres.layout = "LAYOUT_WIDE";
  pres.author = "BCG Slide Engine";
  pres.title = "AI in Healthcare — Executive Briefing";

  defineMasters(pres);

  // ── SLIDE 1: COVER ─────────────────────────────────────────────
  let s1 = pres.addSlide({ masterName: "BCG_DARK" });
  s1.addText(
    "AI adoption in healthcare is a $4.2B opportunity\n— and the window is closing",
    {
      x: 0.8, y: 1.5, w: 11, h: 2.5,
      fontSize: 36, fontFace: FONTS.title, bold: true,
      color: COLORS.white, lineSpacingMultiple: 1.1,
    }
  );
  s1.addText("Prepared for Hospital Executive Committee  |  Q2 2025", {
    x: 0.8, y: 4.2, w: 11, h: 0.5,
    fontSize: 18, fontFace: FONTS.body, color: COLORS.bcgGreen,
  });

  // ── SLIDE 2: EXECUTIVE SUMMARY ─────────────────────────────────
  let s2 = pres.addSlide({ masterName: "BCG_DARK" });
  s2.addText(
    "Three forces create an urgent case for AI — totaling $2.8M in avoidable annual costs",
    {
      x: 0.5, y: 0.3, w: 12.33, h: 0.9,
      fontSize: 28, fontFace: FONTS.title, bold: true, color: COLORS.white,
    }
  );

  // Situation
  s2.addText("SITUATION", {
    x: 0.5, y: 1.4, w: 12, h: 0.3,
    fontSize: 10, fontFace: FONTS.body, bold: true, color: COLORS.bcgGreen,
  });
  s2.addText(
    "Hospitals face rising labor costs, elevated patient expectations, and new CMS interoperability mandates taking effect in 2026.",
    {
      x: 0.5, y: 1.7, w: 12, h: 0.5,
      fontSize: 12, fontFace: FONTS.body, color: COLORS.footerGray,
    }
  );

  // Key findings
  s2.addText("KEY FINDINGS", {
    x: 0.5, y: 2.4, w: 12, h: 0.3,
    fontSize: 10, fontFace: FONTS.body, bold: true, color: COLORS.bcgGreen,
  });

  const findings = [
    { text: "AI-driven scheduling reduces overtime costs by $890k/year", options: { fontSize: 13, fontFace: FONTS.body, color: COLORS.white, bullet: true, breakLine: true } },
    { text: "Automated documentation saves 2.3 hours per physician per day", options: { fontSize: 13, fontFace: FONTS.body, color: COLORS.white, bullet: true, breakLine: true } },
    { text: "Predictive readmission models cut 30-day readmissions by 22%", options: { fontSize: 13, fontFace: FONTS.body, color: COLORS.white, bullet: true } },
  ];
  s2.addText(findings, { x: 0.5, y: 2.8, w: 12, h: 1.5 });

  // Impact box
  s2.addShape(pres.shapes.RECTANGLE, {
    x: 0.5, y: 4.6, w: 12.33, h: 1.2,
    fill: { color: COLORS.charcoal },
    line: { color: COLORS.bcgGreen, width: 2 },
  });
  s2.addText([
    { text: "TOTAL AVOIDABLE COST: $2.8M/year", options: { fontSize: 18, fontFace: FONTS.body, bold: true, color: COLORS.bcgGreen, breakLine: true } },
    { text: "INVESTMENT: $340k implementation + $180k/year  |  PAYBACK: 4 months  |  3-YEAR NET: $7.6M", options: { fontSize: 13, fontFace: FONTS.body, color: COLORS.white } },
  ], { x: 0.8, y: 4.7, w: 11.7, h: 1.0, valign: "middle" });

  // Recommendation
  s2.addText("RECOMMENDATION", {
    x: 0.5, y: 6.0, w: 12, h: 0.3,
    fontSize: 10, fontFace: FONTS.body, bold: true, color: COLORS.bcgGreen,
  });
  s2.addText(
    "Begin with scheduling automation in Q2 to capture $890k in year-one savings; expand to clinical documentation in Q3.",
    {
      x: 0.5, y: 6.3, w: 12, h: 0.4,
      fontSize: 13, fontFace: FONTS.body, bold: true, color: COLORS.white,
    }
  );

  addSource(s2, "Source: AHA Labor Cost Survey 2024; McKinsey Health Practice; Memorial Health data");

  // ── SLIDE 3: DATA EXHIBIT ──────────────────────────────────────
  let s3 = pres.addSlide({ masterName: "BCG_LIGHT" });
  s3.addText(
    "Nursing overtime costs have risen 34% since 2020 — averaging $2.1M per 400-bed hospital",
    {
      x: 0.5, y: 0.3, w: 12.33, h: 0.9,
      fontSize: 28, fontFace: FONTS.title, bold: true, color: COLORS.nearBlack,
    }
  );

  s3.addChart(pres.charts.BAR, [{
    name: "Overtime Cost ($M)",
    labels: ["2020", "2021", "2022", "2023", "2024"],
    values: [1.57, 1.72, 1.89, 2.01, 2.10],
  }], {
    x: 0.5, y: 1.4, w: 8, h: 4.5,
    barDir: "col",
    chartColors: [COLORS.bcgGreen],
    chartArea: { fill: { color: COLORS.white }, roundedCorners: true },
    catAxisLabelColor: COLORS.footerGray,
    valAxisLabelColor: COLORS.footerGray,
    valGridLine: { color: COLORS.lightGray, size: 0.5 },
    catGridLine: { style: "none" },
    showValue: true,
    dataLabelPosition: "outEnd",
    dataLabelColor: COLORS.nearBlack,
    showLegend: false,
    valAxisNumFmt: "$#.##M",
  });

  // "So what?" callout
  s3.addShape(pres.shapes.RECTANGLE, {
    x: 9.0, y: 2.0, w: 3.83, h: 2.5,
    fill: { color: COLORS.offWhite },
    line: { color: COLORS.bcgGreen, width: 2 },
  });
  s3.addText([
    { text: "SO WHAT?\n", options: { fontSize: 11, bold: true, color: COLORS.bcgGreen, breakLine: true } },
    { text: "At current trajectory, overtime costs reach $2.6M by 2027. AI scheduling reduces overtime 42% — saving $890k in year one.", options: { fontSize: 12, color: COLORS.nearBlack } },
  ], { x: 9.2, y: 2.2, w: 3.4, h: 2.1 });

  addSource(s3, "Source: AHA Annual Survey; Bureau of Labor Statistics");

  // ── SLIDE 4: BEFORE / AFTER ────────────────────────────────────
  let s4 = pres.addSlide({ masterName: "BCG_DARK" });
  s4.addText(
    "AI transforms hospital operations from crisis-mode to sustainable — across every metric",
    {
      x: 0.5, y: 0.3, w: 12.33, h: 0.9,
      fontSize: 28, fontFace: FONTS.title, bold: true, color: COLORS.white,
    }
  );

  // Left: WITHOUT AI
  s4.addText("WITHOUT AI", {
    x: 0.5, y: 1.5, w: 5.5, h: 0.4,
    fontSize: 12, fontFace: FONTS.body, bold: true, color: COLORS.warmOrange,
  });

  const leftMetrics = [
    { value: "47 min", label: "AVG ER WAIT TIME", y: 2.1 },
    { value: "18%", label: "30-DAY READMISSION RATE", y: 3.3 },
    { value: "67%", label: "PHYSICIAN BURNOUT RATE", y: 4.5 },
  ];
  leftMetrics.forEach(m => {
    s4.addText(m.value, { x: 0.8, y: m.y, w: 5, h: 0.6, fontSize: 36, fontFace: FONTS.body, bold: true, color: COLORS.warmOrange, margin: 0 });
    s4.addText(m.label, { x: 0.8, y: m.y + 0.6, w: 5, h: 0.3, fontSize: 11, fontFace: FONTS.body, bold: true, color: COLORS.warmOrange, margin: 0 });
  });
  s4.addText("→ UNSUSTAINABLE", { x: 0.8, y: 5.7, w: 5, h: 0.4, fontSize: 14, fontFace: FONTS.body, bold: true, color: COLORS.warmOrange });

  // Divider
  s4.addShape(pres.shapes.LINE, { x: 6.66, y: 1.5, w: 0, h: 4.5, line: { color: COLORS.darkGray, width: 1 } });

  // Right: WITH AI
  s4.addText("WITH AI", {
    x: 7.0, y: 1.5, w: 5.5, h: 0.4,
    fontSize: 12, fontFace: FONTS.body, bold: true, color: COLORS.bcgGreen,
  });

  const rightMetrics = [
    { value: "12 min", label: "AVG ER WAIT TIME", y: 2.1 },
    { value: "14%", label: "30-DAY READMISSION RATE", y: 3.3 },
    { value: "41%", label: "PHYSICIAN BURNOUT RATE", y: 4.5 },
  ];
  rightMetrics.forEach(m => {
    s4.addText(m.value, { x: 7.3, y: m.y, w: 5, h: 0.6, fontSize: 36, fontFace: FONTS.body, bold: true, color: COLORS.bcgGreen, margin: 0 });
    s4.addText(m.label, { x: 7.3, y: m.y + 0.6, w: 5, h: 0.3, fontSize: 11, fontFace: FONTS.body, bold: true, color: COLORS.bcgGreen, margin: 0 });
  });
  s4.addText("→ SUSTAINABLE", { x: 7.3, y: 5.7, w: 5, h: 0.4, fontSize: 14, fontFace: FONTS.body, bold: true, color: COLORS.bcgGreen });

  addSource(s4, "Source: Memorial Health System; AHA Physician Burnout Survey 2024");

  // ── SLIDE 5: NEXT STEPS / CTA ──────────────────────────────────
  let s5 = pres.addSlide({ masterName: "BCG_DARK" });
  s5.addText(
    "Next steps: from conversation to live in 8 weeks",
    {
      x: 0.5, y: 0.3, w: 12.33, h: 0.9,
      fontSize: 28, fontFace: FONTS.title, bold: true, color: COLORS.white,
    }
  );

  const steps = [
    { num: "1", title: "SCHEDULE A PLATFORM DEMO", desc: "See the AI scheduling module configured for your department volumes and shift patterns" },
    { num: "2", title: "BUILD YOUR BUSINESS CASE", desc: "We'll create a custom ROI model using your overtime data, readmission rates, and physician FTEs" },
    { num: "3", title: "RUN A 90-DAY PILOT", desc: "Deploy scheduling AI in one unit → measure overtime reduction → expand to documentation" },
  ];

  steps.forEach((step, i) => {
    const y = 1.6 + i * 1.4;
    // Number circle
    s5.addShape(pres.shapes.OVAL, {
      x: 0.8, y: y, w: 0.5, h: 0.5,
      fill: { color: COLORS.bcgGreen },
    });
    s5.addText(step.num, {
      x: 0.8, y: y, w: 0.5, h: 0.5,
      fontSize: 16, fontFace: FONTS.body, bold: true, color: COLORS.white,
      align: "center", valign: "middle",
    });
    // Title + description
    s5.addText(step.title, {
      x: 1.6, y: y, w: 10, h: 0.4,
      fontSize: 16, fontFace: FONTS.body, bold: true, color: COLORS.white, margin: 0,
    });
    s5.addText(step.desc, {
      x: 1.6, y: y + 0.4, w: 10, h: 0.5,
      fontSize: 13, fontFace: FONTS.body, color: COLORS.footerGray, margin: 0,
    });
  });

  // Contact card
  s5.addShape(pres.shapes.RECTANGLE, {
    x: 0.8, y: 5.8, w: 11.73, h: 0.8,
    fill: { color: "1A1A1A" },
    line: { color: COLORS.bcgGreen, width: 2 },
  });
  s5.addText("YOUR CONTACT:  Dr. Sarah Chen  |  Chief Digital Officer  |  schen@hospital.org  |  (555) 234-5678", {
    x: 1.0, y: 5.85, w: 11.3, h: 0.7,
    fontSize: 14, fontFace: FONTS.body, color: COLORS.bcgGreen, valign: "middle",
  });

  // ── SAVE ───────────────────────────────────────────────────────
  const fileName = "demo-output.pptx";
  await pres.writeFile({ fileName });
  console.log(`✅ Demo deck saved: ${fileName}`);
  console.log(`   5 slides: Cover → Exec Summary → Data Exhibit → Before/After → CTA`);
}

buildDemoDeck().catch(console.error);
