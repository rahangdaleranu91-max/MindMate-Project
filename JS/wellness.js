const habitCheckboxes = document.querySelectorAll(".habitCheckbox");
const habitProgress = document.getElementById("habitProgress");
const habitProgressFill = document.getElementById("habitProgressFill");
const sleepScoreElement = document.getElementById("sleepScore");
const habitScoreElement = document.getElementById("habitScore");
const overallScoreElement = document.getElementById("overallScore");


// ==================================
// 2. LOAD SAVED HABITS
// ==================================

const savedHabits = JSON.parse(
    localStorage.getItem("wellnessHabits")
) || [];

habitCheckboxes.forEach(function(checkbox, index) {

    checkbox.checked = savedHabits[index] || false;

});


// ==================================
// 3. UPDATE HABIT PROGRESS
// ==================================

function updateHabitProgress() {

    const completed = document.querySelectorAll(
        ".habitCheckbox:checked"
    ).length;

    const total = habitCheckboxes.length;

    habitProgress.textContent =
        completed + " / " + total + " Habits Completed";
        const percentage = (completed / total) * 100;

habitProgressFill.style.width = percentage + "%";

}
// ==================================
// 8. DAILY WELLNESS SCORE
// ==================================

function updateWellnessScore() {

    // Habit Score
    const completedHabits = document.querySelectorAll(
        ".habitCheckbox:checked"
    ).length;

    const totalHabits = habitCheckboxes.length;

    const habitScore = (completedHabits / totalHabits) * 100;


    // Sleep Score
    const savedHours = localStorage.getItem("sleepHours");

const hours = sleepHours.value !== ""
    ? Number(sleepHours.value)
    : Number(savedHours);

    let sleepScore = 0;

    if (sleepHours.value !== "" || savedHours !== null) { 
        sleepScore = Math.max(
            0,
            100 - Math.abs(hours - 8) * 20
        );
    }


    // Overall Score
    const overallScore = (habitScore + sleepScore) / 2;


    // Display Scores
    sleepScoreElement.textContent =
        Math.round(sleepScore) + " / 100";

    habitScoreElement.textContent =
        Math.round(habitScore) + " / 100";

    overallScoreElement.textContent =
        Math.round(overallScore) + " / 100";
}


// ==================================
// 4. SAVE HABITS ON CHANGE
// ==================================

habitCheckboxes.forEach(function(checkbox) {

    checkbox.addEventListener("change", function() {

        updateHabitProgress();
        updateWellnessScore();

        const habits = Array.from(habitCheckboxes).map(function(item) {

            return item.checked;

        });

        localStorage.setItem(
            "wellnessHabits",
            JSON.stringify(habits)
        );

    });

});

updateHabitProgress();



// ==================================
// 5. SLEEP TRACKER ELEMENTS
// ==================================

const sleepForm = document.getElementById("sleepForm");
const sleepHours = document.getElementById("sleepHours");
const sleepMessage = document.getElementById("sleepMessage");
const selfCareTip = document.getElementById("selfCareTip");

const nextTipBtn = document.getElementById("nextTipBtn");

const tips = [
    "Drink enough water throughout the day. 💧",
    "Take a short walk every day. 🚶",
    "Get 7-9 hours of sleep. 😴",
    "Practice meditation for 10 minutes. 🧘",
    "Take breaks while studying. 📚",
    "Eat healthy and nutritious food. 🥗",
    "Spend some time with nature. 🌳"
];
let currentTipIndex = 0;

nextTipBtn.addEventListener("click", function() {
    currentTipIndex++;

    if (currentTipIndex >= tips.length) {
        currentTipIndex = 0;
    }

    selfCareTip.textContent = tips[currentTipIndex];
    localStorage.setItem("currentTipIndex", currentTipIndex);
});


const savedTipIndex = localStorage.getItem("currentTipIndex");

if (savedTipIndex !== null) {
    currentTipIndex = Number(savedTipIndex);
    selfCareTip.textContent = tips[currentTipIndex];
}
// ==================================
// 6. LOAD SAVED SLEEP HOURS
// ==================================

const savedSleep = localStorage.getItem("sleepHours");

if (savedSleep !== null) {

    sleepHours.value = savedSleep;

    const hours = Number(savedSleep);

if (hours < 7) {
    sleepMessage.textContent = "You need more sleep. Take care! 😴";
} else if (hours <= 9) {
    sleepMessage.textContent = "Great! You got healthy sleep. 😊";
} else {
    sleepMessage.textContent = "You slept more than usual. 🌿";
}

}
updateWellnessScore();




// ==================================
// 7. SAVE SLEEP HOURS
// ==================================

sleepForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const hours = Number(sleepHours.value);

    if (hours <= 0 || hours > 24) {

        sleepMessage.textContent =
            "Please enter hours between 0 and 24.";

        return;

    }

    localStorage.setItem("sleepHours", hours);
    if (hours < 7) {
    sleepMessage.textContent = "You need more sleep. Take care! 😴";
} else if (hours <= 9) {
    sleepMessage.textContent = "Great! You got healthy sleep. 😊";
} else {
    sleepMessage.textContent = "You slept more than usual. 🌿";
}


updateWellnessScore();
sleepHours.value = "";
document.getElementById("wellnessSummary").scrollIntoView({
    behavior: "smooth",
    block: "start"
});


});

