// firebase-config.js - MODELO ACETECH
// Depois é só trocar esse bloco pelo Firebase do cliente

const firebaseConfig = {
  apiKey: "AIzaSyB-K4G_XGWxc1MK4a-LP-bg_5BT82GrnQ0",
  authDomain: "acetech-modelo.firebaseapp.com",
  projectId: "acetech-modelo",
  storageBucket: "acetech-modelo.firebasestorage.app",
  messagingSenderId: "1036527757223",
  appId: "1:1036527757223:web:9f80724b8f866c6e3a3862",
  measurementId: "G-ED1WL9D46D"
};

// Inicia o Firebase
firebase.initializeApp(firebaseConfig);
const db = firebase.firestore();
