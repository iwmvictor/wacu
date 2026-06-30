"use client";
import React, { createContext, useContext, useCallback, useState, useEffect } from "react";

const KEY = "wacu_rv";
const MAX = 8;

interface Ctx {
  items: string[];
  add: (id: string) => void;
  clear: () => void;
}

const Ctx = createContext<Ctx>({ items: [], add: () => {}, clear: () => {} });

export function RecentlyViewedProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<string[]>([]);

  useEffect(() => {
    try { const s = localStorage.getItem(KEY); if (s) setItems(JSON.parse(s)); } catch {}
  }, []);

  const add = useCallback((id: string) => {
    setItems((prev) => {
      const next = [id, ...prev.filter((i) => i !== id)].slice(0, MAX);
      try { localStorage.setItem(KEY, JSON.stringify(next)); } catch {}
      return next;
    });
  }, []);

  const clear = useCallback(() => {
    setItems([]);
    try { localStorage.removeItem(KEY); } catch {}
  }, []);

  return <Ctx.Provider value={{ items, add, clear }}>{children}</Ctx.Provider>;
}

export function useRecentlyViewed() { return useContext(Ctx); }
