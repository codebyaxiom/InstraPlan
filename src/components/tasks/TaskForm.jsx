import React, { useState, useEffect } from 'react';
import Modal from '../ui/Modal.jsx';
import Button from '../ui/Button.jsx';
import { useAppContext } from '../../hooks/useAppContext.js';
import { suggestPriorityFromDueDate } from '../../lib/priorityUtils.js';
import { CheckCircle2, Save, Calendar, Clock, AlertCircle } from 'lucide-react';

/**
 * Helper to convert total minutes into { value, unit }
 */
function minutesToUnit(mins) {
  if (!mins || mins <= 0) return { value: '', unit: 'hours' };
  if (mins % 43200 === 0 && mins >= 43200) return { value: mins / 43200, unit: 'months' };
  if (mins % 10080 === 0 && mins >= 10080) return { value: mins / 10080, unit: 'weeks' };
  if (mins % 1440 === 0 && mins >= 1440) return { value: mins / 1440, unit: 'days' };
  if (mins % 60 === 0 && mins >= 60) return { value: mins / 60, unit: 'hours' };
  return { value: mins, unit: 'minutes' };
}

/**
 * Helper to convert { value, unit } into total minutes
 */
function unitToMinutes(value, unit) {
  const num = parseFloat(value);
  if (isNaN(num) || num <= 0) return 0;

  switch (unit) {
    case 'minutes':
      return Math.round(num);
    case 'hours':
      return Math.round(num * 60);
    case 'days':
      return Math.round(num * 1440);
    case 'weeks':
      return Math.round(num * 10080);
    case 'months':
      return Math.round(num * 43200);
    default:
      return Math.round(num);
  }
}

export default function TaskForm({
  isOpen,
  onClose,
  taskToEdit = null,
  defaultRoleId = null,
  defaultProjectId = null,
}) {
  const { roles, projects, createTask, updateTask } = useAppContext();

  const [title, setTitle] = useState('');
  const [roleId, setRoleId] = useState('');
  const [projectId, setProjectId] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState('P3');
  const [status, setStatus] = useState('todo');
  const [dueDate, setDueDate] = useState('');
  const [startDate, setStartDate] = useState('');
  const [durationValue, setDurationValue] = useState('');
  const [durationUnit, setDurationUnit] = useState('hours');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');

  // Populate form when editing or opening
  useEffect(() => {
    if (taskToEdit) {
      setTitle(taskToEdit.title || '');
      setRoleId(taskToEdit.role_id || roles[0]?.id || '');
      setProjectId(taskToEdit.project_id || '');
      setDescription(taskToEdit.description || '');
      setPriority(taskToEdit.priority || 'P3');
      setStatus(taskToEdit.status || 'todo');
      setDueDate(taskToEdit.due_date ? taskToEdit.due_date.substring(0, 16) : '');
      setStartDate(taskToEdit.start_date ? taskToEdit.start_date.substring(0, 16) : '');
      
      const parsed = minutesToUnit(taskToEdit.estimated_minutes);
      setDurationValue(parsed.value);
      setDurationUnit(parsed.unit);
    } else {
      const initialRoleId = defaultRoleId || roles[0]?.id || '';
      setTitle('');
      setRoleId(initialRoleId);
      setProjectId(defaultProjectId || '');
      setDescription('');
      setPriority('P3');
      setStatus('todo');
      setDueDate('');
      setStartDate('');
      setDurationValue('');
      setDurationUnit('hours');
    }
    setError('');
  }, [taskToEdit, defaultRoleId, defaultProjectId, roles, isOpen]);

  // Auto-suggest priority when due date changes
  const handleDueDateChange = (newDueDate) => {
    setDueDate(newDueDate);
    if (!taskToEdit && newDueDate) {
      const suggested = suggestPriorityFromDueDate(newDueDate);
      setPriority(suggested);
    }
  };

  // Filter projects dropdown to match selected role
  const availableProjects = projects.filter((p) => !roleId || p.role_id === roleId);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title.trim()) {
      setError('Task title is required');
      return;
    }
    if (!roleId) {
      setError('Please assign a workspace role');
      return;
    }

    setIsSubmitting(true);
    setError('');

    try {
      const totalMinutes = unitToMinutes(durationValue, durationUnit);

      const payload = {
        role_id: roleId,
        project_id: projectId || null,
        title: title.trim(),
        description: description.trim(),
        priority,
        status,
        due_date: dueDate ? new Date(dueDate).toISOString() : null,
        start_date: startDate ? new Date(startDate).toISOString() : null,
        estimated_minutes: totalMinutes,
      };

      if (taskToEdit) {
        await updateTask(taskToEdit.id, payload);
      } else {
        await createTask(payload);
      }
      onClose();
    } catch (err) {
      setError(err.message || 'Failed to save task');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={taskToEdit ? 'Edit Task' : 'Create New Task'}
      subtitle="Schedule, prioritize, and assign deliverables to your life roles."
      maxWidth="560px"
    >
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        {error && (
          <div className="badge badge-p1 flex items-center gap-2" style={{ padding: '0.6rem 1rem', width: '100%', borderRadius: 'var(--radius-md)' }}>
            <span>{error}</span>
          </div>
        )}

        {/* Task Title */}
        <div>
          <label style={{ display: 'block', fontSize: 'var(--text-xs)', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '0.4rem' }}>
            Task Title <span style={{ color: 'var(--priority-p1)' }}>*</span>
          </label>
          <input
            type="text"
            className="input-control"
            placeholder="e.g. Grade Section B Midterms / Submit MIT Problem Set 3"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            disabled={isSubmitting}
            autoFocus
          />
        </div>

        {/* Role & Project Row */}
        <div className="grid grid-cols-2 gap-3">
          {/* Workspace Role */}
          <div>
            <label style={{ display: 'block', fontSize: 'var(--text-xs)', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '0.4rem' }}>
              Workspace Role <span style={{ color: 'var(--priority-p1)' }}>*</span>
            </label>
            <select
              className="input-control"
              value={roleId}
              onChange={(e) => {
                setRoleId(e.target.value);
                setProjectId(''); // reset project if role changes
              }}
              disabled={isSubmitting}
            >
              {roles.map((r) => (
                <option key={r.id} value={r.id}>
                  {r.name}
                </option>
              ))}
            </select>
          </div>

          {/* Assigned Project */}
          <div>
            <label style={{ display: 'block', fontSize: 'var(--text-xs)', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '0.4rem' }}>
              Project (Optional)
            </label>
            <select
              className="input-control"
              value={projectId}
              onChange={(e) => setProjectId(e.target.value)}
              disabled={isSubmitting}
            >
              <option value="">(None / General Task)</option>
              {availableProjects.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Priority & Status Row */}
        <div className="grid grid-cols-2 gap-3">
          {/* Priority */}
          <div>
            <label style={{ display: 'block', fontSize: 'var(--text-xs)', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '0.4rem' }}>
              Priority Level
            </label>
            <select
              className="input-control"
              value={priority}
              onChange={(e) => setPriority(e.target.value)}
              disabled={isSubmitting}
            >
              <option value="P1">🔴 P1 — Critical (Must do today)</option>
              <option value="P2">🟠 P2 — High (Due this week)</option>
              <option value="P3">🟡 P3 — Medium (Upcoming)</option>
              <option value="P4">🔵 P4 — Low (Backlog / Someday)</option>
            </select>
          </div>

          {/* Status */}
          <div>
            <label style={{ display: 'block', fontSize: 'var(--text-xs)', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '0.4rem' }}>
              Current Status
            </label>
            <select
              className="input-control"
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              disabled={isSubmitting}
            >
              <option value="todo">To Do</option>
              <option value="in_progress">In Progress</option>
              <option value="blocked">Blocked</option>
              <option value="completed">Completed</option>
            </select>
          </div>
        </div>

        {/* Due Date & Flexible Estimated Duration Row */}
        <div className="grid grid-cols-2 gap-3">
          {/* Due Date */}
          <div>
            <label style={{ display: 'block', fontSize: 'var(--text-xs)', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '0.4rem' }}>
              Due Date & Time (Optional)
            </label>
            <input
              type="datetime-local"
              className="input-control"
              value={dueDate}
              onChange={(e) => handleDueDateChange(e.target.value)}
              disabled={isSubmitting}
            />
          </div>

          {/* Flexible Estimated Duration */}
          <div>
            <label style={{ display: 'block', fontSize: 'var(--text-xs)', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '0.4rem' }}>
              Estimated Effort (Optional)
            </label>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.35fr', gap: '8px' }}>
              <input
                type="number"
                min="1"
                step="any"
                placeholder="e.g. 2"
                className="input-control"
                value={durationValue}
                onChange={(e) => setDurationValue(e.target.value)}
                disabled={isSubmitting}
              />
              <select
                className="input-control"
                value={durationUnit}
                onChange={(e) => setDurationUnit(e.target.value)}
                disabled={isSubmitting}
              >
                <option value="minutes">Minutes</option>
                <option value="hours">Hours</option>
                <option value="days">Days</option>
                <option value="weeks">Weeks</option>
                <option value="months">Months</option>
              </select>
            </div>
          </div>
        </div>

        {/* Description / Notes */}
        <div>
          <label style={{ display: 'block', fontSize: 'var(--text-xs)', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '0.4rem' }}>
            Description & Notes (Optional)
          </label>
          <textarea
            className="input-control"
            rows={3}
            placeholder="Key points, reference links, or checklist instructions..."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            disabled={isSubmitting}
            style={{ resize: 'vertical' }}
          />
        </div>

        {/* Action Buttons */}
        <div className="flex items-center justify-end gap-3" style={{ marginTop: '1rem', paddingTop: '1rem', borderTop: '1px solid var(--border-subtle)' }}>
          <Button onClick={onClose} variant="ghost" disabled={isSubmitting}>
            Cancel
          </Button>
          <Button type="submit" variant="primary" icon={taskToEdit ? Save : CheckCircle2} isLoading={isSubmitting}>
            {taskToEdit ? 'Save Changes' : 'Create Task'}
          </Button>
        </div>
      </form>
    </Modal>
  );
}
