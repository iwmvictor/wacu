"use client";
import React, { useState } from "react";
import { Search, Clock, Package, Truck, CheckCircle2, XCircle, ChevronDown } from "lucide-react";
import { formatMoney } from "@/lib/utils";

const ORDERS = [
  { id: "WCU-001", customer: "Alice Mutoni", email: "alice@mail.com", product: "Linen Journal", items: 1, total: 18000, status: "delivered", date: "Jun 29, 2026", city: "Kigali" },
  { id: "WCU-002", customer: "Bob Kagabo", email: "bob@mail.com", product: "Walnut Desk", items: 1, total: 850000, status: "processing", date: "Jun 29, 2026", city: "Kigali" },
  { id: "WCU-003", customer: "Carol Nkusi", email: "carol@mail.com", product: "LED Desk Light", items: 2, total: 110000, status: "shipped", date: "Jun 28, 2026", city: "Musanze" },
  { id: "WCU-004", customer: "David Rutsinda", email: "david@mail.com", product: "Daily Planner ×3", items: 3, total: 15000, status: "pending", date: "Jun 27, 2026", city: "Huye" },
  { id: "WCU-005", customer: "Emma Tabaro", email: "emma@mail.com", product: "Office Chair", items: 1, total: 320000, status: "cancelled", date: "Jun 26, 2026", city: "Kigali" },
];

const STATUS_CFG: Record<string, { label: string; color: string; icon: React.ReactNode }> = {
  pending:    { label: "Pending",    color: "var(--warning)", icon: <Clock size={12} /> },
  processing: { label: "Processing", color: "var(--accent)",  icon: <Package size={12} /> },
  shipped:    { label: "Shipped",    color: "#60a5fa",        icon: <Truck size={12} /> },
  delivered:  { label: "Delivered",  color: "var(--success)", icon: <CheckCircle2 size={12} /> },
  cancelled:  { label: "Cancelled",  color: "var(--error)",   icon: <XCircle size={12} /> },
};

export default function AdminOrders() {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");

  const filtered = ORDERS.filter((o) => {
    const q = search.toLowerCase();
    return (
      (!q || o.id.toLowerCase().includes(q) || o.customer.toLowerCase().includes(q)) &&
      (!status || o.status === status)
    );
  });

  const counts = Object.keys(STATUS_CFG).reduce((acc, s) => ({ ...acc, [s]: ORDERS.filter((o) => o.status === s).length }), {} as Record<string, number>);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
      <div>
        <h1 style={{ fontSize: "1.3rem", fontWeight: 700 }}>Orders</h1>
        <p style={{ fontSize: "13px", color: "var(--fg3)" }}>{ORDERS.length} total orders</p>
      </div>

      {/* Status pills */}
      <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap" }}>
        <button onClick={() => setStatus("")} className="btn btn-sm" style={{ background: !status ? "var(--primary)" : "var(--card)", color: !status ? "#fff" : "var(--fg)", border: `1px solid ${!status ? "var(--primary)" : "var(--border)"}` }}>
          All ({ORDERS.length})
        </button>
        {Object.entries(STATUS_CFG).map(([s, c]) => (
          <button key={s} onClick={() => setStatus(s)} className="btn btn-sm" style={{ background: status === s ? c.color + "22" : "var(--card)", color: status === s ? c.color : "var(--fg)", border: `1px solid ${status === s ? c.color + "55" : "var(--border)"}`, gap: "0.3rem" }}>
            {c.icon}{c.label} ({counts[s] || 0})
          </button>
        ))}
      </div>

      <div style={{ display: "flex", gap: "0.75rem" }}>
        <div style={{ position: "relative", flex: 1 }}>
          <Search size={14} style={{ position: "absolute", left: "0.8rem", top: "50%", transform: "translateY(-50%)", color: "var(--fg3)", pointerEvents: "none" }} />
          <input type="search" placeholder="Search orders…" value={search} onChange={(e) => setSearch(e.target.value)} className="wacu-input" style={{ paddingLeft: "2.2rem", height: "2.4rem", fontSize: "13px" }} />
        </div>
      </div>

      <div className="card" style={{ overflowX: "auto" }}>
        <table style={{ width: "100%", borderCollapse: "collapse", minWidth: "600px" }}>
          <thead>
            <tr style={{ borderBottom: "1px solid var(--border)" }}>
              {["Order ID", "Customer", "Product", "Total", "Status", "City", "Date", "Action"].map((h) => (
                <th key={h} style={{ textAlign: "left", padding: "0.75rem 1rem", fontSize: "11px", fontWeight: 600, color: "var(--fg3)", textTransform: "uppercase", letterSpacing: "0.06em" }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.map((o) => {
              const s = STATUS_CFG[o.status];
              return (
                <tr key={o.id} style={{ borderBottom: "1px solid var(--border)" }} className="admin-row">
                  <td style={{ padding: "0.75rem 1rem", fontSize: "13px", fontWeight: 700, color: "var(--primary)", fontFamily: "var(--font-mono)" }}>{o.id}</td>
                  <td style={{ padding: "0.75rem 1rem" }}>
                    <p style={{ fontSize: "13px", color: "var(--fg)" }}>{o.customer}</p>
                    <p style={{ fontSize: "11px", color: "var(--fg3)" }}>{o.email}</p>
                  </td>
                  <td style={{ padding: "0.75rem 1rem", fontSize: "13px", color: "var(--fg2)" }}>{o.product}</td>
                  <td style={{ padding: "0.75rem 1rem", fontSize: "13px", fontWeight: 600 }}>{formatMoney(o.total)}</td>
                  <td style={{ padding: "0.75rem 1rem" }}>
                    <span style={{ display: "inline-flex", alignItems: "center", gap: "0.3rem", padding: "0.2rem 0.6rem", borderRadius: "var(--r-full)", fontSize: "11px", fontWeight: 600, background: s.color + "18", color: s.color, border: `1px solid ${s.color}35` }}>
                      {s.icon}{s.label}
                    </span>
                  </td>
                  <td style={{ padding: "0.75rem 1rem", fontSize: "13px", color: "var(--fg3)" }}>{o.city}</td>
                  <td style={{ padding: "0.75rem 1rem", fontSize: "12px", color: "var(--fg3)" }}>{o.date}</td>
                  <td style={{ padding: "0.75rem 1rem" }}>
                    <select
                      defaultValue={o.status}
                      onChange={(e) => { /* TODO */ }}
                      style={{ fontSize: "12px", padding: "0.25rem 0.5rem", background: "var(--card2)", color: "var(--fg)", border: "1px solid var(--border)", borderRadius: "var(--r-sm)", cursor: "pointer" }}
                    >
                      {Object.keys(STATUS_CFG).map((st) => <option key={st} value={st}>{STATUS_CFG[st].label}</option>)}
                    </select>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <style>{`.admin-row:hover td{background:var(--card2)!important}`}</style>
    </div>
  );
}
