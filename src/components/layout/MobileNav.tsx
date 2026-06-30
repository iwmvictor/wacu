"use client";
import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Search, ShoppingBag, Heart, User } from "lucide-react";
import { useCart } from "@/hooks/useCart";
import CartDrawer from "@/components/cart/CartDrawer";

const NAV = [
  { href: "/", icon: Home, label: "Home" },
  { href: "/shop", icon: Search, label: "Shop" },
  { href: "/account/wishlist", icon: Heart, label: "Saved" },
  { href: "/account", icon: User, label: "Account" },
];

export default function MobileNav() {
  const path = usePathname();
  const { itemCount } = useCart();
  const [cartOpen, setCartOpen] = useState(false);

  // Hide on admin routes
  if (path.startsWith("/admin")) return null;

  return (
    <>
      <nav
        style={{
          position: "fixed",
          bottom: 0,
          left: 0,
          right: 0,
          height: "var(--mobile-nav-h)",
          background: "var(--card)",
          borderTop: "1px solid var(--border)",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-around",
          zIndex: 900,
          paddingBottom: "env(safe-area-inset-bottom)",
          backdropFilter: "blur(20px)",
          WebkitBackdropFilter: "blur(20px)",
        }}
        className="md:hidden md-hide"
      >
        {NAV.map(({ href, icon: Icon, label }) => {
          const active = path === href || (href !== "/" && path.startsWith(href));
          return (
            <Link
              key={href}
              href={href}
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: "0.2rem",
                padding: "0.5rem 1rem",
                color: active ? "var(--primary)" : "var(--fg3)",
                transition: "color var(--ease)",
                WebkitTapHighlightColor: "transparent",
                minWidth: "3rem",
              }}
            >
              <Icon size={22} strokeWidth={active ? 2.5 : 1.8} />
              <span style={{ fontSize: "10px", fontWeight: active ? 600 : 400 }}>{label}</span>
            </Link>
          );
        })}

        {/* Cart button */}
        <button
          onClick={() => setCartOpen(true)}
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "0.2rem",
            padding: "0.5rem 1rem",
            color: "var(--fg3)",
            position: "relative",
            WebkitTapHighlightColor: "transparent",
            minWidth: "3rem",
            background: "none",
          }}
        >
          <ShoppingBag size={22} strokeWidth={1.8} />
          {itemCount > 0 && (
            <span
              style={{
                position: "absolute",
                top: "0.25rem",
                right: "0.5rem",
                width: "1.1rem",
                height: "1.1rem",
                background: "var(--primary)",
                color: "#fff",
                borderRadius: "50%",
                fontSize: "9px",
                fontWeight: 700,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              {itemCount > 9 ? "9+" : itemCount}
            </span>
          )}
          <span style={{ fontSize: "10px", fontWeight: 400 }}>Cart</span>
        </button>
      </nav>

      {/* Spacer so content doesn't hide behind nav */}
      <div className="md:hidden" style={{ height: "calc(var(--mobile-nav-h) + env(safe-area-inset-bottom))" }} />

      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} />
    </>
  );
}
