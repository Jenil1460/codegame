// src/lib/firebase.ts
import { initializeApp } from "firebase/app";
import {
  getAuth,
  GoogleAuthProvider,
  signInWithPopup,
  signOut,
} from "firebase/auth";

// ✅ Replace with your Firebase project credentials
const firebaseConfig = {
  apiKey: 'AIzaSyD411_cHtbqgrkgZb5OAH66JBQWMwe_1Gk',
  authDomain: 'gamecode-222aa.firebaseapp.com',
  projectId: 'gamecode-222aa',
  storageBucket: 'gamecode-222aa.firebasestorage.app',
  messagingSenderId: '386019504703',
  appId: '1:386019504703:web:1c5035995b18b0a18dbe8a',
  measurementId: 'G-EQ7VD6LM6F',
  databaseURL: 'https://gamecode-222aa-default-rtdb.firebaseio.com',
};


// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Auth instance
const auth = getAuth(app);
const provider = new GoogleAuthProvider();

// Google Sign-In
export const signInWithGoogle = async () => {
  try {
    const result = await signInWithPopup(auth, provider);
    return result.user;
  } catch (error) {
    console.error("Google sign-in error:", error);
    throw error;
  }
};

// Sign Out
export const signOutUser = async () => {
  try {
    await signOut(auth);
  } catch (error) {
    console.error("Sign-out error:", error);
    throw error;
  }
};

export { auth };
