"use strict";


/* ------------------------------
   Mobile navigation
------------------------------ */

const menuButton =
  document.getElementById("menuButton");

const mainNav =
  document.getElementById("mainNav");

if (menuButton && mainNav) {
  menuButton.addEventListener("click", () => {
    const menuIsOpen =
      mainNav.classList.toggle("open");

    menuButton.setAttribute(
      "aria-expanded",
      menuIsOpen
    );

    if (menuIsOpen) {
      menuButton.textContent = "Close";
    } else {
      menuButton.textContent = "Menu";
    }
  });

  mainNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      mainNav.classList.remove("open");

      menuButton.setAttribute(
        "aria-expanded",
        "false"
      );

      menuButton.textContent = "Menu";
    });
  });
}


/* ------------------------------
   Light and dark theme
------------------------------ */

const themeButton =
  document.getElementById("themeButton");

if (themeButton) {
  themeButton.addEventListener("click", () => {
    document.body.classList.toggle(
      "light-mode"
    );

    if (
      document.body.classList.contains(
        "light-mode"
      )
    ) {
      themeButton.textContent = "Dark Mode";
    } else {
      themeButton.textContent = "Light Mode";
    }
  });
}


/* ------------------------------
   Interactive hero galaxy
------------------------------ */

const heroGalaxy =
  document.getElementById("heroGalaxy");

if (heroGalaxy) {
  heroGalaxy.addEventListener(
    "mousemove",
    (event) => {
      const galaxyBounds =
        heroGalaxy.getBoundingClientRect();

      const mouseX =
        event.clientX - galaxyBounds.left;

      const mouseY =
        event.clientY - galaxyBounds.top;

      const centerX =
        galaxyBounds.width / 2;

      const centerY =
        galaxyBounds.height / 2;

      const rotateY =
        ((mouseX - centerX) / centerX) * 12;

      const rotateX =
        ((centerY - mouseY) / centerY) * 12;

      heroGalaxy.style.transform =
        `perspective(700px)
         rotateX(${rotateX}deg)
         rotateY(${rotateY}deg)
         rotateZ(-18deg)
         scale(1.05)`;
    }
  );

  heroGalaxy.addEventListener(
    "mouseleave",
    () => {
      heroGalaxy.style.transform =
        `perspective(700px)
         rotateX(0deg)
         rotateY(0deg)
         rotateZ(-18deg)
         scale(1)`;
    }
  );
}


/* ------------------------------
   Planet filters
------------------------------ */

const filterButtons =
  document.querySelectorAll(
    ".filter-button"
  );

const planetCards =
  document.querySelectorAll(".card");

const filterMessage =
  document.getElementById(
    "filterMessage"
  );

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const selectedFilter =
      button.dataset.filter;

    let visiblePlanets = 0;

    filterButtons.forEach(
      (filterButton) => {
        filterButton.classList.remove(
          "active"
        );
      }
    );

    button.classList.add("active");

    planetCards.forEach((card) => {
      const planetCategory =
        card.dataset.category;

      if (
        selectedFilter === "all" ||
        planetCategory === selectedFilter
      ) {
        card.classList.remove("hidden");

        visiblePlanets++;
      } else {
        card.classList.add("hidden");
      }
    });

    if (filterMessage) {
      if (selectedFilter === "all") {
        filterMessage.textContent =
          "Showing all 8 planets.";
      } else {
        filterMessage.textContent =
          `Showing ${visiblePlanets} planets in this category.`;
      }
    }
  });
});


/* ------------------------------
   Planet information modal
------------------------------ */

const planetModal =
  document.getElementById(
    "planetModal"
  );

const modalClose =
  document.getElementById(
    "modalClose"
  );

const planetName =
  document.getElementById(
    "planetName"
  );

const planetType =
  document.getElementById(
    "planetType"
  );

const planetInfo =
  document.getElementById(
    "planetInfo"
  );

const planetTemperature =
  document.getElementById(
    "planetTemperature"
  );

const planetMoons =
  document.getElementById(
    "planetMoons"
  );

const planetAtmosphere =
  document.getElementById(
    "planetAtmosphere"
  );

const planetButtons =
  document.querySelectorAll(
    ".planet-button"
  );

let lastFocusedButton = null;


/* Open the selected planet popup */

function openPlanetModal(button) {
  if (!planetModal) {
    return;
  }

  lastFocusedButton = button;

  planetModal.dataset.planet =
    button.dataset.name.toLowerCase();

  planetName.textContent =
    button.dataset.name;

  planetType.textContent =
    button.dataset.type;

  planetInfo.textContent =
    button.dataset.info;

  planetTemperature.textContent =
    button.dataset.temperature;

  planetMoons.textContent =
    button.dataset.moons;

  planetAtmosphere.textContent =
    button.dataset.atmosphere;

  planetModal.classList.add("open");

  planetModal.setAttribute(
    "aria-hidden",
    "false"
  );

  document.body.classList.add(
    "modal-open"
  );

  if (modalClose) {
    modalClose.focus();
  }
}


/* Close the planet popup */

function closePlanetModal() {
  if (!planetModal) {
    return;
  }

  planetModal.classList.remove("open");

  planetModal.setAttribute(
    "aria-hidden",
    "true"
  );

  document.body.classList.remove(
    "modal-open"
  );

  if (lastFocusedButton) {
    lastFocusedButton.focus();
  }
}


/* Open popups from planet buttons */

planetButtons.forEach((button) => {
  button.addEventListener("click", () => {
    openPlanetModal(button);
  });
});


/* Close with the X button */

if (modalClose) {
  modalClose.addEventListener(
    "click",
    closePlanetModal
  );
}


/* Close by clicking outside the popup */

if (planetModal) {
  planetModal.addEventListener(
    "click",
    (event) => {
      if (event.target === planetModal) {
        closePlanetModal();
      }
    }
  );
}


/* Close with the Escape key */

document.addEventListener(
  "keydown",
  (event) => {
    if (
      event.key === "Escape" &&
      planetModal &&
      planetModal.classList.contains(
        "open"
      )
    ) {
      closePlanetModal();
    }
  }
);


/* ------------------------------
   Interactive planet comparison
------------------------------ */

const comparisonPlanets = {
  mercury: {
    name: "Mercury",
    type: "Rocky Planet",
    diameter: "3,032 miles",
    temperature: "333°F daytime",
    moons: "0",
    year: "88 Earth days",
    fact:
      "Mercury races around the Sun faster than any other planet."
  },

  venus: {
    name: "Venus",
    type: "Rocky Planet",
    diameter: "7,521 miles",
    temperature: "867°F average",
    moons: "0",
    year: "225 Earth days",
    fact:
      "A day on Venus lasts longer than an entire Venusian year."
  },

  earth: {
    name: "Earth",
    type: "Rocky Planet",
    diameter: "7,918 miles",
    temperature: "59°F average",
    moons: "1",
    year: "365.25 days",
    fact:
      "Earth is the only known world with liquid surface oceans and life."
  },

  mars: {
    name: "Mars",
    type: "Rocky Planet",
    diameter: "4,212 miles",
    temperature: "-85°F average",
    moons: "2",
    year: "687 Earth days",
    fact:
      "Mars is home to Olympus Mons, the solar system's largest volcano."
  },

  jupiter: {
    name: "Jupiter",
    type: "Gas Giant",
    diameter: "86,881 miles",
    temperature: "-166°F average",
    moons: "More than 90",
    year: "11.86 Earth years",
    fact:
      "Jupiter is more than twice as massive as all the other planets combined."
  },

  saturn: {
    name: "Saturn",
    type: "Gas Giant",
    diameter: "72,367 miles",
    temperature: "-220°F average",
    moons: "More than 140",
    year: "29.45 Earth years",
    fact:
      "Saturn's spectacular rings contain countless pieces of ice and rock."
  },

  uranus: {
    name: "Uranus",
    type: "Ice Giant",
    diameter: "31,518 miles",
    temperature: "-320°F average",
    moons: "27",
    year: "84 Earth years",
    fact:
      "Uranus rotates almost completely on its side as it circles the Sun."
  },

  neptune: {
    name: "Neptune",
    type: "Ice Giant",
    diameter: "30,599 miles",
    temperature: "-330°F average",
    moons: "14",
    year: "165 Earth years",
    fact:
      "Neptune produces some of the fastest winds in the solar system."
  }
};


/* Comparison elements */

const firstPlanetSelect =
  document.getElementById(
    "firstPlanet"
  );

const secondPlanetSelect =
  document.getElementById(
    "secondPlanet"
  );

const compareButton =
  document.getElementById(
    "compareButton"
  );

const comparisonMessage =
  document.getElementById(
    "comparisonMessage"
  );

const comparisonResults =
  document.getElementById(
    "comparisonResults"
  );


/* Create planet statistic cards */

function createComparisonStats(planet) {
  return `
    <div class="comparison-stat">

      <span>Diameter</span>

      <strong>${planet.diameter}</strong>

    </div>


    <div class="comparison-stat">

      <span>Temperature</span>

      <strong>${planet.temperature}</strong>

    </div>


    <div class="comparison-stat">

      <span>Moons</span>

      <strong>${planet.moons}</strong>

    </div>


    <div class="comparison-stat">

      <span>Length of Year</span>

      <strong>${planet.year}</strong>

    </div>
  `;
}


/* Display a selected comparison planet */

function displayComparisonPlanet(
  position,
  planetKey
) {
  const planet =
    comparisonPlanets[planetKey];

  const visual =
    document.getElementById(
      `${position}PlanetVisual`
    );

  const type =
    document.getElementById(
      `${position}PlanetType`
    );

  const name =
    document.getElementById(
      `${position}PlanetName`
    );

  const stats =
    document.getElementById(
      `${position}PlanetStats`
    );

  const fact =
    document.getElementById(
      `${position}PlanetFact`
    );

  visual.className =
    `comparison-planet ${planetKey}`;

  visual.setAttribute(
    "aria-label",
    `Illustration of ${planet.name}`
  );

  type.textContent =
    planet.type;

  name.textContent =
    planet.name;

  stats.innerHTML =
    createComparisonStats(planet);

  fact.textContent =
    planet.fact;
}


/* Compare the selected planets */

function compareSelectedPlanets() {
  const firstPlanetKey =
    firstPlanetSelect.value;

  const secondPlanetKey =
    secondPlanetSelect.value;

  const comparisonCards =
    comparisonResults.querySelectorAll(
      ".comparison-card"
    );

  comparisonCards.forEach((card) => {
    card.classList.add("refreshing");
  });

  window.setTimeout(() => {
    displayComparisonPlanet(
      "first",
      firstPlanetKey
    );

    displayComparisonPlanet(
      "second",
      secondPlanetKey
    );

    comparisonCards.forEach((card) => {
      card.classList.remove(
        "refreshing"
      );
    });
  }, 180);

  if (
    firstPlanetKey === secondPlanetKey
  ) {
    comparisonMessage.textContent =
      `You selected ${comparisonPlanets[firstPlanetKey].name} twice. Choose a different second planet for a true matchup.`;
  } else {
    comparisonMessage.textContent =
      `${comparisonPlanets[firstPlanetKey].name} and ${comparisonPlanets[secondPlanetKey].name} are ready for comparison.`;
  }
}


/* Start the comparison */

if (
  firstPlanetSelect &&
  secondPlanetSelect &&
  compareButton &&
  comparisonMessage &&
  comparisonResults
) {
  compareButton.addEventListener(
    "click",
    compareSelectedPlanets
  );

  compareSelectedPlanets();
}


/* ------------------------------
   Space quiz questions
------------------------------ */

const quizQuestions = [
  {
    question:
      "Which planet is the largest in our solar system?",

    answers: [
      "Earth",
      "Saturn",
      "Jupiter",
      "Neptune"
    ],

    correctAnswer:
      "Jupiter",

    feedback:
      "Jupiter is the largest planet in our solar system."
  },

  {
    question:
      "Which planet is known as the Red Planet?",

    answers: [
      "Mars",
      "Venus",
      "Mercury",
      "Uranus"
    ],

    correctAnswer:
      "Mars",

    feedback:
      "Mars is known as the Red Planet because of iron minerals on its surface."
  },

  {
    question:
      "Which planet is the hottest in our solar system?",

    answers: [
      "Mercury",
      "Venus",
      "Earth",
      "Jupiter"
    ],

    correctAnswer:
      "Venus",

    feedback:
      "Venus is the hottest planet because its thick atmosphere traps heat."
  },

  {
    question:
      "Which planet rotates almost completely on its side?",

    answers: [
      "Saturn",
      "Neptune",
      "Uranus",
      "Mars"
    ],

    correctAnswer:
      "Uranus",

    feedback:
      "Uranus has an extreme tilt and rotates almost completely on its side."
  },

  {
    question:
      "Which planet is farthest from the Sun?",

    answers: [
      "Jupiter",
      "Neptune",
      "Saturn",
      "Earth"
    ],

    correctAnswer:
      "Neptune",

    feedback:
      "Neptune is the eighth and farthest planet from the Sun."
  }
];


/* ------------------------------
   Quiz elements and variables
------------------------------ */

const questionCounter =
  document.getElementById(
    "questionCounter"
  );

const scoreDisplay =
  document.getElementById(
    "score"
  );

const progressFill =
  document.getElementById(
    "progressFill"
  );

const quizQuestion =
  document.getElementById(
    "quizQuestion"
  );

const answerButtons =
  document.getElementById(
    "answerButtons"
  );

const quizFeedback =
  document.getElementById(
    "quizFeedback"
  );

const nextButton =
  document.getElementById(
    "nextButton"
  );

const restartButton =
  document.getElementById(
    "restartButton"
  );

let currentQuestionIndex = 0;
let score = 0;


/* ------------------------------
   Display quiz question
------------------------------ */

function displayQuestion() {
  const currentQuestion =
    quizQuestions[currentQuestionIndex];

  questionCounter.textContent =
    `Question ${currentQuestionIndex + 1} of ${quizQuestions.length}`;

  scoreDisplay.textContent = score;

  quizQuestion.textContent =
    currentQuestion.question;

  quizFeedback.textContent = "";

  answerButtons.innerHTML = "";

  progressFill.style.width =
    `${((currentQuestionIndex + 1) /
      quizQuestions.length) * 100}%`;

  nextButton.hidden = true;
  restartButton.hidden = true;

  currentQuestion.answers.forEach(
    (answer) => {
      const answerButton =
        document.createElement("button");

      answerButton.classList.add(
        "answer-button"
      );

      answerButton.type = "button";

      answerButton.textContent =
        answer;

      answerButton.addEventListener(
        "click",
        () => {
          checkAnswer(
            answerButton,
            answer
          );
        }
      );

      answerButtons.appendChild(
        answerButton
      );
    }
  );
}


/* ------------------------------
   Check quiz answer
------------------------------ */

function checkAnswer(
  selectedButton,
  selectedAnswer
) {
  const currentQuestion =
    quizQuestions[currentQuestionIndex];

  const allAnswerButtons =
    answerButtons.querySelectorAll(
      ".answer-button"
    );

  allAnswerButtons.forEach((button) => {
    button.disabled = true;

    if (
      button.textContent ===
      currentQuestion.correctAnswer
    ) {
      button.classList.add(
        "correct-answer"
      );
    }
  });

  if (
    selectedAnswer ===
    currentQuestion.correctAnswer
  ) {
    score++;

    scoreDisplay.textContent = score;

    quizFeedback.textContent =
      `Correct! ${currentQuestion.feedback}`;
  } else {
    selectedButton.classList.add(
      "incorrect-answer"
    );

    quizFeedback.textContent =
      `Not quite. ${currentQuestion.feedback}`;
  }

  if (
    currentQuestionIndex <
    quizQuestions.length - 1
  ) {
    nextButton.hidden = false;
  } else {
    finishQuiz();
  }
}


/* ------------------------------
   Finish quiz
------------------------------ */

function finishQuiz() {
  quizFeedback.textContent +=
    ` You completed the quiz with a score of ${score} out of ${quizQuestions.length}.`;

  restartButton.hidden = false;
}


/* Next question button */

if (nextButton) {
  nextButton.addEventListener(
    "click",
    () => {
      currentQuestionIndex++;

      displayQuestion();
    }
  );
}


/* Restart button */

if (restartButton) {
  restartButton.addEventListener(
    "click",
    () => {
      currentQuestionIndex = 0;
      score = 0;

      displayQuestion();
    }
  );
}


/* ------------------------------
   Start quiz
------------------------------ */

if (
  questionCounter &&
  scoreDisplay &&
  progressFill &&
  quizQuestion &&
  answerButtons &&
  quizFeedback &&
  nextButton &&
  restartButton
) {
  displayQuestion();
}