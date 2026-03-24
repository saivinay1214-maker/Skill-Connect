import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyB2uTnTSBH3RXZlCakESV01ytC0Hw-iPKg",
  authDomain: "skill-connect-c060e.firebaseapp.com",
  projectId: "skill-connect-c060e",
  storageBucket: "skill-connect-c060e.firebasestorage.app",
  messagingSenderId: "403137432122",
  appId: "1:403137432122:web:6cc2cbb797dde642f74303",
  measurementId: "G-7MXNVY64MP"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase Authentication
export const auth = getAuth(app);

// Initialize Cloud Firestore
export const db = getFirestore(app);