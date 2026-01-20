import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './App.css';
import Todo from './components/Todo';

function App() {
  const [task, setTask] = useState("");
  const [category, setCategory] = useState("2025");
  const [items, setItems] = useState([]);

  // Backend URL-ah constant-ah vechikalam
  const API_URL = "http://localhost:8080/api/tasks";

  // Page load aagumbothu database-la irunthu data edukka
  useEffect(() => {
    const fetchTasks = async () => {
      try {
        const response = await axios.get(`${API_URL}/all`);
        setItems(response.data);
      } catch (error) {
        console.error("Backend link failed!", error);
      }
    };
    fetchTasks();
  }, []);

  const addItem = async () => {
    if (task.trim() === "") return;
    try {
      const newTask = { text: task, year: category, completed: false };
      
      // Backend-ku data anupuroom
      const response = await axios.post(`${API_URL}/add`, newTask);
      
      setItems([...items, response.data]);
      setTask(""); 
    } catch (error) {
      alert("Backend server run aagala or URL thappu!");
    }
  };

  return (
    <div className="App" style={{ backgroundColor: '#121212', minHeight: '100vh', color: 'white', padding: '20px' }}>
      <h1>My Life Tracker 🚀</h1>
      <div className="input-container">
        <input value={task} onChange={(e) => setTask(e.target.value)} placeholder="Type here..." />
        <select value={category} onChange={(e) => setCategory(e.target.value)}>
          <option value="2025">2025 (Achieved)</option>
          <option value="2026">2026 (Roadmap)</option>
        </select>
        <button onClick={addItem} style={{ backgroundColor: '#7b2cbf', color: 'white' }}>Add</button>
      </div>

      <div style={{ display: 'flex', justifyContent: 'center', gap: '20px', marginTop: '30px' }}>
        <div className="card" style={{ backgroundColor: 'white', color: 'black', padding: '20px', borderRadius: '15px', width: '350px' }}>
          <h2 style={{ backgroundColor: '#7b2cbf', color: 'white', padding: '5px' }}>🗓️ 2025 Achievements</h2>
          {items.filter(i => i.year === "2025").map(val => <Todo key={val.id} text={val.text} />)}
        </div>
        <div className="card" style={{ backgroundColor: 'white', color: 'black', padding: '20px', borderRadius: '15px', width: '350px' }}>
          <h2 style={{ backgroundColor: '#7b2cbf', color: 'white', padding: '5px' }}>🎯 2026 Roadmap</h2>
          {items.filter(i => i.year === "2026").map(val => <Todo key={val.id} text={val.text} />)}
        </div>
      </div>
    </div>
  );
}

export default App;