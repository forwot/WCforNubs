import puppeteer from 'puppeteer-core';

const CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const URL = 'http://localhost:4317/';
const wait = (ms) => new Promise((r) => setTimeout(r, ms));

const browser = await puppeteer.launch({
  executablePath: CHROME,
  headless: 'new',
  args: ['--no-sandbox', '--force-color-profile=srgb'],
});
const page = await browser.newPage();
await page.setViewport({ width: 1440, height: 1050, deviceScaleFactor: 1 });
await page.goto(URL, { waitUntil: 'networkidle0', timeout: 30000 });

const section = await page.$('#tactics-school');
await section.scrollIntoView();
await wait(600);

const board = await page.$('#tactics-school .aspect-\\[105\\/68\\]');
const box = await board.boundingBox();

// Locate the ball: smallest round magnet (the white ball is the smallest element).
// It contains the ⚽ emoji; find it by text content.
const ballHandle = await page.evaluateHandle(() => {
  const els = Array.from(document.querySelectorAll('#tactics-school .aspect-\\[105\\/68\\] div'));
  return els.find((e) => e.textContent === '⚽');
});

const ballRectBefore = await page.evaluate((el) => {
  const r = el.getBoundingClientRect();
  return { cx: r.x + r.width / 2, cy: r.y + r.height / 2 };
}, ballHandle);

// Drag the ball a meaningful distance.
const dx = 180, dy = -120;
await page.mouse.move(ballRectBefore.cx, ballRectBefore.cy);
await page.mouse.down();
for (let i = 1; i <= 12; i++) {
  await page.mouse.move(ballRectBefore.cx + (dx * i) / 12, ballRectBefore.cy + (dy * i) / 12);
  await wait(16);
}
await page.mouse.up();
await wait(700); // let the settle finish

// Ball center after settle
const ballRectAfter = await page.evaluate((el) => {
  const r = el.getBoundingClientRect();
  return { cx: r.x + r.width / 2, cy: r.y + r.height / 2 };
}, ballHandle);

// Passing-line origin: read the first <line> in the overlay svg (viewBox 0..100),
// convert its (x1,y1) to screen coords using the svg's client rect.
const lineOrigin = await page.evaluate(() => {
  const svg = document.querySelector('#tactics-school .aspect-\\[105\\/68\\] svg[viewBox="0 0 100 100"]');
  if (!svg) return null;
  const line = svg.querySelector('line');
  if (!line) return null;
  const r = svg.getBoundingClientRect();
  const x1 = parseFloat(line.getAttribute('x1'));
  const y1 = parseFloat(line.getAttribute('y1'));
  return { sx: r.x + (x1 / 100) * r.width, sy: r.y + (y1 / 100) * r.height };
});

const expectedCx = ballRectBefore.cx + dx;
const expectedCy = ballRectBefore.cy + dy;

console.log('ball before:', round(ballRectBefore));
console.log('ball after :', round(ballRectAfter));
console.log('expected   :', round({ cx: expectedCx, cy: expectedCy }));
console.log('line origin:', lineOrigin ? round({ cx: lineOrigin.sx, cy: lineOrigin.sy }) : 'NONE');
if (lineOrigin) {
  const d = Math.hypot(ballRectAfter.cx - lineOrigin.sx, ballRectAfter.cy - lineOrigin.sy);
  console.log('BALL<->LINE distance (px):', d.toFixed(1), d < 8 ? '✅ IN SYNC' : '❌ OUT OF SYNC');
}
const dExp = Math.hypot(ballRectAfter.cx - expectedCx, ballRectAfter.cy - expectedCy);
console.log('ball vs expected drop (px):', dExp.toFixed(1), dExp < 12 ? '✅ landed where dropped' : '❌ flew off');

await page.screenshot({ path: 'dragtest.png' });
await browser.close();

function round(o) { const r = {}; for (const k in o) r[k] = Math.round(o[k]); return r; }
