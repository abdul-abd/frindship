
// src/firebase.js
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAnalytics, logEvent as firebaseLogEvent } from "firebase/analytics";

// Your Firebase config
const firebaseConfig = {
  apiKey: "AIzaSyBUKUVfe-_SmOu-H8MNij7xAe7FyNr7i24",
  authDomain: "lavanya-53db7.firebaseapp.com",
  projectId: "lavanya-53db7",
  storageBucket: "lavanya-53db7.firebasestorage.app",
  messagingSenderId: "626381575327",
  appId: "1:626381575327:web:7b0f4bf41d8a0ccdc3feaa",
  measurementId: "G-7WHL4CRVZ8"
};
// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Firestore
export const db = getFirestore(app);

// Analytics
export const analytics = getAnalytics(app);

// Log event wrapper
export const logEvent = (analyticsInstance, eventName, params = {}) => {
  try {
    firebaseLogEvent(analyticsInstance, eventName, params);
  } catch (err) {
    console.warn("Analytics event failed:", err);
  }
};

