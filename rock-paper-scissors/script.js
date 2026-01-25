const buttons = document.querySelectorAll("button");
const resultText = document.getElementById("result");
const scoreText = document.getElementById("score");

let playerScore = 0;
let cpuScore = 0;

const choices = ["piedra", "papel", "tijera"];

buttons.forEach(button => {
  button.addEventListener("click", () => {
    const playerChoice = button.dataset.choice;
    const cpuChoice = choices[Math.floor(Math.random() * 3)];

    const result = getResult(playerChoice, cpuChoice);
    resultText.textContent =
      `Elegiste ${playerChoice}, la máquina eligió ${cpuChoice}. ${result}`;

    updateScore(result);
  });
});

function getResult(player, cpu) {
  if (player === cpu) return "Empate 🤝";

  if (
    (player === "piedra" && cpu === "tijera") ||
    (player === "papel" && cpu === "piedra") ||
    (player === "tijera" && cpu === "papel")
  ) {
    return "¡Ganaste! 🎉";
  } else {
    return "Perdiste 😢";
  }
}

function updateScore(result) {
  if (result.includes("Ganaste")) playerScore++;
  if (result.includes("Perdiste")) cpuScore++;

  scoreText.textContent =
    `Jugador: ${playerScore} | Máquina: ${cpuScore}`;
}
