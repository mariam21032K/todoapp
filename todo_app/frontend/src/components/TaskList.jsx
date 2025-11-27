// frontend/src/components/TaskList.jsx
import React from 'react';
import API from '../api/api';

export default function TaskList({ tasks, setTasks }) {
  const toggle = async (id) => {
    try {
      const res = await API.patch(`/tasks/${id}`);
      setTasks(prev => prev.map(t => t._id === id ? res.data : t));
    } catch (err) {
      console.error(err);
    }
  };

  const remove = async (id) => {
    try {
      await API.delete(`/tasks/${id}`);
      setTasks(prev => prev.filter(t => t._id !== id));
    } catch (err) {
      console.error(err);
    }
  };

  if (tasks.length === 0) return <p>Aucune tâche à afficher</p>;

  return (
    <ul>
      {tasks.map(task => (
        <li key={task._id}>
          <span style={{ textDecoration: task.completed ? 'line-through' : 'none' }}>
            {task.title}
          </span>
          <button onClick={() => toggle(task._id)}>
            {task.completed ? 'Annuler' : 'Terminé'}
          </button>
          <button onClick={() => remove(task._1d)}>Supprimer</button>
        </li>
      ))}
    </ul>
  );
}
