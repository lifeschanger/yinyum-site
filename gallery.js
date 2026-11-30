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

const viewerScroll = viewer.querySelector(".viewer-image");
const zoomButton = document.querySelector("#viewer-zoom");

zoomButton.addEventListener("click", () => {
  const oldWidth = viewerImage.getBoundingClientRect().width;
  const centerX = viewerScroll.scrollLeft + viewerScroll.clientWidth / 2;
  const centerY = viewerScroll.scrollTop + viewerScroll.clientHeight / 2;
  const zoomed = viewer.classList.toggle("zoomed");
  zoomButton.setAttribute("aria-pressed", String(zoomed));
  const scale = viewerImage.getBoundingClientRect().width / oldWidth;
  viewerScroll.scrollTo(
    centerX * scale - viewerScroll.clientWidth / 2,
    centerY * scale - viewerScroll.clientHeight / 2,
  );
});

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
    viewer.classList.remove("zoomed");
    zoomButton.setAttribute("aria-pressed", "false");
    viewer.showModal();
    viewerScroll.scrollTo(0, 0);
  });
}
