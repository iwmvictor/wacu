"use client";
import React from "react";
import Image from "next/image";
import { categoryList } from "@/lib/products";

interface Props { active: string; onChange: (slug: string) => void; }

export default function CategoryFilter({ active, onChange }: Props) {
  const items = [{ icon: "/icons/palette.png", title: "All", slug: "" }, ...categoryList];
  return (
    <div style={{ display: "flex", gap: "0.5rem", alignItems: "center", flexWrap: "nowrap" }}>
      {items.map((item) => {
        const isActive = active === item.slug;
        return (
          <button
            key={item.slug}
            onClick={() => onChange(item.slug)}
            style={{ display: "flex", alignItems: "center", gap: "0.35rem", padding: "0.35rem 0.8rem", borderRadius: "var(--r-full)", background: isActive ? "var(--primary)" : "var(--card)", border: `1px solid ${isActive ? "var(--primary)" : "var(--border)"}`, color: isActive ? "#fff" : "var(--fg2)", fontSize: "13px", fontWeight: isActive ? 600 : 400, cursor: "pointer", transition: "all var(--ease)", whiteSpace: "nowrap", flexShrink: 0 }}
          >
            {item.icon && (
              <div style={{ width: "1.1rem", height: "1.1rem", position: "relative", flexShrink: 0, opacity: isActive ? 1 : 0.6 }}>
                <Image src={item.icon} alt={item.title} fill sizes="18px" style={{ objectFit: "contain" }} />
              </div>
            )}
            {item.title}
          </button>
        );
      })}
    </div>
  );
}
