let time = 25 * 60; // 25 minutos en segundos
let timerInterval = null;

const timerDisplay = document.getElementById("timer");
const startBtn = document.getElementById("start");
const resetBtn = document.getElementById("reset");

startBtn.addEventListener("click", startTimer);
resetBtn.addEventListener("click", resetTimer);

function startTimer() {
  if (timerInterval) return;

  timerInterval = setInterval(() => {
    if (time <= 0) {
      clearInterval(timerInterval);
      timerInterval = null;
      alert("¡Tiempo terminado! 🛎️");
      return;
    }

    time--;
    updateDisplay();
  }, 1000);
}

function resetTimer() {
  clearInterval(timerInterval);
  timerInterval = null;
  time = 25 * 60;
  updateDisplay();
}

function updateDisplay() {
  const minutes = Math.floor(time / 60);
  const seconds = time % 60;
  timerDisplay.textContent =
    `${minutes}:${seconds.toString().padStart(2, "0")}`;
}
