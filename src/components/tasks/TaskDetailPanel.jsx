import React, { useEffect } from 'react';
import { useAppContext } from '../../hooks/useAppContext.js';
import SubtaskList from './SubtaskList.jsx';
import Badge from '../ui/Badge.jsx';
import IconButton from '../ui/IconButton.jsx';
import { formatDueDate, formatTimeSlot } from '../../lib/dateUtils.js';
import { isOfficialMemoTask, extractMemoReference } from '../../lib/aiReportGenerator.js';
import {
  X,
  Edit2,
  Trash2,
  Folder,
  Calendar,
  Clock,
  CheckCircle2,
  Circle,
  AlertCircle,
  FileText,
  Layers,
  Sparkles,
} from 'lucide-react';

export default function TaskDetailPanel({
  taskId,
  onClose,
  onEditTask,
}) {
  const { tasks, roles, projects, subtasks, updateTask, toggleTaskStatus, deleteTask, confirmAction, showToast } = useAppContext();

  const task = tasks.find((t) => t.id === taskId);

  // Close on Escape key
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  if (!task) return null;

  const role = roles.find((r) => r.id === task.role_id);
  const project = projects.find((p) => p.id === task.project_id);
  const roleColor = role?.color || 'var(--role-instructor)';
  const isCompleted = task.status === 'completed';
  const dueInfo = task.due_date ? formatDueDate(task.due_date) : null;

  const handleStatusChange = async (newStatus) => {
    try {
      await updateTask(task.id, { status: newStatus });
    } catch (err) {
      showToast(err.message || 'Failed to update status', 'error');
    }
  };

  const handlePriorityChange = async (newPriority) => {
    try {
      await updateTask(task.id, { priority: newPriority });
    } catch (err) {
      showToast(err.message || 'Failed to update priority', 'error');
    }
  };

  const handleProjectChange = async (newProjectId) => {
    try {
      await updateTask(task.id, { project_id: newProjectId ? newProjectId : null });
      showToast(newProjectId ? 'Assigned to project' : 'Removed from project', 'info');
    } catch (err) {
      showToast(err.message || 'Failed to update project', 'error');
    }
  };

  const handleDelete = () => {
    confirmAction({
      title: 'Delete Task',
      message: `Are you sure you want to delete "${task.title}"?`,
      confirmText: 'Delete Task',
      onConfirm: async () => {
        await deleteTask(task.id);
        onClose();
      },
    });
  };

  return (
    <div
      className="animate-fade-in"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 90,
        display: 'flex',
        justifyContent: 'flex-end',
        background: 'rgba(9, 11, 16, 0.65)',
        backdropFilter: 'blur(6px)',
        WebkitBackdropFilter: 'blur(6px)',
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className="glass-panel animate-slide-in-right flex flex-col justify-between"
        style={{
          width: '100%',
          maxWidth: '480px',
          height: '100vh',
          borderRadius: '0',
          borderLeft: '1px solid var(--border-medium)',
          boxShadow: '-10px 0 30px rgba(0, 0, 0, 0.7)',
          overflowY: 'auto',
          background: 'var(--surface-1)',
        }}
      >
        {/* Top Header */}
        <div>
          <div
            className="flex items-center justify-between"
            style={{
              padding: '1.25rem 1.5rem',
              borderBottom: '1px solid var(--border-subtle)',
              background: 'var(--surface-0)',
            }}
          >
            <div className="flex items-center gap-2">
              <button
                onClick={() => toggleTaskStatus(task)}
                style={{
                  background: 'none',
                  border: 'none',
                  color: isCompleted ? 'var(--role-student)' : 'var(--text-muted)',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                }}
                title={isCompleted ? 'Mark Incomplete' : 'Mark Completed'}
              >
                {isCompleted ? <CheckCircle2 size={22} /> : <Circle size={22} />}
              </button>
              <Badge type="status" value={task.status} size="sm" />
            </div>

            <div className="flex items-center gap-1">
              <IconButton
                icon={Edit2}
                onClick={() => onEditTask(task)}
                title="Edit Task"
                size={16}
                variant="ghost"
              />
              <IconButton
                icon={Trash2}
                onClick={handleDelete}
                title="Delete Task"
                size={16}
                variant="ghost"
                style={{ color: 'var(--priority-p1)' }}
              />
              <IconButton
                icon={X}
                onClick={onClose}
                title="Close Panel"
                size={18}
                variant="ghost"
              />
            </div>
          </div>

          {/* Panel Body */}
          <div className="flex flex-col gap-6" style={{ padding: '1.5rem' }}>
            {/* Task Title */}
            <div>
              <h2
                style={{
                  fontSize: 'var(--text-xl)',
                  fontWeight: 700,
                  lineHeight: 1.35,
                  textDecoration: isCompleted ? 'line-through' : 'none',
                  color: isCompleted ? 'var(--text-muted)' : 'var(--text-primary)',
                }}
              >
                {task.title}
              </h2>
            </div>

            {/* Quick Metadata Attributes Grid */}
            <div
              className="grid grid-cols-2 gap-3 surface-card"
              style={{
                padding: '1rem',
                background: 'var(--surface-0)',
                borderRadius: 'var(--radius-md)',
              }}
            >
              {/* Role */}
              <div className="flex flex-col gap-1">
                <span style={{ fontSize: 'var(--text-2xs)', color: 'var(--text-muted)', textTransform: 'uppercase' }}>
                  Workspace Role
                </span>
                <span style={{ fontSize: 'var(--text-xs)', fontWeight: 600, color: roleColor }}>
                  {role?.name || 'Workspace'}
                </span>
              </div>

              {/* Project */}
              <div className="flex flex-col gap-1">
                <span style={{ fontSize: 'var(--text-2xs)', color: 'var(--text-muted)', textTransform: 'uppercase' }}>
                  Project
                </span>
                <select
                  className="input-control"
                  style={{ padding: '0.25rem 0.5rem', fontSize: 'var(--text-xs)' }}
                  value={task.project_id || ''}
                  onChange={(e) => handleProjectChange(e.target.value)}
                >
                  <option value="">(No Project / General)</option>
                  {projects
                    .filter((p) => !task.role_id || p.role_id === task.role_id)
                    .map((p) => (
                      <option key={p.id} value={p.id}>
                        📁 {p.name}
                      </option>
                    ))}
                </select>
              </div>

              {/* Priority Select */}
              <div className="flex flex-col gap-1">
                <span style={{ fontSize: 'var(--text-2xs)', color: 'var(--text-muted)', textTransform: 'uppercase' }}>
                  Priority
                </span>
                <select
                  className="input-control"
                  style={{ padding: '0.25rem 0.5rem', fontSize: 'var(--text-xs)' }}
                  value={task.priority}
                  onChange={(e) => handlePriorityChange(e.target.value)}
                >
                  <option value="P1">🔴 P1 — Critical</option>
                  <option value="P2">🟠 P2 — High</option>
                  <option value="P3">🟡 P3 — Medium</option>
                  <option value="P4">🔵 P4 — Low</option>
                </select>
              </div>

              {/* Status Select */}
              <div className="flex flex-col gap-1">
                <span style={{ fontSize: 'var(--text-2xs)', color: 'var(--text-muted)', textTransform: 'uppercase' }}>
                  Status
                </span>
                <select
                  className="input-control"
                  style={{ padding: '0.25rem 0.5rem', fontSize: 'var(--text-xs)' }}
                  value={task.status}
                  onChange={(e) => handleStatusChange(e.target.value)}
                >
                  <option value="todo">To Do</option>
                  <option value="in_progress">In Progress</option>
                  <option value="blocked">Blocked</option>
                  <option value="completed">Completed</option>
                </select>
              </div>

              {/* Due Date */}
              {task.due_date && (
                <div className="flex flex-col gap-1" style={{ gridColumn: 'span 2' }}>
                  <span style={{ fontSize: 'var(--text-2xs)', color: 'var(--text-muted)', textTransform: 'uppercase' }}>
                    Due Date
                  </span>
                  <span
                    style={{
                      fontSize: 'var(--text-xs)',
                      fontWeight: 600,
                      color: dueInfo?.isOverdue
                        ? 'var(--priority-p1)'
                        : dueInfo?.isUrgent
                        ? 'var(--priority-p2)'
                        : 'var(--text-primary)',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '4px',
                    }}
                  >
                    <Calendar size={13} /> {new Date(task.due_date).toLocaleString()} ({dueInfo?.text})
                  </span>
                </div>
              )}

              {/* Official Duty / With Memo Badge */}
              {isOfficialMemoTask(task) && (
                <div
                  className="flex items-center gap-1.5"
                  style={{
                    gridColumn: 'span 2',
                    padding: '0.4rem 0.65rem',
                    borderRadius: 'var(--radius-sm)',
                    background: 'rgba(99, 102, 241, 0.15)',
                    border: '1px solid rgba(99, 102, 241, 0.3)',
                    fontSize: 'var(--text-xs)',
                    color: 'var(--role-instructor)',
                    fontWeight: 600,
                  }}
                >
                  <FileText size={13} />
                  <span>Official Duty / With Memo: {extractMemoReference(task) || 'Authorized for Report'}</span>
                </div>
              )}
            </div>

            {/* Description / Notes */}
            <div>
              <h4 style={{ fontSize: 'var(--text-sm)', fontWeight: 700, marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                <FileText size={16} color="var(--text-muted)" />
                Description & Notes
              </h4>
              {task.description ? (
                <div
                  style={{
                    padding: '0.85rem 1rem',
                    background: 'var(--surface-0)',
                    borderRadius: 'var(--radius-md)',
                    border: '1px solid var(--border-subtle)',
                    fontSize: 'var(--text-xs)',
                    lineHeight: 1.6,
                    color: 'var(--text-secondary)',
                    whiteSpace: 'pre-wrap',
                  }}
                >
                  {task.description}
                </div>
              ) : (
                <p style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)', fontStyle: 'italic' }}>
                  No description provided. Click edit to add details.
                </p>
              )}
            </div>

            {/* Subtasks Section */}
            <div style={{ paddingTop: '0.75rem', borderTop: '1px solid var(--border-subtle)' }}>
              <SubtaskList taskId={task.id} />
            </div>
          </div>
        </div>

        {/* Footer Timestamps */}
        <div
          style={{
            padding: '1rem 1.5rem',
            borderTop: '1px solid var(--border-subtle)',
            background: 'var(--surface-0)',
            fontSize: 'var(--text-2xs)',
            color: 'var(--text-muted)',
            display: 'flex',
            justifyContent: 'space-between',
          }}
        >
          <span>Created: {new Date(task.created_at).toLocaleDateString()}</span>
          {task.completed_at && (
            <span style={{ color: 'var(--role-student)' }}>
              Completed: {new Date(task.completed_at).toLocaleDateString()}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
