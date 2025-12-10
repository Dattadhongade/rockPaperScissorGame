let container = document.querySelector(".container");
let weaponBox = document.querySelector(".weapon-box");
let playerChoice = document.querySelector(".player-choices");
let weapons = weaponBox.querySelectorAll(".weapons div");
let player = playerChoice.querySelector(".player-choice img")
let computer = playerChoice.querySelector(".computer-choice img")
let computerChoices = ["rock", "paper", "scissors"];

let resultBox = container.querySelector(".result-box");
let resultText = resultBox.querySelector("h3");
let playAgainBtn = resultBox.querySelector("button");

let wonValue = document.querySelector("#won")
let lostValue = document.querySelector("#lost")
let drawValue = document.querySelector("#draw")
let won = 0;
let lost = 0;
let draw = 0;


let outcomes = {
    RockRock: "Draw",
    RockPaper: "Computer",
    RockScissors: "You",
    PaperPaper: "Draw",
    PaperRock: "You",
    PaperScissors: "Computer",
    ScissorsScissors: "Draw",
    ScissorsRock: "Computer",
    ScissorsPaper: "You"
};

// add addEventListener to weapon choice 
for (let i = 0; i < weapons.length; i++) {
    weapons[i].addEventListener("click", (e) => {
        player.src = "images/rock.png";
        computer.src = "images/rock.png";

        // console.log(e.target);
        // hide the weapon box and show the player choice
        weaponBox.style.display = "none";
        playerChoice.style.display = "block";

        // add delay for showing player choice 
        setTimeout(() => {
            playerChoice.classList.add("active");
        }, 1000);

        setTimeout(() => {
            let playerChoices = playerChoice.querySelectorAll("div");
            for (let i = 0; i < playerChoices.length; i++) {
                playerChoices[i].style.animationPlayState = "paused";
            }

            player.src = e.target.src;

            // Random computer choice
            let randomComputerChoice = computerChoices[Math.floor(Math.random() * computerChoices.length)];
            computer.src = `images/${randomComputerChoice}.png`;
            // Normalize choices (Rock, Paper, Scissors)
            let format = (x) => x.charAt(0).toUpperCase() + x.slice(1).toLowerCase();

            let UserChoice = format(e.target.parentElement.className);
            let ComputerChoice = format(randomComputerChoice);

            let outcomeValue = outcomes[UserChoice + ComputerChoice];

            showResult(outcomeValue, UserChoice, ComputerChoice);
        }, 3000);


    })
}

// created a arrow function to show the result of game
let showResult = (result, UserChoice, ComputerChoice) => {
    // console.log(result);

    container.style.height = "500px";
    resultBox.style.display = "block";

    if (result === "You") {
        won++;
        wonValue.innerHTML = won;
        resultText.innerHTML = `Congrats, You Won! &#x1F389; ${UserChoice} beats ${ComputerChoice}.`;
    } else if (result === "Computer") {
        lost++;
        lostValue.innerHTML = lost;
        resultText.innerHTML = `You Lost! ${ComputerChoice} beats ${UserChoice}.`;
    } else {
        draw++;
        drawValue.innerHTML = draw;
        resultText.innerHTML = `Match Draw! You both chose ${UserChoice}. `;
    }
};

// Click play again btn to play agin the game.
playAgainBtn.addEventListener("click", () => {
    // reset the display to play again 
    container.style.height = "400px";
    playerChoice.classList.remove("active");
    weaponBox.style.display = "block";
    playerChoice.style.display = "none";
    resultBox.style.display = "none";


    // continue the animation again
    let playerChoices = playerChoice.querySelectorAll("div");
    for (let i = 0; i < playerChoices.length; i++) {
        playerChoices[i].style.animationPlayState = "running";
    }
})