import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronRight, Sparkles, Zap, Shield } from "lucide-react";
import { getFeaturedProducts, categoryList } from "@/lib/products";
import ProductCard from "@/components/product/ProductCard";
import NewsletterForm from "@/components/ui/NewsletterForm";
import HeroSearch from "@/components/ui/HeroSearch";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Wacu | Rwanda's Curated Productivity Marketplace",
  description:
    "Discover intentionally curated planners, journals, workspace essentials and handcrafted products. Based in Kigali, Rwanda.",
};

export default function HomePage() {
  const featured = getFeaturedProducts();

  return (
    <div style={{ background: "var(--bg)" }}>
      {/* ── HERO ── */}
      <section style={{ position: "relative", overflow: "hidden" }}>
        <div
          className="container"
          style={{ paddingTop: "1.5rem", paddingBottom: 0 }}
        >
          <div
            style={{
              position: "relative",
              minHeight: "30rem",
              borderRadius: "var(--r-xl) var(--r-xl) 0 0",
              overflow: "hidden",
              background: "var(--card)",
            }}
          >
            {/* Video bg */}
            <video
              autoPlay
              loop
              muted
              playsInline
              style={{
                position: "absolute",
                inset: 0,
                width: "100%",
                height: "100%",
                objectFit: "cover",
                opacity: 0.6,
              }}
            >
              <source src="/vid/banner1.mp4" type="video/mp4" />
            </video>
            {/* Gradient overlay */}
            <div
              style={{
                position: "absolute",
                inset: 0,
                background:
                  "linear-gradient(to top, var(--bg) 0%, rgba(28,28,28,0.75) 50%, rgba(28,28,28,0.3) 100%)",
              }}
            />
            {/* Content */}
            <div
              style={{
                position: "relative",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                minHeight: "30rem",
                padding: "3rem 1.5rem 2.5rem",
                gap: "1.5rem",
                textAlign: "center",
              }}
            >
              <Image
                src="/images/brand/logo.svg"
                alt="Wacu"
                width={120}
                height={48}
                priority
                style={{ height: "2.75rem", width: "auto" }}
              />
              <div>
                <h1
                  style={{
                    fontSize: "clamp(1.5rem,4vw,2.5rem)",
                    fontWeight: 800,
                    color: "#fff",
                    lineHeight: 1.15,
                    marginBottom: "0.6rem",
                    letterSpacing: "-0.02em",
                  }}
                >
                  Curated for intentional
                  <br />
                  living
                </h1>
                <p
                  style={{
                    fontSize: "14px",
                    color: "rgba(243,240,234,0.7)",
                    letterSpacing: "0.06em",
                    textTransform: "uppercase",
                  }}
                >
                  Planners · Journals · Workspace · Rwanda
                </p>
              </div>
              <HeroSearch />
              {/* Category pills */}
              <div
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  gap: "0.5rem",
                  justifyContent: "center",
                }}
              >
                {categoryList.map((cat) => (
                  <Link
                    key={cat.slug}
                    href={`/shop?collection=${cat.slug}`}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "0.35rem",
                      padding: "0.35rem 0.75rem",
                      background: "rgba(28,28,28,0.7)",
                      border: "1px solid rgba(255,255,255,0.1)",
                      borderRadius: "var(--r-full)",
                      fontSize: "12px",
                      color: "rgba(243,240,234,0.85)",
                      backdropFilter: "blur(8px)",
                      transition: "all var(--ease)",
                    }}
                    className="hero-pill"
                  >
                    <Image
                      src={cat.icon}
                      alt={cat.title}
                      width={14}
                      height={14}
                    />
                    {cat.title}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── VALUE PROPS ── */}
      <section
        style={{
          background: "var(--card)",
          borderBottom: "1px solid var(--border)",
        }}
      >
        <div className="container" style={{ padding: "1rem" }}>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))",
              gap: "0.5rem",
            }}
          >
            {[
              { icon: <Sparkles size={14} />, text: "Intentionally curated" },
              { icon: <Zap size={14} />, text: "Fast delivery in Kigali" },
              { icon: <Shield size={14} />, text: "7-day free returns" },
            ].map(({ icon, text }) => (
              <div
                key={text}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "0.5rem",
                  padding: "0.6rem 0.75rem",
                  justifyContent: "center",
                }}
              >
                <span style={{ color: "var(--primary)" }}>{icon}</span>
                <span
                  style={{
                    fontSize: "12px",
                    color: "var(--fg2)",
                    fontWeight: 500,
                  }}
                >
                  {text}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FEATURED PRODUCTS ── */}
      <section style={{ padding: "3rem 0" }}>
        <div className="container">
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              marginBottom: "1.5rem",
            }}
          >
            <div>
              <h2 style={{ fontSize: "1.2rem", fontWeight: 700 }}>
                Featured Products
              </h2>
              <p
                style={{
                  fontSize: "13px",
                  color: "var(--fg3)",
                  marginTop: "0.2rem",
                }}
              >
                Hand-picked for you
              </p>
            </div>
            <Link
              href="/shop"
              style={{
                display: "flex",
                alignItems: "center",
                gap: "0.3rem",
                fontSize: "13px",
                color: "var(--primary)",
                fontWeight: 500,
              }}
            >
              View all <ChevronRight size={14} />
            </Link>
          </div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns:
                "repeat(auto-fill, minmax(min(100%, 200px), 1fr))",
              gap: "1rem",
            }}
            className="stagger"
          >
            {featured.slice(0, 8).map((p, i) => (
              <div key={p.id} className="animate-fade-up">
                <ProductCard product={p} priority={i < 4} />
              </div>
            ))}
          </div>
          <div style={{ textAlign: "center", marginTop: "2rem" }}>
            <Link
              href="/shop"
              className="btn btn-ghost"
              style={{ gap: "0.4rem" }}
            >
              Browse all products <ChevronRight size={14} />
            </Link>
          </div>
        </div>
      </section>

      {/* ── COLLECTIONS GRID ── */}
      <section style={{ padding: "1rem 0 3rem" }}>
        <div className="container">
          <h2
            style={{
              fontSize: "1.1rem",
              fontWeight: 700,
              marginBottom: "1.25rem",
            }}
          >
            Shop by Collection
          </h2>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(140px, 1fr))",
              gap: "0.75rem",
            }}
          >
            {categoryList.map((cat) => (
              <Link
                key={cat.slug}
                href={`/shop?collection=${cat.slug}`}
                style={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: "0.6rem",
                  padding: "1.25rem 1rem",
                  background: "var(--card)",
                  border: "1px solid var(--border)",
                  borderRadius: "var(--r-lg)",
                  transition: "all var(--ease)",
                  textAlign: "center",
                }}
                className="collection-card"
              >
                <Image
                  src={cat.icon}
                  alt={cat.title}
                  width={32}
                  height={32}
                  style={{
                    width: "2rem",
                    height: "2rem",
                    objectFit: "contain",
                  }}
                />
                <span
                  style={{
                    fontSize: "13px",
                    fontWeight: 500,
                    color: "var(--fg)",
                  }}
                >
                  {cat.title}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA / NEWSLETTER ── */}
      <section style={{ position: "relative", overflow: "hidden" }}>
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage: "url(/images/banner/cta1.avif)",
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundAttachment: "fixed",
          }}
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "linear-gradient(to top, #1c1c1c, rgba(28, 28, 28, 0.9), rgba(28, 28, 28, 0.8))",
          }}
        />
        <div
          className="container"
          style={{ position: "relative", padding: "5rem 1rem" }}
        >
          <div style={{ maxWidth: "420px" }}>
            <span
              style={{
                fontSize: "11px",
                textTransform: "uppercase",
                letterSpacing: "0.12em",
                color: "var(--accent)",
                fontWeight: 600,
                display: "block",
                marginBottom: "0.75rem",
              }}
            >
              ✦ Newsletter
            </span>
            <h2
              style={{
                fontSize: "clamp(1.4rem,4vw,2rem)",
                fontWeight: 800,
                color: "var(--fg)",
                marginBottom: "0.75rem",
                lineHeight: 1.2,
                letterSpacing: "-0.02em",
              }}
            >
              Subscribe for{" "}
              <em style={{ color: "var(--accent)", fontStyle: "italic" }}>
                10% off
              </em>
            </h2>
            <p
              style={{
                fontSize: "14px",
                color: "var(--fg3)",
                marginBottom: "1.75rem",
                lineHeight: 1.7,
              }}
            >
              Be first to know about new collections, exclusive member deals,
              and creative inspiration from the Wacu community.
            </p>
            <NewsletterForm />
            <p
              style={{
                fontSize: "11px",
                color: "var(--fg3)",
                marginTop: "0.75rem",
              }}
            >
              Unsubscribe anytime. No spam, ever.
            </p>
          </div>
        </div>
      </section>

      <style>{`
        .hero-pill:hover { background: var(--primary) !important; border-color: var(--primary) !important; color: #fff !important; }
        .collection-card:hover { border-color: var(--primary) !important; transform: translateY(-2px); box-shadow: var(--shadow-md); }
      `}</style>
    </div>
  );
}
