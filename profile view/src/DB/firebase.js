import { initializeApp } from "firebase/app";

const firebaseConfig = {
  apiKey: "AIzaSyAFmvTsYBSC_ukahiPQTj6PDUiBOxlbDtE",
  authDomain: "profile-viewer-5a5a4.firebaseapp.com",
  projectId: "profile-viewer-5a5a4",
  storageBucket: "profile-viewer-5a5a4.firebasestorage.app",
  messagingSenderId: "1070270040269",
  appId: "1:1070270040269:web:9f719e2b380aa2b7124184",
  databaseURL: "https://profile-viewer-5a5a4-default-rtdb.firebaseio.com",
};

const firebase = initializeApp(firebaseConfig);

export default firebase;
