import { initializeApp } from "firebase/app";

const firebaseConfig = {
  apiKey: "TU_WKLEJ_API_KEY",
  authDomain: "twoj-projekt.firebaseapp.com",
  projectId: "twoj-projekt",
  storageBucket: "twoj-projekt.appspot.com",
  messagingSenderId: "NUMER",
  appId: "ID",
  measurementId: "G-XXXX"
};

export const app = initializeApp(firebaseConfig);
