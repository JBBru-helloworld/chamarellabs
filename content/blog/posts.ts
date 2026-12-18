export type Post = {
  slug: string;
  title: string;
  description: string;
  date: string; // ISO
  cover: string;
  coverAlt: string;
  minutes: number;
};

// Newest first. Every post lives at content/blog/<slug>.mdx.
export const posts: Post[] = [
  {
    slug: "dpo-regulations-2027-ai",
    title: "What the 2027 DPO rules mean for your AI use",
    description: "From 1 January 2027, every Mauritian firm needs an in-house Data Protection Officer. Here is what that changes for the AI tools your team already uses.",
    date: "2026-12-18",
    cover: "/images/blog/dpo-regulations-2027-ai.webp",
    coverAlt: "Pixel art of a colonial stone archive in Port Louis with green shutters and a brass key on the windowsill.",
    minutes: 6,
  },
  {
    slug: "prompt-injection-client-documents",
    title: "Prompt injection: the risk hiding in client documents",
    description: "A document can carry instructions as well as information. Why that matters for any AI that reads your clients' files, and how to contain it.",
    date: "2026-12-18",
    cover: "/images/blog/prompt-injection-client-documents.webp",
    coverAlt: "Pixel art of a lighthouse beam revealing a small wooden horse hidden in a crate of documents on a jetty.",
    minutes: 6,
  },
  {
    slug: "how-companies-really-use-ai-2026",
    title: "How companies are really using AI in 2026",
    description: "Nearly every large firm uses AI. Far fewer can point to the profit. What separates the two, with examples firms have made public.",
    date: "2026-12-18",
    cover: "/images/blog/how-companies-really-use-ai-2026.webp",
    coverAlt: "Pixel art of white automated cranes loading containers onto a ship in Port Louis harbour.",
    minutes: 6,
  },
  {
    slug: "ai-in-your-crm",
    title: "AI inside your CRM: what actually works",
    description: "Every CRM now sells AI agents. The ones that earn their keep share three things, and none of them is the model.",
    date: "2026-12-18",
    cover: "/images/blog/ai-in-your-crm.webp",
    coverAlt: "Pixel art of a robot filing index cards in a Mauritian market hall, with threads running to the fruit stalls.",
    minutes: 5,
  },
  {
    slug: "why-ai-is-getting-cheaper",
    title: "Nvidia, chips and why AI keeps getting cheaper",
    description: "Each new generation of chips cuts the cost of running AI. What that means for a professional firm deciding whether automation is worth it.",
    date: "2026-12-18",
    cover: "/images/blog/why-ai-is-getting-cheaper.webp",
    coverAlt: "Pixel art of a landscape of circuit-board fields with a truck carrying silicon wafers toward the sea.",
    minutes: 5,
  },
  {
    slug: "recursive-self-improvement-explained",
    title: "Recursive self-improvement, explained without the hype",
    description: "AI that helps build better AI is no longer only a thought experiment. What is actually happening, what is not, and why it matters to an ordinary firm.",
    date: "2026-12-18",
    cover: "/images/blog/recursive-self-improvement-explained.webp",
    coverAlt: "Pixel art of small robots building a nautilus-shaped spiral tower on a cliff above a lagoon.",
    minutes: 6,
  },
];

export const getPost = (slug: string) => posts.find((p) => p.slug === slug);

export const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
