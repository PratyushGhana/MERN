import React, { useState, useEffect } from 'react';

function App() {
  const [todos, setTodos] = useState([]);
  const [input, setInput] = useState('');

  useEffect(() => {
    fetch('/api/todos')
      .then(res => res.json())
      .then(data => setTodos(data));
  }, []);

  const addTodo = async () => {
    if (!input.trim()) return;
    const res = await fetch('/api/todos', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title: input })
    });
    const newTodo = await res.json();
    setTodos([...todos, newTodo]);
    setInput('');
  };

  const toggleComplete = async (id) => {
    const res = await fetch(`/api/todos/${id}/toggle`, { method: 'PUT' });
    const updated = await res.json();
    setTodos(todos.map(todo => todo._id === id ? updated : todo));
  };

  const deleteTodo = async (id) => {
    await fetch(`/api/todos/${id}`, { method: 'DELETE' });
    setTodos(todos.filter(todo => todo._id !== id));
  };

  return (
    <div style={{ maxWidth: 400, margin: '40px auto', fontFamily: 'Montserrat, Arial, sans-serif' }}>
      <h1>🌟 To-Do List</h1>
      <div>
        <input value={input} onChange={e => setInput(e.target.value)} placeholder="Add a task..." />
        <button onClick={addTodo}>Add</button>
      </div>
      <ul>
        {todos.map(todo => (
          <li key={todo._id} style={{ margin: '10px 0', display: 'flex', alignItems: 'center' }}>
            <span style={{ textDecoration: todo.completed ? 'line-through' : 'none', flex: 1 }}>{todo.title}</span>
            <button style={{ background: 'red', color: 'white', marginRight: 8 }} onClick={() => toggleComplete(todo._id)}>
              {todo.completed ? 'Undo' : 'Complete'}
            </button>
            <button style={{ background: '#555', color: 'white' }} onClick={() => deleteTodo(todo._id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
