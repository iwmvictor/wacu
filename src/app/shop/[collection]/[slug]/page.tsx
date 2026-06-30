import React from "react";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight, Truck, RefreshCw, Shield, Zap } from "lucide-react";
import { getProductBySlug, products } from "@/lib/products";
import ProductGallery from "@/components/product/ProductGallery";
import ProductActions from "@/components/product/ProductActions";
import ProductCard from "@/components/product/ProductCard";
import RecentlyViewedTracker from "@/components/product/RecentlyViewedTracker";
import { ProductSchema, BreadcrumbSchema } from "@/components/seo/StructuredData";
import { formatMoney, getDiscountedPrice } from "@/lib/utils";

interface Props { params: Promise<{ collection: string; slug: string }>; }

export async function generateStaticParams() {
  return products.map((p) => ({ collection: p.collection.toLowerCase(), slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { collection, slug } = await params;
  const product = getProductBySlug(collection, slug);
  if (!product) return { title: "Product Not Found" };
  const price = product.discounted > 0 ? getDiscountedPrice(product.price, product.discounted) : product.price;
  return {
    title: product.name,
    description: `${product.description.slice(0, 155)}…`,
    openGraph: {
      title: `${product.name} | Wacu`,
      description: product.description.slice(0, 200),
      images: product.images.map((img) => ({ url: `https://wacu.rw${img}`, width: 800, height: 600 })),
      type: "website",
    },
    other: {
      "product:price:amount": String(price),
      "product:price:currency": product.currency,
      "product:availability": product.inStock > 0 ? "in stock" : "out of stock",
    },
  };
}

export default async function ProductPage({ params }: Props) {
  const { collection, slug } = await params;
  const product = getProductBySlug(collection, slug);
  if (!product) notFound();

  const related = products.filter((p) => p.collection === product.collection && p.id !== product.id).slice(0, 4);
  const displayPrice = product.discounted > 0 ? getDiscountedPrice(product.price, product.discounted) : product.price;

  return (
    <div style={{ background: "var(--bg)", padding: "1.5rem 0 4rem" }}>
      <ProductSchema product={product} />
      <BreadcrumbSchema items={[
        { name: "Home", url: "/" },
        { name: "Shop", url: "/shop" },
        { name: product.collection.charAt(0).toUpperCase() + product.collection.slice(1), url: `/shop?collection=${collection}` },
        { name: product.name, url: `/shop/${collection}/${slug}` },
      ]} />
      <RecentlyViewedTracker productId={product.id} />

      <div className="container">
        {/* Breadcrumb */}
        <nav aria-label="breadcrumb" style={{ display: "flex", alignItems: "center", gap: "0.3rem", fontSize: "12px", color: "var(--fg3)", marginBottom: "1.5rem", flexWrap: "wrap" }}>
          <Link href="/" style={{ color: "var(--fg3)", transition: "color var(--ease)" }} className="bc-link">Home</Link>
          <ChevronRight size={11} />
          <Link href="/shop" style={{ color: "var(--fg3)" }} className="bc-link">Shop</Link>
          <ChevronRight size={11} />
          <Link href={`/shop?collection=${collection}`} style={{ color: "var(--fg3)", textTransform: "capitalize" }} className="bc-link">{collection}</Link>
          <ChevronRight size={11} />
          <span style={{ color: "var(--fg)" }}>{product.name}</span>
        </nav>

        {/* Main product grid */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "3rem", alignItems: "start" }}>
          {/* Gallery */}
          <ProductGallery images={product.images} name={product.name} />

          {/* Info + Actions */}
          <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
            {/* Header */}
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: "0.6rem", marginBottom: "0.6rem", flexWrap: "wrap" }}>
                <span style={{ fontSize: "11px", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.1em", color: "var(--accent)" }}>{product.collection}</span>
                {product.inStock === 0 && !product.madeToOrder && (
                  <span className="badge" style={{ background: "rgba(224,82,82,0.1)", color: "var(--error)", border: "1px solid rgba(224,82,82,0.3)", fontSize: "10px" }}>Out of stock</span>
                )}
                {product.inStock > 0 && product.inStock <= 3 && (
                  <span className="badge badge-limited">Only {product.inStock} left</span>
                )}
                {product.handmade && <span className="badge badge-handmade">✦ Handmade</span>}
                {product.madeToOrder && <span className="badge badge-limited">Made to Order</span>}
              </div>
              <h1 style={{ fontSize: "clamp(1.3rem, 4vw, 1.8rem)", fontWeight: 800, lineHeight: 1.2, letterSpacing: "-0.02em", marginBottom: "0.5rem" }}>
                {product.name}
              </h1>
              <p style={{ fontSize: "13px", color: "var(--fg3)" }}>
                By <span style={{ color: "var(--fg2)", fontWeight: 500 }}>{product.creator}</span>
              </p>
            </div>

            {/* Actions (client component) */}
            <ProductActions product={product} />

            {/* Description */}
            <div style={{ borderTop: "1px solid var(--border)", paddingTop: "1.25rem" }}>
              <h3 style={{ fontSize: "13px", fontWeight: 600, marginBottom: "0.7rem", color: "var(--fg)" }}>About this product</h3>
              <p style={{ fontSize: "14px", color: "var(--fg3)", lineHeight: 1.8 }}>{product.description}</p>
            </div>

            {/* Tags */}
            {product.tags.length > 0 && (
              <div style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem" }}>
                {product.tags.map((t) => (
                  <Link key={t} href={`/shop?q=${encodeURIComponent(t)}`} style={{ padding: "0.25rem 0.6rem", background: "var(--card)", border: "1px solid var(--border)", borderRadius: "var(--r-full)", fontSize: "11px", color: "var(--fg3)", transition: "all var(--ease)" }} className="tag-link">
                    #{t}
                  </Link>
                ))}
              </div>
            )}

            {/* Delivery & Trust signals */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.6rem" }}>
              {[
                { icon: <Truck size={14} />, title: "Delivery", text: product.madeToOrder ? "2–4 weeks MTO" : "2–3 days Kigali" },
                { icon: <RefreshCw size={14} />, title: "Returns", text: "7 days free return" },
                { icon: <Shield size={14} />, title: "Secure", text: "Safe checkout" },
                { icon: <Zap size={14} />, title: product.productType === "digital" ? "Instant" : "Quality", text: product.productType === "digital" ? "Download after payment" : "Curated & verified" },
              ].map(({ icon, title, text }) => (
                <div key={title} style={{ display: "flex", alignItems: "flex-start", gap: "0.5rem", padding: "0.7rem", background: "var(--card)", border: "1px solid var(--border)", borderRadius: "var(--r-md)" }}>
                  <span style={{ color: "var(--primary)", flexShrink: 0, marginTop: "1px" }}>{icon}</span>
                  <div>
                    <p style={{ fontSize: "12px", fontWeight: 600, color: "var(--fg)" }}>{title}</p>
                    <p style={{ fontSize: "11px", color: "var(--fg3)" }}>{text}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Share */}
            <Link href="/shipping" style={{ fontSize: "12px", color: "var(--fg3)", display: "flex", alignItems: "center", gap: "0.3rem", paddingTop: "0.5rem" }} className="bc-link">
              <ChevronRight size={12} /> Shipping, Exchange & Returns
            </Link>
          </div>
        </div>

        {/* Related products */}
        {related.length > 0 && (
          <div style={{ marginTop: "5rem" }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "1.25rem" }}>
              <h2 style={{ fontSize: "1.1rem", fontWeight: 700 }}>You might also like</h2>
              <Link href={`/shop?collection=${collection}`} style={{ fontSize: "13px", color: "var(--primary)", display: "flex", alignItems: "center", gap: "0.3rem" }}>
                View collection <ChevronRight size={13} />
              </Link>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 200px), 1fr))", gap: "1rem" }}>
              {related.map((p) => <ProductCard key={p.id} product={p} />)}
            </div>
          </div>
        )}
      </div>

      <style>{`
        .bc-link:hover { color: var(--accent) !important; }
        .tag-link:hover { background: var(--primary-light) !important; color: var(--primary) !important; border-color: var(--primary) !important; }
      `}</style>
    </div>
  );
}
