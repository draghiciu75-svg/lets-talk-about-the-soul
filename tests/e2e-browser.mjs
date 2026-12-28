// Loads the website and phone app in a real browser; the form service is simulated.
import assert from "node:assert/strict";
import fs from "node:fs";
import http from "node:http";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".mjs": "text/javascript", ".css": "text/css", ".json": "application/json", ".svg": "image/svg+xml", ".png": "image/png", ".jpg": "image/jpeg", ".webp": "image/webp", ".woff2": "font/woff2" };
const serve = (dir) => new Promise((resolve) => {
  const server = http.createServer((req, res) => {
    let file = path.join(ROOT, dir, decodeURIComponent(new URL(req.url, "http://x").pathname));
    if (fs.existsSync(file) && fs.statSync(file).isDirectory()) file = path.join(file, "index.html");
    if (!fs.existsSync(file)) { res.writeHead(404); return res.end(); }
    res.writeHead(200, { "content-type": TYPES[path.extname(file)] || "application/octet-stream" });
    fs.createReadStream(file).pipe(res);
  });
  server.listen(0, "127.0.0.1", () => resolve({ server, url: `http://127.0.0.1:${server.address().port}/` }));
});

const www = await serve("www");
const mobile = await serve("mobile");
const browser = await chromium.launch();

async function open(url, width) {
  const page = await browser.newPage({ viewport: { width, height: 800 }, serviceWorkers: "block" });
  const errors = [];
  const sent = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await page.route("https://formspree.io/**", (route) => {
    sent.push(route.request().postData());
    route.fulfill({ status: 200, contentType: "application/json", headers: { "access-control-allow-origin": "*" }, body: "{}" });
  });
  await page.goto(url, { waitUntil: "load" });
  return { page, errors, sent };
}

for (const width of [375, 768, 1024, 1440]) {
  for (const target of ["", "?app=1#chat", "?topic=doubt", "offers.html", "honest-conversation/"]) {
    const { page, errors } = await open(www.url + target, width);
    await page.waitForTimeout(300);
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    assert.ok(overflow <= 2, `${target} at ${width}px overflows by ${overflow}px`);
    assert.deepEqual(errors, [], `${target} at ${width}px`);
    await page.close();
  }
}

{
  const { page, errors, sent } = await open(www.url + "?app=1#chat", 375);
  await page.fill("#directContactName", "Test");
  await page.fill("#directContactEmail", "test@example.com");
  await page.fill("#directContactMessage", "Hello");
  await page.check("#directContactConsent");
  await page.$eval("#btnDirectContactSubmit", (b) => b.click());
  await page.waitForTimeout(800);
  assert.equal(sent.length, 1, "website form sends once");
  assert.match(await page.textContent("#directContactStatus"), /sent/i);
  assert.deepEqual(errors, []);
  await page.close();
}

{
  const { page, errors, sent } = await open(mobile.url, 375);
  await page.waitForTimeout(1200);
  await page.evaluate(() => { document.querySelector("#onb").hidden = true; });
  for (const tab of ["home", "explore", "journal", "me", "chat"]) {
    await page.evaluate((t) => window.__nybc.go(t), tab);
    await page.waitForTimeout(150);
  }
  await page.fill("#personalName", "Test");
  await page.fill("#personalEmail", "test@example.com");
  await page.fill("#personalMessage", "Hello");
  await page.check("#personalConsent");
  await page.$eval("#personalSend", (b) => b.click());
  await page.waitForTimeout(800);
  assert.equal(sent.length, 1, "phone app form sends once");
  assert.deepEqual(errors, []);
  await page.close();
}

await browser.close();
www.server.close();
mobile.server.close();
console.log("✓ Browser checks passed");
