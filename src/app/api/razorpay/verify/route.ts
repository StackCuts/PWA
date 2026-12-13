import { NextResponse } from "next/server";
import { handleRouteError, jsonError } from "@/lib/server/api-error";
import { getAdminDb, requireSignedInUser } from "@/lib/server/firebase-admin";
import {
  activateProInTransaction,
  BOARD_PASS_PLAN_ID,
  BOARD_PASS_VALID_UNTIL_MS,
} from "@/lib/server/payments";
import { getRazorpayClient, verifyCheckoutSignature } from "@/lib/server/razorpay";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

interface VerifyBody {
  razorpay_order_id?: unknown;
  razorpay_payment_id?: unknown;
  razorpay_signature?: unknown;
}

export async function POST(req: Request) {
  try {
    const user = await requireSignedInUser(req);
    const body = (await req.json().catch(() => ({}))) as VerifyBody;

    const orderId =
      typeof body.razorpay_order_id === "string" ? body.razorpay_order_id.trim() : "";
    const paymentId =
      typeof body.razorpay_payment_id === "string" ? body.razorpay_payment_id.trim() : "";
    const signature =
      typeof body.razorpay_signature === "string" ? body.razorpay_signature.trim() : "";

    if (!orderId || !paymentId || !signature) {
      return jsonError("Missing Razorpay payment confirmation fields.", 400);
    }

    if (!verifyCheckoutSignature(orderId, paymentId, signature)) {
      return jsonError("Payment signature verification failed.", 400);
    }

    const db = getAdminDb();
    const orderSnap = await db.collection("orders").doc(orderId).get();
    const razorpay = getRazorpayClient();

    let orderUid = orderSnap.exists ? String(orderSnap.data()?.uid ?? "") : "";
    let amountPaise = orderSnap.exists ? Number(orderSnap.data()?.amountPaidPaise ?? 0) : 0;
    let couponCode = orderSnap.exists ? String(orderSnap.data()?.couponCode ?? "") : "";
    let studentName = orderSnap.exists ? String(orderSnap.data()?.studentName ?? "") : "";
    let studentPhone = orderSnap.exists ? String(orderSnap.data()?.studentPhone ?? "") : "";

    if (!orderUid || amountPaise <= 0) {
      const rzpOrder = await razorpay.orders.fetch(orderId);
      const notes = (rzpOrder.notes ?? {}) as Record<string, string>;
      orderUid = orderUid || String(notes.uid ?? "");
      amountPaise = amountPaise || Number(rzpOrder.amount ?? 0);
      couponCode = couponCode || String(notes.couponCode ?? "");
      studentName = studentName || String(notes.studentName ?? "");
      studentPhone = studentPhone || String(notes.studentPhone ?? "");
    }

    if (orderUid !== user.uid) {
      return jsonError("Order does not belong to the signed-in account.", 403);
    }

    const payment = await razorpay.payments.fetch(paymentId);
    if (payment.order_id !== orderId) {
      return jsonError("Payment does not match the specified order.", 400);
    }
    if (payment.status !== "captured" && payment.status !== "authorized") {
      return jsonError(`Payment is not completed (status: ${payment.status}).`, 400);
    }

    await activateProInTransaction({
      db,
      orderId,
      paymentId,
      uid: user.uid,
      email: user.email,
      studentName: studentName || undefined,
      studentPhone: (studentPhone || (payment.contact ? String(payment.contact) : "")) || undefined,
      amountPaidPaise: Number(payment.amount ?? amountPaise),
      couponCode,
      ambassadorId: couponCode,
      source: "checkout_verify",
    });

    return NextResponse.json({
      ok: true,
      plan: BOARD_PASS_PLAN_ID,
      validUntilMs: BOARD_PASS_VALID_UNTIL_MS,
    });
  } catch (err) {
    return handleRouteError(err, "api/razorpay/verify");
  }
}
