// frontend/src/components/TaskForm.jsx
import React, { useState } from 'react';
import API from '../api/api';

export default function TaskForm({ onTaskAdded }) {
  const [title, setTitle] = useState('');

  const submit = async (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    try {
      const res = await API.post('/tasks', { title: title.trim() });
      onTaskAdded(res.data);
      setTitle('');
    } catch (err) {
      console.error('Erreur ajout tâche:', err);
      alert('Erreur lors de l\'ajout');
    }
  };

  return (
    <form onSubmit={submit}>
      <input
        type="text"
        value={title}
        placeholder="Ajouter une tâche"
        onChange={(e) => setTitle(e.target.value)}
      />
      <button type="submit">Ajouter</button>
    </form>
  );
}
