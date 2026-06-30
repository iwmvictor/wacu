"use client";

import { useState, useEffect, useCallback } from "react";
import toast from "react-hot-toast";

const KEY = "wacu_wishlist";

export function useWishlist() {
  const [wishlist, setWishlist] = useState<string[]>([]);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(KEY);
      if (stored) setWishlist(JSON.parse(stored));
    } catch {}
  }, []);

  const save = (list: string[]) => {
    setWishlist(list);
    try { localStorage.setItem(KEY, JSON.stringify(list)); } catch {}
  };

  const toggle = useCallback(
    (productId: string) => {
      const isSaved = wishlist.includes(productId);
      if (isSaved) {
        save(wishlist.filter((id) => id !== productId));
        toast.success("Removed from wishlist");
      } else {
        save([...wishlist, productId]);
        toast.success("Saved to wishlist");
      }
      return !isSaved;
    },
    [wishlist]
  );

  const isSaved = useCallback(
    (productId: string) => wishlist.includes(productId),
    [wishlist]
  );

  return { wishlist, toggle, isSaved };
}
