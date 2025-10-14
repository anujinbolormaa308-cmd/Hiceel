let leftScore = 0;
let rightScore = 0;
const maxScore = 20;

const leftScoreEl = document.getElementById("leftScore");
const rightScoreEl = document.getElementById("rightScore");
const leftFill = document.getElementById("leftFill");
const rightFill = document.getElementById("rightFill");
const resetBtn = document.getElementById("resetBtn");
const winnerOverlay = document.getElementById("winnerOverlay");
const winnerText = document.getElementById("winnerText");
const closeWinner = document.getElementById("closeWinner");

const leftKeys = new Set(["w", "a", "s", "d"]);
const rightKeys = new Set(["i", "k", "j", "l"]);

let roundActive = true;

function updateUI() {
  leftScoreEl.innerText = leftScore;
  rightScoreEl.innerText = rightScore;
  leftFill.style.height = (leftScore / maxScore) * 100 + "%";
  rightFill.style.height = (rightScore / maxScore) * 100 + "%";
}

function showWinner(side) {
  winnerText.innerText = side === "left" ? "LEFT WINS!" : "RIGHT WINS!";
  winnerOverlay.classList.remove("hidden");
}

function awardPoint(side) {
  if (!roundActive) return;
  if (side === "left" && leftScore < maxScore) leftScore++;
  if (side === "right" && rightScore < maxScore) rightScore++;
  updateUI();
  roundActive = false;

  if (leftScore >= maxScore) {
    showWinner("left");
  } else if (rightScore >= maxScore) {
    showWinner("right");
  } else {
    setTimeout(() => {
      roundActive = true;
    }, 500);
  }
}

window.addEventListener("keydown", function (e) {
  const k = (e.key || "").toLowerCase();
  if (!k || k.length !== 1) return;

  if (leftKeys.has(k)) {
    awardPoint("left");
  } else if (rightKeys.has(k)) {
    awardPoint("right");
  } else {
  }
});

resetBtn.addEventListener("click", () => {
  leftScore = 0;
  rightScore = 0;
  roundActive = true;
  updateUI();
  winnerOverlay.classList.add("hidden");
});

closeWinner.addEventListener("click", () => {
  winnerOverlay.classList.add("hidden");
  leftScore = 0;
  rightScore = 0;
  updateUI();
  roundActive = true;
});

updateUI();
