#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const read = (rel) => fs.readFileSync(path.join(ROOT, rel), "utf8");
let failures = 0;
const check = (label, passed) => { if (!passed) failures++; console.log(`  [${passed ? "PASS" : "FAIL"}] ${label}`); };

for (const rel of ["www/privacy.html", "www/terms.html"]) {
  check(rel + " has no placeholders", !/\[TODO_LAUNCH|DRAFT TEMPLATE|\[YOUR LEGAL NAME|\[CONTACT EMAIL\]/i.test(read(rel)));
}
for (const rel of ["www/index.html", "www/offers.html", "mobile/index.html"]) {
  check(rel + " has a Content-Security-Policy", /Content-Security-Policy/.test(read(rel)));
}
check("mobile content matches the website", read("www/content.js") === read("mobile/js/content.js"));
for (const rel of ["www/app.js", "www/landing.js", "www/offers.html", "mobile/js/app.js"]) {
  check(rel + " calls no old backend or payment service", !/\/api\/(chat|checkout|claim|restore|portal|sync|status|metrics)|stripe\.com/i.test(read(rel)));
}
if (failures) process.exit(1);
