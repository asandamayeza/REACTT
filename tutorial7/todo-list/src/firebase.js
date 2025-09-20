// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import {getDatabase} from "firebase/database";
import {getAuth} from "firebase/auth";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAZ79M1EUqEZEpYW7bTnCdck-rS_EBO6Vk",
  authDomain: "todo-list-9a720.firebaseapp.com",
  databaseURL: "https://todo-list-9a720-default-rtdb.firebaseio.com",
  projectId: "todo-list-9a720",
  storageBucket: "todo-list-9a720.firebasestorage.app",
  messagingSenderId: "935994549372",
  appId: "1:935994549372:web:33c9cf560a5eff220fd5f9",
  measurementId: "G-3JP15W2RYP"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const db = getDatabase(app);
export const auth = getAuth()