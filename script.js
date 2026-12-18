// ===== 1. FULL STACK =====

// Layer descriptions shown when a button is clicked
const layers = {
  frontend: {
    title: "Front end: what the user sees in the browser",
    text: "Built with HTML, CSS and JavaScript. It shows data, collects input and sends requests to the server."
  },
  backend: {
    title: "Back end: the server logic",
    text: "Code such as Node.js and Express that receives requests, validates them, applies the rules and talks to the database."
  },
  database: {
    title: "Database: where data is stored",
    text: "MongoDB or an SQL database keeps records permanently so they are still there after the page is closed."
  }
};

const layerButtons = document.querySelectorAll(".layer-btn");
const layerBox = document.getElementById("layer-box");

layerButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    const info = layers[button.dataset.layer];
    layerButtons.forEach(function (b) { b.classList.remove("active"); });
    button.classList.add("active");
    layerBox.innerHTML = "";
    const h = document.createElement("h4");
    h.className = "h6";
    h.textContent = info.title;
    const p = document.createElement("p");
    p.className = "mb-0";
    p.textContent = info.text;
    layerBox.append(h, p);
  });
});

// Request demo: front end -> back end -> database
const database = [];            // pretend database table
const flow = document.getElementById("flow");
const taskInput = document.getElementById("task-input");

function addStep(kind, message) {
  const li = document.createElement("li");
  li.className = kind;
  li.textContent = message;
  flow.appendChild(li);
}

// Pretend server: validates the request and writes to the database
function fakeServer(request) {
  const title = (request.body.title || "").trim();
  if (!title) {
    return { status: 400, body: { error: "title is required" } };
  }
  const row = { id: database.length + 1, title: title };
  database.push(row);
  return { status: 201, body: row, saved: row };
}

document.getElementById("send-btn").addEventListener("click", function () {
  flow.innerHTML = "";
  const request = { method: "POST", url: "/api/tasks", body: { title: taskInput.value } };

  addStep("front", "Front end sends: " + request.method + " " + request.url + " " + JSON.stringify(request.body));

  const response = fakeServer(request);
  addStep("back", "Back end validates and answers: " + response.status + " " + JSON.stringify(response.body));

  if (response.saved) {
    addStep("data", "Database now holds " + database.length + " row(s): " + JSON.stringify(database));
    addStep("front", "Front end shows the new task: " + response.saved.title);
    taskInput.value = "";
  } else {
    addStep("error", "Front end shows the error: " + response.body.error);
  }
});

// ===== 2. HTML FORM =====
const signupForm = document.getElementById("signup-form");
const formResult = document.getElementById("form-result");

signupForm.addEventListener("submit", function (event) {
  event.preventDefault();
  signupForm.classList.add("was-validated");

  if (!signupForm.checkValidity()) {
    formResult.classList.add("d-none");
    return;
  }

  const name = document.getElementById("name").value;
  const level = document.getElementById("level").value;
  formResult.textContent = "Thanks " + name + ". You joined as a " + level.toLowerCase() + ".";
  formResult.classList.remove("d-none");
});

// ===== 3. CSS FLEXBOX DEMO =====
const stage = document.getElementById("flex-stage");
const justify = document.getElementById("justify");
const gap = document.getElementById("gap");
const gapOut = document.getElementById("gap-out");
const cssCode = document.getElementById("css-code");

function updateFlex() {
  stage.style.justifyContent = justify.value;
  stage.style.gap = gap.value + "px";
  gapOut.textContent = gap.value;
  cssCode.textContent =
    ".flex-stage {\n" +
    "  display: flex;\n" +
    "  justify-content: " + justify.value + ";\n" +
    "  gap: " + gap.value + "px;\n" +
    "}";
}

justify.addEventListener("input", updateFlex);
gap.addEventListener("input", updateFlex);
updateFlex();

// ===== 4. BOOTSTRAP ALERT =====
const alertArea = document.getElementById("alert-area");
let alertCount = 0;

document.getElementById("alert-btn").addEventListener("click", function () {
  alertCount++;
  const wrapper = document.createElement("div");
  wrapper.className = "alert alert-success alert-dismissible fade show";
  wrapper.setAttribute("role", "alert");
  wrapper.innerHTML =
    "Alert number " + alertCount + " was created with JavaScript." +
    '<button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>';
  alertArea.appendChild(wrapper);
});

// ===== 5. JAVASCRIPT TO-DO LIST =====
let todos = [
  { id: 1, text: "Read the Bootstrap grid documentation", done: true },
  { id: 2, text: "Finish the ePortfolio", done: false }
];
let nextId = 3;

const todoForm = document.getElementById("todo-form");
const todoInput = document.getElementById("todo-input");
const todoError = document.getElementById("todo-error");
const todoList = document.getElementById("todo-list");
const todoStats = document.getElementById("todo-stats");

function renderTodos() {
  todoList.innerHTML = "";

  todos.forEach(function (todo) {
    const li = document.createElement("li");
    li.className = "list-group-item d-flex align-items-center gap-2" + (todo.done ? " done" : "");

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.className = "form-check-input mt-0";
    checkbox.id = "todo-" + todo.id;
    checkbox.checked = todo.done;
    checkbox.addEventListener("change", function () {
      todo.done = checkbox.checked;
      renderTodos();
    });

    const label = document.createElement("label");
    label.htmlFor = checkbox.id;
    label.textContent = todo.text;

    const remove = document.createElement("button");
    remove.className = "btn btn-sm btn-outline-danger";
    remove.textContent = "Delete";
    remove.setAttribute("aria-label", "Delete " + todo.text);
    remove.addEventListener("click", function () {
      todos = todos.filter(function (t) { return t.id !== todo.id; });
      renderTodos();
    });

    li.append(checkbox, label, remove);
    todoList.appendChild(li);
  });

  const doneCount = todos.filter(function (t) { return t.done; }).length;
  todoStats.textContent = todos.length
    ? doneCount + " of " + todos.length + " tasks done"
    : "No tasks yet. Add one above.";
}

todoForm.addEventListener("submit", function (event) {
  event.preventDefault();
  const text = todoInput.value.trim();

  if (text === "") {
    todoError.textContent = "Type a task before adding it.";
    return;
  }
  const duplicate = todos.some(function (t) { return t.text.toLowerCase() === text.toLowerCase(); });
  if (duplicate) {
    todoError.textContent = "That task is already on the list.";
    return;
  }

  todoError.textContent = "";
  todos.push({ id: nextId++, text: text, done: false });
  todoInput.value = "";
  renderTodos();
});

renderTodos();
