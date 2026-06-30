"use client";
import { useEffect } from "react";
import { useRecentlyViewed } from "@/hooks/useRecentlyViewed";

export default function RecentlyViewedTracker({ productId }: { productId: string }) {
  const { add } = useRecentlyViewed();
  useEffect(() => { add(productId); }, [productId]);
  return null;
}
