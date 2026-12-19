import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Markdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { ArrowLeft, Clock } from "lucide-react";
import { SmartLink } from "@/components/ui/SmartLink";
import { blogPostCta, blogPosts, blogPostTexts, formatPostDate, getBlogPost } from "@/content/blog";
import { JsonLd } from "@/components/seo/JsonLd";
import { pageMetadata } from "@/lib/metadata";
import { blogPostGraph } from "@/lib/structuredData";

/** Every post page is fully prerendered; there is no half-empty fallback page for unknown addresses. */
export const ensureStatic = "navigation";

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">) {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) return {};
  return pageMetadata({ title: post.title, description: post.excerpt }, `/blog/${post.slug}`, {
    image: { ...post.image, alt: post.title },
    type: "article",
    publishedTime: post.date,
  });
}

/** react-markdown passes its syntax-tree node as a prop; it must not end up as an HTML attribute. */
function withoutNode<T extends { node?: unknown }>(props: T): Omit<T, "node"> {
  const rest = { ...props };
  delete rest.node;
  return rest;
}

export default async function BlogPostPage({ params }: PageProps<"/blog/[slug]">) {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) notFound();

  return (
    <article className="container-fp max-w-3xl pt-32 pb-24 sm:pt-40">
      <JsonLd data={blogPostGraph(post)} />
      <Link href="/blog" className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-brand-ink/60 hover:text-brand-purple">
        <ArrowLeft className="h-4 w-4" aria-hidden="true" /> {blogPostTexts.back}
      </Link>
      <header className="fp-enter">
        <p className="eyebrow">{post.category}</p>
        <h1 className="mt-3 text-4xl leading-tight font-bold tracking-tight">{post.title}</h1>
        <p className="mt-4 flex items-center gap-4 text-sm text-brand-ink/50">
          <time dateTime={post.date}>{formatPostDate(post.date)}</time>
          <span className="inline-flex items-center gap-1">
            <Clock className="h-4 w-4" aria-hidden="true" />
            {blogPostTexts.readingTime(post.readingMinutes)}
          </span>
        </p>
      </header>
      <div className="relative mt-8 aspect-[16/8] overflow-hidden rounded-[2rem]">
        <Image src={post.image.src} alt="" fill sizes="(min-width: 768px) 720px, 100vw" preload className="object-cover" />
      </div>
      {/* Post bodies may contain their own "#" headings; shift them so the page keeps a single <h1>. */}
      <div className="prose prose-lg mt-10 max-w-none prose-headings:font-semibold prose-headings:text-brand-ink prose-a:text-brand-purple prose-strong:text-brand-ink">
        <Markdown
          remarkPlugins={[remarkGfm]}
          components={{
            h1: (props) => <h2 {...withoutNode(props)} />,
            a: (props) => {
              const { href = "", children, ...rest } = withoutNode(props);
              return (
                <SmartLink href={href} {...rest}>
                  {children}
                </SmartLink>
              );
            },
          }}
        >
          {post.body}
        </Markdown>
      </div>
      <aside className="glass-card mt-14 flex flex-col items-start gap-4 p-8 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-lg font-semibold">{blogPostCta.title}</h2>
          <p className="text-sm text-brand-ink/60">{blogPostCta.text}</p>
        </div>
        <SmartLink href={blogPostCta.cta.href} className="btn-primary">
          {blogPostCta.cta.label}
        </SmartLink>
      </aside>
    </article>
  );
}
