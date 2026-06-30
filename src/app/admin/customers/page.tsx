"use client";
import React, { useState } from "react";
import { Search, User, Mail, Phone, ShoppingBag } from "lucide-react";
import { formatMoney } from "@/lib/utils";

const CUSTOMERS = [
  { id: "U001", name: "Alice Mutoni", email: "alice@mail.com", phone: "+250 788 111 222", orders: 4, spent: 73000, joined: "Jan 2026", city: "Kigali" },
  { id: "U002", name: "Bob Kagabo", email: "bob@mail.com", phone: "+250 788 333 444", orders: 1, spent: 850000, joined: "Mar 2026", city: "Kigali" },
  { id: "U003", name: "Carol Nkusi", email: "carol@mail.com", phone: "+250 788 555 666", orders: 6, spent: 210000, joined: "Feb 2026", city: "Musanze" },
  { id: "U004", name: "David Rutsinda", email: "david@mail.com", phone: "+250 788 777 888", orders: 3, spent: 15000, joined: "Apr 2026", city: "Huye" },
  { id: "U005", name: "Emma Tabaro", email: "emma@mail.com", phone: "+250 788 999 000", orders: 2, spent: 325000, joined: "May 2026", city: "Kigali" },
];

export default function AdminCustomers() {
  const [search, setSearch] = useState("");
  const filtered = CUSTOMERS.filter((c) => {
    const q = search.toLowerCase();
    return !q || c.name.toLowerCase().includes(q) || c.email.toLowerCase().includes(q);
  });

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
      <div>
        <h1 style={{ fontSize: "1.3rem", fontWeight: 700 }}>Customers</h1>
        <p style={{ fontSize: "13px", color: "var(--fg3)" }}>{CUSTOMERS.length} registered customers</p>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(160px,1fr))", gap: "1rem" }}>
        {[
          { label: "Total Customers", value: CUSTOMERS.length.toString(), color: "var(--primary)" },
          { label: "Total Revenue", value: formatMoney(CUSTOMERS.reduce((s, c) => s + c.spent, 0)), color: "var(--success)" },
          { label: "Avg. Order Value", value: formatMoney(Math.round(CUSTOMERS.reduce((s, c) => s + c.spent, 0) / CUSTOMERS.reduce((s, c) => s + c.orders, 0))), color: "var(--accent)" },
        ].map((stat) => (
          <div key={stat.label} className="card" style={{ padding: "1rem" }}>
            <p style={{ fontSize: "11px", color: "var(--fg3)", marginBottom: "0.5rem", textTransform: "uppercase", letterSpacing: "0.06em" }}>{stat.label}</p>
            <p style={{ fontSize: "1.3rem", fontWeight: 800, color: stat.color }}>{stat.value}</p>
          </div>
        ))}
      </div>
      <div style={{ position: "relative" }}>
        <Search size={14} style={{ position: "absolute", left: "0.8rem", top: "50%", transform: "translateY(-50%)", color: "var(--fg3)", pointerEvents: "none" }} />
        <input type="search" placeholder="Search customers…" value={search} onChange={(e) => setSearch(e.target.value)} className="wacu-input" style={{ paddingLeft: "2.2rem", height: "2.4rem", fontSize: "13px", maxWidth: "340px" }} />
      </div>
      <div className="card" style={{ overflowX: "auto" }}>
        <table style={{ width: "100%", borderCollapse: "collapse", minWidth: "540px" }}>
          <thead>
            <tr style={{ borderBottom: "1px solid var(--border)" }}>
              {["Customer", "Contact", "Orders", "Spent", "City", "Joined"].map((h) => (
                <th key={h} style={{ textAlign: "left", padding: "0.75rem 1rem", fontSize: "11px", fontWeight: 600, color: "var(--fg3)", textTransform: "uppercase", letterSpacing: "0.06em" }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.map((c) => (
              <tr key={c.id} style={{ borderBottom: "1px solid var(--border)" }} className="admin-row">
                <td style={{ padding: "0.75rem 1rem" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "0.6rem" }}>
                    <div style={{ width: "2rem", height: "2rem", borderRadius: "50%", background: "var(--primary-light)", display: "flex", alignItems: "center", justifyContent: "center", color: "var(--primary)", flexShrink: 0 }}>
                      <User size={13} />
                    </div>
                    <div>
                      <p style={{ fontSize: "13px", fontWeight: 600, color: "var(--fg)" }}>{c.name}</p>
                      <p style={{ fontSize: "11px", color: "var(--fg3)", fontFamily: "var(--font-mono)" }}>{c.id}</p>
                    </div>
                  </div>
                </td>
                <td style={{ padding: "0.75rem 1rem" }}>
                  <p style={{ fontSize: "12px", color: "var(--fg2)", display: "flex", alignItems: "center", gap: "0.3rem" }}><Mail size={11} />{c.email}</p>
                  <p style={{ fontSize: "12px", color: "var(--fg3)", display: "flex", alignItems: "center", gap: "0.3rem", marginTop: "0.2rem" }}><Phone size={11} />{c.phone}</p>
                </td>
                <td style={{ padding: "0.75rem 1rem" }}>
                  <span style={{ display: "flex", alignItems: "center", gap: "0.3rem", fontSize: "13px", fontWeight: 600 }}><ShoppingBag size={12} style={{ color: "var(--fg3)" }} />{c.orders}</span>
                </td>
                <td style={{ padding: "0.75rem 1rem", fontSize: "13px", fontWeight: 700, color: "var(--success)" }}>{formatMoney(c.spent)}</td>
                <td style={{ padding: "0.75rem 1rem", fontSize: "13px", color: "var(--fg3)" }}>{c.city}</td>
                <td style={{ padding: "0.75rem 1rem", fontSize: "12px", color: "var(--fg3)" }}>{c.joined}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <style>{`.admin-row:hover td{background:var(--card2)!important}`}</style>
    </div>
  );
}
