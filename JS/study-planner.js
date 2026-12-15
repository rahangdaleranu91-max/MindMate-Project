const studyForm=document.getElementById("studyForm");
const subjectInput=document.getElementById("subject");
const topicInput=document.getElementById("topic");
const studyDateInput=document.getElementById("studyDate");
const studyList = document.getElementById("studyList");
const totalPlans = document.getElementById("totalPlans");
const emptyMessage = document.getElementById("emptyMessage");
const completedPlans = document.getElementById("completedPlans");
const pendingPlans = document.getElementById("pendingPlans");
const progressFill = document.getElementById("progressFill");
const progressPercent = document.getElementById("progressPercent");
const showAll = document.getElementById("showAll");
const showCompleted = document.getElementById("showCompleted");
const showPending = document.getElementById("showPending");
const searchInput = document.getElementById("searchInput");
const clearSearch = document.getElementById("clearSearch");
const sortByDate = document.getElementById("sortByDate");
const clearAll = document.getElementById("clearAll");
const notification = document.getElementById("notification");
let editingPlan=null;
let currentFilter = "all";
let sortAscending = true;


function updateProgress() {
    const allPlans = studyList.querySelectorAll("li");

    const total = allPlans.length;
    emptyMessage.style.display = total === 0 ? "block" : "none";
    let completed = 0;

    allPlans.forEach(function(plan) {
       const btn = plan.querySelectorAll("button")[1];

        if (btn.textContent === "Completed") {
            completed++;
        }
    });

    totalPlans.textContent = total;
    completedPlans.textContent = completed;
    pendingPlans.textContent = total - completed;

    const percentage = total === 0 ? 0 : Math.round((completed / total) * 100);

progressFill.style.width = percentage + "%";
progressPercent.textContent = percentage + "%";
}



function getDateStatus(studyDate) {

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const selectedDate = new Date(studyDate + "T00:00:00");

    if (selectedDate < today) {
        return "Overdue";
    }
    else if (selectedDate.getTime() === today.getTime()) {
        return "Today";
    }
    else {
        return "Upcoming";
    }

}



//Jab bhi savePlans() call hoga, study plans LocalStorage mein save honge.
function savePlans(){
    const allPlans = studyList.querySelectorAll("li");
    let plans = [];
    allPlans.forEach(function(plan) {
        const text = plan.querySelector("span").textContent;
        const completeBtn = plan.querySelectorAll("button")[1];
        const isCompleted = completeBtn.textContent === "Completed";
plans.push({
    text: text,
    isCompleted: isCompleted,
    completedAt: plan.dataset.completedAt || null
});

    });

    localStorage.setItem("studyPlans", JSON.stringify(plans));
}




function loadPlans() {

   const savedPlans = localStorage.getItem("studyPlans");

if (savedPlans === null) {
    updateProgress();
    applyFilters();
    return;
}

    const plans = JSON.parse(savedPlans);

    plans.forEach(function(plan) {

        const li = document.createElement("li");
        li.dataset.completedAt = plan.completedAt || "";

        const planText = document.createElement("span");

        const values = plan.text.split(" - ");

        const subject = values[0];
        const topic = values[1];
        const studyDate = values[2];



       const dateStatus = document.createElement("span");

const status = getDateStatus(studyDate);

dateStatus.textContent = status;

if (status === "Overdue") {
    dateStatus.style.color = "red";
}
else if (status === "Today") {
    dateStatus.style.color = "orange";
}
else {
    dateStatus.style.color = "green";
}


        planText.textContent = plan.text;

        // Edit Button
        const editBtn = document.createElement("button");
        editBtn.textContent = "Edit";
        editBtn.type = "button";

       editBtn.addEventListener("click", function() {

    const values = plan.text.split(" - ");

    subjectInput.value = values[0];
    topicInput.value = values[1];
    studyDateInput.value = values[2];

    editingPlan = li;
    document.querySelector(".planner-form h2").scrollIntoView({
    behavior: "smooth",
    block: "start"
});

});
        // Complete Button
        const completeBtn = document.createElement("button");
        completeBtn.type = "button";

        if (plan.isCompleted) {

            completeBtn.textContent = "Completed";
            planText.style.textDecoration = "line-through";
            planText.style.color = "gray";
            planText.style.opacity = "0.7";

        } else {

            completeBtn.textContent = "Complete";

        }

        completeBtn.addEventListener("click", function() {

            if (completeBtn.textContent === "Complete") {
                li.dataset.completedAt = new Date().toISOString();
                planText.style.textDecoration = "line-through";
                planText.style.color = "gray";
                planText.style.opacity = "0.7";

                completeBtn.textContent = "Completed";

            } else {

                planText.style.textDecoration = "none";
                planText.style.color = "black";
                planText.style.opacity = "1";

                completeBtn.textContent = "Complete";

            }

            updateProgress();
            savePlans();
            applyFilters();
            showNotification("Study plan status updated!");

        });

        // Delete Button
        const deleteBtn = document.createElement("button");

        deleteBtn.textContent = "Delete";
        deleteBtn.type = "button";

        deleteBtn.addEventListener("click", function() {

            li.remove();
            updateProgress();
            savePlans();
            applyFilters();
            showNotification("Study plan deleted successfully!");

        });

        li.appendChild(planText);
        li.appendChild(dateStatus);
        li.appendChild(editBtn);
        li.appendChild(completeBtn);
        li.appendChild(deleteBtn);

        studyList.appendChild(li);

    });

    updateProgress();
    applyFilters();

}
loadPlans();



function showNotification(message) {

    notification.textContent = message;

    notification.style.display = "block";

    setTimeout(function() {
        notification.style.display = "none";
    }, 2500);

}




function applyFilters() {

    const searchValue = searchInput.value.toLowerCase().trim();

    const allPlans = studyList.querySelectorAll("li");

    allPlans.forEach(function(plan) {

        const text = plan.querySelector("span").textContent.toLowerCase();

        const completeBtn = plan.querySelectorAll("button")[1];

        const isCompleted = completeBtn.textContent === "Completed";

        const matchesSearch = text.includes(searchValue);

        let matchesFilter = true;

        if (currentFilter === "completed") {
            matchesFilter = isCompleted;
        }
        else if (currentFilter === "pending") {
            matchesFilter = !isCompleted;
        }

        if (matchesSearch && matchesFilter) {
            plan.style.display = "flex";
        }
        else {
            plan.style.display = "none";
        }

    });

}



sortByDate.addEventListener("click", function() {

    const allPlans = Array.from(studyList.querySelectorAll("li"));

    allPlans.sort(function(a, b) {

        const dateA = a.querySelectorAll("span")[0].textContent.split(" - ")[2];
const dateB = b.querySelectorAll("span")[0].textContent.split(" - ")[2];

        if (sortAscending) {
            return dateA.localeCompare(dateB);
        } else {
            return dateB.localeCompare(dateA);
        }

    });

    allPlans.forEach(function(plan) {
        studyList.appendChild(plan);
    });

    sortAscending = !sortAscending;
    sortByDate.textContent = sortAscending
    ? "Sort: Oldest First"
    : "Sort: Newest First";

    savePlans();
    applyFilters();

});



// All Plans

showAll.addEventListener("click", function() {
    currentFilter = "all";
    applyFilters();
    updateActiveFilter(showAll);
});

showCompleted.addEventListener("click", function() {
    currentFilter = "completed";
    applyFilters();
    updateActiveFilter(showCompleted);
});

showPending.addEventListener("click", function() {
    currentFilter = "pending";
    applyFilters();
    updateActiveFilter(showPending);
});

function updateActiveFilter(activeButton) {
    showAll.classList.remove("active");
    showCompleted.classList.remove("active");
    showPending.classList.remove("active");

    activeButton.classList.add("active");
}



// Search Plans
searchInput.addEventListener("input", applyFilters);


// Clear Search
clearSearch.addEventListener("click", function() {
    searchInput.value = "";
    applyFilters();
});



if (studyForm) {
    studyForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const subject = subjectInput.value.trim();
        const topic = topicInput.value.trim();
        const studyDate = studyDateInput.value;

        if (subject === "" || topic === "" || studyDate === "") {
            alert("Please fill all the fields!");
            return;
        }
        

        const selectedDate = new Date(studyDate + "T00:00:00");

const today = new Date();
today.setHours(0, 0, 0, 0);

if (!editingPlan && selectedDate < today) {
    alert("Please select today or a future date!");
    return;
}



    if (editingPlan) {

    const spans = editingPlan.querySelectorAll("span");

    spans[0].textContent = `${subject} - ${topic} - ${studyDate}`;

    const status = getDateStatus(studyDate);

    spans[1].textContent = status;

    if (status === "Overdue") {
        spans[1].style.color = "red";
    }
    else if (status === "Today") {
        spans[1].style.color = "orange";
    }
    else {
        spans[1].style.color = "green";
    }




   editingPlan = null;
studyForm.reset();
updateProgress();
savePlans();
showNotification("Study plan added successfully!");
applyFilters();
return;
}

 const li = document.createElement("li");

       
const planText = document.createElement("span");

const editBtn = document.createElement("button");
editBtn.textContent = "Edit";
editBtn.type = "button";

editBtn.addEventListener("click", function() {

    subjectInput.value = subject;
    topicInput.value = topic;
    studyDateInput.value = studyDate;

    editingPlan = li;

   window.scrollTo({
    top: document.querySelector(".planner-form").getBoundingClientRect().top + window.scrollY - 30,
    behavior: "smooth"
});

});


planText.textContent = `${subject} - ${topic} - ${studyDate}`;


const dateStatus = document.createElement("span");

const status = getDateStatus(studyDate);

dateStatus.textContent = status;

if (status === "Overdue") {
    dateStatus.style.color = "red";
}
else if (status === "Today") {
    dateStatus.style.color = "orange";
}
else {
    dateStatus.style.color = "green";
}


const completeBtn = document.createElement("button");
completeBtn.textContent = "Complete";
completeBtn.type = "button";

completeBtn.addEventListener("click", function() {

    if (completeBtn.textContent === "Complete") {
         li.dataset.completedAt = new Date().toISOString();
        planText.style.textDecoration = "line-through";
        planText.style.color = "gray";
        planText.style.opacity = "0.7";
        completeBtn.textContent = "Completed";
    }
    else {
        li.dataset.completedAt = "";
        planText.style.textDecoration = "none";
        planText.style.color = "black";
        planText.style.opacity = "1";
        completeBtn.textContent = "Complete";
    }
    updateProgress();
    applyFilters();
    savePlans();
    showNotification("Study plan status updated!");
});



const deleteBtn = document.createElement("button");
deleteBtn.textContent = "Delete";
deleteBtn.type = "button";

deleteBtn.addEventListener("click", function() {
    li.remove();
    updateProgress();
    savePlans();
    showNotification("Study plan deleted successfully!");
    applyFilters();
});

li.appendChild(planText);
li.appendChild(dateStatus);
li.appendChild(editBtn);
li.appendChild(completeBtn);
li.appendChild(deleteBtn);

studyList.appendChild(li);

updateProgress();
savePlans();

studyForm.reset();
applyFilters();
    });
}


clearAll.addEventListener("click", function() {

    const confirmDelete = confirm(
        "Are you sure you want to delete all study plans?"
    );

    if (confirmDelete) {

        studyList.innerHTML = "";
        editingPlan = null;
        studyForm.reset();

        savePlans();
        showNotification("All study plans deleted successfully!");

        updateProgress();

        applyFilters();

        
    }

});


// CUSTOM CALENDAR

const calendarDays = document.getElementById("calendarDays");
const monthYear = document.getElementById("monthYear");
const prevMonth = document.getElementById("prevMonth");
const nextMonth = document.getElementById("nextMonth");
const studyDate = document.getElementById("studyDate");



let currentDate = new Date();
let selectedDate = null;

function renderCalendar() {

    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();

    monthYear.textContent = currentDate.toLocaleString("en-US", {
        month: "long",
        year: "numeric"
    });

    calendarDays.innerHTML = "";

    const firstDay = new Date(year, month, 1).getDay();
    const lastDate = new Date(year, month + 1, 0).getDate();

    // Empty spaces before first date
    for (let i = 0; i < firstDay; i++) {
        const empty = document.createElement("span");
        calendarDays.appendChild(empty);
    }

    // Generate dates
    for (let day = 1; day <= lastDate; day++) {

        const button = document.createElement("button");
        button.type = "button";
        button.textContent = day;

        const date = new Date(year, month, day);

        if (date.toDateString() === new Date().toDateString()) {
            button.classList.add("today");
        }

        if (
            selectedDate &&
            date.toDateString() === selectedDate.toDateString()
        ) {
            button.classList.add("selected");
        }

      
button.addEventListener("click", function () {

    selectedDate = date;

    const formattedDate =
        `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;

    studyDate.value = formattedDate;

    dateDisplay.value =
        `${String(month + 1).padStart(2, "0")}/${String(day).padStart(2, "0")}/${year}`;

    calendarPopup.hidden = true;

    renderCalendar();
});


        calendarDays.appendChild(button);
    }
}

prevMonth.addEventListener("click", function () {
    currentDate.setMonth(currentDate.getMonth() - 1);
    renderCalendar();
});

nextMonth.addEventListener("click", function () {
    currentDate.setMonth(currentDate.getMonth() + 1);
    renderCalendar();
});

renderCalendar();

// OPEN / CLOSE CALENDAR

toggleCalendar.addEventListener("click", function () {
    calendarPopup.hidden = !calendarPopup.hidden;
});

dateDisplay.addEventListener("click", function () {
    calendarPopup.hidden = false;
});
