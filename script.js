// ======================================
// JAM DIGITAL
// ======================================

function updateClock() {
    const now = new Date();

    const hours = String(now.getHours()).padStart(2, "0");
    const minutes = String(now.getMinutes()).padStart(2, "0");
    const seconds = String(now.getSeconds()).padStart(2, "0");

    document.getElementById("clock").textContent =
        `${hours}:${minutes}:${seconds}`;
}

// ======================================
// TANGGAL
// ======================================

function updateDate() {
    const now = new Date();

    const options = {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric"
    };

    document.getElementById("date").textContent =
        now.toLocaleDateString("en-US", options);
}

// ======================================
// GREETING + NAME
// ======================================

function getName() {
    return localStorage.getItem("userName") || "";
}

function saveName() {
    const name = document.getElementById("nameInput").value.trim();
    if (!name) return;

    localStorage.setItem("userName", name);
    updateGreeting();
}

function updateGreeting() {
    const hour = new Date().getHours();

    let greeting = "";

    if (hour >= 5 && hour < 12) {
        greeting = "Good Morning";
    } else if (hour >= 12 && hour < 17) {
        greeting = "Good Afternoon";
    } else if (hour >= 17 && hour < 21) {
        greeting = "Good Evening";
    } else {
        greeting = "Good Night";
    }

    const name = getName();

    document.getElementById("greeting").textContent =
        name ? `${greeting}, ${name}` : greeting;
}

// ======================================
// THEME (DARK / LIGHT)
// ======================================

function toggleTheme() {
    document.body.classList.toggle("dark");

    localStorage.setItem(
        "theme",
        document.body.classList.contains("dark") ? "dark" : "light"
    );
}

function loadTheme() {
    const theme = localStorage.getItem("theme");

    if (theme === "dark") {
        document.body.classList.add("dark");
    }
}

// ======================================
// FOCUS TIMER
// ======================================

const totalTime = 25 * 60;

let timeLeft = totalTime;
let timerInterval = null;
let isRunning = false;

function updateTimerDisplay() {
    const minutes = Math.floor(timeLeft / 60);
    const seconds = timeLeft % 60;

    document.getElementById("timer").textContent =
        `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
}

function startTimer() {
    if (isRunning) return;

    isRunning = true;

    timerInterval = setInterval(() => {
        if (timeLeft > 0) {
            timeLeft--;
            updateTimerDisplay();
        } else {
            clearInterval(timerInterval);
            isRunning = false;
            alert("Focus Time Selesai!");
        }
    }, 1000);
}

function stopTimer() {
    clearInterval(timerInterval);
    isRunning = false;
}

function resetTimer() {
    clearInterval(timerInterval);
    isRunning = false;

    timeLeft = totalTime;
    updateTimerDisplay();
}

// ======================================
// TASKS (LOCAL STORAGE)
// ======================================

function saveTasks() {
    const tasks = [];

    document.querySelectorAll("#taskList li").forEach(li => {
        const checkbox = li.querySelector("input");
        const span = li.querySelector("span");

        tasks.push({
            text: span.textContent,
            completed: checkbox.checked
        });
    });

    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function loadTasks() {
    const tasks = JSON.parse(localStorage.getItem("tasks")) || [];

    tasks.forEach(task => {
        createTask(task.text, task.completed);
    });
}

function createTask(taskText, completed = false) {
    const li = document.createElement("li");

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = completed;

    const span = document.createElement("span");
    span.textContent = taskText;

    if (completed) {
        span.style.textDecoration = "line-through";
        span.style.color = "gray";
    }

    checkbox.addEventListener("change", function () {
        if (checkbox.checked) {
            span.style.textDecoration = "line-through";
            span.style.color = "gray";
        } else {
            span.style.textDecoration = "none";
            span.style.color = "black";
        }

        saveTasks();
    });

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";

    deleteBtn.onclick = function () {
        li.remove();
        saveTasks();
    };

    li.appendChild(checkbox);
    li.appendChild(span);
    li.appendChild(deleteBtn);

    document.getElementById("taskList").appendChild(li);
}

function addTask() {
    const input = document.getElementById("taskInput");
    const text = input.value.trim();

    if (text === "") return;

    createTask(text);
    saveTasks();

    input.value = "";
}

document.getElementById("taskInput").addEventListener("keypress", function (e) {
    if (e.key === "Enter") {
        addTask();
    }
});

// ======================================
// SORT TASKS
// ======================================

function sortTasks(type) {
    let tasks = [];

    document.querySelectorAll("#taskList li").forEach(li => {
        const checkbox = li.querySelector("input");
        const span = li.querySelector("span");

        tasks.push({
            text: span.textContent,
            completed: checkbox.checked
        });
    });

    if (type === "az") {
        tasks.sort((a, b) => a.text.localeCompare(b.text));
    }

    if (type === "za") {
        tasks.sort((a, b) => b.text.localeCompare(a.text));
    }

    if (type === "uncompleted") {
        tasks.sort((a, b) => a.completed - b.completed);
    }

    document.getElementById("taskList").innerHTML = "";

    tasks.forEach(task => {
        createTask(task.text, task.completed);
    });

    saveTasks();
}

// ======================================
// QUICK LINKS
// ======================================

function saveLinks() {
    const links = [];

    document.querySelectorAll("#linkList li").forEach(li => {
        const a = li.querySelector("a");

        links.push({
            name: a.textContent,
            url: a.href
        });
    });

    localStorage.setItem("links", JSON.stringify(links));
}

function loadLinks() {
    const links = JSON.parse(localStorage.getItem("links")) || [];

    links.forEach(link => {
        createLink(link.name, link.url);
    });
}

function createLink(name, url) {
    const li = document.createElement("li");

    const a = document.createElement("a");
    a.textContent = name;
    a.href = url;
    a.target = "_blank";

    const del = document.createElement("button");
    del.textContent = "Delete";

    del.onclick = function () {
        li.remove();
        saveLinks();
    };

    li.appendChild(a);
    li.appendChild(del);

    document.getElementById("linkList").appendChild(li);
}

function addLink() {
    const name = document.getElementById("linkName").value.trim();
    const url = document.getElementById("linkURL").value.trim();

    if (name === "" || url === "") return;

    createLink(name, url);
    saveLinks();

    document.getElementById("linkName").value = "";
    document.getElementById("linkURL").value = "";
}

// ======================================
// INIT
// ======================================

updateClock();
updateDate();
updateGreeting();
updateTimerDisplay();

loadTasks();
loadLinks();
loadTheme();

const savedName = localStorage.getItem("userName");
if (savedName) {
    document.getElementById("nameInput").value = savedName;
}

setInterval(() => {
    updateClock();
    updateGreeting();
}, 1000);