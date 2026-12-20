import { useState, useEffect } from 'react';
import { deleteTask, toggleTaskCompletion } from '../api';

const TaskList = ({ tasks, onEdit, onDelete, onToggle }) => {
  const [filter, setFilter] = useState('all'); // 'all', 'completed', 'pending'

  const filteredTasks = tasks.filter((task) => {
    if (filter === 'completed') return task.completed;
    if (filter === 'pending') return !task.completed;
    return true;
  });

  const [editingTaskId, setEditingTaskId] = useState(null);
  const [editingTitle, setEditingTitle] = useState('');
  const [editingDescription, setEditingDescription] = useState('');

  useEffect(() => {
    // Initialize editing state for all tasks when component mounts
    // This is handled per-task via editingTaskId state
  }, [tasks]);

  const handleToggleCompletion = async (taskId) => {
    try {
      await onToggle(taskId);
    } catch (error) {
      console.error('Failed to toggle completion:', error);
    }
  };

  const handleDelete = async (taskId) => {
    try {
      await onDelete(taskId);
    } catch (error) {
      console.error('Failed to delete task:', error);
    }
  };

  const handleSaveEdit = async (taskId) => {
    if (!editingTitle.trim() || !editingDescription.trim()) {
      alert('Title and description are required');
      return;
    }
    try {
      await onEdit(taskId, editingTitle, editingDescription);
      setEditingTaskId(null);
      setEditingTitle('');
      setEditingDescription('');
    } catch (error) {
      console.error('Failed to edit task:', error);
      alert('Failed to update task. Please try again.');
    }
  };

  const handleCancelEdit = () => {
    setEditingTaskId(null);
    setEditingTitle('');
    setEditingDescription('');
  };

  if (filteredTasks.length === 0) {
    return (
      <div className="empty-state">
        <p>{filter === 'completed' ? 'No completed tasks' : 'No pending tasks'}</p>
        <button onClick={() => setFilter('all')} className="reset-filter">Show All</button>
      </div>
    );
  }

  return (
    <div className="task-list">
      <div className="task-toolbar">
        <span>Tasks ({filteredTasks.length})</span>
        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          className="filter-select"
        >
          <option value="all">All</option>
          <option value="pending">Pending</option>
          <option value="completed">Completed</option>
        </select>
      </div>

      {filteredTasks.map((task) => (
        <div
          key={task._id}
          className={`task-item ${task.completed ? 'completed' : ''}`}
        >
          <div className="task-content">
            {editingTaskId === task._id ? (
              <form
                className="edit-form"
                onSubmit={(event) => {
                  event.preventDefault();
                  handleSaveEdit(task._id);
                }}
              >
                <input
                  type="text"
                  value={editingTitle}
                  onChange={(e) => setEditingTitle(e.target.value)}
                  placeholder="Task title"
                  required
                />
                <textarea
                  value={editingDescription}
                  onChange={(e) => setEditingDescription(e.target.value)}
                  placeholder="Task description"
                  rows={2}
                  required
                ></textarea>
                <div className="edit-actions">
                  <button type="submit" className="btn-save">Save</button>
                  <button type="button" onClick={handleCancelEdit} className="btn-cancel">Cancel</button>
                </div>
              </form>
            ) : (
              <>
                <div className="task-info">
                  <h4>{task.title}</h4>
                  <p>{task.description}</p>
                </div>
                <div className="task-actions">
                  <span className={`task-status ${task.completed ? 'completed' : 'pending'}`}>
                    {task.completed ? 'Completed' : 'Pending'}
                  </span>
                  <button
                    onClick={() => handleToggleCompletion(task._id)}
                    className="btn-toggle"
                    aria-label={task.completed ? 'Mark as pending' : 'Mark as completed'}
                  >
                    {task.completed ? 'Mark as pending' : 'Mark as completed'}
                  </button>
                  <button
                    onClick={() => setEditingTaskId(task._id)}
                    className="btn-edit"
                    aria-label="Edit task"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(task._id)}
                    className="btn-delete"
                    aria-label="Delete task"
                  >
                    Delete
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      ))}
    </div>
  );
};

export default TaskList;