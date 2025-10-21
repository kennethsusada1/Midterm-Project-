let tasks = [];

const taskInput = document.getElementById('taskInput');
const addTaskBtn = document.getElementById('addTask');
const taskTable = document.getElementById('taskTable').querySelector('tbody');
const markAllDoneBtn = document.getElementById('markAllDone');
const clearCompletedBtn = document.getElementById('clearCompleted');

function renderTasks() {
  taskTable.innerHTML = '';
  tasks.forEach((task, index) => {
    const row = document.createElement('tr');
    row.innerHTML = `
      <td>${index + 1}</td>
      <td class="${task.done ? 'done' : ''}">${task.name}</td>
      <td>${task.done ? 'Completed' : 'Pending'}</td>
    `;
    row.addEventListener('click', () => toggleTask(index));
    taskTable.appendChild(row);
  });
}

function addTask() {
  const taskName = taskInput.value.trim();
  if (taskName !== '') {
    tasks.push({ name: taskName, done: false });
    taskInput.value = '';
    renderTasks();
  }
}

function toggleTask(index) {
  tasks[index].done = !tasks[index].done;
  renderTasks();
}

function markAllDone() {
  tasks = tasks.map(task => ({ ...task, done: true }));
  renderTasks();
}

function clearCompleted() {
  tasks = tasks.filter(task => !task.done);
  renderTasks();
}

addTaskBtn.addEventListener('click', addTask);
markAllDoneBtn.addEventListener('click', markAllDone);
clearCompletedBtn.addEventListener('click', clearCompleted);
