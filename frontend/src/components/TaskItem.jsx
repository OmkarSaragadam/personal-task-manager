import { useNavigate } from 'react-router-dom';

const TaskItem = ({ task, onEdit, onDelete, onToggle }) => {
  const navigate = useNavigate();

  const handleToggle = async () => {
    await onToggle(task._id);
  };

  const handleDeleteClick = async () => {
    if (confirm('Are you sure you want to delete this task?')) {
      await onDelete(task._id);
    }
  };

  const handleEditClick = async () => {
    const title = prompt('Enter new title:', task.title);
    const description = prompt('Enter new description:', task.description);
    if (title && description) {
      await onEdit(task._id, title, description);
    }
  };

  return (
    <div className="task-item">
      <div className="task-info">
        <h4>{task.title}</h4>
        <p>{task.description}</p>
      </div>
      <div className="task-actions">
        <button onClick={handleToggle} className="btn-toggle">
          {task.completed ? 'Pending' : 'Completed'}
        </button>
        <button onClick={handleEditClick} className="btn-edit">Edit</button>
        <button onClick={handleDeleteClick} className="btn-delete">Delete</button>
      </div>
    </div>
  );
};

export default TaskItem;