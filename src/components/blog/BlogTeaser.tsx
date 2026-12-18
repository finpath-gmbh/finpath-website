import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SectionHead } from "@/components/ui/SectionHead";
import { blogPosts } from "@/content/blog";
import { blogTeaserHead } from "@/content/home";
import { BlogCard } from "./BlogCard";

/** Latest blog posts: swipeable on phones, a grid on larger screens. */
/** Shows the newest posts (3 by default) and a button to the full blog below them. */
export function BlogTeaser({ count = 3 }: { count?: number }) {
  return (
    <section className="container-fp py-20">
      <SectionHead {...blogTeaserHead} />
      <div className="-mx-5 flex snap-x gap-5 overflow-x-auto px-5 pb-4 sm:mx-0 sm:grid sm:grid-cols-3 sm:overflow-visible sm:px-0">
        {blogPosts.slice(0, count).map((post, i) => (
          <div key={post.slug} className="w-[85%] shrink-0 snap-start sm:w-auto">
            <BlogCard post={post} index={i % 3} />
          </div>
        ))}
      </div>
      <div className="mt-10 flex justify-center">
        <Link href="/blog" className="btn-secondary">
          Mehr Beiträge ansehen <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}
