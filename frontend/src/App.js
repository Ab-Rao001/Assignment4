import React, { useState, useEffect } from 'react';
import axios from 'axios';
import TaskList from './components/TaskList';
import AddTaskForm from './components/AddTaskForm';
import './App.css';

function App() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch tasks from backend
  const fetchTasks = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await axios.get('/tasks');
      setTasks(response.data);
    } catch (err) {
      console.error('Error fetching tasks:', err);
      setError('Failed to fetch tasks. Please try again later.');
    } finally {
      setLoading(false);
    }
  };

  // Fetch tasks on component mount
  useEffect(() => {
    fetchTasks();
  }, []);

  // Add new task
  const handleAddTask = async (title) => {
    try {
      const response = await axios.post('/tasks', { title });
      setTasks([response.data, ...tasks]);
      setError(null);
    } catch (err) {
      console.error('Error adding task:', err);
      setError('Failed to add task. Please try again.');
    }
  };

  // Delete task
  const handleDeleteTask = async (id) => {
    try {
      await axios.delete(`/tasks/${id}`);
      setTasks(tasks.filter(task => task._id !== id));
      setError(null);
    } catch (err) {
      console.error('Error deleting task:', err);
      setError('Failed to delete task. Please try again.');
    }
  };

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>📝 Task Manager</h1>
        <p>Keep track of your tasks easily</p>
      </header>

      <main className="app-main">
        {/* Add Task Form */}
        <AddTaskForm onAddTask={handleAddTask} />

        {/* Error Message */}
        {error && <div className="error-message">{error}</div>}

        {/* Loading State */}
        {loading ? (
          <div className="loading-message">Loading tasks...</div>
        ) : (
          <>
            {/* Task List */}
            {tasks.length === 0 ? (
              <div className="empty-state">
                <p>No tasks yet! Add one to get started. 🚀</p>
              </div>
            ) : (
              <TaskList tasks={tasks} onDeleteTask={handleDeleteTask} />
            )}
          </>
        )}
      </main>
    </div>
  );
}

export default App;
