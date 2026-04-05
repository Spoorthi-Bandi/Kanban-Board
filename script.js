let draggedTask = null;

// Add Task
function addTask(btn) {
  const text = prompt("Enter task");
  if (!text) return;

  const task = createTask(text);
  btn.parentElement.nextElementSibling.appendChild(task);
  updateCount();
}

// Create Task
function createTask(text) {
  const task = document.createElement("div");
  task.className = "task";
  task.draggable = true;

  const span = document.createElement("span");
  span.innerText = text;

  const icons = document.createElement("div");
  icons.className = "icons";

  // ✏️ Edit
  const edit = document.createElement("button");
  edit.innerText = "✏️";
  edit.onclick = () => {
    const newText = prompt("Edit task:", span.innerText);
    if (newText) span.innerText = newText;
  };

  // 🗑️ Delete
  const del = document.createElement("button");
  del.innerText = "🗑️";
  del.onclick = () => {
    task.remove();
    updateCount();
  };

  icons.append(edit, del);
  task.append(span, icons);

  // Drag Start
  task.addEventListener("dragstart", function () {
    draggedTask = task;
  });

  // Drag End
  task.addEventListener("dragend", function () {
    draggedTask = null;
  });

  return task;
}

// Drop zones
document.querySelectorAll(".task-list").forEach(list => {

  list.addEventListener("dragover", function (e) {
    e.preventDefault();
  });

  list.addEventListener("drop", function () {
    if (draggedTask) {
      list.appendChild(draggedTask);
      updateCount();

      // ✅ CHECK USING ID (100% reliable)
      if (list.parentElement.id === "done-column") {
        showMessage();
      }
    }
  });

});
// Update count
function updateCount() {
  document.querySelectorAll(".column").forEach(col => {
    const count = col.querySelectorAll(".task").length;
    col.querySelector(".count").innerText = count;
  });
}
function showMessage() {
  const msg = document.getElementById("successMessage");
  msg.style.display = "block";

  setTimeout(() => {
    msg.style.display = "none";
  }, 2000);
}