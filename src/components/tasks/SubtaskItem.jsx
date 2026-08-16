import React, { useState } from 'react';
import { useAppContext } from '../../hooks/useAppContext.js';
import IconButton from '../ui/IconButton.jsx';
import { CheckCircle2, Circle, Trash2, Edit2, Check } from 'lucide-react';

export default function SubtaskItem({ subtask }) {
  const { toggleSubtask, deleteSubtask, showToast } = useAppContext();
  const [isEditing, setIsEditing] = useState(false);
  const [editedTitle, setEditedTitle] = useState(subtask.title);

  const handleToggle = async (e) => {
    e.stopPropagation();
    try {
      await toggleSubtask(subtask);
    } catch (err) {
      showToast(err.message || 'Failed to update subtask', 'error');
    }
  };

  const handleDelete = async (e) => {
    e.stopPropagation();
    try {
      await deleteSubtask(subtask.id);
    } catch (err) {
      showToast(err.message || 'Failed to delete subtask', 'error');
    }
  };

  const handleSaveEdit = async () => {
    if (!editedTitle.trim()) return;
    try {
      await api.updateSubtask(subtask.id, { title: editedTitle.trim() });
      setIsEditing(false);
      showToast('Checklist item updated', 'success');
    } catch (err) {
      showToast(err.message || 'Failed to save subtask', 'error');
    }
  };

  return (
    <div
      className="flex items-center justify-between gap-2.5 animate-slide-up"
      style={{
        padding: '0.45rem 0.75rem',
        background: subtask.completed ? 'rgba(16, 185, 129, 0.04)' : 'var(--surface-0)',
        border: '1px solid var(--border-subtle)',
        borderRadius: 'var(--radius-sm)',
        opacity: subtask.completed ? 0.7 : 1,
        transition: 'all var(--transition-fast)',
      }}
    >
      {/* Checkbox & Title */}
      <div className="flex items-center gap-2.5 flex-1" style={{ minWidth: 0 }}>
        <button
          onClick={handleToggle}
          title={subtask.completed ? 'Mark Incomplete' : 'Mark Completed'}
          style={{
            background: 'none',
            border: 'none',
            color: subtask.completed ? 'var(--role-student)' : 'var(--text-muted)',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '2px',
          }}
        >
          {subtask.completed ? <CheckCircle2 size={16} /> : <Circle size={16} />}
        </button>

        {isEditing ? (
          <div className="flex items-center gap-1.5 flex-1">
            <input
              type="text"
              className="input-control"
              style={{ padding: '0.2rem 0.5rem', fontSize: 'var(--text-xs)' }}
              value={editedTitle}
              onChange={(e) => setEditedTitle(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSaveEdit()}
              autoFocus
            />
            <IconButton icon={Check} size={13} onClick={handleSaveEdit} variant="ghost" style={{ width: '24px', height: '24px' }} />
          </div>
        ) : (
          <span
            onDoubleClick={() => setIsEditing(true)}
            style={{
              fontSize: 'var(--text-xs)',
              color: subtask.completed ? 'var(--text-muted)' : 'var(--text-primary)',
              textDecoration: subtask.completed ? 'line-through' : 'none',
              flex: 1,
              whiteSpace: 'nowrap',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              cursor: 'pointer',
            }}
            title="Double click to edit"
          >
            {subtask.title}
          </span>
        )}
      </div>

      {/* Delete button */}
      {!isEditing && (
        <IconButton
          icon={Trash2}
          onClick={handleDelete}
          title="Delete Subtask"
          size={13}
          variant="ghost"
          style={{ width: '24px', height: '24px', color: 'var(--priority-p1)' }}
        />
      )}
    </div>
  );
}
