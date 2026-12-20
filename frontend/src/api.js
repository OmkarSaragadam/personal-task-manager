import axios from 'axios';

// Create axios instance with base URL pointing to backend
const api = axios.create({
  baseURL: 'http://localhost:5000/api',
  timeout: 10000,
});

// GET all tasks
export const getTasks = async () => {
  try {
    const { data } = await api.get('/tasks');
    return data;
  } catch (error) {
    console.error('Error fetching tasks:', error.message);
    throw error;
  }
};

// POST - Create a new task
export const createTask = async (title, description) => {
  try {
    const { data } = await api.post('/tasks', { title, description });
    return data;
  } catch (error) {
    console.error('Error creating task:', error.message);
    throw error;
  }
};

// PUT - Update a task (toggle completion or edit)
export const updateTask = async (id, title, description, completed) => {
  try {
    const { data } = await api.put(`/tasks/${id}`, { title, description, completed });
    return data;
  } catch (error) {
    console.error('Error updating task:', error.message);
    throw error;
  }
};

// DELETE - Delete a task
export const deleteTask = async (id) => {
  try {
    const { data } = await api.delete(`/tasks/${id}`);
    return data;
  } catch (error) {
    console.error('Error deleting task:', error.message);
    throw error;
  }
};

// Toggle task completion status
export const toggleTaskCompletion = async (id) => {
  try {
    const { data } = await api.put(`/tasks/${id}/toggle`, {});
    return data;
  } catch (error) {
    console.error('Error toggling task completion:', error.message);
    throw error;
  }
};

// GET task statistics
export const getTaskStats = async () => {
  try {
    const { data } = await api.get('/tasks/stats');
    return data;
  } catch (error) {
    console.error('Error fetching task stats:', error.message);
    throw error;
  }
};

export default api;