//ESTADO DE LA APLICACIÓN
let tasks = [];

//SELECCIÓN DE ELEMENTOS DEL DOM
const taskCounter = document.getElementById("taskCounter");
const taskInput = document.getElementById("taskInput");
const addTaskBtn = document.getElementById("addTaskBtn");
const taskList = document.getElementById("taskList");
const clearCompletedBtn = document.getElementById("clearCompletedBtn");

//FUNCIONES
function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function renderTasks() {
  taskList.innerHTML = "";

  tasks.forEach((task, index) => {
    const li = document.createElement("li");
    li.textContent = task.text;

    if (task.completed) {
      li.classList.add("completed");
    }

    // Evento de un solo clic: Marcar como completada
    li.addEventListener("click", () => {
      task.completed = !task.completed;
      saveTasks();
      renderTasks();
    });

    // Evento de doble clic: Confirmar y Eliminar
    li.addEventListener("dblclick", (e) => {
      e.stopPropagation(); 
      if (confirm("¿Eliminar esta tarea?")) {
        tasks.splice(index, 1);
        saveTasks();
        renderTasks();
      }
    });

    taskList.appendChild(li);
  });

  const completed = tasks.filter(task => task.completed).length;
  if (taskCounter) {
    taskCounter.textContent = `Tareas: ${tasks.length} | Completadas: ${completed}`;
  }
}

//LÓGICA DE CARGA INICIAL
const savedTasks = localStorage.getItem("tasks");
if (savedTasks) {
  tasks = JSON.parse(savedTasks);
  renderTasks();
}

//EVENTOS
addTaskBtn.addEventListener("click", () => {
  const taskText = taskInput.value.trim();
  if (taskText === "") return;

  tasks.push({
    text: taskText,
    completed: false
  });

  saveTasks();
  renderTasks();
  taskInput.value = "";
});

taskInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    addTaskBtn.click();
  }
});

clearCompletedBtn.addEventListener("click", () => {
  if (confirm("¿Eliminar todas las tareas completadas?")) {
    tasks = tasks.filter(task => !task.completed);
    saveTasks();
    renderTasks();
  }
});
