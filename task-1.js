var tasks = [];

class Task {
  constructor(description, dueDate) {
    this.description = description;
    this.dueDate = dueDate;
    this.isCompleted = false;
  }
}

function saveTasks() {
  try {
    localStorage.setItem("myTasks", JSON.stringify(tasks));
  } catch (e) {
    console.error("Failed to save tasks:", e);
  }
}

function loadTasks() {
  try {
    const raw = localStorage.getItem("myTasks");
    if (raw) {
      const parsed = JSON.parse(raw);
      tasks = parsed.map((obj) => {
        const t = new Task(obj.description, obj.dueDate);
        t.isCompleted = !!obj.isCompleted;
        return t;
      });
    }
  } catch (e) {
    console.error("Failed to load tasks:", e);
  }
  renderTasks();
}

function renderTasks() {
  const ul = document.getElementById("task-list");
  ul.innerHTML = "";

  tasks.forEach((task, index) => {
    const li = document.createElement("li");
    const due = task.dueDate ? ` (due: ${task.dueDate})` : "";
    li.textContent = `${task.description}${due}`;

    if (task.isCompleted) {
      li.classList.add("completed");
    }

    li.addEventListener("click", function () {
      tasks[index].isCompleted = !tasks[index].isCompleted;
      saveTasks();
      renderTasks();
    });

    ul.appendChild(li);
  });
}

function setupTaskInputs() {
  const addBtn = document.getElementById("add-task-btn");
  const input = document.getElementById("task-input");
  const dateInput = document.getElementById("task-due-date");

  addBtn.addEventListener("click", function () {
    const desc = (input.value || "").trim();
    const due = dateInput.value;

    if (!desc) return;

    const newTask = new Task(desc, due);
    tasks.push(newTask);
    saveTasks();
    renderTasks();

    input.value = "";
    dateInput.value = "";
    input.focus();
  });
}

document.addEventListener("DOMContentLoaded", function () {
  loadTasks();
  setupTaskInputs();
});
