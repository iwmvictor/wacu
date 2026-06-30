"use client";
import React, { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Camera, Save, Loader2 } from "lucide-react";
import toast from "react-hot-toast";

export default function AccountSettings() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", bio: "", city: "Kigali" });
  const [saving, setSaving] = useState(false);

  const save = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    await new Promise(r => setTimeout(r, 800));
    toast.success("Profile updated!");
    setSaving(false);
  };

  return (
    <div style={{ background: "var(--bg)", padding: "2rem 0 5rem" }}>
      <div className="container" style={{ maxWidth: "520px" }}>
        <Link href="/account" style={{ display: "flex", alignItems: "center", gap: "0.4rem", fontSize: "13px", color: "var(--fg3)", marginBottom: "1.5rem" }}>
          <ArrowLeft size={14} /> Account
        </Link>
        <h1 style={{ fontSize: "1.3rem", fontWeight: 700, marginBottom: "2rem" }}>Profile Settings</h1>

        {/* Avatar */}
        <div style={{ display: "flex", alignItems: "center", gap: "1.25rem", marginBottom: "2rem" }}>
          <div style={{ position: "relative" }}>
            <div style={{ width: "4.5rem", height: "4.5rem", borderRadius: "50%", background: "var(--primary)", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontSize: "1.5rem", fontWeight: 700 }}>A</div>
            <button style={{ position: "absolute", bottom: 0, right: 0, width: "1.5rem", height: "1.5rem", background: "var(--card)", border: "2px solid var(--bg)", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", color: "var(--fg3)", cursor: "pointer" }}>
              <Camera size={10} />
            </button>
          </div>
          <div>
            <p style={{ fontSize: "14px", fontWeight: 600 }}>Profile Photo</p>
            <p style={{ fontSize: "12px", color: "var(--fg3)" }}>JPG or PNG, max 2MB</p>
          </div>
        </div>

        <form onSubmit={save} style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
          {[
            { key: "name", label: "Full Name", type: "text", placeholder: "Jean Paul Uwimana" },
            { key: "email", label: "Email", type: "email", placeholder: "you@email.com" },
            { key: "phone", label: "Phone", type: "tel", placeholder: "+250 7xx xxx xxx" },
          ].map(({ key, label, type, placeholder }) => (
            <div key={key}>
              <label style={{ fontSize: "12px", fontWeight: 500, color: "var(--fg3)", display: "block", marginBottom: "0.4rem" }}>{label}</label>
              <input type={type} placeholder={placeholder} value={(form as any)[key]} onChange={(e) => setForm(f => ({ ...f, [key]: e.target.value }))} className="wacu-input" />
            </div>
          ))}
          <div>
            <label style={{ fontSize: "12px", fontWeight: 500, color: "var(--fg3)", display: "block", marginBottom: "0.4rem" }}>Bio (optional)</label>
            <textarea placeholder="Tell us a bit about yourself…" value={form.bio} onChange={(e) => setForm(f => ({ ...f, bio: e.target.value }))} rows={3} style={{ width: "100%", padding: "0.8rem 1rem", background: "var(--card)", color: "var(--fg)", border: "1px solid var(--border)", borderRadius: "var(--r-md)", fontSize: "14px", resize: "vertical", transition: "border-color var(--ease)" }} />
          </div>
          <button type="submit" disabled={saving} className="btn btn-primary" style={{ alignSelf: "flex-start", gap: "0.4rem" }}>
            {saving ? <Loader2 size={15} className="animate-spin" /> : <Save size={15} />}
            {saving ? "Saving…" : "Save Changes"}
          </button>
        </form>
      </div>
    </div>
  );
}
