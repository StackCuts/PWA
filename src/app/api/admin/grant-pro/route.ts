import { FieldValue, Timestamp } from "firebase-admin/firestore";
import { NextResponse } from "next/server";
import { handleRouteError, jsonError } from "@/lib/server/api-error";
import { getAdminAuth, getAdminDb, requireAdminUser } from "@/lib/server/firebase-admin";
import {
  BOARD_PASS_PLAN_ID,
  BOARD_PASS_VALID_UNTIL_MS,
} from "@/lib/server/payments";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  try {
    const admin = await requireAdminUser(req);
    const body = (await req.json().catch(() => ({}))) as {
      email?: unknown;
      grant?: unknown;
    };
    const email = typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
    const grant = body.grant !== false;
    if (!email || !email.includes("@")) {
      return jsonError("Please enter a valid student Google email.", 400);
    }

    const authUser = await getAdminAuth().getUserByEmail(email).catch(() => null);
    if (!authUser) {
      return jsonError(
        `No account found for ${email}. Ask the student to sign in once first.`,
        404,
      );
    }

    const db = getAdminDb();
    const userRef = db.collection("users").doc(authUser.uid);
    const snap = await userRef.get();

    const patch = grant
      ? {
          isPro: true,
          plan: BOARD_PASS_PLAN_ID,
          validUntil: Timestamp.fromMillis(BOARD_PASS_VALID_UNTIL_MS),
          grantedBy: admin.email ?? admin.uid,
          updatedAt: FieldValue.serverTimestamp(),
        }
      : {
          isPro: false,
          plan: "free",
          validUntil: null,
          grantedBy: admin.email ?? admin.uid,
          updatedAt: FieldValue.serverTimestamp(),
        };

    if (!snap.exists) {
      await userRef.set({
        name: (authUser.displayName || email.split("@")[0]).slice(0, 60),
        district: "Maharashtra",
        email: authUser.email ?? email,
        createdAt: FieldValue.serverTimestamp(),
        ...patch,
      });
    } else {
      await userRef.set(patch, { merge: true });
    }

    return NextResponse.json({ ok: true, uid: authUser.uid, email, grant });
  } catch (err) {
    return handleRouteError(err, "api/admin/grant-pro");
  }
}
