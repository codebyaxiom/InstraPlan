import React from 'react';
import { useAppContext } from '../../hooks/useAppContext.js';
import Badge from '../ui/Badge.jsx';
import IconButton from '../ui/IconButton.jsx';
import { formatDueDate, formatDuration } from '../../lib/dateUtils.js';
import {
  CheckCircle2,
  Circle,
  Clock,
  Edit2,
  Trash2,
  Folder,
  CheckSquare,
  AlertTriangle,
} from 'lucide-react';

export default function TaskCard({
  task,
  onEdit,
  onClick,
}) {
  const { roles, projects, subtasks, toggleTaskStatus, deleteTask, confirmAction, showToast } = useAppContext();

  const isCompleted = task.status === 'completed';
  const role = roles.find((r) => r.id === task.role_id);
  const project = projects.find((p) => p.id === task.project_id);
  const roleColor = role?.color || 'var(--role-instructor)';

  // Calculate subtasks for this task
  const taskSubtasks = subtasks.filter((s) => s.task_id === task.id);
  const completedSubtasks = taskSubtasks.filter((s) => s.completed).length;

  const dueInfo = task.due_date ? formatDueDate(task.due_date) : null;

  const handleToggle = async (e) => {
    e.stopPropagation();
    try {
      await toggleTaskStatus(task);
    } catch (err) {
      showToast(err.message || 'Failed to update task', 'error');
    }
  };

  const handleDelete = (e) => {
    e.stopPropagation();
    confirmAction({
      title: 'Delete Task',
      message: `Are you sure you want to delete "${task.title}"?`,
      confirmText: 'Delete Task',
      onConfirm: () => deleteTask(task.id),
    });
  };

  const handleEditClick = (e) => {
    e.stopPropagation();
    onEdit(task);
  };

  return (
    <div
      onClick={() => onClick && onClick(task)}
      className="surface-card flex items-center justify-between gap-3 animate-slide-up"
      style={{
        padding: '0.85rem 1.15rem',
        background: isCompleted ? 'rgba(16, 185, 129, 0.03)' : 'var(--surface-0)',
        borderLeft: `3px solid ${roleColor}`,
        opacity: isCompleted ? 0.65 : 1,
        borderRadius: 'var(--radius-md)',
        cursor: onClick ? 'pointer' : 'default',
        transition: 'all var(--transition-fast)',
      }}
    >
      {/* Left Checkbox & Title Column */}
      <div className="flex items-center gap-3 flex-1" style={{ minWidth: 0 }}>
        {/* Toggle Status Checkbox */}
        <button
          onClick={handleToggle}
          title={isCompleted ? 'Mark Incomplete' : 'Mark Completed'}
          style={{
            background: 'none',
            border: 'none',
            color: isCompleted ? 'var(--role-student)' : 'var(--text-muted)',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '2px',
            transition: 'transform var(--transition-fast)',
          }}
          onMouseEnter={(e) => (e.currentTarget.style.transform = 'scale(1.15)')}
          onMouseLeave={(e) => (e.currentTarget.style.transform = 'scale(1)')}
        >
          {isCompleted ? <CheckCircle2 size={20} /> : <Circle size={20} />}
        </button>

        {/* Text Details */}
        <div style={{ minWidth: 0, flex: 1 }}>
          <p
            style={{
              fontSize: 'var(--text-sm)',
              fontWeight: isCompleted ? 400 : 600,
              textDecoration: isCompleted ? 'line-through' : 'none',
              color: isCompleted ? 'var(--text-muted)' : 'var(--text-primary)',
              whiteSpace: 'nowrap',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              lineHeight: 1.3,
            }}
          >
            {task.title}
          </p>

          {/* Badges / Metadata row */}
          <div className="flex items-center gap-2 flex-wrap" style={{ marginTop: '0.35rem' }}>
            {/* Role Badge */}
            <span
              style={{
                fontSize: 'var(--text-2xs)',
                fontWeight: 600,
                color: roleColor,
              }}
            >
              {role?.name || 'Role'}
            </span>

            {/* Project Tag (if assigned) */}
            {project && (
              <span
                className="badge"
                style={{
                  background: 'var(--surface-2)',
                  color: 'var(--text-secondary)',
                  border: '1px solid var(--border-subtle)',
                  padding: '1px 6px',
                  fontSize: '10px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '3px',
                }}
              >
                <Folder size={10} /> {project.name}
              </span>
            )}

            {/* Priority Badge */}
            <Badge type="priority" value={task.priority} size="sm" />

            {/* Due Date Indicator */}
            {dueInfo && (
              <span
                style={{
                  fontSize: 'var(--text-2xs)',
                  fontWeight: dueInfo.isUrgent ? 700 : 500,
                  color: dueInfo.isOverdue
                    ? 'var(--priority-p1)'
                    : dueInfo.isUrgent
                    ? 'var(--priority-p2)'
                    : 'var(--text-muted)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '3px',
                }}
              >
                {dueInfo.isOverdue ? <AlertTriangle size={11} /> : <Clock size={11} />}
                {dueInfo.text}
              </span>
            )}

            {/* Subtasks Progress (if any) */}
            {taskSubtasks.length > 0 && (
              <span
                style={{
                  fontSize: 'var(--text-2xs)',
                  color: completedSubtasks === taskSubtasks.length ? 'var(--role-student)' : 'var(--text-muted)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '3px',
                }}
              >
                <CheckSquare size={11} /> {completedSubtasks}/{taskSubtasks.length}
              </span>
            )}

            {/* Estimated Duration */}
            {formatDuration(task.estimated_minutes) && (
              <span style={{ fontSize: 'var(--text-2xs)', color: 'var(--text-muted)' }}>
                · {formatDuration(task.estimated_minutes)}
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex items-center gap-1">
        <IconButton
          icon={Edit2}
          onClick={handleEditClick}
          title="Edit Task"
          size={14}
          variant="ghost"
          style={{ width: '28px', height: '28px' }}
        />
        <IconButton
          icon={Trash2}
          onClick={handleDelete}
          title="Delete Task"
          size={14}
          variant="ghost"
          style={{ width: '28px', height: '28px', color: 'var(--priority-p1)' }}
        />
      </div>
    </div>
  );
}
