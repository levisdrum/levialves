import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { test } from "node:test";
import { URL } from "node:url";
import { runInNewContext } from "node:vm";
import { activeSection } from "../src/features/portfolio/components/PortfolioHeader/activeSection.ts";
import { coverOffset, monitor, projectMonitor, room } from "../src/features/portfolio/components/PortfolioIntro/camera.ts";

const dist = new URL("../dist/", import.meta.url);
const site = "https://levisdrum.github.io/levialves/";

const anchors = [
  { id: "cases", start: 1744 },
  { id: "experience", start: 4220 },
  { id: "technology", start: 5860 },
  { id: "about", start: 6650 },
  { id: "contact", start: 7400 }
];

test("the menu follows the viewport from the office through projects, even with an old hash", () => {
  assert.equal(activeSection(anchors, 0, 7050, "#cases"), undefined);
  assert.equal(activeSection(anchors, 1300, 7050, ""), undefined);
  assert.equal(activeSection(anchors, 1743.5, 7050, "#maestro-web"), "cases");
  assert.equal(activeSection(anchors, 4200, 7050, "#contact"), "cases");
  assert.equal(activeSection(anchors, 4220, 7050, "#cases"), "experience");
  assert.equal(activeSection(anchors, 5960, 7050, ""), "technology");
  assert.equal(activeSection(anchors, 6650, 7050, "#contact"), "about");
});

test("contact activates at the bottom, preserving explicit links that share the last position", () => {
  assert.equal(activeSection(anchors, 7049.5, 7050, "#about"), "contact");
  assert.equal(activeSection(anchors, 6600, 6600, "#about"), "about");
  assert.equal(activeSection(anchors, 6600, 6600, "#contact"), "contact");
  assert.equal(activeSection(anchors, 6600, 6600, ""), "contact");
});

for (const viewport of [
  { width: 320, height: 496, sceneWidth: 346, sceneY: 221 },
  { width: 390, height: 768, sceneWidth: 421, sceneY: 342 },
  { width: 768, height: 936, sceneWidth: 768, sceneY: 468 },
  { width: 1152, height: 648, sceneWidth: 1152, sceneY: 305 },
  { width: 2560, height: 832, sceneWidth: 1664, sceneY: 391 }
]) {
  test(`camera tracks the physical screen and fills the ${viewport.width}px viewport`, () => {
    const { width, height, sceneWidth, sceneY } = viewport;
    const px = sceneWidth / room.width;
    const start = projectMonitor(0, viewport);
    assert.equal(start.roomZoom, 1);
    assert.ok(Math.abs(start.top - (sceneY + (monitor.y - room.height / 2) * px)) < .01);
    assert.ok(Math.abs(start.x - start.screenWidth / 2 - (monitor.x - room.width / 2) * px) < .01);

    let previous = start;
    for (let step = 1; step <= 100; step++) {
      const current = projectMonitor(step / 100, viewport);
      assert.ok(current.screenWidth >= previous.screenWidth && current.screenWidth <= width);
      assert.ok(current.screenHeight >= previous.screenHeight && current.screenHeight <= height);
      assert.ok(current.pageScale >= previous.pageScale && current.pageScale <= 1);
      previous = current;
    }
    assert.equal(previous.x, 0);
    assert.ok(Math.abs(previous.top) < .01);
    assert.ok(Math.abs(previous.pageScale - 1) < .001);
    assert.deepEqual(projectMonitor(0, viewport), start);
  });
}

test("narrow displays centre the cover until the gallery fits", () => {
  assert.equal(coverOffset(300, 140), 230);
  assert.equal(coverOffset(300, 768), 0);
  assert.equal(coverOffset(0, 140), 0);
});

// Read the built pages as a crawler would, without running the client bundle.
function attributes(tag) {
  return Object.fromEntries(
    Array.from(tag.matchAll(/([\w:-]+)\s*=\s*(["'])(.*?)\2/gs), ([, name, , value]) => [name, value])
  );
}

function text(markup) {
  return markup.replace(/<[^>]+>/g, " ").replaceAll("&amp;", "&").replace(/\s+/g, " ").trim();
}

for (const [lang, path] of [["pt-BR", ""], ["en-US", "en/"]]) {
  const html = readFileSync(new URL(`${path}index.html`, dist), "utf8");
  const head = html.match(/<head\b[^>]*>([\s\S]*?)<\/head>/i)[1];
  const links = head.match(/<link\b[^>]*>/gi)?.map(attributes) ?? [];
  const metadata = head.match(/<meta\b[^>]*>/gi)?.map(attributes) ?? [];
  const meta = (key) => metadata.find((tag) => (tag.property ?? tag.name) === key)?.content;

  test(`${lang} identifies Levi and links to his LinkedIn profile`, () => {
    assert.equal(attributes(html.match(/<html\b[^>]*>/i)[0]).lang, lang);
    const root = html.match(/<div\b[^>]*\bid=["']root["'][^>]*>([\s\S]*)<\/div>/i);
    assert.ok(root, "missing root element");
    assert.match(text(root[1].match(/<header\b.*?<\/header>/s)?.[0] ?? ""), /Levi Alves/);
    assert.ok(html.includes('href="https://www.linkedin.com/in/levioliveira/"'));
  });

  test(`${lang} links home with the code mark, name and role`, () => {
    const header = html.match(/<header\b.*?<\/header>/s)[0];
    const brand = header.match(/<a\b[^>]*href="#top".*?<\/a>/s)?.[0];
    assert.ok(brand, "missing home link");
    assert.doesNotMatch(header, /<img\b/);
    assert.match(brand, /<svg\b[^>]*aria-hidden="true"/);
    assert.match(text(brand), /Levi Alves Senior Frontend Engineer/);
    assert.match(text(brand), path ? /Home/ : /Início/);
  });

  test(`${lang} exposes ordered section anchors and a decorative monitor light`, () => {
    const nav = html.match(/<nav\b[^>]*id="site-nav".*?<\/nav>/s)[0];
    const targets = Array.from(nav.matchAll(/href="#([^"]+)"/g), match => match[1]);
    assert.deepEqual(targets, anchors.map(({ id }) => id));
    const positions = targets.map(id => html.indexOf(`id="${id}"`));
    assert.ok(positions.every((value, i) => value > (positions[i - 1] ?? -1)));
    assert.doesNotMatch(nav, /aria-current/);
    assert.match(html, /class="DSLEVIS-monitor-light" aria-hidden="true"/);
  });

  test(`${lang} keeps the glass controls functional in the static page before WebGL loads`, () => {
    const header = html.match(/<header\b.*?<\/header>/s)[0];
    const nav = header.match(/<nav\b.*?<\/nav>/s)[0];
    assert.match(nav, /data-glass-host/);
    const languages = header.match(/<div\b[^>]*class="DSLEVIS-lang\b[^>]*>.*?<\/div>/s)[0];
    assert.match(languages, /data-glass-host/);
    const options = languages.match(/<a\b[^>]*>/g).map(attributes);
    const language = a => a.hrefLang ?? a.hreflang;
    assert.deepEqual(options.map(language), ["pt-BR", "en-US"]);
    assert.deepEqual(options.filter(a => a["aria-current"] === "page").map(language), [lang]);
    const buttons = header.match(/<button\b[^>]*>/g).map(attributes);
    assert.equal(buttons.length, 2);
    assert.ok(buttons.every(button => button.type === "button" && "data-glass-host" in button));
    assert.equal(buttons[1]["aria-controls"], attributes(nav).id);
    assert.equal(buttons[1]["aria-expanded"], "false");
    assert.doesNotMatch(html, /<canvas\b|data-glass-ready/);
  });

  test(`${lang} opens with the studio, Levi’s work at Adapta, projects and résumé`, () => {
    const intro = html.match(/<main\b[^>]*>.*?<section\b.*?<\/section>/s)[0];
    const photos = intro.match(/<img\b[^>]*>/g).map(attributes);
    assert.equal(photos.length, 1);
    assert.ok(photos[0].src.endsWith("/img/studio.webp"));
    assert.equal(photos[0].alt, "");
    assert.equal(photos[0].width, "1839");
    assert.equal(photos[0].height, "855");
    assert.equal(photos[0].fetchPriority ?? photos[0].fetchpriority, "high");
    const experience = intro.match(/<h2\b.*?<\/h2>/s)[0];
    assert.equal(text(experience), path ? "15 years of experience" : "15 anos de experiência");
    assert.match(text(intro), /Adapta/);
    const projectLinks = intro.match(/<a\b[^>]*href="#cases".*?<\/a>/gs);
    assert.equal(projectLinks.length, 2);
    const projects = path ? "View projects" : "Ver projetos";
    assert.equal(attributes(projectLinks[0])["aria-label"], projects);
    assert.equal(text(projectLinks[0]), "");
    assert.equal(text(projectLinks[1]), projects);
    assert.ok(intro.includes(`href="${meta("app-base-url")}cv.html${path ? "#en-title" : ""}"`));
    assert.doesNotMatch(intro, /aria-keyshortcuts|<audio\b/);
  });

  test(`${lang} starts muted and provides seven labelled drum buttons after the audio control`, () => {
    const intro = html.match(/<main\b[^>]*>.*?<section\b.*?<\/section>/s)[0];
    const [sound, ...drums] = intro.match(/<button\b.*?<\/button>/gs);
    assert.equal(text(sound), path ? "Enable sound" : "Ativar som");
    assert.equal(attributes(sound)["data-enabled"], "false");
    assert.ok(intro.includes('aria-describedby="drum-instructions"'));
    assert.ok(intro.includes('id="drum-instructions"'));
    assert.deepEqual(drums.map(drum => attributes(drum)["aria-label"]), path
      ? ["Kick drum", "Snare", "Hi-hat", "Rack toms", "Floor tom", "Crash cymbal", "Ride cymbal"]
      : ["Bumbo", "Caixa", "Chimbal", "Tons", "Surdo", "Prato de ataque", "Prato de condução"]);
  });

  test(`${lang} welcomes visitors to the office and keeps decorative symbols out of headings`, () => {
    const headings = html.match(/<h1\b.*?<\/h1>/gs);
    assert.equal(headings.length, 1);
    const [welcome] = headings;
    const contact = html.match(/<footer\b.*?(<h2\b.*?<\/h2>)/s)[1];
    assert.equal(text(welcome), path ? "Welcome to my office" : "Bem-vindo ao meu escritório");
    assert.doesNotMatch(welcome, /<(svg|img|em)\b/);
    assert.doesNotMatch(head, /Newsreader/);
    assert.match(contact, /<svg\b[^>]*aria-hidden="true"/);
    assert.equal(text(contact), path ? "Let’s talk" : "Vamos conversar?");
  });

  test(`${lang} shows Levi’s portrait only in the bio and keeps the live show in the gallery`, () => {
    const about = html.match(/<section\b[^>]*id="about".*?<\/section>/s)[0];
    const [bio, gallery] = about.split("<details>");
    const title = bio.match(/<h2\b.*?<\/h2>/s)[0];
    assert.equal(text(title), path ? "About me" : "Sobre mim");
    assert.match(bio, /<\/h2>\s*<p>/);
    const photos = bio.match(/<img\b[^>]*>/g).map(attributes);
    assert.equal(photos.length, 1);
    const [portrait] = photos;
    assert.equal(portrait.src, `${meta("app-base-url")}img/levi-alves.png`);
    assert.equal(portrait.alt, "Levi Alves");
    assert.equal(portrait.width, "800");
    assert.equal(portrait.height, "800");
    assert.equal(portrait.loading, "lazy");
    assert.equal(html.match(/<img\b[^>]*src="[^"]*\/img\/levi-alves\.png"/g).length, 1);
    const galleryPhotos = gallery.match(/<img\b[^>]*>/g).map(attributes);
    assert.equal(galleryPhotos.length, 7);
    const live = galleryPhotos.find(photo => photo.src.endsWith("/img/instagram/Cx6aNEdu68J.jpg"));
    assert.ok(live, "missing live show photo");
    assert.match(live.alt, path ? /drums/ : /bateria/);
  });

  test(`${lang} keeps the group name and native project labels out of the glass texture`, () => {
    const group = html.match(/<fieldset\b[^>]*class="DSLEVIS-cases__filters\b.*?<\/fieldset>/s)[0];
    const legend = group.match(/<legend\b.*?<\/legend>/s)[0];
    assert.equal(text(legend), path ? "Filter projects" : "Filtrar projetos");
    const labels = group.match(/<label\b.*?<\/label>/gs);
    assert.deepEqual(labels.map(text), path ? ["All", "AI", "Design systems"] : ["Todos", "IA", "Design systems"]);
    for (const element of [legend, ...labels]) {
      const attrs = attributes(element.slice(0, element.indexOf(">")));
      assert.ok("data-glass-skip" in attrs);
      assert.ok(!("aria-hidden" in attrs));
    }
  });

  test(`${lang} shows all seven projects with the default filter selected`, () => {
    const cases = html.match(/<section\b[^>]*id="cases".*?<\/section>/s)[0];
    assert.equal(html.match(/id="cases"/g).length, 1);
    assert.ok(html.indexOf('class="DSLEVIS-companies"') > html.indexOf('id="cases"'));
    const filters = cases.match(/<input\b[^>]*>/g).map(attributes)
      .filter(input => input.type === "radio" && input.name === "projects");
    assert.deepEqual(filters.map(input => input.value), ["all", "ai", "systems"]);
    assert.deepEqual(filters.filter(input => "checked" in input).map(input => input.value), ["all"]);
    assert.equal(cases.match(/<label\b[^>]*data-glass-option/g).length, 3);
    assert.equal(cases.match(/data-glass-highlight/g).length, 1);
    assert.equal(cases.match(/<article\b(?![^>]*\bhidden\b)/g).length, 7);
    assert.match(cases, /<article\b[^>]*id="maestro-web"/);
    assert.match(cases, /<article\b[^>]*id="adapta-one"/);
    assert.equal(cases.match(/data-active="true"/g).length, 1);
    const summaries = cases.match(/<summary\b.*?<\/summary>/gs);
    assert.equal(summaries.length, 7);
    for (const item of summaries) assert.match(item, /<strong>[^<]+<\/strong>/);
    assert.deepEqual(cases.match(/<h3\b.*?<\/h3>/gs).map(text), [
      "Maestro Web", "Adapta ONE", "Tourmaline Design System", "Flora Design System", "KDLS Design System", "Annecy Design System", "Livelo Design System"
    ]);
  });

  test(`${lang} pairs the initial preview with the first project and keeps every cover available without JS`, () => {
    const cases = html.match(/<section\b[^>]*id="cases".*?<\/section>/s)[0];
    const [, preview, image] = cases.match(/(<div\b[^>]*class="DSLEVIS-cases__preview"[^>]*>).*?(<img\b[^>]*>)/s);
    assert.equal(attributes(preview)["aria-hidden"], "true");
    const summaries = cases.match(/<summary\b.*?<\/summary>/gs);
    const covers = summaries.map(summary => attributes(summary.match(/<img\b[^>]*>/)[0]));
    assert.equal(new Set(covers.map(cover => cover.src)).size, 7);
    assert.equal(attributes(image).src, covers[0].src);
    for (const cover of covers) {
      assert.equal(cover.alt, "");
      assert.equal(cover.loading, "lazy");
      assert.ok(existsSync(new URL(cover.src.slice(meta("app-base-url").length), dist)));
    }
  });

  test(`${lang} credits Tourmaline component automation and the team's delivery time`, () => {
    const project = html.match(/<article\b[^>]*id="tourmaline".*?<\/article>/s)?.[0];
    assert.ok(project);
    assert.match(project, /<details\b[^>]*\bopen\b/);
    assert.match(text(project), /Adapta Tourmaline Design System/);
    assert.match(text(project), /Create Component/);
    const experience = html.match(/<section\b[^>]*id="experience".*?<\/details>/s)[0];
    const cv = readFileSync(new URL("cv.html", dist), "utf8");
    const section = cv.split(`aria-labelledby="${path ? "en" : "pt"}-title"`)[1].split("</section>")[0];
    const entry = section.match(/<li>[^<]*Tourmaline[^<]*<\/li>/)?.[0];
    assert.ok(entry);
    for (const part of [project, experience, entry]) {
      const copy = text(part);
      assert.match(copy, /Tourmaline/);
      assert.match(copy, /Figma/);
      assert.match(copy, path ? /\bAI\b/ : /\bIA\b/);
      assert.match(copy, path ? /in one month/i : /em um mês/i);
      assert.doesNotMatch(copy, /20 (core React components|componentes React)/);
    }
  });

  test(`${lang} preserves all roles, including the promotion at Compasso`, () => {
    const experience = html.match(/<section\b[^>]*id="experience".*?<\/section>/s)[0];
    const roles = experience.match(/<summary\b.*?<\/summary>/gs).map(text);
    const expected = [
      "Adapta Senior", "Grupo Boticário Specialist", "Kenlo Lead", "Banco Carrefour Senior",
      "Livelo Senior", "Compasso Specialist", "Compasso Senior", "Wunderman Thompson Lead",
      "MJV Technology & Innovation Senior", "ID360° New Media Senior", "M.Thomaz Comunicação Web Designer &"
    ];
    assert.equal(roles.length, expected.length);
    expected.forEach((role, i) => assert.ok(roles[i].endsWith(`${role} Frontend Engineer`), roles[i]));
  });

  test(`${lang} keeps the test conditions alongside the two latency comparisons`, () => {
    const cases = html.match(/<section\b[^>]*id="cases".*?<\/section>/s)[0];
    const charts = cases.match(/<figure\b.*?<\/figure>/gs).map(text);
    assert.equal(charts.length, 2);
    assert.match(charts[0], /p75.*local.*400.*4×.*≈ 200 ms.*48 ms/i);
    assert.match(charts[1], /p75.*local.*200.*224 ms.*128 ms/i);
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
    const cv = readFileSync(new URL("cv.html", dist), "utf8");
    assert.equal(meta("twitter:image"), image.href);
    assert.equal(attributes(cv.match(/<meta\b[^>]*property="og:image"[^>]*>/)[0]).content, image.href);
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
