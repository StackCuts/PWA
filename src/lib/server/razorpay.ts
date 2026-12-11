import crypto from "node:crypto";
import Razorpay from "razorpay";

let cachedClient: Razorpay | null = null;
let cachedKeyPair: string | null = null;

export class RazorpayConfigError extends Error {
  readonly status: number;
  constructor(message: string, status = 503) {
    super(message);
    this.status = status;
  }
}

export function getRazorpayKeyId(): string | null {
  const id =
    process.env.RAZORPAY_KEY_ID?.trim() ||
    process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID?.trim() ||
    "";
  return id || null;
}

export function getRazorpayKeySecret(): string | null {
  const secret = process.env.RAZORPAY_KEY_SECRET?.trim() || "";
  return secret || null;
}

export function hasRazorpayConfig(): boolean {
  return Boolean(getRazorpayKeyId() && getRazorpayKeySecret());
}

export function getRazorpayClient(): Razorpay {
  const keyId = getRazorpayKeyId();
  const keySecret = getRazorpayKeySecret();
  if (!keyId || !keySecret) {
    throw new RazorpayConfigError(
      "Razorpay server API keys are not configured yet.",
      503,
    );
  }
  const pair = `${keyId}:${keySecret}`;
  if (!cachedClient || cachedKeyPair !== pair) {
    cachedClient = new Razorpay({ key_id: keyId, key_secret: keySecret });
    cachedKeyPair = pair;
  }
  return cachedClient;
}

function timingSafeHexEqual(a: string, b: string): boolean {
  const bufA = Buffer.from(a, "utf8");
  const bufB = Buffer.from(b, "utf8");
  if (bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}

/** Verifies Razorpay Checkout handler HMAC-SHA256 signature (`order_id|payment_id`). */
export function verifyCheckoutSignature(
  orderId: string,
  paymentId: string,
  signature: string,
): boolean {
  const keySecret = getRazorpayKeySecret();
  if (!keySecret || !orderId || !paymentId || !signature) return false;
  const expected = crypto
    .createHmac("sha256", keySecret)
    .update(`${orderId}|${paymentId}`)
    .digest("hex");
  return timingSafeHexEqual(expected, signature);
}

/** Verifies incoming Razorpay webhook `x-razorpay-signature` against raw request body. */
export function verifyWebhookSignature(rawBody: string, signature: string): boolean {
  const webhookSecret = process.env.RAZORPAY_WEBHOOK_SECRET?.trim() || "";
  if (!webhookSecret || !rawBody || !signature) return false;
  const expected = crypto
    .createHmac("sha256", webhookSecret)
    .update(rawBody)
    .digest("hex");
  return timingSafeHexEqual(expected, signature);
}
