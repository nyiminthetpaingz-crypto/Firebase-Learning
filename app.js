import {initializeApp} from "https://www.gstatic.com/firebasejs/13.5.1/firebase-app.js";
import {getFirestore, collection, addDoc, getDocs} from "https://www.gstatic.com/firebasejs/13.5.1/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyDX_Gr60o4tNY4w1Ma3m5kfLkWuubEZfRc",
  authDomain: "fir-learning-4abf7.firebaseapp.com",
  projectId: "fir-learning-4abf7",
  storageBucket: "fir-learning-4abf7.firebasestorage.app",
  messagingSenderId: "584783140376",
  appId: "1:584783140376:web:75035f1014eb0e700ad56d"
};

const app = initializeApp(firebaseConfig);

const db = getFirestore(app);

console.log(db);

const btn = document.getElementById("save-btn");
const nameInput = document.getElementById("name");
const ageInput = document.getElementById("Age");
const studentUl = document.getElementById("student-list");

btn.addEventListener("click",() => {
    const userData = {
        name: nameInput.value,
        age: parseInt(ageInput.value)
    };
    
    const usersCollectionRef = collection(db, "users");
    addDoc(usersCollectionRef, userData);

    nameInput.value = "";
    ageInput.value = "";
});

async function renderUsers() {
    const docs = await getDocs(collection(db, "users"));
    
    docs.forEach((doc) => {
        const userData = doc.data();
        studentUl.innerHTML += `<li>${userData.name} - ${userData.age}</li>`;
    });
}

renderUsers();