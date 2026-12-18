
import { initializeApp } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-app.js";

import { getAuth } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-auth.js";

import { getFirestore } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyAjzqdzveJbHqoihg3laJcAOQVAWdlZ__c",
  authDomain: "vybora-a17a1.firebaseapp.com",
  projectId: "vybora-a17a1",
  storageBucket: "vybora-a17a1.firebasestorage.app",
  messagingSenderId: "928500810762",
  appId: "1:928500810762:web:df0d8af45f307add504bf3",
  measurementId: "G-P4FRQHPTL0"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
export default app;
