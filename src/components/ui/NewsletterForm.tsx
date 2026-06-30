"use client";

import React, { useState } from "react";
import { ArrowRight, Loader2 } from "lucide-react";
import toast from "react-hot-toast";

interface Props {
  compact?: boolean;
}

export default function NewsletterForm({ compact = false }: Props) {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !email.includes("@")) {
      toast.error("Please enter a valid email");
      return;
    }
    setLoading(true);
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      if (res.ok) {
        setDone(true);
        toast.success("Subscribed! Check your inbox.");
        setEmail("");
      } else {
        const { error } = await res.json();
        toast.error(error || "Something went wrong");
      }
    } catch {
      toast.error("Network error, please try again");
    } finally {
      setLoading(false);
    }
  };

  if (done) {
    return (
      <p style={{ fontSize: "13px", color: "var(--primary)" }}>
        ✓ You're on the list! Expect good things.
      </p>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      style={{ display: "flex", gap: compact ? "0.5rem" : "0.8rem", flexDirection: compact ? "row" : "column" }}
    >
      <input
        type="email"
        placeholder={compact ? "Your email" : "your@email.com"}
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
        style={{
          flex: 1,
          height: compact ? "2.6rem" : "3rem",
          minHeight:"3rem",
          padding: "0 1rem",
          fontSize: "14px",
          borderRadius: "0.8rem",
        }}
      />
      <button
        type="submit"
        disabled={loading}
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: "0.4rem",
          padding: compact ? "0 1rem" : "0 1.4rem",
          height: compact ? "2.6rem" : "3rem",
          background: "var(--primary)",
          color: "#fff",
          borderRadius: "0.8rem",
          fontSize: "14px",
          fontWeight: 500,
          cursor: loading ? "wait" : "pointer",
          whiteSpace: "nowrap",
          flexShrink: 0,
        }}
      >
        {loading ? <Loader2 size={14} className="animate-spin" /> : <ArrowRight size={14} />}
        {!compact && <span>Subscribe</span>}
      </button>
    </form>
  );
}
