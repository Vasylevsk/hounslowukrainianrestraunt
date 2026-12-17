import { mkdir, writeFile } from 'node:fs/promises';
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import puppeteer from 'puppeteer';

import { defaultDrinksIntro, defaultDrinksMenu, sortDrinksCategories } from '../src/constants/drinksMenu.js';
import {
  defaultBreakfastBadge,
  defaultBreakfastIntro,
  defaultBreakfastMenu,
  defaultFullMenu,
  defaultMenuIntro,
  sortBreakfastCategories,
  sortMenuCategories,
} from '../src/constants/siteDefaults.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const OUT_DIR = path.join(ROOT, 'public', 'downloads');
const OUT_PDF = path.join(OUT_DIR, 'Prosperity-Menu.pdf');
const OUT_HTML = path.join(OUT_DIR, 'Prosperity-Menu.html');

const COMPACT_CATEGORIES = new Set(['Sides', 'Sauces', 'Tea', 'Coffee & Hot Chocolate', 'Beer', 'Soft Drinks']);

const RESTAURANT = {
  name: 'Prosperity Ukrainian Restaurant',
  tagline: 'where every dish has a soul',
  address: '59 York Street, Twickenham, TW1 3LP',
  phone: '020 4568 0606',
  phoneAlt: '07853 514567',
  web: 'prosperityua.uk',
};

function esc(text) {
  return String(text ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function loadAssetDataUri(relativePath, mime) {
  const buf = readFileSync(path.join(ROOT, relativePath));
  return `data:${mime};base64,${buf.toString('base64')}`;
}

function lineRow(name, price, className = 'row') {
  if (!price) {
    return `<div class="${className} ${className}--name-only"><span class="row-name">${esc(name)}</span></div>`;
  }
  return `<div class="${className}">
    <span class="row-name">${esc(name)}</span>
    <span class="row-dots" aria-hidden="true"></span>
    <span class="row-price">${esc(price)}</span>
  </div>`;
}

function renderFoodItem(item) {
  const hasVariants = Array.isArray(item.variants) && item.variants.length > 0;
  const hasPrice = Boolean(item.price && String(item.price).trim());

  const head =
    hasPrice && !hasVariants
      ? lineRow(item.name, item.price, 'row row--item')
      : `<div class="row row--item row--name-only"><span class="row-name row-name--title">${esc(item.name)}</span></div>`;

  const desc = item.description ? `<p class="item-desc">${esc(item.description)}</p>` : '';

  const variants = hasVariants
    ? `<ul class="variant-list">${item.variants
        .map((v) => `<li>${lineRow(v.name, v.price, 'row row--variant')}</li>`)
        .join('')}</ul>`
    : '';

  return `<article class="item">${head}${desc}${variants}</article>`;
}

function renderCategory(category) {
  const compact = COMPACT_CATEGORIES.has(category.title);
  return `<section class="category">
    <div class="cat-head">
      <h2 class="cat-title">${esc(category.title)}</h2>
      <span class="cat-accent" aria-hidden="true"></span>
    </div>
    <div class="items${compact ? ' items--compact' : ''}">
      ${category.items.map(renderFoodItem).join('')}
    </div>
  </section>`;
}

function renderFoodPart(title, eyebrow, intro, categories, extraClass = '', badge = '') {
  const badgeHtml = badge
    ? `<span class="pill">${esc(badge)}</span>`
    : '';

  return `<section class="menu-part ${extraClass}">
    <header class="section-head">
      <p class="eyebrow">${esc(eyebrow)}</p>
      <img class="spoon" src="${ASSETS.spoon}" width="40" height="10" alt="" aria-hidden="true" />
      <h1 class="section-title">${esc(title)}</h1>
      ${badgeHtml}
      ${intro ? `<p class="section-intro">${esc(intro)}</p>` : ''}
    </header>
    ${categories.map(renderCategory).join('')}
  </section>`;
}

function renderDrinksCategory(category) {
  const hasCols = Array.isArray(category.columns) && category.columns.length > 0;
  const colCount = hasCols ? category.columns.length : 1;
  const compact = COMPACT_CATEGORIES.has(category.title);

  if (hasCols) {
    const head = `<div class="drinks-grid drinks-grid--head" style="--cols:${colCount}">
      <span class="drinks-col-label drinks-col-label--item"></span>
      ${category.columns.map((c) => `<span class="drinks-col-label">${esc(c)}</span>`).join('')}
    </div>`;

    const rows = category.items
      .map((item) => {
        const detail = item.detail ? `<span class="drink-detail">${esc(item.detail)}</span>` : '';
        const prices = category.columns
          .map((_, i) => `<span class="drinks-price">${esc(item.prices?.[i] || '')}</span>`)
          .join('');
        return `<div class="drinks-grid drinks-grid--row" style="--cols:${colCount}">
          <div class="drinks-item-cell">
            <span class="drink-name">${esc(item.name)}</span>
            ${detail}
          </div>
          ${prices}
        </div>`;
      })
      .join('');

    return `<section class="category category--drinks">
      <div class="cat-head">
        <h2 class="cat-title">${esc(category.title)}</h2>
        <span class="cat-accent" aria-hidden="true"></span>
      </div>
      <div class="drinks-table">${head}${rows}</div>
    </section>`;
  }

  return `<section class="category category--drinks">
    <div class="cat-head">
      <h2 class="cat-title">${esc(category.title)}</h2>
      <span class="cat-accent" aria-hidden="true"></span>
    </div>
    <div class="items${compact ? ' items--compact' : ''}">
      ${category.items
        .map((item) => {
          const detail = item.detail ? `<span class="drink-detail">${esc(item.detail)}</span>` : '';
          return `<article class="item item--drink">
            ${lineRow(item.name, item.price, 'row row--item')}
            ${detail ? `<p class="item-desc item-desc--inline">${detail}</p>` : ''}
          </article>`;
        })
        .join('')}
    </div>
  </section>`;
}

function styles() {
  return `
    @page { size: A4; margin: 0; }
    * { box-sizing: border-box; }

    html, body {
      margin: 0;
      padding: 0;
      background: #0C0C0C;
      color: #fff;
      -webkit-print-color-adjust: exact;
      print-color-adjust: exact;
    }

    body {
      font-family: 'Open Sans', sans-serif;
      font-size: 9.5pt;
      line-height: 1.5;
    }

    .sheet { background: #0C0C0C; }

    /* Cover */
    .cover {
      position: relative;
      min-height: 297mm;
      padding: 22mm 20mm;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      text-align: center;
      overflow: hidden;
      page-break-after: always;
    }

    .cover-glow {
      position: absolute;
      inset: 0;
      background:
        radial-gradient(ellipse 80% 55% at 50% 18%, rgba(220, 202, 135, 0.14) 0%, transparent 62%),
        radial-gradient(ellipse 60% 40% at 50% 100%, rgba(220, 202, 135, 0.06) 0%, transparent 55%);
      pointer-events: none;
    }

    .cover-frame {
      position: relative;
      z-index: 1;
      width: 100%;
      max-width: 150mm;
      padding: 14mm 12mm;
      border: 1px solid rgba(220, 202, 135, 0.28);
      background: linear-gradient(180deg, rgba(255,255,255,0.03) 0%, rgba(0,0,0,0.2) 100%);
      box-shadow: 0 24px 60px rgba(0, 0, 0, 0.45);
    }

    .cover-logo {
      width: 52px;
      height: 52px;
      object-fit: contain;
      margin: 0 auto 6mm;
      opacity: 0.95;
    }

    .cover-brand {
      font-family: 'Cormorant Upright', serif;
      font-size: 34pt;
      font-weight: 700;
      letter-spacing: 0.14em;
      text-transform: uppercase;
      color: #DCCA87;
      margin: 0 0 2mm;
      line-height: 1.1;
    }

    .cover-type {
      font-family: 'Cormorant Upright', serif;
      font-size: 13pt;
      letter-spacing: 0.18em;
      text-transform: uppercase;
      color: rgba(255, 255, 255, 0.82);
      margin: 0 0 4mm;
    }

    .cover-tagline {
      font-family: 'Open Sans', sans-serif;
      font-size: 10pt;
      letter-spacing: 0.06em;
      color: #AAAAAA;
      margin: 0 0 8mm;
      font-style: italic;
      text-transform: lowercase;
    }

    .cover-rule {
      width: 42mm;
      height: 1px;
      margin: 0 auto 8mm;
      background: linear-gradient(90deg, transparent, rgba(220, 202, 135, 0.75), transparent);
    }

    .cover-meta {
      font-size: 9pt;
      color: #AAAAAA;
      line-height: 1.75;
      letter-spacing: 0.03em;
      margin: 0;
    }

    .cover-meta strong { color: #DCCA87; font-weight: 600; }

    /* Sections */
    .menu-part {
      padding: 14mm 18mm 10mm;
      page-break-before: always;
    }

    .menu-part:first-of-type { page-break-before: auto; }

    .section-head {
      text-align: center;
      margin-bottom: 10mm;
      page-break-after: avoid;
    }

    .eyebrow {
      font-family: 'Cormorant Upright', serif;
      font-size: 13pt;
      font-weight: 700;
      letter-spacing: 0.08em;
      text-transform: capitalize;
      color: #fff;
      margin: 0 0 2mm;
    }

    .spoon {
      display: block;
      margin: 0 auto 3mm;
    }

    .section-title {
      font-family: 'Cormorant Upright', serif;
      font-size: 28pt;
      font-weight: 700;
      letter-spacing: 0.06em;
      color: #DCCA87;
      margin: 0 0 3mm;
      line-height: 1.15;
    }

    .pill {
      display: inline-block;
      margin: 0 0 4mm;
      padding: 1.2mm 4mm;
      border: 1px solid rgba(220, 202, 135, 0.45);
      border-radius: 999px;
      background: rgba(220, 202, 135, 0.08);
      font-size: 7.5pt;
      font-weight: 600;
      letter-spacing: 0.16em;
      text-transform: uppercase;
      color: #DCCA87;
    }

    .section-intro {
      max-width: 130mm;
      margin: 0 auto;
      color: #AAAAAA;
      font-size: 9pt;
      line-height: 1.65;
      letter-spacing: 0.02em;
    }

    /* Categories */
    .category {
      margin-bottom: 9mm;
      break-inside: avoid-page;
    }

    .cat-head {
      display: flex;
      align-items: flex-end;
      gap: 4mm;
      margin-bottom: 4mm;
      page-break-after: avoid;
    }

    .cat-title {
      font-family: 'Cormorant Upright', serif;
      font-size: 18pt;
      font-weight: 600;
      letter-spacing: 0.04em;
      color: #fff;
      margin: 0;
      line-height: 1.15;
    }

    .cat-accent {
      flex: 1;
      max-width: 42mm;
      height: 1px;
      margin-bottom: 1.5mm;
      background: linear-gradient(90deg, rgba(220, 202, 135, 0.55), transparent);
      transform: skewX(-35deg);
    }

    .items {
      display: flex;
      flex-direction: column;
      gap: 3.5mm;
    }

    .items--compact {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 2.5mm 8mm;
    }

    .item {
      break-inside: avoid-page;
      padding-bottom: 1mm;
    }

    .item--drink .item-desc--inline {
      margin-top: -1mm;
      padding-left: 0;
    }

    .row {
      display: flex;
      align-items: baseline;
      gap: 2mm;
      width: 100%;
    }

    .row-name {
      font-weight: 600;
      color: #DCCA87;
      letter-spacing: 0.02em;
      line-height: 1.35;
    }

    .row-name--title { font-size: 10pt; }

    .row--item .row-name { font-size: 10pt; }
    .row--variant .row-name {
      font-size: 8.5pt;
      font-weight: 400;
      color: #AAAAAA;
    }

    .row--variant .row-price {
      font-size: 8.5pt;
      color: #DCCA87;
    }

    .row-dots {
      flex: 1;
      min-width: 6mm;
      border-bottom: 1px dotted rgba(220, 202, 135, 0.22);
      transform: translateY(-1px);
    }

    .row-price {
      font-weight: 700;
      color: #DCCA87;
      white-space: nowrap;
      font-size: 10pt;
      letter-spacing: 0.03em;
    }

    .item-desc {
      margin: 1mm 0 0;
      padding-left: 0;
      color: #AAAAAA;
      font-size: 8.5pt;
      line-height: 1.55;
      letter-spacing: 0.02em;
    }

    .variant-list {
      list-style: none;
      margin: 1.5mm 0 0;
      padding: 0;
      display: flex;
      flex-direction: column;
      gap: 1mm;
    }

    /* Drinks table */
    .drinks-table { margin-top: 1mm; }

    .drinks-grid {
      display: grid;
      grid-template-columns: 1fr repeat(var(--cols), 16mm);
      gap: 2mm 4mm;
      align-items: start;
    }

    .drinks-grid--head {
      padding-bottom: 2mm;
      margin-bottom: 1mm;
      border-bottom: 1px solid rgba(220, 202, 135, 0.22);
    }

    .drinks-grid--row {
      padding: 2mm 0;
      border-bottom: 1px solid rgba(220, 202, 135, 0.08);
    }

    .drinks-grid--row:last-child { border-bottom: none; }

    .drinks-col-label {
      font-size: 7pt;
      font-weight: 600;
      letter-spacing: 0.12em;
      text-transform: uppercase;
      color: rgba(220, 202, 135, 0.65);
      text-align: right;
    }

    .drinks-col-label--item { visibility: hidden; }

    .drinks-item-cell { min-width: 0; }

    .drink-name {
      display: block;
      font-weight: 600;
      color: #DCCA87;
      font-size: 9.5pt;
      line-height: 1.35;
    }

    .drink-detail {
      display: block;
      margin-top: 0.5mm;
      font-size: 8pt;
      color: #AAAAAA;
    }

    .drinks-price {
      text-align: right;
      font-weight: 700;
      color: #DCCA87;
      font-size: 9.5pt;
      white-space: nowrap;
    }

    .footer {
      margin: 8mm 18mm 14mm;
      padding-top: 4mm;
      border-top: 1px solid rgba(220, 202, 135, 0.18);
      text-align: center;
      font-size: 7.5pt;
      color: rgba(170, 170, 170, 0.85);
      letter-spacing: 0.04em;
      line-height: 1.6;
    }

    .footer-brand {
      display: block;
      margin-bottom: 1mm;
      font-family: 'Cormorant Upright', serif;
      font-size: 10pt;
      letter-spacing: 0.12em;
      color: #DCCA87;
    }
  `;
}

let ASSETS = {};

function buildHtml() {
  ASSETS = {
    spoon: loadAssetDataUri('src/assets/spoon.svg', 'image/svg+xml'),
    logo: loadAssetDataUri('src/assets/logo.png', 'image/png'),
  };

  const food = sortMenuCategories(defaultFullMenu);
  const breakfast = sortBreakfastCategories(defaultBreakfastMenu);
  const drinks = sortDrinksCategories(defaultDrinksMenu);

  const generated = new Date().toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

  const drinksHtml = `<section class="menu-part menu-part--drinks">
    <header class="section-head">
      <p class="eyebrow">Bar</p>
      <img class="spoon" src="${ASSETS.spoon}" width="40" height="10" alt="" aria-hidden="true" />
      <h1 class="section-title">Drinks</h1>
      <p class="section-intro">${esc(defaultDrinksIntro)}</p>
    </header>
    ${drinks.map(renderDrinksCategory).join('')}
  </section>`;

  return `<!DOCTYPE html>
<html lang="en-GB">
<head>
  <meta charset="utf-8" />
  <title>${esc(RESTAURANT.name)} — Menu</title>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Cormorant+Upright:wght@400;500;600;700&family=Open+Sans:wght@400;600;700&display=swap" rel="stylesheet" />
  <style>${styles()}</style>
</head>
<body>
  <div class="sheet">
    <section class="cover">
      <div class="cover-glow" aria-hidden="true"></div>
      <div class="cover-frame">
        <img class="cover-logo" src="${ASSETS.logo}" alt="" />
        <h1 class="cover-brand">Prosperity</h1>
        <p class="cover-type">Ukrainian Restaurant</p>
        <p class="cover-tagline">${esc(RESTAURANT.tagline)}</p>
        <div class="cover-rule" aria-hidden="true"></div>
        <p class="cover-meta">
          <strong>${esc(RESTAURANT.address)}</strong><br />
          ${esc(RESTAURANT.phone)} · ${esc(RESTAURANT.phoneAlt)}<br />
          ${esc(RESTAURANT.web)}
        </p>
      </div>
    </section>

    ${renderFoodPart('Food Menu', 'Our Menu', defaultMenuIntro, food, 'menu-part--food')}

    ${renderFoodPart(
      'Breakfast',
      'Morning',
      defaultBreakfastIntro,
      breakfast,
      'menu-part--breakfast',
      defaultBreakfastBadge
    )}

    ${drinksHtml}

    <footer class="footer">
      <span class="footer-brand">PROSPERITY</span>
      All prices in GBP · ${esc(generated)} · Subject to change. Ask our team about daily specials and allergens.
    </footer>
  </div>
</body>
</html>`;
}

async function main() {
  const html = buildHtml();
  await mkdir(OUT_DIR, { recursive: true });
  await writeFile(OUT_HTML, html, 'utf8');

  const browser = await puppeteer.launch({ headless: 'new' });
  try {
    const page = await browser.newPage();
    await page.setContent(html, { waitUntil: 'networkidle0', timeout: 60000 });
    await page.evaluate(() => document.fonts.ready);
    await page.pdf({
      path: OUT_PDF,
      format: 'A4',
      printBackground: true,
      preferCSSPageSize: true,
      margin: { top: 0, right: 0, bottom: 0, left: 0 },
    });
  } finally {
    await browser.close();
  }

  console.log(`PDF: ${OUT_PDF}`);
  console.log(`HTML preview: ${OUT_HTML}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
