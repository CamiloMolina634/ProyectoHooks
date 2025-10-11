import { initializeApp } from "firebase/app";
import { getStorage } from "firebase/storage";
import {getFirestore, initializeFirestore} from 'firebase/firestore';


const firebaseConfig = {
  apiKey: "AIzaSyBvWYC6B2OC94s3l3XDhKD29qdEfaW28fs",
  authDomain: "perfiles-d2480.firebaseapp.com",
  projectId: "perfiles-d2480",
  storageBucket: "perfiles-d2480.firebasestorage.app",
  messagingSenderId: "426878242499",
  appId: "1:426878242499:web:118bbb277dccf2c0d91c76"
};

const app = initializeApp(firebaseConfig);
export const storage = getStorage(app);