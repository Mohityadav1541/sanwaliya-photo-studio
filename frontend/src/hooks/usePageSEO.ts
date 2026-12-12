import { useEffect } from "react";

const BASE_URL = "https://sanwaliya-photo-studio.vercel.app";
const DEFAULT_IMAGE = `${BASE_URL}/logo.png`;

export interface PageSEOOptions {
  title: string;
  description: string;
  path?: string;
  keywords?: string;
  noIndex?: boolean;
}

function upsertMeta(selector: string, attrName: string, attrValue: string, content: string) {
  let el = document.querySelector<HTMLMetaElement>(selector);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attrName, attrValue);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

/**
 * Updates document title, canonical URL, Open Graph, Twitter, and robots meta tags
 * for each SPA route so search engines index every public page cleanly.
 */
export function usePageSEO({
  title,
  description,
  path = "/",
  keywords,
  noIndex = false,
}: PageSEOOptions) {
  useEffect(() => {
    const normalizedPath = path.startsWith("/") ? path : `/${path}`;
    const canonicalUrl = normalizedPath === "/" ? `${BASE_URL}/` : `${BASE_URL}${normalizedPath}`;

    document.title = title;

    upsertMeta('meta[name="description"]', "name", "description", description);
    if (keywords) {
      upsertMeta('meta[name="keywords"]', "name", "keywords", keywords);
    }

    upsertMeta(
      'meta[name="robots"]',
      "name",
      "robots",
      noIndex
        ? "noindex, nofollow"
        : "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1"
    );

    // Canonical link
    let canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.setAttribute("rel", "canonical");
      document.head.appendChild(canonical);
    }
    canonical.setAttribute("href", canonicalUrl);

    // Open Graph & Twitter tags
    upsertMeta('meta[property="og:title"]', "property", "og:title", title);
    upsertMeta('meta[property="og:description"]', "property", "og:description", description);
    upsertMeta('meta[property="og:url"]', "property", "og:url", canonicalUrl);
    upsertMeta('meta[property="og:image"]', "property", "og:image", DEFAULT_IMAGE);

    upsertMeta('meta[name="twitter:title"]', "name", "twitter:title", title);
    upsertMeta('meta[name="twitter:description"]', "name", "twitter:description", description);
    upsertMeta('meta[name="twitter:image"]', "name", "twitter:image", DEFAULT_IMAGE);
  }, [title, description, path, keywords, noIndex]);
}
