"use client";
import React, { useState, useMemo, useEffect, useRef } from "react";
import { Minus, Plus, ShoppingBag, Bookmark, BookmarkCheck, Share2, Tag, Check, Info } from "lucide-react";
import { Product } from "@/types";
import { formatMoney, getDiscountedPrice } from "@/lib/utils";
import { useCart } from "@/hooks/useCart";
import { useWishlist } from "@/hooks/useWishlist";
import { COUPONS } from "@/lib/products";
import toast from "react-hot-toast";

interface Props { product: Product; }

export default function ProductActions({ product }: Props) {
  const { addToCart, isInCart } = useCart();
  const { toggle, isSaved } = useWishlist();
  const saved = isSaved(product.id);
  const inCart = isInCart(product.id);

  const [qty, setQty] = useState(1);
  const [couponCode, setCouponCode] = useState("");
  const [appliedDiscount, setAppliedDiscount] = useState(0);
  const [couponApplied, setCouponApplied] = useState("");
  const [stickyVisible, setStickyVisible] = useState(false);
  const actionsRef = useRef<HTMLDivElement>(null);

  const basePrice = useMemo(() => getDiscountedPrice(product.price, product.discounted || 0), [product]);
  const finalPrice = useMemo(() => getDiscountedPrice(basePrice, appliedDiscount), [basePrice, appliedDiscount]);
  const totalSaving = product.price - finalPrice;

  // Sticky CTA on mobile when actions scroll out of view
  useEffect(() => {
    const obs = new IntersectionObserver(([entry]) => setStickyVisible(!entry.isIntersecting), { threshold: 0 });
    if (actionsRef.current) obs.observe(actionsRef.current);
    return () => obs.disconnect();
  }, []);

  const applyCoupon = () => {
    const d = COUPONS[couponCode.toUpperCase()];
    if (d) { setAppliedDiscount(d); setCouponApplied(couponCode.toUpperCase()); toast.success(`${d}% coupon applied`); }
    else toast.error("Invalid coupon code");
  };

  const handleShare = async () => {
    if (navigator.share) {
      try { await navigator.share({ title: product.name, text: product.description.slice(0, 100), url: window.location.href }); }
      catch {}
    } else {
      await navigator.clipboard.writeText(window.location.href);
      toast.success("Link copied!");
    }
  };

  const handleAddToCart = () => {
    addToCart(product, qty, appliedDiscount);
  };

  const outOfStock = product.inStock === 0 && !product.madeToOrder;
  const maxQty = product.madeToOrder ? 10 : product.inStock;

  return (
    <>
      <div ref={actionsRef} style={{ display: "flex", flexDirection: "column", gap: "1.1rem" }}>

        {/* Price block */}
        <div>
          <div style={{ display: "flex", alignItems: "baseline", gap: "0.75rem", flexWrap: "wrap" }}>
            <span style={{ fontSize: "1.9rem", fontWeight: 800, letterSpacing: "-0.03em", color: "var(--fg)" }}>
              {formatMoney(finalPrice, product.currency)}
            </span>
            {(product.discounted > 0 || appliedDiscount > 0) && (
              <span style={{ fontSize: "1.1rem", color: "var(--fg3)", textDecoration: "line-through" }}>
                {formatMoney(product.price, product.currency)}
              </span>
            )}
            {totalSaving > 0 && (
              <span className="badge badge-sale">Save {formatMoney(totalSaving)}</span>
            )}
          </div>
          {appliedDiscount > 0 && (
            <p style={{ fontSize: "12px", color: "var(--success)", marginTop: "0.3rem" }}>
              ✓ Coupon applied — saving {formatMoney((basePrice - finalPrice) * qty, product.currency)} on this order
            </p>
          )}
        </div>

        {/* Quantity */}
        {!outOfStock && (
          <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
            <span style={{ fontSize: "13px", color: "var(--fg3)" }}>Quantity</span>
            <div style={{ display: "inline-flex", alignItems: "center", background: "var(--card)", border: "1px solid var(--border)", borderRadius: "var(--r-md)", overflow: "hidden" }}>
              <button onClick={() => setQty((q) => Math.max(1, q - 1))} disabled={qty <= 1} style={{ width: "2.5rem", height: "2.5rem", display: "flex", alignItems: "center", justifyContent: "center", color: qty <= 1 ? "var(--fg3)" : "var(--fg)", background: "none", cursor: qty <= 1 ? "not-allowed" : "pointer", opacity: qty <= 1 ? 0.4 : 1 }}>
                <Minus size={14} />
              </button>
              <span style={{ minWidth: "2.5rem", textAlign: "center", fontSize: "15px", fontWeight: 700 }}>{qty}</span>
              <button onClick={() => setQty((q) => maxQty > 0 ? Math.min(maxQty, q + 1) : q + 1)} style={{ width: "2.5rem", height: "2.5rem", display: "flex", alignItems: "center", justifyContent: "center", color: "var(--fg)", background: "none", cursor: "pointer" }}>
                <Plus size={14} />
              </button>
            </div>
            {product.inStock > 0 && product.inStock <= 5 && (
              <span style={{ fontSize: "12px", color: "var(--warning)", display: "flex", alignItems: "center", gap: "0.3rem" }}>
                <Info size={12} /> Only {product.inStock} in stock
              </span>
            )}
          </div>
        )}

        {/* CTA row */}
        <div style={{ display: "flex", gap: "0.6rem" }}>
          <button
            onClick={handleAddToCart}
            disabled={outOfStock}
            className="btn btn-primary"
            style={{ flex: 1, gap: "0.5rem", background: outOfStock ? "var(--border2)" : inCart ? "var(--success)" : "var(--primary)", cursor: outOfStock ? "not-allowed" : "pointer" }}
          >
            {inCart ? <Check size={16} /> : <ShoppingBag size={16} />}
            {outOfStock ? "Out of Stock" : inCart ? "Added ✓" : `Add to Cart · ${formatMoney(finalPrice * qty)}`}
          </button>
          <button onClick={() => toggle(product.id)} aria-label="Wishlist" className="btn-icon" style={{ background: saved ? "var(--primary)" : "var(--card)", color: saved ? "#fff" : "var(--fg)", border: "1px solid var(--border)", width: "3rem", height: "3rem" }}>
            {saved ? <BookmarkCheck size={17} /> : <Bookmark size={17} />}
          </button>
          <button onClick={handleShare} aria-label="Share" className="btn-icon" style={{ background: "var(--card)", border: "1px solid var(--border)", width: "3rem", height: "3rem" }}>
            <Share2 size={17} />
          </button>
        </div>

        {/* Coupon */}
        <div>
          {couponApplied ? (
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0.6rem 0.9rem", background: "var(--primary-light)", border: "1px solid rgba(47,107,79,0.4)", borderRadius: "var(--r-md)" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                <Tag size={13} style={{ color: "var(--primary)" }} />
                <span style={{ fontSize: "13px", color: "var(--primary)", fontWeight: 600 }}>{couponApplied} — {appliedDiscount}% off</span>
              </div>
              <button onClick={() => { setAppliedDiscount(0); setCouponApplied(""); setCouponCode(""); }} style={{ fontSize: "12px", color: "var(--fg3)", background: "none", textDecoration: "underline", cursor: "pointer" }}>Remove</button>
            </div>
          ) : (
            <div style={{ display: "flex", gap: "0.5rem" }}>
              <input type="text" placeholder="Coupon code (e.g. WACU10)" value={couponCode} onChange={(e) => setCouponCode(e.target.value.toUpperCase())} onKeyDown={(e) => e.key === "Enter" && applyCoupon()} className="wacu-input" style={{ height: "2.6rem", fontSize: "13px", letterSpacing: "0.05em" }} />
              <button onClick={applyCoupon} disabled={!couponCode.trim()} className="btn btn-ghost btn-sm" style={{ flexShrink: 0, opacity: couponCode.trim() ? 1 : 0.5 }}>Apply</button>
            </div>
          )}
        </div>

        {/* Info note */}
        <div style={{ padding: "0.75rem 1rem", background: "var(--card)", border: "1px solid var(--border)", borderRadius: "var(--r-md)", fontSize: "12px", color: "var(--fg3)", lineHeight: 1.7 }}>
          {product.madeToOrder ? "🛠 Made to order — production begins after payment. 2–4 weeks lead time."
            : product.productType === "digital" ? "⚡ Digital product — instant access after payment. No shipping required."
            : "📦 Delivered within Kigali in 2–3 days, or nationally in 5–7 days."}
        </div>
      </div>

      {/* ── Sticky mobile CTA ── */}
      <div style={{ position: "fixed", bottom: "calc(var(--mobile-nav-h) + 0.6rem + env(safe-area-inset-bottom))", left: "0.75rem", right: "0.75rem", zIndex: 800, transform: stickyVisible ? "translateY(0)" : "translateY(120%)", transition: "transform 0.35s var(--ease-spring)", pointerEvents: stickyVisible ? "auto" : "none" }} className="md-hide">
        <div style={{ display: "flex", gap: "0.6rem", background: "var(--card2)", border: "1px solid var(--border)", borderRadius: "var(--r-lg)", padding: "0.7rem", boxShadow: "var(--shadow-xl)" }}>
          <div style={{ flex: 1, minWidth: 0 }}>
            <p style={{ fontSize: "12px", color: "var(--fg3)", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{product.name}</p>
            <p style={{ fontSize: "14px", fontWeight: 700 }}>{formatMoney(finalPrice * qty, product.currency)}</p>
          </div>
          <button onClick={handleAddToCart} disabled={outOfStock} className="btn btn-primary btn-sm" style={{ gap: "0.4rem", flexShrink: 0 }}>
            <ShoppingBag size={14} />
            {outOfStock ? "Out of Stock" : inCart ? "In Cart ✓" : "Add to Cart"}
          </button>
        </div>
      </div>

      <style>{`@media(min-width:768px){.md-hide{display:none!important}}`}</style>
    </>
  );
}
