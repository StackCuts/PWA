import { FieldValue } from "firebase-admin/firestore";
import { NextResponse } from "next/server";
import { handleRouteError, jsonError } from "@/lib/server/api-error";
import { getAdminDb } from "@/lib/server/firebase-admin";
import {
  activateProInTransaction,
  revokeProOnRefundInTransaction,
} from "@/lib/server/payments";
import { verifyWebhookSignature } from "@/lib/server/razorpay";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

interface RazorpayWebhookPayload {
  event?: string;
  payload?: {
    payment?: {
      entity?: {
        id?: string;
        order_id?: string;
        amount?: number;
        email?: string;
        contact?: string;
        status?: string;
        error_code?: string;
        error_description?: string;
        notes?: Record<string, string>;
      };
    };
    order?: {
      entity?: {
        id?: string;
        amount?: number;
        notes?: Record<string, string>;
      };
    };
    refund?: {
      entity?: {
        id?: string;
        payment_id?: string;
        notes?: Record<string, string>;
      };
    };
  };
}

export async function POST(req: Request) {
  try {
    const rawBody = await req.text();
    const signature = req.headers.get("x-razorpay-signature") ?? "";

    if (!verifyWebhookSignature(rawBody, signature)) {
      return jsonError("Invalid Razorpay webhook signature.", 400);
    }

    const body = JSON.parse(rawBody) as RazorpayWebhookPayload;
    const event = body.event ?? "";
    const db = getAdminDb();

    if (event === "payment.captured" || event === "order.paid") {
      const payment = body.payload?.payment?.entity;
      const order = body.payload?.order?.entity;
      const orderId = payment?.order_id || order?.id || "";
      const paymentId = payment?.id || "";

      if (orderId) {
        const orderSnap = await db.collection("orders").doc(orderId).get();
        const notes = payment?.notes ?? order?.notes ?? {};
        // Ignore webhooks belonging to sibling apps sharing the same Razorpay merchant account (e.g. Spardha3D).
        if (!orderSnap.exists || (notes.app && notes.app !== "abhyas3d")) {
          return NextResponse.json({
            received: true,
            event,
            ignored: "other_app_order",
          });
        }
        const existing = orderSnap.data() ?? {};
        const uid = String(existing.uid ?? notes.uid ?? "");
        const email = String(existing.email ?? notes.email ?? payment?.email ?? "");
        const studentName = String(existing.studentName ?? notes.studentName ?? "");
        const studentPhone = String(
          existing.studentPhone ?? notes.studentPhone ?? payment?.contact ?? "",
        );
        const couponCode = String(existing.couponCode ?? notes.couponCode ?? "");
        const amountPaidPaise = Number(
          existing.amountPaidPaise ?? payment?.amount ?? order?.amount ?? 0,
        );

        if (uid) {
          await activateProInTransaction({
            db,
            orderId,
            paymentId,
            uid,
            email: email || undefined,
            studentName: studentName || undefined,
            studentPhone: studentPhone || undefined,
            amountPaidPaise,
            couponCode,
            ambassadorId: couponCode,
            source:
              event === "payment.captured"
                ? "webhook_payment_captured"
                : "webhook_order_paid",
          });
        }
      }
    } else if (event === "payment.failed") {
      const payment = body.payload?.payment?.entity;
      const orderId = payment?.order_id;
      if (orderId) {
        const orderRef = db.collection("orders").doc(orderId);
        const snap = await orderRef.get();
        if (!snap.exists) {
          return NextResponse.json({
            received: true,
            event,
            ignored: "other_app_order",
          });
        }
        const currentStatus = snap.data()?.status;
        if (currentStatus !== "captured" && currentStatus !== "refunded") {
          await orderRef.set(
            {
              orderId,
              paymentId: payment?.id ?? "",
              status: "failed",
              failedReason:
                payment?.error_description || payment?.error_code || "Payment failed",
              updatedAt: FieldValue.serverTimestamp(),
            },
            { merge: true },
          );
        }
      }
    } else if (event === "refund.processed") {
      const refund = body.payload?.refund?.entity;
      if (refund?.payment_id && refund?.id) {
        await revokeProOnRefundInTransaction({
          db,
          paymentId: refund.payment_id,
          refundId: refund.id,
          reason: refund.notes?.reason,
        });
      }
    }

    return NextResponse.json({ received: true, event });
  } catch (err) {
    return handleRouteError(err, "api/razorpay/webhook");
  }
}
