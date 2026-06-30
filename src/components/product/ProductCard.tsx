"use client";
import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Bookmark, BookmarkCheck, ShoppingBag, Eye } from "lucide-react";
import { Product } from "@/types";
import { formatMoney, getDiscountedPrice, truncate } from "@/lib/utils";
import { useWishlist } from "@/hooks/useWishlist";
import { useCart } from "@/hooks/useCart";

interface Props { product: Product; priority?: boolean; }

export default function ProductCard({ product, priority = false }: Props) {
  const { toggle, isSaved } = useWishlist();
  const { addToCart, isInCart } = useCart();
  const saved = isSaved(product.id);
  const inCart = isInCart(product.id);
  const [imgLoaded, setImgLoaded] = useState(false);
  const [hovered, setHovered] = useState(false);

  const displayPrice = product.discounted > 0
    ? getDiscountedPrice(product.price, product.discounted)
    : product.price;

  const href = `/shop/${product.collection}/${product.slug}`;
  const outOfStock = product.inStock === 0 && !product.madeToOrder;
  const lowStock = product.inStock > 0 && product.inStock <= 3;

  // Determine badges
  const badges = [];
  if (product.discounted > 0) badges.push({ label: `-${product.discounted}%`, cls: "badge-sale" });
  if (product.handmade) badges.push({ label: "Handmade", cls: "badge-handmade" });
  if (product.madeToOrder) badges.push({ label: "Made to Order", cls: "badge-limited" });
  if (product.productType === "digital") badges.push({ label: "Digital", cls: "badge-new" });

  return (
    <article
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        display: "flex",
        flexDirection: "column",
        borderRadius: "var(--r-lg)",
        background: "var(--card)",
        border: "1px solid var(--border)",
        overflow: "hidden",
        transition: "transform var(--ease), box-shadow var(--ease), border-color var(--ease)",
        transform: hovered ? "translateY(-4px)" : "translateY(0)",
        boxShadow: hovered ? "var(--shadow-lg)" : "none",
        borderColor: hovered ? "var(--border2)" : "var(--border)",
        willChange: "transform",
      }}
    >
      {/* Image container */}
      <div style={{ position: "relative", aspectRatio: "4/3", overflow: "hidden", background: "var(--card2)" }}>
        {/* Skeleton */}
        {!imgLoaded && <div className="skeleton" style={{ position: "absolute", inset: 0, borderRadius: 0 }} />}

        <Link href={href} tabIndex={-1} aria-hidden>
          <Image
            src={product.images[0] || "/images/banner/prod_placeholder.jpg"}
            alt={product.name}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            style={{
              objectFit: "cover",
              transition: "transform var(--ease-slow)",
              transform: hovered ? "scale(1.06)" : "scale(1)",
              opacity: imgLoaded ? 1 : 0,
            }}
            onLoad={() => setImgLoaded(true)}
            priority={priority}
          />
        </Link>

        {/* Badges */}
        <div style={{ position: "absolute", top: "0.6rem", left: "0.6rem", display: "flex", flexWrap: "wrap", gap: "0.3rem" }}>
          {badges.slice(0, 2).map((b) => (
            <span key={b.label} className={`badge ${b.cls}`}>{b.label}</span>
          ))}
          {outOfStock && <span className="badge" style={{ background: "rgba(0,0,0,0.5)", color: "var(--fg3)", border: "1px solid var(--border)" }}>Out of stock</span>}
          {lowStock && !outOfStock && <span className="badge badge-limited">Only {product.inStock} left</span>}
        </div>

        {/* Wishlist + Quick actions */}
        <div
          style={{
            position: "absolute",
            top: "0.6rem",
            right: "0.6rem",
            display: "flex",
            flexDirection: "column",
            gap: "0.4rem",
            opacity: hovered ? 1 : 0,
            transform: hovered ? "translateX(0)" : "translateX(8px)",
            transition: "all var(--ease)",
          }}
        >
          <button
            onClick={(e) => { e.preventDefault(); toggle(product.id); }}
            aria-label={saved ? "Remove from wishlist" : "Save"}
            style={{
              width: "2.2rem", height: "2.2rem",
              background: saved ? "var(--primary)" : "rgba(28,28,28,0.85)",
              backdropFilter: "blur(8px)",
              border: "1px solid var(--border)",
              borderRadius: "var(--r-md)",
              display: "flex", alignItems: "center", justifyContent: "center",
              color: saved ? "#fff" : "var(--fg)",
              transition: "all var(--ease)",
            }}
          >
            {saved ? <BookmarkCheck size={13} /> : <Bookmark size={13} />}
          </button>
          <Link
            href={href}
            aria-label="Quick view"
            style={{
              width: "2.2rem", height: "2.2rem",
              background: "rgba(28,28,28,0.85)",
              backdropFilter: "blur(8px)",
              border: "1px solid var(--border)",
              borderRadius: "var(--r-md)",
              display: "flex", alignItems: "center", justifyContent: "center",
              color: "var(--fg)",
            }}
          >
            <Eye size={13} />
          </Link>
        </div>

        {/* Hover Add to Cart overlay */}
        <div
          style={{
            position: "absolute",
            bottom: 0,
            left: 0,
            right: 0,
            padding: "0.6rem",
            opacity: hovered && !outOfStock ? 1 : 0,
            transform: hovered ? "translateY(0)" : "translateY(6px)",
            transition: "all var(--ease)",
          }}
        >
          <button
            onClick={(e) => { e.preventDefault(); addToCart(product, 1); }}
            disabled={outOfStock || inCart}
            style={{
              width: "100%",
              height: "2.4rem",
              background: inCart ? "var(--success)" : "var(--primary)",
              color: "#fff",
              borderRadius: "var(--r-md)",
              fontSize: "12px",
              fontWeight: 600,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "0.4rem",
              backdropFilter: "blur(8px)",
              transition: "background var(--ease)",
            }}
          >
            <ShoppingBag size={13} />
            {inCart ? "In Cart ✓" : "Add to Cart"}
          </button>
        </div>
      </div>

      {/* Info */}
      <div style={{ padding: "0.85rem", display: "flex", flexDirection: "column", gap: "0.3rem", flex: 1 }}>
        <span style={{ fontSize: "10px", color: "var(--fg3)", textTransform: "uppercase", letterSpacing: "0.08em" }}>
          {product.category}
        </span>
        <Link href={href} style={{ fontSize: "14px", fontWeight: 500, color: "var(--fg)", lineHeight: 1.35, transition: "color var(--ease)" }} className="product-name">
          {truncate(product.name, 42)}
        </Link>
        <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginTop: "0.2rem" }}>
          <span style={{ fontSize: "14px", fontWeight: 700, color: "var(--fg)" }}>
            {formatMoney(displayPrice, product.currency)}
          </span>
          {product.discounted > 0 && (
            <span style={{ fontSize: "12px", color: "var(--fg3)", textDecoration: "line-through" }}>
              {formatMoney(product.price, product.currency)}
            </span>
          )}
        </div>
        {product.customizable && (
          <span style={{ fontSize: "10px", color: "var(--accent)", marginTop: "0.1rem" }}>✦ Customizable</span>
        )}
      </div>

      <style>{`.product-name:hover { color: var(--accent) !important; }`}</style>
    </article>
  );
}
