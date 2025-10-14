let leftScore = 0;
let rightScore = 0;
const maxScore = 10;

const leftScoreEl = document.getElementById("leftScore");
const rightScoreEl = document.getElementById("rightScore");
const leftFill = document.getElementById("leftFill");
const rightFill = document.getElementById("rightFill");
const resetBtn = document.getElementById("resetBtn");
const winnerBox = document.getElementById("winner");

let gameOver = false;

function updateUI() {
  leftScoreEl.innerText = leftScore;
  rightScoreEl.innerText = rightScore;
  leftFill.style.height = (leftScore / maxScore) * 100 + "%";
  rightFill.style.height = (rightScore / maxScore) * 100 + "%";

  if (leftScore === maxScore) {
    winnerBox.innerText = "LEFT WINS!";
    winnerBox.classList.remove("hidden");
    gameOver = true;
  }
  if (rightScore === maxScore) {
    winnerBox.innerText = "RIGHT WINS!";
    winnerBox.classList.remove("hidden");
    gameOver = true;
  }
}

function addPoint(side) {
  if (gameOver) return;
  if (side === "left" && leftScore < maxScore) {
    leftScore++;
  }
  if (side === "right" && rightScore < maxScore) {
    rightScore++;
  }
  updateUI();
}

resetBtn.addEventListener("click", () => {
  leftScore = 0;
  rightScore = 0;
  gameOver = false;
  winnerBox.classList.add("hidden");
  updateUI();
});

window.addEventListener("keydown", (e) => {
  const key = e.key.toLowerCase();

  if (["w", "a", "s", "d"].includes(key)) {
    addPoint("left");
  }
  if (["i", "j", "l", "k"].includes(key)) {
    addPoint("right");
  }
});

updateUI();
