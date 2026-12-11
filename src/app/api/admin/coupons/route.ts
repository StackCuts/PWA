import { FieldValue } from "firebase-admin/firestore";
import { NextResponse } from "next/server";
import { handleRouteError, jsonError } from "@/lib/server/api-error";
import { getAdminDb, requireAdminUser } from "@/lib/server/firebase-admin";
import { PRICING_CONFIG } from "@/lib/site-config";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  try {
    await requireAdminUser(req);
    const body = (await req.json().catch(() => ({}))) as {
      code?: unknown;
      ambassadorName?: unknown;
      ambassadorPhone?: unknown;
      discountRupees?: unknown;
      commissionRupees?: unknown;
    };

    const code =
      typeof body.code === "string"
        ? body.code.trim().toUpperCase().replace(/[^A-Z0-9_-]/g, "")
        : "";
    if (code.length < 3 || code.length > 20) {
      return jsonError("Coupon code must be 3–20 alphanumeric characters.", 400);
    }

    const ambassadorName =
      typeof body.ambassadorName === "string"
        ? body.ambassadorName.trim().slice(0, 80)
        : "";
    const ambassadorPhone =
      typeof body.ambassadorPhone === "string"
        ? body.ambassadorPhone.trim().slice(0, 20)
        : "";
    const discountRupees = Math.max(
      0,
      Math.min(
        PRICING_CONFIG.boardRevisionPrice - 1,
        Math.round(Number(body.discountRupees ?? PRICING_CONFIG.couponDiscount)),
      ),
    );
    const commissionRupees = Math.max(
      0,
      Math.min(
        500,
        Math.round(Number(body.commissionRupees ?? PRICING_CONFIG.ambassadorCommission)),
      ),
    );

    const db = getAdminDb();
    const ref = db.collection("coupons").doc(code);
    const existing = await ref.get();

    if (existing.exists) {
      await ref.update({
        ambassadorName: ambassadorName || existing.data()?.ambassadorName || code,
        ambassadorPhone,
        discountRupees,
        commissionRupees,
        active: true,
        updatedAt: FieldValue.serverTimestamp(),
      });
    } else {
      await ref.set({
        code,
        ambassadorName: ambassadorName || code,
        ambassadorPhone,
        discountRupees,
        commissionRupees,
        active: true,
        totalRedemptions: 0,
        totalCommissionRupees: 0,
        createdAt: FieldValue.serverTimestamp(),
        updatedAt: FieldValue.serverTimestamp(),
      });
    }

    return NextResponse.json({ ok: true, code });
  } catch (err) {
    return handleRouteError(err, "api/admin/coupons POST");
  }
}

export async function PATCH(req: Request) {
  try {
    await requireAdminUser(req);
    const body = (await req.json().catch(() => ({}))) as {
      code?: unknown;
      active?: unknown;
    };
    const code = typeof body.code === "string" ? body.code.trim().toUpperCase() : "";
    if (!code || typeof body.active !== "boolean") {
      return jsonError("Provide valid code and active boolean.", 400);
    }

    const db = getAdminDb();
    await db.collection("coupons").doc(code).set(
      {
        code,
        active: body.active,
        updatedAt: FieldValue.serverTimestamp(),
      },
      { merge: true },
    );

    return NextResponse.json({ ok: true, code, active: body.active });
  } catch (err) {
    return handleRouteError(err, "api/admin/coupons PATCH");
  }
}
