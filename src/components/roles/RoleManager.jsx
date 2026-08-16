import React, { useState } from 'react';
import Modal from '../ui/Modal.jsx';
import Button from '../ui/Button.jsx';
import IconButton from '../ui/IconButton.jsx';
import { useAppContext } from '../../hooks/useAppContext.js';
import {
  GraduationCap,
  BookOpen,
  Home,
  Briefcase,
  Heart,
  Code,
  Sparkles,
  Target,
  Compass,
  Layers,
  Plus,
  Trash2,
  Edit2,
  Check,
} from 'lucide-react';

const ICON_OPTIONS = [
  { name: 'GraduationCap', icon: GraduationCap, label: 'Instructor / Academic' },
  { name: 'BookOpen', icon: BookOpen, label: 'Student / Study' },
  { name: 'Home', icon: Home, label: 'Personal / Home' },
  { name: 'Briefcase', icon: Briefcase, label: 'Work / Career' },
  { name: 'Code', icon: Code, label: 'Development / Coding' },
  { name: 'Heart', icon: Heart, label: 'Health / Wellness' },
  { name: 'Target', icon: Target, label: 'Goals / Focus' },
  { name: 'Sparkles', icon: Sparkles, label: 'Creativity / Ideas' },
];

const COLOR_PRESETS = [
  '#6366F1', // Indigo
  '#10B981', // Emerald
  '#F59E0B', // Amber
  '#06B6D4', // Cyan
  '#F43F5E', // Rose
  '#8B5CF6', // Violet
  '#EA580C', // Orange
  '#3B82F6', // Blue
];

export default function RoleManager({ isOpen, onClose }) {
  const { roles, createRole, updateRole, deleteRole, confirmAction, showToast } = useAppContext();

  const [editingRoleId, setEditingRoleId] = useState(null);
  const [roleName, setRoleName] = useState('');
  const [selectedIcon, setSelectedIcon] = useState('Layers');
  const [selectedColor, setSelectedColor] = useState('#6366F1');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');

  const resetForm = () => {
    setEditingRoleId(null);
    setRoleName('');
    setSelectedIcon('Layers');
    setSelectedColor('#6366F1');
    setError('');
  };

  const handleStartEdit = (role) => {
    setEditingRoleId(role.id);
    setRoleName(role.name);
    setSelectedIcon(role.icon || 'Layers');
    setSelectedColor(role.color || '#6366F1');
  };

  const handleSaveRole = async (e) => {
    e.preventDefault();
    if (!roleName.trim()) {
      setError('Role name is required');
      return;
    }

    setIsSubmitting(true);
    setError('');

    try {
      if (editingRoleId) {
        await updateRole(editingRoleId, {
          name: roleName.trim(),
          icon: selectedIcon,
          color: selectedColor,
        });
      } else {
        await createRole({
          name: roleName.trim(),
          icon: selectedIcon,
          color: selectedColor,
          sort_order: roles.length + 1,
        });
      }
      resetForm();
    } catch (err) {
      setError(err.message || 'Failed to save role');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDeleteRole = (role) => {
    if (roles.length <= 1) {
      showToast('You must keep at least one workspace role.', 'error');
      return;
    }

    confirmAction({
      title: 'Delete Workspace Role',
      message: `Are you sure you want to delete workspace "${role.name}"? All associated projects and tasks will be deleted.`,
      confirmText: 'Delete Workspace',
      onConfirm: async () => {
        await deleteRole(role.id);
        if (editingRoleId === role.id) {
          resetForm();
        }
      },
    });
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Workspace Roles Manager"
      subtitle="Customize your life hats (e.g., Instructor, Student, Personal) and their theme colors."
      maxWidth="600px"
    >
      <div className="flex flex-col gap-6">
        {/* Existing Roles List */}
        <div>
          <h4 style={{ fontSize: 'var(--text-sm)', fontWeight: 700, marginBottom: '0.75rem', color: 'var(--text-secondary)' }}>
            Existing Workspaces ({roles.length})
          </h4>
          <div className="flex flex-col gap-2">
            {roles.map((r) => (
              <div
                key={r.id}
                className="flex items-center justify-between"
                style={{
                  padding: '0.75rem 1rem',
                  background: 'var(--surface-0)',
                  border: '1px solid var(--border-subtle)',
                  borderRadius: 'var(--radius-md)',
                  borderLeft: `4px solid ${r.color}`,
                }}
              >
                <div className="flex items-center gap-3">
                  <div
                    style={{
                      width: '32px',
                      height: '32px',
                      borderRadius: 'var(--radius-sm)',
                      background: `${r.color}20`,
                      color: r.color,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <Layers size={16} />
                  </div>
                  <div>
                    <h5 style={{ fontSize: 'var(--text-sm)', fontWeight: 600 }}>{r.name}</h5>
                    <span style={{ fontSize: 'var(--text-2xs)', color: r.color }}>
                      Color: {r.color} · Sort: {r.sort_order}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-1">
                  <IconButton
                    icon={Edit2}
                    size={14}
                    onClick={() => handleStartEdit(r)}
                    title="Edit Role"
                    variant="ghost"
                  />
                  <IconButton
                    icon={Trash2}
                    size={14}
                    onClick={() => handleDeleteRole(r)}
                    title="Delete Role"
                    variant="ghost"
                    style={{ color: 'var(--priority-p1)' }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Add/Edit Role Form */}
        <form
          onSubmit={handleSaveRole}
          className="surface-card flex flex-col gap-4"
          style={{ padding: '1.25rem', background: 'var(--surface-1)' }}
        >
          <div className="flex items-center justify-between">
            <h4 style={{ fontSize: 'var(--text-sm)', fontWeight: 700 }}>
              {editingRoleId ? 'Edit Workspace Role' : 'Add New Workspace Role'}
            </h4>
            {editingRoleId && (
              <button
                type="button"
                onClick={resetForm}
                style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)', cursor: 'pointer' }}
              >
                Cancel Edit
              </button>
            )}
          </div>

          {error && (
            <div className="badge badge-p1" style={{ padding: '0.4rem 0.8rem', borderRadius: 'var(--radius-sm)' }}>
              {error}
            </div>
          )}

          {/* Role Name */}
          <div>
            <label style={{ display: 'block', fontSize: 'var(--text-xs)', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '0.4rem' }}>
              Role Name <span style={{ color: 'var(--priority-p1)' }}>*</span>
            </label>
            <input
              type="text"
              className="input-control"
              placeholder="e.g. Researcher, Freelance, Health..."
              value={roleName}
              onChange={(e) => setRoleName(e.target.value)}
              disabled={isSubmitting}
            />
          </div>

          {/* Icon Selector */}
          <div>
            <label style={{ display: 'block', fontSize: 'var(--text-xs)', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '0.4rem' }}>
              Icon
            </label>
            <div className="grid grid-cols-4 gap-2">
              {ICON_OPTIONS.map(({ name: iName, icon: IconComp, label }) => {
                const isSelected = selectedIcon === iName;
                return (
                  <button
                    key={iName}
                    type="button"
                    onClick={() => setSelectedIcon(iName)}
                    title={label}
                    style={{
                      padding: '0.5rem',
                      borderRadius: 'var(--radius-sm)',
                      background: isSelected ? 'var(--surface-3)' : 'var(--surface-0)',
                      border: isSelected ? `1px solid ${selectedColor}` : '1px solid var(--border-subtle)',
                      color: isSelected ? selectedColor : 'var(--text-secondary)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '4px',
                      cursor: 'pointer',
                      transition: 'all var(--transition-fast)',
                    }}
                  >
                    <IconComp size={16} />
                  </button>
                );
              })}
            </div>
          </div>

          {/* Theme Color Picker Presets */}
          <div>
            <label style={{ display: 'block', fontSize: 'var(--text-xs)', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '0.4rem' }}>
              Theme Accent Color
            </label>
            <div className="flex items-center gap-2 flex-wrap">
              {COLOR_PRESETS.map((col) => {
                const isSelected = selectedColor === col;
                return (
                  <button
                    key={col}
                    type="button"
                    onClick={() => setSelectedColor(col)}
                    style={{
                      width: '28px',
                      height: '28px',
                      borderRadius: 'var(--radius-full)',
                      background: col,
                      border: isSelected ? '2px solid #FFFFFF' : '2px solid transparent',
                      boxShadow: isSelected ? `0 0 10px ${col}` : 'none',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    {isSelected && <Check size={14} color="#FFF" />}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Submit Button */}
          <div className="flex justify-end" style={{ marginTop: '0.5rem' }}>
            <Button type="submit" size="sm" icon={Plus} isLoading={isSubmitting}>
              {editingRoleId ? 'Update Role' : 'Add Workspace'}
            </Button>
          </div>
        </form>
      </div>
    </Modal>
  );
}
