/**
 * validation.js
 * TaskFlow — Sprint 1 SAC Project
 * Handles: form validation, task rendering, task management
 */

// ── SAMPLE DATA (5 pre-loaded tasks) ────────────────────────────────────────
const sampleTasks = [
  {
    id: Date.now() + 1,
    name: "Design Login & Registration Pages",
    description: "Create wireframes and implement Bootstrap UI for user login and registration screens.",
    assignedTo: "Rasika R",
    dueDate: "2025-06-15",
    status: "DONE",
    priority: "LOW"
  },
  {
    id: Date.now() + 2,
    name: "Build Task Form Component",
    description: "Implement the task creation form with all required input fields and Bootstrap styling.",
    assignedTo: "Arun K",
    dueDate: "2025-06-20",
    status: "DONE",
    priority: "MEDIUM"
  },
  {
    id: Date.now() + 3,
    name: "Implement Form Validation",
    description: "Add JavaScript validation for all form fields with meaningful error messages on submission.",
    assignedTo: "Priya S",
    dueDate: "2025-06-22",
    status: "REVIEW",
    priority: "MEDIUM"
  },
  {
    id: Date.now() + 4,
    name: "Create Task Card & List Layout",
    description: "Design and build the task card component and a list group to display multiple task cards.",
    assignedTo: "Meera V",
    dueDate: "2025-06-25",
    status: "IN PROGRESS",
    priority: "URGENT"
  },
  {
    id: Date.now() + 5,
    name: "Sprint Review Presentation",
    description: "Prepare the team demo for the Sprint 1 Review session and push final code to the Git repository.",
    assignedTo: "Team",
    dueDate: "2025-06-28",
    status: "TODO",
    priority: "URGENT"
  }
];

// ── STATE ─────────────────────────────────────────────────────────────────
let tasks = [...sampleTasks];

// ── HELPERS ───────────────────────────────────────────────────────────────

/**
 * Returns a CSS class name for the given status value.
 * @param {string} status
 * @returns {string}
 */
function getStatusClass(status) {
  const map = {
    "TODO":        "status-TODO",
    "IN PROGRESS": "status-IN_PROGRESS",
    "REVIEW":      "status-REVIEW",
    "DONE":        "status-DONE"
  };
  return map[status] || "status-TODO";
}

/**
 * Formats a date string (YYYY-MM-DD) to a human-readable form.
 * @param {string} dateStr
 * @returns {string}
 */
function formatDate(dateStr) {
  if (!dateStr) return "No date";
  const [year, month, day] = dateStr.split("-");
  const months = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
  return `${months[parseInt(month, 10) - 1]} ${parseInt(day, 10)}, ${year}`;
}

// ── RENDER TASKS ─────────────────────────────────────────────────────────

/**
 * Renders all tasks in the #taskList container.
 * Each task is displayed as a card with all required fields.
 */
function renderTasks() {
  const listEl    = document.getElementById("taskList");
  const countEl   = document.getElementById("taskCount");

  countEl.textContent = `${tasks.length} task${tasks.length !== 1 ? "s" : ""}`;

  if (tasks.length === 0) {
    listEl.innerHTML = `
      <div style="text-align:center; padding:3rem 1rem; color:var(--muted);">
        <i class="bi bi-inbox" style="font-size:2.5rem; display:block; margin-bottom:0.75rem;"></i>
        No tasks yet. Add one using the form!
      </div>`;
    return;
  }

  listEl.innerHTML = tasks.map(task => `
    <div class="task-card ${task.priority === 'URGENT' ? 'urgent' : ''}" id="task-${task.id}">
      <div style="display:flex; align-items:flex-start; justify-content:space-between; gap:0.5rem; margin-bottom:0.35rem;">
        <div class="task-name">${escapeHTML(task.name)}</div>
        <div style="display:flex; align-items:center; gap:0.4rem;">
          <select
            class="priority-select priority-${task.priority}"
            onchange="setPriority(${task.id}, this.value)"
            title="Set priority"
          >
            <option value="LOW"    ${task.priority === 'LOW'    ? 'selected' : ''}>⬇ LOW</option>
            <option value="MEDIUM" ${task.priority === 'MEDIUM' ? 'selected' : ''}>➡ MEDIUM</option>
            <option value="URGENT" ${task.priority === 'URGENT' ? 'selected' : ''}>🔴 URGENT</option>
          </select>
          <button class="btn-delete" onclick="deleteTask(${task.id})" title="Delete task">
            <i class="bi bi-trash3"></i>
          </button>
        </div>
      </div>
      <div class="task-desc">${escapeHTML(task.description)}</div>
      <div class="task-meta">
        <div style="display:flex; gap:0.75rem; flex-wrap:wrap;">
          <span class="task-meta-item">
            <i class="bi bi-person"></i> ${escapeHTML(task.assignedTo)}
          </span>
          <span class="task-meta-item">
            <i class="bi bi-calendar3"></i> ${formatDate(task.dueDate)}
          </span>
        </div>
        <span class="status-badge ${getStatusClass(task.status)}">${task.status}</span>
      </div>
    </div>
  `).join("");
}

/**
 * Safely escapes HTML to prevent XSS.
 * @param {string} str
 * @returns {string}
 */
function escapeHTML(str) {
  const div = document.createElement("div");
  div.appendChild(document.createTextNode(str));
  return div.innerHTML;
}

// ── DELETE TASK ───────────────────────────────────────────────────────────

/**
 * Removes a task from the tasks array by its id and re-renders.
 * @param {number} id
 */
function deleteTask(id) {
  tasks = tasks.filter(t => t.id !== id);
  renderTasks();
}

// ── SET PRIORITY ──────────────────────────────────────────────────────────

/**
 * Updates the priority of a task by id.
 * When URGENT is selected, the card background turns red.
 * When LOW or MEDIUM is selected, the card returns to the default background.
 * @param {number} id   - Task id
 * @param {string} priority - "LOW" | "MEDIUM" | "URGENT"
 */
function setPriority(id, priority) {
  // Update the task data
  const task = tasks.find(t => t.id === id);
  if (!task) return;
  task.priority = priority;

  // Update the card DOM directly (no full re-render, avoids losing focus)
  const card = document.getElementById(`task-${id}`);
  if (!card) return;

  // Toggle urgent background
  if (priority === "URGENT") {
    card.classList.add("urgent");
  } else {
    card.classList.remove("urgent");
  }

  // Update the dropdown colour class
  const select = card.querySelector(".priority-select");
  if (select) {
    select.className = `priority-select priority-${priority}`;
  }
}

// ── TOAST ────────────────────────────────────────────────────────────────

/**
 * Shows a brief success toast notification.
 */
function showToast() {
  const toast = document.getElementById("toast");
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 2500);
}

// ── FORM VALIDATION ──────────────────────────────────────────────────────

/**
 * Validates a single form field.
 * @param {HTMLElement} field
 * @returns {boolean} true if valid
 */
function validateField(field) {
  const value = field.value.trim();
  let isValid = true;

  // Remove previous state
  field.classList.remove("is-invalid", "is-valid");

  // Required check
  if (!value) {
    isValid = false;
  }

  // Minimum length checks
  if (field.id === "taskName" && value.length > 0 && value.length < 3) {
    isValid = false;
  }
  if (field.id === "taskDesc" && value.length > 0 && value.length < 5) {
    isValid = false;
  }

  // Select check
  if (field.tagName === "SELECT" && value === "") {
    isValid = false;
  }

  field.classList.add(isValid ? "is-valid" : "is-invalid");
  return isValid;
}

/**
 * Validates all form fields on submit.
 * Returns true only if every field passes.
 * @returns {boolean}
 */
function validateForm() {
  const fields = [
    document.getElementById("taskName"),
    document.getElementById("taskDesc"),
    document.getElementById("taskAssigned"),
    document.getElementById("taskDue"),
    document.getElementById("taskStatus")
  ];

  let allValid = true;

  fields.forEach(field => {
    const valid = validateField(field);
    if (!valid) allValid = false;
  });

  return allValid;
}

// ── FORM SUBMIT ───────────────────────────────────────────────────────────

document.getElementById("taskForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const isValid = validateForm();
  if (!isValid) return; // Stop if any field is invalid

  // Build new task object
  const newTask = {
    id:          Date.now(),
    name:        document.getElementById("taskName").value.trim(),
    description: document.getElementById("taskDesc").value.trim(),
    assignedTo:  document.getElementById("taskAssigned").value.trim(),
    dueDate:     document.getElementById("taskDue").value,
    status:      document.getElementById("taskStatus").value,
    priority:    "LOW"
  };

  // Add to beginning of list
  tasks.unshift(newTask);
  renderTasks();
  showToast();

  // Reset form
  this.reset();
  this.querySelectorAll(".is-valid, .is-invalid").forEach(el => {
    el.classList.remove("is-valid", "is-invalid");
  });
});

// ── LIVE VALIDATION (on blur) ─────────────────────────────────────────────

["taskName", "taskDesc", "taskAssigned", "taskDue", "taskStatus"].forEach(id => {
  const el = document.getElementById(id);
  if (el) {
    el.addEventListener("blur", () => validateField(el));
  }
});

// ── INIT ─────────────────────────────────────────────────────────────────
renderTasks();
