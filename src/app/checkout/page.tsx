"use client";
import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, Loader2, CheckCircle2, Truck, MapPin, Phone, User, ChevronDown, Lock } from "lucide-react";
import { useCart } from "@/hooks/useCart";
import { formatMoney } from "@/lib/utils";
import { ShippingAddress } from "@/types";
import { FREE_SHIPPING } from "@/lib/constants";

type Step = "info" | "review" | "done";
const CITIES = ["Kigali", "Northern Province", "Southern Province", "Eastern Province", "Western Province"];
// Rwanda districts for address autocomplete
const DISTRICTS = ["Gasabo", "Kicukiro", "Nyarugenge", "Bugesera", "Gatsibo", "Kayonza", "Kirehe", "Ngoma", "Rwamagana", "Burera", "Gakenke", "Gicumbi", "Musanze", "Rulindo", "Gisagara", "Huye", "Kamonyi", "Muhanga", "Nyamagabe", "Nyanza", "Nyaruguru", "Ruhango", "Karongi", "Ngororero", "Nyabihu", "Nyamasheke", "Rubavu", "Rutsiro", "Rusizi"];

type Progress = { step: number; label: string };
const STEPS: Progress[] = [
  { step: 1, label: "Contact & Delivery" },
  { step: 2, label: "Review Order" },
];

export default function CheckoutPage() {
  const { cart, subtotal, discountAmount, total, clearCart } = useCart();
  const [step, setStep] = useState<Step>("info");
  const [loading, setLoading] = useState(false);
  const [orderId, setOrderId] = useState("");
  const [isGuest, setIsGuest] = useState(true);
  const [districtSuggest, setDistrictSuggest] = useState<string[]>([]);

  const [form, setForm] = useState<ShippingAddress>({
    fullName: "", address: "", city: "Kigali", country: "Rwanda", phone: "",
  });

  const up = (f: keyof ShippingAddress, v: string) => setForm((p) => ({ ...p, [f]: v }));
  const shipping = subtotal >= FREE_SHIPPING ? 0 : 3000;
  const grandTotal = total + shipping;

  const handleAddrInput = (v: string) => {
    up("address", v);
    if (v.length > 1) {
      setDistrictSuggest(DISTRICTS.filter((d) => d.toLowerCase().startsWith(v.toLowerCase())).slice(0, 5));
    } else setDistrictSuggest([]);
  };

  const handlePlaceOrder = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ items: cart.items, subtotal, discount: discountAmount, total: grandTotal, couponCode: cart.couponCode, shippingAddress: form }),
      });
      const data = await res.json();
      if (res.ok) { setOrderId(data.orderId); clearCart(); setStep("done"); }
      else alert(data.error || "Something went wrong");
    } catch { alert("Network error"); }
    finally { setLoading(false); }
  };

  if (cart.items.length === 0 && step !== "done") {
    return (
      <div style={{ minHeight: "70vh", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "1rem", padding: "2rem" }}>
        <p style={{ color: "var(--fg3)" }}>Your cart is empty</p>
        <Link href="/shop" className="btn btn-primary btn-sm">Browse products</Link>
      </div>
    );
  }

  if (step === "done") {
    return (
      <div style={{ minHeight: "70vh", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "1.5rem", padding: "3rem 1.5rem", textAlign: "center" }}>
        <div style={{ width: "5rem", height: "5rem", borderRadius: "50%", background: "var(--primary-light)", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <CheckCircle2 size={36} style={{ color: "var(--primary)" }} />
        </div>
        <div>
          <h1 style={{ fontSize: "1.4rem", fontWeight: 700, marginBottom: "0.5rem" }}>Order placed! 🎉</h1>
          <p style={{ fontSize: "13px", color: "var(--fg3)", fontFamily: "var(--font-mono)" }}>#{orderId}</p>
        </div>
        <p style={{ fontSize: "14px", color: "var(--fg3)", maxWidth: "320px", lineHeight: 1.7 }}>
          Thank you! We'll confirm your order and contact you via phone or email within 24 hours.
        </p>
        <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", justifyContent: "center" }}>
          <Link href="/account/orders" className="btn btn-primary btn-sm">Track Order</Link>
          <Link href="/shop" className="btn btn-ghost btn-sm">Continue Shopping</Link>
        </div>
      </div>
    );
  }

  return (
    <div style={{ background: "var(--bg)", padding: "1.5rem 0 5rem" }}>
      <div className="container" style={{ maxWidth: "900px" }}>

        {/* Back link */}
        <div style={{ marginBottom: "1.5rem" }}>
          {step === "review"
            ? <button onClick={() => setStep("info")} style={{ display: "flex", alignItems: "center", gap: "0.4rem", fontSize: "13px", color: "var(--fg3)", background: "none", cursor: "pointer" }}><ArrowLeft size={14} /> Edit details</button>
            : <Link href="/cart" style={{ display: "flex", alignItems: "center", gap: "0.4rem", fontSize: "13px", color: "var(--fg3)" }}><ArrowLeft size={14} /> Back to cart</Link>
          }
        </div>

        {/* Progress indicator */}
        <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "2rem" }}>
          {STEPS.map((s, i) => {
            const stepIdx = step === "info" ? 1 : 2;
            const done = stepIdx > s.step;
            const active = stepIdx === s.step;
            return (
              <React.Fragment key={s.step}>
                <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                  <div style={{ width: "1.8rem", height: "1.8rem", borderRadius: "50%", background: done ? "var(--success)" : active ? "var(--primary)" : "var(--border2)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "11px", fontWeight: 700, color: done || active ? "#fff" : "var(--fg3)", transition: "all var(--ease)" }}>
                    {done ? <CheckCircle2 size={12} /> : s.step}
                  </div>
                  <span style={{ fontSize: "13px", fontWeight: active ? 600 : 400, color: active ? "var(--fg)" : "var(--fg3)" }}>{s.label}</span>
                </div>
                {i < STEPS.length - 1 && <div style={{ flex: 1, height: "1px", background: done ? "var(--success)" : "var(--border)", maxWidth: "4rem", transition: "background var(--ease)" }} />}
              </React.Fragment>
            );
          })}
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "2rem", alignItems: "start" }}>
          {/* LEFT */}
          <div>
            {step === "info" && (
              <form onSubmit={(e) => { e.preventDefault(); setStep("review"); }} style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                <h2 style={{ fontSize: "1rem", fontWeight: 700, display: "flex", alignItems: "center", gap: "0.5rem" }}>
                  <MapPin size={16} style={{ color: "var(--primary)" }} /> Delivery Information
                </h2>

                {/* Guest / account toggle */}
                <div style={{ display: "flex", background: "var(--card)", border: "1px solid var(--border)", borderRadius: "var(--r-md)", padding: "0.25rem", gap: "0.25rem" }}>
                  {["Guest Checkout", "Sign In"].map((opt) => (
                    <button key={opt} type="button" onClick={() => setIsGuest(opt === "Guest Checkout")} style={{ flex: 1, padding: "0.4rem", fontSize: "13px", borderRadius: "calc(var(--r-md) - 2px)", background: (isGuest ? "Guest Checkout" : "Sign In") === opt ? "var(--primary)" : "transparent", color: (isGuest ? "Guest Checkout" : "Sign In") === opt ? "#fff" : "var(--fg3)", fontWeight: (isGuest ? "Guest Checkout" : "Sign In") === opt ? 600 : 400, cursor: "pointer", transition: "all var(--ease)" }}>
                      {opt}
                    </button>
                  ))}
                </div>

                {[
                  { label: "Full Name", key: "fullName", type: "text", placeholder: "Jean Paul Uwimana", icon: <User size={14} />, auto: "name", required: true },
                  { label: "Phone Number", key: "phone", type: "tel", placeholder: "+250 7xx xxx xxx", icon: <Phone size={14} />, auto: "tel", required: true },
                ].map(({ label, key, type, placeholder, icon, auto, required }) => (
                  <div key={key}>
                    <label style={{ fontSize: "12px", fontWeight: 500, color: "var(--fg3)", display: "block", marginBottom: "0.4rem" }}>{label}</label>
                    <div style={{ position: "relative" }}>
                      <span style={{ position: "absolute", left: "0.9rem", top: "50%", transform: "translateY(-50%)", color: "var(--fg3)", pointerEvents: "none" }}>{icon}</span>
                      <input type={type} placeholder={placeholder} value={(form as any)[key]} onChange={(e) => up(key as any, e.target.value)} required={required} autoComplete={auto} className="wacu-input" style={{ paddingLeft: "2.5rem" }} />
                    </div>
                  </div>
                ))}

                {/* Address with autocomplete */}
                <div style={{ position: "relative" }}>
                  <label style={{ fontSize: "12px", fontWeight: 500, color: "var(--fg3)", display: "block", marginBottom: "0.4rem" }}>Street Address / District</label>
                  <input type="text" placeholder="e.g. Gasabo, KG 123 St" value={form.address} onChange={(e) => handleAddrInput(e.target.value)} required autoComplete="street-address" className="wacu-input" />
                  {districtSuggest.length > 0 && (
                    <div style={{ position: "absolute", top: "100%", left: 0, right: 0, background: "var(--card)", border: "1px solid var(--border)", borderRadius: "var(--r-md)", zIndex: 50, overflow: "hidden", boxShadow: "var(--shadow-md)", marginTop: "0.25rem" }}>
                      {districtSuggest.map((d) => (
                        <button key={d} type="button" onClick={() => { up("address", d); setDistrictSuggest([]); }} style={{ width: "100%", padding: "0.6rem 0.9rem", textAlign: "left", background: "none", cursor: "pointer", fontSize: "13px", color: "var(--fg)", borderBottom: "1px solid var(--border)" }} className="addr-suggest">
                          {d}
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                <div>
                  <label style={{ fontSize: "12px", fontWeight: 500, color: "var(--fg3)", display: "block", marginBottom: "0.4rem" }}>Province / City</label>
                  <div style={{ position: "relative" }}>
                    <select value={form.city} onChange={(e) => up("city", e.target.value)} required className="wacu-input" style={{ paddingRight: "2.5rem", appearance: "none", cursor: "pointer" }}>
                      {CITIES.map((c) => <option key={c} value={c}>{c}</option>)}
                    </select>
                    <ChevronDown size={14} style={{ position: "absolute", right: "0.9rem", top: "50%", transform: "translateY(-50%)", pointerEvents: "none", color: "var(--fg3)" }} />
                  </div>
                </div>

                <div style={{ paddingTop: "0.25rem", display: "flex", alignItems: "center", gap: "0.4rem", fontSize: "12px", color: "var(--fg3)" }}>
                  <Lock size={12} style={{ color: "var(--primary)" }} /> Your info is encrypted and never shared
                </div>

                <button type="submit" className="btn btn-primary" style={{ width: "100%", marginTop: "0.25rem" }}>
                  Continue to Review →
                </button>
              </form>
            )}

            {step === "review" && (
              <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
                <h2 style={{ fontSize: "1rem", fontWeight: 700 }}>Review Your Order</h2>

                {/* Shipping summary */}
                <div className="card" style={{ padding: "1rem 1.1rem" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "0.6rem", color: "var(--primary)" }}>
                    <Truck size={14} /><span style={{ fontSize: "13px", fontWeight: 600 }}>Delivering to</span>
                  </div>
                  <p style={{ fontSize: "14px", fontWeight: 600 }}>{form.fullName}</p>
                  <p style={{ fontSize: "13px", color: "var(--fg3)" }}>{form.address}, {form.city}, {form.country}</p>
                  <p style={{ fontSize: "13px", color: "var(--fg3)" }}>{form.phone}</p>
                </div>

                {/* Items */}
                <div className="card" style={{ padding: "1rem 1.1rem" }}>
                  <p style={{ fontSize: "12px", fontWeight: 600, color: "var(--fg3)", textTransform: "uppercase", letterSpacing: "0.07em", marginBottom: "0.75rem" }}>Order Items</p>
                  <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
                    {cart.items.map((item) => (
                      <div key={item.id} style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
                        <div style={{ width: "3rem", height: "3rem", borderRadius: "var(--r-sm)", overflow: "hidden", position: "relative", background: "var(--card2)", flexShrink: 0 }}>
                          <Image src={item.image} alt={item.name} fill sizes="48px" style={{ objectFit: "cover" }} />
                        </div>
                        <div style={{ flex: 1 }}>
                          <p style={{ fontSize: "13px", fontWeight: 500 }}>{item.name}</p>
                          <p style={{ fontSize: "12px", color: "var(--fg3)" }}>Qty: {item.quantity}</p>
                        </div>
                        <p style={{ fontSize: "13px", fontWeight: 600 }}>{formatMoney(item.total)}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <button onClick={handlePlaceOrder} disabled={loading} className="btn btn-primary" style={{ width: "100%", gap: "0.5rem" }}>
                  {loading && <Loader2 size={16} className="animate-spin" />}
                  {loading ? "Placing order…" : "Confirm & Place Order"}
                </button>
                <p style={{ textAlign: "center", fontSize: "11px", color: "var(--fg3)", display: "flex", alignItems: "center", justifyContent: "center", gap: "0.3rem" }}>
                  <Lock size={11} style={{ color: "var(--primary)" }} /> Secure checkout · No card stored
                </p>
              </div>
            )}
          </div>

          {/* RIGHT — Order summary */}
          <div className="card" style={{ padding: "1.25rem", position: "sticky", top: "calc(var(--header-h) + 1rem)" }}>
            <h3 style={{ fontSize: "14px", fontWeight: 600, marginBottom: "1rem" }}>Order Summary</h3>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem", marginBottom: "1rem" }}>
              {cart.items.map((item) => (
                <div key={item.id} style={{ display: "flex", justifyContent: "space-between", fontSize: "13px" }}>
                  <span style={{ color: "var(--fg2)", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", maxWidth: "70%" }}>{item.name} ×{item.quantity}</span>
                  <span style={{ color: "var(--fg)", fontWeight: 500, flexShrink: 0 }}>{formatMoney(item.total)}</span>
                </div>
              ))}
            </div>
            <div style={{ borderTop: "1px solid var(--border)", paddingTop: "0.85rem", display: "flex", flexDirection: "column", gap: "0.5rem" }}>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: "13px", color: "var(--fg3)" }}>
                <span>Subtotal</span><span>{formatMoney(subtotal)}</span>
              </div>
              {discountAmount > 0 && (
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: "13px", color: "var(--success)" }}>
                  <span>Coupon</span><span>-{formatMoney(discountAmount)}</span>
                </div>
              )}
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: "13px", color: shipping === 0 ? "var(--success)" : "var(--fg3)" }}>
                <span>Shipping</span><span>{shipping === 0 ? "Free 🎉" : formatMoney(shipping)}</span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: "16px", fontWeight: 800, paddingTop: "0.6rem", borderTop: "1px solid var(--border)" }}>
                <span>Total</span><span>{formatMoney(grandTotal)}</span>
              </div>
            </div>
            {subtotal < FREE_SHIPPING && (
              <p style={{ fontSize: "11px", color: "var(--fg3)", marginTop: "0.75rem", textAlign: "center" }}>
                Add {formatMoney(FREE_SHIPPING - subtotal)} more for free shipping
              </p>
            )}
          </div>
        </div>
      </div>
      <style>{`.addr-suggest:hover{background:var(--card2)!important}.addr-suggest:last-child{border-bottom:none!important}`}</style>
    </div>
  );
}
