import admin from 'firebase-admin';
import { getFirestore } from 'firebase-admin/firestore';
import { getApps, initializeApp } from 'firebase-admin/app';

// Decode environment variable from Base64 to JSON
const serviceAccount = JSON.parse(
    Buffer.from(process.env.NEXT_PUBLIC_FIREBASE_CREDENTIALS_BASE64!, 'base64').toString('utf-8')
  );

// Initialize Firebase admin only if it hasn't been initialized yet
const appAdmin = !getApps().length
  ? initializeApp({ credential: admin.credential.cert(serviceAccount) })
  : getApps()[0];

// Export Firestore admin for use
export const db = getFirestore(appAdmin);
