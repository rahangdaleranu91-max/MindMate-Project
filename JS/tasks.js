
const taskForm = document.getElementById("taskForm");
const taskInput = document.getElementById("taskInput");
const taskDate = document.getElementById("taskDate");
const taskList = document.getElementById("taskList");
const emptyTasks = document.getElementById("emptyTasks");
const totalTasks = document.getElementById("totalTasks");
const completedTasks = document.getElementById("completedTasks");
const pendingTasks = document.getElementById("pendingTasks");
const searchTask = document.getElementById("searchTask");
const clearAllTasks = document.getElementById("clearAllTasks");

let editingTask = null;
let currentFilter = "all";
const filterButtons = document.querySelectorAll(".filter-btn");


let tasks = JSON.parse(localStorage.getItem("mindmateTasks")) || [];

function saveTasks() {
    localStorage.setItem("mindmateTasks", JSON.stringify(tasks));
}



function updateTaskStats() {

    const total = tasks.length;

    const completed = tasks.filter(function(task) {
        return task.completed;
    }).length;

    const pending = total - completed;

    totalTasks.textContent = total;
    completedTasks.textContent = completed;
    pendingTasks.textContent = pending;
}



function displayTasks() {

    taskList.innerHTML = "";

    const searchValue = searchTask.value.toLowerCase().trim();


const filteredTasks = tasks.filter(function(task) {

    const matchesSearch = task.name.toLowerCase().includes(searchValue);

    const matchesFilter =
        currentFilter === "all" ||
        (currentFilter === "pending" && !task.completed) ||
        (currentFilter === "completed" && task.completed);

    return matchesSearch && matchesFilter;
});


filteredTasks.forEach(function(task) {

        const li = document.createElement("div");

        const taskText = document.createElement("p");
       const today = new Date();
today.setHours(0, 0, 0, 0);

const dueDate = new Date(task.date + "T00:00:00");

let status = "";

if (task.completed) {
    status = "Completed";
} else if (dueDate < today) {
    status = "Overdue";
} else if (dueDate.getTime() === today.getTime()) {
    status = "Due Today";
} else {
    status = "Upcoming";
}

taskText.textContent = `${task.name} - ${task.date} - ${status}`;

        const editBtn = document.createElement("button");
        editBtn.textContent = "Edit";

        editBtn.addEventListener("click", function() {
            taskInput.value = task.name;
            taskDate.value = task.date;

            editingTask = task.id;

            taskForm.querySelector('button[type="submit"]').textContent = "Update Task";
        });

        const completeBtn = document.createElement("button");
        completeBtn.textContent = task.completed ? "Completed" : "Complete";

        if (task.completed) {
            taskText.style.textDecoration = "line-through";
            completeBtn.disabled = true;
        }

        
completeBtn.addEventListener("click", function() {
    task.completed = true;
    task.completedAt = new Date().toISOString();

    saveTasks();
    displayTasks();
});


        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete";

        deleteBtn.addEventListener("click", function() {
            tasks = tasks.filter(function(item) {
                return item.id !== task.id;
            });

            saveTasks();
            displayTasks();
        });

        li.appendChild(taskText);
        li.appendChild(editBtn);
        li.appendChild(completeBtn);
        li.appendChild(deleteBtn);

        taskList.appendChild(li);
    });

    emptyTasks.style.display = filteredTasks.length === 0 ? "block" : "none";

if (filteredTasks.length === 0 && tasks.length > 0) {
    emptyTasks.textContent = "No matching tasks found!";
} else {
    emptyTasks.textContent = "No tasks available. Add your first task!";
}
    updateTaskStats();
}



filterButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        currentFilter = button.dataset.filter;

        filterButtons.forEach(function(btn) {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        displayTasks();
    });

});





taskForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const taskName = taskInput.value.trim();
    const date = taskDate.value;

    if (taskName === "" || date === "") {
        alert("Please fill all fields!");
        return;
    }

    if (editingTask !== null) {

        const task = tasks.find(function(item) {
            return item.id === editingTask;
        });

        task.name = taskName;
        task.date = date;

        editingTask = null;

        taskForm.querySelector('button[type="submit"]').textContent = "Add Task";

    } else {

        const newTask = {
            id: Date.now(),
            name: taskName,
            date: date,
            completed: false
        };

        tasks.push(newTask);
    }

    saveTasks();
    displayTasks();
    taskForm.reset();
});

displayTasks();
searchTask.addEventListener("input", function() {
    displayTasks();
});



clearAllTasks.addEventListener("click", function() {

    if (tasks.length === 0) {
        alert("No tasks to clear!");
        return;
    }

    const confirmClear = confirm("Are you sure you want to delete all tasks?");

    if (confirmClear) {
        tasks = [];
        saveTasks();
        displayTasks();
    }

});