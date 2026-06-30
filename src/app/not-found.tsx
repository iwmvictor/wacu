import React from "react";
import Link from "next/link";
import { Search, Home, ArrowLeft } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Page Not Found" };

export default function NotFound() {
  return (
    <div style={{ background: "var(--bg)", minHeight: "80vh", display: "flex", alignItems: "center", justifyContent: "center", padding: "2rem 1.5rem" }}>
      <div style={{ textAlign: "center", maxWidth: "400px" }}>
        {/* Big 404 */}
        <div style={{ fontSize: "6rem", fontWeight: 900, color: "var(--border2)", lineHeight: 1, marginBottom: "1rem", letterSpacing: "-0.05em", userSelect: "none" }}>
          404
        </div>
        <h1 style={{ fontSize: "1.3rem", fontWeight: 700, marginBottom: "0.75rem" }}>Page not found</h1>
        <p style={{ fontSize: "14px", color: "var(--fg3)", lineHeight: 1.7, marginBottom: "2.5rem" }}>
          This page doesn't exist or was moved. Let's get you back to something good.
        </p>
        <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", justifyContent: "center" }}>
          <Link href="/" className="btn btn-primary" style={{ gap: "0.4rem" }}>
            <Home size={15} /> Go Home
          </Link>
          <Link href="/shop" className="btn btn-ghost" style={{ gap: "0.4rem" }}>
            <Search size={15} /> Browse Shop
          </Link>
        </div>
      </div>
    </div>
  );
}
