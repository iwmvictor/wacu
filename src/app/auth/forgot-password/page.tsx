"use client";
import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Mail, Loader2, ArrowRight, ArrowLeft, CheckCircle2 } from "lucide-react";
import toast from "react-hot-toast";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.includes("@")) { toast.error("Enter a valid email"); return; }
    setLoading(true);
    await new Promise(r => setTimeout(r, 1000));
    setSent(true);
    setLoading(false);
  };

  return (
    <div style={{ minHeight: "calc(100vh - var(--header-h))", display: "flex", alignItems: "center", justifyContent: "center", padding: "2rem 1.5rem", background:"var(--bg)"  }}>
      <div style={{ width: "100%", maxWidth: "380px"}}>
        <Link href="/auth/signin" style={{ display: "inline-flex", alignItems: "center", gap: "0.4rem", fontSize: "13px", color: "var(--fg3)", marginBottom: "2rem" }}>
          <ArrowLeft size={14} /> Back to sign in
        </Link>

        {sent ? (
          <div style={{ textAlign: "center", padding: "1rem 0" }}>
            <CheckCircle2 size={48} style={{ color: "var(--success)", margin: "0 auto 1.25rem" }} />
            <h1 style={{ fontSize: "1.3rem", fontWeight: 700, marginBottom: "0.75rem" }}>Check your email</h1>
            <p style={{ fontSize: "14px", color: "var(--fg3)", lineHeight: 1.7 }}>
              We sent a reset link to <strong style={{ color: "var(--fg)" }}>{email}</strong>. Check your inbox and follow the instructions.
            </p>
            <button onClick={() => setSent(false)} style={{ marginTop: "1.5rem", fontSize: "13px", color: "var(--primary)", background: "none", textDecoration: "underline" }}>
              Resend email
            </button>
          </div>
        ) : (
          <>
            <h1 style={{ fontSize: "1.5rem", fontWeight: 700, marginBottom: "0.5rem" }}>Reset password</h1>
            <p style={{ fontSize: "14px", color: "var(--fg3)", marginBottom: "1.75rem", lineHeight: 1.6 }}>
              Enter your email and we'll send you a link to reset your password.
            </p>
            <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
              <div>
                <label style={{ fontSize: "12px", fontWeight: 500, color: "var(--fg2)", display: "block", marginBottom: "0.4rem" }}>Email</label>
                <div style={{ position: "relative" }}>
                  <Mail size={15} style={{ position: "absolute", left: "0.9rem", top: "50%", transform: "translateY(-50%)", color: "var(--fg3)", pointerEvents: "none" }} />
                  <input type="email" placeholder="you@email.com" value={email} onChange={(e) => setEmail(e.target.value)} required autoComplete="email" className="wacu-input" style={{ paddingLeft: "2.5rem" }} />
                </div>
              </div>
              <button type="submit" disabled={loading} className="btn btn-primary" style={{ width: "100%" }}>
                {loading ? <Loader2 size={16} className="animate-spin" /> : <ArrowRight size={16} />}
                {loading ? "Sending…" : "Send Reset Link"}
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
