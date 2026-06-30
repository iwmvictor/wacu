"use client";
import React, { useEffect, useState } from "react";
import { X, Gift, ArrowRight, Loader2 } from "lucide-react";
import toast from "react-hot-toast";

const KEY = "wacu_welcome_shown";

export default function FirstVisitPopup() {
  const [show, setShow] = useState(false);
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (!sessionStorage.getItem(KEY)) {
        setShow(true);
        sessionStorage.setItem(KEY, "1");
      }
    }, 6000); // show after 6s on first visit
    return () => clearTimeout(timer);
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.includes("@")) return;
    setLoading(true);
    try {
      await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      setDone(true);
      toast.success("🎉 Coupon WELCOME15 sent to your email!");
      setTimeout(() => setShow(false), 3000);
    } catch {
      toast.error("Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  if (!show) return null;

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 9999,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "1rem",
        background: "rgba(0,0,0,0.7)",
        backdropFilter: "blur(8px)",
        animation: "fadeIn 0.3s ease",
      }}
      onClick={(e) => { if (e.target === e.currentTarget) setShow(false); }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: "420px",
          background: "var(--card)",
          borderRadius: "1.25rem",
          border: "1px solid var(--border)",
          overflow: "hidden",
          animation: "slideInUp 0.4s var(--ease-spring)",
          position: "relative",
        }}
      >
        {/* Close */}
        <button
          onClick={() => setShow(false)}
          style={{
            position: "absolute",
            top: "0.75rem",
            right: "0.75rem",
            width: "2rem",
            height: "2rem",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            background: "var(--card2)",
            borderRadius: "50%",
            color: "var(--fg3)",
            zIndex: 1,
          }}
        >
          <X size={14} />
        </button>

        {/* Hero */}
        <div
          style={{
            padding: "2.5rem 2rem 1.5rem",
            background: "linear-gradient(135deg, var(--primary) 0%, #1e4535 100%)",
            textAlign: "center",
          }}
        >
          <div
            style={{
              width: "3.5rem",
              height: "3.5rem",
              background: "rgba(255,255,255,0.15)",
              borderRadius: "50%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              margin: "0 auto 1rem",
            }}
          >
            <Gift size={24} color="#fff" />
          </div>
          <h2 style={{ fontSize: "1.4rem", fontWeight: 700, color: "#fff", marginBottom: "0.5rem" }}>
            Welcome to Wacu®
          </h2>
          <p style={{ fontSize: "14px", color: "rgba(255,255,255,0.8)", lineHeight: 1.6 }}>
            Join and enjoy <strong style={{ color: "#fff" }}>15% off</strong> your first order
          </p>
        </div>

        {/* Body */}
        <div style={{ padding: "1.5rem 2rem 2rem" }}>
          {done ? (
            <div style={{ textAlign: "center", padding: "1rem 0" }}>
              <p style={{ fontSize: "1rem", fontWeight: 700, color: "var(--success)", marginBottom: "0.5rem" }}>
                ✓ You're in!
              </p>
              <p style={{ fontSize: "13px", color: "var(--fg3)" }}>
                Check your email for code <strong style={{ color: "var(--fg)" }}>WELCOME15</strong>
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
              <input
                type="email"
                placeholder="your@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="wacu-input"
              />
              <button
                type="submit"
                disabled={loading}
                className="btn btn-primary"
                style={{ width: "100%" }}
              >
                {loading ? <Loader2 size={16} className="animate-spin" /> : <ArrowRight size={16} />}
                {loading ? "Sending…" : "Claim 15% Off"}
              </button>
              <button
                type="button"
                onClick={() => setShow(false)}
                style={{ fontSize: "12px", color: "var(--fg3)", background: "none", textDecoration: "underline" }}
              >
                No thanks, I'll pay full price
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
