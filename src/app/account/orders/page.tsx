import React from "react";
import Link from "next/link";
import { ArrowLeft, Package } from "lucide-react";

export default function OrdersPage() {
  return (
    <div style={{ background: "var(--bg)", padding: "2rem 0 5rem" }}>
      <div className="container" style={{ maxWidth: "640px" }}>
        <Link href="/account" style={{ display: "flex", alignItems: "center", gap: "0.4rem", fontSize: "13px", color: "var(--fg3)", marginBottom: "1.5rem" }}>
          <ArrowLeft size={14} /> Account
        </Link>
        <h1 style={{ fontSize: "1.3rem", fontWeight: 700, marginBottom: "2rem" }}>My Orders</h1>
        <div style={{ textAlign: "center", padding: "4rem 2rem", color: "var(--fg3)" }}>
          <Package size={40} style={{ margin: "0 auto 1rem", opacity: 0.2 }} />
          <p style={{ marginBottom: "1rem" }}>No orders yet</p>
          <Link href="/shop" className="btn btn-primary btn-sm">Start Shopping</Link>
        </div>
      </div>
    </div>
  );
}
