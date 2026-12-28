// Builds index.html, uz/index.html, en/index.html and sitemap.xml: node tools/build.mjs
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { contacts } from "./contacts.mjs";
import { pages } from "./content.mjs";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const site = "https://zefarkov.uz";
const name = "Farrukh Abdurazzokov";
const ext = 'target="_blank" rel="noopener noreferrer"';
const langs = Object.entries(pages);

const row = ([label, value]) => `<div class="row"><dt>${label}</dt><dd>${value}</dd></div>`;
const job = ([date, role, company, text]) => `
          <li class="job">
            <span class="date">${date}</span>
            <h3>${role}${company ? `<span>${company}</span>` : ""}</h3>
            <p>${text}</p>
          </li>`;

const page = (lang, p) => `<!DOCTYPE html>
<html lang="${lang}">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>${name} – ${p.role}</title>
  <meta name="description" content="${p.description}" />
  <meta name="theme-color" content="#ffffff" />
  <link rel="canonical" href="${site}${p.path}" />
${langs.map(([l, x]) => `  <link rel="alternate" hreflang="${l}" href="${site}${x.path}" />`).join("\n")}
  <meta property="og:type" content="profile" />
  <meta property="og:url" content="${site}${p.path}" />
  <meta property="og:title" content="${name}" />
  <meta property="og:description" content="${p.role}" />
  <meta property="og:image" content="${site}/assets/images/profile.jpg" />
  <meta name="twitter:card" content="summary" />
  <script src="/assets/js/lang.js"></script>
  <link rel="preload" href="/assets/fonts/onest-latin-wght-normal.woff2" as="font" type="font/woff2" crossorigin />
  <link rel="stylesheet" href="/assets/css/style.css" />
</head>
<body>
  <header class="top">
    <div class="wrap">
      <a class="brand" href="${p.path}">${name}</a>
      <nav>
${Object.entries(p.nav).map(([id, label]) => `        <a href="#${id}">${label}</a>`).join("\n")}
      </nav>
      <div class="langs">
${langs.map(([l, x]) => `        <a href="${x.path}" data-lang="${l}" lang="${l}"${l === lang ? ' aria-current="page"' : ""}>${l.toUpperCase()}</a>`).join("\n")}
      </div>
    </div>
  </header>

  <main>
    <section class="hero">
      <img class="portrait" src="/assets/images/profile.jpg" alt="${name}" width="960" height="960" />
      <div class="hero-text">
        <h1>${name}</h1>
        <p class="role">${p.role}</p>
        ${p.intro.map((t) => `<p>${t}</p>`).join("\n        ")}
        <div class="actions">
          <a class="btn" id="cv" href="/assets/cv/${p.cv}" download>${p.cvLabel}</a>
          <a href="${contacts.telegram}" ${ext}>Telegram</a>
          <a href="mailto:${contacts.email}">Email</a>
          <a href="${contacts.linkedin}" ${ext}>LinkedIn</a>
        </div>
      </div>
    </section>

    <section class="block" id="experience">
      <div class="wrap split">
        <h2>${p.nav.experience}</h2>
        <ol>${p.jobs.map(job).join("")}
        </ol>
      </div>
    </section>

    <section class="block" id="skills">
      <div class="wrap split">
        <h2>${p.nav.skills}</h2>
        <dl>
          ${p.skillRows.map(row).join("\n          ")}
        </dl>
      </div>
    </section>

    <section class="block">
      <div class="wrap split">
        <h2>${p.education}</h2>
        <p class="degree"><strong>${p.degree[0]}</strong>${p.degree[1]}</p>
      </div>
    </section>
  </main>

  <footer id="contact">
    <div class="wrap split">
      <h2>${p.nav.contact}</h2>
      <dl>
        ${[
          [p.labels.phone, `<a href="tel:${contacts.phone.replace(/\s/g, "")}">${contacts.phone}</a>`],
          ["Telegram", `<a href="${contacts.telegram}" ${ext}>@zefarkov</a>`],
          [p.labels.email, `<a href="mailto:${contacts.email}">${contacts.email}</a>`],
          ["LinkedIn", `<a href="${contacts.linkedin}" ${ext}>in/zefarkov</a>`],
        ].map(row).join("\n        ")}
      </dl>
    </div>
    <div class="wrap foot"><span>${p.city}</span><a href="/game/">tetris</a></div>
  </footer>
  <script src="/assets/js/site.js"></script>
</body>
</html>
`;

for (const [lang, p] of langs) {
  const dir = join(root, p.path);
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "index.html"), page(lang, p));
}
const today = new Date().toISOString().slice(0, 10);
writeFileSync(join(root, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${langs.map(([, p]) => `  <url><loc>${site}${p.path}</loc><lastmod>${today}</lastmod></url>`).join("\n")}
</urlset>
`);
