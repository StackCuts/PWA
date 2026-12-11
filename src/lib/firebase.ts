import { getApp, getApps, initializeApp, type FirebaseApp } from "firebase/app";
import { getAuth, type Auth } from "firebase/auth";
import { getFirestore, type Firestore } from "firebase/firestore";

/**
 * Firebase Web config. These values are public identifiers by design (not secrets) —
 * access is protected by Firebase Auth + Firestore Security Rules, not by hiding this config.
 * Env vars override the defaults if you ever need a different project (e.g. staging).
 */
const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY ?? "AIzaSyBBvrynM0zjIqbeHovBY5Ceyt0LYkmDIrs",
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN ?? "abhyas3d.firebaseapp.com",
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID ?? "abhyas3d",
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET ?? "abhyas3d.firebasestorage.app",
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID ?? "216778075338",
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID ?? "1:216778075338:web:45fd34f506e41f33aa1833",
};

// Lazy getters: only call these from effects / event handlers (browser), never at module load,
// so static prerendering of pages never touches Firebase.
export function getFirebaseApp(): FirebaseApp {
  return getApps().length ? getApp() : initializeApp(firebaseConfig);
}

export function getFirebaseAuth(): Auth {
  return getAuth(getFirebaseApp());
}

export function getFirebaseDb(): Firestore {
  return getFirestore(getFirebaseApp());
}
