// frontend/src/App.jsx
import React, { useEffect, useState } from 'react';
import API from './api/api';
import TaskForm from './components/TaskForm';
import TaskList from './components/TaskList';

export default function App() {
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    const fetch = async () => {
      try {
        const res = await API.get('/tasks');
        setTasks(res.data);
      } catch (err) {
        console.error('Erreur récupération tâches:', err);
      }
    };
    fetch();
  }, []);

  return (
    <div style={{ padding: 20 }}>
      <h1>Liste des Tâches</h1>
      <TaskForm onTaskAdded={(t) => setTasks(prev => [t, ...prev])} />
      <TaskList tasks={tasks} setTasks={setTasks} />
    </div>
  );
}
