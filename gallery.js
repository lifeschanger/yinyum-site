const choices = document.querySelector(".choices");
const buttons = [...choices.querySelectorAll("button")];
const screens = [...document.querySelectorAll(".shots figure")];

function showScreen(index) {
  buttons.forEach((button, position) => {
    button.setAttribute("aria-pressed", String(position === index));
    screens[position].hidden = position !== index;
  });
}

buttons.forEach((button, index) => {
  button.addEventListener("click", () => showScreen(index));
});
showScreen(0);
choices.hidden = false;
