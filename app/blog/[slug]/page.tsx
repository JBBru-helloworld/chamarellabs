import type { Metadata } from "next";
import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import BookCard from "@/components/BookCard";
import { formatDate, getPost, posts } from "@/content/blog/posts";
import { jsonLd, site } from "@/lib/site";

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const post = getPost((await params).slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.description,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: { type: "article", title: post.title, description: post.description, publishedTime: post.date, images: [{ url: post.cover, width: 1280, height: 960, alt: post.coverAlt }] },
    twitter: { card: "summary_large_image", images: [post.cover] },
  };
}

export default function PostPage({ params }: { params: Promise<{ slug: string }> }) {
  return (
    <>
      <Nav />
      <Suspense fallback={<main className="min-h-svh" />}>
        <PostBody params={params} />
      </Suspense>
      <Footer />
    </>
  );
}

async function PostBody({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();
  const { default: Body } = await import(`@/content/blog/${slug}.mdx`);
  const url = `${site.url}/blog/${slug}`;
  const ld = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        headline: post.title,
        description: post.description,
        datePublished: post.date,
        dateModified: post.date,
        image: `${site.url}${post.cover}`,
        url,
        mainEntityOfPage: url,
        inLanguage: "en-GB",
        author: { "@type": "Organization", name: site.name, url: site.url },
        publisher: { "@id": `${site.url}/#org` },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: site.url },
          { "@type": "ListItem", position: 2, name: "Field notes", item: `${site.url}/blog` },
          { "@type": "ListItem", position: 3, name: post.title, item: url },
        ],
      },
    ],
  };
  const more = posts.filter((p) => p.slug !== slug).slice(0, 3);

  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(ld)} />
        <header className="mx-auto max-w-4xl px-6 pt-40 text-center md:pt-48">
          <Link href="/blog" className="text-sm text-ink-2 transition-colors hover:text-ink">
            Field notes
          </Link>
          <h1 className="mx-auto mt-6 max-w-[20ch] text-[clamp(2.5rem,5.6vw,4.5rem)] leading-[1.04]">{post.title}</h1>
          <p className="mx-auto mt-6 max-w-[54ch] text-lg leading-relaxed text-ink-2">{post.description}</p>
          <p className="mt-6 text-sm text-ink-2">
            <time dateTime={post.date}>{formatDate(post.date)}</time>, {post.minutes} minute read
          </p>
        </header>
        <div className="mx-auto mt-14 max-w-5xl px-6 md:mt-20">
          <div className="relative aspect-[4/3] overflow-hidden rounded-[14px] bg-sky-100">
            <Image src={post.cover} alt={post.coverAlt} fill priority sizes="(min-width: 1024px) 64rem, 100vw" className="object-cover [image-rendering:pixelated]" />
          </div>
        </div>
        <article className="mx-auto max-w-[68ch] px-6 pt-10 pb-20 md:pt-14">
          <Body />
        </article>

        <section aria-labelledby="cta" className="mx-auto max-w-7xl px-6 md:px-10">
          <div className="rounded-[14px] bg-mist px-8 py-14 text-center md:py-20">
            <h2 id="cta" className="mx-auto max-w-[20ch] text-[clamp(2rem,3.6vw,3rem)] leading-[1.08]">
              Want to know where AI fits in your firm?
            </h2>
            <p className="mx-auto mt-5 max-w-[46ch] text-ink-2">A 20-minute review: the workflow where AI saves the most time, and the place it carries the most risk.</p>
            <Link
              href="/#contact"
              className="mt-8 inline-block rounded-full bg-ink px-7 py-3.5 font-medium text-paper transition-transform duration-200 ease-out-expo hover:scale-[1.03] active:scale-[0.98]"
            >
              Book a review
            </Link>
          </div>
        </section>

        <section aria-labelledby="more" className="mx-auto max-w-7xl px-6 py-24 md:px-10 md:py-32">
          <h2 id="more" className="text-[clamp(1.75rem,3vw,2.5rem)]">More field notes</h2>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
            {more.map((p) => (
              <BookCard key={p.slug} post={p} />
            ))}
          </div>
        </section>
    </main>
  );
}
