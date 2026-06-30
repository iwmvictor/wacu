"use client";
import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Mail, Lock, Eye, EyeOff, User, Phone, Loader2, ArrowRight, Check } from "lucide-react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";

export default function SignUpPage() {
  const router = useRouter();
  const [form, setForm] = useState({ name: "", email: "", phone: "", password: "" });
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);
  const [agreed, setAgreed] = useState(false);

  const pwStrength = (() => {
    const p = form.password;
    if (p.length === 0) return 0;
    let s = 0;
    if (p.length >= 8) s++;
    if (/[A-Z]/.test(p)) s++;
    if (/[0-9]/.test(p)) s++;
    if (/[^A-Za-z0-9]/.test(p)) s++;
    return s;
  })();

  const strengthColor = ["var(--border)", "var(--error)", "var(--warning)", "var(--accent)", "var(--success)"][pwStrength];
  const strengthLabel = ["", "Weak", "Fair", "Good", "Strong"][pwStrength];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!agreed) { toast.error("Please agree to the terms"); return; }
    if (form.password.length < 8) { toast.error("Password must be at least 8 characters"); return; }
    setLoading(true);
    try {
      await new Promise(r => setTimeout(r, 1200));
      toast.success("Account created! Welcome to Wacu 🎉");
      router.push("/account");
    } catch { toast.error("Failed to create account"); }
    finally { setLoading(false); }
  };

  const handleGoogle = async () => {
    toast.success("Google signup coming soon!");
  };

  return (
    <div style={{ minHeight: "calc(100vh - var(--header-h))", display: "flex", background:"var(--bg)" }}>
      <div style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "2rem 1.5rem", width: "100%" }}>
        <div style={{ width: "100%", maxWidth: "380px", padding:"2rem 0" }}>
          <Link href="/" style={{ display: "inline-flex", marginBottom: "2rem" }}>
            <Image src="/images/brand/logo.svg" alt="Wacu" width={72} height={28} style={{ height: "1.75rem", width: "auto" }} />
          </Link>
          <h1 style={{ fontSize: "1.5rem", fontWeight: 700, marginBottom: "0.4rem" }}>Create account</h1>
          <p style={{ fontSize: "14px", color: "var(--fg3)", marginBottom: "1.75rem" }}>
            Already have one? <Link href="/auth/signin" style={{ color: "var(--primary)", fontWeight: 500 }}>Sign in</Link>
          </p>

          <button onClick={handleGoogle} className="btn btn-ghost" style={{ width: "100%", marginBottom: "1rem", gap: "0.6rem" }}>
            <svg width="17" height="17" viewBox="0 0 24 24"><path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/><path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/><path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/><path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/></svg>
            Sign up with Google
          </button>

          <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginBottom: "1rem" }}>
            <div style={{ flex: 1, height: "1px", background: "var(--border)" }} />
            <span style={{ fontSize: "12px", color: "var(--fg3)" }}>or</span>
            <div style={{ flex: 1, height: "1px", background: "var(--border)" }} />
          </div>

          <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
            {[
              { field: "name", label: "Full Name", type: "text", placeholder: "Jean Paul Uwimana", icon: <User size={15} />, auto: "name" },
              { field: "email", label: "Email", type: "email", placeholder: "you@email.com", icon: <Mail size={15} />, auto: "email" },
              { field: "phone", label: "Phone (optional)", type: "tel", placeholder: "+250 7xx xxx xxx", icon: <Phone size={15} />, auto: "tel" },
            ].map(({ field, label, type, placeholder, icon, auto }) => (
              <div key={field}>
                <label style={{ fontSize: "12px", fontWeight: 500, color: "var(--fg2)", display: "block", marginBottom: "0.4rem" }}>{label}</label>
                <div style={{ position: "relative" }}>
                  <span style={{ position: "absolute", left: "0.9rem", top: "50%", transform: "translateY(-50%)", color: "var(--fg3)", pointerEvents: "none" }}>{icon}</span>
                  <input type={type} placeholder={placeholder} value={form[field as keyof typeof form]} onChange={(e) => setForm(f => ({ ...f, [field]: e.target.value }))} required={field !== "phone"} autoComplete={auto} className="wacu-input" style={{ paddingLeft: "2.5rem" }} />
                </div>
              </div>
            ))}

            {/* Password with strength */}
            <div>
              <label style={{ fontSize: "12px", fontWeight: 500, color: "var(--fg2)", display: "block", marginBottom: "0.4rem" }}>Password</label>
              <div style={{ position: "relative" }}>
                <Lock size={15} style={{ position: "absolute", left: "0.9rem", top: "50%", transform: "translateY(-50%)", color: "var(--fg3)", pointerEvents: "none" }} />
                <input type={showPw ? "text" : "password"} placeholder="Min. 8 characters" value={form.password} onChange={(e) => setForm(f => ({ ...f, password: e.target.value }))} required autoComplete="new-password" className="wacu-input" style={{ paddingLeft: "2.5rem", paddingRight: "2.8rem" }} />
                <button type="button" onClick={() => setShowPw(!showPw)} style={{ position: "absolute", right: "0.9rem", top: "50%", transform: "translateY(-50%)", color: "var(--fg3)", background: "none" }}>
                  {showPw ? <EyeOff size={15} /> : <Eye size={15} />}
                </button>
              </div>
              {form.password.length > 0 && (
                <div style={{ marginTop: "0.5rem", display: "flex", gap: "0.25rem", alignItems: "center" }}>
                  {[1,2,3,4].map(i => (
                    <div key={i} style={{ flex: 1, height: "3px", borderRadius: "2px", background: i <= pwStrength ? strengthColor : "var(--border)", transition: "background var(--ease)" }} />
                  ))}
                  <span style={{ fontSize: "11px", color: strengthColor, marginLeft: "0.4rem", minWidth: "2.5rem" }}>{strengthLabel}</span>
                </div>
              )}
            </div>

            {/* Terms */}
            <label style={{ display: "flex", alignItems: "flex-start", gap: "0.6rem", cursor: "pointer" }}>
              <button
                type="button"
                onClick={() => setAgreed(!agreed)}
                style={{ width: "1.2rem", height: "1.2rem", borderRadius: "0.3rem", border: `2px solid ${agreed ? "var(--primary)" : "var(--border)"}`, background: agreed ? "var(--primary)" : "transparent", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, marginTop: "1px", transition: "all var(--ease)" }}
              >
                {agreed && <Check size={10} color="#fff" />}
              </button>
              <span style={{ fontSize: "12px", color: "var(--fg3)", lineHeight: 1.5 }}>
                I agree to Wacu's{" "}
                <Link href="/terms" style={{ color: "var(--primary)" }}>Terms</Link> and{" "}
                <Link href="/privacy" style={{ color: "var(--primary)" }}>Privacy Policy</Link>
              </span>
            </label>

            <button type="submit" disabled={loading} className="btn btn-primary" style={{ width: "100%", marginTop: "0.25rem" }}>
              {loading ? <Loader2 size={16} className="animate-spin" /> : <ArrowRight size={16} />}
              {loading ? "Creating account…" : "Create Account"}
            </button>
          </form>
        </div>
      </div>

      <div className="auth-vis" style={{ flex: 1, background: "linear-gradient(135deg, #1a3d2b 0%, #0d2218 100%)", display: "none", alignItems: "center", justifyContent: "center", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", inset: 0, backgroundImage: "url(/images/banner/cta1.avif)", backgroundSize: "cover", backgroundPosition: "center", opacity: 0.12 }} />
        <div style={{ position: "relative", textAlign: "center", padding: "2rem" }}>
          <h2 style={{ fontSize: "1.4rem", fontWeight: 700, color: "#fff", marginBottom: "1rem" }}>Join the Wacu community</h2>
          {["Access exclusive deals", "Track your orders", "Save your favourites", "Get early access to new drops"].map(b => (
            <div key={b} style={{ display: "flex", alignItems: "center", gap: "0.6rem", marginBottom: "0.6rem", justifyContent: "center" }}>
              <Check size={14} style={{ color: "var(--success)" }} />
              <span style={{ fontSize: "13px", color: "rgba(255,255,255,0.8)" }}>{b}</span>
            </div>
          ))}
        </div>
      </div>
      <style>{`@media(min-width:768px){.auth-vis{display:flex!important}}`}</style>
    </div>
  );
}
