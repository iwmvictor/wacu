"use client";
import React, { useState, useMemo, useCallback, useRef, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { SlidersHorizontal, X, ChevronDown, RotateCcw, CheckSquare, Square } from "lucide-react";
import { products } from "@/lib/products";
import { getDiscountedPrice } from "@/lib/utils";
import ProductCard from "@/components/product/ProductCard";
import ProductCardSkeleton from "@/components/product/ProductCardSkeleton";
import CategoryFilter from "@/components/product/CategoryFilter";

type Sort = "featured" | "price-asc" | "price-desc" | "name" | "newest";

const PAGE_SIZE = 12;

function ShopContent() {
  const params = useSearchParams();
  const [collection, setCollection] = useState(params.get("collection") || "");
  const [q, setQ] = useState(params.get("q") || "");
  const [sort, setSort] = useState<Sort>("featured");
  const [onlyInStock, setOnlyInStock] = useState(false);
  const [onlySale, setOnlySale] = useState(false);
  const [priceMax, setPriceMax] = useState(1000000);
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const loaderRef = useRef<HTMLDivElement>(null);

  // sync URL params
  useEffect(() => {
    setCollection(params.get("collection") || "");
    setQ(params.get("q") || "");
    setPage(1);
  }, [params]);

  const filtered = useMemo(() => {
    let list = [...products];
    if (q.trim()) {
      const s = q.toLowerCase();
      list = list.filter(p =>
        p.name.toLowerCase().includes(s) ||
        p.tags.some(t => t.toLowerCase().includes(s)) ||
        p.category.toLowerCase().includes(s) ||
        p.collection.toLowerCase().includes(s)
      );
    }
    if (collection) list = list.filter(p => p.collection.toLowerCase() === collection.toLowerCase());
    if (onlyInStock) list = list.filter(p => p.inStock > 0 || !!p.madeToOrder);
    if (onlySale) list = list.filter(p => p.discounted > 0);
    list = list.filter(p => {
      const price = p.discounted > 0 ? getDiscountedPrice(p.price, p.discounted) : p.price;
      return price <= priceMax;
    });
    switch (sort) {
      case "price-asc": list.sort((a, b) => a.price - b.price); break;
      case "price-desc": list.sort((a, b) => b.price - a.price); break;
      case "name": list.sort((a, b) => a.name.localeCompare(b.name)); break;
      case "newest": list.sort((a, b) => (b.createdAt || "").localeCompare(a.createdAt || "")); break;
      default: list.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0));
    }
    return list;
  }, [q, collection, onlyInStock, onlySale, priceMax, sort]);

  const visible = filtered.slice(0, page * PAGE_SIZE);
  const hasMore = visible.length < filtered.length;

  // Infinite scroll
  useEffect(() => {
    if (!loaderRef.current || !hasMore) return;
    const obs = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !loading) {
        setLoading(true);
        setTimeout(() => { setPage(p => p + 1); setLoading(false); }, 400);
      }
    }, { threshold: 0.1 });
    obs.observe(loaderRef.current);
    return () => obs.disconnect();
  }, [hasMore, loading]);

  const resetFilters = () => {
    setCollection(""); setQ(""); setSort("featured");
    setOnlyInStock(false); setOnlySale(false); setPriceMax(1000000); setPage(1);
  };

  const activeFilters = [collection, onlyInStock && "In Stock", onlySale && "On Sale"].filter(Boolean).length;

  return (
    <div style={{ background: "var(--bg)", minHeight: "100vh", paddingTop: "1.5rem", paddingBottom: "2rem" }}>
      <div className="container">

        {/* Header */}
        <div style={{ marginBottom: "1.25rem" }}>
          <h1 style={{ fontSize: "1.4rem", fontWeight: 700, color: "var(--fg)" }}>
            {collection ? collection.charAt(0).toUpperCase() + collection.slice(1) : q ? `"${q}"` : "All Products"}
          </h1>
          <p style={{ fontSize: "13px", color: "var(--fg3)", marginTop: "0.2rem" }}>
            {filtered.length} product{filtered.length !== 1 ? "s" : ""}
          </p>
        </div>

        {/* Category chips */}
        <div style={{ marginBottom: "1rem", overflowX: "auto", paddingBottom: "0.25rem" }}>
          <CategoryFilter active={collection} onChange={(s) => { setCollection(s); setPage(1); }} />
        </div>

        {/* Toolbar */}
        <div style={{ display: "flex", alignItems: "center", gap: "0.6rem", marginBottom: "1.5rem", flexWrap: "wrap" }}>
          {/* Filter button */}
          <button
            onClick={() => setFiltersOpen(true)}
            className="btn btn-ghost btn-sm"
            style={{ gap: "0.5rem", position: "relative" }}
          >
            <SlidersHorizontal size={14} />
            Filters
            {activeFilters > 0 && (
              <span style={{ minWidth: "1.1rem", height: "1.1rem", background: "var(--primary)", color: "#fff", borderRadius: "50%", fontSize: "9px", fontWeight: 700, display: "flex", alignItems: "center", justifyContent: "center", marginLeft: "0.1rem" }}>
                {activeFilters}
              </span>
            )}
          </button>

          {/* Quick filters */}
          <button
            onClick={() => { setOnlyInStock(!onlyInStock); setPage(1); }}
            className="btn btn-sm"
            style={{ background: onlyInStock ? "var(--primary)" : "var(--card)", color: onlyInStock ? "#fff" : "var(--fg)", border: `1px solid ${onlyInStock ? "var(--primary)" : "var(--border)"}` }}
          >
            In Stock
          </button>
          <button
            onClick={() => { setOnlySale(!onlySale); setPage(1); }}
            className="btn btn-sm"
            style={{ background: onlySale ? "var(--primary)" : "var(--card)", color: onlySale ? "#fff" : "var(--fg)", border: `1px solid ${onlySale ? "var(--primary)" : "var(--border)"}` }}
          >
            On Sale
          </button>

          {activeFilters > 0 && (
            <button onClick={resetFilters} className="btn btn-sm" style={{ color: "var(--fg3)", background: "none", gap: "0.3rem" }}>
              <RotateCcw size={12} /> Reset
            </button>
          )}

          {/* Sort */}
          <div style={{ marginLeft: "auto", position: "relative" }}>
            <select
              value={sort}
              onChange={(e) => { setSort(e.target.value as Sort); setPage(1); }}
              style={{ height: "2.25rem", padding: "0 2rem 0 0.8rem", fontSize: "13px", borderRadius: "var(--r-md)", background: "var(--card)", color: "var(--fg)", border: "1px solid var(--border)", cursor: "pointer", appearance: "none" }}
            >
              <option value="featured">Featured</option>
              <option value="newest">Newest</option>
              <option value="price-asc">Price: Low → High</option>
              <option value="price-desc">Price: High → Low</option>
              <option value="name">Name A–Z</option>
            </select>
            <ChevronDown size={12} style={{ position: "absolute", right: "0.6rem", top: "50%", transform: "translateY(-50%)", pointerEvents: "none", color: "var(--fg3)" }} />
          </div>
        </div>

        {/* Grid */}
        {visible.length === 0 ? (
          <div style={{ textAlign: "center", padding: "5rem 2rem", color: "var(--fg3)" }}>
            <p style={{ fontSize: "1rem", marginBottom: "0.5rem" }}>No products found</p>
            <button onClick={resetFilters} className="btn btn-ghost btn-sm" style={{ marginTop: "0.5rem" }}>Clear filters</button>
          </div>
        ) : (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 200px), 1fr))", gap: "1rem" }} className="stagger">
            {visible.map((p, i) => (
              <div key={p.id} className="animate-fade-up">
                <ProductCard product={p} priority={i < 4} />
              </div>
            ))}
            {loading && Array.from({ length: 4 }).map((_, i) => <ProductCardSkeleton key={`sk-${i}`} />)}
          </div>
        )}

        {/* Infinite scroll trigger */}
        {hasMore && <div ref={loaderRef} style={{ height: "2rem", marginTop: "2rem" }} />}
        {!hasMore && visible.length > 0 && (
          <p style={{ textAlign: "center", color: "var(--fg3)", fontSize: "13px", marginTop: "2rem", padding: "1rem" }}>
            ✦ You've seen all {filtered.length} products
          </p>
        )}
      </div>

      {/* ── Filters Drawer ── */}
      {filtersOpen && (
        <>
          <div className="overlay" onClick={() => setFiltersOpen(false)} />
          <div
            style={{
              position: "fixed",
              bottom: 0,
              left: 0,
              right: 0,
              maxHeight: "85vh",
              background: "var(--card)",
              borderRadius: "var(--r-xl) var(--r-xl) 0 0",
              zIndex: 1001,
              padding: "1.5rem",
              overflowY: "auto",
              animation: "slideInUp 0.35s var(--ease-spring)",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "1.5rem" }}>
              <h3 style={{ fontSize: "1rem", fontWeight: 700 }}>Filters</h3>
              <button onClick={() => setFiltersOpen(false)} className="btn-icon btn-sm"><X size={16} /></button>
            </div>

            {/* Sort by */}
            <div style={{ marginBottom: "1.5rem" }}>
              <p style={{ fontSize: "12px", fontWeight: 600, color: "var(--fg3)", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: "0.75rem" }}>Sort by</p>
              <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                {[
                  ["featured", "Best Selling"],
                  ["newest", "Newest"],
                  ["price-asc", "Price: Low – High"],
                  ["price-desc", "Price: High – Low"],
                ].map(([val, label]) => (
                  <button
                    key={val}
                    onClick={() => setSort(val as Sort)}
                    style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0.7rem 0.9rem", background: sort === val ? "var(--primary-light)" : "var(--card2)", border: `1px solid ${sort === val ? "var(--primary)" : "var(--border)"}`, borderRadius: "var(--r-md)", fontSize: "14px", color: sort === val ? "var(--primary)" : "var(--fg)", fontWeight: sort === val ? 600 : 400, cursor: "pointer", textAlign: "left" }}
                  >
                    {label}
                    <div style={{ width: "1.1rem", height: "1.1rem", borderRadius: "50%", border: `2px solid ${sort === val ? "var(--primary)" : "var(--border2)"}`, background: sort === val ? "var(--primary)" : "transparent", display: "flex", alignItems: "center", justifyContent: "center" }}>
                      {sort === val && <div style={{ width: "0.45rem", height: "0.45rem", background: "#fff", borderRadius: "50%" }} />}
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Toggles */}
            <div style={{ marginBottom: "1.5rem", display: "flex", flexDirection: "column", gap: "0.75rem" }}>
              {[
                [onlySale, setOnlySale, "On sale"],
                [onlyInStock, setOnlyInStock, "In stock only"],
              ].map(([val, setter, label]) => (
                <button
                  key={label as string}
                  onClick={() => (setter as (v: boolean) => void)(!(val as boolean))}
                  style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0.7rem 0.9rem", background: "var(--card2)", border: "1px solid var(--border)", borderRadius: "var(--r-md)", cursor: "pointer", fontSize: "14px", color: "var(--fg)" }}
                >
                  {label as string}
                  {val ? <CheckSquare size={18} style={{ color: "var(--primary)" }} /> : <Square size={18} style={{ color: "var(--fg3)" }} />}
                </button>
              ))}
            </div>

            {/* Price range */}
            <div style={{ marginBottom: "1.5rem" }}>
              <p style={{ fontSize: "12px", fontWeight: 600, color: "var(--fg3)", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: "0.75rem" }}>
                Max Price: RWF {priceMax >= 1000000 ? "1,000,000+" : priceMax.toLocaleString()}
              </p>
              <input
                type="range"
                min={0}
                max={1000000}
                step={5000}
                value={priceMax}
                onChange={(e) => setPriceMax(Number(e.target.value))}
                style={{ width: "100%", accentColor: "var(--primary)" }}
              />
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: "12px", color: "var(--fg3)", marginTop: "0.4rem" }}>
                <span>RWF 0</span>
                <span>RWF 1,000,000+</span>
              </div>
            </div>

            {/* Actions */}
            <div style={{ display: "flex", gap: "0.75rem" }}>
              <button onClick={() => { resetFilters(); setFiltersOpen(false); }} className="btn btn-ghost" style={{ flex: 1 }}>Reset</button>
              <button onClick={() => setFiltersOpen(false)} className="btn btn-primary" style={{ flex: 2 }}>
                Show {filtered.length} results
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

export default function ShopPage() {
  return (
    <Suspense fallback={
      <div style={{ padding: "2rem" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))", gap: "1rem" }}>
          {Array.from({ length: 8 }).map((_, i) => <ProductCardSkeleton key={i} />)}
        </div>
      </div>
    }>
      <ShopContent />
    </Suspense>
  );
}
