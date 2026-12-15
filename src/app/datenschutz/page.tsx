import { FileText } from "lucide-react";
import { Pfaedi } from "@/components/pfaedi/Pfaedi";
import { PageHero } from "@/components/ui/PageHero";
import { SmartLink } from "@/components/ui/SmartLink";
import { datenschutzDocument, datenschutzHero, datenschutzMeta } from "@/content/legal";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(datenschutzMeta, "/datenschutz");

/** The privacy policy itself is a PDF; this page links to it so /datenschutz stays a real page. */
export default function DatenschutzPage() {
  return (
    <>
      <PageHero {...datenschutzHero} mascot={<Pfaedi pose="hold" prop="shield" hat="white" mood="neutral" className="h-52 w-auto drop-shadow-xl" />} />
      <section className="container-fp max-w-3xl pb-24">
        <div className="glass-card flex flex-col items-start gap-5 p-8 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-4">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-brand-purple-soft text-brand-purple">
              <FileText className="h-6 w-6" aria-hidden="true" />
            </span>
            <div>
              <h2 className="font-semibold">{datenschutzDocument.title}</h2>
              <p className="text-sm text-brand-ink/60">{datenschutzDocument.version}</p>
            </div>
          </div>
          <SmartLink href={datenschutzDocument.href} className="btn-primary">
            {datenschutzDocument.label}
          </SmartLink>
        </div>
      </section>
    </>
  );
}
