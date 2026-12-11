import { cert, getApps, initializeApp, type App, type ServiceAccount } from "firebase-admin/app";
import { getAuth, type DecodedIdToken } from "firebase-admin/auth";
import { getFirestore } from "firebase-admin/firestore";

const DEFAULT_ADMIN_EMAILS = ["imayur1588@outlook.com", "mayur.18@outlook.com"];

export class ApiAuthError extends Error {
  readonly status: number;
  constructor(message: string, status: 401 | 403 | 503 = 401) {
    super(message);
    this.status = status;
  }
}

function parseServiceAccount(): ServiceAccount | null {
  const raw = process.env.FIREBASE_SERVICE_ACCOUNT_JSON?.trim();
  if (raw) {
    try {
      const jsonStr = raw.startsWith("{")
        ? raw
        : Buffer.from(raw, "base64").toString("utf8");
      const parsed = JSON.parse(jsonStr) as ServiceAccount & {
        project_id?: string;
        client_email?: string;
        private_key?: string;
      };
      return {
        projectId: parsed.projectId ?? parsed.project_id,
        clientEmail: parsed.clientEmail ?? parsed.client_email,
        privateKey: (parsed.privateKey ?? parsed.private_key)?.replace(/\\n/g, "\n"),
      };
    } catch (err) {
      console.error("[firebase-admin] Failed to parse FIREBASE_SERVICE_ACCOUNT_JSON:", err);
      return null;
    }
  }

  const projectId = process.env.FIREBASE_PROJECT_ID?.trim();
  const clientEmail = process.env.FIREBASE_CLIENT_EMAIL?.trim();
  const privateKey = process.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, "\n");
  if (projectId && clientEmail && privateKey) {
    return { projectId, clientEmail, privateKey };
  }
  return null;
}

export function hasFirebaseAdminConfig(): boolean {
  return parseServiceAccount() !== null;
}

export function getAdminApp(): App {
  const existing = getApps();
  if (existing.length > 0) return existing[0];

  const serviceAccount = parseServiceAccount();
  if (!serviceAccount) {
    throw new ApiAuthError(
      "Server Firebase credentials are not configured yet (FIREBASE_SERVICE_ACCOUNT_JSON).",
      503,
    );
  }
  return initializeApp({ credential: cert(serviceAccount) });
}

export function getAdminAuth() {
  return getAuth(getAdminApp());
}

export function getAdminDb() {
  return getFirestore(getAdminApp());
}

export function getConfiguredAdminEmails(): string[] {
  const extra = (process.env.ADMIN_EMAILS ?? "")
    .split(",")
    .map((e) => e.trim().toLowerCase())
    .filter(Boolean);
  return Array.from(new Set([...DEFAULT_ADMIN_EMAILS, ...extra]));
}

export function isConfiguredAdminEmail(email?: string | null): boolean {
  if (!email) return false;
  return getConfiguredAdminEmails().includes(email.trim().toLowerCase());
}

/** Verifies the Firebase ID token from `Authorization: Bearer <token>`. */
export async function requireSignedInUser(req: Request): Promise<DecodedIdToken> {
  const header = req.headers.get("authorization") ?? "";
  const match = /^Bearer\s+(.+)$/i.exec(header);
  if (!match) {
    throw new ApiAuthError("Missing Authorization Bearer token.", 401);
  }
  try {
    return await getAdminAuth().verifyIdToken(match[1].trim());
  } catch (err) {
    if (err instanceof ApiAuthError) throw err;
    throw new ApiAuthError("Invalid or expired authentication token.", 401);
  }
}

/** Verifies Firebase ID token and ensures the user has Admin privileges. */
export async function requireAdminUser(req: Request): Promise<DecodedIdToken> {
  const token = await requireSignedInUser(req);
  if (token.email_verified !== false && isConfiguredAdminEmail(token.email)) {
    return token;
  }
  const snap = await getAdminDb().collection("users").doc(token.uid).get();
  if (snap.exists && snap.data()?.role === "admin") {
    return token;
  }
  throw new ApiAuthError("Admin access required.", 403);
}
