/**
 * Playwright smoke test + screenshot capture for the Mmammidi demo.
 *
 *   node scripts/verify.mjs          (server must be running on :3000)
 *
 * Checks: console errors, failed requests, horizontal overflow,
 * WhatsApp/tel link integrity, key sections present — and captures
 * mobile + desktop screenshots into ./screenshots for review.
 */
import { chromium, devices } from "playwright";
import { mkdirSync } from "node:fs";

const BASE = process.env.URL ?? "http://localhost:3000";
const OUT = "screenshots";
mkdirSync(OUT, { recursive: true });

const problems = [];
const note = (ok, label, detail = "") =>
  console.log(`${ok ? "  ✓" : "  ✗"} ${label}${detail ? ` — ${detail}` : ""}`) ||
  (!ok && problems.push(`${label}${detail ? `: ${detail}` : ""}`));

async function run(name, context, { fullPageShots = true } = {}) {
  console.log(`\n── ${name} ──`);
  const page = await context.newPage();
  const consoleErrors = [];
  const failedRequests = [];
  page.on("console", (m) => m.type() === "error" && consoleErrors.push(m.text()));
  page.on("pageerror", (e) => consoleErrors.push(String(e)));
  page.on("requestfailed", (r) => failedRequests.push(`${r.url()} → ${r.failure()?.errorText}`));

  await page.goto(BASE, { waitUntil: "networkidle" });

  // 1 · intro plays, then capture it mid-sequence
  await page.waitForTimeout(2400);
  await page.screenshot({ path: `${OUT}/${name}-intro.png` });
  const enterBtn = page.getByRole("button", { name: /enter the site/i });
  note(await enterBtn.isVisible(), "intro overlay with Enter button");

  // 2 · skip in, hero settles
  await enterBtn.click();
  await page.waitForTimeout(1600);
  await page.screenshot({ path: `${OUT}/${name}-hero.png` });
  note(await page.getByRole("heading", { level: 1 }).isVisible(), "hero H1 visible after intro");

  // 3 · no horizontal overflow
  const overflow = await page.evaluate(
    () => document.scrollingElement.scrollWidth - document.documentElement.clientWidth,
  );
  note(overflow <= 0, "no horizontal overflow", overflow > 0 ? `${overflow}px too wide` : "");

  // 4 · links are sound
  const links = await page.evaluate(() =>
    [...document.querySelectorAll("a[href]")].map((a) => a.getAttribute("href")),
  );
  const wa = links.filter((h) => h.startsWith("https://wa.me/"));
  note(wa.length >= 8, `WhatsApp links present (${wa.length})`);
  note(wa.every((h) => /^https:\/\/wa\.me\/\d+\?text=/.test(h)), "WhatsApp links well-formed");
  note(links.some((h) => h.startsWith("tel:+")), "tel: link present");
  const targets = await page.evaluate(() =>
    [...document.querySelectorAll('a[target="_blank"]')].every((a) =>
      (a.getAttribute("rel") || "").includes("noopener"),
    ),
  );
  note(targets, "external links use rel=noopener");

  // 5 · all sections present
  for (const id of ["menu", "catering", "love", "gallery", "visit", "why"]) {
    note((await page.locator(`#${id}`).count()) === 1, `section #${id} present`);
  }

  // 6 · scroll through to fire every reveal, then capture sections
  await page.evaluate(async () => {
    const h = document.body.scrollHeight;
    for (let y = 0; y <= h; y += 360) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 110));
    }
  });
  await page.waitForTimeout(700);
  if (fullPageShots) {
    for (const id of ["menu", "catering", "love", "gallery", "visit", "why"]) {
      await page.locator(`#${id}`).scrollIntoViewIfNeeded();
      await page.waitForTimeout(450);
      await page.screenshot({ path: `${OUT}/${name}-${id}.png` });
    }
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    await page.waitForTimeout(500);
    await page.screenshot({ path: `${OUT}/${name}-footer.png` });
  }

  // 7 · hygiene
  note(consoleErrors.length === 0, "no console errors", consoleErrors.join(" | "));
  note(failedRequests.length === 0, "no failed requests", failedRequests.join(" | "));

  const title = await page.title();
  note(/Mmammidi/.test(title), "SEO title", title);

  await page.close();
}

const browser = await chromium.launch();

await run("mobile", await browser.newContext({ ...devices["iPhone 13"], deviceScaleFactor: 2 }));
await run("desktop", await browser.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1.5 }));

// OG image renders?
const ctx = await browser.newContext();
const res = await ctx.request.get(`${BASE}/opengraph-image`);
note(res.ok(), "opengraph-image responds", String(res.status()));
import("node:fs").then(({ writeFileSync }) =>
  res.body().then((b) => writeFileSync(`${OUT}/og-image.png`, b)),
);

await browser.close();

console.log(problems.length ? `\n✗ ${problems.length} problem(s)` : "\n✓ all checks passed");
process.exit(problems.length ? 1 : 0);
