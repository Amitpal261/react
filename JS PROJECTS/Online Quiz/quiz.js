const quizData = [
  {
    question: "Which language is used for web development?",
    options: ["Python", "HTML", "C", "Java"],
    correct: 1
  },
  {
    question: "What does CSS stand for?",
    options: [
      "Computer Style Sheets",
      "Cascading Style Sheets",
      "Creative Style System",
      "Colorful Style Sheets"
    ],
    correct: 1
  },
  {
    question: "Which JavaScript keyword is used to declare a variable?",
    options: ["var", "int", "string", "float"],
    correct: 0
  },
  {
    question: "Which symbol is used for comments in JavaScript?",
    options: ["&!-- -->", "//", "#", "**"],
    correct: 1
  },
  {
    question: "Which HTML tag is used for the largest heading?",
    options: ["<h6>", "<h4>", "<h1>", "<head>"],
    correct: 2
  }
];

let next = document.querySelector(".nextbtn");
let back = document.querySelector(".previousbtn");
let currentIndex = 0;
let correctCount = 0;
let userAnswers = [];

renderQuestion(currentIndex);


back.addEventListener("click", () => {
  if (currentIndex > 0) {
    currentIndex--;
    renderQuestion(currentIndex);
  }
});


next.addEventListener("click", () => {
  const selectedOption = document.querySelector(
    `input[name="q${currentIndex}"]:checked`
  );

  if (!selectedOption) {
    alert("Please select an option");
    return;
  }


  userAnswers[currentIndex] = Number(selectedOption.value);
  console.log(userAnswers[currentIndex]);
  
  currentIndex++;

  if (currentIndex >= quizData.length) {
    correctCount = 0;
    userAnswers.forEach((ans, i) => {
      console.log(ans);
      
      if (ans === quizData[i].correct) {
        correctCount++;
      }
    });

    document.querySelector(".questions").innerHTML = `
      <h2>Quiz Finished</h2>
      <p>Score: ${correctCount}/${quizData.length}</p>
    `;
    next.disabled = true;
    back.disabled = true;
    return;
  }
  

  
  else if (currentIndex === quizData.length -1){
    next.innerHTML = "SUMBIT";
    next.style.backgroundColor = "green";

}
else if (currentIndex === quizData.length){
    next.remove();
    back.remove();

}


  renderQuestion(currentIndex);
});

function renderQuestion(index) {
  const q = quizData[index];
  const nextQuestion = document.createElement("div");
  nextQuestion.className = "questions";

  nextQuestion.innerHTML = `
    <p>${index + 1}: ${q.question}</p>

    <label>
      <input type="radio" name="q${index}" value="0"
        ${userAnswers[index] === 0 ? "checked" : ""}>
      ${q.options[0]}
    </label><br>

    <label>
      <input type="radio" name="q${index}" value="1"
        ${userAnswers[index] === 1 ? "checked" : ""}>
      ${q.options[1]}
    </label><br>

    <label>
      <input type="radio" name="q${index}" value="2"
        ${userAnswers[index] === 2 ? "checked" : ""}>
      ${q.options[2]}
    </label><br>

    <label>
      <input type="radio" name="q${index}" value="3"
        ${userAnswers[index] === 3 ? "checked" : ""}>
      ${q.options[3]}
    </label>
  `;

  document.querySelector(".questions").replaceWith(nextQuestion);
}


