import { FieldValue } from "firebase-admin/firestore";
import { NextResponse } from "next/server";
import { handleRouteError, jsonError } from "@/lib/server/api-error";
import { getAdminDb, requireSignedInUser } from "@/lib/server/firebase-admin";
import { getActivePassPlan, resolveCouponCode } from "@/lib/server/payments";
import { getRazorpayClient, getRazorpayKeyId } from "@/lib/server/razorpay";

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

    const body = (await req.json().catch(() => ({}))) as {
      couponCode?: unknown;
      planId?: unknown;
    };
    const requestedPlanId = typeof body.planId === "string" ? body.planId.trim() : undefined;
    const planSpec = getActivePassPlan(requestedPlanId);
    const rawCoupon = typeof body.couponCode === "string" ? body.couponCode.trim().toUpperCase() : "";

    let amountRupees: number = planSpec.priceRupees;
    let discountRupees = 0;
    let commissionRupees = 0;
    let appliedCoupon = "";

    if (rawCoupon) {
      const coupon = await resolveCouponCode(db, rawCoupon, planSpec);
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
        app: "abhyas3d",
        uid: user.uid,
        email: user.email ?? "",
        studentName,
        studentPhone,
        plan: planSpec.id,
        couponCode: appliedCoupon,
        ambassadorId: appliedCoupon,
      },
    });

    await db.collection("orders").doc(order.id).set({
      orderId: order.id,
      app: "abhyas3d",
      uid: user.uid,
      email: user.email ?? "",
      studentName,
      studentPhone,
      amountPaidPaise: amountPaise,
      currency: "INR",
      plan: planSpec.id,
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
