const board = document.getElementById("gameBoard");
const movesText = document.getElementById("moves");

const emojis = ["🍎", "🍌", "🍇", "🍓", "🍉", "🍒", "🍍", "🥝"];
let cards = [...emojis, ...emojis]; // duplicar
let flippedCards = [];
let matchedCards = [];
let moves = 0;

shuffle(cards);
createBoard();

function shuffle(array) {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
}

function createBoard() {
  board.innerHTML = "";
  cards.forEach((emoji, index) => {
    const card = document.createElement("div");
    card.classList.add("card");
    card.dataset.index = index;
    card.textContent = "?";

    card.addEventListener("click", () => flipCard(card, emoji));

    board.appendChild(card);
  });
}

function flipCard(card, emoji) {
  if (flippedCards.length === 2 || matchedCards.includes(card)) return;

  card.textContent = emoji;
  flippedCards.push({ card, emoji });

  if (flippedCards.length === 2) {
    moves++;
    movesText.textContent = `Movimientos: ${moves}`;

    const [first, second] = flippedCards;
    if (first.emoji === second.emoji) {
      matchedCards.push(first.card, second.card);
      flippedCards = [];

      if (matchedCards.length === cards.length) {
        setTimeout(() => alert("¡Ganaste! 🎉"), 200);
      }
    } else {
      setTimeout(() => {
        first.card.textContent = "?";
        second.card.textContent = "?";
        flippedCards = [];
      }, 700);
    }
  }
}
