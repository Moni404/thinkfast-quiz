const questions = [
  {
    q: "What does HTML stand for?",
    options: [
      "Hyper Text Markup Language",
      "High Tech Machine Learning",
      "Home Tool Markup Language",
      "Hyper Transfer Machine Logic"
    ],
    answer: "Hyper Text Markup Language"
  },
  {
    q: "CSS is used for?",
    options: [
      "Database handling",
      "Styling web pages",
      "Programming logic",
      "Server communication"
    ],
    answer: "Styling web pages"
  },
  {
    q: "JavaScript runs in?",
    options: [
      "Browser",
      "Printer",
      "Database",
      "Compiler only"
    ],
    answer: "Browser"
  },
  {
    q: "DOM stands for?",
    options: [
      "Document Object Model",
      "Data Object Module",
      "Digital Output Mode",
      "Design Order Method"
    ],
    answer: "Document Object Model"
  }
];

let current = 0;
let score = 0;
let timer = 10;
let interval;

const questionEl = document.getElementById("question");
const optionsBox = document.getElementById("options");
const timerEl = document.getElementById("timer");
const progressBar = document.getElementById("progressBar");
const nextBtn = document.getElementById("nextBtn");
const scoreEl = document.getElementById("score");

function startTimer() {
  timer = 10;
  timerEl.textContent = "⏱ " + timer;

  interval = setInterval(() => {
    timer--;
    timerEl.textContent = "⏱ " + timer;

    if (timer === 0) {
      clearInterval(interval);
      autoNext();
    }
  }, 1000);
}

function loadQuestion() {
  clearInterval(interval);
  startTimer();

  let q = questions[current];
  questionEl.textContent = q.q;

  optionsBox.innerHTML = "";
  nextBtn.style.display = "none";

  q.options.forEach(opt => {
    const div = document.createElement("div");
    div.classList.add("option");
    div.textContent = opt;

    div.onclick = () => selectAnswer(div, opt, q.answer);

    optionsBox.appendChild(div);
  });

  updateProgress();
}

function selectAnswer(div, selected, correct) {
  clearInterval(interval);

  document.querySelectorAll(".option").forEach(opt => {
    opt.style.pointerEvents = "none";

    if (opt.textContent === correct) {
      opt.classList.add("correct");
    }
  });

  if (selected !== correct) {
    div.classList.add("wrong");
  } else {
    score++;
  }

  nextBtn.style.display = "block";
}

function autoNext() {
  next();
}

nextBtn.onclick = next;

function next() {
  current++;

  if (current < questions.length) {
    loadQuestion();
  } else {
    showResult();
  }
}

function updateProgress() {
  let percent = (current / questions.length) * 100;
  progressBar.style.width = percent + "%";
}

function showResult() {
  optionsBox.innerHTML = "";
  questionEl.textContent = "🎉 Quiz Completed!";
  timerEl.style.display = "none";
  nextBtn.style.display = "none";

  progressBar.style.width = "100%";

  scoreEl.textContent = `Your Score: ${score} / ${questions.length}`;
}

loadQuestion();