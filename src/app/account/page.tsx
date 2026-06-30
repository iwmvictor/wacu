"use client";
import React from "react";
import Link from "next/link";
import { Package, Heart, MapPin, Settings, LogOut, ChevronRight, User, ShoppingBag, Star } from "lucide-react";

const MENU = [
  { href: "/account/orders", icon: Package, label: "My Orders", desc: "View your order history & track deliveries" },
  { href: "/account/wishlist", icon: Heart, label: "Wishlist", desc: "Products you've saved for later" },
  { href: "/account/addresses", icon: MapPin, label: "Addresses", desc: "Manage your delivery addresses" },
  { href: "/account/settings", icon: Settings, label: "Settings", desc: "Profile, password, preferences" },
];

export default function AccountPage() {
  // Guest state (swap for session when NextAuth is wired)
  const user = null;

  if (!user) {
    return (
      <div style={{ minHeight: "70vh", display: "flex", alignItems: "center", justifyContent: "center", padding: "2rem 1.5rem", background:"var(--bg)" }}>
        <div style={{ maxWidth: "360px", width: "100%", textAlign: "center" }}>
          <div style={{ width: "4rem", height: "4rem", borderRadius: "50%", background: "var(--card)", border: "1px solid var(--border)", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 1.5rem" }}>
            <User size={22} style={{ color: "var(--fg3)" }} />
          </div>
          <h1 style={{ fontSize: "1.3rem", fontWeight: 700, marginBottom: "0.6rem" }}>Sign in to your account</h1>
          <p style={{ fontSize: "14px", color: "var(--fg3)", lineHeight: 1.7, marginBottom: "2rem" }}>
            Track orders, save wishlists, and unlock member-only offers.
          </p>
          <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
            <Link href="/auth/signin" className="btn btn-primary" style={{ width: "100%", justifyContent: "center" }}>Sign In</Link>
            <Link href="/auth/signup" className="btn btn-ghost" style={{ width: "100%", justifyContent: "center" }}>Create Account</Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div style={{ background: "var(--bg)", padding: "2rem 0 5rem" }}>
      <div className="container">
        <div style={{ maxWidth: "480px" }}>
          {/* Profile card */}
          <div className="card" style={{ padding: "1.25rem", display: "flex", alignItems: "center", gap: "1rem", marginBottom: "1.25rem" }}>
            <div style={{ width: "3.5rem", height: "3.5rem", borderRadius: "50%", background: "var(--primary)", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontSize: "1.2rem", fontWeight: 700, flexShrink: 0 }}>
              A
            </div>
            <div style={{ flex: 1 }}>
              <p style={{ fontWeight: 600, fontSize: "15px" }}>Account User</p>
              <p style={{ fontSize: "13px", color: "var(--fg3)" }}>user@email.com</p>
            </div>
            <Link href="/account/settings" style={{ color: "var(--fg3)" }}><Settings size={16} /></Link>
          </div>

          {/* Stats */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "0.75rem", marginBottom: "1.25rem" }}>
            {[
              { icon: <ShoppingBag size={16} />, label: "Orders", value: "0" },
              { icon: <Heart size={16} />, label: "Saved", value: "0" },
              { icon: <Star size={16} />, label: "Reviews", value: "0" },
            ].map((s) => (
              <div key={s.label} className="card" style={{ padding: "0.85rem", textAlign: "center" }}>
                <div style={{ color: "var(--primary)", display: "flex", justifyContent: "center", marginBottom: "0.4rem" }}>{s.icon}</div>
                <p style={{ fontSize: "1.1rem", fontWeight: 700 }}>{s.value}</p>
                <p style={{ fontSize: "11px", color: "var(--fg3)" }}>{s.label}</p>
              </div>
            ))}
          </div>

          {/* Menu */}
          <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
            {MENU.map(({ href, icon: Icon, label, desc }) => (
              <Link key={href} href={href} className="card" style={{ padding: "1rem 1.1rem", display: "flex", alignItems: "center", gap: "0.9rem", transition: "border-color var(--ease)" }} data-menu>
                <div style={{ width: "2.2rem", height: "2.2rem", borderRadius: "var(--r-md)", background: "var(--card2)", display: "flex", alignItems: "center", justifyContent: "center", color: "var(--accent)", flexShrink: 0 }}>
                  <Icon size={15} />
                </div>
                <div style={{ flex: 1 }}>
                  <p style={{ fontSize: "14px", fontWeight: 500 }}>{label}</p>
                  <p style={{ fontSize: "12px", color: "var(--fg3)" }}>{desc}</p>
                </div>
                <ChevronRight size={15} style={{ color: "var(--fg3)" }} />
              </Link>
            ))}
            <button style={{ padding: "1rem 1.1rem", display: "flex", alignItems: "center", gap: "0.9rem", background: "var(--card)", border: "1px solid var(--border)", borderRadius: "var(--r-lg)", color: "var(--error)", cursor: "pointer", width: "100%", marginTop: "0.25rem" }}>
              <div style={{ width: "2.2rem", height: "2.2rem", borderRadius: "var(--r-md)", background: "rgba(224,82,82,0.1)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <LogOut size={15} />
              </div>
              <span style={{ fontSize: "14px", fontWeight: 500 }}>Sign Out</span>
            </button>
          </div>
        </div>
      </div>
      <style>{`[data-menu]:hover{border-color:var(--primary)!important}`}</style>
    </div>
  );
}
