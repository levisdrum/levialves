import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { test } from "node:test";
import { URL } from "node:url";
import { runInNewContext } from "node:vm";

const dist = new URL("../dist/", import.meta.url);
const site = "https://levisdrum.github.io/levialves/";

// Read the built pages as a crawler would, without running the client bundle.
function attributes(tag) {
  return Object.fromEntries(
    Array.from(tag.matchAll(/([\w:-]+)\s*=\s*(["'])(.*?)\2/gs), ([, name, , value]) => [name, value])
  );
}

for (const [lang, path] of [["pt-BR", ""], ["en-US", "en/"]]) {
  const html = readFileSync(new URL(`${path}index.html`, dist), "utf8");
  const head = html.match(/<head\b[^>]*>([\s\S]*?)<\/head>/i)[1];
  const links = head.match(/<link\b[^>]*>/gi)?.map(attributes) ?? [];
  const metadata = head.match(/<meta\b[^>]*>/gi)?.map(attributes) ?? [];
  const meta = (key) => metadata.find((tag) => (tag.property ?? tag.name) === key)?.content;

  test(`${lang} renders the portfolio and the two Adapta projects in HTML`, () => {
    assert.equal(attributes(html.match(/<html\b[^>]*>/i)[0]).lang, lang);
    const root = html.match(/<div\b[^>]*\bid=["']root["'][^>]*>([\s\S]*)<\/div>/i);
    assert.ok(root, "missing root element");
    const text = root[1].replace(/<[^>]+>/g, " ").replace(/\s+/g, " ");
    for (const name of ["Levi Alves", "Maestro Web", "Adapta ONE"]) {
      assert.ok(text.includes(name), `missing pre-rendered text: ${name}`);
    }
  });

  test(`${lang} includes canonical, favicon and Person metadata`, () => {
    assert.equal(links.find((link) => link.rel === "canonical")?.href, site + path);
    assert.ok(links.some((link) => link.rel === "icon" && link.href), "missing favicon");
    const schemas = Array.from(html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi))
      .filter(([, tag]) => attributes(tag).type === "application/ld+json")
      .flatMap(([, , body]) => JSON.parse(body))
      .flatMap((schema) => schema["@graph"] ?? schema);
    assert.ok(schemas.some((item) => item["@type"] === "Person" && item.name === "Levi Alves"));
  });

  test(`${lang} serves both languages and all portfolio assets under the configured base`, () => {
    const base = meta("app-base-url");
    assert.ok(base?.startsWith("/") && base.endsWith("/"));
    for (const [locale, suffix] of [["pt-BR", ""], ["en", "en/"]]) {
      assert.ok(links.some((item) => item.hreflang === locale && item.href === site + suffix));
      assert.ok(html.includes(`href="${base}${suffix}"`));
    }
    const assets = Array.from(html.matchAll(/<(?:img|script|link)\b[^>]*>/gi), ([tag]) => attributes(tag));
    for (const { src, href } of assets) {
      const uri = src ?? href;
      if (!uri || /^https?:/.test(uri)) continue;
      assert.ok(uri.startsWith(base), uri);
      assert.ok(existsSync(new URL(uri.slice(base.length), dist)), uri);
    }
  });

  test(`${lang} shares a full-size PNG from GitHub Pages`, () => {
    assert.ok(meta("og:title")?.trim(), "missing og:title");
    assert.ok(meta("og:description")?.trim(), "missing og:description");
    assert.equal(meta("twitter:card"), "summary_large_image");
    const image = new URL(meta("og:image"));
    assert.ok(image.href.startsWith(site), "og:image must point into the deployed portfolio");
    assert.match(image.pathname, /\.png$/i);
    const png = readFileSync(new URL(image.pathname.slice(new URL(site).pathname.length), dist));
    assert.equal(png.toString("hex", 0, 16), "89504e470d0a1a0a0000000d49484452", "expected PNG with IHDR");
    assert.equal(png.readUInt32BE(16), 1200);
    assert.equal(png.readUInt32BE(20), 630);
    assert.equal(png.toString("ascii", png.length - 8, png.length - 4), "IEND");
  });
}

const theme = readFileSync(new URL("theme.js", dist), "utf8");
for (const [preference, dark, expected] of [
  [null, true, "dark"], [null, false, "light"], ["light", true, "light"],
  ["dark", false, "dark"], ["invalid", false, "light"], ["blocked", true, "dark"]
]) {
  test(`theme before hydration: preference=${preference}, system dark=${dark}`, () => {
    const dataset = {};
    const context = {
      window: { matchMedia: () => ({ matches: dark, addEventListener() {} }) },
      document: { documentElement: { dataset } },
      localStorage: {
        getItem(key) {
          if (preference === "blocked") throw new Error("Storage disabled");
          return key === "levi-theme" ? preference : null;
        }
      }
    };
    runInNewContext(theme, context);
    assert.equal(dataset.theme, expected);
  });
}
