import { Pfaedi } from "@/components/pfaedi/Pfaedi";
import { PageHero } from "@/components/ui/PageHero";
import { SmartLink } from "@/components/ui/SmartLink";
import { impressumDetails, impressumHero, impressumMeta, impressumSections } from "@/content/legal";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(impressumMeta, "/impressum");

export default function ImpressumPage() {
  return (
    <>
      <PageHero {...impressumHero} mascot={<Pfaedi pose="hold" prop="doc" hat="white" mood="neutral" className="h-52 w-auto drop-shadow-xl" />} />
      <section className="container-fp max-w-3xl pb-24">
        <dl>
          {impressumDetails.map((row) => {
            const value = row.lines.flatMap((line, i) => (i === 0 ? [line] : [<br key={i} />, line]));
            return (
              <div key={row.label} className="grid gap-1 border-b border-brand-purple/10 py-4 sm:grid-cols-[220px_1fr]">
                <dt className="text-sm font-semibold text-brand-ink/60">{row.label}</dt>
                <dd>
                  {row.href ? (
                    <SmartLink href={row.href} className="text-brand-purple">
                      {value}
                    </SmartLink>
                  ) : (
                    value
                  )}
                </dd>
              </div>
            );
          })}
        </dl>
        {impressumSections.map((section) => (
          <section key={section.title}>
            <h2 className="mt-12 text-xl font-semibold">{section.title}</h2>
            <p className="mt-3 text-brand-ink/70">{section.text}</p>
          </section>
        ))}
      </section>
    </>
  );
}
