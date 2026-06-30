import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatMoney(amount: number, currency = "RWF"): string {
  if (amount < 100_000) {
    return `${currency} ${amount.toLocaleString("en-US")}`;
  }
  if (amount < 1_000_000) {
    const value = amount / 1_000;
    return `${currency} ${Number(value.toFixed(value % 1 === 0 ? 0 : 1))}k`;
  }
  const value = amount / 1_000_000;
  return `${currency} ${Number(value.toFixed(2))}m`;
}

export function slugify(str: string): string {
  return str
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export function getDiscountedPrice(price: number, discountPercent: number): number {
  return price - (price * discountPercent) / 100;
}

export function truncate(str: string, length: number): string {
  if (str.length <= length) return str;
  return str.slice(0, length) + "…";
}
