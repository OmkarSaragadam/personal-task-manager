import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import TaskForm from './components/TaskForm';
import TaskList from './components/TaskList';
import { getTasks, createTask, updateTask, deleteTask, toggleTaskCompletion, getTaskStats } from './api';
import './App.css';

// Navigation component
const Navigation = () => {
  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <Link to="/">Personal Task Manager</Link>
      </div>
    </nav>
  );
};

// StatsCard component
const StatsCard = ({ total, completed, pending }) => {
  return (
    <div className="stats-grid">
      <div className="stat-card total">
        <h3>Total</h3>
        <h2>{total}</h2>
      </div>
      <div className="stat-card completed">
        <h3>Completed</h3>
        <h2>{completed}</h2>
      </div>
      <div className="stat-card pending">
        <h3>Pending</h3>
        <h2>{pending}</h2>
      </div>
    </div>
  );
};

function App() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [stats, setStats] = useState({ total: 0, completed: 0, pending: 0 });

  // Fetch tasks and stats on component mount
  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      try {
        // Fetch all tasks
        const tasksData = await getTasks();
        setTasks(tasksData.data || tasksData);

        // Fetch task statistics
        const statsData = await getTaskStats();
        setStats({
          total: statsData.totalTasks || 0,
          completed: statsData.completedTasks || 0,
          pending: statsData.pendingTasks || 0,
        });
      } catch (error) {
        setError('Failed to load data. Please refresh the page.');
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  useEffect(() => {
    setStats({
      total: tasks.length,
      completed: tasks.filter((task) => task.completed).length,
      pending: tasks.filter((task) => !task.completed).length,
    });
  }, [tasks]);

  const handleAddTask = async (title, description) => {
    const response = await createTask(title, description);
    setTasks((prev) => [response.data, ...prev]);
  };

  const handleEditTask = async (id, title, description) => {
    await updateTask(id, title, description);
    setTasks(
      tasks.map((task) =>
        task._id === id ? { ...task, title, description } : task
      )
    );
  };

  const handleDeleteTask = async (id) => {
    await deleteTask(id);
    setTasks(tasks.filter((task) => task._id !== id));
  };

  const handleToggleCompletion = async (id) => {
    await toggleTaskCompletion(id);
    setTasks(
      tasks.map((task) =>
        task._id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  if (loading) {
    return (
      <div className="loading-screen">
        <h2>Loading tasks...</h2>
      </div>
    );
  }

  if (error) {
    return (
      <div className="error-screen">
        <h2>{error}</h2>
        <button onClick={() => window.location.reload()}>Retry</button>
      </div>
    );
  }

  return (
    <Router>
      <div className="app-container">
        <Navigation />

        <main className="main-content">
          <StatsCard
            total={stats.total}
            completed={stats.completed}
            pending={stats.pending}
          />

          <section className="tasks-section">
            <Link to="/add" className="add-task-link">
              Add New Task
            </Link>
            <TaskForm onAddTask={handleAddTask} />
            <TaskList
              tasks={tasks}
              onEdit={handleEditTask}
              onDelete={handleDeleteTask}
              onToggle={handleToggleCompletion}
            />
          </section>
        </main>
      </div>
    </Router>
  );
}

export default App;