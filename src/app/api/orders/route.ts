import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { items, subtotal, discount, total, couponCode, shippingAddress } = body;
    if (!items?.length) return NextResponse.json({ error: "No items" }, { status: 400 });
    if (!shippingAddress?.fullName || !shippingAddress?.phone) {
      return NextResponse.json({ error: "Incomplete shipping address" }, { status: 400 });
    }
    // TODO: insert into Supabase orders table
    const orderId = "WCU-" + Date.now();
    console.log("[Order]", orderId, { total, shippingAddress });
    return NextResponse.json({ orderId, success: true });
  } catch (err) {
    console.error("[Order] Error:", err);
    return NextResponse.json({ error: "Failed to place order" }, { status: 500 });
  }
}

export async function GET() {
  return NextResponse.json({ orders: [] });
}
