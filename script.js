const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const messageInput = document.getElementById("message");
const form = document.querySelector("form");

form.addEventListener("submit", function (event) {
    event.preventDefault();

    if (nameInput.value.trim() === "") {
        alert("Please enter your name.");
        return;
    }

    if (emailInput.value.trim() === "") {
        alert("Please enter your email.");
        return;
    }

    if (!emailInput.value.includes("@")) {
        alert("Please enter a valid email address.");
        return;
    }

    if (messageInput.value.trim() === "") {
        alert("Please enter a message.");
        return;
    }

    alert("thanks! Your message has been sent.");
    form.reset();
});





