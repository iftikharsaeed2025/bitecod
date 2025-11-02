// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCbQcxaDF2WGLovFXVJUeztU0ICL6EgoLE",
  authDomain: "bitecod-6b2e5.firebaseapp.com",
  projectId: "bitecod-6b2e5",
  storageBucket: "bitecod-6b2e5.appspot.com",
  messagingSenderId: "314168625895",
  appId: "1:314168625895:web:d03cc21f182e109c117042"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firestore
export const db = getFirestore(app);
