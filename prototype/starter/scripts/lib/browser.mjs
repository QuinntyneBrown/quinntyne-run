// Builds the game, serves it and opens real Chrome. Used by check.mjs and play.mjs.
import { execFileSync } from 'node:child_process';
import { chromium } from 'playwright-core';
import { preview } from 'vite';

/** Runs work(browser, address) and always cleans up. Set URL to try a running copy, such as https://__HOST__. */
export async function withGame(work) {
  let server;
  let address = process.env.URL;
  if (!address) {
    execFileSync('npm', ['run', '--silent', 'build', '--', '--logLevel', 'warn'], { stdio: 'inherit' });
    server = await preview({ preview: { port: 0, host: '127.0.0.1' }, logLevel: 'silent' });
    address = `http://127.0.0.1:${server.httpServer.address().port}/`;
  }
  const browser = await chromium.launch({ channel: 'chrome', args: ['--use-angle=metal', '--autoplay-policy=no-user-gesture-required'] });
  try {
    return await work(browser, address);
  } finally {
    await browser.close();
    server?.httpServer.close();
    server?.httpServer.closeAllConnections?.();
  }
}

/** Opens a page that records every error, so that a check can fail on it. */
export async function open(browser, address, size, touch = false) {
  const page = await browser.newPage({ viewport: size, hasTouch: touch });
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
  await page.goto(address);
  return { page, errors };
}
