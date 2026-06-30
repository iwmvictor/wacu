export type ProductType = "digital" | "physical";

export interface Product {
  id: string;
  slug: string;
  name: string;
  description: string;
  price: number;
  currency: string;
  discounted: number; // percent
  collection: string;
  category: string;
  creator: string;
  tags: string[];
  images: string[];
  inStock: number;
  featured: boolean;
  customizable: boolean;
  handmade: boolean;
  madeToOrder?: boolean;
  productType: ProductType;
  downloadUrl?: string; // for digital products
  coupon?: { code: string; discount: number };
  createdAt?: string;
}

export interface CartItem {
  id: string;
  name: string;
  image: string;
  price: number; // final price after discounts
  quantity: number;
  total: number;
  slug: string;
  collection: string;
}

export interface Cart {
  items: CartItem[];
  couponCode?: string;
  couponDiscount?: number; // percent
}

export interface Coupon {
  code: string;
  discount: number; // percent
  productId?: string; // if null, applies to all
  expiresAt?: string;
  usageLimit?: number;
  usageCount?: number;
}

export interface User {
  id: string;
  email: string;
  name?: string;
  image?: string;
  role: "customer" | "creator" | "admin";
}

export interface Order {
  id: string;
  userId: string;
  items: CartItem[];
  subtotal: number;
  discount: number;
  total: number;
  status: "pending" | "confirmed" | "shipped" | "delivered" | "cancelled";
  couponCode?: string;
  shippingAddress?: ShippingAddress;
  createdAt: string;
}

export interface ShippingAddress {
  fullName: string;
  address: string;
  city: string;
  country: string;
  phone: string;
}

export interface CategoryItem {
  icon: string;
  title: string;
  slug: string;
}

export interface WishlistItem {
  productId: string;
  addedAt: string;
}

// Supabase DB types (simplified — expand as DB grows)
export interface Database {
  public: {
    Tables: {
      products: {
        Row: Product;
        Insert: Omit<Product, "id" | "createdAt">;
        Update: Partial<Product>;
      };
      orders: {
        Row: Order;
        Insert: Omit<Order, "id" | "createdAt">;
        Update: Partial<Order>;
      };
      coupons: {
        Row: Coupon;
        Insert: Omit<Coupon, "usageCount">;
        Update: Partial<Coupon>;
      };
      wishlists: {
        Row: { id: string; userId: string; productId: string; addedAt: string };
        Insert: { userId: string; productId: string };
        Update: never;
      };
      newsletter: {
        Row: { id: string; email: string; subscribedAt: string };
        Insert: { email: string };
        Update: never;
      };
    };
  };
}
