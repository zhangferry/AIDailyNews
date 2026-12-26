import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import { runInNewContext } from "node:vm";

const src = await readFile(new URL("../../src/components/AdRuntime.astro", import.meta.url), "utf8");
const [, code] = src.match(/<script\b[^>]*>([\s\S]*?)<\/script>/);

function setup(userAgent = "Mozilla/5.0 (Windows NT 10.0) Chrome/154.0.0.0 Safari/537.36", optOut = false) {
  const document = Object.assign(new EventTarget(), {
    head: { appendChild: s => scripts.push(s) },
    createElement: () => new EventTarget(),
    querySelector: () => ({ content: "ca-pub-1404623154743926" }),
    visibilityState: "visible",
  });
  const scripts = [], metrics = [], timers = new Set(), requests = [];
  const window = Object.assign(new EventTarget(), {
    adsbygoogle: { push: () => requests.push(1) },
  });
  const context = {
    document, window, console: { warn() {} }, navigator: { userAgent, globalPrivacyControl: optOut },
    setTimeout: cb => { timers.add(cb); return cb; }, clearTimeout: cb => timers.delete(cb),
    fetch: (url, options) => { metrics.push({ url, options }); return Promise.resolve(); },
    MutationObserver: class {
      constructor(cb) { this.cb = cb; }
      observe(ins) { this.ins = ins; ins.change = this.cb; }
      disconnect() { this.ins.change = null; }
    },
    IntersectionObserver: class {
      constructor(cb) { this.cb = cb; }
      observe(ins) { this.ins = ins; ins.see = () => this.cb([{isIntersecting:true, intersectionRect:{width:320,height:50}}]); }
      disconnect() { this.ins.see = null; }
    },
  };
  const run = () => runInNewContext(code, context);
  const mount = () => {
    const ins = { getAttribute: () => ins.status, isConnected: true };
    const slot = { dataset: {placement:"home-bottom"}, querySelector: () => ins };
    window.publisherAds?.request(slot);
    return { ins, slot };
  };
  run();
  return { scripts, requests, window, document, metrics, mount, run, timers,
    events: () => metrics.map(m => m.url.split("/").pop().replace(".txt","")) };
}

test("the loader is scoped to content pages and keeps publisher verification in the shared head", async () => {
  const head = await readFile(new URL("../../src/components/BaseHead.astro", import.meta.url), "utf8");
  assert.match(head, /name="google-adsense-account"/);
  assert.doesNotMatch(head, /adsbygoogle\.js|<AdRuntime/);
  const article = await readFile(new URL("../../src/components/DailyBrief.astro", import.meta.url), "utf8");
  assert.match(article, /<AdRuntime/);
});

test("declared automated clients skip both requests and metrics, including on rerun", () => {
  for (const ua of ["YisouSpider","Mozilla/5.0 (compatible; Bytespider; test)", "meta-webindexer/1.1","Baiduspider-render/2.0"]) {
    const c = setup(ua); c.mount(); c.run(); c.mount();
    assert.deepEqual([c.requests.length,c.scripts.length,c.metrics.length],[0,0,0]);
  }
});
test("normal desktops and Google ad crawlers load the official asynchronous script once", () => {
  for (const ua of [undefined,"Mediapartners-Google","Googlebot/2.1","Google-Display-Ads-Bot"]) {
    const c = setup(ua); c.run();
    assert.equal(c.scripts.length,1);
    assert.equal(c.scripts[0].async,true);
    assert.equal(c.scripts[0].crossOrigin,"anonymous");
    assert.equal(c.scripts[0].src,"https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-1404623154743926");
    const {slot}=c.mount(); c.window.publisherAds.request(slot);
    assert.equal(c.requests.length,1);
  }
});
test("each state uses a fixed same-origin counter without credentials or referrer", () => {
  for (const [status,event] of [["filled","filled"],["unfilled","unfilled"],["unfill-optimized","optimized"]]) {
    const c=setup(); const {ins}=c.mount();
    ins.see(); ins.see?.(); ins.status=status; ins.change(); ins.change?.();
    assert.deepEqual(c.events(),["init","viewport",event]);
    assert.equal(c.timers.size,0);
    for (const {url,options} of c.metrics) {
      assert.match(url,/^\/ads-metrics\/home-bottom\/[a-z-]+\.txt$/);
      assert.equal(options.method,"HEAD");assert.equal(options.credentials,"omit");
      assert.equal(options.referrerPolicy,"no-referrer");assert.equal(options.cache,"no-store");
    }
  }
});
test("a pending unit can still fill, but an old page cannot emit after swapping", () => {
  const c=setup(); const {ins}=c.mount();
  for (const cb of [...c.timers]) cb();
  ins.status="filled"; ins.change();
  assert.deepEqual(c.events(),["init","pending","filled"]);
  const old=c.mount().ins;
  c.document.dispatchEvent(new Event("astro:before-swap"));
  old.status="filled"; old.change?.();old.see?.();
  for (const cb of [...c.timers]) cb();
  assert.deepEqual(c.events(),["init","pending","filled","init"]);
  c.run();c.mount();assert.equal(c.scripts.length,1);assert.equal(c.requests.length,3);
});
test("loader errors before and after mounting remain distinct from no fill", () => {
  const c=setup(); c.mount(); c.scripts[0].dispatchEvent(new Event("error")); c.mount();
  for (const cb of [...c.timers]) cb();
  assert.deepEqual(c.events(),["init","load-error","init","load-error"]);
});
test("push failures are counted without retrying", () => {
  const c=setup();c.window.adsbygoogle.push=()=>{throw Error("no ad")};
  const {slot}=c.mount();c.window.publisherAds.request(slot);
  assert.deepEqual(c.events(),["init","push-error"]);
});
test("a privacy opt-out suppresses counters without losing an ad", () => {
  const c=setup(undefined,true);c.mount();
  assert.equal(c.requests.length,1);assert.equal(c.metrics.length,0);
});
