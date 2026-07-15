//FIREBASE KONFIGURACIJA
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyD0Nu7zZ5LjBDNL75Myw5UH-Cw-WS3P-gw",
  authDomain: "fir-project-b2c78.firebaseapp.com",
  projectId: "fir-project-b2c78",
  storageBucket: "fir-project-b2c78.firebasestorage.app",
  messagingSenderId: "545645376671",
  appId: "1:545645376671:web:8ef69f859c8efc90131eaa",
  measurementId: "G-M5G9NR74NT"
};

//Pokretanje Firebase aplikacije
firebaseConfig.initialiteApp(firebaseConfig);

//Kreiranje firestore baze
const db = firebaseConfig.firestore();