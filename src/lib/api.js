/**
 * ==============================================================================
 * InstraPlan API Client (Universal: Supabase Cloud + Local Express + LocalStorage)
 * ==============================================================================
 */

import { supabase, isSupabaseConfigured } from './supabase.js';

const API_BASE = '/api';

export function getDatabaseStatus() {
  if (isSupabaseConfigured) {
    return { type: 'supabase', label: 'Supabase Cloud · Synced', color: 'var(--role-student)' };
  }
  if (typeof window !== 'undefined' && window.location.hostname === 'localhost') {
    return { type: 'mysql', label: 'Laragon MySQL · Connected', color: 'var(--role-student)' };
  }
  return { type: 'local', label: 'Browser LocalStorage · Active', color: 'var(--role-personal)' };
}

// ------------------------------------------------------------------------------
// LocalStorage Fallback DB Helpers
// ------------------------------------------------------------------------------
const LS_KEYS = {
  ROLES: 'instraplan_roles',
  PROJECTS: 'instraplan_projects',
  TASKS: 'instraplan_tasks',
  SUBTASKS: 'instraplan_subtasks',
  SCHEDULE: 'instraplan_schedule',
};

const DEFAULT_ROLES = [
  { id: 'role-1', name: 'Instructor', color: '#6366F1', icon: 'GraduationCap', sort_order: 1 },
  { id: 'role-2', name: 'Student', color: '#10B981', icon: 'BookOpen', sort_order: 2 },
  { id: 'role-3', name: 'Personal', color: '#F59E0B', icon: 'Home', sort_order: 3 },
  { id: 'role-4', name: 'Health & Fitness', color: '#EC4899', icon: 'Activity', sort_order: 4 },
];

const DEFAULT_SCHEDULE = [
  { id: 'sched-1', role_id: 'role-1', title: 'CS 59 OPERATING SYSTEM', day_of_week: 'monday', start_time: '13:00:00', end_time: '14:30:00', location: 'CLab 3' },
  { id: 'sched-2', role_id: 'role-1', title: 'CS 59 OPERATING SYSTEM', day_of_week: 'monday', start_time: '14:30:00', end_time: '16:00:00', location: 'CLab 3' },
  { id: 'sched-3', role_id: 'role-1', title: 'CS 59 OPERATING SYSTEM', day_of_week: 'monday', start_time: '16:00:00', end_time: '17:00:00', location: 'CLab 3' },
  { id: 'sched-4', role_id: 'role-1', title: 'CC 31 FUNDAMENTALS OF PROGRAMMING', day_of_week: 'tuesday', start_time: '08:00:00', end_time: '11:00:00', location: 'CLab 3' },
  { id: 'sched-5', role_id: 'role-1', title: 'CC 31 FUNDAMENTALS OF PROGRAMMING', day_of_week: 'tuesday', start_time: '11:00:00', end_time: '12:00:00', location: 'CLab 3' },
  { id: 'sched-6', role_id: 'role-1', title: 'CC 31 FUNDAMENTALS OF PROGRAMMING', day_of_week: 'tuesday', start_time: '13:00:00', end_time: '14:30:00', location: 'CLab 3' },
  { id: 'sched-7', role_id: 'role-1', title: 'CS 59 OPERATING SYSTEM', day_of_week: 'tuesday', start_time: '14:30:00', end_time: '16:00:00', location: 'CLab 3' },
  { id: 'sched-8', role_id: 'role-1', title: 'CS 59 OPERATING SYSTEM', day_of_week: 'wednesday', start_time: '13:00:00', end_time: '14:30:00', location: 'CLab 3' },
  { id: 'sched-9', role_id: 'role-1', title: 'CS 59 OPERATING SYSTEM', day_of_week: 'wednesday', start_time: '14:30:00', end_time: '16:00:00', location: 'CLab 3' },
  { id: 'sched-10', role_id: 'role-1', title: 'CS 59 OPERATING SYSTEM', day_of_week: 'wednesday', start_time: '16:00:00', end_time: '17:00:00', location: 'CLab 3' },
  { id: 'sched-11', role_id: 'role-1', title: 'CC 31 FUNDAMENTALS OF PROGRAMMING', day_of_week: 'thursday', start_time: '08:00:00', end_time: '11:00:00', location: 'CLab 3' },
  { id: 'sched-12', role_id: 'role-1', title: 'CC 31 FUNDAMENTALS OF PROGRAMMING', day_of_week: 'thursday', start_time: '11:00:00', end_time: '12:00:00', location: 'CLab 3' },
  { id: 'sched-13', role_id: 'role-1', title: 'CC 31 FUNDAMENTALS OF PROGRAMMING', day_of_week: 'thursday', start_time: '13:00:00', end_time: '14:30:00', location: 'CLab 3' },
  { id: 'sched-14', role_id: 'role-1', title: 'CS 59 OPERATING SYSTEM', day_of_week: 'thursday', start_time: '14:30:00', end_time: '16:00:00', location: 'CLab 3' },
  { id: 'sched-15', role_id: 'role-1', title: 'CS 59 OPERATING SYSTEM', day_of_week: 'friday', start_time: '16:00:00', end_time: '17:00:00', location: 'CLab 3' },
];

const DEFAULT_TASKS = [
  { id: 'task-1', role_id: 'role-1', title: 'Pamphlet for the IPCR', description: 'Basic computer trouble shooting', priority: 'P1', status: 'todo', due_date: '2026-08-17T04:00:00.000Z' },
  { id: 'task-2', role_id: 'role-1', title: 'Record Grades for Prelim Examination', description: 'Prelim exam grade encoding', priority: 'P2', status: 'todo', due_date: '2026-08-19T04:00:00.000Z' },
  { id: 'task-3', role_id: 'role-1', title: 'IPCR/OPCR Finalization', description: 'Start finalizing your MOVs for the IPCR.', priority: 'P2', status: 'todo', due_date: '2026-08-18T09:00:00.000Z' },
  { id: 'task-4', role_id: 'role-1', title: 'Presentation for CS 59 OS', description: 'Operating systems lecture slides', priority: 'P1', status: 'todo', due_date: '2026-08-17T04:00:00.000Z' },
  { id: 'task-5', role_id: 'role-1', title: 'Presentation for CC31 FOP', description: 'Fundamentals of programming slides', priority: 'P2', status: 'todo', due_date: '2026-08-18T00:00:00.000Z' },
];

function getLS(key, fallback = []) {
  try {
    const data = localStorage.getItem(key);
    return data ? JSON.parse(data) : fallback;
  } catch {
    return fallback;
  }
}

function setLS(key, data) {
  try {
    localStorage.setItem(key, JSON.stringify(data));
  } catch (err) {
    console.error('LocalStorage write error:', err);
  }
}

// Ensure default data exists in LocalStorage fallback
if (typeof window !== 'undefined') {
  if (!localStorage.getItem(LS_KEYS.ROLES)) setLS(LS_KEYS.ROLES, DEFAULT_ROLES);
  if (!localStorage.getItem(LS_KEYS.SCHEDULE)) setLS(LS_KEYS.SCHEDULE, DEFAULT_SCHEDULE);
  if (!localStorage.getItem(LS_KEYS.TASKS)) setLS(LS_KEYS.TASKS, DEFAULT_TASKS);
}

// ------------------------------------------------------------------------------
// Express API Fetch Helper
// ------------------------------------------------------------------------------
async function expressRequest(endpoint, options = {}) {
  const url = `${API_BASE}${endpoint}`;
  const config = {
    headers: { 'Content-Type': 'application/json', ...options.headers },
    ...options,
  };
  if (config.body && typeof config.body === 'object') {
    config.body = JSON.stringify(config.body);
  }
  const response = await fetch(url, config);
  if (!response.ok) {
    const errorBody = await response.json().catch(() => ({}));
    throw new Error(errorBody.error || `HTTP error ${response.status}`);
  }
  return await response.json();
}

// ------------------------------------------------------------------------------
// Unified API Client
// ------------------------------------------------------------------------------
export const api = {
  // Roles
  getRoles: async () => {
    if (isSupabaseConfigured) {
      const { data, error } = await supabase.from('roles').select('*').order('sort_order', { ascending: true });
      if (error) throw error;
      return data;
    }
    try {
      return await expressRequest('/roles');
    } catch {
      return getLS(LS_KEYS.ROLES, DEFAULT_ROLES);
    }
  },

  createRole: async (roleData) => {
    if (isSupabaseConfigured) {
      const { data, error } = await supabase.from('roles').insert([roleData]).select().single();
      if (error) throw error;
      return data;
    }
    try {
      return await expressRequest('/roles', { method: 'POST', body: roleData });
    } catch {
      const roles = getLS(LS_KEYS.ROLES, DEFAULT_ROLES);
      const newRole = { id: `role-${Date.now()}`, ...roleData, created_at: new Date().toISOString() };
      setLS(LS_KEYS.ROLES, [...roles, newRole]);
      return newRole;
    }
  },

  updateRole: async (id, roleData) => {
    if (isSupabaseConfigured) {
      const { data, error } = await supabase.from('roles').update(roleData).eq('id', id).select().single();
      if (error) throw error;
      return data;
    }
    try {
      return await expressRequest(`/roles/${id}`, { method: 'PUT', body: roleData });
    } catch {
      const roles = getLS(LS_KEYS.ROLES, DEFAULT_ROLES);
      const updated = roles.map((r) => (r.id === id ? { ...r, ...roleData } : r));
      setLS(LS_KEYS.ROLES, updated);
      return updated.find((r) => r.id === id);
    }
  },

  deleteRole: async (id) => {
    if (isSupabaseConfigured) {
      const { error } = await supabase.from('roles').delete().eq('id', id);
      if (error) throw error;
      return { success: true };
    }
    try {
      return await expressRequest(`/roles/${id}`, { method: 'DELETE' });
    } catch {
      const roles = getLS(LS_KEYS.ROLES, DEFAULT_ROLES);
      setLS(LS_KEYS.ROLES, roles.filter((r) => r.id !== id));
      return { success: true };
    }
  },

  // Projects
  getProjects: async (params = {}) => {
    if (isSupabaseConfigured) {
      let query = supabase.from('projects').select('*').order('created_at', { ascending: false });
      if (params.role_id) query = query.eq('role_id', params.role_id);
      const { data, error } = await query;
      if (error) throw error;
      return data;
    }
    try {
      const q = new URLSearchParams(params).toString();
      return await expressRequest(`/projects${q ? `?${q}` : ''}`);
    } catch {
      const list = getLS(LS_KEYS.PROJECTS, []);
      if (params.role_id) return list.filter((p) => p.role_id === params.role_id);
      return list;
    }
  },

  createProject: async (projectData) => {
    if (isSupabaseConfigured) {
      const { data, error } = await supabase.from('projects').insert([projectData]).select().single();
      if (error) throw error;
      return data;
    }
    try {
      return await expressRequest('/projects', { method: 'POST', body: projectData });
    } catch {
      const list = getLS(LS_KEYS.PROJECTS, []);
      const newProj = { id: `proj-${Date.now()}`, ...projectData, created_at: new Date().toISOString() };
      setLS(LS_KEYS.PROJECTS, [newProj, ...list]);
      return newProj;
    }
  },

  updateProject: async (id, projectData) => {
    if (isSupabaseConfigured) {
      const { data, error } = await supabase.from('projects').update(projectData).eq('id', id).select().single();
      if (error) throw error;
      return data;
    }
    try {
      return await expressRequest(`/projects/${id}`, { method: 'PUT', body: projectData });
    } catch {
      const list = getLS(LS_KEYS.PROJECTS, []);
      const updated = list.map((p) => (p.id === id ? { ...p, ...projectData } : p));
      setLS(LS_KEYS.PROJECTS, updated);
      return updated.find((p) => p.id === id);
    }
  },

  deleteProject: async (id) => {
    if (isSupabaseConfigured) {
      const { error } = await supabase.from('projects').delete().eq('id', id);
      if (error) throw error;
      return { success: true };
    }
    try {
      return await expressRequest(`/projects/${id}`, { method: 'DELETE' });
    } catch {
      const list = getLS(LS_KEYS.PROJECTS, []);
      setLS(LS_KEYS.PROJECTS, list.filter((p) => p.id !== id));
      return { success: true };
    }
  },

  // Tasks
  getTasks: async (params = {}) => {
    if (isSupabaseConfigured) {
      let query = supabase.from('tasks').select('*').order('created_at', { ascending: false });
      if (params.role_id) query = query.eq('role_id', params.role_id);
      if (params.project_id) query = query.eq('project_id', params.project_id);
      const { data, error } = await query;
      if (error) throw error;
      return data;
    }
    try {
      const q = new URLSearchParams(params).toString();
      return await expressRequest(`/tasks${q ? `?${q}` : ''}`);
    } catch {
      let list = getLS(LS_KEYS.TASKS, []);
      if (params.role_id) list = list.filter((t) => t.role_id === params.role_id);
      if (params.project_id) list = list.filter((t) => t.project_id === params.project_id);
      return list;
    }
  },

  createTask: async (taskData) => {
    if (isSupabaseConfigured) {
      const { data, error } = await supabase.from('tasks').insert([taskData]).select().single();
      if (error) throw error;
      return data;
    }
    try {
      return await expressRequest('/tasks', { method: 'POST', body: taskData });
    } catch {
      const list = getLS(LS_KEYS.TASKS, []);
      const newTask = {
        id: `task-${Date.now()}`,
        ...taskData,
        status: taskData.status || 'todo',
        priority: taskData.priority || 'P3',
        created_at: new Date().toISOString(),
      };
      setLS(LS_KEYS.TASKS, [newTask, ...list]);
      return newTask;
    }
  },

  updateTask: async (id, taskData) => {
    if (isSupabaseConfigured) {
      const payload = { ...taskData };
      if (taskData.status === 'completed' && !taskData.completed_at) {
        payload.completed_at = new Date().toISOString();
      } else if (taskData.status === 'todo' || taskData.status === 'in_progress') {
        payload.completed_at = null;
      }
      const { data, error } = await supabase.from('tasks').update(payload).eq('id', id).select().single();
      if (error) throw error;
      return data;
    }
    try {
      return await expressRequest(`/tasks/${id}`, { method: 'PUT', body: taskData });
    } catch {
      const list = getLS(LS_KEYS.TASKS, []);
      const updated = list.map((t) => {
        if (t.id !== id) return t;
        const compAt = taskData.status === 'completed' ? new Date().toISOString() : null;
        return { ...t, ...taskData, completed_at: compAt };
      });
      setLS(LS_KEYS.TASKS, updated);
      return updated.find((t) => t.id === id);
    }
  },

  deleteTask: async (id) => {
    if (isSupabaseConfigured) {
      const { error } = await supabase.from('tasks').delete().eq('id', id);
      if (error) throw error;
      return { success: true };
    }
    try {
      return await expressRequest(`/tasks/${id}`, { method: 'DELETE' });
    } catch {
      const list = getLS(LS_KEYS.TASKS, []);
      setLS(LS_KEYS.TASKS, list.filter((t) => t.id !== id));
      return { success: true };
    }
  },

  // Subtasks
  getSubtasks: async (taskId) => {
    if (isSupabaseConfigured) {
      let query = supabase.from('subtasks').select('*').order('sort_order', { ascending: true });
      if (taskId) query = query.eq('task_id', taskId);
      const { data, error } = await query;
      if (error) throw error;
      return data;
    }
    try {
      const q = taskId ? `?task_id=${taskId}` : '';
      return await expressRequest(`/subtasks${q}`);
    } catch {
      const list = getLS(LS_KEYS.SUBTASKS, []);
      if (taskId) return list.filter((s) => s.task_id === taskId);
      return list;
    }
  },

  createSubtask: async (subtaskData) => {
    if (isSupabaseConfigured) {
      const { data, error } = await supabase.from('subtasks').insert([subtaskData]).select().single();
      if (error) throw error;
      return data;
    }
    try {
      return await expressRequest('/subtasks', { method: 'POST', body: subtaskData });
    } catch {
      const list = getLS(LS_KEYS.SUBTASKS, []);
      const newSubtask = { id: `sub-${Date.now()}`, ...subtaskData, created_at: new Date().toISOString() };
      setLS(LS_KEYS.SUBTASKS, [...list, newSubtask]);
      return newSubtask;
    }
  },

  updateSubtask: async (id, subtaskData) => {
    if (isSupabaseConfigured) {
      const { data, error } = await supabase.from('subtasks').update(subtaskData).eq('id', id).select().single();
      if (error) throw error;
      return data;
    }
    try {
      return await expressRequest(`/subtasks/${id}`, { method: 'PUT', body: subtaskData });
    } catch {
      const list = getLS(LS_KEYS.SUBTASKS, []);
      const updated = list.map((s) => (s.id === id ? { ...s, ...subtaskData } : s));
      setLS(LS_KEYS.SUBTASKS, updated);
      return updated.find((s) => s.id === id);
    }
  },

  deleteSubtask: async (id) => {
    if (isSupabaseConfigured) {
      const { error } = await supabase.from('subtasks').delete().eq('id', id);
      if (error) throw error;
      return { success: true };
    }
    try {
      return await expressRequest(`/subtasks/${id}`, { method: 'DELETE' });
    } catch {
      const list = getLS(LS_KEYS.SUBTASKS, []);
      setLS(LS_KEYS.SUBTASKS, list.filter((s) => s.id !== id));
      return { success: true };
    }
  },

  // Schedule
  getSchedule: async (params = {}) => {
    if (isSupabaseConfigured) {
      let query = supabase.from('schedule').select('*').order('start_time', { ascending: true });
      if (params.role_id) query = query.eq('role_id', params.role_id);
      const { data, error } = await query;
      if (error) throw error;
      return data;
    }
    try {
      const q = new URLSearchParams(params).toString();
      return await expressRequest(`/schedule${q ? `?${q}` : ''}`);
    } catch {
      let list = getLS(LS_KEYS.SCHEDULE, []);
      if (params.role_id) list = list.filter((s) => s.role_id === params.role_id);
      return list;
    }
  },

  createSchedule: async (scheduleData) => {
    if (isSupabaseConfigured) {
      const { data, error } = await supabase.from('schedule').insert([scheduleData]).select().single();
      if (error) throw error;
      return data;
    }
    try {
      return await expressRequest('/schedule', { method: 'POST', body: scheduleData });
    } catch {
      const list = getLS(LS_KEYS.SCHEDULE, []);
      const newSlot = { id: `sched-${Date.now()}`, ...scheduleData, created_at: new Date().toISOString() };
      setLS(LS_KEYS.SCHEDULE, [...list, newSlot]);
      return newSlot;
    }
  },

  updateSchedule: async (id, scheduleData) => {
    if (isSupabaseConfigured) {
      const { data, error } = await supabase.from('schedule').update(scheduleData).eq('id', id).select().single();
      if (error) throw error;
      return data;
    }
    try {
      return await expressRequest(`/schedule/${id}`, { method: 'PUT', body: scheduleData });
    } catch {
      const list = getLS(LS_KEYS.SCHEDULE, []);
      const updated = list.map((s) => (s.id === id ? { ...s, ...scheduleData } : s));
      setLS(LS_KEYS.SCHEDULE, updated);
      return updated.find((s) => s.id === id);
    }
  },

  deleteSchedule: async (id) => {
    if (isSupabaseConfigured) {
      const { error } = await supabase.from('schedule').delete().eq('id', id);
      if (error) throw error;
      return { success: true };
    }
    try {
      return await expressRequest(`/schedule/${id}`, { method: 'DELETE' });
    } catch {
      const list = getLS(LS_KEYS.SCHEDULE, []);
      setLS(LS_KEYS.SCHEDULE, list.filter((s) => s.id !== id));
      return { success: true };
    }
  },
};

export default api;
