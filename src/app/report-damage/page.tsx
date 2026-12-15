import Image from "next/image";
import { Fragment } from "react";
import { MessageCircle, Phone, ShieldAlert } from "lucide-react";
import { ClaimPortalExplorer } from "@/components/contact/ClaimPortalExplorer";
import { Pfaedi } from "@/components/pfaedi/Pfaedi";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { claimEmergency, claimHero, claimMeta, claimPortals, claimTexts, claimTypes } from "@/content/contact";
import { photos } from "@/content/images";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(claimMeta, "/report-damage");

export default function ReportDamagePage() {
  const { numbers } = claimEmergency;
  return (
    <>
      <PageHero {...claimHero} mascot={<Pfaedi pose="wave" prop="umbrella" mood="worried" look="up" className="h-60 w-auto drop-shadow-xl" />} />

      <section className="container-fp pb-10">
        <Reveal>
          <div className="grid overflow-hidden rounded-[2.5rem] bg-brand-purple text-white lg:grid-cols-[1.1fr_0.9fr]">
            <div className="p-8 sm:p-10">
              <ShieldAlert className="h-9 w-9 text-brand-gold" aria-hidden="true" />
              <h2 className="mt-4 text-2xl font-bold">{claimEmergency.title}</h2>
              <p className="mt-2 text-white/75">
                {claimEmergency.intro}{" "}
                {numbers.map((n, i) => (
                  <Fragment key={n.number}>
                    <a href={`tel:${n.number}`} className="font-bold text-white underline-offset-4 hover:underline">
                      {n.number}
                    </a>{" "}
                    ({n.label}){i < numbers.length - 2 ? ", " : i === numbers.length - 2 ? ` ${claimEmergency.or} ` : " "}
                  </Fragment>
                ))}
                {claimEmergency.call} {claimEmergency.after}
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <a href={claimEmergency.phone.href} className="btn-gold">
                  <Phone className="h-4 w-4" aria-hidden="true" /> {claimEmergency.phone.label}
                </a>
                <a
                  href={claimEmergency.mail.href}
                  className="inline-flex items-center gap-2 rounded-full border border-white/30 px-5 py-3 text-sm font-semibold hover:bg-white/10"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" /> {claimEmergency.mail.label}
                </a>
              </div>
            </div>
            <div className="relative hidden lg:block">
              <Image src={photos.talk.src} alt={claimEmergency.imageAlt} fill sizes="(min-width: 1024px) 520px, 0px" className="object-cover" />
            </div>
          </div>
        </Reveal>
      </section>

      <section className="container-fp pb-24">
        <ClaimPortalExplorer portals={claimPortals} types={claimTypes} texts={claimTexts} />
        <p className="mt-6 text-xs text-brand-ink/50">{claimTexts.disclaimer}</p>
      </section>
    </>
  );
}
