"use client";
import React, { useState } from "react";
import { Plus, Trash2, Edit, Eye, EyeOff } from "lucide-react";
import toast from "react-hot-toast";

const INIT = [
  { id: 1, title: "Free Shipping", text: "Free shipping on orders over RWF 50,000", cta: "Shop Now", url: "/shop", active: true, type: "promo" },
  { id: 2, title: "Welcome Offer", text: "Join Wacu and get 15% off your first order", cta: "Sign Up", url: "/auth/signup", active: true, type: "offer" },
  { id: 3, title: "Summer Collection", text: "New workspace essentials just dropped", cta: "Explore", url: "/shop?collection=workspace", active: false, type: "collection" },
];

export default function AdminBanners() {
  const [banners, setBanners] = useState(INIT);
  const toggle = (id: number) => {
    setBanners((prev) => prev.map((b) => b.id === id ? { ...b, active: !b.active } : b));
    toast.success("Banner updated");
  };
  const del = (id: number) => {
    setBanners((prev) => prev.filter((b) => b.id !== id));
    toast.success("Banner deleted");
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div>
          <h1 style={{ fontSize: "1.3rem", fontWeight: 700 }}>Banners</h1>
          <p style={{ fontSize: "13px", color: "var(--fg3)" }}>Manage promotional banners and announcements</p>
        </div>
        <button className="btn btn-primary" onClick={() => toast.success("Add banner form — connect Supabase to enable")} style={{ gap: "0.4rem" }}>
          <Plus size={16} /> New Banner
        </button>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
        {banners.map((b) => (
          <div key={b.id} className="card" style={{ padding: "1.1rem 1.25rem", display: "flex", alignItems: "center", gap: "1rem", opacity: b.active ? 1 : 0.5 }}>
            <div style={{ width: "0.5rem", height: "2.5rem", borderRadius: "2px", background: b.active ? "var(--success)" : "var(--border)", flexShrink: 0 }} />
            <div style={{ flex: 1, minWidth: 0 }}>
              <p style={{ fontSize: "14px", fontWeight: 600, color: "var(--fg)", marginBottom: "0.2rem" }}>{b.title}</p>
              <p style={{ fontSize: "13px", color: "var(--fg3)", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{b.text}</p>
            </div>
            <span style={{ fontSize: "11px", padding: "0.2rem 0.5rem", background: "var(--card2)", borderRadius: "var(--r-sm)", color: "var(--fg3)", flexShrink: 0 }}>{b.type}</span>
            <div style={{ display: "flex", gap: "0.4rem", flexShrink: 0 }}>
              <button className="btn-icon btn-sm" onClick={() => toggle(b.id)} title={b.active ? "Hide" : "Show"}>
                {b.active ? <Eye size={13} /> : <EyeOff size={13} />}
              </button>
              <button className="btn-icon btn-sm" onClick={() => toast.success("Edit coming soon")}><Edit size={13} /></button>
              <button className="btn-icon btn-sm" style={{ color: "var(--error)" }} onClick={() => del(b.id)}><Trash2 size={13} /></button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
