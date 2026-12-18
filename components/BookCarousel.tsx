"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { CaretLeft, CaretRight } from "@phosphor-icons/react";
import { formatDate, type Post } from "@/content/blog/posts";

const ease = [0.16, 1, 0.3, 1] as const;

// Inverted perspective carousel: the active cover sits flat, its neighbours turn inward like pages of an open book.
export default function BookCarousel({ posts }: { posts: Post[] }) {
  const [active, setActive] = useState(Math.min(1, posts.length - 1));
  const [width, setWidth] = useState(1200);
  const stage = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    const el = stage.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => setWidth(e.contentRect.width));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const size = Math.round(width < 640 ? Math.min(320, width * 0.78) : Math.min(440, width * 0.62));
  const gap = size * (width < 640 ? 0.82 : 1.02);
  const go = (i: number) => setActive(Math.max(0, Math.min(posts.length - 1, i)));

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label="Field notes"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") go(active + 1);
        if (e.key === "ArrowLeft") go(active - 1);
      }}
      className="outline-none focus-visible:rounded-[14px] focus-visible:ring-2 focus-visible:ring-sky-700 focus-visible:ring-offset-8"
    >
      <motion.div
        ref={stage}
        onPanEnd={(_, info) => {
          if (info.offset.x < -50) go(active + 1);
          else if (info.offset.x > 50) go(active - 1);
        }}
        className="relative touch-pan-y select-none [perspective:1200px]"
        style={{ height: size }}
      >
        {posts.map((post, i) => {
          const offset = i - active;
          const distance = Math.abs(offset);
          const isActive = offset === 0;
          return (
            <motion.div
              key={post.slug}
              role="group"
              aria-roledescription="slide"
              aria-label={`${i + 1} of ${posts.length}: ${post.title}`}
              aria-hidden={distance > 1}
              initial={false}
              animate={{
                x: offset * gap,
                rotateY: Math.max(-60, Math.min(60, -offset * 38)),
                z: -distance * 140,
                opacity: distance > 1 ? 0 : 1,
              }}
              transition={reduce ? { duration: 0 } : { duration: 0.9, ease }}
              className={`absolute top-0 left-1/2 [transform-style:preserve-3d] ${distance > 1 ? "pointer-events-none" : ""}`}
              style={{ width: size, height: size, marginLeft: -size / 2, zIndex: 10 - distance }}
            >
              <Link
                href={`/blog/${post.slug}`}
                tabIndex={distance > 1 ? -1 : 0}
                draggable={false}
                onClick={(e) => {
                  if (!isActive) {
                    e.preventDefault();
                    go(i);
                  }
                }}
                className="group relative block size-full overflow-hidden rounded-[14px] bg-sky-100 shadow-float outline-none focus-visible:ring-2 focus-visible:ring-sky-700 focus-visible:ring-offset-4"
              >
                <Image
                  src={post.cover}
                  alt={post.coverAlt}
                  fill
                  draggable={false}
                  sizes="(min-width: 768px) 440px, 70vw"
                  className="object-cover transition-transform duration-[1200ms] ease-out-expo group-hover:scale-[1.03]"
                />
                <span
                  aria-hidden="true"
                  className={`absolute inset-0 bg-paper transition-opacity duration-700 ease-out-expo ${isActive ? "opacity-0" : "opacity-25"}`}
                />
                <div className="absolute inset-x-2.5 bottom-2.5 rounded-[10px] bg-paper/75 px-4 py-3 backdrop-blur-md backdrop-saturate-150 md:inset-x-3 md:bottom-3 md:px-5 md:py-4">
                  <p className="text-xs text-ink-2 md:text-[0.8125rem]">
                    <time dateTime={post.date}>{formatDate(post.date)}</time>, {post.minutes} min read
                  </p>
                  <h3 className="mt-1 text-[1.0625rem] leading-[1.2] text-ink md:mt-1.5 md:text-[1.375rem]">{post.title}</h3>
                </div>
              </Link>
            </motion.div>
          );
        })}
      </motion.div>

      <div className="mt-12 flex items-center justify-center gap-6">
        <button
          type="button"
          onClick={() => go(active - 1)}
          disabled={active === 0}
          aria-label="Previous note"
          className="grid size-10 place-items-center rounded-full border border-line text-ink transition-colors duration-200 hover:border-ink disabled:opacity-30 disabled:hover:border-line"
        >
          <CaretLeft weight="light" size={18} />
        </button>
        <div className="flex items-center gap-2.5">
          {posts.map((post, i) => (
            <button
              key={post.slug}
              type="button"
              onClick={() => go(i)}
              aria-label={`Show note ${i + 1}: ${post.title}`}
              aria-current={i === active}
              className="grid size-6 place-items-center"
            >
              <span
                className={`block size-1.5 rounded-full transition-[background-color,transform] duration-500 ease-out-expo ${
                  i === active ? "scale-125 bg-ink" : "bg-ink/20"
                }`}
              />
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={() => go(active + 1)}
          disabled={active === posts.length - 1}
          aria-label="Next note"
          className="grid size-10 place-items-center rounded-full border border-line text-ink transition-colors duration-200 hover:border-ink disabled:opacity-30 disabled:hover:border-line"
        >
          <CaretRight weight="light" size={18} />
        </button>
      </div>
    </div>
  );
}
