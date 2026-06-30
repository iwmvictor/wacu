"use client";
import React, { useState, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Search, ArrowRight, X, TrendingUp, Clock } from "lucide-react";
import Image from "next/image";
import { useSearch } from "@/hooks/useSearch";
import { formatMoney, getDiscountedPrice } from "@/lib/utils";

const POPULAR = ["planner", "journal", "desk", "workspace", "habit tracker"];
const RECENT_KEY = "wacu_recent_searches";

export default function HeroSearch() {
  const router = useRouter();
  const { query, setQuery, results, isOpen, clear, close } = useSearch();
  const ref = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const [focused, setFocused] = useState(false);
  const [recentSearches, setRecentSearches] = useState<string[]>([]);

  useEffect(() => {
    try {
      const s = localStorage.getItem(RECENT_KEY);
      if (s) setRecentSearches(JSON.parse(s).slice(0, 5));
    } catch {}
  }, []);

  useEffect(() => {
    function handler(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) { close(); setFocused(false); }
    }
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [close]);

  const saveSearch = (q: string) => {
    const updated = [q, ...recentSearches.filter((r) => r !== q)].slice(0, 5);
    setRecentSearches(updated);
    try { localStorage.setItem(RECENT_KEY, JSON.stringify(updated)); } catch {}
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;
    saveSearch(query.trim());
    router.push(`/shop?q=${encodeURIComponent(query.trim())}`);
    clear();
    setFocused(false);
  };

  const handleSuggestion = (term: string) => {
    saveSearch(term);
    router.push(`/shop?q=${encodeURIComponent(term)}`);
    clear();
    setFocused(false);
  };

  const showDropdown = focused && (!query || isOpen);

  return (
    <div ref={ref} style={{ width: "100%", maxWidth: "540px", position: "relative" }}>
      {/* Input box */}
      <div style={{ background: "rgba(28,28,28,0.85)", backdropFilter: "blur(20px)", borderRadius: "var(--r-lg)", padding: "0.6rem 0.6rem 0.6rem 0.9rem", border: `1px solid ${focused ? "var(--primary)" : "rgba(255,255,255,0.1)"}`, boxShadow: focused ? "0 0 0 3px var(--primary-light), var(--shadow-lg)" : "var(--shadow-md)", transition: "all var(--ease)", display: "flex", alignItems: "center", gap: "0.6rem" }}>
        <Search size={16} style={{ color: focused ? "var(--primary)" : "rgba(243,240,234,0.4)", flexShrink: 0, transition: "color var(--ease)" }} />
        <form onSubmit={handleSubmit} style={{ flex: 1 }}>
          <input
            ref={inputRef}
            type="search"
            placeholder="What are you looking for?"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onFocus={() => setFocused(true)}
            style={{ width: "100%", background: "none", color: "var(--fg)", fontSize: "14px", fontWeight: 400 }}
          />
        </form>
        {query && (
          <button onClick={() => { clear(); inputRef.current?.focus(); }} style={{ color: "rgba(243,240,234,0.4)", background: "none", padding: "0.1rem" }}>
            <X size={14} />
          </button>
        )}
        <button onClick={handleSubmit} style={{ display: "flex", alignItems: "center", justifyContent: "center", width: "2.5rem", height: "2.5rem", background: "var(--primary)", borderRadius: "var(--r-md)", color: "#fff", flexShrink: 0, transition: "background var(--ease)" }}>
          <ArrowRight size={16} />
        </button>
      </div>

      {/* Dropdown */}
      {showDropdown && (
        <div style={{ position: "absolute", top: "calc(100% + 0.5rem)", left: 0, right: 0, background: "var(--card)", border: "1px solid var(--border)", borderRadius: "var(--r-lg)", overflow: "hidden", zIndex: 200, boxShadow: "var(--shadow-xl)", animation: "fadeUp 0.2s var(--ease)" }}>
          {/* Show results if typed */}
          {query && isOpen && results.length > 0 ? (
            <>
              <div style={{ padding: "0.6rem 0.9rem 0.4rem", fontSize: "11px", color: "var(--fg3)", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.07em" }}>
                Products
              </div>
              {results.map((p) => {
                const price = p.discounted > 0 ? getDiscountedPrice(p.price, p.discounted) : p.price;
                return (
                  <button
                    key={p.id}
                    onClick={() => { saveSearch(p.name); router.push(`/shop/${p.collection}/${p.slug}`); clear(); setFocused(false); }}
                    style={{ width: "100%", display: "flex", alignItems: "center", gap: "0.75rem", padding: "0.7rem 0.9rem", textAlign: "left", background: "none", cursor: "pointer", borderBottom: "1px solid var(--border)", transition: "background var(--ease)" }}
                    className="search-item"
                  >
                    <div style={{ width: "2.4rem", height: "2.4rem", borderRadius: "var(--r-sm)", overflow: "hidden", position: "relative", background: "var(--card2)", flexShrink: 0 }}>
                      <Image src={p.images[0]} alt={p.name} fill sizes="40px" style={{ objectFit: "cover" }} />
                    </div>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <p style={{ fontSize: "13px", fontWeight: 500, color: "var(--fg)", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{p.name}</p>
                      <p style={{ fontSize: "12px", color: "var(--fg3)" }}>{formatMoney(price, p.currency)}</p>
                    </div>
                    <span style={{ fontSize: "11px", color: "var(--fg3)", textTransform: "capitalize", flexShrink: 0 }}>{p.collection}</span>
                  </button>
                );
              })}
              <button onClick={handleSubmit} style={{ width: "100%", padding: "0.7rem", fontSize: "13px", color: "var(--primary)", fontWeight: 600, background: "none", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: "0.4rem" }}>
                <Search size={13} /> See all results for "{query}"
              </button>
            </>
          ) : query && isOpen && results.length === 0 ? (
            <div style={{ padding: "1.25rem", textAlign: "center", color: "var(--fg3)", fontSize: "13px" }}>
              No results for "{query}" —{" "}
              <button onClick={() => { router.push("/shop"); clear(); setFocused(false); }} style={{ color: "var(--primary)", background: "none", fontWeight: 500, textDecoration: "underline", cursor: "pointer" }}>browse all</button>
            </div>
          ) : (
            /* Empty state: show recent + popular */
            <div>
              {recentSearches.length > 0 && (
                <div>
                  <div style={{ padding: "0.7rem 0.9rem 0.3rem", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                    <span style={{ fontSize: "11px", color: "var(--fg3)", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.07em", display: "flex", alignItems: "center", gap: "0.3rem" }}>
                      <Clock size={11} /> Recent
                    </span>
                    <button onClick={() => { setRecentSearches([]); try { localStorage.removeItem(RECENT_KEY); } catch {} }} style={{ fontSize: "11px", color: "var(--fg3)", background: "none", cursor: "pointer" }}>
                      Clear
                    </button>
                  </div>
                  {recentSearches.map((r) => (
                    <button key={r} onClick={() => { setQuery(r); handleSuggestion(r); }} style={{ width: "100%", display: "flex", alignItems: "center", gap: "0.6rem", padding: "0.55rem 0.9rem", background: "none", cursor: "pointer", fontSize: "13px", color: "var(--fg2)", textAlign: "left" }} className="search-item">
                      <Clock size={13} style={{ color: "var(--fg3)", flexShrink: 0 }} />
                      {r}
                    </button>
                  ))}
                </div>
              )}
              <div>
                <div style={{ padding: "0.7rem 0.9rem 0.3rem", fontSize: "11px", color: "var(--fg3)", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.07em", display: "flex", alignItems: "center", gap: "0.3rem" }}>
                  <TrendingUp size={11} /> Popular
                </div>
                {POPULAR.map((t) => (
                  <button key={t} onClick={() => handleSuggestion(t)} style={{ width: "100%", display: "flex", alignItems: "center", gap: "0.6rem", padding: "0.55rem 0.9rem", background: "none", cursor: "pointer", fontSize: "13px", color: "var(--fg2)", textAlign: "left" }} className="search-item">
                    <TrendingUp size={13} style={{ color: "var(--primary)", flexShrink: 0 }} />
                    {t}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      <style>{`.search-item:hover{background:var(--card2)!important}.search-item:last-child{border-bottom:none!important}`}</style>
    </div>
  );
}
