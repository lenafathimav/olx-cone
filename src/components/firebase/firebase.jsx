
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";


const firebaseConfig = {
  apiKey: "AIzaSyDfeZQumgzK0o8PUWITwdzhACS-YvtHQvk",
  authDomain: "fir-283d0.firebaseapp.com",
  projectId: "fir-283d0",
  storageBucket: "fir-283d0.firebasestorage.app",
  messagingSenderId: "938555107348",
  appId: "1:938555107348:web:316024199041677b4d5f01",

};


const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
export const db = getFirestore(app);
export const storage = getStorage(app);
