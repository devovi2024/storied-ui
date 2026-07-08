// src/firebase.js
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: "AIzaSyBycjAIS1uwHtWS8woMddIIWjJuegge3Hk",
  authDomain: "blog-platform-83ade.firebaseapp.com",
  projectId: "blog-platform-83ade",
  storageBucket: "blog-platform-83ade.firebasestorage.app",
  messagingSenderId: "105795967332",
  appId: "1:105795967332:web:35df59d359828459870271"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize services
export const db = getFirestore(app);
export const auth = getAuth(app);
export const storage = getStorage(app);
export default app;