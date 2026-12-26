// ?console=<slug> opens that model's queue calendar (11/12/2026): a model added in
// Admin arrives with the catalog after the page boots, so the link waits for it.
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import { homeSource } from './helpers/home-source.mjs';

const html = homeSource();

test("every model page slug has a calendar link", () => {
  const slugs = Object.keys(JSON.parse("{" + html.match(/const CONSOLE_SLUGS = \{([\s\S]*?)\};/)[1] + "}"));
  for (const slug of ["ps5", "ps5-pro", "ps4", "switch2", "switch1", "meta-quest3", "meta-quest3s", "viture-beast", "viture-pro-2",
    "lenovo-legion-go2", "rog-xbox-ally-x", "steam-deck", "xbox-series-x", "xbox-series-s", "ps-portal", "logitech-g29", "ray-ban-meta-gen-3", "ps-vr2"]) {
    assert.ok(slugs.includes(slug), slug);
  }
});

test("a link that found no model yet waits for the catalog, then opens once", () => {
  assert.match(html, /pendingDeepLink = true;/);
  assert.match(html, /if\(pendingDeepLink && deepLinkedConsole\(\)\)\{ pendingDeepLink = false; applyDeepLink\(\); \}/);
  assert.match(html, /var pendingDeepLink = false;/);
});
