"use client";
import React, { useState } from "react";
import { Star, Check, X, Trash2 } from "lucide-react";
import toast from "react-hot-toast";

const REVIEWS = [
  { id: 1, author: "Alice M.", product: "Monthly Habit Planner", rating: 5, text: "Absolutely love this planner! Changed my whole routine.", date: "Jun 25", approved: true },
  { id: 2, author: "Bob K.", product: "Walnut Desk", rating: 5, text: "Stunning craftsmanship. Worth every franc.", date: "Jun 24", approved: true },
  { id: 3, author: "Carol N.", product: "LED Desk Light", rating: 4, text: "Great quality but arrived later than expected.", date: "Jun 23", approved: false },
  { id: 4, author: "David R.", product: "Daily Planner", rating: 3, text: "Decent but pages are thinner than I expected.", date: "Jun 20", approved: false },
];

function Stars({ n }: { n: number }) {
  return (
    <div style={{ display: "flex", gap: "1px" }}>
      {[1, 2, 3, 4, 5].map((i) => (
        <Star key={i} size={12} fill={i <= n ? "var(--accent)" : "transparent"} stroke={i <= n ? "var(--accent)" : "var(--fg3)"} />
      ))}
    </div>
  );
}

export default function AdminReviews() {
  const [reviews, setReviews] = useState(REVIEWS);
  const [filter, setFilter] = useState<"all" | "pending" | "approved">("all");

  const visible = reviews.filter((r) => filter === "all" || (filter === "pending" ? !r.approved : r.approved));

  const approve = (id: number) => { setReviews((prev) => prev.map((r) => r.id === id ? { ...r, approved: true } : r)); toast.success("Review approved"); };
  const del = (id: number) => { setReviews((prev) => prev.filter((r) => r.id !== id)); toast.success("Review deleted"); };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
      <div>
        <h1 style={{ fontSize: "1.3rem", fontWeight: 700 }}>Reviews</h1>
        <p style={{ fontSize: "13px", color: "var(--fg3)" }}>{reviews.filter((r) => !r.approved).length} pending moderation</p>
      </div>
      <div style={{ display: "flex", gap: "0.5rem" }}>
        {(["all", "pending", "approved"] as const).map((f) => (
          <button key={f} onClick={() => setFilter(f)} className="btn btn-sm" style={{ background: filter === f ? "var(--primary)" : "var(--card)", color: filter === f ? "#fff" : "var(--fg)", border: `1px solid ${filter === f ? "var(--primary)" : "var(--border)"}`, textTransform: "capitalize" }}>
            {f} ({f === "all" ? reviews.length : f === "pending" ? reviews.filter((r) => !r.approved).length : reviews.filter((r) => r.approved).length})
          </button>
        ))}
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
        {visible.map((r) => (
          <div key={r.id} className="card" style={{ padding: "1.1rem 1.25rem" }}>
            <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: "1rem" }}>
              <div style={{ flex: 1 }}>
                <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginBottom: "0.5rem", flexWrap: "wrap" }}>
                  <span style={{ fontSize: "13px", fontWeight: 600, color: "var(--fg)" }}>{r.author}</span>
                  <Stars n={r.rating} />
                  <span style={{ fontSize: "11px", color: "var(--fg3)" }}>{r.product}</span>
                  <span style={{ fontSize: "11px", color: "var(--fg3)" }}>{r.date}</span>
                  {!r.approved && <span style={{ fontSize: "10px", padding: "0.15rem 0.4rem", background: "rgba(232,168,56,0.15)", color: "var(--warning)", borderRadius: "var(--r-sm)", fontWeight: 600 }}>PENDING</span>}
                </div>
                <p style={{ fontSize: "13px", color: "var(--fg2)", lineHeight: 1.6 }}>{r.text}</p>
              </div>
              <div style={{ display: "flex", gap: "0.4rem", flexShrink: 0 }}>
                {!r.approved && (
                  <button className="btn-icon btn-sm" onClick={() => approve(r.id)} title="Approve" style={{ color: "var(--success)" }}><Check size={14} /></button>
                )}
                <button className="btn-icon btn-sm" onClick={() => del(r.id)} title="Delete" style={{ color: "var(--error)" }}><Trash2 size={14} /></button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
