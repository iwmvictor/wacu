import { NextRequest, NextResponse } from "next/server";
import { COUPONS } from "@/lib/products";

export async function POST(req: NextRequest) {
  try {
    const { code } = await req.json();
    if (!code) return NextResponse.json({ error: "No code provided" }, { status: 400 });
    const discount = COUPONS[code.toUpperCase()];
    if (!discount) return NextResponse.json({ error: "Invalid coupon" }, { status: 404 });
    return NextResponse.json({ code: code.toUpperCase(), discount, valid: true });
  } catch {
    return NextResponse.json({ error: "Validation failed" }, { status: 500 });
  }
}
