const habitInput = document.getElementById("habitInput");
const addHabitBtn = document.getElementById("addHabit");
const habitList = document.getElementById("habitList");

addHabitBtn.addEventListener("click", addHabit);

function addHabit() {
  const habitText = habitInput.value.trim();
  if (habitText === "") return;

  const li = document.createElement("li");
  li.textContent = habitText;

  li.addEventListener("click", () => {
    li.classList.toggle("completed");
  });

  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "❌";
  deleteBtn.addEventListener("click", () => {
    habitList.removeChild(li);
  });

  li.appendChild(deleteBtn);
  habitList.appendChild(li);

  habitInput.value = "";
}
