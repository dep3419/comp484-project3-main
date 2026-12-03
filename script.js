const testWrapper = document.querySelector(".test-wrapper");
const testArea = document.querySelector("#test-area");
const originParagraph = document.querySelector("#origin-text p");
const resetButton = document.querySelector("#reset");
const theTimer = document.querySelector(".timer");

const wpmDisplay = document.querySelector("#wpm");
const errorDisplay = document.querySelector("#errors");
const scoreList = document.querySelector("#score-list");

let timer = [0, 0, 0];
let interval;
let timerRunning = false;
let testFinished = false;

let errors = 0;
let previousErrorState = false;

const paragraphs = [
    "JavaScript allows developers to create interactive web applications with dynamic content and responsive user experiences.",

    "Learning web development requires practice with HTML CSS and JavaScript to build modern responsive websites.",

    "Typing speed improves with repetition consistency and careful attention to accuracy during practice sessions.",

    "Programming combines creativity and logic to solve problems efficiently through well designed algorithms.",

    "The Document Object Model allows JavaScript to access modify and update webpage content dynamically."
];

let originText = "";

/* Random Paragraph */

function loadRandomParagraph() {

    const randomIndex =
        Math.floor(Math.random() * paragraphs.length);

    originText = paragraphs[randomIndex];

    originParagraph.textContent = originText;
}

/* Leading Zero */

function leadingZero(time) {

    if (time <= 9) {
        return "0" + time;
    }

    return time;
}

/* Timer */

function runTimer() {

    timer[2]++;

    timer[0] = Math.floor((timer[2] / 100) / 60);

    timer[1] = Math.floor(
        (timer[2] / 100) -
        (timer[0] * 60)
    );

    let hundredths =
        timer[2] -
        (timer[1] * 100) -
        (timer[0] * 6000);

    theTimer.textContent =
        leadingZero(timer[0]) + ":" +
        leadingZero(timer[1]) + ":" +
        leadingZero(hundredths);

    updateWPM();
}

/* Start Timer */

function start() {

    if (!timerRunning &&
        testArea.value.length > 0) {

        timerRunning = true;

        interval =
            setInterval(runTimer, 10);
    }
}

/* WPM */

function updateWPM() {

    const totalSeconds = timer[2] / 100;

    if (totalSeconds <= 0) return;

    const characters =
        testArea.value.length;

    const wpm =
        ((characters / 5) /
            (totalSeconds / 60));

    wpmDisplay.textContent =
        Math.round(wpm);
}

/* Save Scores */

function saveScore()
 {

    let scores =
        JSON.parse(
            localStorage.getItem(
                "typingScores"
            )
        ) || [];

    scores.push(timer[2]);

    scores.sort((a, b) => a - b);

    scores = scores.slice(0, 3);

    localStorage.setItem(
        "typingScores",
        JSON.stringify(scores)
    );

    displayScores();
}

/* Display Scores */

function displayScores() {

    const scores =
        JSON.parse(
            localStorage.getItem(
                "typingScores"
            )
        ) || [];

    scoreList.innerHTML = "";

    scores.forEach(score => {

        const minutes =
            Math.floor(score / 6000);

        const seconds =
            Math.floor(
                (score % 6000) / 100
            );

        const hundredths =
            score % 100;

        const li =
            document.createElement("li");

        li.textContent =
            `${leadingZero(minutes)}:` +
            `${leadingZero(seconds)}:` +
            `${leadingZero(hundredths)}`;

        scoreList.appendChild(li);
    });
}

/* Compare Text */

function spellCheck() {

    const textEntered =
        testArea.value;

    const textMatch =
        originText.substring(
            0,
            textEntered.length
        );
/* Topic 12 Visual State Machine */ 
    if (textEntered === originText &&
        !testFinished) {

        testFinished = true;

        clearInterval(interval);

        timerRunning = false;

        testWrapper.style.borderColor =
            "green";

        saveScore();
    } else {

        if (textEntered === textMatch) {

            testWrapper.style.borderColor =
                "blue";

            previousErrorState = false;

        } else {

            testWrapper.style.borderColor =
                "red";

            if (!previousErrorState) {

                errors++;

                errorDisplay.textContent =
                    errors;

                previousErrorState = true;
            }
        }
    }
}

/* Reset */

function reset() {

    clearInterval(interval);

    timer = [0, 0, 0];

    timerRunning = false;

    testFinished = false;

    errors = 0;

    previousErrorState = false;

    theTimer.textContent =
        "00:00:00";

    testArea.value = "";

    testWrapper.style.borderColor =
        "grey";

    errorDisplay.textContent = 0;

    wpmDisplay.textContent = 0;

    loadRandomParagraph();

    testArea.focus();
}

/* Initial Load */

loadRandomParagraph();
displayScores();

/* Event Listeners */

testArea.addEventListener(
    "input",
    start,
    false
);

testArea.addEventListener(
    "input",
    spellCheck,
    false
);

resetButton.addEventListener(
    "click",
    reset,
    false
);