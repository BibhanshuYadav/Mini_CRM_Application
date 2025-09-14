// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBGJIKC_iPbVO2165M-u4UFqzqBEQuAKO0",
  authDomain: "crm-mern-stack-main-f952d.firebaseapp.com",
  projectId: "crm-mern-stack-main-f952d",
  storageBucket: "crm-mern-stack-main-f952d.firebasestorage.app",
  messagingSenderId: "96968119810",
  appId: "1:96968119810:web:ff3b56e7987dfcb278f91b",
  measurementId: "G-CQF9ZB6WMC"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);