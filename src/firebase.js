import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: "AIzaSyAYfT3CcAhX53kCvC3e7RLl1Haw74T3hdQ",
  authDomain: "notebook-by-vijay.firebaseapp.com",
  projectId: "notebook-by-vijay",
  storageBucket: "notebook-by-vijay.firebasestorage.app", 
  appId: "1:446893367818:web:92072d3b6344b84d49f5f3", 
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);
export const storage = getStorage(app);