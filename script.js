const questions = [
  { question: "What is the main cause of global warming?", answers: ["Deforestation","Greenhouse gases","Ocean currents","Solar flares"], correct: 1 },
  { question: "Which gas is most responsible for climate change?", answers: ["Oxygen","Nitrogen","Carbon dioxide","Hydrogen"], correct: 2 },
  { question: "What percentage of Earth is covered by water?", answers: ["50%","60%","71%","80%"], correct: 2 },
  { question: "Which layer protects from UV rays?", answers: ["Troposphere","Stratosphere","Mesosphere","Core"], correct: 1 },
  { question: "What is deforestation?", answers: ["Planting trees","Cutting forests","Saving wildlife","Water pollution"], correct: 1 },
  { question: "Which energy is renewable?", answers: ["Coal","Petroleum","Solar energy","Gas"], correct: 2 },
  { question: "Primary energy source of Earth?", answers: ["Moon","Sun","Wind","Ocean"], correct: 1 },
  { question: "Which is a greenhouse gas?", answers: ["Oxygen","Carbon dioxide","Helium","Neon"], correct: 1 },
  { question: "Plants make food by?", answers: ["Respiration","Photosynthesis","Digestion","Fermentation"], correct: 1 },
  { question: "Air pollution caused by?", answers: ["Trees","Factories","Rivers","Mountains"], correct: 1 },
  { question: "Recycling reduces?", answers: ["Waste","Oxygen","Sunlight","Rainfall"], correct: 0 },
  { question: "Tectonic plates cause?", answers: ["Flood","Earthquake","Drought","Cyclone"], correct: 1 },
  { question: "Outermost Earth layer?", answers: ["Mantle","Core","Crust","Lithosphere"], correct: 2 },
  { question: "Save water by?", answers: ["Leaving taps","Fixing leaks","Overusing","Ignoring"], correct: 1 },
  { question: "Biodiversity means?", answers: ["Variety of life","Only animals","Only plants","Only humans"], correct: 0 },
  { question: "Plants absorb?", answers: ["Oxygen","Carbon dioxide","Nitrogen","Hydrogen"], correct: 1 },
  { question: "Non-renewable source?", answers: ["Wind","Solar","Coal","Hydropower"], correct: 2 },
  { question: "Ozone depletion caused by?", answers: ["CFC gases","Oxygen","Rainwater","Sunlight"], correct: 0 },
  { question: "Reduce pollution by?", answers: ["Burn plastic","Public transport","Cut trees","More fuel"], correct: 1 },
  { question: "Climate change means?", answers: ["Short-term weather","Long-term climate change","Daily temp","Wind movement"], correct: 1 }
];

let index = 0, score = 0, time = 10, timer;

const questionEl = document.getElementById("question");
const answersEl = document.getElementById("answers");
const timerEl = document.getElementById("timer");
const progressEl = document.getElementById("progress");
const resultText = document.getElementById("result-text");
const nextBtn = document.getElementById("next");
const card = document.getElementById("card");

function loadQuestion() {
  answersEl.innerHTML = "";
  let q = questions[index];

  questionEl.innerText = q.question;
  progressEl.innerText = `Question ${index + 1}/${questions.length}`;

  document.getElementById("progress-fill").style.width =
    ((index / questions.length) * 100) + "%";

  q.answers.forEach((ans, i) => {
    let btn = document.createElement("button");
    btn.innerText = ans;
    btn.classList.add("answer");
    btn.onclick = () => checkAnswer(i);
    answersEl.appendChild(btn);
  });

  startTimer();
}

function startTimer() {
  clearInterval(timer);
  time = 10;
  timerEl.innerText = `Time: ${time}s`;

  timer = setInterval(() => {
    time--;
    timerEl.innerText = `Time: ${time}s`;
    if (time <= 0) {
      clearInterval(timer);
      showBack("⏰ Time's Up!");
    }
  }, 5000);
}

function checkAnswer(i) {
  clearInterval(timer);
  let correct = questions[index].correct;
  showBack(i === correct ? "✅ Correct!" : "❌ Wrong!");
  if (i === correct) score++;
}

function showBack(text) {
  resultText.innerText = text;
  card.classList.add("flip");
}

nextBtn.onclick = () => {
  card.classList.remove("flip");
  index++;
  if (index < questions.length) loadQuestion();
  else {
    document.querySelector(".quiz-container").innerHTML =
      `<h2>Score: ${score}/${questions.length}</h2>
       <button onclick="location.reload()">Restart</button>`;
  }
};


for (let i = 0; i < 80; i++) {
  let star = document.createElement("div");
  star.classList.add("star");
  star.style.left = Math.random() * 100 + "vw";
  star.style.top = Math.random() * 100 + "vh";
  document.querySelector(".stars").appendChild(star);
}

loadQuestion();