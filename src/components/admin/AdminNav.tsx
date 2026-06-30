"use client";
import React from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard, Package, ShoppingCart, Users,
  Tag, BarChart3, Megaphone, Star, Settings, LogOut, ChevronRight
} from "lucide-react";

const LINKS = [
  { href: "/admin", icon: LayoutDashboard, label: "Dashboard" },
  { href: "/admin/products", icon: Package, label: "Products" },
  { href: "/admin/orders", icon: ShoppingCart, label: "Orders" },
  { href: "/admin/customers", icon: Users, label: "Customers" },
  { href: "/admin/coupons", icon: Tag, label: "Coupons" },
  { href: "/admin/analytics", icon: BarChart3, label: "Analytics" },
  { href: "/admin/banners", icon: Megaphone, label: "Banners" },
  { href: "/admin/reviews", icon: Star, label: "Reviews" },
  { href: "/admin/settings", icon: Settings, label: "Settings" },
];

export default function AdminNav() {
  const path = usePathname();
  return (
    <header style={{
      background: "var(--card)",
      borderBottom: "1px solid var(--border)",
      position: "sticky",
      top: 0,
      zIndex: 900,
    }}>
      <div style={{ maxWidth: "var(--container-max)", margin: "0 auto", padding: "0 1.5rem", display: "flex", alignItems: "center", gap: "0.5rem", height: "3.5rem", overflowX: "auto" }}>
        {/* Logo */}
        <Link href="/admin" style={{ display: "flex", alignItems: "center", gap: "0.5rem", flexShrink: 0, marginRight: "0.75rem" }}>
          <Image src="/images/brand/logo.svg" alt="Wacu" width={60} height={24} style={{ height: "1.4rem", width: "auto" }} />
          <span style={{ fontSize: "11px", background: "var(--primary)", color: "#fff", padding: "0.15rem 0.45rem", borderRadius: "0.3rem", fontWeight: 700 }}>ADMIN</span>
        </Link>

        {/* Nav links */}
        {LINKS.map(({ href, icon: Icon, label }) => {
          const active = path === href || (href !== "/admin" && path.startsWith(href));
          return (
            <Link
              key={href}
              href={href}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "0.35rem",
                padding: "0.4rem 0.65rem",
                borderRadius: "var(--r-md)",
                fontSize: "13px",
                fontWeight: active ? 600 : 400,
                color: active ? "var(--primary)" : "var(--fg3)",
                background: active ? "var(--primary-light)" : "transparent",
                transition: "all var(--ease)",
                whiteSpace: "nowrap",
                flexShrink: 0,
              }}
              className="admin-nav-link"
            >
              <Icon size={14} />
              <span>{label}</span>
            </Link>
          );
        })}

        {/* Right side */}
        <div style={{ marginLeft: "auto", display: "flex", alignItems: "center", gap: "0.5rem", flexShrink: 0 }}>
          <Link href="/" target="_blank" style={{ fontSize: "12px", color: "var(--fg3)", display: "flex", alignItems: "center", gap: "0.25rem" }}>
            View site <ChevronRight size={12} />
          </Link>
          <Link href="/auth/signin" className="btn btn-ghost btn-sm" style={{ gap: "0.35rem" }}>
            <LogOut size={13} /> Sign out
          </Link>
        </div>
      </div>
      <style>{`.admin-nav-link:hover{background:var(--card2)!important;color:var(--fg)!important}`}</style>
    </header>
  );
}
