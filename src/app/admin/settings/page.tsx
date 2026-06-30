"use client";
import React, { useState } from "react";
import { Save, Store, Mail, Truck, Shield } from "lucide-react";
import toast from "react-hot-toast";

export default function AdminSettings() {
  const [store, setStore] = useState({ name: "Wacu Shop", email: "hello@wacu.rw", phone: "+250 788 000 000", address: "Kigali, Rwanda", currency: "RWF", freeShipping: 50000 });
  const save = () => toast.success("Settings saved (connect Supabase to persist)");

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem", maxWidth: "640px" }}>
      <h1 style={{ fontSize: "1.3rem", fontWeight: 700 }}>Settings</h1>

      {[
        { icon: <Store size={16} />, title: "Store Info", fields: [
          { label: "Store Name", key: "name", type: "text" },
          { label: "Email", key: "email", type: "email" },
          { label: "Phone", key: "phone", type: "tel" },
          { label: "Address", key: "address", type: "text" },
        ]},
        { icon: <Truck size={16} />, title: "Shipping", fields: [
          { label: "Free Shipping Threshold (RWF)", key: "freeShipping", type: "number" },
        ]},
        { icon: <Mail size={16} />, title: "Currency", fields: [
          { label: "Currency Code", key: "currency", type: "text" },
        ]},
      ].map((section) => (
        <div key={section.title} className="card" style={{ padding: "1.25rem" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "1rem", color: "var(--primary)" }}>
            {section.icon}
            <h3 style={{ fontSize: "14px", fontWeight: 600, color: "var(--fg)" }}>{section.title}</h3>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "0.85rem" }}>
            {section.fields.map((f) => (
              <div key={f.key}>
                <label style={{ fontSize: "12px", fontWeight: 500, color: "var(--fg3)", display: "block", marginBottom: "0.35rem" }}>{f.label}</label>
                <input
                  type={f.type}
                  value={(store as any)[f.key]}
                  onChange={(e) => setStore((s) => ({ ...s, [f.key]: f.type === "number" ? Number(e.target.value) : e.target.value }))}
                  className="wacu-input"
                  style={{ fontSize: "14px" }}
                />
              </div>
            ))}
          </div>
        </div>
      ))}

      <button className="btn btn-primary" onClick={save} style={{ alignSelf: "flex-start", gap: "0.4rem" }}>
        <Save size={15} /> Save Settings
      </button>
    </div>
  );
}
