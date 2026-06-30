"use client";

import { useState, useEffect, useCallback } from "react";
import { Product } from "@/types";
import { searchProducts } from "@/lib/products";

export function useSearch() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<Product[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!query.trim()) {
      setResults([]);
      setIsOpen(false);
      return;
    }

    setLoading(true);
    const timer = setTimeout(() => {
      const found = searchProducts(query);
      setResults(found.slice(0, 6)); // max 6 suggestions
      setIsOpen(true);
      setLoading(false);
    }, 250);

    return () => clearTimeout(timer);
  }, [query]);

  const clear = useCallback(() => {
    setQuery("");
    setResults([]);
    setIsOpen(false);
  }, []);

  const close = useCallback(() => setIsOpen(false), []);

  return { query, setQuery, results, isOpen, loading, clear, close };
}
