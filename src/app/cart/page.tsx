"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Minus, Plus, Trash2, ShoppingBag, ArrowLeft } from "lucide-react";
import { useCart } from "@/hooks/useCart";
import { formatMoney } from "@/lib/utils";
import CouponInput from "@/components/cart/CouponInput";

export default function CartPage() {
  const { cart, itemCount, subtotal, discountAmount, total, removeFromCart, updateQuantity } = useCart();

  if (cart.items.length === 0) {
    return (
      <div
        style={{
          background: "var(--background)",
          minHeight: "70vh",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: "1.5rem",
          padding: "4rem 2rem",
          textAlign: "center",
        }}
      >
        <ShoppingBag size={52} style={{ opacity: 0.15 }} />
        <h1 style={{ fontSize: "1.4rem", fontWeight: 600 }}>Your cart is empty</h1>
        <p style={{ color: "var(--muted-foreground)", fontSize: "14px" }}>
          Looks like you haven't added anything yet.
        </p>
        <Link
          href="/shop"
          style={{
            padding: "0.8rem 1.6rem",
            background: "var(--primary)",
            color: "#fff",
            borderRadius: "0.8rem",
            fontWeight: 500,
            fontSize: "14px",
          }}
        >
          Browse Products
        </Link>
      </div>
    );
  }

  return (
    <div style={{ background: "var(--background)", padding: "2.5rem 0 5rem" }}>
      <div className="container">
        <div style={{ display: "flex", alignItems: "center", gap: "1rem", marginBottom: "2rem" }}>
          <Link href="/shop" style={{ display: "flex", alignItems: "center", gap: "0.4rem", fontSize: "13px", color: "var(--muted-foreground)" }}>
            <ArrowLeft size={14} /> Continue shopping
          </Link>
        </div>

        <h1 style={{ fontSize: "1.5rem", fontWeight: 700, marginBottom: "2rem" }}>
          Cart ({itemCount} item{itemCount !== 1 ? "s" : ""})
        </h1>

        <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: "2rem" }}>
          {/* In wider viewport, 2 column layout */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "2rem", alignItems: "start" }}>

            {/* Items list */}
            <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
              {cart.items.map((item) => (
                <div
                  key={item.id}
                  style={{
                    display: "flex",
                    gap: "1rem",
                    padding: "1.2rem",
                    background: "var(--card)",
                    borderRadius: "1rem",
                    border: "1px solid var(--border-color)",
                  }}
                >
                  <Link
                    href={`/shop/${item.collection}/${item.slug}`}
                    style={{
                      width: "5rem",
                      height: "5rem",
                      flexShrink: 0,
                      borderRadius: "0.7rem",
                      overflow: "hidden",
                      position: "relative",
                      background: "var(--muted)",
                    }}
                  >
                    <Image src={item.image} alt={item.name} fill sizes="80px" style={{ objectFit: "cover" }} />
                  </Link>

                  <div style={{ flex: 1, minWidth: 0, display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "0.5rem" }}>
                      <Link href={`/shop/${item.collection}/${item.slug}`} style={{ fontSize: "14px", fontWeight: 500 }}>
                        {item.name}
                      </Link>
                      <button onClick={() => removeFromCart(item.id)} style={{ color: "var(--muted-foreground)", flexShrink: 0 }}>
                        <Trash2 size={14} />
                      </button>
                    </div>

                    <p style={{ fontSize: "14px", fontWeight: 700, color: "var(--accent)" }}>
                      {formatMoney(item.total)}
                    </p>

                    <div style={{ display: "flex", alignItems: "center", gap: "0.6rem" }}>
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        disabled={item.quantity <= 1}
                        style={{
                          width: "1.8rem",
                          height: "1.8rem",
                          borderRadius: "0.4rem",
                          background: "var(--background)",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          opacity: item.quantity <= 1 ? 0.4 : 1,
                          cursor: item.quantity <= 1 ? "not-allowed" : "pointer",
                        }}
                      >
                        <Minus size={11} />
                      </button>
                      <span style={{ fontSize: "14px", fontWeight: 600, minWidth: "1.4rem", textAlign: "center" }}>
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        style={{
                          width: "1.8rem",
                          height: "1.8rem",
                          borderRadius: "0.4rem",
                          background: "var(--background)",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                        }}
                      >
                        <Plus size={11} />
                      </button>
                      <span style={{ fontSize: "12px", color: "var(--muted-foreground)", marginLeft: "0.3rem" }}>
                        × {formatMoney(item.price)} each
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Order summary */}
            <div
              style={{
                background: "var(--card)",
                border: "1px solid var(--border-color)",
                borderRadius: "1rem",
                padding: "1.4rem",
                display: "flex",
                flexDirection: "column",
                gap: "1.2rem",
                position: "sticky",
                top: "7rem",
              }}
            >
              <h2 style={{ fontSize: "15px", fontWeight: 600 }}>Order Summary</h2>

              <CouponInput />

              <div style={{ display: "flex", flexDirection: "column", gap: "0.7rem" }}>
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: "13px", color: "var(--muted-foreground)" }}>
                  <span>Subtotal ({itemCount} items)</span>
                  <span>{formatMoney(subtotal)}</span>
                </div>
                {discountAmount > 0 && (
                  <div style={{ display: "flex", justifyContent: "space-between", fontSize: "13px", color: "var(--primary)" }}>
                    <span>Coupon discount ({cart.couponDiscount}%)</span>
                    <span>-{formatMoney(discountAmount)}</span>
                  </div>
                )}
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: "13px", color: "var(--muted-foreground)" }}>
                  <span>Shipping</span>
                  <span>Calculated at checkout</span>
                </div>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    fontSize: "16px",
                    fontWeight: 700,
                    paddingTop: "0.7rem",
                    borderTop: "1px solid var(--border-color)",
                  }}
                >
                  <span>Total</span>
                  <span>{formatMoney(total)}</span>
                </div>
              </div>

              <Link
                href="/checkout"
                style={{
                  display: "block",
                  textAlign: "center",
                  padding: "0.9rem",
                  background: "var(--primary)",
                  color: "#fff",
                  borderRadius: "0.8rem",
                  fontWeight: 600,
                  fontSize: "14px",
                }}
              >
                Proceed to Checkout →
              </Link>

              <p style={{ fontSize: "11px", color: "var(--muted-foreground)", textAlign: "center" }}>
                Secure checkout · Free returns within 7 days
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
