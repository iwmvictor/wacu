"use client";

import React, { createContext, useContext, useEffect, useReducer, useCallback } from "react";
import { Cart, CartItem, Product } from "@/types";
import { getDiscountedPrice } from "@/lib/utils";
import { COUPONS } from "@/lib/products";
import toast from "react-hot-toast";

// ── Actions ──────────────────────────────────────────────────────────
type CartAction =
  | { type: "ADD_ITEM"; payload: { product: Product; quantity: number; couponDiscount?: number } }
  | { type: "REMOVE_ITEM"; payload: { id: string } }
  | { type: "UPDATE_QTY"; payload: { id: string; quantity: number } }
  | { type: "APPLY_COUPON"; payload: { code: string; discount: number } }
  | { type: "REMOVE_COUPON" }
  | { type: "CLEAR_CART" }
  | { type: "HYDRATE"; payload: Cart };

const initialCart: Cart = { items: [] };

function cartReducer(state: Cart, action: CartAction): Cart {
  switch (action.type) {
    case "ADD_ITEM": {
      const { product, quantity, couponDiscount = 0 } = action.payload;
      const basePrice = getDiscountedPrice(product.price, product.discounted || 0);
      const finalPrice = getDiscountedPrice(basePrice, couponDiscount);
      const existing = state.items.find((i) => i.id === product.id);

      if (existing) {
        return {
          ...state,
          items: state.items.map((i) =>
            i.id === product.id
              ? { ...i, quantity: i.quantity + quantity, total: (i.quantity + quantity) * finalPrice }
              : i
          ),
        };
      }

      const newItem: CartItem = {
        id: product.id,
        name: product.name,
        image: product.images[0],
        price: finalPrice,
        quantity,
        total: finalPrice * quantity,
        slug: product.slug,
        collection: product.collection,
      };

      return { ...state, items: [...state.items, newItem] };
    }

    case "REMOVE_ITEM":
      return { ...state, items: state.items.filter((i) => i.id !== action.payload.id) };

    case "UPDATE_QTY": {
      const { id, quantity } = action.payload;
      if (quantity <= 0) return { ...state, items: state.items.filter((i) => i.id !== id) };
      return {
        ...state,
        items: state.items.map((i) =>
          i.id === id ? { ...i, quantity, total: i.price * quantity } : i
        ),
      };
    }

    case "APPLY_COUPON":
      return { ...state, couponCode: action.payload.code, couponDiscount: action.payload.discount };

    case "REMOVE_COUPON": {
      const { couponCode: _, couponDiscount: __, ...rest } = state;
      return rest;
    }

    case "CLEAR_CART":
      return initialCart;

    case "HYDRATE":
      return action.payload;

    default:
      return state;
  }
}

// ── Context ───────────────────────────────────────────────────────────
interface CartContextValue {
  cart: Cart;
  itemCount: number;
  subtotal: number;
  discountAmount: number;
  total: number;
  addToCart: (product: Product, quantity?: number, couponDiscount?: number) => void;
  removeFromCart: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
  applyCoupon: (code: string) => boolean;
  removeCoupon: () => void;
  clearCart: () => void;
  isInCart: (id: string) => boolean;
}

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [cart, dispatch] = useReducer(cartReducer, initialCart);

  // Hydrate from localStorage
  useEffect(() => {
    try {
      const stored = localStorage.getItem("wacu_cart");
      if (stored) dispatch({ type: "HYDRATE", payload: JSON.parse(stored) });
    } catch {}
  }, []);

  // Persist to localStorage
  useEffect(() => {
    try {
      localStorage.setItem("wacu_cart", JSON.stringify(cart));
    } catch {}
  }, [cart]);

  const itemCount = cart.items.reduce((sum, i) => sum + i.quantity, 0);
  const subtotal = cart.items.reduce((sum, i) => sum + i.total, 0);
  const discountAmount = cart.couponDiscount ? (subtotal * cart.couponDiscount) / 100 : 0;
  const total = subtotal - discountAmount;

  const addToCart = useCallback(
    (product: Product, quantity = 1, couponDiscount = 0) => {
      dispatch({ type: "ADD_ITEM", payload: { product, quantity, couponDiscount } });
      toast.success("Added to cart");
    },
    []
  );

  const removeFromCart = useCallback((id: string) => {
    dispatch({ type: "REMOVE_ITEM", payload: { id } });
  }, []);

  const updateQuantity = useCallback((id: string, quantity: number) => {
    dispatch({ type: "UPDATE_QTY", payload: { id, quantity } });
  }, []);

  const applyCoupon = useCallback((code: string): boolean => {
    const discount = COUPONS[code.toUpperCase()];
    if (discount) {
      dispatch({ type: "APPLY_COUPON", payload: { code: code.toUpperCase(), discount } });
      toast.success(`Coupon applied: ${discount}% off`);
      return true;
    }
    toast.error("Invalid coupon code");
    return false;
  }, []);

  const removeCoupon = useCallback(() => {
    dispatch({ type: "REMOVE_COUPON" });
  }, []);

  const clearCart = useCallback(() => {
    dispatch({ type: "CLEAR_CART" });
  }, []);

  const isInCart = useCallback(
    (id: string) => cart.items.some((i) => i.id === id),
    [cart.items]
  );

  return (
    <CartContext.Provider
      value={{
        cart,
        itemCount,
        subtotal,
        discountAmount,
        total,
        addToCart,
        removeFromCart,
        updateQuantity,
        applyCoupon,
        removeCoupon,
        clearCart,
        isInCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}
