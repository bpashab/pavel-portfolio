import type { APIRoute } from "astro";
import { projects } from "../data/projects";
import { defaultLocale, locales, localizePath } from "../i18n/config";

const FALLBACK_SITE = "https://basha-pasha.com";

function escapeXml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&apos;");
}

export const GET: APIRoute = ({ site }) => {
  const baseUrl = site ?? new URL(FALLBACK_SITE);

  const routeSuffixes = ["/", ...projects.map((project) => `/projects/${project.slug}/`)];

  const urlEntries = routeSuffixes.flatMap((suffix) =>
    locales.map((locale) => {
      const pagePath = `/${locale}${suffix}`;
      const loc = new URL(pagePath, baseUrl).toString();

      const alternates = locales
        .map((altLocale) => {
          const altHref = new URL(localizePath(pagePath, altLocale), baseUrl).toString();
          return `    <xhtml:link rel="alternate" hreflang="${altLocale}" href="${escapeXml(altHref)}" />`;
        })
        .join("\n");

      const xDefaultHref = new URL(localizePath(pagePath, defaultLocale), baseUrl).toString();

      return [
        "  <url>",
        `    <loc>${escapeXml(loc)}</loc>`,
        alternates,
        `    <xhtml:link rel="alternate" hreflang="x-default" href="${escapeXml(xDefaultHref)}" />`,
        "  </url>",
      ].join("\n");
    }),
  );

  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">',
    ...urlEntries,
    "</urlset>",
    "",
  ].join("\n");

  return new Response(xml, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
    },
  });
};
