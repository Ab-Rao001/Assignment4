import React from 'react';

function TaskItem({ task, onDelete }) {
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className={`task-item ${task.completed ? 'completed' : ''}`}>
      <div className="task-content">
        <p className="task-title">{task.title}</p>
        <p className="task-date">Created: {formatDate(task.createdAt)}</p>
      </div>
      <button
        className="delete-button"
        onClick={() => {
          if (window.confirm('Are you sure you want to delete this task?')) {
            onDelete(task._id);
          }
        }}
      >
        Delete
      </button>
    </div>
  );
}

export default TaskItem;
