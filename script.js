const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const result = document.getElementById("result");
const heartBurst = document.getElementById("heartBurst");
const actions = document.querySelector(".actions");
const teddyPop = document.getElementById("teddyPop");

const sweetMessages = [
  "Yay! You just made my day 🧡",
  "You said yes! My heart is doing happy dances 💕",
  "Best. Valentine. Ever. 💖",
  "Swooning! Can't wait 🥰"
];

function getRandom(min, max) {
  return Math.random() * (max - min) + min;
}

function showResult() {
  const text = sweetMessages[Math.floor(Math.random() * sweetMessages.length)];
  result.querySelector(".result-text").textContent = text;
  result.hidden = false;
  teddyPop.classList.remove("show");
  void teddyPop.offsetWidth;
  teddyPop.classList.add("show");
  burstHearts(18);
}

function burstHearts(count) {
  const burstHeight = heartBurst.clientHeight || 400;

  for (let i = 0; i < count; i += 1) {
    const heart = document.createElement("span");
    heart.className = "heart";
    heart.textContent = "💖";

    const size = getRandom(0.9, 1.6);
    const left = getRandom(5, 95);
    const delay = getRandom(0, 0.8);
    const top = getRandom(burstHeight * 0.4, burstHeight * 0.95);

    heart.style.left = `${left}%`;
    heart.style.top = `${top}px`;
    heart.style.fontSize = `${size}rem`;
    heart.style.animationDelay = `${delay}s`;

    heartBurst.appendChild(heart);

    heart.addEventListener("animationend", () => {
      heart.remove();
    });
  }
}

function moveNoButton() {
  const actionsRect = actions.getBoundingClientRect();
  const btnRect = noBtn.getBoundingClientRect();

  const maxLeft = actionsRect.width - btnRect.width - 12;
  const maxTop = actionsRect.height - btnRect.height - 12;

  const nextLeft = getRandom(6, Math.max(6, maxLeft));
  const nextTop = getRandom(6, Math.max(6, maxTop));

  noBtn.style.position = "absolute";
  noBtn.style.left = `${nextLeft}px`;
  noBtn.style.top = `${nextTop}px`;
}

yesBtn.addEventListener("click", showResult);
noBtn.addEventListener("mouseenter", moveNoButton);
noBtn.addEventListener("touchstart", (event) => {
  event.preventDefault();
  moveNoButton();
});
noBtn.addEventListener("touchmove", (event) => {
  event.preventDefault();
  moveNoButton();
});
