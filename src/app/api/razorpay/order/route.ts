import { FieldValue } from "firebase-admin/firestore";
import { NextResponse } from "next/server";
import { handleRouteError, jsonError } from "@/lib/server/api-error";
import { getAdminDb, requireSignedInUser } from "@/lib/server/firebase-admin";
import { BOARD_PASS_PLAN_ID, resolveCouponCode } from "@/lib/server/payments";
import { getRazorpayClient, getRazorpayKeyId } from "@/lib/server/razorpay";
import { PRICING_CONFIG } from "@/lib/site-config";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  try {
    const user = await requireSignedInUser(req);
    const db = getAdminDb();

    const userSnap = await db.collection("users").doc(user.uid).get();
    const userData = userSnap.data() ?? {};
    const validUntilMs = userData.validUntil?.toMillis?.();
    if (
      userData.role === "admin" ||
      (userData.isPro === true && (validUntilMs === undefined || validUntilMs > Date.now()))
    ) {
      return jsonError("Board Pass is already active on this account.", 409);
    }

    const body = (await req.json().catch(() => ({}))) as { couponCode?: unknown };
    const rawCoupon = typeof body.couponCode === "string" ? body.couponCode.trim().toUpperCase() : "";

    let amountRupees: number = PRICING_CONFIG.boardRevisionPrice;
    let discountRupees = 0;
    let commissionRupees = 0;
    let appliedCoupon = "";

    if (rawCoupon) {
      const coupon = await resolveCouponCode(db, rawCoupon);
      if (!coupon.valid) {
        return jsonError(coupon.reason ?? "Invalid coupon code.", 400);
      }
      amountRupees = coupon.finalPriceRupees;
      discountRupees = coupon.discountRupees;
      commissionRupees = coupon.commissionRupees;
      appliedCoupon = coupon.code;
    }

    const amountPaise = Math.max(100, Math.round(amountRupees * 100));
    const razorpay = getRazorpayClient();
    const keyId = getRazorpayKeyId();

    const studentName = String(userData.name ?? "").trim();
    const studentPhone = String(userData.phone ?? "").trim();

    const receipt = `ab3d_${user.uid.slice(0, 8)}_${Date.now().toString(36)}`;
    const order = await razorpay.orders.create({
      amount: amountPaise,
      currency: "INR",
      receipt,
      notes: {
        uid: user.uid,
        email: user.email ?? "",
        studentName,
        studentPhone,
        plan: BOARD_PASS_PLAN_ID,
        couponCode: appliedCoupon,
        ambassadorId: appliedCoupon,
      },
    });

    await db.collection("orders").doc(order.id).set({
      orderId: order.id,
      uid: user.uid,
      email: user.email ?? "",
      studentName,
      studentPhone,
      amountPaidPaise: amountPaise,
      currency: "INR",
      plan: BOARD_PASS_PLAN_ID,
      couponCode: appliedCoupon,
      ambassadorId: appliedCoupon,
      commissionRupees,
      discountRupees,
      status: "created",
      createdAt: FieldValue.serverTimestamp(),
      updatedAt: FieldValue.serverTimestamp(),
    });

    return NextResponse.json({
      orderId: order.id,
      amount: order.amount,
      currency: order.currency,
      keyId,
      appliedCoupon,
      discountRupees,
      finalPriceRupees: amountRupees,
    });
  } catch (err) {
    return handleRouteError(err, "api/razorpay/order");
  }
}
