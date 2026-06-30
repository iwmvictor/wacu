"use client";
import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { ShoppingBag, Search, X, User, Menu, Truck } from "lucide-react";
import { useCart } from "@/hooks/useCart";
import { useSearch } from "@/hooks/useSearch";
import CartDrawer from "@/components/cart/CartDrawer";
import SearchResult from "@/components/product/SearchResult";
import ShippingProgressBar from "@/components/cart/ShippingProgressBar";
import { usePathname, useRouter } from "next/navigation";
import { formatMoney } from "@/lib/utils";

const FREE_SHIPPING_THRESHOLD = 50000;

export default function Header() {
  const { itemCount, subtotal } = useCart();
  const { query, setQuery, results, isOpen, close, clear } = useSearch();
  const [cartOpen, setCartOpen] = useState(false);
  const [bannerDismissed, setBannerDismissed] = useState(false);
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);
  const searchRef = useRef<HTMLDivElement>(null);
  const path = usePathname();
  const router = useRouter();

  const isAdmin = path.startsWith("/admin");
  if (isAdmin) return null;

  useEffect(() => {
    function handler(e: MouseEvent) {
      if (searchRef.current && !searchRef.current.contains(e.target as Node))
        close();
    }
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [close]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      router.push(`/shop?q=${encodeURIComponent(query)}`);
      clear();
    }
  };

  const shippingLeft = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);

  return (
    <>
      {/* ── Promo Banner ── */}
      {!bannerDismissed && (
        <div
          style={{
            background: "var(--primary)",
            padding: "0.55rem 1rem",
            textAlign: "center",
            fontSize: "12px",
            fontWeight: 500,
            color: "#fff",
            position: "relative",
            letterSpacing: "0.02em",
          }}
        >
          <Truck
            size={12}
            style={{
              display: "inline",
              marginRight: "0.4rem",
              verticalAlign: "middle",
            }}
          />
          Free shipping on orders over {formatMoney(FREE_SHIPPING_THRESHOLD)} ·
          Use code <strong>WELCOME15</strong> for 15% off
          <button
            onClick={() => setBannerDismissed(true)}
            style={{
              position: "absolute",
              right: "0.75rem",
              top: "50%",
              transform: "translateY(-50%)",
              color: "rgba(255,255,255,0.7)",
              background: "none",
            }}
          >
            <X size={14} />
          </button>
        </div>
      )}

      {/* ── Main Header ── */}
      <header
        style={{
          position: "sticky",
          top: 0,
          zIndex: 998,
          background: "rgba(28,28,28,0.92)",
          backdropFilter: "blur(20px)",
          WebkitBackdropFilter: "blur(20px)",
          borderBottom: "1px solid var(--border)",
        }}
      >
        {/* Free shipping bar */}
        {subtotal > 0 && subtotal < FREE_SHIPPING_THRESHOLD && (
          <ShippingProgressBar
            current={subtotal}
            target={FREE_SHIPPING_THRESHOLD}
          />
        )}

        <div className="container">
          <div
            style={{
              height: "var(--header-h)",
              display: "flex",
              alignItems: "center",
              gap: "1rem",
            }}
          >
            {/* Logo */}
            <Link
              href="/"
              style={{ flexShrink: 0, display: "flex", alignItems: "center", marginRight:"2rem" }}
            >
              <Image
                src="/images/brand/logo.svg"
                alt="Wacu"
                width={72}
                height={28}
                priority
                style={{ height: "1.75rem", width: "auto" }}
              />
            </Link>

            {/* Desktop Search */}
            <div
              ref={searchRef}
              style={{
                flex: 1,
                maxWidth: "360px",
                position: "relative",
                display: "none",
              }}
              className="md-show"
            >
              <form
                onSubmit={handleSearchSubmit}
                style={{ position: "relative" }}
              >
                <Search
                  size={15}
                  style={{
                    position: "absolute",
                    left: "0.85rem",
                    top: "50%",
                    transform: "translateY(-50%)",
                    color: "var(--fg3)",
                    pointerEvents: "none",
                  }}
                />
                <input
                  type="search"
                  placeholder="Search products…"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  className="wacu-input"
                  style={{
                    paddingLeft: "2.4rem",
                    paddingRight: query ? "2.4rem" : "1rem",
                    height: "2.6rem",
                    fontSize: "13px",
                  }}
                />
                {query && (
                  <button
                    type="button"
                    onClick={clear}
                    style={{
                      position: "absolute",
                      right: "0.6rem",
                      top: "50%",
                      transform: "translateY(-50%)",
                      color: "var(--fg3)",
                      background: "none",
                    }}
                  >
                    <X size={13} />
                  </button>
                )}
              </form>
              {/* Dropdown */}
              {isOpen && (
                <div
                  style={{
                    position: "absolute",
                    top: "calc(100% + 0.5rem)",
                    left: 0,
                    right: 0,
                    background: "var(--card)",
                    border: "1px solid var(--border)",
                    borderRadius: "var(--r-lg)",
                    overflow: "hidden",
                    zIndex: 100,
                    boxShadow: "var(--shadow-xl)",
                  }}
                >
                  {results.length > 0 ? (
                    results.map((p) => (
                      <SearchResult key={p.id} product={p} onClose={clear} />
                    ))
                  ) : (
                    <div
                      style={{
                        padding: "1rem",
                        fontSize: "13px",
                        color: "var(--fg3)",
                        textAlign: "center",
                      }}
                    >
                      No results for "{query}"
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Desktop nav links */}
            <nav
              style={{ display: "none", alignItems: "center", gap: "0.25rem" }}
              className="md-flex"
            >
              {[
                ["Shop", "/shop"],
                ["Workspace", "/shop?collection=workspace"],
                ["Productivity", "/shop?collection=productivity"],
              ].map(([label, href]) => (
                <Link
                  key={href}
                  href={href}
                  style={{
                    padding: "0.4rem 0.7rem",
                    fontSize: "13px",
                    color: "var(--fg2)",
                    borderRadius: "var(--r-md)",
                    transition: "all var(--ease)",
                    fontWeight: 500,
                  }}
                  className="nav-link"
                >
                  {label}
                </Link>
              ))}
            </nav>

            {/* Actions */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "0.4rem",
                marginLeft: "auto",
              }}
            >
              {/* Mobile search */}
              <button
                onClick={() => setMobileSearchOpen(!mobileSearchOpen)}
                className="btn-icon md-hide"
                aria-label="Search"
                style={{display:"flex",alignItems:"center",justifyContent:"center"}}
              >
                <Search size={18} />
              </button>

              {/* Cart */}
              <button
                onClick={() => setCartOpen(true)}
                className="btn-icon"
                aria-label={`Cart (${itemCount} items)`}
                style={{
                  position: "relative",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <ShoppingBag size={18} />
                {itemCount > 0 && (
                  <span
                    style={{
                      position: "absolute",
                      top: "0.25rem",
                      right: "0.25rem",
                      width: "1rem",
                      height: "1rem",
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
              </button>

              {/* Account */}
              <Link
                href="/account"
                className="btn-icon"
                aria-label="Account"
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <User size={18} />
              </Link>
            </div>
          </div>
        </div>

        {/* Mobile search expand */}
        {mobileSearchOpen && (
          <div
            className="md-hide"
            style={{
              padding: "0 1rem 0.75rem",
              background: "rgba(28,28,28,0.95)",
            }}
          >
            <div ref={searchRef} style={{ position: "relative" }}>
              <form onSubmit={handleSearchSubmit}>
                <Search
                  size={15}
                  style={{
                    position: "absolute",
                    left: "0.85rem",
                    top: "50%",
                    transform: "translateY(-50%)",
                    color: "var(--fg3)",
                    pointerEvents: "none",
                  }}
                />
                <input
                  autoFocus
                  type="search"
                  placeholder="Search products…"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  className="wacu-input"
                  style={{ paddingLeft: "2.4rem" }}
                />
              </form>
              {isOpen && (
                <div
                  style={{
                    position: "absolute",
                    top: "calc(100% + 0.5rem)",
                    left: 0,
                    right: 0,
                    background: "var(--card)",
                    border: "1px solid var(--border)",
                    borderRadius: "var(--r-lg)",
                    overflow: "hidden",
                    zIndex: 100,
                    boxShadow: "var(--shadow-xl)",
                  }}
                >
                  {results.map((p) => (
                    <SearchResult
                      key={p.id}
                      product={p}
                      onClose={() => {
                        clear();
                        setMobileSearchOpen(false);
                      }}
                    />
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </header>

      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} />

      <style>{`
        @media (min-width: 768px) {
          .md-show { display: block !important; }
          .md-flex { display: flex !important; }
          .md-hide { display: none !important; }
        }
        .nav-link:hover { background: var(--card2) !important; color: var(--fg) !important; }
      `}</style>
    </>
  );
}
