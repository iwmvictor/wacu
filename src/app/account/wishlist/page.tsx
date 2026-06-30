"use client";
import React from "react";
import Link from "next/link";
import { ArrowLeft, Heart } from "lucide-react";
import { useWishlist } from "@/hooks/useWishlist";
import { getProductById } from "@/lib/products";
import ProductCard from "@/components/product/ProductCard";

export default function WishlistPage() {
  const { wishlist } = useWishlist();
  const items = wishlist.map((id) => getProductById(id)).filter(Boolean) as any[];

  return (
    <div style={{ background: "var(--bg)", padding: "2rem 0 5rem" }}>
      <div className="container">
        <Link href="/account" style={{ display: "flex", alignItems: "center", gap: "0.4rem", fontSize: "13px", color: "var(--fg3)", marginBottom: "1.5rem" }}>
          <ArrowLeft size={14} /> Account
        </Link>
        <h1 style={{ fontSize: "1.3rem", fontWeight: 700, marginBottom: "1.5rem" }}>
          Wishlist {items.length > 0 && <span style={{ fontSize: "14px", fontWeight: 400, color: "var(--fg3)" }}>({items.length})</span>}
        </h1>
        {items.length === 0 ? (
          <div style={{ textAlign: "center", padding: "4rem 2rem", color: "var(--fg3)" }}>
            <Heart size={40} style={{ margin: "0 auto 1rem", opacity: 0.2 }} />
            <p style={{ marginBottom: "1rem" }}>Nothing saved yet</p>
            <Link href="/shop" className="btn btn-primary btn-sm">Browse Products</Link>
          </div>
        ) : (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(200px,1fr))", gap: "1rem" }}>
            {items.map((p) => <ProductCard key={p.id} product={p} />)}
          </div>
        )}
      </div>
    </div>
  );
}
