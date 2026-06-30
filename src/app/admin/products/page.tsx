"use client";
import React, { useState } from "react";
import Image from "next/image";
import { Plus, Search, Edit, Trash2, Eye, AlertTriangle } from "lucide-react";
import { products } from "@/lib/products";
import { formatMoney, getDiscountedPrice } from "@/lib/utils";
import toast from "react-hot-toast";
import Link from "next/link";

export default function AdminProducts() {
  const [search, setSearch] = useState("");
  const [collection, setCollection] = useState("");
  const cols = Array.from(new Set(products.map((p) => p.collection)));
  const filtered = products.filter((p) => {
    const q = search.toLowerCase();
    return (
      (!q || p.name.toLowerCase().includes(q) || p.category.toLowerCase().includes(q)) &&
      (!collection || p.collection === collection)
    );
  });

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: "1rem" }}>
        <div>
          <h1 style={{ fontSize: "1.3rem", fontWeight: 700 }}>Products</h1>
          <p style={{ fontSize: "13px", color: "var(--fg3)" }}>{products.length} products</p>
        </div>
        <button className="btn btn-primary" onClick={() => toast.success("Add product modal — connect Supabase to enable")} style={{ gap: "0.4rem" }}>
          <Plus size={16} /> Add Product
        </button>
      </div>

      {products.some((p) => p.inStock === 0 && !p.madeToOrder) && (
        <div style={{ display: "flex", alignItems: "center", gap: "0.6rem", padding: "0.75rem 1rem", background: "rgba(232,168,56,0.1)", border: "1px solid rgba(232,168,56,0.3)", borderRadius: "var(--r-md)" }}>
          <AlertTriangle size={15} style={{ color: "var(--warning)" }} />
          <p style={{ fontSize: "13px", color: "var(--warning)" }}>{products.filter((p) => p.inStock === 0 && !p.madeToOrder).length} product(s) are out of stock</p>
        </div>
      )}

      <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap" }}>
        <div style={{ position: "relative", flex: 1, minWidth: "200px" }}>
          <Search size={14} style={{ position: "absolute", left: "0.8rem", top: "50%", transform: "translateY(-50%)", color: "var(--fg3)", pointerEvents: "none" }} />
          <input type="search" placeholder="Search…" value={search} onChange={(e) => setSearch(e.target.value)} className="wacu-input" style={{ paddingLeft: "2.2rem", height: "2.4rem", fontSize: "13px" }} />
        </div>
        <select value={collection} onChange={(e) => setCollection(e.target.value)} style={{ height: "2.4rem", padding: "0 0.8rem", fontSize: "13px", borderRadius: "var(--r-md)", background: "var(--card)", color: "var(--fg)", border: "1px solid var(--border)", cursor: "pointer" }}>
          <option value="">All Collections</option>
          {cols.map((c) => <option key={c} value={c}>{c}</option>)}
        </select>
      </div>

      <div className="card" style={{ overflowX: "auto" }}>
        <table style={{ width: "100%", borderCollapse: "collapse", minWidth: "580px" }}>
          <thead>
            <tr style={{ borderBottom: "1px solid var(--border)" }}>
              {["Product", "Collection", "Price", "Stock", "Type", "Actions"].map((h) => (
                <th key={h} style={{ textAlign: "left", padding: "0.75rem 1rem", fontSize: "11px", fontWeight: 600, color: "var(--fg3)", textTransform: "uppercase", letterSpacing: "0.06em" }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.map((p) => {
              const price = p.discounted > 0 ? getDiscountedPrice(p.price, p.discounted) : p.price;
              const stockColor = p.inStock === 0 && !p.madeToOrder ? "var(--error)" : p.inStock <= 3 && !p.madeToOrder ? "var(--warning)" : "var(--success)";
              return (
                <tr key={p.id} style={{ borderBottom: "1px solid var(--border)" }} className="admin-row">
                  <td style={{ padding: "0.75rem 1rem" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: "0.7rem" }}>
                      <div style={{ width: "2.8rem", height: "2.4rem", borderRadius: "var(--r-sm)", overflow: "hidden", position: "relative", background: "var(--card2)", flexShrink: 0 }}>
                        <Image src={p.images[0]} alt={p.name} fill sizes="44px" style={{ objectFit: "cover" }} />
                      </div>
                      <div>
                        <p style={{ fontSize: "13px", fontWeight: 600, color: "var(--fg)" }}>{p.name}</p>
                        <p style={{ fontSize: "11px", color: "var(--fg3)" }}>{p.creator}</p>
                      </div>
                    </div>
                  </td>
                  <td style={{ padding: "0.75rem 1rem" }}>
                    <span style={{ fontSize: "12px", padding: "0.2rem 0.5rem", background: "var(--card2)", borderRadius: "var(--r-sm)", color: "var(--fg2)", textTransform: "capitalize" }}>{p.collection}</span>
                  </td>
                  <td style={{ padding: "0.75rem 1rem" }}>
                    <p style={{ fontSize: "13px", fontWeight: 600 }}>{formatMoney(price, p.currency)}</p>
                    {p.discounted > 0 && <p style={{ fontSize: "11px", color: "var(--fg3)", textDecoration: "line-through" }}>{formatMoney(p.price, p.currency)}</p>}
                  </td>
                  <td style={{ padding: "0.75rem 1rem" }}>
                    <span style={{ fontSize: "12px", fontWeight: 600, color: stockColor }}>
                      {p.madeToOrder ? "MTO" : p.inStock === 0 ? "Out of stock" : `${p.inStock}`}
                    </span>
                  </td>
                  <td style={{ padding: "0.75rem 1rem" }}>
                    <span style={{ fontSize: "11px", padding: "0.2rem 0.5rem", background: p.productType === "digital" ? "var(--primary-light)" : "var(--card2)", color: p.productType === "digital" ? "var(--primary)" : "var(--fg3)", borderRadius: "var(--r-sm)", fontWeight: 600 }}>
                      {p.productType}
                    </span>
                  </td>
                  <td style={{ padding: "0.75rem 1rem" }}>
                    <div style={{ display: "flex", gap: "0.4rem" }}>
                      <Link href={`/shop/${p.collection}/${p.slug}`} target="_blank" className="btn-icon btn-sm" title="View"><Eye size={13} /></Link>
                      <button className="btn-icon btn-sm" title="Edit" onClick={() => toast.success("Edit coming soon")}><Edit size={13} /></button>
                      <button className="btn-icon btn-sm" title="Delete" onClick={() => toast.error("Delete coming soon")} style={{ color: "var(--error)" }}><Trash2 size={13} /></button>
                    </div>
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
