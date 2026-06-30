"use client";
import React, { useState } from "react";
import { ShoppingCart, Users, TrendingUp, Package, ArrowUp, ArrowDown, Eye, DollarSign, Clock, CheckCircle2, XCircle, Truck } from "lucide-react";
import { LineChart, Line, AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { formatMoney } from "@/lib/utils";
import Link from "next/link";

const salesData = [
  { day: "Mon", revenue: 42000, orders: 3 },
  { day: "Tue", revenue: 78000, orders: 5 },
  { day: "Wed", revenue: 55000, orders: 4 },
  { day: "Thu", revenue: 91000, orders: 7 },
  { day: "Fri", revenue: 134000, orders: 9 },
  { day: "Sat", revenue: 187000, orders: 14 },
  { day: "Sun", revenue: 96000, orders: 6 },
];

const trafficData = [
  { week: "W1", visitors: 234, conversions: 12 },
  { week: "W2", visitors: 312, conversions: 18 },
  { week: "W3", visitors: 287, conversions: 15 },
  { week: "W4", visitors: 445, conversions: 24 },
];

const topProducts = [
  { name: "Solid Black Walnut Desk", sales: 4, revenue: 3400000 },
  { name: "Ergonomic Office Chair", sales: 7, revenue: 2240000 },
  { name: "Monthly Habit Planner", sales: 23, revenue: 276000 },
  { name: "Linen Journal", sales: 18, revenue: 324000 },
  { name: "Weekly Planner", sales: 31, revenue: 248000 },
];

const recentOrders = [
  { id: "WCU-001", customer: "Alice M.", product: "Linen Journal", total: 18000, status: "delivered", date: "Today" },
  { id: "WCU-002", customer: "Bob K.", product: "Walnut Desk", total: 850000, status: "processing", date: "Today" },
  { id: "WCU-003", customer: "Carol N.", product: "LED Desk Light", total: 55000, status: "shipped", date: "Yesterday" },
  { id: "WCU-004", customer: "David R.", product: "Daily Planner", total: 5000, status: "pending", date: "Yesterday" },
  { id: "WCU-005", customer: "Emma T.", product: "Office Chair", total: 320000, status: "cancelled", date: "2 days ago" },
];

const statusConfig: Record<string, { color: string; icon: React.ReactNode }> = {
  pending:    { color: "var(--warning)",  icon: <Clock size={12} /> },
  processing: { color: "var(--accent)",   icon: <Package size={12} /> },
  shipped:    { color: "#60a5fa",         icon: <Truck size={12} /> },
  delivered:  { color: "var(--success)",  icon: <CheckCircle2 size={12} /> },
  cancelled:  { color: "var(--error)",    icon: <XCircle size={12} /> },
};

const CHART_STYLE = {
  tooltip: { contentStyle: { background: "var(--card2)", border: "1px solid var(--border)", borderRadius: "8px", color: "var(--fg)", fontSize: "12px" }, cursor: { fill: "rgba(47,107,79,0.1)" } },
};

function StatCard({ icon, label, value, change, positive }: { icon: React.ReactNode; label: string; value: string; change: string; positive?: boolean }) {
  return (
    <div className="card" style={{ padding: "1.25rem 1.4rem" }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "1rem" }}>
        <span style={{ fontSize: "12px", color: "var(--fg3)", fontWeight: 500, textTransform: "uppercase", letterSpacing: "0.06em" }}>{label}</span>
        <div style={{ width: "2rem", height: "2rem", background: "var(--primary-light)", borderRadius: "var(--r-md)", display: "flex", alignItems: "center", justifyContent: "center", color: "var(--primary)" }}>{icon}</div>
      </div>
      <div style={{ fontSize: "1.6rem", fontWeight: 800, color: "var(--fg)", marginBottom: "0.4rem", letterSpacing: "-0.02em" }}>{value}</div>
      <div style={{ display: "flex", alignItems: "center", gap: "0.3rem", fontSize: "12px", color: positive ? "var(--success)" : "var(--error)" }}>
        {positive ? <ArrowUp size={12} /> : <ArrowDown size={12} />}
        <span>{change} vs last week</span>
      </div>
    </div>
  );
}

export default function AdminDashboard() {
  const [period, setPeriod] = useState<"7d" | "30d" | "90d">("7d");
  const totalRevenue = salesData.reduce((s, d) => s + d.revenue, 0);
  const totalOrders = salesData.reduce((s, d) => s + d.orders, 0);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>

      {/* Page header */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: "1rem" }}>
        <div>
          <h1 style={{ fontSize: "1.3rem", fontWeight: 700, marginBottom: "0.2rem" }}>Dashboard</h1>
          <p style={{ fontSize: "13px", color: "var(--fg3)" }}>Welcome back — here's what's happening.</p>
        </div>
        <div style={{ display: "flex", gap: "0.4rem", background: "var(--card)", border: "1px solid var(--border)", borderRadius: "var(--r-md)", padding: "0.2rem" }}>
          {(["7d", "30d", "90d"] as const).map((p) => (
            <button key={p} onClick={() => setPeriod(p)} style={{ padding: "0.3rem 0.7rem", borderRadius: "calc(var(--r-md) - 2px)", fontSize: "12px", fontWeight: 600, background: period === p ? "var(--primary)" : "transparent", color: period === p ? "#fff" : "var(--fg3)", transition: "all var(--ease)", cursor: "pointer" }}>
              {p === "7d" ? "7 days" : p === "30d" ? "30 days" : "90 days"}
            </button>
          ))}
        </div>
      </div>

      {/* KPI Cards */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: "1rem" }}>
        <StatCard icon={<DollarSign size={15} />} label="Revenue" value={formatMoney(totalRevenue)} change="+23%" positive />
        <StatCard icon={<ShoppingCart size={15} />} label="Orders" value={totalOrders.toString()} change="+18%" positive />
        <StatCard icon={<Users size={15} />} label="Customers" value="247" change="+12%" positive />
        <StatCard icon={<Eye size={15} />} label="Visitors" value="1,278" change="-3%" />
        <StatCard icon={<TrendingUp size={15} />} label="Conversion" value="3.8%" change="+0.4%" positive />
        <StatCard icon={<Package size={15} />} label="Products" value="9" change="+2" positive />
      </div>

      {/* Charts row */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "1.25rem" }}>
        {/* Revenue chart */}
        <div className="card" style={{ padding: "1.25rem" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "1.25rem" }}>
            <h3 style={{ fontSize: "14px", fontWeight: 600 }}>Revenue</h3>
            <span style={{ fontSize: "12px", color: "var(--fg3)" }}>Last 7 days</span>
          </div>
          <ResponsiveContainer width="100%" height={180}>
            <AreaChart data={salesData}>
              <defs>
                <linearGradient id="revGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#2f6b4f" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#2f6b4f" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
              <XAxis dataKey="day" tick={{ fill: "var(--fg3)", fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: "var(--fg3)", fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={(v) => `${(v/1000).toFixed(0)}k`} />
              <Tooltip {...CHART_STYLE.tooltip} formatter={(v: any) => [formatMoney(v as number), "Revenue"]} />
              <Area type="monotone" dataKey="revenue" stroke="#2f6b4f" strokeWidth={2} fill="url(#revGrad)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Orders bar chart */}
        <div className="card" style={{ padding: "1.25rem" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "1.25rem" }}>
            <h3 style={{ fontSize: "14px", fontWeight: 600 }}>Orders</h3>
            <span style={{ fontSize: "12px", color: "var(--fg3)" }}>Last 7 days</span>
          </div>
          <ResponsiveContainer width="100%" height={180}>
            <BarChart data={salesData}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
              <XAxis dataKey="day" tick={{ fill: "var(--fg3)", fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: "var(--fg3)", fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip {...CHART_STYLE.tooltip} formatter={(v: any) => [String(v), "Orders"]} />
              <Bar dataKey="orders" fill="#2f6b4f" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Traffic */}
        <div className="card" style={{ padding: "1.25rem" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "1.25rem" }}>
            <h3 style={{ fontSize: "14px", fontWeight: 600 }}>Traffic & Conversions</h3>
          </div>
          <ResponsiveContainer width="100%" height={180}>
            <LineChart data={trafficData}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
              <XAxis dataKey="week" tick={{ fill: "var(--fg3)", fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: "var(--fg3)", fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip {...CHART_STYLE.tooltip} />
              <Line type="monotone" dataKey="visitors" stroke="var(--accent)" strokeWidth={2} dot={false} />
              <Line type="monotone" dataKey="conversions" stroke="var(--primary)" strokeWidth={2} dot={false} />
            </LineChart>
          </ResponsiveContainer>
          <div style={{ display: "flex", gap: "1rem", marginTop: "0.75rem" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "0.4rem", fontSize: "12px", color: "var(--fg3)" }}>
              <div style={{ width: "1rem", height: "2px", background: "var(--accent)", borderRadius: "1px" }} /> Visitors
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: "0.4rem", fontSize: "12px", color: "var(--fg3)" }}>
              <div style={{ width: "1rem", height: "2px", background: "var(--primary)", borderRadius: "1px" }} /> Conversions
            </div>
          </div>
        </div>

        {/* Top products */}
        <div className="card" style={{ padding: "1.25rem" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "1rem" }}>
            <h3 style={{ fontSize: "14px", fontWeight: 600 }}>Top Products</h3>
            <Link href="/admin/products" style={{ fontSize: "12px", color: "var(--primary)" }}>View all</Link>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "0.7rem" }}>
            {topProducts.map((p, i) => {
              const maxRev = topProducts[0].revenue;
              const pct = (p.revenue / maxRev) * 100;
              return (
                <div key={p.name}>
                  <div style={{ display: "flex", justifyContent: "space-between", fontSize: "13px", marginBottom: "0.3rem" }}>
                    <span style={{ color: "var(--fg)", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", maxWidth: "70%" }}>{p.name}</span>
                    <span style={{ color: "var(--fg3)", flexShrink: 0 }}>{formatMoney(p.revenue)}</span>
                  </div>
                  <div style={{ height: "4px", background: "var(--border)", borderRadius: "2px" }}>
                    <div style={{ height: "100%", width: `${pct}%`, background: i === 0 ? "var(--primary)" : "var(--accent)", borderRadius: "2px", transition: "width 1s var(--ease-spring)" }} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Recent orders */}
      <div className="card" style={{ padding: "1.25rem", overflow: "hidden" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "1rem" }}>
          <h3 style={{ fontSize: "14px", fontWeight: 600 }}>Recent Orders</h3>
          <Link href="/admin/orders" style={{ fontSize: "12px", color: "var(--primary)" }}>View all</Link>
        </div>
        <div style={{ overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", minWidth: "500px" }}>
            <thead>
              <tr>
                {["Order", "Customer", "Product", "Total", "Status", "Date"].map(h => (
                  <th key={h} style={{ textAlign: "left", padding: "0.5rem 0.75rem", fontSize: "11px", fontWeight: 600, color: "var(--fg3)", textTransform: "uppercase", letterSpacing: "0.06em", borderBottom: "1px solid var(--border)" }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {recentOrders.map((o) => {
                const s = statusConfig[o.status];
                return (
                  <tr key={o.id} style={{ borderBottom: "1px solid var(--border)" }} className="admin-row">
                    <td style={{ padding: "0.75rem", fontSize: "13px", fontWeight: 600, color: "var(--fg)" }}>{o.id}</td>
                    <td style={{ padding: "0.75rem", fontSize: "13px", color: "var(--fg2)" }}>{o.customer}</td>
                    <td style={{ padding: "0.75rem", fontSize: "13px", color: "var(--fg2)" }}>{o.product}</td>
                    <td style={{ padding: "0.75rem", fontSize: "13px", fontWeight: 600 }}>{formatMoney(o.total)}</td>
                    <td style={{ padding: "0.75rem" }}>
                      <span style={{ display: "inline-flex", alignItems: "center", gap: "0.3rem", padding: "0.2rem 0.55rem", borderRadius: "var(--r-full)", fontSize: "11px", fontWeight: 600, background: `${s.color}18`, color: s.color, border: `1px solid ${s.color}30` }}>
                        {s.icon}{o.status}
                      </span>
                    </td>
                    <td style={{ padding: "0.75rem", fontSize: "12px", color: "var(--fg3)" }}>{o.date}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      <style>{`.admin-row:hover td{background:var(--card2)!important}.admin-row:last-child{border-bottom:none!important}`}</style>
    </div>
  );
}
