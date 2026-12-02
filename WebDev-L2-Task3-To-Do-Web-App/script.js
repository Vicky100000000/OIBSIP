
const taskForm = document.getElementById("task-form");
const taskInput = document.getElementById("task-input");
const taskCategory = document.getElementById("task-category");
const taskDate = document.getElementById("task-date");

const taskList = document.getElementById("task-list");
const emptyState = document.getElementById("empty-state");
const taskCount = document.getElementById("task-count");

const progressCount = document.getElementById("progress-count");
const progressPercent = document.getElementById("progress-percent");
const progressFill = document.getElementById("progress-fill");

const filterButtons = document.querySelectorAll(".filter-button");

let tasks = [];

try {
    const savedTasks = JSON.parse(localStorage.getItem("littleStepsTasks"));
    tasks = Array.isArray(savedTasks) ? savedTasks : [];
} catch (error) {
    tasks = [];
}

let currentFilter = "all";

// Save tasks in the browser
function saveTasks() {
    localStorage.setItem("littleStepsTasks", JSON.stringify(tasks));
}

// Display tasks on the page
function renderTasks() {
    taskList.innerHTML = "";

    let filteredTasks = tasks;

    if (currentFilter === "pending") {
        filteredTasks = tasks.filter(task => !task.completed);
    } else if (currentFilter === "completed") {
        filteredTasks = tasks.filter(task => task.completed);
    }

    filteredTasks.forEach(task => {
        const taskElement = document.createElement("article");
        taskElement.className = `task-item ${task.completed ? "completed" : ""}`;

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.className = "task-checkbox";
        checkbox.checked = task.completed;
        checkbox.setAttribute("aria-label", `Mark ${task.title} as complete`);

        checkbox.addEventListener("change", () => {
            toggleTask(task.id);
        });

        const details = document.createElement("div");
        details.className = "task-details";

        const title = document.createElement("p");
        title.className = "task-title";
        title.textContent = task.title;

        const meta = document.createElement("div");
        meta.className = "task-meta";

        const category = document.createElement("span");
        category.className = "category-tag";
        category.textContent = task.category;

        meta.appendChild(category);

        if (task.date) {
            const date = document.createElement("span");
            date.textContent = `Due: ${formatDate(task.date)}`;
            meta.appendChild(date);
        }

        details.appendChild(title);
        details.appendChild(meta);

        const actions = document.createElement("div");
        actions.className = "task-actions";

        const editButton = document.createElement("button");
        editButton.className = "action-button";
        editButton.type = "button";
        editButton.textContent = "✎";
        editButton.title = "Edit task";
        editButton.setAttribute("aria-label", `Edit ${task.title}`);

        editButton.addEventListener("click", () => {
            editTask(task.id);
        });

        const deleteButton = document.createElement("button");
        deleteButton.className = "action-button delete-button";
        deleteButton.type = "button";
        deleteButton.textContent = "×";
        deleteButton.title = "Delete task";
        deleteButton.setAttribute("aria-label", `Delete ${task.title}`);

        deleteButton.addEventListener("click", () => {
            deleteTask(task.id);
        });

        actions.appendChild(editButton);
        actions.appendChild(deleteButton);

        taskElement.appendChild(checkbox);
        taskElement.appendChild(details);
        taskElement.appendChild(actions);

        taskList.appendChild(taskElement);
    });

    emptyState.style.display = filteredTasks.length === 0 ? "block" : "none";

    updateProgress();
}

// Format dates for display
function formatDate(dateString) {
    const date = new Date(`${dateString}T00:00:00`);

    return date.toLocaleDateString("en", {
        day: "numeric",
        month: "short",
        year: "numeric"
    });
}

// Add a new task
taskForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const title = taskInput.value.trim();

    if (!title) {
        alert("Please enter a task first!");
        return;
    }

    const newTask = {
        id: Date.now().toString() + Math.random().toString(16).slice(2),
        title: title,
        category: taskCategory.value,
        date: taskDate.value,
        completed: false
    };

    tasks.unshift(newTask);

    saveTasks();
    taskForm.reset();

    currentFilter = "all";
    updateActiveFilter();
    renderTasks();

    taskInput.focus();
});

// Mark a task as complete or incomplete
function toggleTask(id) {
    tasks = tasks.map(task => {
        if (task.id === id) {
            return {
                ...task,
                completed: !task.completed
            };
        }

        return task;
    });

    saveTasks();
    renderTasks();
}

// Edit an existing task
function editTask(id) {
    const task = tasks.find(item => item.id === id);

    if (!task) return;

    const newTitle = prompt("Edit your task:", task.title);

    if (newTitle === null) return;

    const trimmedTitle = newTitle.trim();

    if (!trimmedTitle) {
        alert("Your task cannot be empty.");
        return;
    }

    task.title = trimmedTitle;

    saveTasks();
    renderTasks();
}

// Delete a task
function deleteTask(id) {
    const confirmed = confirm("Are you sure you want to delete this task?");

    if (!confirmed) return;

    tasks = tasks.filter(task => task.id !== id);

    saveTasks();
    renderTasks();
}

// Update the progress section
function updateProgress() {
    const totalTasks = tasks.length;
    const completedTasks = tasks.filter(task => task.completed).length;

    const percentage = totalTasks === 0
        ? 0
        : Math.round((completedTasks / totalTasks) * 100);

    progressCount.textContent = `${completedTasks} of ${totalTasks} tasks completed`;
    progressPercent.textContent = `${percentage}%`;
    progressFill.style.width = `${percentage}%`;

    taskCount.textContent = `${totalTasks} ${totalTasks === 1 ? "task" : "tasks"}`;
}

// Switch between task filters
filterButtons.forEach(button => {
    button.addEventListener("click", () => {
        currentFilter = button.dataset.filter;

        updateActiveFilter();
        renderTasks();
    });
});

// Highlight the selected filter
function updateActiveFilter() {
    filterButtons.forEach(button => {
        button.classList.toggle(
            "active",
            button.dataset.filter === currentFilter
        );
    });
}

// Display saved tasks when the page opens
renderTasks();
