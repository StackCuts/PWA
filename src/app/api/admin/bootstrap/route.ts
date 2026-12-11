import { FieldValue } from "firebase-admin/firestore";
import { NextResponse } from "next/server";
import { handleRouteError, jsonError } from "@/lib/server/api-error";
import {
  getAdminDb,
  isConfiguredAdminEmail,
  requireSignedInUser,
} from "@/lib/server/firebase-admin";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/** Provisions `role: "admin"` & `isPro: true` on `users/{uid}` for configured admin emails. */
export async function POST(req: Request) {
  try {
    const token = await requireSignedInUser(req);
    if (token.email_verified === false || !isConfiguredAdminEmail(token.email)) {
      return jsonError("Not authorized as admin.", 403);
    }

    const db = getAdminDb();
    const userRef = db.collection("users").doc(token.uid);
    const snap = await userRef.get();

    if (!snap.exists) {
      await userRef.set({
        name: (token.name || "Admin").slice(0, 60),
        district: "Maharashtra",
        email: token.email,
        ...(token.picture && token.picture.length <= 500 ? { photoURL: token.picture } : {}),
        role: "admin",
        isPro: true,
        plan: "admin",
        createdAt: FieldValue.serverTimestamp(),
        updatedAt: FieldValue.serverTimestamp(),
      });
    } else {
      await userRef.set(
        {
          role: "admin",
          isPro: true,
          plan: "admin",
          updatedAt: FieldValue.serverTimestamp(),
        },
        { merge: true },
      );
    }

    return NextResponse.json({ isAdmin: true });
  } catch (err) {
    return handleRouteError(err, "api/admin/bootstrap");
  }
}
