import Link from "next/link";
import BookCard from "@/components/BookCard";
import { posts } from "@/content/blog/posts";

export default function FieldNotes() {
  return (
    <section id="notes" aria-labelledby="notes-title" className="mx-auto max-w-7xl scroll-mt-24 px-6 py-28 md:px-10 md:py-40">
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <h2 id="notes-title" className="max-w-[14ch] text-[clamp(2.25rem,4.6vw,4rem)] leading-[1.05]">
          Field notes.
        </h2>
        <p className="max-w-[40ch] text-ink-2">
          Plain-English notes on AI, regulation and the work of running a careful firm.{" "}
          <Link href="/blog" className="font-medium text-sky-700 underline decoration-sky-700/30 underline-offset-4 hover:decoration-sky-700">
            Read them all
          </Link>
        </p>
      </div>
      <div className="mt-16 grid gap-6 sm:grid-cols-2 md:mt-20 lg:grid-cols-3 lg:gap-8">
        {posts.slice(0, 3).map((p) => (
          <BookCard key={p.slug} post={p} />
        ))}
      </div>
    </section>
  );
}
