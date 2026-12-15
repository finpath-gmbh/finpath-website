import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Clock } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { formatPostDate, type BlogPost } from "@/content/blog";

export function BlogCard({ post, index = 0 }: { post: BlogPost; index?: number }) {
  return (
    <Reveal delay={index * 0.06} className="h-full">
      <article className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-brand-purple/10 bg-white transition hover:-translate-y-1 hover:shadow-xl hover:shadow-brand-purple/10">
        <div className="relative h-48 overflow-hidden">
          <Image
            src={post.image.src}
            alt=""
            fill
            sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 85vw"
            className="object-cover transition duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-linear-to-t from-brand-purple/50 via-transparent to-transparent" />
          <span className="absolute top-5 left-5 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-brand-purple">{post.category}</span>
        </div>
        <div className="flex flex-1 flex-col p-6">
          <p className="flex items-center gap-3 text-xs text-brand-ink/50">
            <time dateTime={post.date}>{formatPostDate(post.date)}</time>
            <span className="inline-flex items-center gap-1">
              <Clock className="h-3 w-3" aria-hidden="true" />
              {post.readingMinutes} Min.
            </span>
          </p>
          <h3 className="mt-2 text-lg leading-snug font-semibold">
            {/* The link covers the whole card. */}
            <Link href={`/blog/${post.slug}`} className="after:absolute after:inset-0">
              {post.title}
            </Link>
          </h3>
          <p className="mt-2 flex-1 text-sm text-brand-ink/65">{post.excerpt}</p>
          <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-brand-purple" aria-hidden="true">
            Weiterlesen <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
          </span>
        </div>
      </article>
    </Reveal>
  );
}
