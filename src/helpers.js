/**
 * BCG Slide Engine — Helper Utilities
 *
 * Icon rendering, color utilities, and text formatting helpers
 * for PptxGenJS slide generation.
 *
 * Usage:
 *   const { iconToBase64Png, makeTextRun, makeShadow } = require("./helpers");
 */

const React = require("react");
const ReactDOMServer = require("react-dom/server");
const sharp = require("sharp");

// ─── ICON RENDERING ──────────────────────────────────────────────

/**
 * Render a react-icons component to SVG string.
 * @param {Function} IconComponent - react-icons component (e.g., FaCheckCircle)
 * @param {string} color - 6-char hex without # (e.g., "00A651")
 * @param {number} size - render resolution (256+ for crisp output)
 */
function renderIconSvg(IconComponent, color = "000000", size = 256) {
  return ReactDOMServer.renderToStaticMarkup(
    React.createElement(IconComponent, { color: `#${color}`, size: String(size) })
  );
}

/**
 * Convert a react-icons component to base64 PNG for PptxGenJS.
 * @returns {Promise<string>} base64 data URI for slide.addImage({ data: ... })
 */
async function iconToBase64Png(IconComponent, color = "000000", size = 256) {
  const svg = renderIconSvg(IconComponent, color, size);
  const pngBuffer = await sharp(Buffer.from(svg)).png().toBuffer();
  return "image/png;base64," + pngBuffer.toString("base64");
}

// ─── TEXT HELPERS ─────────────────────────────────────────────────

/**
 * Create a text run object for PptxGenJS rich text arrays.
 * Saves boilerplate on repeated font/color/size specs.
 */
function makeTextRun(text, overrides = {}) {
  return {
    text,
    options: {
      fontFace: "Calibri",
      fontSize: 13,
      color: "4D4D4D",
      ...overrides,
    },
  };
}

/**
 * Create a bold text run.
 */
function makeBoldRun(text, overrides = {}) {
  return makeTextRun(text, { bold: true, ...overrides });
}

/**
 * Create a BCG Green accent text run.
 */
function makeGreenRun(text, overrides = {}) {
  return makeTextRun(text, { bold: true, color: "00A651", ...overrides });
}

/**
 * Create a warning/orange text run.
 */
function makeOrangeRun(text, overrides = {}) {
  return makeTextRun(text, { bold: true, color: "E8712B", ...overrides });
}

// ─── OPTION FACTORIES ────────────────────────────────────────────
// PptxGenJS mutates option objects in-place. ALWAYS use factory
// functions — never share a single object across multiple calls.

/**
 * Create a shadow option object. Fresh every time.
 */
function makeShadow(overrides = {}) {
  return {
    type: "outer",
    color: "000000",
    blur: 6,
    offset: 2,
    angle: 135,
    opacity: 0.15,
    ...overrides,
  };
}

/**
 * Create a card (filled rectangle) option object.
 */
function makeCard(x, y, w, h, fillColor = "F5F5F5", overrides = {}) {
  return {
    x, y, w, h,
    fill: { color: fillColor },
    ...overrides,
  };
}

/**
 * Create a green-bordered callout card.
 */
function makeGreenCallout(x, y, w, h) {
  return {
    x, y, w, h,
    fill: { color: "F5F5F5" },
    line: { color: "00A651", width: 2 },
  };
}

// ─── SOURCE CITATION ─────────────────────────────────────────────

/**
 * Add a source citation to the bottom-left of a slide.
 * @param {object} slide - PptxGenJS slide object
 * @param {string} sourceText - e.g., "Source: McKinsey; BCG Analysis"
 */
function addSource(slide, sourceText) {
  slide.addText(sourceText, {
    x: 0.5,
    y: 6.7,
    w: 10,
    h: 0.3,
    fontSize: 9,
    fontFace: "Calibri",
    italic: true,
    color: "999999",
  });
}

// ─── EXPORTS ─────────────────────────────────────────────────────

module.exports = {
  renderIconSvg,
  iconToBase64Png,
  makeTextRun,
  makeBoldRun,
  makeGreenRun,
  makeOrangeRun,
  makeShadow,
  makeCard,
  makeGreenCallout,
  addSource,
};
