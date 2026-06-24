const KEY = "hmaai-progress-v1";
const OS_KEY = "hmaai-os";

const boxes = [...document.querySelectorAll(".step-check input")];
const counter = document.getElementById("count");
const totalEl = document.getElementById("total");
const bar = document.getElementById("bar");

totalEl.textContent = boxes.length;

function save() {
  const state = {};
  boxes.forEach((b) => (state[b.id] = b.checked));
  localStorage.setItem(KEY, JSON.stringify(state));
}

function refresh() {
  const done = boxes.filter((b) => b.checked).length;
  counter.textContent = done;
  bar.style.width = (done / boxes.length) * 100 + "%";
  document.body.classList.toggle("all-done", done === boxes.length);
}

function markStep(b) {
  b.closest(".step")?.classList.toggle("done", b.checked);
}

try {
  const saved = JSON.parse(localStorage.getItem(KEY) || "{}");
  boxes.forEach((b) => {
    if (saved[b.id]) b.checked = true;
    markStep(b);
  });
} catch (e) {}
refresh();

boxes.forEach((b) =>
  b.addEventListener("change", () => {
    markStep(b);
    save();
    refresh();
  })
);

/* OS toggle */
const osBtns = [...document.querySelectorAll(".os-btn")];
function setOS(os) {
  document.body.classList.toggle("win-mode", os === "win");
  osBtns.forEach((x) => x.setAttribute("aria-pressed", String(x.dataset.os === os)));
  localStorage.setItem(OS_KEY, os);
}
let os = localStorage.getItem(OS_KEY);
if (!os) os = /Win/i.test(navigator.userAgent) ? "win" : "mac";
setOS(os);
osBtns.forEach((x) => x.addEventListener("click", () => setOS(x.dataset.os)));
