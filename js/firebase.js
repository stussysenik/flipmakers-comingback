// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
var firebaseConfig = {
    apiKey: "AIzaSyBgc6_L2q9S7ie0dGIIXTafM1gBg0EBhCU",
    authDomain: "flip-makers.firebaseapp.com",
    databaseURL: "https://flip-makers.firebaseio.com",
    projectId: "flip-makers",
    storageBucket: "flip-makers.appspot.com",
    messagingSenderId: "457954117411",
    appId: "1:457954117411:web:4c7e5593d3a19c16d1ae96",
    measurementId: "G-Y4THGW1CQK"
};
// Initialize Firebase
firebase.initializeApp(firebaseConfig);
firebase.analytics();
var db = firebase.firestore();



// const submitButton = document.getElementById('submit-button');
// const emailInput = document.getElementById('email-input').value;

$('#contact-form').submit(function (evt) {
    evt.preventDefault();

    db.collection("emails").add({
            email: $('#email-input').val()
        })
        .then(function (docRef) {
            alert("Thank you, let us know if you have any questions!");
            console.log("Document written with ID: ", docRef.id);
        })
        .catch(function (error) {
            console.error("Error adding document: ", error);
        });
})