// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
 import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBDM1wgvLLEtqSga0uzZU5qdyQZJ6mpkqY",
  authDomain: "restroapp-4361f.firebaseapp.com",
  projectId: "restroapp-4361f",
  storageBucket: "restroapp-4361f.firebasestorage.app",
  messagingSenderId: "644950451156",
  appId: "1:644950451156:web:8ed0c544adc61bf798ac41"
};


// Initialize Firebase
const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
//export const db = getFirestore(app);

















// // src/firebase.js
// import { initializeApp } from "firebase/app";
// import { getAuth } from "firebase/auth";
// import { getFirestore } from "firebase/firestore";

// // Paste your config here ↓↓↓↓↓
// const firebaseConfig = {
//   apiKey: "YOUR_API_KEY",
//   authDomain: "your-app.firebaseapp.com",
//   projectId: "your-app-id",
//   storageBucket: "your-app.appspot.com",
//   messagingSenderId: "xxxxxxx",
//   appId: "xxxxxxxxxxxx",
// };

// // Initialize
// const app = initializeApp(firebaseConfig);

// // Services
// export const auth = getAuth(app);
// export const db = getFirestore(app);
