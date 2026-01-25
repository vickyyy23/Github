const textInput = document.getElementById("text");
const resultText = document.getElementById("result");
const encryptBtn = document.getElementById("encrypt");
const decryptBtn = document.getElementById("decrypt");

const shift = 3; // desplazamiento del cifrado César

encryptBtn.addEventListener("click", () => {
  resultText.textContent = encrypt(textInput.value);
});

decryptBtn.addEventListener("click", () => {
  resultText.textContent = decrypt(textInput.value);
});

function encrypt(text) {
  return text.split("").map(char => shiftChar(char, shift)).join("");
}

function decrypt(text) {
  return text.split("").map(char => shiftChar(char, -shift)).join("");
}

function shiftChar(char, shift) {
  const code = char.charCodeAt(0);

  // letras mayúsculas
  if (code >= 65 && code <= 90) {
    return String.fromCharCode(((code - 65 + shift + 26) % 26) + 65);
  }

  // letras minúsculas
  if (code >= 97 && code <= 122) {
    return String.fromCharCode(((code - 97 + shift + 26) % 26) + 97);
  }

  return char; // otros caracteres
}
