const gameArea = document.getElementById("gameArea");
const scoreEl = document.getElementById("score");
const timeEl = document.getElementById("time");
const startBtn = document.getElementById("startBtn");

let score = 0;
let time = 30;
let gameInterval, pixelTimeout;

function randomPosition() {
  const x = Math.floor(Math.random() * (gameArea.clientWidth - 30));
  const y = Math.floor(Math.random() * (gameArea.clientHeight - 30));
  return { x, y };
}

function spawnPixel() {
  const pixel = document.createElement("div");
  pixel.classList.add("pixel");

  const { x, y } = randomPosition();
  pixel.style.left = `${x}px`;
  pixel.style.top = `${y}px`;

  pixel.addEventListener("click", () => {
    score++;
    scoreEl.textContent = score;
    pixel.remove();
    spawnPixel();
  });

  gameArea.innerHTML = "";
  gameArea.appendChild(pixel);
}

function startGame() {
  score = 0;
  time = 30;
  scoreEl.textContent = score;
  timeEl.textContent = time;
  startBtn.disabled = true;
  spawnPixel();

  gameInterval = setInterval(() => {
    time--;
    timeEl.textContent = time;
    if (time <= 0) {
      endGame();
    }
  }, 1000);
}

function endGame() {
  clearInterval(gameInterval);
  gameArea.innerHTML = "";
  startBtn.disabled = false;
  alert(`Game over! Your score: ${score}`);
}

startBtn.addEventListener("click", startGame);
