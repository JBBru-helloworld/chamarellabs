import Image from "next/image";
import Link from "next/link";
import { formatDate, type Post } from "@/content/blog/posts";

// A pixel-art cover bound like a book: a soft spine shadow on the left and a frosted label at the foot.
export default function BookCard({ post, priority = false }: { post: Post; priority?: boolean }) {
  return (
    <Link href={`/blog/${post.slug}`} className="group block outline-none">
      <article className="relative aspect-[4/5] overflow-hidden rounded-[14px] bg-sky-100 shadow-[0_1px_2px_rgb(10_11_13/0.06)] transition-[box-shadow,transform] duration-700 ease-out-expo group-hover:-translate-y-1 group-hover:shadow-float group-focus-visible:ring-2 group-focus-visible:ring-sky-700 group-focus-visible:ring-offset-4">
        <Image
          src={post.cover}
          alt={post.coverAlt}
          fill
          priority={priority}
          sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 90vw"
          className="object-cover [image-rendering:pixelated] transition-transform duration-[1200ms] ease-out-expo group-hover:scale-[1.04]"
        />
        <span aria-hidden="true" className="absolute inset-y-0 left-0 w-3 bg-gradient-to-r from-ink/25 via-ink/5 to-transparent" />
        <span aria-hidden="true" className="absolute inset-y-0 left-3 w-px bg-paper/30" />
        <div className="absolute inset-x-3 bottom-3 rounded-[10px] bg-paper/75 px-5 py-4 backdrop-blur-md backdrop-saturate-150">
          <p className="text-[0.8125rem] text-ink-2">
            <time dateTime={post.date}>{formatDate(post.date)}</time>, {post.minutes} minute read
          </p>
          <h3 className="mt-1.5 text-[1.375rem] leading-[1.2] text-ink">{post.title}</h3>
        </div>
      </article>
    </Link>
  );
}
