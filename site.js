// Connects buttons to the addresses in links.js.
for (const button of document.querySelectorAll("[data-link]")) {
  const url = LINKS[button.dataset.link];
  if (url) {
    button.href = url;
  } else {
    button.textContent += ": coming soon";
    button.classList.add("soon");
  }
}

// Squish the frog!
const frog = document.getElementById("frog");
frog.addEventListener("click", () => {
  frog.classList.remove("squish");
  void frog.offsetWidth; // restarts the animation
  frog.classList.add("squish");
});
