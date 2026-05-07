// Firebase Import
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";

import {
  getFirestore,
  collection,
  addDoc
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

// Firebase Config
const firebaseConfig = {
  apiKey: "AIzaSyBCjslc54zuluk-08O0yxea2EEpmTnxaS4",
  authDomain: "brototype-5b85c.firebaseapp.com",
  projectId: "brototype-5b85c",
  storageBucket: "brototype-5b85c.firebasestorage.app",
  messagingSenderId: "645212552432",
  appId: "1:645212552432:web:58bdff8de59407d6185635"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

const db = getFirestore(app);

// Contact Form
const contactForm = document.querySelector(".contact-form");

contactForm.addEventListener("submit", async (e) => {

  e.preventDefault();

  // Get Input Values
  const name = document.getElementById("name").value;

  const email = document.getElementById("email").value;

  const message = document.getElementById("message").value;

  try {

    // Save to Firebase
    await addDoc(collection(db, "messages"), {
      name,
      email,
      message
    });

    alert("Data Stored Successfully!");

    contactForm.reset();

  } catch (error) {

    console.log(error);

    alert("Error!");

  }

});