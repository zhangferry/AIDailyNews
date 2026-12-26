import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';
import { runInNewContext } from 'node:vm';

const component = await readFile(new URL('../../src/components/AdSlot.astro', import.meta.url), 'utf8');
const [, script] = component.match(/<script\b[^>]*>([\s\S]*?)<\/script>/);

const runtimeSource = await readFile(new URL("../../src/components/AdRuntime.astro", import.meta.url), "utf8");
const [, runtime] = runtimeSource.match(/<script\b[^>]*>([\s\S]*?)<\/script>/);
function loadRuntime(window) {
  const document = {
    querySelector: () => ({ content: "ca-pub-1404623154743926" }),
    createElement: () => new EventTarget(),
    head: { appendChild() {} },
  };
  runInNewContext(runtime, { window, document, navigator: { userAgent: "Chrome", doNotTrack: "1" } });
}

function renderPage(desktop, reject = false) {
  const events = new EventTarget();
  const media = Object.assign(new EventTarget(), { matches: desktop });
  const requests = [];
  const timers = [];
  const rail = {
    style: { removeProperty() {}, setProperty: (_, value) => { rail.space = value; } },
    classList: { remove() {}, toggle: (_, value) => { rail.scrolls = value; } },
  };
  const window = Object.assign(new EventTarget(), {
    innerHeight: 720,
    matchMedia: () => media,
    adsbygoogle: { push() { requests.push(current); if (reject) throw new Error("no ad"); } },
  });
  loadRuntime(window);
  let current;
  function render(name) {
    const template = { content: {}, replaceWith(content) {
      assert.equal(content, template.content);
      current = name;
      slot.template = null;
    } };
    const slot = {
      template, offsetHeight: 0, hidden: name === 'sidebar', style: {}, dataset: {}, isConnected: true,
      parentElement: name === 'sidebar' ? rail : {},
      hasAttribute: attr => attr === 'data-sidebar' && name === 'sidebar',
      querySelector: selector => selector === 'template' ? slot.template : null,
    };
    const document = Object.assign(events, { currentScript: { closest: () => slot } });
    runInNewContext(script, {
      window, document, setTimeout: fn => timers.push(fn),
      getComputedStyle: () => ({ top: '125px' }),
      ResizeObserver: class {
        constructor(callback) { this.observe = () => { slot.resize = callback; }; }
        disconnect() { slot.resize = undefined; }
      },
    });
    return slot;
  }
  const footer = render('footer');
  const sidebar = render('sidebar');
  return { requests, timers, footer, sidebar, events, rail, resize(matches) {
    media.matches = matches;
    media.dispatchEvent(new Event('change'));
  } };
}

test('desktop requests two independent units, with the footer still present', () => {
  const { requests, sidebar, footer } = renderPage(true);
  assert.deepEqual(requests, ['footer', 'sidebar']);
  assert.ok(!sidebar.hidden && !footer.hidden);
});

test('narrow and touch layouts leave the sidebar inert and only request the footer', () => {
  const { requests, sidebar } = renderPage(false);
  assert.deepEqual(requests, ['footer']);
  assert.ok(sidebar.hidden && sidebar.template);
});

test('crossing the breakpoint never re-requests an existing unit', () => {
  for (const desktop of [false, true]) {
    const { sidebar, requests, resize } = renderPage(desktop);
    for (const wide of [true, false, true]) {
      resize(wide);
      assert.equal(sidebar.hidden, !wide);
    }
    assert.deepEqual(requests, ['footer', 'sidebar']);
  }
});

test('Astro navigation detaches the old sidebar before a new page loads', () => {
  const { events, resize, requests } = renderPage(false);
  events.dispatchEvent(new Event('astro:before-swap'));
  resize(true);
  assert.deepEqual(requests, ['footer']);
});

test('neither slot is permanently hidden while waiting for a late fill', () => {
  const { timers, sidebar, footer } = renderPage(true);
  for (const fire of timers) fire();
  for (const slot of [footer, sidebar]) {
    assert.notEqual(slot.style.display, 'none');
    assert.equal(slot.hidden, false);
  }
});

test('a changing creative releases sticky positioning only while it is too tall', () => {
  const { sidebar, rail, requests } = renderPage(true);
  for (const [height, scrolls] of [[196, false], [646, true], [246, false], [0, false]]) {
    sidebar.offsetHeight = height;
    sidebar.resize();
    assert.equal(rail.scrolls, scrolls);
    if (!scrolls) assert.ok(Number.parseFloat(rail.space) >= 180);
  }
  assert.deepEqual(requests, ['footer', 'sidebar']);
});

test('a failed ad request does not break the other placement or retry on resize', () => {
  const { requests, resize } = renderPage(true, true);
  resize(false);
  resize(true);
  assert.deepEqual(requests, ['footer', 'sidebar']);
});

test('the remote font stylesheet does not block the inline ad requests', async () => {
  const head = await readFile(new URL('../../src/components/BaseHead.astro', import.meta.url), 'utf8');
  const font = head.match(/<link[^>]*fonts\.googleapis\.com\/css[^>]*>/)?.[0];
  assert.ok(font);
  assert.match(font, /media="print"/);
  assert.match(font, /onload="[^"]*media='all'/);
});
