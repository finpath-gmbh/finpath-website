import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import Markdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { ArrowLeft, CheckCircle2, Clock } from "lucide-react";
import { BlogCard } from "@/components/blog/BlogCard";
import { ReadingProgress } from "@/components/blog/ReadingProgress";
import { TableOfContents } from "@/components/blog/TableOfContents";
import { SmartLink } from "@/components/ui/SmartLink";
import { blogPostCta, blogPosts, blogPostTexts, formatPostDate, getBlogPost, relatedPosts } from "@/content/blog";
import { JsonLd } from "@/components/seo/JsonLd";
import { headingId, tableOfContents } from "@/lib/blogToc";
import { pageMetadata } from "@/lib/metadata";
import { blogPostGraph } from "@/lib/structuredData";

/** Every post page is fully prerendered; there is no half-empty fallback page for unknown addresses. */
export const ensureStatic = "navigation";

/** The table of contents is shown from this many sections on. */
const MIN_TOC_ENTRIES = 3;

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

/** Plain text of rendered heading children, for the heading's id. */
function textOf(children: ReactNode): string {
  if (typeof children === "string" || typeof children === "number") return String(children);
  if (Array.isArray(children)) return children.map(textOf).join("");
  if (children && typeof children === "object" && "props" in children) {
    return textOf((children as { props: { children?: ReactNode } }).props.children);
  }
  return "";
}

export default async function BlogPostPage({ params }: PageProps<"/blog/[slug]">) {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) notFound();

  const toc = tableOfContents(post.body);
  const showToc = toc.length >= MIN_TOC_ENTRIES;
  const related = relatedPosts(post);
  const heading = (props: { children?: ReactNode; node?: unknown }) => {
    const { children, ...rest } = withoutNode(props);
    return (
      <h2 id={headingId(textOf(children))} className="scroll-mt-28" {...rest}>
        {children}
      </h2>
    );
  };
  const subheading = (props: { children?: ReactNode; node?: unknown }) => {
    const { children, ...rest } = withoutNode(props);
    return (
      <h3 id={headingId(textOf(children))} className="scroll-mt-28" {...rest}>
        {children}
      </h3>
    );
  };

  return (
    <>
      <ReadingProgress targetId="post-body" label={blogPostTexts.progress} />
      <article className="container-fp pt-32 pb-16 sm:pt-40">
        <JsonLd data={blogPostGraph(post)} />
        <div className={`mx-auto ${showToc ? "max-w-5xl" : "max-w-3xl"}`}>
          <Link href="/blog" className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-brand-ink/60 hover:text-brand-purple">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" /> {blogPostTexts.back}
          </Link>
          <header className="fp-enter max-w-3xl">
            <p className="eyebrow">{post.category}</p>
            <h1 className="mt-3 text-3xl leading-tight font-bold tracking-tight text-balance sm:text-4xl">{post.title}</h1>
            <p className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-brand-ink/50">
              <time dateTime={post.date}>{formatPostDate(post.date)}</time>
              {post.updated && (
                <span>
                  {blogPostTexts.updated} <time dateTime={post.updated}>{formatPostDate(post.updated)}</time>
                </span>
              )}
              <span className="inline-flex items-center gap-1">
                <Clock className="h-4 w-4" aria-hidden="true" />
                {blogPostTexts.readingTime(post.readingMinutes)}
              </span>
            </p>
          </header>
        </div>

        <div className="relative mx-auto mt-8 aspect-[16/8] max-w-5xl overflow-hidden rounded-[2rem] bg-brand-purple-soft">
          <Image src={post.image.src} alt="" fill sizes="(min-width: 1024px) 1024px, 100vw" preload className="object-cover" />
        </div>

        <div className={`mx-auto mt-12 ${showToc ? "max-w-5xl lg:grid lg:grid-cols-[minmax(0,1fr)_15rem] lg:gap-14" : "max-w-3xl"}`}>
          <div id="post-body" className="min-w-0">
            {post.keyPoints && post.keyPoints.length > 0 && (
              <section aria-labelledby="key-points" className="mb-10 rounded-3xl border border-brand-gold/40 bg-brand-gold-soft/60 p-5 text-[15px] leading-relaxed sm:p-8 sm:text-base">
                <h2 id="key-points" className="text-lg font-semibold text-brand-ink">
                  {blogPostTexts.keyPoints}
                </h2>
                <ul className="mt-4 space-y-3">
                  {post.keyPoints.map((point) => (
                    <li key={point} className="flex gap-3 text-brand-ink/80">
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-brand-purple" aria-hidden="true" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {showToc && (
              <details className="mb-10 rounded-3xl border border-brand-purple/10 bg-white p-6 lg:hidden">
                <summary className="cursor-pointer font-semibold text-brand-purple">{blogPostTexts.toc}</summary>
                <ol className="mt-4 list-decimal space-y-2 pl-5 text-sm text-brand-ink/70">
                  {toc.map((entry) => (
                    <li key={entry.id}>
                      <a href={`#${entry.id}`} className="hover:text-brand-purple">
                        {entry.title}
                      </a>
                    </li>
                  ))}
                </ol>
              </details>
            )}

            {/* Post bodies may contain their own "#" headings; shift them so the page keeps a single <h1>. */}
            <div className="prose max-w-none sm:prose-lg prose-headings:font-semibold prose-headings:text-brand-ink prose-h2:mt-14 prose-h2:mb-4 prose-h3:mt-10 prose-h3:text-brand-purple prose-p:leading-relaxed prose-li:my-1 prose-a:text-brand-purple prose-strong:text-brand-ink prose-table:text-base prose-th:bg-brand-purple-soft prose-th:px-3 prose-th:py-2 prose-td:px-3 prose-td:py-2">
              <Markdown
                remarkPlugins={[remarkGfm]}
                components={{
                  h1: heading,
                  h2: heading,
                  h3: subheading,
                  blockquote: (props) => (
                    <blockquote
                      className="not-prose my-8 rounded-2xl border-l-4 border-brand-purple bg-brand-purple-soft/70 px-6 py-5 text-base leading-relaxed text-brand-ink/80 [&_p+p]:mt-2 [&_strong]:text-brand-purple"
                      {...withoutNode(props)}
                    />
                  ),
                  table: (props) => (
                    <div className="not-prose overflow-x-auto rounded-2xl border border-brand-purple/10">
                      <table className="w-full text-left text-sm [&_td]:border-t [&_td]:border-brand-purple/10 [&_td]:px-4 [&_td]:py-3 [&_th]:bg-brand-purple-soft [&_th]:px-4 [&_th]:py-3 [&_th]:font-semibold" {...withoutNode(props)} />
                    </div>
                  ),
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

            {post.faq && post.faq.length > 0 && (
              <section aria-labelledby="faq" className="mt-14">
                <h2 id="faq" className="scroll-mt-28 text-2xl font-semibold">
                  {blogPostTexts.faq}
                </h2>
                <div className="mt-6 divide-y divide-brand-purple/10 rounded-3xl border border-brand-purple/10 bg-white">
                  {post.faq.map((item) => (
                    <details key={item.question} className="group p-6">
                      <summary className="flex cursor-pointer list-none items-start justify-between gap-4 font-semibold text-brand-ink">
                        <h3 className="text-base">{item.question}</h3>
                        <span className="text-xl leading-none text-brand-purple transition group-open:rotate-45" aria-hidden="true">
                          +
                        </span>
                      </summary>
                      <p className="mt-3 text-brand-ink/75">{item.answer}</p>
                    </details>
                  ))}
                </div>
              </section>
            )}

            {post.sources && post.sources.length > 0 && (
              <section aria-labelledby="sources" className="mt-12 text-sm text-brand-ink/60">
                <h2 id="sources" className="font-semibold text-brand-ink">
                  {blogPostTexts.sources}
                </h2>
                <ul className="mt-2 list-disc space-y-1 pl-5">
                  {post.sources.map((source) => (
                    <li key={source.href}>
                      <a href={source.href} className="underline decoration-brand-purple/30 underline-offset-2 hover:text-brand-purple" rel="noopener" target="_blank">
                        {source.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            <aside className="glass-card mt-14 flex flex-col items-start gap-4 p-8 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 className="text-lg font-semibold">{blogPostCta.title}</h2>
                <p className="text-sm text-brand-ink/60">{blogPostCta.text}</p>
              </div>
              <SmartLink href={blogPostCta.cta.href} className="btn-primary">
                {blogPostCta.cta.label}
              </SmartLink>
            </aside>
          </div>

          {showToc && (
            <aside className="hidden lg:block">
              <div className="sticky top-32">
                <TableOfContents entries={toc} title={blogPostTexts.toc} />
              </div>
            </aside>
          )}
        </div>
      </article>

      {related.length > 0 && (
        <section aria-labelledby="related" className="container-fp pb-24">
          <h2 id="related" className="text-2xl font-semibold">
            {blogPostTexts.related}
          </h2>
          <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((p, i) => (
              <li key={p.slug}>
                <BlogCard post={p} index={i} />
              </li>
            ))}
          </ul>
        </section>
      )}
    </>
  );
}
