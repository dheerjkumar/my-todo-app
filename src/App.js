import React, { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [task, setTask] = useState("");
  const [items, setItems] = useState([]);
  const [isEditing, setIsEditing] = useState(null); // Tracks the ID of the item being edited
  const [editText, setEditText] = useState(""); // Tracks the new text during editing

  useEffect(() => {
    const savedItems = JSON.parse(localStorage.getItem("todoList"));
    if (savedItems) setItems(savedItems);
  }, []);

  useEffect(() => {
    localStorage.setItem("todoList", JSON.stringify(items));
  }, [items]);

  function addItem() {
    if (!task) return;
    const newItem = {
      id: Math.floor(Math.random() * 1000),
      value: task,
      completed: false // Added a completed status
    };
    setItems(oldList => [...oldList, newItem]);
    setTask("");
  }

  // Feature: Pressing "Enter" to add task
  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      isEditing !== null ? saveEdit(isEditing) : addItem();
    }
  };

  function deleteItem(id) {
    setItems(items.filter(item => item.id !== id));
  }

  // Feature: Toggle completion
  function toggleComplete(id) {
    setItems(items.map(item => 
      item.id === id ? { ...item, completed: !item.completed } : item
    ));
  }

  // Feature: Edit Task
  function startEdit(item) {
    setIsEditing(item.id);
    setEditText(item.value);
  }

  function saveEdit(id) {
    setItems(items.map(item => 
      item.id === id ? { ...item, value: editText } : item
    ));
    setIsEditing(null);
    setEditText("");
  }

  return (
    <div className="App">
      <h1>Task Manager</h1>
      
      <div className="input-section">
        <input
          type="text"
          placeholder="Add a new task..."
          value={task}
          onChange={e => setTask(e.target.value)}
          onKeyPress={handleKeyPress} // Enter key support
        />
        <button onClick={addItem}>Add</button>
      </div>

      <ul>
        {items.map(item => (
          <li key={item.id} className={item.completed ? "completed" : ""}>
            {isEditing === item.id ? (
              <input 
                className="edit-input"
                value={editText} 
                onChange={(e) => setEditText(e.target.value)}
                onKeyPress={handleKeyPress}
              />
            ) : (
              <span onClick={() => toggleComplete(item.id)}>{item.value}</span>
            )}

            <div className="actions">
              {isEditing === item.id ? (
                <button className="save-btn" onClick={() => saveEdit(item.id)}>Save</button>
              ) : (
                <button className="edit-btn" onClick={() => startEdit(item)}>Edit</button>
              )}
              <button className="delete-btn" onClick={() => deleteItem(item.id)}>X</button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;