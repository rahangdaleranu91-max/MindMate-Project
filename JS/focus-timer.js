const timer = document.getElementById("timer");

const startBtn = document.getElementById("startBtn");
const pauseBtn = document.getElementById("pauseBtn");
const resetBtn = document.getElementById("resetBtn");

const focusBtn = document.getElementById("focusBtn");
const shortBreakBtn = document.getElementById("shortBreakBtn");
const longBreakBtn = document.getElementById("longBreakBtn");

const sessionCount = document.getElementById("sessionCount");


let timeLeft = 25 * 60;
let timerInterval = null;
let currentMode = "focus";
let completedSessions = Number(localStorage.getItem("focusSessions")) || 0;

sessionCount.textContent = completedSessions;


function updateTimer() {

    const minutes = Math.floor(timeLeft / 60);
    const seconds = timeLeft % 60;

    timer.textContent =
        String(minutes).padStart(2, "0") + ":" +
        String(seconds).padStart(2, "0");

}

updateTimer();



function startTimer() {

    if (timerInterval !== null) {
        return;
    }

    timerInterval = setInterval(function() {

        if (timeLeft > 0) {

            timeLeft--;
            updateTimer();

        } else {

            clearInterval(timerInterval);
            timerInterval = null;

            if (currentMode === "focus") {

                completedSessions++;

                sessionCount.textContent = completedSessions;
                localStorage.setItem("focusSessions", completedSessions);

            }

            if (currentMode === "focus") {
    alert("Focus session completed! Time for a break.");
    changeMode("shortBreak");
}
else {
    alert("Break completed! Ready to focus again?");
    changeMode("focus");
}

        }

    }, 1000);

}



startBtn.addEventListener("click", startTimer);


function pauseTimer() {

    clearInterval(timerInterval);

    timerInterval = null;

}

pauseBtn.addEventListener("click", pauseTimer);


function resetTimer() {

    clearInterval(timerInterval);

    timerInterval = null;

    if (currentMode === "focus") {
        timeLeft = 25 * 60;
    } 
    else if (currentMode === "shortBreak") {
        timeLeft = 5 * 60;
    } 
    else {
        timeLeft = 15 * 60;
    }

    updateTimer();

}
resetBtn.addEventListener("click", resetTimer);

function changeMode(mode) {

    clearInterval(timerInterval);
    timerInterval = null;

    currentMode = mode;
    focusBtn.classList.toggle("active", mode === "focus");
shortBreakBtn.classList.toggle("active", mode === "shortBreak");
longBreakBtn.classList.toggle("active", mode === "longBreak");

    if (mode === "focus") {
        timeLeft = 25 * 60;
    }
    else if (mode === "shortBreak") {
        timeLeft = 5 * 60;
    }
    else {
        timeLeft = 15 * 60;
    }

    updateTimer();
}
focusBtn.addEventListener("click", function() {
    changeMode("focus");
});

shortBreakBtn.addEventListener("click", function() {
    changeMode("shortBreak");
});

longBreakBtn.addEventListener("click", function() {
    changeMode("longBreak");
});
