import React from 'react';
import { useAppContext } from '../../hooks/useAppContext.js';
import Badge from '../ui/Badge.jsx';
import IconButton from '../ui/IconButton.jsx';
import {
  Folder,
  Calendar,
  CheckCircle2,
  Edit2,
  Trash2,
  ChevronRight,
  Clock,
} from 'lucide-react';
import { formatDueDate } from '../../lib/dateUtils.js';

export default function ProjectCard({
  project,
  onEdit,
  onSelect,
  isSelected = false,
}) {
  const { roles, tasks, deleteProject, confirmAction } = useAppContext();

  const role = roles.find((r) => r.id === project.role_id);
  const roleColor = role?.color || 'var(--role-instructor)';

  // Calculate project task metrics
  const projectTasks = tasks.filter((t) => t.project_id === project.id);
  const totalTasks = projectTasks.length;
  const completedTasks = projectTasks.filter((t) => t.status === 'completed').length;
  const percentComplete = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

  const handleDelete = (e) => {
    e.stopPropagation();
    confirmAction({
      title: 'Delete Project',
      message: `Are you sure you want to delete "${project.name}"? Tasks assigned to this project will become unassigned.`,
      confirmText: 'Delete Project',
      onConfirm: () => deleteProject(project.id),
    });
  };

  const handleEditClick = (e) => {
    e.stopPropagation();
    onEdit(project);
  };

  const endDueInfo = project.end_date ? formatDueDate(project.end_date) : null;

  return (
    <div
      onClick={() => onSelect && onSelect(project)}
      className="surface-card flex flex-col justify-between animate-slide-up"
      title={isSelected ? 'Currently filtering tasks — click to clear filter' : 'Click to filter tasks by this project'}
      style={{
        padding: '1.25rem 1.5rem',
        borderRadius: 'var(--radius-lg)',
        borderLeft: `4px solid ${roleColor}`,
        border: isSelected ? `1.5px solid ${roleColor}` : '1px solid var(--border-subtle)',
        boxShadow: isSelected ? `0 0 20px ${roleColor}35` : 'var(--shadow-sm)',
        background: isSelected ? 'var(--surface-1)' : undefined,
        cursor: 'pointer',
        position: 'relative',
        transition: 'all var(--transition-normal)',
      }}
    >
      {/* Top Header Row */}
      <div>
        <div className="flex items-start justify-between gap-3" style={{ marginBottom: '0.6rem' }}>
          <div className="flex items-center gap-2 flex-1" style={{ minWidth: 0 }}>
            <div
              style={{
                width: '32px',
                height: '32px',
                borderRadius: 'var(--radius-sm)',
                background: `${roleColor}18`,
                color: roleColor,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Folder size={18} />
            </div>
            <div style={{ minWidth: 0, flex: 1 }}>
              <h4
                style={{
                  fontSize: 'var(--text-base)',
                  fontWeight: 700,
                  whiteSpace: 'nowrap',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                }}
              >
                {project.name}
              </h4>
              <span style={{ fontSize: 'var(--text-2xs)', color: roleColor, fontWeight: 600 }}>
                {role?.name || 'Workspace'}
              </span>
            </div>
          </div>

          {/* Action buttons & Active Indicator */}
          <div className="flex items-center gap-1.5">
            {isSelected && (
              <span
                style={{
                  fontSize: '10px',
                  fontWeight: 700,
                  padding: '2px 8px',
                  borderRadius: 'var(--radius-full)',
                  background: `${roleColor}25`,
                  color: roleColor,
                  border: `1px solid ${roleColor}50`,
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '4px',
                  whiteSpace: 'nowrap',
                }}
              >
                ✓ Active Filter
              </span>
            )}
            <IconButton
              icon={Edit2}
              onClick={handleEditClick}
              title="Edit Project"
              size={14}
              variant="ghost"
              style={{ width: '28px', height: '28px' }}
            />
            <IconButton
              icon={Trash2}
              onClick={handleDelete}
              title="Delete Project"
              size={14}
              variant="ghost"
              style={{ width: '28px', height: '28px', color: 'var(--priority-p1)' }}
            />
          </div>
        </div>

        {/* Description */}
        {project.description && (
          <p
            style={{
              fontSize: 'var(--text-xs)',
              color: 'var(--text-secondary)',
              lineHeight: 1.5,
              marginBottom: '1rem',
              display: '-webkit-box',
              WebkitLineClamp: 2,
              WebkitBoxOrient: 'vertical',
              overflow: 'hidden',
            }}
          >
            {project.description}
          </p>
        )}
      </div>

      {/* Bottom Progress & Metadata Section */}
      <div style={{ marginTop: '0.75rem', paddingTop: '0.75rem', borderTop: '1px solid var(--border-subtle)' }}>
        {/* Progress Bar */}
        <div className="flex items-center justify-between" style={{ marginBottom: '0.4rem' }}>
          <span style={{ fontSize: 'var(--text-2xs)', color: 'var(--text-muted)' }}>
            {completedTasks} of {totalTasks} tasks completed
          </span>
          <span style={{ fontSize: 'var(--text-2xs)', fontWeight: 700, color: roleColor }}>
            {percentComplete}%
          </span>
        </div>

        <div
          style={{
            height: '6px',
            background: 'var(--surface-0)',
            borderRadius: 'var(--radius-full)',
            overflow: 'hidden',
            marginBottom: '0.75rem',
          }}
        >
          <div
            style={{
              height: '100%',
              width: `${percentComplete}%`,
              background: roleColor,
              borderRadius: 'var(--radius-full)',
              transition: 'width var(--transition-normal)',
            }}
          />
        </div>

        {/* Footer Badges & Dates */}
        <div className="flex items-center justify-between">
          <Badge type="status" value={project.status || 'active'} size="sm" />

          {endDueInfo && (
            <span
              style={{
                fontSize: 'var(--text-2xs)',
                color: endDueInfo.isOverdue
                  ? 'var(--priority-p1)'
                  : endDueInfo.isUrgent
                  ? 'var(--priority-p2)'
                  : 'var(--text-muted)',
                display: 'flex',
                alignItems: 'center',
                gap: '4px',
              }}
            >
              <Clock size={11} /> Due {endDueInfo.text}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
