/**
 * Playwright checks for the Yuen Company site.
 * Run with the portable Node on PATH:  node scripts/check.mjs [baseURL]
 * Drives the system Edge/Chrome — no browser download required.
 */
import { chromium } from "playwright-core";

const BASE = process.argv[2] || "http://localhost:4173";
const results = [];
let page;

function record(name, ok, detail = "") {
  results.push({ name, ok, detail });
  console.log(`${ok ? "PASS" : "FAIL"}  ${name}${detail ? ` — ${detail}` : ""}`);
}

async function expect(name, fn) {
  try {
    const detail = await fn();
    record(name, true, typeof detail === "string" ? detail : "");
  } catch (err) {
    record(name, false, String(err.message || err).split("\n")[0]);
  }
}

const VIEWPORTS = [
  { name: "mobile 375", width: 375, height: 812 },
  { name: "tablet 768", width: 768, height: 1024 },
  { name: "desktop 1280", width: 1280, height: 800 },
];

const browser = await chromium.launch({ channel: "msedge", headless: true });
const consoleErrors = [];

for (const vp of VIEWPORTS) {
  const context = await browser.newContext({ viewport: { width: vp.width, height: vp.height } });
  page = await context.newPage();
  page.on("console", (msg) => {
    if (msg.type() === "error") consoleErrors.push(`${vp.name}: ${msg.text()}`);
  });
  page.on("pageerror", (err) => consoleErrors.push(`${vp.name}: ${err.message}`));

  console.log(`\n——— ${vp.name} ———`);
  await page.goto(BASE, { waitUntil: "networkidle" });

  await expect(`${vp.name}: page loads with correct title`, async () => {
    const title = await page.title();
    if (!title.includes("Yuen Company")) throw new Error(`title="${title}"`);
    return title;
  });

  await expect(`${vp.name}: no horizontal overflow`, async () => {
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth
    );
    if (overflow > 1) throw new Error(`${overflow}px horizontal overflow`);
    return "0px overflow";
  });

  await expect(`${vp.name}: h1 is the tagline`, async () => {
    const h1 = (await page.locator("h1").textContent()).trim();
    if (!h1.includes("Coffee makes")) throw new Error(`h1="${h1}"`);
    if ((await page.locator("h1").count()) !== 1) throw new Error("multiple h1");
    return h1;
  });

  await expect(`${vp.name}: primary CTA repeated (hero/mid/footer)`, async () => {
    const n = await page.locator('a:has-text("Explore Our Coffee")').count();
    if (n < 3) throw new Error(`only ${n} CTAs`);
    return `${n} occurrences`;
  });

  await expect(`${vp.name}: all sections present`, async () => {
    const ids = ["hero", "story", "services", "culture", "voices", "contact"];
    for (const id of ids) {
      if ((await page.locator(`#${id}`).count()) !== 1) throw new Error(`missing #${id}`);
    }
    return ids.join(", ");
  });

  await expect(`${vp.name}: services grid shows 6 cards`, async () => {
    const n = await page.locator("#services li").count();
    if (n !== 6) throw new Error(`${n} cards`);
    return `${n} cards`;
  });

  await expect(`${vp.name}: web fonts loaded`, async () => {
    const detail = await page.evaluate(async () => {
      await document.fonts.ready;
      const faces = [...document.fonts];
      const inter = faces.filter((f) => f.family.toLowerCase().includes("inter"));
      const manrope = faces.filter((f) => f.family.toLowerCase().includes("manrope"));
      const loaded = (arr) => arr.some((f) => f.status === "loaded");
      return {
        total: faces.length,
        interOk: loaded(inter),
        manropeOk: loaded(manrope),
        interStatus: inter.map((f) => f.status).join(",") || "none",
        manropeStatus: manrope.map((f) => f.status).join(",") || "none",
      };
    });
    if (!detail.interOk || !detail.manropeOk) {
      throw new Error(
        `faces=${detail.total} inter=${detail.interStatus} manrope=${detail.manropeStatus}`
      );
    }
    return `${detail.total} faces, Inter + Manrope loaded`;
  });

  await expect(`${vp.name}: scroll reveal fires below the fold`, async () => {
    const before = await page.evaluate(() => {
      const el = document.querySelector("#culture h3");
      return getComputedStyle(el.closest("[class*='will-change']") || el).opacity;
    });
    await page.locator("#culture").scrollIntoViewIfNeeded();
    await page.waitForTimeout(900);
    const after = await page.evaluate(() => {
      const el = document.querySelector("#culture h3");
      return getComputedStyle(el.closest("[class*='will-change']") || el).opacity;
    });
    if (Number(after) < 0.99) throw new Error(`opacity ${before} → ${after}`);
    return `opacity ${before} → ${after}`;
  });

  await expect(`${vp.name}: stat counters animate to final values`, async () => {
    const stats = page.locator("section[aria-label='Yuen Company in numbers']");
    await stats.scrollIntoViewIfNeeded();
    await page.waitForFunction(
      () => {
        const t = document.querySelector("section[aria-label='Yuen Company in numbers']");
        return t ? t.textContent.includes("480+") : false;
      },
      { timeout: 5000 }
    );
    const text = await stats.textContent();
    for (const v of ["12", "480+", "120", "98%"]) {
      if (!text.includes(v)) throw new Error(`missing stat ${v}`);
    }
    return "12 / 480+ / 120 / 98%";
  });

  // Navigation behaviour differs per breakpoint
  if (vp.width >= 1024) {
    await expect(`${vp.name}: desktop nav visible with inline links`, async () => {
      const visible = await page.locator("nav[aria-label='Primary']").isVisible();
      const burger = await page.locator("button[aria-controls='mobile-menu']").isVisible();
      if (!visible) throw new Error("primary nav hidden");
      if (burger) throw new Error("hamburger should be hidden on desktop");
      return "links + CTA inline";
    });

    await expect(`${vp.name}: anchor click scrolls to Services`, async () => {
      await page.locator("nav[aria-label='Primary'] a[href='#services']").first().click();
      await page.waitForTimeout(1200); // smooth scroll
      const inView = await page.evaluate(() => {
        const r = document.getElementById("services").getBoundingClientRect();
        return r.top >= -10 && r.top < window.innerHeight / 2;
      });
      if (!inView) throw new Error("#services not in view after click");
      await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
      return "smooth-scrolled into view";
    });
  } else {
    await expect(`${vp.name}: hamburger menu opens and closes`, async () => {
      const btn = page.locator("button[aria-controls='mobile-menu']");
      if (!(await btn.isVisible())) throw new Error("hamburger not visible");
      await btn.click();
      const expanded = await btn.getAttribute("aria-expanded");
      if (expanded !== "true") throw new Error("aria-expanded not true");
      const linksVisible = await page.locator("#mobile-menu a[href='#story']").isVisible();
      if (!linksVisible) throw new Error("menu links hidden");
      await page.locator("#mobile-menu a[href='#story']").click();
      await page.waitForTimeout(900);
      const closed = await btn.getAttribute("aria-expanded");
      if (closed !== "false") throw new Error("menu did not close after nav");
      return "open → navigate → auto-close";
    });
  }

  await page.close();
  await context.close();
}

// —— Contact form flow (desktop context) ———
console.log("\n——— contact form ———");
{
  const context = await browser.newContext({ viewport: { width: 1280, height: 800 } });
  page = await context.newPage();
  await page.goto(BASE, { waitUntil: "networkidle" });
  await page.locator("#contact").scrollIntoViewIfNeeded();
  await page.waitForTimeout(800);

  await expect("form: empty submit blocked by validation", async () => {
    await page.locator("form[aria-label='Contact form'] button[type='submit']").click();
    const invalid = await page.evaluate(() => {
      const f = document.querySelector("form[aria-label='Contact form']");
      return !f.checkValidity() && document.querySelector("#contact-name:invalid") !== null;
    });
    if (!invalid) throw new Error("form submitted while empty");
    return "required fields enforced";
  });

  await expect("form: valid submit reaches thank-you state", async () => {
    await page.fill("#contact-name", "Jordan Lee");
    await page.fill("#contact-email", "jordan.lee@example.com");
    await page.selectOption("#contact-topic", "Barista workshop");
    await page.fill("#contact-message", "Interested in the next cupping event.");
    await page.locator("form[aria-label='Contact form'] button[type='submit']").click();
    await page.getByText("Thank you, Jordan.").waitFor({ timeout: 5000 });
    return "success panel shown";
  });

  await expect("form: reset returns empty form", async () => {
    await page.locator("button:has-text('Send another message')").click();
    const name = await page.inputValue("#contact-name");
    if (name !== "") throw new Error("form not cleared");
    return "form cleared";
  });

  await expect("SEO: meta description + OG tags + robots.txt", async () => {
    const desc = await page.locator("meta[name='description']").getAttribute("content");
    const og = await page.locator("meta[property='og:title']").count();
    const robots = await page.evaluate(async () => {
      const r = await fetch("/robots.txt");
      return r.ok;
    });
    if (!desc || desc.length < 50) throw new Error("weak meta description");
    if (!og) throw new Error("missing og:title");
    if (!robots) throw new Error("robots.txt missing");
    return `${desc.length}-char description, og:title, robots.txt OK`;
  });

  await expect("a11y: skip link + landmarks + labels", async () => {
    const checks = await page.evaluate(() => ({
      skip: !!document.querySelector("a[href='#main']"),
      header: !!document.querySelector("header"),
      main: !!document.querySelector("main"),
      footer: !!document.querySelector("footer"),
      labels: document.querySelectorAll("form label").length,
    }));
    if (!checks.skip || !checks.header || !checks.main || !checks.footer) {
      throw new Error("missing landmark/skip link");
    }
    if (checks.labels < 4) throw new Error("form labels missing");
    return "skip link, header/main/footer, 4 labels";
  });

  await page.close();
  await context.close();
}

await browser.close();

console.log("\n——— summary ———");
const failed = results.filter((r) => !r.ok);
console.log(`${results.length - failed.length}/${results.length} checks passed`);
if (consoleErrors.length) {
  console.log("console errors:");
  consoleErrors.forEach((e) => console.log("  " + e));
} else {
  console.log("console errors: none");
}
process.exit(failed.length || consoleErrors.length ? 1 : 0);
