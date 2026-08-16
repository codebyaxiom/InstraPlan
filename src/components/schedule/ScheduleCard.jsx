import React from 'react';
import { useAppContext } from '../../hooks/useAppContext.js';
import Badge from '../ui/Badge.jsx';
import IconButton from '../ui/IconButton.jsx';
import { formatTimeSlot } from '../../lib/dateUtils.js';
import {
  Clock,
  MapPin,
  Edit2,
  Trash2,
  Calendar,
  FileText,
} from 'lucide-react';

export default function ScheduleCard({
  item,
  onEdit,
}) {
  const { roles, deleteSchedule, confirmAction } = useAppContext();

  const role = roles.find((r) => r.id === item.role_id);
  const roleColor = role?.color || 'var(--role-instructor)';

  const handleDelete = (e) => {
    e.stopPropagation();
    confirmAction({
      title: 'Delete Class Slot',
      message: `Delete recurring schedule slot for "${item.title}"?`,
      confirmText: 'Delete Slot',
      onConfirm: () => deleteSchedule(item.id),
    });
  };

  const handleEditClick = (e) => {
    e.stopPropagation();
    onEdit(item);
  };

  return (
    <div
      className="surface-card flex items-start justify-between gap-4 animate-slide-up"
      style={{
        padding: '1.15rem 1.35rem',
        borderRadius: 'var(--radius-lg)',
        borderLeft: `4px solid ${roleColor}`,
        background: 'var(--surface-0)',
      }}
    >
      {/* Left Details */}
      <div className="flex flex-col gap-2 flex-1" style={{ minWidth: 0 }}>
        <div className="flex items-center gap-2 flex-wrap">
          <h4
            style={{
              fontSize: 'var(--text-base)',
              fontWeight: 700,
              color: 'var(--text-primary)',
            }}
          >
            {item.title}
          </h4>
          <Badge type="role" color={roleColor} value={role?.name || 'Workspace'} size="sm" />
        </div>

        {/* Time and Location Pills */}
        <div className="flex items-center gap-3 flex-wrap" style={{ fontSize: 'var(--text-xs)' }}>
          <div className="flex items-center gap-1.5" style={{ color: 'var(--text-primary)', fontWeight: 600 }}>
            <Clock size={13} color="var(--role-instructor)" />
            <span>
              {formatTimeSlot(item.start_time)} – {formatTimeSlot(item.end_time)}
            </span>
          </div>

          {item.location && (
            <div className="flex items-center gap-1.5" style={{ color: 'var(--text-muted)' }}>
              <MapPin size={13} color="var(--role-student)" />
              <span>{item.location}</span>
            </div>
          )}

          <div
            className="badge"
            style={{
              background: 'var(--surface-2)',
              color: 'var(--text-secondary)',
              fontSize: '10px',
              padding: '1px 6px',
              textTransform: 'capitalize',
            }}
          >
            {item.day_of_week}
          </div>
        </div>

        {/* Notes (if any) */}
        {item.notes && (
          <p
            style={{
              fontSize: 'var(--text-xs)',
              color: 'var(--text-muted)',
              lineHeight: 1.4,
              marginTop: '0.25rem',
            }}
          >
            {item.notes}
          </p>
        )}
      </div>

      {/* Action Buttons */}
      <div className="flex items-center gap-1">
        <IconButton
          icon={Edit2}
          onClick={handleEditClick}
          title="Edit Class"
          size={14}
          variant="ghost"
          style={{ width: '28px', height: '28px' }}
        />
        <IconButton
          icon={Trash2}
          onClick={handleDelete}
          title="Delete Class"
          size={14}
          variant="ghost"
          style={{ width: '28px', height: '28px', color: 'var(--priority-p1)' }}
        />
      </div>
    </div>
  );
}
