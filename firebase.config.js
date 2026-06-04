// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyD86gvpMCCTj5g2BD3FPwP4hmp7Zm0EIzI",
  authDomain: "programming-book-store-fb27f.firebaseapp.com",
  projectId: "programming-book-store-fb27f",
  storageBucket: "programming-book-store-fb27f.firebasestorage.app",
  messagingSenderId: "676488175851",
  appId: "1:676488175851:web:2310edb0ad46d5cd6cdeae"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
export default auth;
