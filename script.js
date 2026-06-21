import { initializeApp }
from "https://www.gstatic.com/firebasejs/12.15.0/firebase-app.js";

import {
    getFirestore,
    collection,
    addDoc
}
from "https://www.gstatic.com/firebasejs/12.15.0/firebase-firestore.js";

const firebaseConfig = {
    apiKey: "AIzaSyDofChLMGisnpcPf4N83GjHNLkMgVJ1jgE",
    authDomain: "fatherletters.firebaseapp.com",
    projectId: "fatherletters",
    storageBucket: "fatherletters.firebasestorage.app",
    messagingSenderId: "209323734254",
    appId: "1:209323734254:web:992028cc250a7110b3afff"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

setInterval(() => {

    const heart = document.createElement("div");

    heart.classList.add("heart");

    heart.innerHTML = "❤️";

    heart.style.left =
        Math.random() * 100 + "vw";

    heart.style.fontSize =
        Math.random() * 20 + 20 + "px";

    document.body.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 6000);

}, 500);

const quotes = [
    "A father's love leaves footprints on our hearts.",
    "Sometimes heroes are called Dad.",
    "The first hand we ever held was his.",
    "A father is someone you look up to no matter how tall you grow.",
    "Some superheroes don't wear capes. They are called Dad."
];

const randomQuote =
    quotes[Math.floor(Math.random() * quotes.length)];

document.getElementById("quote").innerText =
    randomQuote;

document.getElementById("submitBtn")
.addEventListener("click", async () => {

    const name =
        document.getElementById("name").value;

    const anonymous =
        document.getElementById("anonymous").checked;

    const finalName =
        anonymous ? "Anonymous" : name;

    const letter =
        document.getElementById("letter").value;

    if (letter === "") {
        alert("Please write your letter.");
        return;
    }

    try {
        await addDoc(collection(db, "letters"), {
            name: finalName,
            letter: letter,
            anonymous: anonymous,
            date: new Date()
        });

        document.querySelector(".container").innerHTML = `
            <h1>❤️ Thank You ❤️</h1>

            <p style="font-size:20px; margin-top:20px;">
                Your words have found a place.
            </p>

            <p>
                Sometimes the things we never say become
                the most important.
            </p>

            <p style="margin-top:30px;">
                Happy Father's Day ❤️
            </p>
        `;

    } catch (error) {
        alert(error.message);
    }
     
});