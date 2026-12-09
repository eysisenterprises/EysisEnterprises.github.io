import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { sceneForWidth } from '../src/content.js';

const pages = {
  '/': readFileSync(new URL('../index.html', import.meta.url), 'utf8'),
};

test('scene selection respects the original phone and tablet boundaries', () => {
  assert.equal(sceneForWidth(320), 'PHP6Gm7o6Xu4ObTR');
  assert.equal(sceneForWidth(809), 'PHP6Gm7o6Xu4ObTR');
  assert.equal(sceneForWidth(810), 'jm2f-1D-xUTZN6UB');
  assert.equal(sceneForWidth(1199), 'jm2f-1D-xUTZN6UB');
  assert.equal(sceneForWidth(1200), 'QzFYO-pwcQCbiF9t');
});

test('the homepage contains only the intro and about sections', () => {
  const sections = [...pages['/'].matchAll(/<section\b[^>]*>/g)];
  assert.deepEqual(sections.map(([tag]) => tag.match(/\bid="([^"]+)"/)?.[1]), ['home', 'about']);
  assert.doesNotMatch(pages['/'], /href="(?:\/work\.html|\/project\.html|#work)|Explore my work/);
});

test('all pages and navigation targets resolve', () => {
  const origin = 'https://portfolio.test';
  for (const [path, html] of Object.entries(pages)) {
    for (const [, href] of html.matchAll(/<a\b[^>]*\bhref="([^"]+)"/g)) {
      const target = new URL(href, origin + path);
      if (target.origin !== origin) continue;
      const destination = pages[target.pathname];
      assert.ok(destination, `Broken page: ${href} from ${path}`);
      if (target.hash) {
        assert.ok(destination.includes(`id="${target.hash.slice(1)}"`), `Broken anchor: ${href} from ${path}`);
      }
    }
    assert.ok(!html.includes('Designer &amp; creative developer'));
  }
});

test('the homepage links to the supplied WhatsApp URL and omits the old contact section', () => {
  const expected = 'https://api.whatsapp.com/send/?phone=8208281011&text&type=phone_number&app_absent=0';
  for (const path of Object.keys(pages)) {
    const html = pages[path];
    const iconLink = html.match(/<a class="whatsapp-link"[^>]*href="([^"]+)"[^>]*aria-label="Chat on WhatsApp"/);
    assert.equal(iconLink?.[1].replaceAll('&amp;', '&'), expected, path);
    assert.doesNotMatch(html, /mailto:|copy-email|contact-title/);
  }
});
