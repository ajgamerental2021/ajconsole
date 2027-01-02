import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import vm from "node:vm";

const read = name => readFileSync(new URL(`../${name}`, import.meta.url), "utf8");
const page = read("demo-booking.html"), core = read("assets/home/core.js"), index = read("index.html");

// The guard as the loader writes it into the page, run on its own.
function guarded(){
  const sent = [], kept = new Map();
  class Storage {}
  Storage.prototype.getItem = key => kept.get(key) ?? null;
  Storage.prototype.setItem = (key, value) => { kept.set(key, value); };
  Storage.prototype.removeItem = key => { kept.delete(key); };
  const window = {fetch:async (input, options) => { sent.push([String(input), options]); return {status:200}; }};
  const context = {window, Storage, URL, Response, Promise, JSON, location:{href:"https://ajgamerental.com/demo-booking"}, navigator:{}, document:{documentElement:{dataset:{}}, addEventListener(){}}};
  const source = page.slice(page.indexOf("  function guard(){"), page.indexOf("  var query = new URLSearchParams"));
  vm.runInNewContext(`${source}\nguard();`, context);
  return {window, sent, kept, storage:new Storage()};
}

test("the demo page is the live booking page, kept out of search", () => {
  assert.match(page, /<meta name="robots" content="noindex,nofollow">/);
  assert.match(page, /fetch\("\/index\.html"/);
  assert.match(index, /<head>/i);
  assert.doesNotMatch(read("sitemap.xml"), /demo-booking/);
});

test("nothing that books, holds, charges or takes a rental number leaves the demo", async () => {
  const {window, sent} = guarded(), bot = "https://aj-line-oa-bot.onrender.com";
  for(const [url, method] of [[`${bot}/api/booking-holds`, "POST"], [`${bot}/api/booking-holds`, "DELETE"], [`${bot}/api/rentals/pay-later`, "POST"], ["https://app.ajgamerental.com/api/public/rental-code/allocate?ymd=20270105", "GET"], ["https://script.google.com/x?action=allocateRentalCode", "GET"]]){
    assert.equal((await window.fetch(url, {method})).status, 403, `${method} ${url}`);
  }
  assert.equal(sent.length, 0);
  await window.fetch(`${bot}/api/availability`);
  await window.fetch(`${bot}/api/delivery/quote`, {method:"POST", body:JSON.stringify({mapsUrl:"m", phone:"0800000000", customerName:"Sample", rentalCode:"AJ-1", stage:"booking"})});
  assert.equal(sent.length, 2);
  assert.deepEqual(JSON.parse(sent[1][1].body), {mapsUrl:"m"});
});

test("what is typed in the demo stays apart from the real booking page", () => {
  const {storage, kept} = guarded();
  storage.setItem("aj_profile", "x");
  assert.deepEqual([...kept.keys()], ["demo-booking:aj_profile"]);
  assert.equal(storage.getItem("aj_profile"), "x");
});

test("the real booking page does not change: every demo part waits for the flag", () => {
  assert.match(core, /const DEMO_BOOKING = window\.AJ_DEMO_BOOKING === true;/);
  assert.match(core, /function renderStep1Total\(\)\{\n    if\(!DEMO_BOOKING\) return;/);
  assert.match(core, /function openPlacePopup\(\)\{\n    if\(!DEMO_BOOKING \|\| placePopup\) return;/);
  assert.match(core, /if\(DEMO_BOOKING\)\{ showDemoBookingEnd\(\); return; \}/);
  assert.doesNotMatch(index, /AJ_DEMO_BOOKING/);
});
