
// Temporary four-digit PIN
// We will replace this with your special date.

const secretPIN = "2708";

// Store the numbers entered by Rahul
let enteredPIN = "";

// Add a number to the PIN
function addNumber(number) {

    if (enteredPIN.length < 4) {

        enteredPIN += number;

        updatePINDisplay();
    }
}

// Update the four PIN circles
function updatePINDisplay() {

    const dots = document.querySelectorAll(".pin-dot");

    dots.forEach((dot, index) => {

        if (index < enteredPIN.length) {
            dot.classList.add("filled");
        } else {
            dot.classList.remove("filled");
        }

    });

}

// Clear all numbers
function clearPIN() {

    enteredPIN = "";

    updatePINDisplay();

    document.getElementById("message").innerText = "";
}

// Delete the last number
function deleteNumber() {

    enteredPIN = enteredPIN.slice(0, -1);

    updatePINDisplay();
}

// Check the entered PIN
function checkPIN() {

    const message = document.getElementById("message");

    if (enteredPIN.length !== 4) {

        message.innerText = "Please enter all 4 digits 💗";

        return;
    }

    if (enteredPIN === secretPIN) {

        document.getElementById("pinScreen").style.display = "none";

        document.getElementById("welcomeScreen").style.display = "flex";
        // We'll connect the next birthday screen here.
        // For now, the first screen is complete.

    } else {

        message.innerText = "Oops! That's not the right date. Try again! 💕";

        enteredPIN = "";

        updatePINDisplay();

    }
}

function showNextSurprise() {
    document.getElementById("welcomeScreen").style.display = "none";
    document.getElementById("balloonScreen").style.display = "flex";
}

// Four hidden birthday messages
const balloonWords = [
    "Mr. Serious Face, My Cutest Smile 😂❤️",
    "My Favourite Food Partner 🍕🤭",
    "Sometimes Naughty, Always My Cutie 😜",
    "My Forever Favourite Human! 🥹💍"
];

let poppedBalloons = 0;

function popBalloon(index) {

    const balloons = document.querySelectorAll(".balloon");

    if (balloons[index].classList.contains("popped")) {
        return;
    }

    balloons[index].classList.add("popped");

    const message = document.getElementById("balloonMessage");

    message.classList.remove("pop-message");
    void message.offsetWidth;

    message.innerText = balloonWords[index];
    message.classList.add("pop-message");

    poppedBalloons++;

    document.getElementById("balloonProgress").innerText =
        poppedBalloons + " out of 4 balloons popped! 🎈";

    if (poppedBalloons === 4) {

        message.classList.remove("pop-message");
        void message.offsetWidth;

        message.innerText =
            "Too late! You're stuck with me forever! 😂❤️";

        message.classList.add("pop-message");

        document.getElementById("memoryButton").style.display = "inline-block";
    }
}
// Open the memories screen
function showMemories() {

    document.getElementById("balloonScreen").style.display = "none";

    document.getElementById("memoryScreen").style.display = "flex";

    window.scrollTo(0, 0);
}


// Temporary next surprise button
function showNextMemorySurprise() {

    alert("One more beautiful surprise is waiting for you, Rahul! ❤️");

}

// Open the birthday cake screen
function showNextMemorySurprise() {

    document.getElementById("memoryScreen").style.display = "none";

    document.getElementById("cakeScreen").style.display = "flex";

}

// Blow out the candle and show the final surprise
function blowCandle() {

    document.getElementById("flame").style.display = "none";

    document.getElementById("blowButton").style.display = "none";

    document.getElementById("cakeScreen").style.display = "none";

    document.getElementById("foreverSection").style.display = "flex";

}
// NO button runs away!

const noBtn = document.getElementById("noBtn");

noBtn.addEventListener("mouseover", moveNoButton);

noBtn.addEventListener("touchstart", function(e) {
    e.preventDefault();
    moveNoButton();
});

function moveNoButton() {

    noBtn.style.position = "fixed";

    const maxX = window.innerWidth - noBtn.offsetWidth - 20;
    const maxY = window.innerHeight - noBtn.offsetHeight - 20;

    const randomX = Math.max(10, Math.random() * maxX);
    const randomY = Math.max(10, Math.random() * maxY);

    noBtn.style.left = randomX + "px";
    noBtn.style.top = randomY + "px";
}
// When Rahul clicks YES
function sayYes() {
    document.getElementById("foreverMessage").style.display = "block";
    document.querySelector(".forever-buttons").style.display = "none";
}
