import type { Metadata } from "next";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import BookCard from "@/components/BookCard";
import { posts } from "@/content/blog/posts";
import { breadcrumb, jsonLd } from "@/lib/site";

export const metadata: Metadata = {
  title: "Field notes",
  description: "Plain-English notes from Chamarel Labs on AI, data protection and automation for regulated firms in Mauritius.",
  alternates: { canonical: "/blog" },
};

export default function Blog() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(breadcrumb("Field notes", "/blog"))} />
      <Nav />
      <main className="mx-auto max-w-7xl px-6 pt-40 pb-28 md:px-10 md:pt-48 md:pb-40">
        <h1 className="text-[clamp(2.75rem,6vw,5rem)] leading-[1.02]">Field notes.</h1>
        <p className="mt-6 max-w-[52ch] text-lg leading-relaxed text-ink-2">
          What we are reading, testing and explaining to clients: AI, regulation and the practical work of automating a careful firm.
        </p>
        <div className="mt-16 grid gap-6 sm:grid-cols-2 md:mt-24 lg:grid-cols-3 lg:gap-8">
          {posts.map((p, i) => (
            <BookCard key={p.slug} post={p} priority={i < 3} />
          ))}
        </div>
      </main>
      <Footer />
    </>
  );
}
