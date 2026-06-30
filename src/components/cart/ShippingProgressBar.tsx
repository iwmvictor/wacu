"use client";
import React from "react";
import { formatMoney } from "@/lib/utils";
import { Truck, CheckCircle2 } from "lucide-react";

interface Props { current: number; target: number; }

export default function ShippingProgressBar({ current, target }: Props) {
  const pct = Math.min(100, (current / target) * 100);
  const left = target - current;
  const done = pct >= 100;

  return (
    <div style={{ padding: "0.35rem 1rem 0.45rem", background: "var(--primary-light)", borderBottom: "1px solid rgba(47,107,79,0.2)" }}>
      <div style={{ maxWidth: "var(--container-max)", margin: "0 auto", display: "flex", flexDirection: "column", gap: "0.3rem" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <p style={{ fontSize: "11px", color: done ? "var(--success)" : "var(--fg2)", display: "flex", alignItems: "center", gap: "0.3rem" }}>
            {done ? <CheckCircle2 size={12} /> : <Truck size={12} />}
            {done ? "You've unlocked free shipping! 🎉" : `Add ${formatMoney(left)} more for free shipping`}
          </p>
          <span style={{ fontSize: "11px", color: "var(--fg3)" }}>{Math.round(pct)}%</span>
        </div>
        <div className="shipping-bar-track">
          <div className="shipping-bar-fill" style={{ width: `${pct}%` }} />
        </div>
      </div>
    </div>
  );
}
