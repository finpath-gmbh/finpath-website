import { Briefcase, Check, Clock, MapPin, Sparkles } from "lucide-react";
import { Pfaedi } from "@/components/pfaedi/Pfaedi";
import { PageHero } from "@/components/ui/PageHero";
import { PhotoStrip } from "@/components/ui/PhotoStrip";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHead } from "@/components/ui/SectionHead";
import { SmartLink } from "@/components/ui/SmartLink";
import { applySteps, careerHero, careerMeta, careerPhotos, jobBenefits, jobLabels, jobs } from "@/content/advisor";
import { company } from "@/content/company";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(careerMeta, "/career");

function CheckList({ title, items }: { title: string; items: string[] }) {
  return (
    <div>
      <h3 className="font-semibold">{title}</h3>
      <ul className="mt-3 space-y-2">
        {items.map((item) => (
          <li key={item} className="flex gap-2 text-sm text-brand-ink/75">
            <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand-purple" aria-hidden="true" />
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function CareerPage() {
  return (
    <>
      <PageHero {...careerHero} mascot={<Pfaedi pose="wave" prop="doc" mood="happy" className="h-56 w-auto drop-shadow-xl" />} />
      <section className="container-fp pb-16">
        <PhotoStrip photos={careerPhotos} />
      </section>
      <section className="container-fp space-y-6 pb-20">
        {jobs.map((job, i) => (
          <Reveal key={job.title} delay={i * 0.06}>
            <article className="rounded-[2rem] border border-brand-purple/10 bg-white p-7 sm:p-10">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <h2 className="flex items-center gap-3 text-2xl font-semibold">
                    <Briefcase className="h-6 w-6 text-brand-gold" aria-hidden="true" />
                    {job.title}
                  </h2>
                  <ul className="mt-3 flex flex-wrap gap-2 text-xs font-medium text-brand-ink/60">
                    {[
                      { icon: Clock, text: job.workload },
                      { icon: MapPin, text: job.location },
                      { icon: Sparkles, text: job.start },
                    ].map(({ icon: ItemIcon, text }) => (
                      <li key={text} className="inline-flex items-center gap-1 rounded-full bg-brand-paper px-3 py-1">
                        <ItemIcon className="h-3 w-3" aria-hidden="true" />
                        {text}
                      </li>
                    ))}
                  </ul>
                </div>
                <SmartLink href={jobLabels.apply.href} className="btn-primary">
                  {jobLabels.apply.label}
                </SmartLink>
              </div>
              <div className="mt-8 grid gap-8 md:grid-cols-2">
                <CheckList title={jobLabels.tasks} items={job.tasks} />
                <CheckList title={jobLabels.profile} items={job.profile} />
              </div>
            </article>
          </Reveal>
        ))}
      </section>
      <section className="fp-lines fp-lines-dark fp-slant bg-brand-purple text-white">
        <div className="container-fp">
          <SectionHead {...jobBenefits.head} light />
          <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {jobBenefits.items.map((benefit, i) => (
              <li key={benefit}>
                <Reveal delay={i * 0.04}>
                  <div className="fp-block rounded-2xl bg-white/10 px-5 py-4 font-medium">{benefit}</div>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section className="container-fp py-20">
        <SectionHead {...applySteps.head} center />
        <ol className="grid gap-5 md:grid-cols-3">
          {applySteps.steps.map((step, i) => (
            <li key={step.title}>
              <Reveal delay={i * 0.08} className="h-full">
                <div className="glass-card h-full p-7">
                  <span className="text-4xl font-bold text-brand-gold" aria-hidden="true">
                    {i + 1}
                  </span>
                  <h3 className="mt-3 text-lg font-semibold">{step.title}</h3>
                  <p className="mt-2 text-sm text-brand-ink/65">{step.text}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
        <div className="mt-10 text-center">
          <SmartLink href={applySteps.cta.href} className="btn-primary">
            {applySteps.cta.label}
          </SmartLink>
          <p className="mt-3 text-sm text-brand-ink/55">
            {applySteps.alternative}{" "}
            <a className="text-brand-purple underline" href={`mailto:${company.email}`}>
              {company.email}
            </a>
          </p>
        </div>
      </section>
    </>
  );
}
