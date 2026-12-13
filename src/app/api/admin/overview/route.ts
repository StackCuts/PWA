import { NextResponse } from "next/server";
import { handleRouteError } from "@/lib/server/api-error";
import { getAdminDb, requireAdminUser } from "@/lib/server/firebase-admin";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function toMillis(val: unknown): number | null {
  if (!val || typeof val !== "object") return null;
  const fn = (val as { toMillis?: () => number }).toMillis;
  return typeof fn === "function" ? fn.call(val) : null;
}

export async function GET(req: Request) {
  try {
    await requireAdminUser(req);
    const db = getAdminDb();

    const [ordersSnap, couponsSnap, usersSnap] = await Promise.all([
      db.collection("orders").orderBy("createdAt", "desc").limit(50).get(),
      db.collection("coupons").limit(100).get(),
      db.collection("users").orderBy("updatedAt", "desc").limit(50).get(),
    ]);

    const users = usersSnap.docs.map((d) => {
      const data = d.data();
      return {
        uid: d.id,
        name: String(data.name ?? ""),
        phone: String(data.phone ?? ""),
        email: String(data.email ?? ""),
        district: String(data.district ?? ""),
        role: String(data.role ?? "student"),
        isPro: data.isPro === true,
        plan: String(data.plan ?? "free"),
        couponCode: String(data.couponCode ?? ""),
      };
    });

    const userByUid = new Map(users.map((u) => [u.uid, u]));
    const missingUids = Array.from(
      new Set(
        ordersSnap.docs
          .map((d) => String(d.data().uid ?? ""))
          .filter((uid) => uid && !userByUid.has(uid)),
      ),
    );
    if (missingUids.length > 0) {
      const extraSnaps = await db.getAll(
        ...missingUids.map((uid) => db.collection("users").doc(uid)),
      );
      for (const s of extraSnaps) {
        if (!s.exists) continue;
        const data = s.data() ?? {};
        userByUid.set(s.id, {
          uid: s.id,
          name: String(data.name ?? ""),
          phone: String(data.phone ?? ""),
          email: String(data.email ?? ""),
          district: String(data.district ?? ""),
          role: String(data.role ?? "student"),
          isPro: data.isPro === true,
          plan: String(data.plan ?? "free"),
          couponCode: String(data.couponCode ?? ""),
        });
      }
    }

    const orders = ordersSnap.docs.map((d) => {
      const data = d.data();
      const uid = String(data.uid ?? "");
      const linkedUser = uid ? userByUid.get(uid) : undefined;
      return {
        orderId: d.id,
        uid,
        email: String(data.email ?? linkedUser?.email ?? ""),
        studentName: String(data.studentName ?? linkedUser?.name ?? ""),
        studentPhone: String(data.studentPhone ?? linkedUser?.phone ?? ""),
        amountPaidPaise: Number(data.amountPaidPaise ?? 0),
        couponCode: String(data.couponCode ?? ""),
        status: String(data.status ?? "created"),
        source: String(data.source ?? ""),
        paymentId: String(data.paymentId ?? ""),
        failedReason: String(data.failedReason ?? ""),
        createdAtMs: toMillis(data.createdAt),
      };
    });

    const coupons = couponsSnap.docs.map((d) => {
      const data = d.data();
      return {
        code: d.id,
        ambassadorName: String(data.ambassadorName ?? ""),
        ambassadorPhone: String(data.ambassadorPhone ?? ""),
        discountRupees: Number(data.discountRupees ?? 50),
        commissionRupees: Number(data.commissionRupees ?? 50),
        active: data.active === true,
        totalRedemptions: Number(data.totalRedemptions ?? 0),
        totalCommissionRupees: Number(data.totalCommissionRupees ?? 0),
      };
    });

    const capturedOrders = orders.filter((o) => o.status === "captured");
    const totalRevenueRupees = Math.round(
      capturedOrders.reduce((sum, o) => sum + o.amountPaidPaise, 0) / 100,
    );
    const totalCommissionRupees = coupons.reduce(
      (sum, c) => sum + c.totalCommissionRupees,
      0,
    );

    return NextResponse.json({
      summary: {
        totalRevenueRupees,
        paidOrdersCount: capturedOrders.length,
        totalCommissionRupees,
        proUsersCount: users.filter((u) => u.isPro).length,
        totalUsersCount: users.length,
      },
      orders,
      coupons,
      users,
    });
  } catch (err) {
    return handleRouteError(err, "api/admin/overview");
  }
}
