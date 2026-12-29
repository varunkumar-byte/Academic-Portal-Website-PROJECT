const button = document.getElementById("notesButton");
const message = document.getElementById("message");

function openPDF(file) {
    window.open(file, "_blank");
}

button.addEventListener("click", function () {
    message.textContent = "Your study notes section is ready!";
});

function signIn() {
    const email = document.querySelector(
        'input[placeholder="Email address"]'
    ).value.trim();

    const password = document.querySelector(
        'input[placeholder="Password"]'
    ).value;

    if (email === "V@run_LEGEND" && password === "22819607") {
        window.location.href = "Main.html";
        alert("Sign-in successful!");
    } else {
        alert("Invalid email ID or password.");
    } 
}