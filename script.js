const heartsLayer = document.querySelector(".hearts");
const yesBtn = document.querySelector("#yes");
const noBtn = document.querySelector("#no");
const message = document.querySelector("#message");
const buttons = document.querySelector(".buttons");

const rand = (min, max) => Math.random() * (max - min) + min;
const clamp = (value, min, max) => Math.min(Math.max(value, min), max);
let noIsFloating = false;
let noPlaceholder = null;
const noPhrases = [
  "Are you sure?",
  "Really?",
  "Try again",
  "Think again",
  "One more time",
  "Give it a chance",
  "Not so fast",
  "Maybe yes?",
];
let noPhraseIndex = 0;

const createHeart = (options = {}) => {
  const heart = document.createElement("span");
  const size = options.size ?? rand(10, 18);
  heart.className = options.burst ? "heart burst" : "heart";
  heart.style.setProperty("--size", `${size}px`);
  heart.style.setProperty("--alpha", options.alpha ?? rand(0.4, 0.8));
  heart.style.left = `${options.x ?? rand(0, 100)}%`;
  heart.style.bottom = options.burst ? "50%" : `${rand(-20, 10)}vh`;
  heart.style.setProperty("--duration", `${options.duration ?? rand(10, 18)}s`);
  heart.style.setProperty("--delay", `${options.delay ?? rand(-8, 2)}s`);

  if (options.burst) {
    heart.style.setProperty("--dx", Math.floor(rand(-160, 160)));
    heart.style.setProperty("--dy", Math.floor(rand(-160, 160)));
    heart.style.left = `${options.x ?? 50}%`;
    heart.style.top = `${options.y ?? 50}%`;
    heart.addEventListener("animationend", () => heart.remove());
  }

  heartsLayer.appendChild(heart);
};

const seedHearts = () => {
  for (let i = 0; i < 26; i += 1) {
    createHeart();
  }
};

const burstHearts = (count) => {
  for (let i = 0; i < count; i += 1) {
    createHeart({ burst: true });
  }
};

const floatNoButton = () => {
  if (noIsFloating || !buttons) {
    return;
  }

  const rect = noBtn.getBoundingClientRect();
  noPlaceholder = document.createElement("span");
  noPlaceholder.className = "btn-placeholder";
  noPlaceholder.style.width = `${rect.width}px`;
  noPlaceholder.style.height = `${rect.height}px`;
  noPlaceholder.style.display = "inline-block";
  noPlaceholder.style.flex = "0 0 auto";
  noPlaceholder.setAttribute("aria-hidden", "true");

  buttons.insertBefore(noPlaceholder, noBtn);
  document.body.appendChild(noBtn);

  noBtn.style.position = "fixed";
  noBtn.style.left = `${rect.left}px`;
  noBtn.style.top = `${rect.top}px`;
  noBtn.style.margin = "0";
  noBtn.style.zIndex = "4";
  noBtn.classList.add("is-floating");

  noIsFloating = true;
};

const moveNo = () => {
  floatNoButton();
  const btnRect = noBtn.getBoundingClientRect();
  const padding = 16;
  const viewportWidth = window.visualViewport?.width ?? window.innerWidth;
  const viewportHeight = window.visualViewport?.height ?? window.innerHeight;
  const maxX = Math.max(padding, viewportWidth - btnRect.width - padding);
  const maxY = Math.max(padding, viewportHeight - btnRect.height - padding);

  const x = rand(padding, maxX);
  const y = rand(padding, maxY);

  noBtn.style.left = `${x}px`;
  noBtn.style.top = `${y}px`;
  noBtn.style.transform = `rotate(${rand(-10, 10).toFixed(1)}deg)`;
  noBtn.textContent = noPhrases[noPhraseIndex % noPhrases.length];
  noPhraseIndex += 1;

  requestAnimationFrame(() => {
    const rect = noBtn.getBoundingClientRect();
    const maxLeft = Math.max(padding, viewportWidth - rect.width - padding);
    const maxTop = Math.max(padding, viewportHeight - rect.height - padding);
    let left = parseFloat(noBtn.style.left) || rect.left;
    let top = parseFloat(noBtn.style.top) || rect.top;

    if (rect.left < padding) {
      left += padding - rect.left;
    }

    if (rect.right > viewportWidth - padding) {
      left -= rect.right - (viewportWidth - padding);
    }

    if (rect.top < padding) {
      top += padding - rect.top;
    }

    if (rect.bottom > viewportHeight - padding) {
      top -= rect.bottom - (viewportHeight - padding);
    }

    noBtn.style.left = `${clamp(left, padding, maxLeft)}px`;
    noBtn.style.top = `${clamp(top, padding, maxTop)}px`;
  });
};

const handleNo = (event) => {
  event.preventDefault();
  moveNo();
};

yesBtn.addEventListener("click", () => {
  message.classList.add("show");
  burstHearts(18);
});

noBtn.addEventListener("mouseenter", handleNo);
noBtn.addEventListener("click", handleNo);
noBtn.addEventListener("focus", handleNo);

seedHearts();
