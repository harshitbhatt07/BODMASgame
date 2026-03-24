let score = 0;

const questions = [
  { q: "2 + 3 × 4", ans: "mul" },
  { q: "10 - 2 × 3", ans: "mul" },
  { q: "20 ÷ 5 + 3", ans: "div" },
  { q: "8 + 6 ÷ 2", ans: "div" },
  { q: "15 - 3 + 2", ans: "add" }
];

let current = 0;

function loadQuestion() {
  document.getElementById("question").innerText = questions[current].q;
  document.getElementById("result").innerText = "";
}

function checkAnswer(choice) {
  if (choice === questions[current].ans) {
    document.getElementById("result").innerText = "✅ Correct!";
    score++;
  } else {
    document.getElementById("result").innerText = "❌ Wrong!";
  }

  document.getElementById("score").innerText = score;
}

function nextQuestion() {
  current++;

  if (current >= questions.length) {
    alert("Game Over! Your Score: " + score);
    current = 0;
    score = 0;
  }

  loadQuestion();
}

loadQuestion();