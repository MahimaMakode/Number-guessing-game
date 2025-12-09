
let randomNumber = Math.trunc(Math.random() * 100) + 1;
let count = 0;

const guessNumber = document.getElementById("guess");
const submitBtn = document.getElementById("submitBtn");
const resetBtn = document.getElementById("resetBtn");
const message = document.getElementById("message");
const stars = document.getElementById("stars");
const outputArea = document.getElementById("output-area");

guessNumber.addEventListener("input", () => {
    if (guessNumber.value.length > 3) {
        guessNumber.value = guessNumber.value.slice(0, 3);
    }
});

function rating(count) {
    if (count <= 3) {
        return "⭐⭐⭐⭐⭐"

    }
    if (count <= 6) {
        return "⭐⭐⭐⭐"
    }
    if (count <= 9) {
        return "⭐⭐⭐"

    }
    if (count <= 12) {
        return "⭐⭐⭐"
    }
    return "⭐"
}

function showMessage(text) {
    message.style.opacity = "0";
    setTimeout(() => {
        message.innerText = text;
        message.style.opacity = "1";
    }, 200);
}

submitBtn.addEventListener("click", () => {
    const guessInput = Number(guessNumber.value);
  

    if (guessNumber.value.trim() === "") {
      
         showMessage("👉 Please enter a number first 🤦‍♀️");
        outputArea.style.backgroundColor = "violet";
        return;

    }
    if (guessInput > 100) {
         showMessage("👉 Guess cannot be more than 100! 🚫");
        outputArea.style.backgroundColor = "orange";

        return;
    }
    if (guessInput < 0) {
    
        showMessage("👉 Negative numbers are not allowed! ❌");
        outputArea.style.backgroundColor = "red";
        return;
    }
    count++;

    if (guessInput === randomNumber) {

showMessage(`🎉✨Congratulations!✨
         👍 You guessed it right : ${randomNumber} 💫
         👉 Your rating ${rating(count)}
         💯 Attempts: ${count}`);

        outputArea.style.backgroundColor = "green";
    }
    else if (guessInput > randomNumber) {

       showMessage("👉📈 highest 👈"); 
        outputArea.style.backgroundColor = "blue";

    }
    else {
        showMessage("👉 📉lowest 👈");
        outputArea.style.backgroundColor = "purple";

    }




})



resetBtn.addEventListener("click", () => {
    randomNumber = Math.floor(Math.random() * 100) + 1;
    console.log(randomNumber);

    count = 0;
    message.innerText = "";
    guessNumber.value = "";
    stars.innerText = "";
    outputArea.style.backgroundColor = "";
    outputArea.style.transitionDuration = "";




})



