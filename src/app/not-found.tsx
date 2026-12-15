import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { pfaediArt } from "@/content/images";
import { notFoundTexts } from "@/content/navigation";

export const metadata: Metadata = {
  title: notFoundTexts.title,
  robots: { index: false },
};

export default function NotFound() {
  return (
    <section className="container-fp flex flex-col items-center pt-40 pb-24 text-center">
      <Image {...pfaediArt.shrug} alt="" sizes="192px" className="h-48 w-auto drop-shadow-xl" />
      <p className="eyebrow mt-8">404</p>
      <h1 className="mt-3 text-4xl font-bold tracking-tight">{notFoundTexts.title}</h1>
      <p className="lead mt-4 max-w-xl">{notFoundTexts.text}</p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link href="/" className="btn-primary">
          {notFoundTexts.home} <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
        <Link href="/services" className="btn-secondary">
          {notFoundTexts.services}
        </Link>
      </div>
    </section>
  );
}
