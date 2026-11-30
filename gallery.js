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

const viewer = document.querySelector("#viewer");
const viewerImage = viewer.querySelector("img");
const viewerTitle = document.querySelector("#viewer-title");

for (const link of document.querySelectorAll(".full-screen")) {
  link.addEventListener("click", (event) => {
    if (
      event.ctrlKey ||
      event.metaKey ||
      event.shiftKey ||
      event.altKey ||
      !viewer.showModal
    )
      return;
    event.preventDefault();
    const thumbnail = link.querySelector("img");
    viewerImage.src = link.href;
    viewerImage.alt = thumbnail.alt;
    viewerTitle.textContent =
      link.parentElement.querySelector("figcaption").innerText;
    link.focus({ preventScroll: true });
    viewer.showModal();
    viewer.querySelector(".viewer-image").scrollTop = 0;
  });
}
