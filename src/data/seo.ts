import { getProfile } from "./profile";
import type { Project } from "./projects";
import type { Locale } from "../i18n/config";

const FALLBACK_SITE = "https://basha-pasha.com";

export function buildHomeStructuredData(locale: Locale, siteUrl: URL | undefined, pageUrl: string, title: string, description: string) {
  const origin = (siteUrl ?? new URL(FALLBACK_SITE)).origin;
  const profile = getProfile(locale);
  const sameAs = profile.socials
    .map((social) => social.href)
    .filter((href) => href.startsWith("https://"));

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": `${origin}/#person`,
        name: profile.name,
        alternateName: ["Павло Баша", "Pavel Basha", "Pavlo Basha"],
        jobTitle: profile.role,
        description: profile.intro,
        url: `${origin}/${locale}/`,
        address: {
          "@type": "PostalAddress",
          addressCountry: "UA",
        },
        knowsAbout: [
          "Mobile Application Development",
          "iOS Development",
          "Android Development",
          "Web Development",
          "Digital Product Design",
          "Telegram Bots",
        ],
        sameAs,
      },
      {
        "@type": "WebSite",
        "@id": `${origin}/#website`,
        url: `${origin}/`,
        name: locale === "uk" ? "Павло Баша — Портфоліо" : "Pavel Basha — Portfolio",
        alternateName: ["Павло Баша", "Pavel Basha", "Pavlo Basha"],
        inLanguage: ["uk", "en"],
        author: {
          "@id": `${origin}/#person`,
        },
      },
      {
        "@type": "ProfilePage",
        "@id": `${pageUrl}#webpage`,
        url: pageUrl,
        name: title,
        description,
        inLanguage: locale,
        isPartOf: {
          "@id": `${origin}/#website`,
        },
        mainEntity: {
          "@id": `${origin}/#person`,
        },
      },
    ],
  };
}

export function buildProjectStructuredData(
  locale: Locale,
  siteUrl: URL | undefined,
  pageUrl: string,
  title: string,
  project: Project,
) {
  const base = siteUrl ?? new URL(FALLBACK_SITE);
  const origin = base.origin;
  const profile = getProfile(locale);
  const sameAs = profile.socials
    .map((social) => social.href)
    .filter((href) => href.startsWith("https://"));
  const imageUrl = new URL(project.image, base).toString();

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": `${origin}/#person`,
        name: profile.name,
        alternateName: ["Павло Баша", "Pavel Basha", "Pavlo Basha"],
        jobTitle: profile.role,
        url: `${origin}/${locale}/`,
        sameAs,
      },
      {
        "@type": "CreativeWork",
        "@id": `${pageUrl}#work`,
        name: project.title,
        headline: title,
        description: project.shortDescription,
        url: pageUrl,
        image: imageUrl,
        dateCreated: project.year,
        inLanguage: locale,
        keywords: project.tags.join(", "),
        creator: {
          "@id": `${origin}/#person`,
        },
        sameAs: project.url,
      },
    ],
  };
}
