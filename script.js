const questions = [
  {
    question: "What does HTML stand for?",
    options: ["Hyper Text Markup Language", "High Text Markdown Language", "Hyperloop Machine Language", "Hyperlink Tool Markup Language"],
    answer: "Hyper Text Markup Language"
  },
  {
    question: "Which one is a programming language?",
    options: ["HTML", "CSS", "JavaScript", "HTTP"],
    answer: "JavaScript"
  },
  {
    question: "CSS stands for?",
    options: ["Cascade Style Sheet", "Cascading Style Sheets", "Color Style Sheets", "Control Style Sheet"],
    answer: "Cascading Style Sheets"
  }
];

let currentIndex = 0;
let score = 0;

const questionEl = document.getElementById('question');
const optionsEl = document.getElementById('options');
const nextBtn = document.getElementById('next-btn');
const resultBox = document.getElementById('result-box');
const scoreEl = document.getElementById('score');
const questionBox = document.getElementById('question-box');

function showQuestion() {
  const q = questions[currentIndex];
  questionEl.textContent = q.question;
  optionsEl.innerHTML = "";
  q.options.forEach(option => {
    const div = document.createElement("div");
    div.textContent = option;
    div.classList.add("option");
    div.onclick = () => {
      if (option === q.answer) {
        score++;
      }
      currentIndex++;
      if (currentIndex < questions.length) {
        showQuestion();
      } else {
        showResult();
      }
    };
    optionsEl.appendChild(div);
  });
}

function showResult() {
  questionBox.classList.add("hidden");
  resultBox.classList.remove("hidden");
  scoreEl.textContent = `${score} / ${questions.length}`;
}

function restartQuiz() {
  currentIndex = 0;
  score = 0;
  questionBox.classList.remove("hidden");
  resultBox.classList.add("hidden");
  showQuestion();
}

nextBtn.onclick = () => {
  alert("Please select an option to continue.");
};

showQuestion();
