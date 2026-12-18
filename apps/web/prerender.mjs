import { mkdir, readFile, writeFile } from "node:fs/promises";
import { createElement } from "react";
import { renderToString } from "react-dom/server";
import { createServer } from "vite";

const site = "https://levisdrum.github.io/levialves/";
const image = site + "levi-alves.png";
const pages = [
  {
    locale: "pt", lang: "pt-BR", path: "",
    title: "Levi Alves | Engenheiro Frontend Sênior",
    description: "Projetos de Levi Alves na Adapta e no Grupo Boticário. Interfaces para agentes de IA no Maestro, apresentações no Adapta ONE, performance web e Design Systems."
  },
  {
    locale: "en", lang: "en-US", path: "en/",
    title: "Levi Alves | Senior Frontend Engineer",
    description: "Explore Levi Alves’s work at Adapta and Grupo Boticário, from AI agent interfaces in Maestro and slide generation in Adapta ONE to web performance and design systems."
  }
];

function metadata(page) {
  const url = site + page.path;
  const person = {
    "@context": "https://schema.org", "@type": "Person",
    name: "Levi Alves", url: site, image: site + "img/profile-linkedin.jpg",
    jobTitle: "Senior Frontend Engineer",
    worksFor: { "@type": "Organization", name: "Adapta" },
    sameAs: ["https://www.linkedin.com/in/levioliveira/", "https://github.com/levisdrum"]
  };
  return `<title>${page.title}</title>
    <meta name="description" content="${page.description}" />
    <meta name="author" content="Levi Alves" />
    <link rel="canonical" href="${url}" />
    <link rel="alternate" hreflang="pt-BR" href="${site}" />
    <link rel="alternate" hreflang="en" href="${site}en/" />
    <link rel="alternate" hreflang="x-default" href="${site}" />
    <meta property="og:type" content="website" />
    <meta property="og:site_name" content="Levi Alves" />
    <meta property="og:locale" content="${page.lang.replace("-", "_")}" />
    <meta property="og:title" content="${page.title}" />
    <meta property="og:description" content="${page.description}" />
    <meta property="og:url" content="${url}" />
    <meta property="og:image" content="${image}" />
    <meta property="og:image:type" content="image/png" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta property="og:image:alt" content="${page.title} · Adapta" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${page.title}" />
    <meta name="twitter:description" content="${page.description}" />
    <meta name="twitter:image" content="${image}" />
    <meta name="twitter:image:alt" content="${page.title} · Adapta" />
    <script type="application/ld+json">${JSON.stringify(person)}</script>`;
}

// Load the same components and base path as the browser build, without a listening server.
const server = await createServer({
  server: { middlewareMode: true, hmr: false, ws: false, watch: null },
  optimizeDeps: { noDiscovery: true },
  ssr: { noExternal: ["@levi/ui"] }
});
try {
  const { App } = await server.ssrLoadModule("/src/App.tsx");
  const template = await readFile("dist/index.html", "utf8");
  for (const page of pages) {
    const markup = renderToString(createElement(App, { locale: page.locale }));
    const html = template
      .replace('lang="pt-BR"', `lang="${page.lang}"`)
      .replace(/<title>.*?<\/title>/, () => metadata(page))
      .replace('<div id="root"></div>', () => `<div id="root">${markup}</div>`);
    const folder = "dist/" + page.path;
    await mkdir(folder, { recursive: true });
    await writeFile(folder + "index.html", html);
  }
} finally {
  await server.close();
}
