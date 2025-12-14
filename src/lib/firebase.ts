// src/lib/firebase.ts
import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { getAuth } from 'firebase/auth';

// PEGA AQUÍ TU CONFIGURACIÓN DE FIREBASE
const firebaseConfig = {
  apiKey: "AIzaSyAEaKQCY9aoNDBnoz9UwD0bLy_VV5STYko",
  authDomain: "habits-tracker-app-db87b.firebaseapp.com",
  projectId: "habits-tracker-app-db87b",
  storageBucket: "habits-tracker-app-db87b.firebasestorage.app",
  messagingSenderId: "40315860284",
  appId: "1:40315860284:web:be48d4a25f6fd630441a39",
  measurementId: "G-64YMVEL80Z"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);