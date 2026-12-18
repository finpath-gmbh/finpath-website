import { FileText } from "lucide-react";
import { Pfaedi } from "@/components/pfaedi/Pfaedi";
import { PageHero } from "@/components/ui/PageHero";
import { SmartLink } from "@/components/ui/SmartLink";
import { privacyPolicySections, privacyPolicyVersion } from "@/content/datenschutz";
import { datenschutzDocument, datenschutzHero, datenschutzMeta } from "@/content/legal";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(datenschutzMeta, "/datenschutz");

/** Styles for the policy text, which comes as plain HTML from src/content/datenschutz.ts. */
const policyText =
  "text-[0.95rem] leading-relaxed text-brand-ink/80 [&_a]:font-medium [&_a]:text-brand-purple [&_a]:underline [&_a]:underline-offset-2 [&_b]:font-semibold [&_b]:text-brand-ink [&_li]:mt-1.5 [&_p]:mt-3 [&_table]:mt-4 [&_table]:w-full [&_table]:text-left [&_table]:text-sm [&_td]:border-b [&_td]:border-brand-purple/10 [&_td]:py-2.5 [&_td]:pr-3 [&_td]:align-top [&_th]:border-b [&_th]:border-brand-purple/20 [&_th]:py-2 [&_th]:pr-3 [&_th]:font-semibold [&_th]:text-brand-ink [&_ul]:mt-3 [&_ul]:list-disc [&_ul]:pl-5";

/** The privacy policy as readable HTML, with the same text as a PDF download. */
export default function DatenschutzPage() {
  return (
    <>
      <PageHero {...datenschutzHero} mascot={<Pfaedi pose="hold" prop="shield" hat="white" mood="neutral" className="h-52 w-auto drop-shadow-xl" />} />
      <section className="container-fp max-w-3xl pb-24">
        <div className="glass-card flex flex-col items-start gap-5 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
          <div className="flex items-center gap-4">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-brand-purple-soft text-brand-purple">
              <FileText className="h-6 w-6" aria-hidden="true" />
            </span>
            <div>
              <p className="font-semibold">{datenschutzDocument.title}</p>
              <p className="text-sm text-brand-ink/60">{datenschutzDocument.version}</p>
            </div>
          </div>
          <SmartLink href={datenschutzDocument.href} className="btn-primary">
            {datenschutzDocument.label}
          </SmartLink>
        </div>

        <nav aria-label="Inhalt" className="mt-10 rounded-[1.75rem] border border-brand-purple/10 bg-white p-6 sm:p-8">
          <p className="text-xs font-semibold tracking-wider text-brand-gold uppercase">Inhalt</p>
          <ol className="mt-3 grid gap-1.5 text-sm sm:grid-cols-2">
            {privacyPolicySections.map((section, i) => (
              <li key={section.title}>
                <a href={`#ziffer-${i + 1}`} className="text-brand-ink/75 hover:text-brand-purple">
                  {section.title}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <article className="mt-10 rounded-[1.75rem] border border-brand-purple/10 bg-white p-6 sm:p-10">
          <p className="text-sm text-brand-ink/55">{privacyPolicyVersion}</p>
          {privacyPolicySections.map((section, i) => (
            <section key={section.title} id={`ziffer-${i + 1}`} className="scroll-mt-28 pt-8 first-of-type:pt-4">
              <h2 className="text-xl font-semibold text-brand-ink">{section.title}</h2>
              <div className={section.html.includes("<table") ? `${policyText} overflow-x-auto` : policyText} dangerouslySetInnerHTML={{ __html: section.html }} />
            </section>
          ))}
          <p className="mt-10 border-t border-brand-purple/10 pt-6 text-sm text-brand-ink/70">
            Datenschutzanfragen: <a href="mailto:info@finpath.ch" className="font-medium text-brand-purple underline underline-offset-2">info@finpath.ch</a>
          </p>
        </article>
      </section>
    </>
  );
}
