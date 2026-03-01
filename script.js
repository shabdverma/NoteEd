// Wait until page fully loads
document.addEventListener("DOMContentLoaded", function(){

const button = document.getElementById("enterBtn");

button.addEventListener("click", unlockWebsite);

});


function unlockWebsite(){

const nameInput =
document.getElementById("username");

const name = nameInput.value.trim();

if(name === ""){
alert("Please enter your name");
return;
}

/* Save name */
localStorage.setItem("studymateUser", name);

/* Remove blur */
document
.getElementById("website")
.classList.add("unlocked");

/* Hide overlay */
document
.getElementById("introOverlay")
.style.display = "none";

/* Greeting */
document
.getElementById("welcomeText")
.innerText =
`Hi, ${name} welcome to Studymate`
}