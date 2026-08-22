import React, { createContext, useReducer, useState, useEffect, useMemo, useCallback } from 'react';
import { ACTIONS } from './actions.js';
import { rolesReducer } from './reducers/rolesReducer.js';
import { projectsReducer } from './reducers/projectsReducer.js';
import { tasksReducer, subtasksReducer } from './reducers/tasksReducer.js';
import { scheduleReducer } from './reducers/scheduleReducer.js';
import { uiReducer } from './reducers/uiReducer.js';
import { api } from '../lib/api.js';

export const AppContext = createContext(null);

export function useAppContext() {
  const context = React.useContext(AppContext);
  if (!context) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return context;
}

const savedRoleId = typeof window !== 'undefined' ? localStorage.getItem('instraplan_active_role_id') : null;
const savedView = typeof window !== 'undefined' ? localStorage.getItem('instraplan_active_view') : 'list';

const initialUIState = {
  selectedRoleId: savedRoleId || null, // Persisted role
  selectedProjectId: null,
  activeTaskId: null,
  view: savedView || 'list', // Persisted view
  theme: 'dark',
  isLoading: true,
  error: null,
};

function rootReducer(state, action) {
  return {
    roles: rolesReducer(state.roles, action),
    projects: projectsReducer(state.projects, action),
    tasks: tasksReducer(state.tasks, action),
    subtasks: subtasksReducer(state.subtasks, action),
    schedule: scheduleReducer(state.schedule, action),
    ui: uiReducer(state.ui, action),
  };
}

const initialState = {
  roles: [],
  projects: [],
  tasks: [],
  subtasks: [],
  schedule: [],
  ui: initialUIState,
};

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(rootReducer, initialState);
  const [toasts, setToasts] = useState([]);
  const [confirmState, setConfirmState] = useState({
    isOpen: false,
    title: '',
    message: '',
    confirmText: 'Delete',
    onConfirm: null,
  });

  // Global Confirm Dialog Helper
  const confirmAction = useCallback(({ title, message, confirmText = 'Delete', onConfirm }) => {
    setConfirmState({
      isOpen: true,
      title,
      message,
      confirmText,
      onConfirm,
    });
  }, []);

  const closeConfirm = useCallback(() => {
    setConfirmState((prev) => ({ ...prev, isOpen: false }));
  }, []);

  // Toast Notification Helpers
  const removeToast = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const showToast = useCallback((message, type = 'success', title = '') => {
    const id = `toast-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`;
    const newToast = { id, message, type, title };
    setToasts((prev) => [...prev.slice(-3), newToast]); // Keep at most 4 toasts

    setTimeout(() => {
      removeToast(id);
    }, 3500);
  }, [removeToast]);

  // Load all initial data from MySQL API
  const refreshData = useCallback(async () => {
    dispatch({ type: ACTIONS.SET_LOADING, payload: true });
    dispatch({ type: ACTIONS.SET_ERROR, payload: null });

    try {
      const [roles, projects, tasks, subtasks, schedule] = await Promise.all([
        api.getRoles(),
        api.getProjects(),
        api.getTasks(),
        api.getSubtasks(),
        api.getSchedule(),
      ]);

      dispatch({ type: ACTIONS.SET_ROLES, payload: roles });
      dispatch({ type: ACTIONS.SET_PROJECTS, payload: projects });
      dispatch({ type: ACTIONS.SET_TASKS, payload: tasks });
      dispatch({ type: ACTIONS.SET_SUBTASKS, payload: subtasks });
      dispatch({ type: ACTIONS.SET_SCHEDULE, payload: schedule });
      dispatch({ type: ACTIONS.SET_LOADING, payload: false });
    } catch (err) {
      console.error('Failed to load initial data:', err);
      dispatch({ type: ACTIONS.SET_ERROR, payload: err.message });
      dispatch({ type: ACTIONS.SET_LOADING, payload: false });
      showToast(err.message || 'Failed to connect to backend server', 'error', 'Network Error');
    }
  }, [showToast]);

  useEffect(() => {
    refreshData();
  }, [refreshData]);

  // Sync theme with DOM documentElement
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', state.ui.theme);
  }, [state.ui.theme]);

  // ----------------------------------------------------------------------------
  // Action Dispatchers (Optimistic UI + API Sync + Toast Notifications)
  // ----------------------------------------------------------------------------

  // Roles
  const createRole = async (roleData) => {
    try {
      const created = await api.createRole(roleData);
      dispatch({ type: ACTIONS.ADD_ROLE, payload: created });
      showToast(`Role "${created.name}" created!`, 'success');
      return created;
    } catch (err) {
      dispatch({ type: ACTIONS.SET_ERROR, payload: err.message });
      showToast(err.message || 'Failed to create role', 'error');
      throw err;
    }
  };

  const updateRole = async (id, roleData) => {
    try {
      const updated = await api.updateRole(id, roleData);
      dispatch({ type: ACTIONS.UPDATE_ROLE, payload: updated });
      showToast(`Role "${updated.name}" updated!`, 'success');
      return updated;
    } catch (err) {
      dispatch({ type: ACTIONS.SET_ERROR, payload: err.message });
      showToast(err.message || 'Failed to update role', 'error');
      throw err;
    }
  };

  const deleteRole = async (id) => {
    try {
      await api.deleteRole(id);
      dispatch({ type: ACTIONS.DELETE_ROLE, payload: id });
      showToast('Workspace role removed', 'info');
    } catch (err) {
      dispatch({ type: ACTIONS.SET_ERROR, payload: err.message });
      showToast(err.message || 'Failed to delete role', 'error');
      throw err;
    }
  };

  // Projects
  const createProject = async (projectData) => {
    try {
      const created = await api.createProject(projectData);
      dispatch({ type: ACTIONS.ADD_PROJECT, payload: created });
      showToast(`Project "${created.name}" created!`, 'success');
      return created;
    } catch (err) {
      dispatch({ type: ACTIONS.SET_ERROR, payload: err.message });
      showToast(err.message || 'Failed to create project', 'error');
      throw err;
    }
  };

  const updateProject = async (id, projectData) => {
    try {
      const updated = await api.updateProject(id, projectData);
      dispatch({ type: ACTIONS.UPDATE_PROJECT, payload: updated });
      showToast(`Project "${updated.name}" updated!`, 'success');
      return updated;
    } catch (err) {
      dispatch({ type: ACTIONS.SET_ERROR, payload: err.message });
      showToast(err.message || 'Failed to update project', 'error');
      throw err;
    }
  };

  const deleteProject = async (id) => {
    try {
      await api.deleteProject(id);
      dispatch({ type: ACTIONS.DELETE_PROJECT, payload: id });
      showToast('Project deleted', 'info');
    } catch (err) {
      dispatch({ type: ACTIONS.SET_ERROR, payload: err.message });
      showToast(err.message || 'Failed to delete project', 'error');
      throw err;
    }
  };

  // Tasks
  const createTask = async (taskData) => {
    try {
      const created = await api.createTask(taskData);
      dispatch({ type: ACTIONS.ADD_TASK, payload: created });
      showToast(`Task "${created.title}" created successfully!`, 'success');
      return created;
    } catch (err) {
      dispatch({ type: ACTIONS.SET_ERROR, payload: err.message });
      showToast(err.message || 'Failed to create task', 'error');
      throw err;
    }
  };

  const updateTask = async (id, taskData) => {
    try {
      const updated = await api.updateTask(id, taskData);
      dispatch({ type: ACTIONS.UPDATE_TASK, payload: updated });
      if (taskData.status === undefined) {
        showToast(`Task "${updated.title}" saved!`, 'success');
      }
      return updated;
    } catch (err) {
      dispatch({ type: ACTIONS.SET_ERROR, payload: err.message });
      showToast(err.message || 'Failed to update task', 'error');
      throw err;
    }
  };

  const toggleTaskStatus = async (task) => {
    const nextStatus = task.status === 'completed' ? 'todo' : 'completed';
    try {
      const res = await updateTask(task.id, { status: nextStatus });
      showToast(
        nextStatus === 'completed'
          ? `Completed: "${task.title}" 🎉`
          : `Marked as incomplete: "${task.title}"`,
        nextStatus === 'completed' ? 'success' : 'info'
      );
      return res;
    } catch (err) {
      showToast(err.message || 'Failed to update status', 'error');
    }
  };

  const deleteTask = async (id) => {
    try {
      await api.deleteTask(id);
      dispatch({ type: ACTIONS.DELETE_TASK, payload: id });
      if (state.ui.activeTaskId === id) {
        dispatch({ type: ACTIONS.SET_ACTIVE_TASK, payload: null });
      }
      showToast('Task removed', 'info');
    } catch (err) {
      dispatch({ type: ACTIONS.SET_ERROR, payload: err.message });
      showToast(err.message || 'Failed to delete task', 'error');
      throw err;
    }
  };

  // Subtasks
  const createSubtask = async (subtaskData) => {
    try {
      const created = await api.createSubtask(subtaskData);
      dispatch({ type: ACTIONS.ADD_SUBTASK, payload: created });
      showToast('Checklist item added', 'success');
      return created;
    } catch (err) {
      dispatch({ type: ACTIONS.SET_ERROR, payload: err.message });
      showToast(err.message || 'Failed to add subtask', 'error');
      throw err;
    }
  };

  const toggleSubtask = async (subtask) => {
    try {
      const updated = await api.updateSubtask(subtask.id, { completed: !subtask.completed });
      dispatch({ type: ACTIONS.UPDATE_SUBTASK, payload: updated });
      return updated;
    } catch (err) {
      dispatch({ type: ACTIONS.SET_ERROR, payload: err.message });
      showToast(err.message || 'Failed to update subtask', 'error');
      throw err;
    }
  };

  const deleteSubtask = async (id) => {
    try {
      await api.deleteSubtask(id);
      dispatch({ type: ACTIONS.DELETE_SUBTASK, payload: id });
      showToast('Checklist item deleted', 'info');
    } catch (err) {
      dispatch({ type: ACTIONS.SET_ERROR, payload: err.message });
      showToast(err.message || 'Failed to delete subtask', 'error');
      throw err;
    }
  };

  // Schedule
  const createSchedule = async (scheduleData) => {
    try {
      const created = await api.createSchedule(scheduleData);
      dispatch({ type: ACTIONS.ADD_SCHEDULE, payload: created });
      showToast(`Class "${created.title}" scheduled!`, 'success');
      return created;
    } catch (err) {
      dispatch({ type: ACTIONS.SET_ERROR, payload: err.message });
      showToast(err.message || 'Failed to schedule class', 'error');
      throw err;
    }
  };

  const updateSchedule = async (id, scheduleData) => {
    try {
      const updated = await api.updateSchedule(id, scheduleData);
      dispatch({ type: ACTIONS.UPDATE_SCHEDULE, payload: updated });
      showToast(`Class "${updated.title}" updated!`, 'success');
      return updated;
    } catch (err) {
      dispatch({ type: ACTIONS.SET_ERROR, payload: err.message });
      showToast(err.message || 'Failed to update class schedule', 'error');
      throw err;
    }
  };

  const deleteSchedule = async (id) => {
    try {
      await api.deleteSchedule(id);
      dispatch({ type: ACTIONS.DELETE_SCHEDULE, payload: id });
      showToast('Class session removed', 'info');
    } catch (err) {
      dispatch({ type: ACTIONS.SET_ERROR, payload: err.message });
      showToast(err.message || 'Failed to delete class schedule', 'error');
      throw err;
    }
  };

  // UI State Handlers
  const selectRole = (roleId) => {
    dispatch({ type: ACTIONS.SET_SELECTED_ROLE, payload: roleId });
    dispatch({ type: ACTIONS.SET_SELECTED_PROJECT, payload: null });
    if (typeof window !== 'undefined') {
      if (roleId) localStorage.setItem('instraplan_active_role_id', roleId);
      else localStorage.removeItem('instraplan_active_role_id');
    }
  };

  const selectProject = (projectId) => {
    dispatch({ type: ACTIONS.SET_SELECTED_PROJECT, payload: projectId });
  };

  const setActiveTask = (taskId) => {
    dispatch({ type: ACTIONS.SET_ACTIVE_TASK, payload: taskId });
  };

  const setView = (viewName) => {
    dispatch({ type: ACTIONS.SET_VIEW, payload: viewName });
    if (typeof window !== 'undefined') {
      localStorage.setItem('instraplan_active_view', viewName);
    }
  };

  const toggleTheme = () => {
    const nextTheme = state.ui.theme === 'dark' ? 'light' : 'dark';
    dispatch({ type: ACTIONS.SET_THEME, payload: nextTheme });
  };

  // ----------------------------------------------------------------------------
  // Derived Progress Metrics & Computations
  // ----------------------------------------------------------------------------
  const roleStats = useMemo(() => {
    const stats = {};
    for (const role of state.roles) {
      const roleTasks = state.tasks.filter((t) => t.role_id === role.id);
      const completedTasks = roleTasks.filter((t) => t.status === 'completed');
      const total = roleTasks.length;
      const completed = completedTasks.length;
      const percent = total > 0 ? Math.round((completed / total) * 100) : 0;
      stats[role.id] = { total, completed, percent };
    }
    return stats;
  }, [state.roles, state.tasks]);

  const value = {
    // Raw State Slices
    roles: state.roles,
    projects: state.projects,
    tasks: state.tasks,
    subtasks: state.subtasks,
    schedule: state.schedule,
    ui: state.ui,
    toasts,

    // Derived
    roleStats,

    // Confirm Dialog
    confirmState,
    confirmAction,
    closeConfirm,

    // Toast Actions
    showToast,
    removeToast,

    // Actions
    refreshData,
    createRole,
    updateRole,
    deleteRole,
    createProject,
    updateProject,
    deleteProject,
    createTask,
    updateTask,
    toggleTaskStatus,
    deleteTask,
    createSubtask,
    toggleSubtask,
    deleteSubtask,
    createSchedule,
    updateSchedule,
    deleteSchedule,
    selectRole,
    selectProject,
    setActiveTask,
    setView,
    toggleTheme,
    dispatch,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}
