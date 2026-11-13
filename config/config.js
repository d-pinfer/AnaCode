// Import the functions you need from the SDKs you need
import firebase from "firebase";
import 'firebase/database';
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDARtXJBElZTR-1F_XeFewxD70_zX9tbIM",
  authDomain: "anacode-2026.firebaseapp.com",
  databaseURL: "https://anacode-2026-default-rtdb.firebaseio.com",
  projectId: "anacode-2026",
  storageBucket: "anacode-2026.firebasestorage.app",
  messagingSenderId: "68306199429",
  appId: "1:68306199429:web:ca06ddde801bfa20c21aec"
};

// Initialize Firebase
if (!firebase.apps.length){
  firebase.initializeApp(firebaseConfig)
}

export default firebase