import Link from "next/link";
import { SectionHead } from "@/components/ui/SectionHead";
import { blogPosts } from "@/content/blog";
import { blogTeaserHead } from "@/content/home";
import { BlogCard } from "./BlogCard";

/** Latest blog posts: swipeable on phones, a grid on larger screens. */
export function BlogTeaser({ count }: { count?: number }) {
  return (
    <section className="container-fp py-20">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <SectionHead {...blogTeaserHead} />
        <Link href="/blog" className="btn-secondary mb-12">
          Alle Beiträge
        </Link>
      </div>
      <div className="-mx-5 flex snap-x gap-5 overflow-x-auto px-5 pb-4 sm:mx-0 sm:grid sm:grid-cols-3 sm:overflow-visible sm:px-0">
        {blogPosts.slice(0, count).map((post, i) => (
          <div key={post.slug} className="w-[85%] shrink-0 snap-start sm:w-auto">
            <BlogCard post={post} index={i % 3} />
          </div>
        ))}
      </div>
    </section>
  );
}
