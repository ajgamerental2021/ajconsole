// First paint is the Before rent page (11/12/2026): the booking form used to
// show first (CSS order -10) until the main script switched to Before rent.
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import { homeSource } from './helpers/home-source.mjs';

const html = homeSource();
const head = html.slice(0, html.indexOf("</head>"));

test("a plain visit hides the booking sections before the main script runs", () => {
  assert.match(head, /html\.boot-hub #calculator/);
  assert.match(head, /classList\.add\("boot-hub"\)/);
});

test("links that open a booking step keep the booking form", () => {
  for (const key of ["booking", "consoleId", "pay", "special", "viewMsg"]) assert.ok(head.includes(`"${key}"`), key);
});

test("the main script hands over on its first render, with a fallback", () => {
  assert.match(html, /function renderBeforeRent\(\)\{\n    const active = !!state\.beforeRentActive;\n    document\.documentElement\.classList\.remove\("boot-hub"\);/);
  assert.match(head, /setTimeout\(function\(\)\{document\.documentElement\.classList\.remove\("boot-hub"\);\},15000\)/);
});
