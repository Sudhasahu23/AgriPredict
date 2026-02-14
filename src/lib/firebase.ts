import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyD8VfGK_aJuDCMJqXHtmKnvIbShuWjsF8E",
  authDomain: "agripredict-1b9cb.firebaseapp.com",
  projectId: "agripredict-1b9cb",
  storageBucket: "agripredict-1b9cb.firebasestorage.app",
  messagingSenderId: "699801323303",
  appId: "1:699801323303:web:8fa1a5dec20d7a849ecb02",
  measurementId: "G-TKGB0DT4NE"
};

// Initialize Firebase
const app = getApps().length ? getApp() : initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
