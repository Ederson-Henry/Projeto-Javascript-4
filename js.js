document.addEventListener("DOMContentLoaded", () => {
  const taskInput = document.getElementById("new-task");
  const addTaskBtn = document.getElementById("add-task");
  const taskList = document.getElementById("task-list");
  const dateEl = document.getElementById("date");
  const quoteEl = document.getElementById("quote");
  const themeToggle = document.getElementById("theme-toggle");

  const quotes = [
    "Você é mais forte do que imagina.",
    "Pequenos passos ainda são progresso.",
    "A disciplina vence a motivação.",
    "Um dia de cada vez.",
    "O sucesso é a soma de esforços diários."
  ];

  // Data
  dateEl.textContent = new Date().toLocaleDateString("pt-BR", {
    weekday: "long",
    day: "numeric",
    month: "long"
  });

  // Frase motivacional aleatória
  quoteEl.textContent = quotes[Math.floor(Math.random() * quotes.length)];

  // Carregar tarefas do localStorage
  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

  // Renderizar tarefas
  function renderTasks() {
    taskList.innerHTML = "";
    tasks.forEach((task, index) => {
      const li = document.createElement("li");
      li.textContent = task.text;
      if (task.done) li.classList.add("completed");

      const removeBtn = document.createElement("button");
      removeBtn.textContent = "❌";
      removeBtn.title = "Remover tarefa";

      removeBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        tasks.splice(index, 1);
        saveTasks();
        renderTasks();
      });

      li.addEventListener("click", () => {
        tasks[index].done = !tasks[index].done;
        saveTasks();
        renderTasks();
      });

      li.appendChild(removeBtn);
      taskList.appendChild(li);
    });
  }

  function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }

  function addTask() {
    const text = taskInput.value.trim();
    if (text === "") return;

    tasks.push({ text, done: false });
    saveTasks();
    renderTasks();
    taskInput.value = "";
  }

  // Clique no botão
  addTaskBtn.addEventListener("click", (e) => {
    e.preventDefault();
    addTask();
  });

  // Pressionar Enter
  taskInput.addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      addTask();
    }
  });

  // Tema claro/escuro
  themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("dark");
    const darkMode = document.body.classList.contains("dark");
    themeToggle.textContent = darkMode ? "☀️" : "🌙";
    localStorage.setItem("theme", darkMode ? "dark" : "light");
  });

  // Carregar tema salvo
  if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark");
    themeToggle.textContent = "☀️";
  }

  // Inicializar
  renderTasks();
});
