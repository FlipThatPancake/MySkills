// Setup → navigation and motion → keyboard → narrow and reduced motion.
import assert from 'node:assert/strict';
import { mkdtemp, mkdir } from 'node:fs/promises';
import { createRequire } from 'node:module';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const require = createRequire(import.meta.url);
let chromium;
try {
  ({ chromium } = require('playwright-core'));
} catch (error) {
  if (error.code !== 'MODULE_NOT_FOUND') throw error;
  throw new Error('Install playwright-core where Node can resolve it, or set NODE_PATH to its node_modules directory.');
}

const output = process.argv[2] ?? await mkdtemp(join(tmpdir(), 'sidebar-check-'));
await mkdir(output, { recursive: true });
const browser = await chromium.launch({
  channel: process.env.CHROME_PATH ? undefined : 'chrome',
  executablePath: process.env.CHROME_PATH,
});
const demo = new URL('../assets/demo.html', import.meta.url).href;
const page = await browser.newPage({ viewport: { width: 1040, height: 760 } });
page.setDefaultTimeout(6000);
const errors = [];
page.on('pageerror', error => errors.push(error.message));

async function expectCurrent(hash) {
  await page.waitForFunction(expected => {
    const current = document.querySelectorAll('[data-section-rail] [aria-current="location"]');
    return current.length === 1 && current[0].hash === expected;
  }, hash);
}

async function capture(name) {
  const sidebar = page.getByRole('navigation', { name: 'Field guide sections' });
  await sidebar.screenshot({ path: resolve(output, name) });
}

async function navigate(hash) {
  await page.locator(`a[href="${hash}"]`).click();
  await expectCurrent(hash);
  assert.equal(new URL(page.url()).hash, hash);
}

try {
  await page.goto(`${demo}#map`);
  await expectCurrent('#map');
  await page.waitForSelector('[data-section-rail][data-live]');
  const positions = () => page.locator('.section-rail__links a').evaluateAll(
    links => links.map(link => link.getBoundingClientRect().toJSON()),
  );
  const before = await positions();
  await navigate('#weather');
  const motion = await (await page.waitForFunction(() => {
    const current = document.querySelector('[aria-current="location"]');
    const list = current.closest('ul');
    const row = current.closest('li');
    const animations = list.getAnimations({ subtree: true });
    const transition = (element, property) => animations.find(
      animation => animation.effect.target === element && animation.transitionProperty === property,
    );
    const trunk = transition(list, 'clip-path');
    const elbow = transition(row, 'clip-path');
    const dot = transition(current, 'opacity');
    const pop = transition(current, 'transform');
    if (!trunk || !elbow || !dot || !pop) return null;

    const beats = [trunk, elbow, dot, pop];
    const timings = beats.map(({ effect }) => {
      const { delay, duration } = effect.getTiming();
      return [delay, duration];
    });
    for (const beat of beats) beat.pause();
    const frames = [0, 80, 240, 360].map(time => {
      for (const beat of beats) beat.currentTime = time;
      const trunkStyle = getComputedStyle(list, '::after');
      const elbowStyle = getComputedStyle(row, '::after');
      return {
        trunk: parseFloat(trunkStyle.clipPath.split(' ')[2]),
        elbow: parseFloat(elbowStyle.clipPath.split(' ')[1]) || 0,
        dot: Number(getComputedStyle(current, '::before').opacity),
      };
    });
    for (const beat of beats) beat.finish();
    return { timings, frames, easing: getComputedStyle(list, '::after').transitionTimingFunction };
  })).jsonValue();
  assert.deepEqual(motion.timings, [[0, 300], [160, 220], [320, 100], [320, 260]]);
  assert.equal(motion.easing, 'cubic-bezier(0.23, 1, 0.32, 1)');
  const [rest, drawing, bending, landing] = motion.frames;
  assert.ok(rest.trunk > drawing.trunk && drawing.trunk > bending.trunk, 'The vertical stroke should reveal progressively');
  assert.equal(drawing.elbow, 100, 'The elbow should wait for the trunk');
  assert.ok(bending.elbow > 0 && bending.elbow < 100, 'The elbow should reveal progressively');
  assert.equal(bending.dot, 0, 'The dot should wait for the elbow');
  assert.ok(landing.dot > 0 && landing.dot < 1, 'The dot should be entering');
  assert.deepEqual(await positions(), before, 'Anchor boxes should stay fixed as the active state changes');
  await capture('01-first-group.png');

  await navigate('#crossings');
  await page.waitForFunction(() =>
    !document.querySelector('nav').getAnimations({ subtree: true }).length);
  const geometry = await page.locator('[aria-current="location"]').evaluate(link => {
    const list = link.closest('ul');
    const style = getComputedStyle(list, '::after');
    const clippedBottom = parseFloat(style.clipPath.split(' ')[2]);
    const trunkEnd = list.getBoundingClientRect().bottom - list.offsetHeight * clippedBottom / 100;
    const elbowStart = link.getBoundingClientRect().top + parseFloat(getComputedStyle(link, '::after').top);
    return {
      gap: Math.abs(trunkEnd - elbowStart),
      elbow: getComputedStyle(link.closest('li'), '::after').clipPath,
      dot: Number(getComputedStyle(link, '::before').opacity),
      inactive: document.querySelector('.section-rail__links').style.getPropertyValue('--rail-reach'),
    };
  });
  assert.ok(geometry.gap <= 2, `Trunk should meet the elbow, gap was ${geometry.gap}px`);
  assert.equal(geometry.elbow, 'inset(0px)');
  assert.equal(geometry.dot, 1);
  assert.equal(geometry.inactive, '0');
  await capture('02-second-group.png');
  const rail = await page.locator('[data-section-rail]').boundingBox();
  assert.ok(Math.abs(rail.y + rail.height / 2 - 380) < 2, 'The compact rail should be vertically centered');
  assert.ok(rail.height < 300, 'The grouped sidebar should stay compact');
  await page.screenshot({ path: resolve(output, '04-desktop-layout.png') });

  await page.evaluate(() => scrollTo(0, 0));
  await expectCurrent('#overview');
  await page.evaluate(() => scrollTo(0, document.documentElement.scrollHeight));
  await expectCurrent('#return');

  await page.goto(demo);
  await page.keyboard.press('Tab');
  const first = page.locator('a[href="#overview"]');
  assert.ok(await first.evaluate(link => link.matches(':focus-visible')));
  await page.keyboard.press('Tab');
  await page.keyboard.press('Enter');
  await expectCurrent('#map');
  assert.equal(new URL(page.url()).hash, '#map');
  await page.goBack();
  await expectCurrent('#overview');

  await page.setViewportSize({ width: 360, height: 760 });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto(demo);
  assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
  await navigate('#crossings');
  const reduced = await page.locator('[aria-current="location"]').evaluate(link => ({
    dot: Number(getComputedStyle(link, '::before').opacity),
    animationCount: document.querySelector('nav').getAnimations({ subtree: true }).length,
  }));
  assert.deepEqual(reduced, { dot: 1, animationCount: 0 });
  await page.evaluate(() => scrollTo(0, 0));
  await expectCurrent('#overview');
  await capture('03-narrow-reduced.png');

  assert.deepEqual(errors, [], 'The demo should run without uncaught browser errors');
  console.log(`Sidebar checks passed. Screenshots: ${pathToFileURL(resolve(output)).pathname}`);
} finally {
  await browser.close();
}
