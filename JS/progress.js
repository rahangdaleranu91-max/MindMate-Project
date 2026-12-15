
// Study Progress Elements
const totalStudyPlans = document.getElementById("totalStudyPlans");
const completedStudyPlans = document.getElementById("completedStudyPlans");
const pendingStudyPlans = document.getElementById("pendingStudyPlans");

// Task Progress Elements
const totalTasks = document.getElementById("totalTasks");
const completedTasks = document.getElementById("completedTasks");
const pendingTasks = document.getElementById("pendingTasks");


const overallPercentage = document.getElementById("overallPercentage");
const overallProgressFill = document.getElementById("overallProgressFill");

  


// Get Study Plans from LocalStorage
let studyPlans = JSON.parse(localStorage.getItem("studyPlans")) || [];

// Get Tasks from LocalStorage
let tasks = JSON.parse(localStorage.getItem("mindmateTasks")) || [];




function updateStudyProgress() {

    const total = studyPlans.length;

    const completed = studyPlans.filter(function(plan) {
        return plan.isCompleted === true;
    }).length;

    const pending = total - completed;

    totalStudyPlans.textContent = total;
    completedStudyPlans.textContent = completed;
    pendingStudyPlans.textContent = pending;

}


function updateTaskProgress() {

    const total = tasks.length;

    const completed = tasks.filter(function(task) {
        return task.completed === true;
    }).length;

    const pending = total - completed;

    totalTasks.textContent = total;
    completedTasks.textContent = completed;
    pendingTasks.textContent = pending;

}



function updateOverallProgress() {

    const total = studyPlans.length + tasks.length;

    const completedStudy = studyPlans.filter(function(plan) {
        return plan.isCompleted === true;
    }).length;

    const completedTask = tasks.filter(function(task) {
        return task.completed === true;
    }).length;

    const totalCompleted = completedStudy + completedTask;

    const percentage = total === 0
        ? 0
        : Math.round((totalCompleted / total) * 100);

 
    overallPercentage.textContent = percentage + "%";
     overallProgressFill.style.width = percentage + "%";

}


const weeklyChart = document.getElementById("weeklyChart");

function updateWeeklyChart() {

    weeklyChart.innerHTML = "";

    const completedItems = [...studyPlans, ...tasks];

    for (let i = 6; i >= 0; i--) {

        const date = new Date();
        date.setDate(date.getDate() - i);

        const dateKey = date.toLocaleDateString("en-CA");

        const dayName = date.toLocaleDateString("en-US", {
            weekday: "short"
        });

        const count = completedItems.filter(function(item) {

            if (!item.completedAt) {
                return false;
            }

            const completedDate = new Date(item.completedAt)
                .toLocaleDateString("en-CA");

            return completedDate === dateKey;

        }).length;

        const day = document.createElement("div");
        day.className = "weekly-day";

        const label = document.createElement("span");
        label.textContent = dayName;

        const bar = document.createElement("div");
        bar.className = "weekly-bar";
        bar.style.height = Math.max(count * 20, 5) + "px";

        const value = document.createElement("span");
        value.textContent = count;

        day.appendChild(value);
        day.appendChild(bar);
        day.appendChild(label);

        weeklyChart.appendChild(day);
    }
    const weeklyTotal = document.getElementById("weeklyTotal");

const totalCompleted = completedItems.filter(function(item) {

    if (!item.completedAt) {
        return false;
    }

    const completedDate = new Date(item.completedAt);
    const today = new Date();

    const lastWeek = new Date();
    lastWeek.setDate(today.getDate() - 6);

    return completedDate >= new Date(lastWeek.setHours(0, 0, 0, 0)) &&
           completedDate <= today;

}).length;

weeklyTotal.textContent = "Total Completed: " + totalCompleted;
}




updateStudyProgress();
updateTaskProgress();
updateOverallProgress();
updateWeeklyChart();