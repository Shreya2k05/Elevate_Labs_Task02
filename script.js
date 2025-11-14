// === DOM refs
const form          = document.getElementById("task-form");
const taskInput     = document.getElementById("task-input");
const dateInput     = document.getElementById("task-date");
const taskList      = document.getElementById("task-list");
const themeSelect   = document.getElementById("theme-selector");
const stickerSelect = document.getElementById("sticker-selector");

// === Event: Add Task
form.addEventListener("submit", e => {
  e.preventDefault();
  const text   = taskInput.value.trim();
  const date   = dateInput.value;
  const sticker= stickerSelect.value;

  if (!text || !date) return;

  addTaskToDOM({ text, date, sticker });
  form.reset();                  // clear inputs
});

// === Event: Switch Theme
themeSelect.addEventListener("change", () => {
  document.body.classList.remove("theme-pink", "theme-dark", "theme-light");
  document.body.classList.add(`theme-${themeSelect.value}`);
});

// === Helper: Format datetime
function formatDateTime(iso) {
  const opts = { dateStyle: "medium", timeStyle: "short" };
  return new Date(iso).toLocaleString(undefined, opts);
}

// === Helper: Add Task markup
function addTaskToDOM({ text, date, sticker }) {
  // Outer LI
  const li = document.createElement("li");
  li.className = "task";

  // Task info div
  const info = document.createElement("div");
  info.className = "task-info";
  info.innerHTML = `
    <strong>${sticker ? sticker + " " : ""}${text}</strong>
    <span class="task-time">${formatDateTime(date)}</span>
  `;

  // Action buttons
  const actions = document.createElement("div");
  actions.className = "task-actions";

  // ✅ Complete
  const done = document.createElement("button");
  done.title = "Mark complete";
  done.textContent = "✔";
  done.addEventListener("click", () => li.classList.toggle("completed"));

  // ✏️ Edit
  const edit = document.createElement("button");
  edit.title = "Edit task";
  edit.textContent = "✏️";
  edit.addEventListener("click", () => {
    const newText = prompt("Edit task:", text);
    if (newText) {
      info.querySelector("strong").textContent =
        (sticker ? sticker + " " : "") + newText;
    }
  });

  // 🗑️ Delete
  const del = document.createElement("button");
  del.title = "Delete task";
  del.textContent = "🗑️";
  del.addEventListener("click", () => li.remove());

  actions.append(done, edit, del);
  li.append(info, actions);
  taskList.appendChild(li);
}

// === Default theme
document.body.classList.add("theme-pink");