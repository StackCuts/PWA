import { FieldValue, Timestamp, type Firestore } from "firebase-admin/firestore";
import {
  ACTIVE_CHECKOUT_PLAN_ID,
  PASS_PLANS,
  PRICING_CONFIG,
  type PassPlanId,
  type PassPlanSpec,
} from "@/lib/site-config";

export const BOARD_PASS_PLAN_ID: PassPlanId = ACTIVE_CHECKOUT_PLAN_ID;
export const BOARD_PASS_VALID_UNTIL_MS = Date.parse(
  PASS_PLANS[ACTIVE_CHECKOUT_PLAN_ID].validUntilIso,
);

export function getActivePassPlan(requestedPlanId?: string | null): PassPlanSpec {
  if (
    requestedPlanId &&
    requestedPlanId in PASS_PLANS &&
    PASS_PLANS[requestedPlanId as PassPlanId].enabledForCheckout
  ) {
    return PASS_PLANS[requestedPlanId as PassPlanId];
  }
  return PASS_PLANS[ACTIVE_CHECKOUT_PLAN_ID];
}

export interface ResolvedCoupon {
  valid: boolean;
  code: string;
  discountRupees: number;
  commissionRupees: number;
  ambassadorName: string;
  ambassadorPhone: string;
  finalPriceRupees: number;
  reason?: string;
}

export async function resolveCouponCode(
  db: Firestore,
  rawCode: string,
  planSpec: PassPlanSpec = getActivePassPlan(),
): Promise<ResolvedCoupon> {
  const code = rawCode.trim().toUpperCase();
  const basePrice = planSpec.priceRupees;

  if (!code) {
    return {
      valid: false,
      code: "",
      discountRupees: 0,
      commissionRupees: 0,
      ambassadorName: "",
      ambassadorPhone: "",
      finalPriceRupees: basePrice,
      reason: "Coupon code cannot be empty.",
    };
  }

  const snap = await db.collection("coupons").doc(code).get();
  if (snap.exists) {
    const data = snap.data() ?? {};
    if (data.active !== true) {
      return {
        valid: false,
        code,
        discountRupees: 0,
        commissionRupees: 0,
        ambassadorName: "",
        ambassadorPhone: "",
        finalPriceRupees: basePrice,
        reason: "This coupon code is inactive or expired.",
      };
    }
    const rawDiscount = Number(data.discountRupees ?? PRICING_CONFIG.couponDiscount);
    const discountRupees = Math.max(0, Math.min(basePrice - 1, Math.round(rawDiscount)));
    const rawCommission = Number(
      data.commissionRupees ?? PRICING_CONFIG.ambassadorCommission,
    );
    const commissionRupees = Math.max(0, Math.round(rawCommission));

    return {
      valid: true,
      code,
      discountRupees,
      commissionRupees,
      ambassadorName: String(data.ambassadorName ?? ""),
      ambassadorPhone: String(data.ambassadorPhone ?? ""),
      finalPriceRupees: basePrice - discountRupees,
    };
  }

  // Built-in default promo code SSC50 works out of the box unless explicitly disabled in Firestore.
  if (code === "SSC50") {
    const discountRupees = PRICING_CONFIG.couponDiscount;
    return {
      valid: true,
      code,
      discountRupees,
      commissionRupees: PRICING_CONFIG.ambassadorCommission,
      ambassadorName: "Abhyas3D Student Ambassador",
      ambassadorPhone: "",
      finalPriceRupees: Math.max(1, basePrice - discountRupees),
    };
  }

  return {
    valid: false,
    code,
    discountRupees: 0,
    commissionRupees: 0,
    ambassadorName: "",
    ambassadorPhone: "",
    finalPriceRupees: basePrice,
    reason: "Invalid coupon code. Try SSC50 or ask your Student Ambassador.",
  };
}

export interface ActivateProInput {
  db: Firestore;
  orderId: string;
  paymentId: string;
  uid: string;
  email?: string;
  studentName?: string;
  studentPhone?: string;
  amountPaidPaise: number;
  couponCode?: string;
  ambassadorId?: string;
  commissionRupees?: number;
  planId?: string;
  source: "checkout_verify" | "webhook_payment_captured" | "webhook_order_paid" | "admin_grant";
}

/**
 * Idempotently activates Pro on `users/{uid}`, marks `orders/{orderId}` captured,
 * and credits ambassador coupon commission once per order.
 */
export async function activateProInTransaction(input: ActivateProInput) {
  const { db, orderId, paymentId, uid } = input;
  const orderRef = db.collection("orders").doc(orderId);
  const userRef = db.collection("users").doc(uid);
  const couponCode = (input.couponCode ?? "").trim().toUpperCase();
  const couponRef = couponCode ? db.collection("coupons").doc(couponCode) : null;

  return db.runTransaction(async (tx) => {
    const [orderSnap, userSnap, couponSnap] = await Promise.all([
      tx.get(orderRef),
      tx.get(userRef),
      couponRef ? tx.get(couponRef) : Promise.resolve(null),
    ]);

    const existingOrder = orderSnap.exists ? orderSnap.data() ?? {} : {};
    const userData = userSnap.exists ? userSnap.data() ?? {} : {};
    const alreadyCaptured = existingOrder.status === "captured";
    const resolvedStudentName =
      (input.studentName ?? "").trim() ||
      String(existingOrder.studentName ?? userData.name ?? "").trim();
    const resolvedStudentPhone =
      (input.studentPhone ?? "").trim() ||
      String(existingOrder.studentPhone ?? userData.phone ?? "").trim();
    const resolvedCouponCode =
      couponCode || String(existingOrder.couponCode ?? "").trim().toUpperCase();
    const resolvedAmbassador =
      (input.ambassadorId ?? "").trim().toUpperCase() ||
      String(existingOrder.ambassadorId ?? "").trim().toUpperCase() ||
      resolvedCouponCode;
    const rawPlanId = String(input.planId ?? existingOrder.plan ?? BOARD_PASS_PLAN_ID);
    const planSpec =
      rawPlanId in PASS_PLANS
        ? PASS_PLANS[rawPlanId as PassPlanId]
        : PASS_PLANS[ACTIVE_CHECKOUT_PLAN_ID];
    const validUntil = Timestamp.fromMillis(Date.parse(planSpec.validUntilIso));

    if (!userSnap.exists) {
      tx.set(userRef, {
        name: resolvedStudentName || input.email?.split("@")[0] || "Student",
        ...(resolvedStudentPhone ? { phone: resolvedStudentPhone } : {}),
        district: "Maharashtra",
        ...(input.email ? { email: input.email } : {}),
        createdAt: FieldValue.serverTimestamp(),
        updatedAt: FieldValue.serverTimestamp(),
        isPro: true,
        plan: planSpec.id,
        validUntil,
        paymentId,
        orderId,
        amountPaidPaise: input.amountPaidPaise,
        ...(resolvedCouponCode ? { couponCode: resolvedCouponCode } : {}),
        ...(resolvedAmbassador ? { ambassadorId: resolvedAmbassador } : {}),
      });
    } else {
      tx.set(
        userRef,
        {
          isPro: true,
          plan: planSpec.id,
          validUntil,
          paymentId,
          orderId,
          amountPaidPaise: input.amountPaidPaise,
          ...(!userData.phone && resolvedStudentPhone ? { phone: resolvedStudentPhone } : {}),
          ...(resolvedCouponCode ? { couponCode: resolvedCouponCode } : {}),
          ...(resolvedAmbassador ? { ambassadorId: resolvedAmbassador } : {}),
          updatedAt: FieldValue.serverTimestamp(),
        },
        { merge: true },
      );
    }

    if (alreadyCaptured) {
      return { alreadyCaptured: true };
    }

    tx.set(
      orderRef,
      {
        orderId,
        paymentId,
        uid,
        ...(input.email ? { email: input.email } : {}),
        ...(resolvedStudentName ? { studentName: resolvedStudentName } : {}),
        ...(resolvedStudentPhone ? { studentPhone: resolvedStudentPhone } : {}),
        amountPaidPaise: input.amountPaidPaise,
        currency: "INR",
        plan: planSpec.id,
        couponCode: resolvedCouponCode,
        ambassadorId: resolvedAmbassador,
        status: "captured",
        source: input.source,
        createdAt: existingOrder.createdAt ?? FieldValue.serverTimestamp(),
        capturedAt: FieldValue.serverTimestamp(),
        updatedAt: FieldValue.serverTimestamp(),
      },
      { merge: true },
    );

    if (couponRef && resolvedCouponCode) {
      const rawComm =
        existingOrder.commissionRupees ??
        input.commissionRupees ??
        couponSnap?.data()?.commissionRupees;
      const commission =
        rawComm !== undefined &&
        rawComm !== null &&
        Number.isFinite(Number(rawComm))
          ? Math.max(0, Math.round(Number(rawComm)))
          : PRICING_CONFIG.ambassadorCommission;
      if (couponSnap && couponSnap.exists) {
        tx.update(couponRef, {
          totalRedemptions: FieldValue.increment(1),
          totalCommissionRupees: FieldValue.increment(commission),
          lastRedeemedAt: FieldValue.serverTimestamp(),
        });
      } else {
        tx.set(couponRef, {
          code: resolvedCouponCode,
          ambassadorName:
            resolvedCouponCode === "SSC50"
              ? "Abhyas3D Student Ambassador"
              : resolvedCouponCode,
          ambassadorPhone: "",
          discountRupees: PRICING_CONFIG.couponDiscount,
          commissionRupees: commission,
          active: true,
          totalRedemptions: 1,
          totalCommissionRupees: commission,
          createdAt: FieldValue.serverTimestamp(),
          lastRedeemedAt: FieldValue.serverTimestamp(),
        });
      }
    }

    return { alreadyCaptured: false };
  });
}

export interface RefundInput {
  db: Firestore;
  paymentId: string;
  refundId: string;
  reason?: string;
}

/**
 * Marks the matching order refunded and revokes `isPro` for that user if their active
 * subscription belongs to the refunded order. Rolls back ambassador commission cleanly.
 */
export async function revokeProOnRefundInTransaction(input: RefundInput) {
  const { db, paymentId, refundId, reason } = input;
  const orderQuery = await db
    .collection("orders")
    .where("paymentId", "==", paymentId)
    .limit(1)
    .get();

  if (orderQuery.empty) {
    return { found: false };
  }

  const orderDocRef = orderQuery.docs[0].ref;
  return db.runTransaction(async (tx) => {
    const orderSnap = await tx.get(orderDocRef);
    const order = orderSnap.data() ?? {};
    if (order.status === "refunded") {
      return { found: true, alreadyRefunded: true };
    }

    const uid = String(order.uid ?? "");
    const userRef = uid ? db.collection("users").doc(uid) : null;
    const couponCode = String(order.couponCode ?? "").trim().toUpperCase();
    const couponRef = couponCode ? db.collection("coupons").doc(couponCode) : null;

    const [userSnap, couponSnap] = await Promise.all([
      userRef ? tx.get(userRef) : Promise.resolve(null),
      couponRef ? tx.get(couponRef) : Promise.resolve(null),
    ]);

    tx.update(orderDocRef, {
      status: "refunded",
      refundId,
      ...(reason ? { refundReason: reason } : {}),
      refundedAt: FieldValue.serverTimestamp(),
      updatedAt: FieldValue.serverTimestamp(),
    });

    if (userRef && userSnap?.exists && userSnap.data()?.orderId === orderDocRef.id) {
      tx.update(userRef, {
        isPro: false,
        plan: "free",
        validUntil: null,
        updatedAt: FieldValue.serverTimestamp(),
      });
    }

    if (couponRef && couponSnap?.exists) {
      const rawComm =
        order.commissionRupees ?? couponSnap.data()?.commissionRupees;
      const commission =
        rawComm !== undefined &&
        rawComm !== null &&
        Number.isFinite(Number(rawComm))
          ? Math.max(0, Math.round(Number(rawComm)))
          : PRICING_CONFIG.ambassadorCommission;
      const prevCount = Number(couponSnap.data()?.totalRedemptions ?? 0);
      const prevCommission = Number(couponSnap.data()?.totalCommissionRupees ?? 0);
      tx.update(couponRef, {
        totalRedemptions: Math.max(0, prevCount - 1),
        totalCommissionRupees: Math.max(0, prevCommission - commission),
      });
    }

    return { found: true, alreadyRefunded: false };
  });
}
