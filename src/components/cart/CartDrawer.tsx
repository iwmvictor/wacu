"use client";
import React, { useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { X, Minus, Plus, ShoppingBag, Trash2, Truck, Gift } from "lucide-react";
import { useCart } from "@/hooks/useCart";
import { formatMoney } from "@/lib/utils";
import CouponInput from "@/components/cart/CouponInput";
import { FREE_SHIPPING } from "@/lib/constants";

interface Props {
  open: boolean;
  onClose: () => void;
}

export default function CartDrawer({ open, onClose }: Props) {
  const {
    cart,
    itemCount,
    subtotal,
    discountAmount,
    total,
    removeFromCart,
    updateQuantity,
  } = useCart();
  const shippingLeft = Math.max(0, FREE_SHIPPING - subtotal);
  const shippingPct = Math.min(100, (subtotal / FREE_SHIPPING) * 100);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      {/* Backdrop */}
      <div
        onClick={onClose}
        style={{
          position: "fixed",
          inset: 0,
          background: "rgba(0,0,0,0.65)",
          backdropFilter: "blur(4px)",
          WebkitBackdropFilter: "blur(4px)",
          zIndex: 1000,
          opacity: open ? 1 : 0,
          pointerEvents: open ? "auto" : "none",
          transition: "opacity 0.3s ease",
        }}
      />

      {/* Drawer */}
      <div
        style={{
          position: "fixed",
          top: 0,
          right: 0,
          height: "100dvh",
          width: "100%",
          maxWidth: "400px",
          background: "var(--card)",
          borderLeft: "1px solid var(--border)",
          zIndex: 1001,
          transform: open ? "translateX(0)" : "translateX(100%)",
          transition: "transform 0.35s var(--ease-spring)",
          display: "flex",
          flexDirection: "column",
        }}
      >
        {/* Header */}
        <div
          style={{
            padding: "1rem 1.25rem",
            borderBottom: "1px solid var(--border)",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexShrink: 0,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
            <ShoppingBag size={17} style={{ color: "var(--accent)" }} />
            <h2 style={{ fontSize: "15px", fontWeight: 700 }}>Cart</h2>
            {itemCount > 0 && (
              <span style={{ fontSize: "12px", color: "var(--fg3)" }}>
                ({itemCount} items)
              </span>
            )}
          </div>
          <button
            onClick={onClose}
            className="btn-icon btn-sm"
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <X size={16} />
          </button>
        </div>

        {/* Shipping bar */}
        {subtotal > 0 && (
          <div
            style={{
              padding: "0.7rem 1.25rem",
              background: "var(--primary-light)",
              borderBottom: "1px solid rgba(47,107,79,0.2)",
              flexShrink: 0,
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                fontSize: "11px",
                marginBottom: "0.35rem",
              }}
            >
              <span
                style={{
                  color: shippingLeft === 0 ? "var(--success)" : "var(--fg2)",
                  display: "flex",
                  alignItems: "center",
                  gap: "0.3rem",
                }}
              >
                <Truck size={11} />
                {shippingLeft === 0
                  ? "You unlocked free shipping! 🎉"
                  : `Add ${formatMoney(shippingLeft)} for free shipping`}
              </span>
              <span style={{ color: "var(--fg3)" }}>
                {Math.round(shippingPct)}%
              </span>
            </div>
            <div className="shipping-bar-track">
              <div
                className="shipping-bar-fill"
                style={{ width: `${shippingPct}%` }}
              />
            </div>
          </div>
        )}

        {/* Items */}
        <div style={{ flex: 1, overflowY: "auto", padding: "1rem 1.25rem" }}>
          {cart.items.length === 0 ? (
            <div
              style={{
                height: "100%",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                gap: "1rem",
                color: "var(--fg3)",
                textAlign: "center",
              }}
            >
              <ShoppingBag size={44} style={{ opacity: 0.15 }} />
              <p style={{ fontSize: "14px" }}>Your cart is empty</p>
              <Link
                href="/shop"
                onClick={onClose}
                className="btn btn-primary btn-sm"
              >
                Browse Products
              </Link>
            </div>
          ) : (
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "0.85rem",
              }}
            >
              {cart.items.map((item) => (
                <div
                  key={item.id}
                  style={{
                    display: "flex",
                    gap: "0.85rem",
                    padding: "0.85rem",
                    background: "var(--bg)",
                    borderRadius: "var(--r-md)",
                    border: "1px solid var(--border)",
                  }}
                >
                  <Link
                    href={`/shop/${item.collection}/${item.slug}`}
                    onClick={onClose}
                    style={{
                      width: "3.8rem",
                      height: "3.8rem",
                      borderRadius: "var(--r-sm)",
                      overflow: "hidden",
                      position: "relative",
                      background: "var(--card)",
                      flexShrink: 0,
                    }}
                  >
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      sizes="60px"
                      style={{ objectFit: "cover" }}
                    />
                  </Link>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "flex-start",
                        gap: "0.5rem",
                      }}
                    >
                      <Link
                        href={`/shop/${item.collection}/${item.slug}`}
                        onClick={onClose}
                        style={{
                          fontSize: "13px",
                          fontWeight: 500,
                          lineHeight: 1.3,
                          overflow: "hidden",
                          textOverflow: "ellipsis",
                          display: "-webkit-box",
                          WebkitLineClamp: 2,
                          WebkitBoxOrient: "vertical" as any,
                        }}
                      >
                        {item.name}
                      </Link>
                      <button
                        onClick={() => removeFromCart(item.id)}
                        style={{
                          color: "var(--fg3)",
                          flexShrink: 0,
                          background: "none",
                        }}
                      >
                        <Trash2 size={13} />
                      </button>
                    </div>
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        marginTop: "0.5rem",
                      }}
                    >
                      <span
                        style={{
                          fontSize: "13px",
                          fontWeight: 700,
                          color: "var(--fg)",
                        }}
                      >
                        {formatMoney(item.total)}
                      </span>
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: "0",
                          background: "var(--card)",
                          border: "1px solid var(--border)",
                          borderRadius: "var(--r-sm)",
                        }}
                      >
                        <button
                          onClick={() =>
                            updateQuantity(item.id, item.quantity - 1)
                          }
                          disabled={item.quantity <= 1}
                          style={{
                            width: "1.8rem",
                            height: "1.8rem",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            opacity: item.quantity <= 1 ? 0.4 : 1,
                            background: "none",
                            cursor:
                              item.quantity <= 1 ? "not-allowed" : "pointer",
                          }}
                        >
                          <Minus size={11} />
                        </button>
                        <span
                          style={{
                            fontSize: "13px",
                            fontWeight: 600,
                            minWidth: "1.6rem",
                            textAlign: "center",
                          }}
                        >
                          {item.quantity}
                        </span>
                        <button
                          onClick={() =>
                            updateQuantity(item.id, item.quantity + 1)
                          }
                          style={{
                            width: "1.8rem",
                            height: "1.8rem",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            background: "none",
                            cursor: "pointer",
                          }}
                        >
                          <Plus size={11} />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {cart.items.length > 0 && (
          <div
            style={{
              padding: "1rem 1.25rem",
              borderTop: "1px solid var(--border)",
              display: "flex",
              flexDirection: "column",
              gap: "0.85rem",
              flexShrink: 0,
            }}
          >
            <CouponInput />
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "0.45rem",
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  fontSize: "13px",
                  color: "var(--fg3)",
                }}
              >
                <span>Subtotal</span>
                <span>{formatMoney(subtotal)}</span>
              </div>
              {discountAmount > 0 && (
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    fontSize: "13px",
                    color: "var(--success)",
                  }}
                >
                  <span>Coupon ({cart.couponDiscount}%)</span>
                  <span>-{formatMoney(discountAmount)}</span>
                </div>
              )}
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  fontSize: "15px",
                  fontWeight: 700,
                  paddingTop: "0.5rem",
                  borderTop: "1px solid var(--border)",
                }}
              >
                <span>Total</span>
                <span>{formatMoney(total)}</span>
              </div>
            </div>
            <Link
              href="/checkout"
              onClick={onClose}
              className="btn btn-primary"
              style={{ justifyContent: "center", width: "100%" }}
            >
              Checkout →
            </Link>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "0.4rem",
              }}
            >
              <Gift size={12} style={{ color: "var(--fg3)" }} />
              <span style={{ fontSize: "11px", color: "var(--fg3)" }}>
                Secure checkout · Free returns within 7 days
              </span>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
