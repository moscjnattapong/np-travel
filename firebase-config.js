// ===================================================
// NP TRAVEL - Firebase Configuration
// ===================================================
// วิธีตั้งค่า:
// 1. ไปที่ https://console.firebase.google.com/
// 2. สร้าง Project ใหม่ชื่อ "np-travel"
// 3. เปิด Authentication → Email/Password
// 4. เปิด Firestore Database → Start in test mode
// 5. เปิด Storage → Start in test mode
// 6. ไปที่ Project Settings → Web App → Copy config มาวางด้านล่าง

import { initializeApp } from 'https://www.gstatic.com/firebasejs/10.7.0/firebase-app.js';
import { getAuth } from 'https://www.gstatic.com/firebasejs/10.7.0/firebase-auth.js';
import { getFirestore } from 'https://www.gstatic.com/firebasejs/10.7.0/firebase-firestore.js';
import { getStorage } from 'https://www.gstatic.com/firebasejs/10.7.0/firebase-storage.js';

// ⚠️ แทนที่ค่าด้านล่างด้วย config จาก Firebase Console ของคุณ
const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_PROJECT.firebaseapp.com",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_PROJECT.appspot.com",
  messagingSenderId: "YOUR_SENDER_ID",
  appId: "YOUR_APP_ID"
};

const app  = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db   = getFirestore(app);
const storage = getStorage(app);

export { auth, db, storage };
