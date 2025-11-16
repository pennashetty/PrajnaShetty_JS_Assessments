const questions = [
  {
    question: "What does JS stand for?",
    choices: ["JavaSource", "JavaScript", "JustScript", "JsonScript"],
    answer: "JavaScript"
  },
  {
    question: "Which symbol is used for single-line comments in JavaScript?",
    choices: ["//", "<!-- -->", "/* */", "#"],
    answer: "//"
  },
  {
    question: "Which company developed JavaScript?",
    choices: ["Google", "Microsoft", "Netscape", "Oracle"],
    answer: "Netscape"
  },
  {
    question: "Which keyword is used to declare a variable in JS?",
    choices: ["int", "var", "let", "const"],
    answer: "let"
  }
];

let index = 0;
let score = 0;

function loadQuestion() {
  if (index === questions.length) {
    showScore();
    return;
  }

  const q = questions[index];

  document.getElementById("question").innerHTML = q.question;

  // 🔥 Put text inside <span id="choiceX">
  document.getElementById("choice0").innerHTML = q.choices[0];
  document.getElementById("choice1").innerHTML = q.choices[1];
  document.getElementById("choice2").innerHTML = q.choices[2];
  document.getElementById("choice3").innerHTML = q.choices[3];

  document.getElementById("progress").innerHTML =
    `Question ${index + 1} of ${questions.length}`;
}

function checkAnswer(choiceIndex) {
  const selected = document.getElementById("choice" + choiceIndex).innerText;

  if (selected === questions[index].answer) {
    score++;
  }
  index++;
  loadQuestion();
}

// button click events
btn0.onclick = () => checkAnswer(0);
btn1.onclick = () => checkAnswer(1);
btn2.onclick = () => checkAnswer(2);
btn3.onclick = () => checkAnswer(3);

function showScore() {
  let percentage = ((score / questions.length) * 100).toFixed(2);

  document.getElementById("quiz").innerHTML = `
    <h1>Quiz Completed!</h1>
    <h2 id="score">Your Score: ${score} / ${questions.length}</h2>
    <h2 id="score">Percentage: ${percentage}%</h2>
  `;
}

// load the first question on start
loadQuestion();
