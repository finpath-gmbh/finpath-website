import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Service } from "@/content/services";

export type ServiceCardData = Pick<Service, "slug" | "title" | "category" | "summary" | "illustration">;

/** One service in the overview grid. The link covers the whole card. */
export function ServiceCard({ service, linkLabel }: { service: ServiceCardData; linkLabel: string }) {
  return (
    <article className="group relative flex h-full flex-col rounded-3xl border border-brand-purple/10 bg-white p-7 transition hover:-translate-y-1 hover:shadow-xl hover:shadow-brand-purple/10">
      <div className="mb-5 flex items-center justify-between">
        <Image
          src={service.illustration.src}
          width={service.illustration.width}
          height={service.illustration.height}
          alt=""
          sizes="96px"
          className="-my-2 h-24 w-24 object-contain transition duration-500 group-hover:scale-105"
        />
        <span className="rounded-full bg-brand-gold-soft px-3 py-1 text-[11px] font-semibold text-brand-ink/70">{service.category}</span>
      </div>
      <h3 className="text-lg font-semibold">
        <Link href={`/services/${service.slug}`} className="after:absolute after:inset-0 after:rounded-3xl">
          {service.title}
        </Link>
      </h3>
      <p className="mt-2 flex-1 text-sm text-brand-ink/65">{service.summary}</p>
      <span className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-brand-purple" aria-hidden="true">
        {linkLabel} <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
      </span>
    </article>
  );
}
