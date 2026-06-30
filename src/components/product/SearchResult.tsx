"use client";
import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Product } from "@/types";
import { formatMoney, getDiscountedPrice } from "@/lib/utils";

interface Props { product: Product; onClose: () => void; }

export default function SearchResult({ product, onClose }: Props) {
  const price = product.discounted > 0 ? getDiscountedPrice(product.price, product.discounted) : product.price;
  return (
    <Link href={`/shop/${product.collection}/${product.slug}`} onClick={onClose} style={{ display: "flex", alignItems: "center", gap: "0.75rem", padding: "0.7rem 1rem", borderBottom: "1px solid var(--border)", transition: "background var(--ease)" }} className="sr-item">
      <div style={{ width: "2.4rem", height: "2.4rem", borderRadius: "var(--r-sm)", overflow: "hidden", position: "relative", background: "var(--card2)", flexShrink: 0 }}>
        <Image src={product.images[0]} alt={product.name} fill sizes="40px" style={{ objectFit: "cover" }} />
      </div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <p style={{ fontSize: "13px", fontWeight: 500, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", color: "var(--fg)" }}>{product.name}</p>
        <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
          <p style={{ fontSize: "12px", color: "var(--accent)", fontWeight: 600 }}>{formatMoney(price, product.currency)}</p>
          {product.discounted > 0 && <p style={{ fontSize: "11px", color: "var(--fg3)", textDecoration: "line-through" }}>{formatMoney(product.price, product.currency)}</p>}
        </div>
      </div>
      {product.discounted > 0 && <span className="badge badge-sale">-{product.discounted}%</span>}
      <style>{`.sr-item:hover{background:var(--card2)!important}.sr-item:last-child{border-bottom:none!important}`}</style>
    </Link>
  );
}
