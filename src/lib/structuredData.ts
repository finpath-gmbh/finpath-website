/**
 * Structured data (schema.org) about Finpath, built only from the content files.
 * Never add facts here that are not on the website (ratings, reviews, opening hours, prices).
 * Check changes with https://search.google.com/test/rich-results after deploying.
 */
import type { BlogPost } from "@/content/blog";
import { company } from "@/content/company";
import { brand } from "@/content/images";
import type { Service } from "@/content/services";
import type { FaqItem } from "@/content/types";
import { site } from "./site";

const context = "https://schema.org";

/** Absolute URL on the production domain. */
const absolute = (path: string) => new URL(path, site.url).toString();

/**
 * Finpath GmbH has one id on every site (also on finly.finpath.ch),
 * so search engines know it is the same company.
 */
export const organizationId = "https://finpath.ch/#organization";
const websiteId = `${site.url}/#website`;

const [postalCode, ...locality] = company.city.split(" ");

/** Finpath GmbH: name, address, contact and registry numbers from the imprint. */
export function organization() {
  return {
    "@type": "FinancialService",
    "@id": organizationId,
    name: company.legalName,
    alternateName: site.name,
    description: site.description,
    url: absolute("/"),
    logo: absolute(brand.logoPurple.src),
    image: absolute(brand.logoPurple.src),
    email: company.email,
    telephone: company.phone,
    address: {
      "@type": "PostalAddress",
      streetAddress: company.street,
      postalCode,
      addressLocality: locality.join(" "),
      addressRegion: "ZH",
      addressCountry: "CH",
    },
    areaServed: { "@type": "Country", name: "Schweiz" },
    identifier: [
      { "@type": "PropertyValue", name: "UID", value: company.uid },
      { "@type": "PropertyValue", name: "FINMA-Registernummer", value: company.finma },
    ],
    sameAs: [company.linkedin, company.instagram],
  };
}

/** The website itself, published by Finpath GmbH. */
export function website() {
  return {
    "@type": "WebSite",
    "@id": websiteId,
    name: site.name,
    url: absolute("/"),
    inLanguage: "de-CH",
    publisher: { "@id": organizationId },
  };
}

/** Organization and website together, for the root layout (every page). */
export function siteGraph() {
  return { "@context": context, "@graph": [organization(), website()] };
}

/** Breadcrumb trail, e.g. Startseite › Leistungen › Krankenkasse. */
export function breadcrumbs(items: { name: string; path: string }[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: absolute(item.path),
    })),
  };
}

/** Frequently asked questions of a page, exactly as shown on it. */
function faqPage(path: string, items: FaqItem[]) {
  return {
    "@type": "FAQPage",
    "@id": `${absolute(path)}#faq`,
    inLanguage: "de-CH",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };
}

/** A service page (/services/<slug>) with its breadcrumb trail and its questions, if it has any. */
export function serviceGraph(service: Service, faq?: FaqItem[]) {
  const path = `/services/${service.slug}`;
  return {
    "@context": context,
    "@graph": [
      {
        "@type": "Service",
        "@id": `${absolute(path)}#service`,
        name: service.title,
        description: service.intro,
        serviceType: service.category,
        url: absolute(path),
        image: absolute(service.illustration.src),
        provider: { "@id": organizationId },
        areaServed: { "@type": "Country", name: "Schweiz" },
      },
      breadcrumbs([
        { name: "Startseite", path: "/" },
        { name: "Leistungen", path: "/services" },
        { name: service.title, path },
      ]),
      ...(faq?.length ? [faqPage(path, faq)] : []),
    ],
  };
}

/** A blog post (/blog/<slug>) with its breadcrumb trail. Posts are written by Finpath, not a named person. */
export function blogPostGraph(post: BlogPost) {
  const path = `/blog/${post.slug}`;
  const finpath = { "@type": "Organization", "@id": organizationId, name: company.legalName, url: absolute("/") };
  return {
    "@context": context,
    "@graph": [
      {
        "@type": "BlogPosting",
        "@id": `${absolute(path)}#article`,
        headline: post.title,
        description: post.excerpt,
        image: [absolute(post.image.src)],
        datePublished: post.date,
        dateModified: post.updated ?? post.date,
        ...(post.keyPoints?.length ? { abstract: post.keyPoints.join(" ") } : {}),
        ...(post.sources?.length ? { citation: post.sources.map((source) => source.href) } : {}),
        articleSection: post.category,
        inLanguage: "de-CH",
        url: absolute(path),
        mainEntityOfPage: absolute(path),
        author: finpath,
        publisher: finpath,
        isPartOf: { "@id": websiteId },
      },
      breadcrumbs([
        { name: "Startseite", path: "/" },
        { name: "Blog", path: "/blog" },
        { name: post.title, path },
      ]),
      ...(post.faq?.length ? [faqPage(path, post.faq)] : []),
    ],
  };
}
