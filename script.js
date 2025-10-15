let tasks = [];
let updatedId = null;
let updatedText = "";

const taskInput = document.getElementById("task");
const taskslist = document.getElementById("tasksList");
const updatedTaskInput = document.getElementById("updatedTask");
const cancelBtn = document.getElementById("cancel");
const editForm = document.getElementById("editForm");
const toast = document.getElementById("toast");

// ----- LOCAL STORAGE -----
function saveToLocalStorage() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function loadTasks() {
  const storedTasks = localStorage.getItem("tasks");
  if (storedTasks) {
    tasks = JSON.parse(storedTasks);
    renderTasks();
  }
}

// ----- TOAST ALERT -----
function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  setTimeout(() => {
    toast.classList.remove("show");
  }, 2000);
}

// ----- ADD TASK -----
function addTask(e) {
  e.preventDefault();
  let taskText = taskInput.value.trim();
  if (taskText) {
    let task = { id: Date.now(), taskText, completed: false };
    tasks.push(task);
    taskInput.value = "";
    renderTasks();
    saveToLocalStorage();
    showToast("Task added!");
  }
}

// ----- RENDER TASKS -----
function renderTasks() {
  taskslist.innerHTML = "";
  tasks.forEach((task) => {
    const li = document.createElement("li");
    taskslist.appendChild(li);

    const check = document.createElement("input");
    check.type = "checkbox";
    check.checked = task.completed;
    check.onclick = () => {
      task.completed = check.checked;
      renderTasks();
      saveToLocalStorage();
      showToast(task.completed ? "Task completed!" : "Task marked incomplete!");
    };
    li.appendChild(check);

    const span = document.createElement("span");
    span.textContent = task.taskText;
    span.style.textDecoration = task.completed ? "line-through" : "none";
    li.appendChild(span);

    const editBtn = document.createElement("button");
    editBtn.textContent = "update";
    editBtn.onclick = () => updateTask(task.id);
    li.appendChild(editBtn);

    const delBtn = document.createElement("button");
    delBtn.textContent = "delete";
    delBtn.onclick = () => deleteTask(task.id);
    li.appendChild(delBtn);
  });
}

// ----- DELETE TASK -----
function deleteTask(id) {
  tasks = tasks.filter((task) => task.id != id);
  renderTasks();
  saveToLocalStorage();
  showToast("Task deleted!");
}

// ----- CLEAR ALL TASKS -----
function clearAllTasks() {
  tasks = [];
  renderTasks();
  saveToLocalStorage();
  showToast("All tasks cleared!");
}

// ----- UPDATE TASK -----
function updateTask(id) {
  updatedId = id;
  const task = tasks.find((task) => task.id === id);
  if (task) {
    editForm.style.display = "block";
    updatedTaskInput.value = task.taskText;
    updatedTaskInput.focus();
  }
}

function saveTask(e) {
  e.preventDefault();
  updatedText = updatedTaskInput.value.trim();
  if (updatedText) {
    tasks = tasks.map((task) =>
      task.id === updatedId ? { ...task, taskText: updatedText } : task
    );
    renderTasks();
    saveToLocalStorage();
    showToast("Task updated!");
    editForm.style.display = "none";
  }
}

function cancelEdit() {
  updatedId = null;
  updatedTaskInput.value = "";
  editForm.style.display = "none";
}

// ----- LOAD TASKS ON START -----
loadTasks();
