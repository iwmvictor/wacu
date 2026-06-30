-- ═══════════════════════════════════════
-- WACU — Supabase Database Schema
-- Run in Supabase SQL Editor
-- ═══════════════════════════════════════

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ── Products ───────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS products (
  id            TEXT PRIMARY KEY,
  slug          TEXT NOT NULL UNIQUE,
  name          TEXT NOT NULL,
  description   TEXT,
  price         INTEGER NOT NULL,           -- in RWF, no decimals
  currency      TEXT DEFAULT 'RWF',
  discounted    INTEGER DEFAULT 0,          -- percent
  collection    TEXT NOT NULL,
  category      TEXT NOT NULL,
  creator       TEXT NOT NULL,
  tags          TEXT[] DEFAULT '{}',
  images        TEXT[] DEFAULT '{}',
  in_stock      INTEGER DEFAULT 0,
  featured      BOOLEAN DEFAULT false,
  customizable  BOOLEAN DEFAULT false,
  handmade      BOOLEAN DEFAULT false,
  made_to_order BOOLEAN DEFAULT false,
  product_type  TEXT DEFAULT 'physical',    -- 'digital' | 'physical'
  download_url  TEXT,
  created_at    TIMESTAMPTZ DEFAULT now()
);

-- ── Coupons ────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS coupons (
  id            UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  code          TEXT NOT NULL UNIQUE,
  discount      INTEGER NOT NULL,           -- percent
  product_id    TEXT REFERENCES products(id) ON DELETE SET NULL,
  expires_at    TIMESTAMPTZ,
  usage_limit   INTEGER,
  usage_count   INTEGER DEFAULT 0,
  active        BOOLEAN DEFAULT true,
  created_at    TIMESTAMPTZ DEFAULT now()
);

-- ── Users (extended via Supabase Auth) ────────────────────
CREATE TABLE IF NOT EXISTS profiles (
  id            UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email         TEXT NOT NULL,
  name          TEXT,
  avatar_url    TEXT,
  role          TEXT DEFAULT 'customer',    -- 'customer' | 'creator' | 'admin'
  created_at    TIMESTAMPTZ DEFAULT now()
);

-- ── Orders ─────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS orders (
  id                UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id           UUID REFERENCES profiles(id) ON DELETE SET NULL,
  items             JSONB NOT NULL,
  subtotal          INTEGER NOT NULL,
  discount          INTEGER DEFAULT 0,
  total             INTEGER NOT NULL,
  status            TEXT DEFAULT 'pending',
  coupon_code       TEXT,
  shipping_address  JSONB,
  created_at        TIMESTAMPTZ DEFAULT now()
);

-- ── Wishlist ───────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS wishlists (
  id          UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id     UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  product_id  TEXT NOT NULL REFERENCES products(id) ON DELETE CASCADE,
  added_at    TIMESTAMPTZ DEFAULT now(),
  UNIQUE(user_id, product_id)
);

-- ── Newsletter ─────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS newsletter (
  id              UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  email           TEXT NOT NULL UNIQUE,
  subscribed_at   TIMESTAMPTZ DEFAULT now()
);

-- ── Seed initial coupons ───────────────────────────────────
INSERT INTO coupons (code, discount) VALUES
  ('WACU10', 10),
  ('CREATOR20', 20),
  ('WELCOME15', 15)
ON CONFLICT (code) DO NOTHING;

-- ── Row Level Security ──────────────────────────────────────
ALTER TABLE products    ENABLE ROW LEVEL SECURITY;
ALTER TABLE orders      ENABLE ROW LEVEL SECURITY;
ALTER TABLE wishlists   ENABLE ROW LEVEL SECURITY;
ALTER TABLE profiles    ENABLE ROW LEVEL SECURITY;
ALTER TABLE newsletter  ENABLE ROW LEVEL SECURITY;

-- Products: anyone can read
CREATE POLICY "products_public_read" ON products FOR SELECT USING (true);

-- Orders: users can see only their own
CREATE POLICY "orders_own" ON orders FOR ALL USING (auth.uid() = user_id);

-- Wishlists: users manage their own
CREATE POLICY "wishlist_own" ON wishlists FOR ALL USING (auth.uid() = user_id);

-- Profiles: public read, owner write
CREATE POLICY "profiles_public_read" ON profiles FOR SELECT USING (true);
CREATE POLICY "profiles_own_write" ON profiles FOR UPDATE USING (auth.uid() = id);

-- Newsletter: insert only (no read from client)
CREATE POLICY "newsletter_insert" ON newsletter FOR INSERT WITH CHECK (true);
