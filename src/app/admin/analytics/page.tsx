"use client";
import React from "react";
import { AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { formatMoney } from "@/lib/utils";

const monthly = [
  { month: "Jan", revenue: 240000, orders: 18 },
  { month: "Feb", revenue: 310000, orders: 24 },
  { month: "Mar", revenue: 280000, orders: 21 },
  { month: "Apr", revenue: 420000, orders: 31 },
  { month: "May", revenue: 380000, orders: 28 },
  { month: "Jun", revenue: 560000, orders: 42 },
];

const collections = [
  { name: "Productivity", value: 45 },
  { name: "Workspace", value: 32 },
  { name: "Home", value: 13 },
  { name: "Gifts", value: 10 },
];

const COLORS = ["#2f6b4f", "#c7a68a", "#60a5fa", "#e8a838"];
const TT = { contentStyle: { background: "var(--card2)", border: "1px solid var(--border)", borderRadius: "8px", color: "var(--fg)", fontSize: "12px" } };

export default function AdminAnalytics() {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
      <div>
        <h1 style={{ fontSize: "1.3rem", fontWeight: 700 }}>Analytics</h1>
        <p style={{ fontSize: "13px", color: "var(--fg3)" }}>Sales performance — 2026</p>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))", gap: "1.25rem" }}>
        {/* Revenue trend */}
        <div className="card" style={{ padding: "1.25rem", gridColumn: "span 2" }}>
          <h3 style={{ fontSize: "14px", fontWeight: 600, marginBottom: "1.25rem" }}>Monthly Revenue</h3>
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={monthly}>
              <defs>
                <linearGradient id="g" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#2f6b4f" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#2f6b4f" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
              <XAxis dataKey="month" tick={{ fill: "var(--fg3)", fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: "var(--fg3)", fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={(v) => `${(v / 1000).toFixed(0)}k`} />
              <Tooltip {...TT} formatter={(v: any) => [formatMoney(v as number), "Revenue"]} />
              <Area type="monotone" dataKey="revenue" stroke="#2f6b4f" strokeWidth={2.5} fill="url(#g)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Orders */}
        <div className="card" style={{ padding: "1.25rem" }}>
          <h3 style={{ fontSize: "14px", fontWeight: 600, marginBottom: "1.25rem" }}>Monthly Orders</h3>
          <ResponsiveContainer width="100%" height={180}>
            <BarChart data={monthly}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
              <XAxis dataKey="month" tick={{ fill: "var(--fg3)", fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: "var(--fg3)", fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip {...TT} />
              <Bar dataKey="orders" fill="var(--accent)" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Collection split */}
        <div className="card" style={{ padding: "1.25rem" }}>
          <h3 style={{ fontSize: "14px", fontWeight: 600, marginBottom: "1.25rem" }}>Revenue by Collection</h3>
          <div style={{ display: "flex", alignItems: "center", gap: "1.5rem" }}>
            <ResponsiveContainer width={140} height={140}>
              <PieChart>
                <Pie data={collections} cx="50%" cy="50%" innerRadius={40} outerRadius={65} dataKey="value" strokeWidth={0}>
                  {collections.map((_, i) => <Cell key={i} fill={COLORS[i]} />)}
                </Pie>
                <Tooltip {...TT} formatter={(v: any) => [`${v}%`, ""]} />
              </PieChart>
            </ResponsiveContainer>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
              {collections.map((c, i) => (
                <div key={c.name} style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                  <div style={{ width: "0.7rem", height: "0.7rem", borderRadius: "2px", background: COLORS[i], flexShrink: 0 }} />
                  <span style={{ fontSize: "12px", color: "var(--fg2)" }}>{c.name}</span>
                  <span style={{ fontSize: "12px", color: "var(--fg3)", marginLeft: "auto" }}>{c.value}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
