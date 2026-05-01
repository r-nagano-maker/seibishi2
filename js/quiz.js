let currentQuestion = 0;
let wrongQuestions = [];
questions.sort(() => Math.random() - 0.5);

function loadQuestion() {

  const question =
    questions[currentQuestion];

  document.getElementById(
    "question-number"
  ).innerText =
    "第" + (currentQuestion + 1) + "問";

  document.getElementById(
    "question-text"
  ).innerText =
    question.question;

  const choicesArea =
    document.getElementById("choices");

  choicesArea.innerHTML = "";

  question.choices.forEach(
    (choice, index) => {

      choicesArea.innerHTML += `

        <button class="choice"
          onclick="checkAnswer(${index})">

          ${index + 1}. ${choice}

        </button>

      `;
    }
  );

  document.getElementById(
    "result"
  ).innerHTML = "";

  document.getElementById(
    "explanation"
  ).style.display = "none";
}

function checkAnswer(choice) {

  const question =
    questions[currentQuestion];

  const result =
    document.getElementById("result");

  const explanation =
    document.getElementById("explanation");

  const explanationText =
    document.getElementById(
      "explanation-text"
    );

  if (choice === question.answer) {

    result.innerHTML =
      "⭕ 正解！！";

    result.style.color = "green";

  } else {

wrongQuestions.push(question);
    result.innerHTML =
      "❌ 不正解<br>" +
      "正解は " +
      (question.answer + 1) +
      " 番";

    result.style.color = "red";
  }

  explanationText.innerText =
    question.explanation;

  explanation.style.display = "block";
}

function nextQuestion() {

  currentQuestion++;

  if (currentQuestion >= questions.length) {

    alert("全問題終了！");

    currentQuestion = 0;
  }

  loadQuestion();
}

window.onload = loadQuestion;

function startReviewMode() {

  if (wrongQuestions.length === 0) {

    alert(
      "間違えた問題はありません！"
    );

    return;
  }

  questions.length = 0;

  wrongQuestions.forEach(q => {
    questions.push(q);
  });

  currentQuestion = 0;

  wrongQuestions = [];

  loadQuestion();

  alert(
    "復習モード開始！"
  );
}