import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyA2Xjeyl5-41OYt2Cd59-XcucOgvv8UzyI",
  authDomain: "oneshot-8acac.firebaseapp.com",
  projectId: "oneshot-8acac",
  storageBucket: "oneshot-8acac.appspot.com",
  messagingSenderId: "270963319088",
  appId: "1:270963319088:web:4b387123313da53c3128f5"
};

// Protection contre double initialisation (Expo / Fast Refresh)
const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();

export const auth = getAuth(app);
export const db = getFirestore(app);
export default app;
