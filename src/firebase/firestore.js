import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
   apiKey: "AIzaSyBDM1wgvLLEtqSga0uzZU5qdyQZJ6mpkqY",
  authDomain: "restroapp-4361f.firebaseapp.com",
  projectId: "restroapp-4361f",
  storageBucket: "restroapp-4361f.firebasestorage.app",
  messagingSenderId: "644950451156",
  appId: "1:644950451156:web:8ed0c544adc61bf798ac41"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);

