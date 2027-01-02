import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";

const read = name => readFileSync(new URL(`../${name}`, import.meta.url), "utf8");

// Owner, 02/01/2027: no demo page is open to the public. Each only leads home.
test("every demo page leads to the home page and holds nothing else", () => {
  const pages = readdirSync(new URL("..", import.meta.url)).filter(name => /demo/i.test(name) && name.endsWith(".html"));
  assert.ok(pages.includes("demo-booking.html"));
  for(const name of pages){
    const page = read(name);
    assert.match(page, /<meta name="robots" content="noindex">/, name);
    assert.match(page, /location\.replace\("\/"\)/, name);
    assert.doesNotMatch(page, /AJ_DEMO_BOOKING|fetch\(|core\.js/, name);
  }
});

test("the booking page never turns the demo on, and no sitemap lists one", () => {
  assert.doesNotMatch(read("index.html"), /AJ_DEMO_BOOKING/);
  assert.match(read("assets/home/core.js"), /const UNIFIED_FLOW_TEST_CHARGE = false;/);
  assert.doesNotMatch(read("sitemap.xml"), /demo/);
});
