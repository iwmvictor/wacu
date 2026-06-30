"use client";

import React, { useState } from "react";
import { Tag, X } from "lucide-react";
import { useCart } from "@/hooks/useCart";

export default function CouponInput() {
  const { cart, applyCoupon, removeCoupon } = useCart();
  const [code, setCode] = useState("");

  const handleApply = () => {
    if (!code.trim()) return;
    const ok = applyCoupon(code.trim());
    if (ok) setCode("");
  };

  if (cart.couponCode) {
    return (
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "0.6rem 0.8rem",
          background: "rgba(47,107,79,0.12)",
          border: "1px solid var(--primary)",
          borderRadius: "0.6rem",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
          <Tag size={13} style={{ color: "var(--primary)" }} />
          <span style={{ fontSize: "13px", color: "var(--primary)", fontWeight: 500 }}>
            {cart.couponCode} — {cart.couponDiscount}% off
          </span>
        </div>
        <button onClick={removeCoupon} style={{ color: "var(--muted-foreground)" }}>
          <X size={13} />
        </button>
      </div>
    );
  }

  return (
    <div style={{ display: "flex", gap: "0.5rem" }}>
      <input
        type="text"
        placeholder="Coupon code"
        value={code}
        onChange={(e) => setCode(e.target.value.toUpperCase())}
        onKeyDown={(e) => e.key === "Enter" && handleApply()}
        style={{
          flex: 1,
          height: "2.6rem",
          padding: "0 0.8rem",
          fontSize: "13px",
          borderRadius: "0.6rem",
          letterSpacing: "0.05em",
        }}
      />
      <button
        onClick={handleApply}
        disabled={!code.trim()}
        style={{
          padding: "0 1rem",
          height: "2.6rem",
          background: "var(--primary)",
          color: "#fff",
          borderRadius: "0.6rem",
          fontSize: "13px",
          fontWeight: 500,
          opacity: code.trim() ? 1 : 0.5,
          cursor: code.trim() ? "pointer" : "not-allowed",
        }}
      >
        Apply
      </button>
    </div>
  );
}
