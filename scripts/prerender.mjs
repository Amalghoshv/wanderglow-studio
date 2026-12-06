import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, "..");
const distDir = path.join(rootDir, "dist");
const ssrDir = path.join(rootDir, "dist-ssr");

const BASE_URL = "https://www.packlogue.com";

const routes = [
  "/",
  "/about",
  "/services",
  "/destinations",
  "/packages",
  "/packages-overview",
  "/contact",
  "/privacy-policy",
  "/404",
];

function escapeAttr(str) {
  return str
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function replaceMetaByName(html, name, content) {
  const escaped = escapeAttr(content);
  const regex = new RegExp(`(<meta\\s+name="${name}"\\s+content=")[^"]*("\\s*/?>)`, "i");
  return html.replace(regex, (_, prefix, suffix) => `${prefix}${escaped}${suffix}`);
}

function replaceMetaByProp(html, property, content) {
  const escaped = escapeAttr(content);
  const regex = new RegExp(`(<meta\\s+property="${property}"\\s+content=")[^"]*("\\s*/?>)`, "i");
  return html.replace(regex, (_, prefix, suffix) => `${prefix}${escaped}${suffix}`);
}

function replaceHreflangAndCanonical(html, canonicalUrl) {
  const escaped = escapeAttr(canonicalUrl);
  html = html.replace(
    /(<link\s+rel="canonical"\s+href=")[^"]*("\s*\/?>)/i,
    (_, prefix, suffix) => `${prefix}${escaped}${suffix}`,
  );
  html = html.replace(
    /(<link\s+rel="alternate"\s+hreflang="en-IN"\s+href=")[^"]*("\s*\/?>)/i,
    (_, prefix, suffix) => `${prefix}${escaped}${suffix}`,
  );
  html = html.replace(
    /(<link\s+rel="alternate"\s+hreflang="en"\s+href=")[^"]*("\s*\/?>)/i,
    (_, prefix, suffix) => `${prefix}${escaped}${suffix}`,
  );
  html = html.replace(
    /(<link\s+rel="alternate"\s+hreflang="x-default"\s+href=")[^"]*("\s*\/?>)/i,
    (_, prefix, suffix) => `${prefix}${escaped}${suffix}`,
  );
  return html;
}

async function run() {
  const templatePath = path.join(distDir, "index.html");
  const template = fs.readFileSync(templatePath, "utf-8");

  const ssrEntryUrl = pathToFileURL(path.join(ssrDir, "entry-server.js")).href;
  const { render } = await import(ssrEntryUrl);

  // Locate hashed hero image in dist/assets for preload hint
  const assetsDir = path.join(distDir, "assets");
  let heroPreloadTag = "";
  if (fs.existsSync(assetsDir)) {
    const assetFiles = fs.readdirSync(assetsDir);
    const hero640 = assetFiles.find((f) => /^hero-kerala-640-.*\.jpg$/.test(f));
    const heroFull = assetFiles.find((f) => /^hero-kerala-(?!640-|thumb-).*\.jpg$/.test(f));
    if (hero640 && heroFull) {
      heroPreloadTag = `\n    <link rel="preload" as="image" href="/assets/${heroFull}" imagesrcset="/assets/${hero640} 640w, /assets/${heroFull} 1400w" imagesizes="100vw" fetchpriority="high" />`;
    } else if (heroFull) {
      heroPreloadTag = `\n    <link rel="preload" as="image" href="/assets/${heroFull}" fetchpriority="high" />`;
    }
  }

  for (const route of routes) {
    const { html: appHtml, title, description, ogTitle, ogDescription } = await render(route);

    let pageHtml = template.replace('<div id="root"></div>', `<div id="root">${appHtml}</div>`);

    const is404 = route === "/404";
    const canonicalUrl = is404 ? `${BASE_URL}/` : `${BASE_URL}${route === "/" ? "/" : route}`;

    if (is404) {
      pageHtml = pageHtml.replace(
        /<title>[^<]*<\/title>/i,
        "<title>404 — Page Not Found | Packlogue Holidays</title>",
      );
      pageHtml = replaceMetaByName(pageHtml, "robots", "noindex, nofollow");
    } else {
      if (title) {
        pageHtml = pageHtml.replace(
          /<title>[^<]*<\/title>/i,
          () => `<title>${escapeAttr(title)}</title>`,
        );
        pageHtml = replaceMetaByName(pageHtml, "twitter:title", title);
      }
      if (description) {
        pageHtml = replaceMetaByName(pageHtml, "description", description);
        pageHtml = replaceMetaByName(pageHtml, "twitter:description", description);
      }
      if (ogTitle) {
        pageHtml = replaceMetaByProp(pageHtml, "og:title", ogTitle);
      }
      if (ogDescription) {
        pageHtml = replaceMetaByProp(pageHtml, "og:description", ogDescription);
      }
      pageHtml = replaceMetaByProp(pageHtml, "og:url", canonicalUrl);
      pageHtml = replaceHreflangAndCanonical(pageHtml, canonicalUrl);
    }

    if (heroPreloadTag && !is404 && route !== "/packages-overview" && route !== "/privacy-policy") {
      pageHtml = pageHtml.replace("</head>", `${heroPreloadTag}\n  </head>`);
    }

    const bingCode = process.env.VITE_BING_VERIFICATION;
    if (bingCode) {
      pageHtml = pageHtml.replace(
        "</head>",
        `    <meta name="msvalidate.01" content="${escapeAttr(bingCode)}" />\n  </head>`,
      );
    }

    const googleCode = process.env.VITE_GOOGLE_VERIFICATION;
    if (googleCode) {
      pageHtml = pageHtml.replace(
        "</head>",
        `    <meta name="google-site-verification" content="${escapeAttr(googleCode)}" />\n  </head>`,
      );
    }

    const gaId = process.env.VITE_GA_MEASUREMENT_ID;
    if (gaId) {
      const gaSnippet = `\n    <script async src="https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(gaId)}"></script>\n    <script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${escapeAttr(gaId)}');</script>`;
      pageHtml = pageHtml.replace("</head>", `${gaSnippet}\n  </head>`);
    }

    let outFile;
    if (route === "/") {
      outFile = path.join(distDir, "index.html");
    } else if (is404) {
      outFile = path.join(distDir, "404.html");
    } else {
      const subDir = path.join(distDir, route.slice(1));
      fs.mkdirSync(subDir, { recursive: true });
      outFile = path.join(subDir, "index.html");
    }

    fs.writeFileSync(outFile, pageHtml, "utf-8");
    console.log(`Prerendered ${route} -> ${path.relative(rootDir, outFile)}`);
  }

  fs.rmSync(ssrDir, { recursive: true, force: true });
}

run().catch((err) => {
  console.error("Prerender failed:", err);
  process.exit(1);
});
