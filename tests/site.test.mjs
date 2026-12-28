import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";

const read = (p) => fs.readFileSync(new URL(`../${p}`, import.meta.url), "utf8");

test("message form has consent, age rule and spam trap", () => {
  const html = read("www/index.html");
  assert.match(html, /id="directContactConsent"[^>]*required/);
  assert.match(html, /under 18, a parent or guardian agrees/);
  assert.match(html, /id="directContactBotcheck"/);
});

test("only messages and 30-minute calls are offered", () => {
  for (const file of ["www/index.html", "www/content.js", "www/landing-i18n.js", "mobile/js/app.js"]) {
    assert.doesNotMatch(read(file), /Zoom circle|Free 15-min|Zoom-Runde|cerc mic pe Zoom|cercuri live|free at launch/i, file);
  }
});

test("privacy and terms state the same age rule", () => {
  for (const file of ["www/privacy.html", "www/terms.html"]) {
    assert.match(read(file), /If you are under 18, a parent or guardian must agree/, file);
  }
});
