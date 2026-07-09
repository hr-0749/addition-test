const GAS_WEB_APP_URL = "https://script.google.com/macros/s/AKfycbxXt6NqvOcXIs9z_jFniFtDDoJKim7VonLheIsTgt_wpDMU2Nsm_pEm71lwQYNeWgDNJw/exec";

const questionSets = {
  none: [
    { a: 345, b: 421 },
    { a: 534, b: 263 },
    { a: 486, b: 259 },
    { a: 183, b: 568 },
    { a: 764, b: 458 },
    { a: 194, b: 967 },
    { a: 467, b: 689 },
    { a: 867, b: 757 },
    { a: 918, b: 457 },
    { a: 483, b: 867 }
  ],

  text: [
    { a: 345, b: 421 },
    { a: 534, b: 263 },
    { a: 486, b: 259 },
    { a: 183, b: 568 },
    { a: 764, b: 458 },
    { a: 194, b: 967 },
    { a: 467, b: 689 },
    { a: 867, b: 757 },
    { a: 918, b: 457 },
    { a: 483, b: 867 }
  ],

  bar: [
    { a: 345, b: 421 },
    { a: 534, b: 263 },
    { a: 486, b: 259 },
    { a: 183, b: 568 },
    { a: 764, b: 458 },
    { a: 194, b: 967 },
    { a: 467, b: 689 },
    { a: 867, b: 757 },
    { a: 918, b: 457 },
    { a: 483, b: 867 }
  ],

  both: [
    { a: 345, b: 421 },
    { a: 534, b: 263 },
    { a: 486, b: 259 },
    { a: 183, b: 568 },
    { a: 764, b: 458 },
    { a: 194, b: 967 },
    { a: 467, b: 689 },
    { a: 867, b: 757 },
    { a: 918, b: 457 },
    { a: 483, b: 867 }
  ],

  circle: [
    { a: 345, b: 421 },
    { a: 534, b: 263 },
    { a: 486, b: 259 },
    { a: 183, b: 568 },
    { a: 764, b: 458 },
    { a: 194, b: 967 },
    { a: 467, b: 689 },
    { a: 867, b: 757 },
    { a: 918, b: 457 },
    { a: 483, b: 867 }
  ],

  circleBoth: [
    { a: 345, b: 421 },
    { a: 534, b: 263 },
    { a: 486, b: 259 },
    { a: 183, b: 568 },
    { a: 764, b: 458 },
    { a: 194, b: 967 },
    { a: 467, b: 689 },
    { a: 867, b: 757 },
    { a: 918, b: 457 },
    { a: 483, b: 867 }
  ]
};

let questions = [];
let totalQuestions = 0;

let progressMode = "both";
let currentIndex = 0;
let startTime = null;
let results = [];
let participantName = "";
let currentQuestion = null;
let backspaceCount = 0;

const settingScreen = document.getElementById("settingScreen");
const startScreen = document.getElementById("startScreen");
const testScreen = document.getElementById("testScreen");

const nameInput = document.getElementById("nameInput");
const progressModeSelect = document.getElementById("progressModeSelect");
const goStartBtn = document.getElementById("goStartBtn");

const startBtn = document.getElementById("startBtn");

const progressText = document.getElementById("progressText");

const progressBarWrap = document.getElementById("progressBarWrap");
const progressBar = document.getElementById("progressBar");

const circleProgressWrap = document.getElementById("circleProgressWrap");
const circleFg = document.getElementById("circleFg");

const questionEl = document.getElementById("question");
const answerInput = document.getElementById("answerInput");
const nextBtn = document.getElementById("nextBtn");

const circleRadius = 45;
const circleLength = 2 * Math.PI * circleRadius;

function goToStartScreen() {
  participantName = nameInput.value.trim();

  if (participantName === "") {
    alert("名前を入力してください");
    return;
  }

  progressMode = progressModeSelect.value;

  settingScreen.style.display = "none";
  startScreen.style.display = "block";
}

function generateQuestion() {
  const q = questions[currentIndex];

  return {
    a: q.a,
    b: q.b,
    text: `${q.a} + ${q.b}`,
    correctAnswer: q.a + q.b
  };
}

function startTest() {
  questions = questionSets[progressMode];
  totalQuestions = questions.length;

  currentIndex = 0;
  results = [];

  startScreen.style.display = "none";
  testScreen.style.display = "block";

  showQuestion();
}

function showQuestion() {
  currentQuestion = generateQuestion();

  updateProgress();

  questionEl.textContent = currentQuestion.text;

  answerInput.value = "";
  answerInput.focus();

  backspaceCount = 0;
  startTime = performance.now();
}

function updateProgress() {
  const answeredCount = currentIndex;
  const percent = answeredCount / totalQuestions;

  progressText.textContent = `${answeredCount} / ${totalQuestions}`;
  progressBar.style.width = `${percent * 100}%`;

  circleFg.style.strokeDasharray = circleLength;
  circleFg.style.strokeDashoffset = circleLength * (1 - percent);

  progressText.style.display = "none";
  progressBarWrap.style.display = "none";
  circleProgressWrap.style.display = "none";

  if (progressMode === "text") {
    progressText.style.display = "block";
  } else if (progressMode === "bar") {
    progressBarWrap.style.display = "block";
  } else if (progressMode === "both") {
    progressText.style.display = "block";
    progressBarWrap.style.display = "block";
  } else if (progressMode === "circle") {
    circleProgressWrap.style.display = "block";
  } else if (progressMode === "circleBoth") {
    progressText.style.display = "block";
    circleProgressWrap.style.display = "block";
  }
}

function nextQuestion() {
  const userAnswer = answerInput.value.trim();

  if (userAnswer === "") {
    alert("答えを入力してください");
    return;
  }

  const endTime = performance.now();
  const elapsedTime = endTime - startTime;

  results.push({
    name: participantName,
    progressMode: progressMode,
    questionNumber: currentIndex + 1,
    a: currentQuestion.a,
    b: currentQuestion.b,
    correctAnswer: currentQuestion.correctAnswer,
    userAnswer: userAnswer,
    isCorrect: Number(userAnswer) === currentQuestion.correctAnswer,
    timeMs: Math.round(elapsedTime),
    timeSec: (elapsedTime / 1000).toFixed(3),
    backspaceCount: backspaceCount
  });

  currentIndex++;

  if (currentIndex < totalQuestions) {
    showQuestion();
  } else {
    finishTest();
  }
}

function finishTest() {
  sendResultsToSpreadsheet();
}

async function sendResultsToSpreadsheet() {
  const payload = {
    results: results
  };

  try {
    await fetch(GAS_WEB_APP_URL, {
      method: "POST",
      mode: "no-cors",
      headers: {
        "Content-Type": "text/plain;charset=utf-8"
      },
      body: JSON.stringify(payload)
    });

    alert("テスト終了。結果を送信しました。");

  } catch (error) {
    alert("送信に失敗しました。予備としてCSVを保存します。");
    downloadCSV();
  }
}

function downloadCSV() {
  let csv =
    "name,progressMode,questionNumber,a,b,correctAnswer,userAnswer,isCorrect,timeMs,timeSec,backspaceCount\n";

  results.forEach(r => {
    csv +=
      `${r.name},` +
      `${r.progressMode},` +
      `${r.questionNumber},` +
      `${r.a},` +
      `${r.b},` +
      `${r.correctAnswer},` +
      `${r.userAnswer},` +
      `${r.isCorrect},` +
      `${r.timeMs},` +
      `${r.timeSec},` +
      `${r.backspaceCount}\n`;
  });

  const blob = new Blob(
    ["\uFEFF" + csv],
    { type: "text/csv" }
  );

  const url = URL.createObjectURL(blob);

  const safeName = participantName.replace(/[\\/:*?"<>|]/g, "_");

  const a = document.createElement("a");
  a.href = url;
  a.download = `${safeName}_${progressMode}_test_results.csv`;
  a.click();

  URL.revokeObjectURL(url);
}

goStartBtn.addEventListener("click", goToStartScreen);

nameInput.addEventListener("keydown", event => {
  if (event.key === "Enter") {
    goToStartScreen();
  }
});

startBtn.addEventListener("click", startTest);

nextBtn.addEventListener("click", nextQuestion);

answerInput.addEventListener("keydown", event => {
  if (event.key === "Backspace") {
    backspaceCount++;
  }

  if (event.key === "Enter") {
    nextQuestion();
  }
});