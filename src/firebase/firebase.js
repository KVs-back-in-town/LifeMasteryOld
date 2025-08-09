import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

// Your Firebase config
const firebaseConfig = {
  apiKey: "AIzaSyCMXfr0EwLZ9SpXOskt17HhQ3sq0O7SqJ0",
  authDomain: "lifemasteryold.firebaseapp.com",
  projectId: "lifemasteryold",
  storageBucket: "lifemasteryold.firebasestorage.app",
  messagingSenderId: "41041270666",
  appId: "1:41041270666:web:016d01fd1c7b297e58da73",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

export { auth, db };
