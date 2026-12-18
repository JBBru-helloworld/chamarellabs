import type { MDXComponents } from "mdx/types";

// Article typography for blog posts. Gambetta for headings, Geist for reading, generous measure.
const components: MDXComponents = {
  h2: (p) => <h2 className="mt-16 mb-5 text-[clamp(1.75rem,3vw,2.25rem)] leading-[1.12]" {...p} />,
  h3: (p) => <h3 className="mt-10 mb-3 text-2xl leading-snug" {...p} />,
  p: (p) => <p className="my-5 text-[1.125rem] leading-[1.75] text-ink/85" {...p} />,
  ul: (p) => <ul className="my-6 flex flex-col gap-3 pl-0 text-[1.125rem] leading-[1.7] text-ink/85" {...p} />,
  ol: (p) => <ol className="my-6 flex list-decimal flex-col gap-3 pl-6 text-[1.125rem] leading-[1.7] text-ink/85 marker:text-sky-700" {...p} />,
  li: (p) => <li className="relative pl-7 [ol_&]:pl-1 before:absolute before:left-0 before:top-[0.85em] before:h-px before:w-4 before:bg-ink [ol_&]:before:hidden" {...p} />,
  a: (p) => <a className="text-sky-700 underline decoration-sky-700/30 underline-offset-4 transition-colors hover:decoration-sky-700" target={p.href?.startsWith("http") ? "_blank" : undefined} rel={p.href?.startsWith("http") ? "noopener noreferrer" : undefined} {...p} />,
  blockquote: (p) => <blockquote className="my-10 border-l border-sky-700 pl-6 font-display text-[1.6rem] leading-snug text-ink [&_p]:text-[1.6rem] [&_p]:leading-snug [&_p]:text-ink [&_p]:font-display" {...p} />,
  strong: (p) => <strong className="font-medium text-ink" {...p} />,
  hr: () => <hr className="my-14 border-line" />,
};

export function useMDXComponents(): MDXComponents {
  return components;
}
