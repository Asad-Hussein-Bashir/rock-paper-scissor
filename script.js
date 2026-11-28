/**
 * This is a rock paper and scissor game I created for The Odin Project
 * Created By: Asad Bashir
 */

// set number of rounds to be played & scores
const NUMBER_OF_ROUNDS = 5;
let playerScore = 0;
let computerScore = 0;

// Dom elements
const buttons = document.querySelectorAll(".btn-container button");
const resetBtn = document.getElementById("reset");
const playerScoreEL = document.querySelector(".player-score");
const computerScoreEl = document.querySelector(".computer-score");
const roundDetails = document.querySelector(".round-details");

// setting dom text & eventListener's
playerScoreEL.textContent = `Player: ${playerScore}`;
computerScoreEl.textContent = `Cpu: ${computerScore}`;
resetBtn.addEventListener("click", () => restart());
buttons.forEach((button) => {
  button.addEventListener("click", () =>
    playRound(button.id, getComputerChoice()),
  );
});

// function is used to generate a move for the computer
function getComputerChoice() {
  const computerChoice = Math.floor(Math.random() * 3) + 1;

  switch (computerChoice) {
    case 1:
      return "rock";

    case 2:
      return "paper";

    case 3:
      return "scissor";
  }
}

function playRound(playerChoice, computerChoice) {
  if (playerChoice === computerChoice) {
    roundDetails.textContent = `Tie! ${playerChoice} doesn't beat ${computerChoice}`;
  } else if (
    (playerChoice === "rock" && computerChoice === "scissor") ||
    (playerChoice === "paper" && computerChoice === "rock") ||
    (playerChoice === "scissor" && computerChoice === "paper")
  ) {
    roundDetails.textContent = `You Win! ${playerChoice} beats ${computerChoice}`;
    playerScore++;
    playerScoreEL.textContent = `Player: ${playerScore}`;
  } else if (
    (computerChoice === "rock" && playerChoice === "scissor") ||
    (computerChoice === "paper" && playerChoice === "rock") ||
    (computerChoice === "scissor" && playerChoice === "paper")
  ) {
    roundDetails.textContent = `You Lose! ${computerChoice} beats ${playerChoice}`;
    computerScore++;
    computerScoreEl.textContent = `Cpu: ${computerScore}`;
  }

  if (playerScore === NUMBER_OF_ROUNDS) {
    roundDetails.textContent = "Congratulations You Won!";
    buttons.forEach((button) => {
      button.disabled = true;
    });
  } else if (computerScore === NUMBER_OF_ROUNDS) {
    roundDetails.textContent = "Unfortunately You have lost.";
    buttons.forEach((button) => {
      button.disabled = true;
    });
  }
}

// restars the game when the player either wins or losses.
function restart() {
  playerScore = 0;
  computerScore = 0;
  playerScoreEL.textContent = `Player: ${playerScore}`;
  computerScoreEl.textContent = `Cpu: ${computerScore}`;
  roundDetails.textContent = "Choose a move to begin. First to 5 wins!";

  buttons.forEach((button) => {
    button.disabled = false;
  });
}
