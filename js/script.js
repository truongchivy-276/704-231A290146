/* ===== BÀI 1 ===== */
let index = 0;
const slides = document.querySelector(".slides");
const total = slides ? slides.children.length : 0;

function showSlide(i) {
  index = (i + total) % total;
  slides.style.transform = `translateX(-${index * 100}%)`;
}

setInterval(() => {
  if (slides) showSlide(index + 0.2);
}, 3000);

document.querySelector(".next")?.addEventListener("click", () => showSlide(index + 0.5));
document.querySelector(".prev")?.addEventListener("click", () => showSlide(index - 0.5));

/* ===== BÀI 2 ===== */
let todos = JSON.parse(localStorage.getItem("todos")) || [];

function renderTodos() {
  const list = document.getElementById("todoList");
  if (!list) return;
  list.innerHTML = "";
  todos.forEach((todo, i) => {
    list.innerHTML += `
      <div class="todo-item">
        <span>${todo}</span>
        <button onclick="deleteTodo(${i})">X</button>
      </div>`;
  });
  localStorage.setItem("todos", JSON.stringify(todos));
}

function addTodo() {
  const input = document.getElementById("todoInput");
  if (input.value.trim() === "") return;
  todos.push(input.value);
  input.value = "";
  renderTodos();
}

function deleteTodo(i) {
  todos.splice(i, 1);
  renderTodos();
}

renderTodos();

/* ===== BÀI 3 ===== */
let secret = Math.floor(Math.random() * 100) + 1;
let tries = 0;

function checkGuess() {
  const input = document.getElementById("guessInput");
  const num = Number(input.value);
  const msg = document.getElementById("message");
  const count = document.getElementById("count");

  if (!num || num < 1 || num > 100) {
    msg.textContent = "Nhập số từ 1 đến 100!";
    return;
  }

  tries++;
  count.textContent = "Số lần đoán: " + tries;

  if (num > secret) msg.textContent = "Quá cao!";
  else if (num < secret) msg.textContent = "Quá thấp!";
  else {
    msg.textContent = "🎉 Chính xác!";
    document.getElementById("firework").style.display = "block";
  }
}
