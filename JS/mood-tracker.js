const moodForm = document.getElementById("moodForm");
const moodButtons = document.querySelectorAll(".mood-btn");
const moodNote = document.getElementById("moodNote");
const saveMoodBtn = document.getElementById("saveMoodBtn");
const moodList = document.getElementById("moodList");
const emptyMood = document.getElementById("emptyMood");
const searchMood = document.getElementById("searchMood");

const totalMoods = document.getElementById("totalMoods");
const happyCount = document.getElementById("happyCount");
const sadCount = document.getElementById("sadCount");
const calmCount = document.getElementById("calmCount");
const angryCount = document.getElementById("angryCount");
const anxiousCount = document.getElementById("anxiousCount");

const charCount = document.getElementById("charCount");
const moodTrend = document.getElementById("moodTrend");

const weeklyTotal = document.getElementById("weeklyTotal");
const weeklyHappy = document.getElementById("weeklyHappy");
const weeklySad = document.getElementById("weeklySad");
const weeklyCalm = document.getElementById("weeklyCalm");
const weeklyAngry = document.getElementById("weeklyAngry");
const weeklyAnxious = document.getElementById("weeklyAnxious");

const clearMoodsBtn = document.getElementById("clearMoodsBtn");

const exportMoodsBtn = document.getElementById("exportMoodsBtn");

const moodMonth = document.getElementById("moodMonth");
const calendarDays = document.getElementById("calendarDays");

const monthlyMoodSummary = document.getElementById("monthlyMoodSummary");

const moodChart = document.getElementById("moodChart");

let selectedMood = "";
let editingMood = null;


moodButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        selectedMood = button.dataset.mood;

        moodButtons.forEach(function(btn) {
            btn.classList.remove("active");
        });

        button.classList.add("active");

    });

});



let moods = JSON.parse(localStorage.getItem("mindMateMoods")) || [];

moodForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const note = moodNote.value.trim();

    if (selectedMood === "") {
        alert("Please select your mood!");
        return;
    }

    const newMood = {
        id: Date.now(),
        mood: selectedMood,
        note: note,
        date: new Date().toLocaleDateString()
    };

    
if (editingMood !== null) {

    const mood = moods.find(function(item) {
        return item.id === editingMood;
    });

    mood.mood = selectedMood;
    mood.note = note;
    mood.date = new Date().toLocaleDateString();

    editingMood = null;

    saveMoodBtn.textContent = "Save Mood";

} else {

    moods.push(newMood);

}

localStorage.setItem("mindMateMoods", JSON.stringify(moods));

displayMoods();

alert("Mood saved successfully!");

moodForm.reset();

selectedMood = "";

moodButtons.forEach(function(button) {
    button.classList.remove("active");
});


});



function displayMoods() {

    moodList.innerHTML = "";
const searchText = searchMood.value.toLowerCase();

const filteredMoods = moods.filter(function(item) {
    return item.mood.toLowerCase().includes(searchText);
});


filteredMoods.sort(function(a, b) {
    return b.id - a.id;
});



filteredMoods.forEach(function(item) {

        const moodCard = document.createElement("div");

        moodCard.classList.add("mood-card");

        moodCard.innerHTML = `
            <h3>${item.mood}</h3>
            <p>${item.note || "No note added"}</p>
            <small>${item.date}</small>

            <div class="mood-actions">
                <button class="edit-mood">Edit</button>
                <button class="delete-mood">Delete</button>
            </div>
        `;

        const editBtn = moodCard.querySelector(".edit-mood");

        editBtn.addEventListener("click", function() {

            selectedMood = item.mood;
            moodNote.value = item.note;

            moodButtons.forEach(function(button) {
                button.classList.toggle(
                    "active",
                    button.dataset.mood === item.mood
                );
            });

            editingMood = item.id;

            saveMoodBtn.textContent = "Update Mood";

            moodForm.scrollIntoView({ behavior: "smooth" });

        });

        const deleteBtn = moodCard.querySelector(".delete-mood");

deleteBtn.addEventListener("click", function() {

    const confirmDelete = confirm("Are you sure you want to delete this mood?");

    if (confirmDelete) {

        moods = moods.filter(function(mood) {
            return mood.id !== item.id;
        });

        localStorage.setItem("mindMateMoods", JSON.stringify(moods));

        displayMoods();
    }
});


        moodList.appendChild(moodCard);

    });

    emptyMood.style.display = moods.length === 0 ? "block" : "none";
updateMoodStats();
updateWeeklySummary();
displayMoodCalendar();

}


function displayMoodCalendar() {

    const selectedMonth = moodMonth.value;

    if (!selectedMonth) {
        calendarDays.innerHTML = "";
        return;
    }

    const [year, month] = selectedMonth.split("-").map(Number);

    const totalDays = new Date(year, month, 0).getDate();


    const monthlyMoods = moods.filter(function(item) {
    const moodDate = new Date(item.id);

    return moodDate.getFullYear() === year &&
           moodDate.getMonth() + 1 === month;
});

const moodCounts = {};

monthlyMoods.forEach(function(item) {
    moodCounts[item.mood] = (moodCounts[item.mood] || 0) + 1;
});


const moodNames = ["Happy", "Sad", "Calm", "Angry", "Anxious"];

const maxCount = Math.max(
    ...moodNames.map(function(mood) {
        return moodCounts[mood] || 0;
    }),
    1
);

moodChart.innerHTML = "";

moodNames.forEach(function(mood) {

    const count = moodCounts[mood] || 0;

    const row = document.createElement("div");
    row.classList.add("mood-chart-row");

    const label = document.createElement("span");
    label.textContent = mood;

    const bar = document.createElement("div");
    bar.classList.add("mood-chart-bar");

    const fill = document.createElement("div");
    fill.classList.add("mood-chart-fill");
    fill.style.width = `${(count / maxCount) * 100}%`;

    const number = document.createElement("span");
   const percentage = monthlyMoods.length > 0
    ? Math.round((count / monthlyMoods.length) * 100)
    : 0;

number.textContent = `${count} (${percentage}%)`;

fill.classList.add(`chart-${mood.toLowerCase()}`);
    bar.appendChild(fill);
    row.append(label, bar, number);

    moodChart.appendChild(row);
});


const topMood = Object.keys(moodCounts).sort(function(a, b) {
    return moodCounts[b] - moodCounts[a];
})[0];

monthlyMoodSummary.textContent =
    `Total Moods: ${monthlyMoods.length} | Most Selected Mood: ${topMood || "None"}`;


    const firstDay = new Date(year, month - 1, 1).getDay();

    calendarDays.innerHTML = "";

    const weekdays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

weekdays.forEach(function(day) {
    const dayName = document.createElement("div");
    dayName.classList.add("calendar-weekday");
    dayName.textContent = day;
    calendarDays.appendChild(dayName);
});

    // Empty spaces before first date
    for (let i = 0; i < firstDay; i++) {
        const emptyBox = document.createElement("div");
        emptyBox.classList.add("calendar-empty");
        calendarDays.appendChild(emptyBox);
    }

    // Display all dates
    for (let day = 1; day <= totalDays; day++) {

       const moodFound = moods.slice().reverse().find(function(item) {
    return item.date === new Date(year, month - 1, day).toLocaleDateString();
});

        const dayBox = document.createElement("div");

        const currentDate = new Date();

if (
    day === currentDate.getDate() &&
    month === currentDate.getMonth() + 1 &&
    year === currentDate.getFullYear()
) {
    dayBox.classList.add("today-date");
}

        dayBox.classList.add("calendar-day");

        dayBox.innerHTML = `
            <strong>${day}</strong>
            <span>${moodFound ? moodFound.mood : "-"}</span>
        `;
        dayBox.addEventListener("click", function() {

    if (moodFound) {
        alert(
            "Mood: " + moodFound.mood +
            "\nNote: " + (moodFound.note || "No note added")
        );
    } else {
        alert("No mood recorded on this date.");
    }

});
        if (moodFound) {
    dayBox.classList.add(`mood-${moodFound.mood.toLowerCase()}`);
}
        calendarDays.appendChild(dayBox);
    }
}
moodMonth.addEventListener("change", displayMoodCalendar);



function updateMoodStats() {

    totalMoods.textContent = moods.length;

    happyCount.textContent = moods.filter(m => m.mood === "Happy").length;

    sadCount.textContent = moods.filter(m => m.mood === "Sad").length;

    calmCount.textContent = moods.filter(m => m.mood === "Calm").length;

    angryCount.textContent = moods.filter(m => m.mood === "Angry").length;

    anxiousCount.textContent = moods.filter(m => m.mood === "Anxious").length;

    if (moods.length === 0) {
    moodTrend.textContent = "No mood data available";
} else {

    const moodCounts = {};

    moods.forEach(function(item) {
        moodCounts[item.mood] = (moodCounts[item.mood] || 0) + 1;
    });

    const topMood = Object.keys(moodCounts).reduce(function(a, b) {
        return moodCounts[a] >= moodCounts[b] ? a : b;
    });

    moodTrend.textContent = `Your most selected mood is ${topMood}`;
}
}



function updateWeeklySummary() {

    const sevenDaysAgo = Date.now() - (7 * 24 * 60 * 60 * 1000);

    const weeklyMoods = moods.filter(function(item) {
        return item.id >= sevenDaysAgo;
    });

    weeklyTotal.textContent = `Total moods this week: ${weeklyMoods.length}`;

    weeklyHappy.textContent = "Happy: " +
        weeklyMoods.filter(item => item.mood === "Happy").length;

    weeklySad.textContent = "Sad: " +
        weeklyMoods.filter(item => item.mood === "Sad").length;

    weeklyCalm.textContent = "Calm: " +
        weeklyMoods.filter(item => item.mood === "Calm").length;

    weeklyAngry.textContent = "Angry: " +
        weeklyMoods.filter(item => item.mood === "Angry").length;

    weeklyAnxious.textContent = "Anxious: " +
        weeklyMoods.filter(item => item.mood === "Anxious").length;
}



searchMood.addEventListener("input", function() {
    displayMoods();
});

displayMoods();


moodNote.addEventListener("input", function() {
    charCount.textContent = `${moodNote.value.length}/200 characters`;
});


clearMoodsBtn.addEventListener("click", function() {

    if (moods.length === 0) {
        alert("No moods available to delete!");
        return;
    }

    const confirmClear = confirm(
        "Are you sure you want to delete all mood records?"
    );

    if (confirmClear) {

        moods = [];

        localStorage.removeItem("mindMateMoods");

        editingMood = null;
        selectedMood = "";

        moodForm.reset();

        moodButtons.forEach(function(button) {
            button.classList.remove("active");
        });

        saveMoodBtn.textContent = "Save Mood";

        displayMoods();

        alert("All moods deleted successfully!");
    }
});

exportMoodsBtn.addEventListener("click", function() {

    if (moods.length === 0) {
        alert("No mood records available to export!");
        return;
    }

    let csvContent = "Mood,Note,Date\n";

    moods.forEach(function(item) {

        const mood = `"${item.mood}"`;
        const note = `"${(item.note || "").replace(/"/g, '""')}"`;
        const date = `"${item.date}"`;

        csvContent += `${mood},${note},${date}\n`;
    });

    const blob = new Blob([csvContent], {
        type: "text/csv;charset=utf-8;"
    });

    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");

    link.href = url;
    link.download = "MindMate-Mood-History.csv";

    link.click();

    URL.revokeObjectURL(url);

    alert("Mood history exported successfully!");
});

const today = new Date();

moodMonth.value = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}`;

displayMoodCalendar();