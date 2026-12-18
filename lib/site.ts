export const site = {
  url: "https://chamarellabs.com",
  name: "Chamarel Labs",
  email: "hello@chamarellabs.com",
  linkedin: "https://www.linkedin.com/company/chamarel-labs",
  cal: "https://cal.com/chamarellabs",
  description:
    "Chamarel Labs builds AI workflows for management companies, fiduciaries and professional firms in Mauritius, with client data masked, every output evaluated and every action logged.",
};

export const pages = [
  { path: "/", priority: 1 },
  { path: "/security", priority: 0.8 },
  { path: "/blog", priority: 0.7 },
  { path: "/privacy", priority: 0.3 },
  { path: "/terms", priority: 0.3 },
];

export function jsonLd(data: object) {
  return { __html: JSON.stringify(data).replace(/</g, "\\u003c") };
}

export function breadcrumb(name: string, path: string) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: site.url },
      { "@type": "ListItem", position: 2, name, item: `${site.url}${path}` },
    ],
  };
}
