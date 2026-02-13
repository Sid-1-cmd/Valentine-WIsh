const lines = [
  "Initializing LoveOS v1.0...",
  "Loading memories...",
  "Syncing hearts...",
  "Compatibility check: PERFECT MATCH ❤️",
  "System ready."
];

const bootDiv = document.getElementById("boot");
let index = 0;

function typeLine() {
  if (index < lines.length) {
    const p = document.createElement("p");
    p.textContent = lines[index];
    bootDiv.appendChild(p);
    index++;
    setTimeout(typeLine, 700);
  } else {
    const hint = document.createElement("p");
    hint.textContent = "Press Enter to continue";
    hint.className = "blink";
    bootDiv.appendChild(hint);
  }
}

typeLine();

document.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    window.location.href = "desktop.html";
  }
});