import { blogPosts } from "@/content/blog";
import { company, links } from "@/content/company";
import { services } from "@/content/services";
import { site } from "@/lib/site";

/**
 * /llms.txt: a short overview of the site for AI assistants (https://llmstxt.org).
 * Built from the content files at build time, so it never lags behind the pages.
 * Google ignores this file; some other assistants may read it.
 */
export function GET() {
  const link = (title: string, path: string, text: string) => `- [${title}](${site.url}${path}): ${text}`;
  const lines = [
    `# ${site.name}`,
    "",
    `> ${site.description}`,
    "",
    `${company.legalName}, ${company.street}, ${company.city}, ${company.country}. FINMA-Registernummer ${company.finma}, UID ${company.uid}. Kontakt: ${company.email}, ${company.phone}.`,
    "",
    "## Leistungen",
    "",
    ...services.map((s) => link(s.title, `/services/${s.slug}`, s.summary)),
    "",
    "## Ratgeber",
    "",
    ...blogPosts.map((p) => link(p.title, `/blog/${p.slug}`, p.excerpt)),
    "",
    "## Über Finpath",
    "",
    link("Über uns", "/about", "Team, Experten und Arbeitsweise."),
    link("Kontakt", "/contact", "Adresse, Telefon und Anfrageformular."),
    link("Karriere", "/berater", "Informationen für Finanzberaterinnen und Finanzberater."),
    `- [Finly](${links.finly}): CRM der ${company.legalName} für Finanz- und Versicherungsberater.`,
    "",
  ];
  return new Response(lines.join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
