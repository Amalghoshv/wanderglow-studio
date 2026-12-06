import { useEffect } from "react";
import { useLocation, useMatches, useRouter } from "@tanstack/react-router";

const BASE_URL = "https://www.packlogue.com";
const DEFAULT_OG_IMAGE = `${BASE_URL}/og-image.jpg`;

function upsertMeta(attr: "name" | "property", key: string, content: string) {
  let el = document.querySelector(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

function upsertLink(rel: string, href: string, hreflang?: string) {
  const selector = hreflang
    ? `link[rel="${rel}"][hreflang="${hreflang}"]`
    : `link[rel="${rel}"]:not([hreflang])`;
  let el = document.querySelector(selector);
  if (!el) {
    el = document.createElement("link");
    el.setAttribute("rel", rel);
    if (hreflang) el.setAttribute("hreflang", hreflang);
    document.head.appendChild(el);
  }
  el.setAttribute("href", href);
}

export function SEO() {
  const matches = useMatches();
  const router = useRouter();
  const { pathname } = useLocation();

  useEffect(() => {
    const canonicalPath = pathname === "/" ? "/" : pathname.replace(/\/+$/, "");
    const canonicalUrl = `${BASE_URL}${canonicalPath}`;

    upsertLink("canonical", canonicalUrl);
    upsertLink("alternate", canonicalUrl, "en-IN");
    upsertLink("alternate", canonicalUrl, "en");
    upsertLink("alternate", canonicalUrl, "x-default");
    upsertMeta("property", "og:url", canonicalUrl);

    const headMatch = [...matches].reverse().find((match) => {
      const route = (match as { route?: { options?: { head?: unknown } } }).route
        ?? router.routesById?.[match.routeId as keyof typeof router.routesById];
      return typeof route?.options?.head === "function";
    });

    if (headMatch) {
      const route = (headMatch as { route?: { options?: { head?: () => { meta?: Array<Record<string, string>> } } } }).route
        ?? (router.routesById?.[headMatch.routeId as keyof typeof router.routesById] as {
          options?: { head?: () => { meta?: Array<Record<string, string>> } };
        });
      const head = route?.options?.head?.();

      if (head?.meta) {
        let resolvedTitle = "";
        let resolvedDesc = "";

        head.meta.forEach((meta) => {
          if (meta.title) {
            document.title = meta.title;
            resolvedTitle = meta.title;
          } else if (meta.name && meta.content) {
            upsertMeta("name", meta.name, meta.content);
            if (meta.name === "description") resolvedDesc = meta.content;
          } else if (meta.property && meta.content) {
            upsertMeta("property", meta.property, meta.content);
          }
        });

        if (resolvedTitle) {
          upsertMeta("name", "twitter:title", resolvedTitle);
        }
        if (resolvedDesc) {
          upsertMeta("name", "twitter:description", resolvedDesc);
        }
        upsertMeta("property", "og:image", DEFAULT_OG_IMAGE);
        upsertMeta("name", "twitter:image", DEFAULT_OG_IMAGE);
      }
    }
  }, [matches, pathname, router]);

  useEffect(() => {
    const bingCode = import.meta.env.VITE_BING_VERIFICATION;
    if (bingCode) {
      upsertMeta("name", "msvalidate.01", bingCode);
    }

    const googleCode = import.meta.env.VITE_GOOGLE_VERIFICATION;
    if (googleCode) {
      upsertMeta("name", "google-site-verification", googleCode);
    }

    const gaId = import.meta.env.VITE_GA_MEASUREMENT_ID;
    if (gaId && !document.getElementById("ga4-gtag")) {
      const script = document.createElement("script");
      script.id = "ga4-gtag";
      script.async = true;
      script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(gaId)}`;
      document.head.appendChild(script);

      const inline = document.createElement("script");
      inline.textContent = `window.dataLayer = window.dataLayer || []; function gtag(){dataLayer.push(arguments);} gtag('js', new Date()); gtag('config', '${gaId}');`;
      document.head.appendChild(inline);
    }
  }, []);

  return null;
}
