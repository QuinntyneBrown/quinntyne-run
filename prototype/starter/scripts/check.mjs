// Opens every screen at every size and reports what a player could not see, read or press.
//   npm run check             all screens, all sizes, and a picture of each in .shots/
//   npm run check -- play     only the screen named "play"
import { mkdirSync } from 'node:fs';
import { open, withGame } from './lib/browser.mjs';

const SIZES = [
  ['phone-small', 320, 568], ['phone', 390, 844], ['phone-wide', 844, 390], ['phone-small-wide', 568, 320],
  ['tablet', 768, 1024], ['tablet-wide', 1024, 768], ['laptop', 1366, 768], ['desktop', 1920, 1080],
  ['desktop-large', 2560, 1440], ['ultrawide', 3440, 1440],
];
const only = process.argv[2];
mkdirSync('.shots', { recursive: true });
const problems = [];
let count = 0;

await withGame(async (browser, address) => {
  const queue = [...SIZES];
  await Promise.all(Array.from({ length: 3 }, async () => {
    for (let size; (size = queue.shift()); ) await one(size);
  }));

  async function one([name, width, height]) {
    const { page, errors } = await open(browser, address, { width, height }, width < 1100);
    await page.waitForFunction(() => window.prototype?.screens.length, null, { timeout: 10_000 });
    const screens = (await page.evaluate(() => window.prototype.screens)).filter((s) => !only || s === only);
    if (!screens.length) problems.push(`no screen named ${only}`);
    for (const screen of screens) {
      count++;
      await page.evaluate((s) => window.prototype.show(s), screen);
      await page.waitForTimeout(350);
      for (const what of await page.evaluate(audit)) problems.push(`${screen} at ${name} ${width}x${height}: ${what}`);
      await page.screenshot({ path: `.shots/${screen}-${name}.png` });
    }
    for (const e of errors) problems.push(`error at ${name}: ${e}`);
    await page.close();
  }
});

/** Runs in the page. */
function audit() {
  const found = [];
  const [w, h] = [innerWidth, innerHeight];
  const doc = document.documentElement;
  if (doc.scrollWidth > w + 1) found.push(`the page scrolls sideways (${doc.scrollWidth} px wide)`);
  const say = (el) => `"${(el.getAttribute('aria-label') || el.textContent || el.tagName).trim().replace(/\s+/g, ' ').slice(0, 40)}"`;
  const seen = (el) => el.checkVisibility({ opacityProperty: true, visibilityProperty: true }) && el.getBoundingClientRect().width > 0;
  const scrolls = (el) => {
    for (let p = el.parentElement; p; p = p.parentElement) if (/auto|scroll/.test(getComputedStyle(p).overflowY) && p.scrollHeight > p.clientHeight + 1) return true;
    return doc.scrollHeight > h + 1 && getComputedStyle(document.body).overflowY !== 'hidden';
  };
  const controls = [...document.querySelectorAll('button, a[href], input, select, [role=button]')].filter(seen);
  const texts = [...document.querySelectorAll('body *')].filter((el) => seen(el) && [...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim()));
  for (const el of new Set([...controls, ...texts])) {
    const r = el.getBoundingClientRect();
    if (r.left < -1 || r.right > w + 1 || ((r.top < -1 || r.bottom > h + 1) && !scrolls(el))) found.push(`${say(el)} is cut off by the edge`);
  }
  for (const el of controls) {
    const r = el.getBoundingClientRect();
    if (r.width < 44 || r.height < 44) found.push(`${say(el)} is too small to press (${Math.round(r.width)}x${Math.round(r.height)})`);
    const top = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2);
    if (top && !el.contains(top) && !top.contains(el)) found.push(`${say(el)} is covered by ${say(top)}`);
  }
  for (const el of texts) if (parseFloat(getComputedStyle(el).fontSize) < 12) found.push(`${say(el)} is under 12 px`);
  const boxes = texts.map((el) => {
    const range = document.createRange();
    range.selectNodeContents(el);
    return [el, range.getBoundingClientRect()];
  });
  boxes.forEach(([a, p], i) => {
    for (const [b, q] of boxes.slice(i + 1)) {
      if (a.contains(b) || b.contains(a)) continue;
      const x = Math.min(p.right, q.right) - Math.max(p.left, q.left);
      const y = Math.min(p.bottom, q.bottom) - Math.max(p.top, q.top);
      if (x > 3 && y > 3) found.push(`${say(a)} and ${say(b)} overlap`);
    }
  });
  return [...new Set(found)];
}

for (const p of problems) console.log(`- ${p}`);
console.log(problems.length ? `${problems.length} problems in ${count} views` : `All ${count} views are fine. Now look at the pictures in .shots/.`);
process.exit(problems.length ? 1 : 0);
