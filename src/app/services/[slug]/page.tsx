import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, CalendarCheck, Check, Download, FileText, Lightbulb } from "lucide-react";
import { FaqSection, SourceList } from "@/components/ui/FaqSection";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { SmartLink } from "@/components/ui/SmartLink";
import { mailto } from "@/content/company";
import { getServiceFaq } from "@/content/service-faqs";
import { getService, relatedServices, serviceDetailTexts as t, serviceMeta, services } from "@/content/services";
import { JsonLd } from "@/components/seo/JsonLd";
import { pageMetadata } from "@/lib/metadata";
import { serviceGraph } from "@/lib/structuredData";

/** Every service page is fully prerendered; there is no half-empty fallback page for unknown addresses. */
export const ensureStatic = "navigation";

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: PageProps<"/services/[slug]">) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return {};
  return pageMetadata(serviceMeta(service), `/services/${service.slug}`, {
    image: { ...service.illustration, alt: service.title },
  });
}

export default async function ServicePage({ params }: PageProps<"/services/[slug]">) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();
  const related = relatedServices(service);
  const questions = getServiceFaq(service.slug);

  return (
    <div className="pb-20">
      <JsonLd data={serviceGraph(service, questions?.faq)} />
      <section className="relative overflow-hidden pt-32 pb-12 sm:pt-40">
        <div className="pointer-events-none absolute -top-40 -right-40 h-[30rem] w-[30rem] rounded-full bg-brand-gold/20 blur-3xl" />
        <div className="container-fp relative">
          <Link href="/services" className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-brand-ink/60 hover:text-brand-purple">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" /> {t.back}
          </Link>
          <div className="grid items-center gap-10 lg:grid-cols-[1.2fr_0.8fr]">
            <div className="fp-enter">
              <span className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-purple text-white">
                <Icon name={service.icon} className="h-6 w-6" />
              </span>
              <p className="eyebrow mt-6">{service.category}</p>
              <h1 className="mt-2 text-4xl font-bold tracking-tight sm:text-5xl">{service.title}</h1>
              <p className="lead mt-5 max-w-2xl">{service.intro}</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <SmartLink href={t.bookingCta.href} className="btn-primary">
                  {t.bookingCta.label} <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </SmartLink>
                <SmartLink href={service.factsheet} className="btn-secondary">
                  <FileText className="h-4 w-4" aria-hidden="true" /> {t.factsheetButton}
                </SmartLink>
              </div>
            </div>
            <div className="fp-enter fp-delay-1">
              <Image
                src={service.illustration.src}
                width={service.illustration.width}
                height={service.illustration.height}
                alt={`Illustration ${service.title}`}
                sizes="(min-width: 1024px) 384px, 90vw"
                preload
                className="mx-auto w-full max-w-sm drop-shadow-xl"
              />
            </div>
          </div>
        </div>
      </section>

      <div className="container-fp">
        <div className="grid gap-10 lg:grid-cols-[1fr_360px]">
          <div>
            <h2 className="text-3xl font-bold tracking-tight">
              {t.helpTitle.title} <span className="text-brand-gold">{t.helpTitle.highlight}</span>
            </h2>
            <div className="mt-6 space-y-4">
              {service.help.map((help, i) => (
                <Reveal key={help.title} delay={i * 0.05}>
                  <div className="rounded-[2rem] border border-brand-purple/10 bg-white p-7">
                    <h3 className="text-xl font-semibold">
                      <span className="text-brand-gold">#{i + 1}</span> {help.title}
                    </h3>
                    <p className="mt-3 text-brand-ink/70">{help.problem}</p>
                    <p className="mt-4 flex gap-3 rounded-2xl bg-brand-purple-soft p-4 text-brand-purple">
                      <Check className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
                      <span>
                        <strong>{t.solutionLabel}</strong> {help.solution}
                      </span>
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>

            {service.steps && (
              <div className="mt-14">
                <h2 className="text-2xl font-bold">{t.stepsTitle(service.steps.length)}</h2>
                <ol className="mt-6 grid gap-4 sm:grid-cols-2">
                  {service.steps.map((step, i) => (
                    <li key={step.title}>
                      <Reveal delay={i * 0.05} className="h-full">
                        <div className="h-full rounded-[1.75rem] bg-white p-6 shadow-sm ring-1 ring-brand-purple/10">
                          <span className="text-3xl font-bold text-brand-gold" aria-hidden="true">
                            {String(i + 1).padStart(2, "0")}
                          </span>
                          <h3 className="mt-2 font-semibold">{step.title}</h3>
                          <p className="mt-2 text-sm text-brand-ink/65">{step.text}</p>
                        </div>
                      </Reveal>
                    </li>
                  ))}
                </ol>
              </div>
            )}

            <h2 className="mt-14 text-2xl font-bold">{t.pointsTitle}</h2>
            <ul className="mt-4 space-y-3">
              {service.points.map((point) => (
                <li key={point} className="flex gap-3">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand-gold-soft text-brand-purple">
                    <Check className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span className="text-brand-ink/80">{point}</span>
                </li>
              ))}
            </ul>

            <div className="mt-12 rounded-[2rem] bg-brand-ink p-7 text-white sm:p-9">
              <div className="flex items-center gap-3">
                <Lightbulb className="h-6 w-6 text-brand-gold" aria-hidden="true" />
                <h2 className="text-xl font-semibold">{t.factsTitle}</h2>
              </div>
              <ul className="mt-5 space-y-3">
                {service.facts.map((fact) => (
                  <li key={fact} className="flex gap-3 text-white/80">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-gold" />
                    {fact}
                  </li>
                ))}
              </ul>
              <p className="mt-5 text-xs text-white/45">{t.factsNote}</p>
            </div>

            {questions && (
              <>
                <FaqSection title={t.faqTitle} items={questions.faq} />
                <SourceList title={t.sourcesTitle} sources={questions.sources} />
              </>
            )}

            <Reveal>
              <div className="relative mt-12 overflow-hidden rounded-[2.5rem] bg-linear-to-br from-brand-gold-soft to-white p-8 sm:p-10">
                <div className="grid items-center gap-8 sm:grid-cols-[1fr_auto]">
                  <div>
                    <h2 className="text-2xl font-bold">{t.factsheetTitle}</h2>
                    <p className="mt-2 text-brand-ink/70">{t.factsheetText(service.title)}</p>
                    <SmartLink href={service.factsheet} className="btn-gold mt-6">
                      <Download className="h-4 w-4" aria-hidden="true" /> {t.factsheetDownload}
                    </SmartLink>
                  </div>
                  <div className="hidden rotate-3 rounded-2xl bg-white p-5 shadow-xl sm:block sm:w-44" aria-hidden="true">
                    <FileText className="h-8 w-8 text-brand-purple" />
                    <p className="mt-3 text-sm leading-tight font-semibold">
                      Factsheet
                      <br />
                      {service.title}
                    </p>
                    <div className="mt-3 space-y-1.5">
                      {["w-[90%]", "w-[75%]", "w-[85%]", "w-[60%]"].map((width) => (
                        <div key={width} className={`h-1.5 rounded-full bg-brand-purple/15 ${width}`} />
                      ))}
                    </div>
                    <p className="mt-3 text-[10px] font-semibold tracking-wider text-brand-gold uppercase">PDF</p>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>

          <aside className="lg:sticky lg:top-28 lg:self-start">
            <div className="glass-card p-7">
              <CalendarCheck className="h-8 w-8 text-brand-gold" aria-hidden="true" />
              <h2 className="mt-4 text-xl font-semibold">{t.asideTitle}</h2>
              <p className="mt-2 text-sm text-brand-ink/65">{t.asideText(service.title)}</p>
              <SmartLink href={t.asidePrimary.href} className="btn-primary mt-6 w-full">
                {t.asidePrimary.label}
              </SmartLink>
              <a href={mailto(`Anfrage: ${service.title}`)} className="btn-secondary mt-3 w-full">
                {t.asideMail}
              </a>
              <ul className="mt-6 space-y-2 border-t border-brand-purple/10 pt-5 text-sm text-brand-ink/65">
                {t.asideBullets.map((bullet) => (
                  <li key={bullet} className="flex items-center gap-2">
                    <Check className="h-4 w-4 text-brand-gold" aria-hidden="true" />
                    {bullet}
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>

        {related.length > 0 && (
          <section className="mt-20">
            <h2 className="text-2xl font-semibold">{t.relatedTitle}</h2>
            <ul className="mt-6 grid gap-5 sm:grid-cols-3">
              {related.map((r) => (
                <li key={r.slug}>
                  <article className="group relative flex h-full items-center gap-4 rounded-3xl border border-brand-purple/10 bg-white p-5 transition hover:shadow-lg">
                    <Image
                      src={r.illustration.src}
                      width={r.illustration.width}
                      height={r.illustration.height}
                      alt=""
                      sizes="80px"
                      className="h-20 w-20 shrink-0 object-contain"
                    />
                    <div>
                      <h3 className="font-semibold">
                        <Link href={`/services/${r.slug}`} className="after:absolute after:inset-0 after:rounded-3xl">
                          {r.title}
                        </Link>
                      </h3>
                      <p className="mt-1 text-sm text-brand-ink/60">{r.summary}</p>
                      <span className="mt-2 inline-flex items-center gap-1 text-sm font-semibold text-brand-purple" aria-hidden="true">
                        {t.relatedLink} <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
                      </span>
                    </div>
                  </article>
                </li>
              ))}
            </ul>
          </section>
        )}
      </div>
    </div>
  );
}
