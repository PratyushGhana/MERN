const express = require('express');
const fs = require('fs');
const app = express();
const port = 3000;

app.use(express.json());
app.use(express.static('public'));


const filePath = './tasks.json';

// 🔹 Helper: Load tasks from file
function loadTasks() {
  if (fs.existsSync(filePath)) {
    const data = fs.readFileSync(filePath);
    return JSON.parse(data);
  }
  return [];
}

// 🔹 Helper: Save tasks to file
function saveTasks(tasks) {
  fs.writeFileSync(filePath, JSON.stringify(tasks, null, 2));
}

// 🔹 Load initial tasks
let tasks = loadTasks();

// Routes
app.get('/', (req, res) => {
  res.send('Welcome to To-Do API with File Storage!');
});

// Get all tasks
app.get('/tasks', (req, res) => {
  res.json(tasks);
});

// --- Backward-compatible API: /api/todos (maps to existing /tasks)
app.get('/api/todos', (req, res) => {
  res.json(tasks);
});

// Add a new task
app.post('/tasks', (req, res) => {
  const newTask = { id: tasks.length + 1, ...req.body };
  tasks.push(newTask);
  saveTasks(tasks);
  res.status(201).json(newTask);
});

// POST /api/todos -> create
app.post('/api/todos', (req, res) => {
  const newTask = { id: tasks.length + 1, ...req.body };
  tasks.push(newTask);
  saveTasks(tasks);
  res.status(201).json(newTask);
});

// Update a task
app.put('/tasks/:id', (req, res) => {
  const taskId = parseInt(req.params.id);
  const task = tasks.find(t => t.id === taskId);

  if (task) {
    Object.assign(task, req.body);
    saveTasks(tasks);
    res.json(task);
  } else {
    res.status(404).json({ message: 'Task not found' });
  }
});

// PUT /api/todos/:id -> update
app.put('/api/todos/:id', (req, res) => {
  const taskId = parseInt(req.params.id);
  const task = tasks.find(t => t.id === taskId);

  if (task) {
    Object.assign(task, req.body);
    saveTasks(tasks);
    res.json(task);
  } else {
    res.status(404).json({ message: 'Task not found' });
  }
});

// Delete a task
app.delete('/tasks/:id', (req, res) => {
  const taskId = parseInt(req.params.id);
  tasks = tasks.filter(t => t.id !== taskId);
  saveTasks(tasks);
  res.json({ message: 'Task deleted' });
});

// DELETE /api/todos/:id -> delete
app.delete('/api/todos/:id', (req, res) => {
  const taskId = parseInt(req.params.id);
  tasks = tasks.filter(t => t.id !== taskId);
  saveTasks(tasks);
  res.json({ message: 'Task deleted' });
});

// Start server
app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
