import React, { useState } from 'react';

function AddTaskForm({ onAddTask }) {
  const [taskTitle, setTaskTitle] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();

    // Validation
    if (taskTitle.trim() === '') {
      alert('Please enter a task title');
      return;
    }

    // Add task
    onAddTask(taskTitle);

    // Clear input
    setTaskTitle('');
  };

  return (
    <form className="add-task-form" onSubmit={handleSubmit}>
      <div className="form-group">
        <input
          type="text"
          className="add-task-input"
          placeholder="Add a new task..."
          value={taskTitle}
          onChange={(e) => setTaskTitle(e.target.value)}
        />
        <button type="submit" className="add-task-button">
          Add
        </button>
      </div>
    </form>
  );
}

export default AddTaskForm;
