"use client";
import React, { useState } from "react";
import { Plus, Tag, Trash2, Copy, CheckCircle2 } from "lucide-react";
import { COUPONS } from "@/lib/products";
import toast from "react-hot-toast";

export default function AdminCoupons() {
  const [coupons, setCoupons] = useState(
    Object.entries(COUPONS).map(([code, discount], i) => ({
      id: i + 1, code, discount,
      uses: Math.floor(Math.random() * 30),
      limit: null as number | null,
      active: true,
      expires: null as string | null,
    }))
  );
  const [newCode, setNewCode] = useState("");
  const [newDiscount, setNewDiscount] = useState(10);
  const [adding, setAdding] = useState(false);

  const handleAdd = () => {
    if (!newCode.trim()) { toast.error("Enter a coupon code"); return; }
    const code = newCode.toUpperCase().trim();
    if (coupons.find((c) => c.code === code)) { toast.error("Code already exists"); return; }
    setCoupons((prev) => [...prev, { id: Date.now(), code, discount: newDiscount, uses: 0, limit: null, active: true, expires: null }]);
    setNewCode(""); setNewDiscount(10); setAdding(false);
    toast.success(`Coupon ${code} created!`);
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: "1rem" }}>
        <div>
          <h1 style={{ fontSize: "1.3rem", fontWeight: 700 }}>Discount Codes</h1>
          <p style={{ fontSize: "13px", color: "var(--fg3)" }}>{coupons.length} active codes</p>
        </div>
        <button className="btn btn-primary" onClick={() => setAdding(true)} style={{ gap: "0.4rem" }}>
          <Plus size={16} /> New Coupon
        </button>
      </div>

      {adding && (
        <div className="card" style={{ padding: "1.25rem" }}>
          <h3 style={{ fontSize: "14px", fontWeight: 600, marginBottom: "1rem" }}>Create Coupon</h3>
          <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap" }}>
            <input type="text" placeholder="CODE" value={newCode} onChange={(e) => setNewCode(e.target.value.toUpperCase())} className="wacu-input" style={{ width: "180px", letterSpacing: "0.1em", fontWeight: 700 }} />
            <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
              <input type="number" min={1} max={100} value={newDiscount} onChange={(e) => setNewDiscount(Number(e.target.value))} className="wacu-input" style={{ width: "90px" }} />
              <span style={{ color: "var(--fg3)", fontSize: "14px" }}>% off</span>
            </div>
            <button className="btn btn-primary" onClick={handleAdd}>Create</button>
            <button className="btn btn-ghost" onClick={() => setAdding(false)}>Cancel</button>
          </div>
        </div>
      )}

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: "1rem" }}>
        {coupons.map((c) => (
          <div key={c.id} className="card" style={{ padding: "1.25rem" }}>
            <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: "0.75rem" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                <Tag size={15} style={{ color: "var(--primary)" }} />
                <span style={{ fontFamily: "var(--font-mono)", fontWeight: 800, fontSize: "15px", color: "var(--fg)", letterSpacing: "0.08em" }}>{c.code}</span>
              </div>
              <div style={{ display: "flex", gap: "0.4rem" }}>
                <button
                  className="btn-icon btn-sm"
                  onClick={() => { navigator.clipboard.writeText(c.code); toast.success("Copied!"); }}
                  title="Copy"
                >
                  <Copy size={13} />
                </button>
                <button
                  className="btn-icon btn-sm"
                  onClick={() => { setCoupons((prev) => prev.filter((x) => x.id !== c.id)); toast.success("Deleted"); }}
                  style={{ color: "var(--error)" }}
                  title="Delete"
                >
                  <Trash2 size={13} />
                </button>
              </div>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
              <div>
                <p style={{ fontSize: "1.6rem", fontWeight: 800, color: "var(--primary)" }}>{c.discount}%</p>
                <p style={{ fontSize: "11px", color: "var(--fg3)" }}>discount</p>
              </div>
              <div style={{ flex: 1 }}>
                <p style={{ fontSize: "12px", color: "var(--fg2)" }}>{c.uses} uses</p>
                <p style={{ fontSize: "11px", color: "var(--fg3)" }}>{c.limit ? `Limit: ${c.limit}` : "No limit"}</p>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: "0.4rem", fontSize: "12px", color: c.active ? "var(--success)" : "var(--fg3)" }}>
                <CheckCircle2 size={13} />
                {c.active ? "Active" : "Inactive"}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
