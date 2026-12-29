import Image from "next/image";
import { Pfaedi } from "@/components/pfaedi/Pfaedi";
import { CtaBanner } from "@/components/ui/CtaBanner";
import { Icon } from "@/components/ui/Icon";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHead } from "@/components/ui/SectionHead";
import { SmartLink } from "@/components/ui/SmartLink";
import { advisorTechCta, advisorTechHero, advisorTechMeta, supportAi, techBanner, techTools, timeSavings } from "@/content/advisor";
import { photos } from "@/content/images";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(advisorTechMeta, "/berater/technologie");

const formatHours = (hours: number) => hours.toLocaleString("de-CH");

export default function AdvisorTechPage() {
  const before = timeSavings.rows.reduce((sum, row) => sum + row.before, 0);
  const after = timeSavings.rows.reduce((sum, row) => sum + row.after, 0);
  const width = (hours: number) => `${Math.min(100, (hours / timeSavings.scaleHours) * 100)}%`;

  return (
    <>
      <PageHero {...advisorTechHero} mascot={<Pfaedi pose="hold" prop="laptop" hat="grey" mood="grin" className="h-56 w-auto drop-shadow-xl" />} />
      <section className="container-fp pb-12">
        <Reveal>
          <div className="relative h-64 overflow-hidden rounded-[2.5rem] sm:h-80">
            <Image src={photos.dev.src} alt={techBanner.imageAlt} fill sizes="(min-width: 1280px) 1200px, 100vw" className="object-cover" />
            <div className="absolute inset-0 bg-linear-to-r from-brand-purple/80 via-brand-purple/30 to-transparent" />
            <p className="absolute bottom-8 left-8 max-w-md text-2xl font-semibold text-white">{techBanner.text}</p>
          </div>
        </Reveal>
      </section>
      <section className="container-fp pb-20">
        <ul className="grid gap-6 md:grid-cols-3">
          {techTools.map((tool, i) => (
            <li key={tool.name}>
              <Reveal delay={i * 0.08} className="h-full">
                <div className="h-full overflow-hidden rounded-[2rem] border border-brand-purple/10 bg-white">
                  <div className="bg-linear-to-b from-brand-purple-soft to-white p-6">
                    <Image {...tool.image} alt={`${tool.name} – ${tool.tagline}`} sizes="340px" className="mx-auto h-44 w-auto object-contain drop-shadow-xl" />
                  </div>
                  <div className="p-7">
                    <p className="eyebrow">{tool.tagline}</p>
                    <h2 className="mt-2 text-xl font-semibold">
                      {tool.name}
                      {"note" in tool && <sup aria-hidden="true">*</sup>}
                    </h2>
                    <p className="mt-2 text-sm text-brand-ink/65">{tool.text}</p>
                    {"note" in tool && <p className="mt-3 text-xs text-brand-ink/50">* {tool.note}</p>}
                    {"link" in tool && tool.link && (
                      <SmartLink href={tool.link.href} className="mt-4 inline-block text-sm font-semibold text-brand-purple underline underline-offset-4">
                        {tool.link.label}
                      </SmartLink>
                    )}
                  </div>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </section>
      <section className="fp-lines fp-lines-dark fp-slant bg-brand-purple text-white">
        <div className="container-fp grid items-center gap-12 lg:grid-cols-2">
          <SectionHead {...supportAi.head} light />
          <ol className="space-y-3">
            {supportAi.steps.map((step, i) => (
              <li key={step.title}>
                <Reveal delay={i * 0.06}>
                  <div className="flex gap-4 fp-block rounded-2xl bg-white/10 p-5">
                    <Icon name={step.icon} className="h-6 w-6 shrink-0 text-brand-gold" />
                    <div>
                      <h3 className="font-semibold">{step.title}</h3>
                      <p className="text-sm text-white/70">{step.text}</p>
                    </div>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <section className="container-fp py-20">
        <SectionHead eyebrow={timeSavings.eyebrow} title={timeSavings.title(Math.round(before - after))} text={timeSavings.text} />
        <Reveal>
          <ul className="space-y-3">
            {timeSavings.rows.map((row) => (
              <li key={row.task} className="grid items-center gap-3 sm:grid-cols-[1fr_2fr]">
                <span className="text-sm font-medium">{row.task}</span>
                <div className="relative h-8 overflow-hidden rounded-full bg-brand-purple-soft">
                  <div className="absolute inset-y-0 left-0 rounded-full bg-brand-ink/15" style={{ width: width(row.before) }} />
                  <div className="absolute inset-y-0 left-0 rounded-full bg-brand-purple" style={{ width: width(row.after) }} />
                  <span className="absolute inset-y-0 right-3 flex items-center text-xs font-semibold text-brand-ink/60">
                    {formatHours(row.before)} h → {formatHours(row.after)} h
                  </span>
                </div>
              </li>
            ))}
          </ul>
          <div className="flex flex-wrap gap-4 pt-4 text-xs text-brand-ink/60">
            <span className="inline-flex items-center gap-2">
              <span className="h-3 w-3 rounded-full bg-brand-ink/15" />
              {timeSavings.legend.before} ({formatHours(before)} h)
            </span>
            <span className="inline-flex items-center gap-2">
              <span className="h-3 w-3 rounded-full bg-brand-purple" />
              {timeSavings.legend.after} ({formatHours(after)} h)
            </span>
          </div>
        </Reveal>
      </section>
      <CtaBanner {...advisorTechCta} />
    </>
  );
}
