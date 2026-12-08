const choices = ["rock", "paper", "scissors"];

const playerDisplay = document.getElementById("playerDisplay");
const computerDisplay = document.getElementById("computerDisplay");
const resultDisplay = document.getElementById("resultDisplay");
const playerScoreDisplay = document.getElementById("playerScoreDisplay");
const computerScoreDisplay = document.getElementById("computerScoreDisplay");
let playerscore = 0;
let computerscore = 0;

function playgame(playerchoice){
    const computerchoice = choices[Math.floor(Math.random()*3)];
    let result = "";
    if(playerchoice === computerchoice){
        result = "Its a Tie 🙌"
    } else {
        switch(playerchoice){
            case "rock":
                result = (computerchoice === "scissors") ? "You win 😆" : "You lose 🤕";
                break;
            case "scissors":
                result = (computerchoice === "paper") ?  "You win 😆" : "You lose 🤕";
                break;
            case "paper":
                result = (computerchoice === "rock") ? "You win 😆" : "You lose 🤕";
        }
    }
    playerDisplay.textContent = `Player Choice: ${playerchoice}`;
    computerDisplay.textContent = `Computer Choice: ${computerchoice}`;
    resultDisplay.textContent = result;

    resultDisplay.classList.remove("greentext","redtext");

    switch(result){
        case "You win 😆":
        resultDisplay.classList.add("greentext");
        playerscore++;
        playerScoreDisplay.textContent = playerscore;
        break;
        case "You lose 🤕":
        resultDisplay.classList.add("redtext");
        computerscore++;
        computerScoreDisplay.textContent = computerscore;
        break;
    }
}