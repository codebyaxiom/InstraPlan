/**
 * ==============================================================================
 * InstraPlan API Client
 * Connects React frontend to Express backend on http://localhost:3001/api
 * ==============================================================================
 */

const API_BASE = '/api';

async function request(endpoint, options = {}) {
  const url = `${API_BASE}${endpoint}`;
  const config = {
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
    ...options,
  };

  if (config.body && typeof config.body === 'object') {
    config.body = JSON.stringify(config.body);
  }

  try {
    const response = await fetch(url, config);
    if (!response.ok) {
      const errorBody = await response.json().catch(() => ({}));
      throw new Error(errorBody.error || `HTTP error ${response.status}: ${response.statusText}`);
    }
    return await response.json();
  } catch (error) {
    console.error(`API Request Error [${options.method || 'GET'} ${url}]:`, error.message);
    throw error;
  }
}

export const api = {
  // Health check
  checkHealth: () => request('/health'),

  // Roles
  getRoles: () => request('/roles'),
  createRole: (data) => request('/roles', { method: 'POST', body: data }),
  updateRole: (id, data) => request(`/roles/${id}`, { method: 'PUT', body: data }),
  deleteRole: (id) => request(`/roles/${id}`, { method: 'DELETE' }),

  // Projects
  getProjects: (params = {}) => {
    const query = new URLSearchParams(params).toString();
    return request(`/projects${query ? `?${query}` : ''}`);
  },
  createProject: (data) => request('/projects', { method: 'POST', body: data }),
  updateProject: (id, data) => request(`/projects/${id}`, { method: 'PUT', body: data }),
  deleteProject: (id) => request(`/projects/${id}`, { method: 'DELETE' }),

  // Tasks
  getTasks: (params = {}) => {
    const query = new URLSearchParams(params).toString();
    return request(`/tasks${query ? `?${query}` : ''}`);
  },
  createTask: (data) => request('/tasks', { method: 'POST', body: data }),
  updateTask: (id, data) => request(`/tasks/${id}`, { method: 'PUT', body: data }),
  deleteTask: (id) => request(`/tasks/${id}`, { method: 'DELETE' }),

  // Subtasks
  getSubtasks: (taskId) => {
    const query = taskId ? `?task_id=${taskId}` : '';
    return request(`/subtasks${query}`);
  },
  createSubtask: (data) => request('/subtasks', { method: 'POST', body: data }),
  updateSubtask: (id, data) => request(`/subtasks/${id}`, { method: 'PUT', body: data }),
  deleteSubtask: (id) => request(`/subtasks/${id}`, { method: 'DELETE' }),

  // Schedule
  getSchedule: (params = {}) => {
    const query = new URLSearchParams(params).toString();
    return request(`/schedule${query ? `?${query}` : ''}`);
  },
  createSchedule: (data) => request('/schedule', { method: 'POST', body: data }),
  updateSchedule: (id, data) => request(`/schedule/${id}`, { method: 'PUT', body: data }),
  deleteSchedule: (id) => request(`/schedule/${id}`, { method: 'DELETE' }),
};

export default api;
