// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";

import {getDatabase} from "firebase/database";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAKBACeIONyKohGIe8UrHvToRJbq5_drwM",
  authDomain: "myshoppinglist-d5bfe.firebaseapp.com",
  databaseURL: "https://myshoppinglist-d5bfe-default-rtdb.europe-west1.firebasedatabase.app",
  projectId: "myshoppinglist-d5bfe",
  storageBucket: "myshoppinglist-d5bfe.firebasestorage.app",
  messagingSenderId: "722823466060",
  appId: "1:722823466060:web:18f23792f6812d2fe478e9"
};

// Initialize Firebase
export const app = initializeApp(firebaseConfig);

export const db = getDatabase(app);