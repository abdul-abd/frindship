// src/firebase.js
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyBUKUVfe-_SmOu-H8MNij7xAe7FyNr7i24",
  authDomain: "lavanya-53db7.firebaseapp.com",
  projectId: "lavanya-53db7",
  storageBucket: "lavanya-53db7.firebasestorage.app",
  messagingSenderId: "626381575327",
  appId: "1:626381575327:web:7b0f4bf41d8a0ccdc3feaa",
  measurementId: "G-7WHL4CRVZ8"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
