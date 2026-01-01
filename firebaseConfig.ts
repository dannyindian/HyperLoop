
import { initializeApp } from 'https://www.gstatic.com/firebasejs/10.8.0/firebase-app.js';
import { getAuth } from 'https://www.gstatic.com/firebasejs/10.8.0/firebase-auth.js';
import { 
  initializeFirestore, 
  persistentLocalCache, 
  persistentMultipleTabManager 
} from 'https://www.gstatic.com/firebasejs/10.8.0/firebase-firestore.js';

const firebaseConfig = {
  apiKey: "AIzaSyA4xTreGUlEAEArlOhEZKdKLBQp9L93OVo",
  authDomain: "hyperlooopdemo.firebaseapp.com",
  projectId: "hyperlooopdemo",
  storageBucket: "hyperlooopdemo.firebasestorage.app",
  messagingSenderId: "823244615988",
  appId: "1:823244615988:web:fd0855a54bfcaffa26b561"
};

const app = initializeApp(firebaseConfig);

// Initialize Auth
export const auth = getAuth(app);

// Initialize Firestore with enhanced resilience and offline persistence
export const db = initializeFirestore(app, {
  // Use long-polling to bypass WebSocket connectivity issues often seen in restrictive environments
  experimentalForceLongPolling: true,
  // Enable local persistence so the app works offline
  localCache: persistentLocalCache({
    tabManager: persistentMultipleTabManager()
  })
});
