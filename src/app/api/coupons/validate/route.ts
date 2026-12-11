import { NextResponse } from "next/server";
import { handleRouteError, jsonError } from "@/lib/server/api-error";
import { getAdminDb, hasFirebaseAdminConfig } from "@/lib/server/firebase-admin";
import { resolveCouponCode } from "@/lib/server/payments";
import { PRICING_CONFIG } from "@/lib/site-config";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  try {
    const body = (await req.json().catch(() => ({}))) as { code?: unknown };
    const code = typeof body.code === "string" ? body.code.trim().toUpperCase() : "";
    if (!code) {
      return jsonError("Please enter a coupon code.", 400);
    }

    // If Firebase Admin is not configured locally yet, still preview built-in SSC50 cleanly.
    if (!hasFirebaseAdminConfig()) {
      if (code === "SSC50") {
        const discount = PRICING_CONFIG.couponDiscount;
        return NextResponse.json({
          valid: true,
          code: "SSC50",
          discountRupees: discount,
          commissionRupees: PRICING_CONFIG.ambassadorCommission,
          finalPriceRupees: Math.max(1, PRICING_CONFIG.boardRevisionPrice - discount),
          ambassadorName: "Abhyas3D Student Ambassador",
        });
      }
      return jsonError(
        "Server coupon database is not configured yet. Try SSC50.",
        503,
      );
    }

    const result = await resolveCouponCode(getAdminDb(), code);
    if (!result.valid) {
      return NextResponse.json(result, { status: 404 });
    }
    return NextResponse.json(result);
  } catch (err) {
    return handleRouteError(err, "api/coupons/validate");
  }
}
