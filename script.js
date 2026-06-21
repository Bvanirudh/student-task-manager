// DOM Elements
const taskForm = document.getElementById('task-form');
const taskInput = document.getElementById('task-input');
const taskList = document.getElementById('task-list');
const emptyState = document.getElementById('empty-state');

// Load tasks from LocalStorage on startup (or fallback to empty array)
let tasks = JSON.parse(localStorage.getItem('studentTasks')) || [];

// Initial render
renderTasks();

// Event Listener: Form Submit (Add Task)
taskForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const taskText = taskInput.value.trim();
    if (taskText === '') return;

    // Create a new task object
    const newTask = {
        id: Date.now(), // Unique ID based on timestamp
        text: taskText,
        completed: false
    };

    // Add to state and save
    tasks.push(newTask);
    saveAndRender();

    // Clear input field
    taskInput.value = '';
});

// Function to handle rendering logic
function renderTasks() {
    // Clear current visible list
    taskList.innerHTML = '';

    // Handle empty state visibility
    if (tasks.length === 0) {
        emptyState.style.display = 'block';
    } else {
        emptyState.style.display = 'none';
    }

    // Build task elements dynamically
    tasks.forEach(task => {
        const li = document.createElement('li');
        li.className = `task-item ${task.completed ? 'completed' : ''}`;
        
        li.innerHTML = `
            <span class="task-text">${escapeHTML(task.text)}</span>
            <div class="task-actions">
                <button class="action-btn complete-btn" onclick="toggleComplete(${task.id})" title="Mark Complete">
                    <i class="fa-solid ${task.completed ? 'fa-circle-left' : 'fa-circle-check'}"></i>
                </button>
                <button class="action-btn delete-btn" onclick="deleteTask(${task.id})" title="Delete Task">
                    <i class="fa-solid fa-trash"></i>
                </button>
            </div>
        `;
        taskList.appendChild(li);
    });
}

// Function: Toggle Task Completion Status
function toggleComplete(id) {
    tasks = tasks.map(task => {
        if (task.id === id) {
            return { ...task, completed: !task.completed };
        }
        return task;
    });
    saveAndRender();
}

// Function: Delete Task
function deleteTask(id) {
    tasks = tasks.filter(task => task.id !== id);
    saveAndRender();
}

// Function: Save array state to LocalStorage and refresh UI
function saveAndRender() {
    localStorage.setItem('studentTasks', JSON.stringify(tasks));
    renderTasks();
}

// Helper: Basic security function to prevent XSS if students enter code snippet HTML
function escapeHTML(str) {
    return str.replace(/&/g, "&amp;")
              .replace(/</g, "&lt;")
              .replace(/>/g, "&gt;")
              .replace(/"/g, "&quot;")
              .replace(/'/g, "&#039;");
}