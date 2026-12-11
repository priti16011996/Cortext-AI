// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: "cotextai-3a9ca.firebaseapp.com",
  projectId: "cotextai-3a9ca",
  storageBucket: "cotextai-3a9ca.firebasestorage.app",
  messagingSenderId: "259392334106",
  appId: "1:259392334106:web:5c20650aad2fe18537e4a3",
  measurementId: "G-BTXGJL4B6E",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
