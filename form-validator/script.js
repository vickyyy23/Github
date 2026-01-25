const form = document.getElementById("myForm");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const name = document.getElementById("name");
  const email = document.getElementById("email");
  const password = document.getElementById("password");

  let valid = true;

  if (name.value.trim() === "") {
    showError("nameError", "El nombre es obligatorio");
    valid = false;
  } else {
    showError("nameError", "");
  }

  if (!email.value.includes("@")) {
    showError("emailError", "Email no válido");
    valid = false;
  } else {
    showError("emailError", "");
  }

  if (password.value.length < 6) {
    showError("passwordError", "Mínimo 6 caracteres");
    valid = false;
  } else {
    showError("passwordError", "");
  }

  if (valid) {
    alert("Formulario enviado correctamente ✅");
    form.reset();
  }
});

function showError(id, message) {
  document.getElementById(id).textContent = message;
}
