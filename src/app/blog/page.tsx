import { BlogCard } from "@/components/blog/BlogCard";
import { Pfaedi } from "@/components/pfaedi/Pfaedi";
import { PageHero } from "@/components/ui/PageHero";
import { blogHero, blogMeta, blogPosts } from "@/content/blog";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(blogMeta, "/blog");

export default function BlogPage() {
  return (
    <>
      <PageHero {...blogHero} mascot={<Pfaedi pose="think" hat="grad" mood="neutral" look="up" className="h-56 w-auto drop-shadow-xl" />} />
      <section className="container-fp pb-24">
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {blogPosts.map((post, i) => (
            <li key={post.slug}>
              <BlogCard post={post} index={i % 3} />
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
