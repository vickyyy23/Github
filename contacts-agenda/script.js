const nameInput = document.getElementById("name");
const phoneInput = document.getElementById("phone");
const addBtn = document.getElementById("add");
const contactList = document.getElementById("contactList");

let contacts = JSON.parse(localStorage.getItem("contacts")) || [];

renderContacts();

addBtn.addEventListener("click", () => {
  const name = nameInput.value.trim();
  const phone = phoneInput.value.trim();

  if (!name || !phone) return;

  contacts.push({ name, phone });
  localStorage.setItem("contacts", JSON.stringify(contacts));

  nameInput.value = "";
  phoneInput.value = "";

  renderContacts();
});

function renderContacts() {
  contactList.innerHTML = "";

  contacts.forEach((contact, index) => {
    const li = document.createElement("li");
    li.textContent = `${contact.name} - ${contact.phone}`;

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Eliminar";
    deleteBtn.addEventListener("click", () => {
      contacts.splice(index, 1);
      localStorage.setItem("contacts", JSON.stringify(contacts));
      renderContacts();
    });

    li.appendChild(deleteBtn);
    contactList.appendChild(li);
  });
}
