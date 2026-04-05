/**
 * BCG Slide Engine — Slide Master Definitions
 *
 * PptxGenJS slide masters for BCG-style presentations.
 * Import and call defineMasters(pres) after creating your presentation instance.
 *
 * Usage:
 *   const pptxgen = require("pptxgenjs");
 *   const { defineMasters, COLORS, FONTS } = require("./slide-master");
 *
 *   let pres = new pptxgen();
 *   pres.layout = "LAYOUT_WIDE";
 *   defineMasters(pres);
 *
 *   let slide = pres.addSlide({ masterName: "BCG_DARK" });
 */

// ─── COLOR PALETTE ───────────────────────────────────────────────
const COLORS = {
  bcgGreen:    "00A651",
  nearBlack:   "333333",
  darkGray:    "4D4D4D",
  offWhite:    "F5F5F5",
  white:       "FFFFFF",
  blueGray:    "4A6FA5",
  warmOrange:  "E8712B",
  charcoal:    "2D2D2D",
  lightGray:   "E0E0E0",
  mutedGreen:  "7AB648",
  footerGray:  "999999",
  darkFooter:  "222222",
};

// ─── TYPOGRAPHY ──────────────────────────────────────────────────
const FONTS = {
  title:    "Calibri",
  body:     "Calibri",
  caption:  "Calibri",
};

// ─── LAYOUT CONSTANTS ────────────────────────────────────────────
const LAYOUT = {
  slideW:       13.33,
  slideH:       7.50,
  marginX:      0.5,
  marginY:      0.5,
  contentW:     12.33,
  contentH:     6.50,
  footerY:      7.1,
  footerH:      0.4,
  footerTextY:  7.15,
  slideNumX:    12.5,
};

// ─── FACTORY FUNCTIONS ───────────────────────────────────────────
// PptxGenJS mutates option objects. Always use factories, never share refs.

function makeFooterBar(fillColor) {
  return {
    shape: "RECTANGLE",
    options: {
      x: 0, y: LAYOUT.footerY, w: LAYOUT.slideW, h: LAYOUT.footerH,
      fill: { color: fillColor },
    },
  };
}

function makeFooterText(textColor, content = "CONFIDENTIAL") {
  return {
    text: {
      text: content,
      options: {
        x: LAYOUT.marginX,
        y: LAYOUT.footerTextY,
        w: 5,
        h: 0.3,
        fontSize: 8,
        fontFace: FONTS.caption,
        color: textColor,
      },
    },
  };
}

function makeSlideNumber(textColor) {
  return {
    placeholder: {
      options: {
        name: "slideNumber",
        type: "slideNumber",
        x: LAYOUT.slideNumX,
        y: LAYOUT.footerTextY,
        w: 0.5,
        h: 0.3,
        fontSize: 8,
        fontFace: FONTS.caption,
        color: textColor,
        align: "right",
      },
    },
  };
}

// ─── DEFINE MASTERS ──────────────────────────────────────────────

function defineMasters(pres) {

  // Dark background (covers, exec summary, dividers, CTA)
  pres.defineSlideMaster({
    title: "BCG_DARK",
    background: { color: COLORS.charcoal },
    objects: [
      makeFooterBar(COLORS.darkFooter),
      makeFooterText(COLORS.footerGray),
      makeSlideNumber(COLORS.footerGray),
    ],
  });

  // Light background (content slides, data exhibits, frameworks)
  pres.defineSlideMaster({
    title: "BCG_LIGHT",
    background: { color: COLORS.white },
    objects: [
      makeFooterBar(COLORS.offWhite),
      makeFooterText(COLORS.footerGray),
      makeSlideNumber(COLORS.footerGray),
    ],
  });

  // Off-white background (alternate content slides)
  pres.defineSlideMaster({
    title: "BCG_OFFWHITE",
    background: { color: COLORS.offWhite },
    objects: [
      makeFooterBar(COLORS.lightGray),
      makeFooterText(COLORS.footerGray),
      makeSlideNumber(COLORS.footerGray),
    ],
  });

  // BCG Green background (section dividers)
  pres.defineSlideMaster({
    title: "BCG_GREEN",
    background: { color: COLORS.bcgGreen },
    objects: [
      makeFooterText(COLORS.white),
      makeSlideNumber(COLORS.white),
    ],
  });
}

// ─── EXPORTS ─────────────────────────────────────────────────────

module.exports = { defineMasters, COLORS, FONTS, LAYOUT };
