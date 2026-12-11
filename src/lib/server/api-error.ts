import { NextResponse } from "next/server";
import { ApiAuthError } from "@/lib/server/firebase-admin";
import { RazorpayConfigError } from "@/lib/server/razorpay";

export function jsonError(message: string, status = 400) {
  return NextResponse.json({ error: message }, { status });
}

export function handleRouteError(err: unknown, context: string) {
  if (err instanceof ApiAuthError || err instanceof RazorpayConfigError) {
    return jsonError(err.message, err.status);
  }
  console.error(`[${context}]`, err);
  const message =
    err instanceof Error ? err.message : "Unexpected server error.";
  return jsonError(message, 500);
}
