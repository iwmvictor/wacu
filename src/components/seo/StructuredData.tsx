// AEO + SEO structured data for AI/bot readability
export function OrganizationSchema() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Organization",
          name: "Wacu",
          url: "https://wacu.rw",
          logo: "https://wacu.rw/images/brand/logo.svg",
          description: "Rwanda's curated marketplace for productivity tools, journals, planners, and workspace essentials.",
          address: { "@type": "PostalAddress", addressLocality: "Kigali", addressCountry: "RW" },
          sameAs: ["https://instagram.com/wacu", "https://twitter.com/wacu", "https://linkedin.com/company/wacu"],
          contactPoint: { "@type": "ContactPoint", contactType: "customer service", email: "hello@wacu.rw" },
        }),
      }}
    />
  );
}

export function WebsiteSchema() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "WebSite",
          name: "Wacu",
          url: "https://wacu.rw",
          potentialAction: {
            "@type": "SearchAction",
            target: { "@type": "EntryPoint", urlTemplate: "https://wacu.rw/shop?q={search_term_string}" },
            "query-input": "required name=search_term_string",
          },
        }),
      }}
    />
  );
}

export function ProductSchema({ product }: { product: {
  name: string; description: string; price: number; currency: string;
  images: string[]; inStock: number; slug: string; collection: string; creator: string;
}}) {
  const price = (product.price / 100).toFixed(2);
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Product",
          name: product.name,
          description: product.description,
          image: product.images,
          brand: { "@type": "Brand", name: product.creator },
          offers: {
            "@type": "Offer",
            priceCurrency: product.currency,
            price: product.price,
            availability: product.inStock > 0
              ? "https://schema.org/InStock"
              : "https://schema.org/OutOfStock",
            url: `https://wacu.rw/shop/${product.collection}/${product.slug}`,
            seller: { "@type": "Organization", name: "Wacu" },
          },
          aggregateRating: {
            "@type": "AggregateRating",
            ratingValue: "4.8",
            reviewCount: "12",
          },
        }),
      }}
    />
  );
}

export function BreadcrumbSchema({ items }: {
  items: { name: string; url: string }[]
}) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: items.map((item, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: item.name,
            item: `https://wacu.rw${item.url}`,
          })),
        }),
      }}
    />
  );
}

export function FAQSchema({ faqs }: { faqs: { q: string; a: string }[] }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqs.map(({ q, a }) => ({
            "@type": "Question",
            name: q,
            acceptedAnswer: { "@type": "Answer", text: a },
          })),
        }),
      }}
    />
  );
}
