const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");
const taskCount = document.getElementById("taskCount");
const addBtn = document.getElementById("addBtn");
const greeting = document.getElementById("greeting");
const hour = new Date().getHours();

if (hour < 12) {
    greeting.textContent = "Good Morning ";
} else if (hour < 18) {
    greeting.textContent = "Good Afternoon ";
} else {
    greeting.textContent = "Good Evening ";
}

addBtn.addEventListener("click", addTask);

function addTask() {
    if (taskInput.value.trim() === "") return;

    const li = document.createElement("li");

    const span = document.createElement("span");
    span.textContent = taskInput.value;

    const compBtn = document.createElement("button");
    compBtn.textContent = "Done";

    compBtn.addEventListener("click", () => {
        span.classList.toggle("completed");

        if (span.classList.contains("completed")) {
            compBtn.textContent = "Undone";
        } else {
            compBtn.textContent = "Done";
        }
    });

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.addEventListener("click", () => {
        li.remove();
        updateCount();
    });

    li.appendChild(span);
    li.appendChild(compBtn);
    li.appendChild(deleteBtn);
    taskList.appendChild(li);

    taskInput.value = "";
    updateCount();
}

function updateCount() {
    taskCount.textContent = taskList.children.length;
}
