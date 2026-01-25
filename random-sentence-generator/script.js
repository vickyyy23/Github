const subjects = [
  "El gato",
  "Mi vecino",
  "Un programador",
  "La inteligencia artificial",
  "El perro"
];

const verbs = [
  "come",
  "programa",
  "rompió",
  "descubrió",
  "observa"
];

const complements = [
  "una pizza",
  "código JavaScript",
  "el sistema",
  "un secreto",
  "la computadora"
];

const sentenceEl = document.getElementById("sentence");
const generateBtn = document.getElementById("generate");

generateBtn.addEventListener("click", generateSentence);

function generateSentence() {
  const subject = randomItem(subjects);
  const verb = randomItem(verbs);
  const complement = randomItem(complements);

  sentenceEl.textContent = `${subject} ${verb} ${complement}.`;
}

function randomItem(array) {
  return array[Math.floor(Math.random() * array.length)];
}
