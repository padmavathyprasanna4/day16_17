let tasks = JSON.parse(localStorage.getItem('tasks')) || [];

// Add Task
function addTask() {
  const name = document.getElementById('taskName').value.trim();
  const category = document.getElementById('taskCategory').value;
  const dueDate = document.getElementById('dueDate').value;

  if (!name || !category || !dueDate) {
    alert('Please fill all fields.');
    return;
  }

  tasks.push({ name, category, dueDate, completed: false });
  saveAndDisplay();
  clearInputs();
}

// Delete Task
function deleteTask(index) {
  if (confirm('Are you sure you want to delete this task?')) {
    tasks.splice(index, 1);
    saveAndDisplay();
  }
}

// Toggle Completed Status
function toggleCompleted(index) {
  tasks[index].completed = !tasks[index].completed;
  saveAndDisplay();
}

// Display Tasks
function displayTasks() {
  const tbody = document.querySelector('#taskTable tbody');
  tbody.innerHTML = '';
  
  const filter = document.getElementById('statusFilter').value;
  
  let filteredTasks = tasks.slice(); // copy array
  if(filter === 'completed') {
    filteredTasks = filteredTasks.filter(task => task.completed);
  } else if(filter === 'pending') {
    filteredTasks = filteredTasks.filter(task => !task.completed);
  }

  // Sort by due date (oldest first)
  filteredTasks.sort((a, b) => new Date(a.dueDate) - new Date(b.dueDate));

  filteredTasks.forEach((task, index) => {
    const row = document.createElement('tr');
    row.innerHTML = `
      <td class="${task.completed ? 'completed' : ''}">${task.name}</td>
      <td>${task.category}</td>
      <td>${task.dueDate}</td>
      <td>${task.completed ? 'Completed' : 'Pending'}</td>
      <td>
        <button class="action-btn" onclick="toggleCompleted(${index})">${task.completed ? 'Undo' : 'Complete'}</button>
        <button class="delete-btn" onclick="deleteTask(${index})">Delete</button>
      </td>
    `;
    tbody.appendChild(row);
  });
}

// Save to LocalStorage and update table
function saveAndDisplay() {
  localStorage.setItem('tasks', JSON.stringify(tasks));
  displayTasks();
}

// Clear input fields
function clearInputs() {
  document.getElementById('taskName').value = '';
  document.getElementById('taskCategory').value = '';
  document.getElementById('dueDate').value = '';
}

// Initial display
displayTasks();