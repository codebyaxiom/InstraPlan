import React, { useState, useEffect } from 'react';
import Modal from '../ui/Modal.jsx';
import Button from '../ui/Button.jsx';
import { useAppContext } from '../../hooks/useAppContext.js';
import { FolderPlus, Save, Calendar, Layers } from 'lucide-react';

export default function ProjectForm({ isOpen, onClose, projectToEdit = null, defaultRoleId = null }) {
  const { roles, createProject, updateProject } = useAppContext();

  const [name, setName] = useState('');
  const [roleId, setRoleId] = useState('');
  const [description, setDescription] = useState('');
  const [status, setStatus] = useState('active');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');

  // Populate form when editing or resetting
  useEffect(() => {
    if (projectToEdit) {
      setName(projectToEdit.name || '');
      setRoleId(projectToEdit.role_id || (roles[0]?.id || ''));
      setDescription(projectToEdit.description || '');
      setStatus(projectToEdit.status || 'active');
      setStartDate(projectToEdit.start_date ? projectToEdit.start_date.split('T')[0] : '');
      setEndDate(projectToEdit.end_date ? projectToEdit.end_date.split('T')[0] : '');
    } else {
      setName('');
      setRoleId(defaultRoleId || roles[0]?.id || '');
      setDescription('');
      setStatus('active');
      setStartDate('');
      setEndDate('');
    }
    setError('');
  }, [projectToEdit, defaultRoleId, roles, isOpen]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name.trim()) {
      setError('Project name is required');
      return;
    }
    if (!roleId) {
      setError('Please assign a workspace role');
      return;
    }

    setIsSubmitting(true);
    setError('');

    try {
      const payload = {
        role_id: roleId,
        name: name.trim(),
        description: description.trim(),
        status,
        start_date: startDate || null,
        end_date: endDate || null,
      };

      if (projectToEdit) {
        await updateProject(projectToEdit.id, payload);
      } else {
        await createProject(payload);
      }
      onClose();
    } catch (err) {
      setError(err.message || 'Failed to save project');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={projectToEdit ? 'Edit Project' : 'Create New Project'}
      subtitle="Organize tasks into structured goals under a workspace role."
    >
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        {error && (
          <div
            className="badge badge-p1 flex items-center gap-2"
            style={{ padding: '0.6rem 1rem', width: '100%', borderRadius: 'var(--radius-md)' }}
          >
            <span>{error}</span>
          </div>
        )}

        {/* Project Name */}
        <div>
          <label style={{ display: 'block', fontSize: 'var(--text-xs)', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '0.4rem' }}>
            Project Name <span style={{ color: 'var(--priority-p1)' }}>*</span>
          </label>
          <input
            type="text"
            className="input-control"
            placeholder="e.g. CS101 Curriculum Design / Thesis Chapter 4"
            value={name}
            onChange={(e) => setName(e.target.value)}
            disabled={isSubmitting}
            autoFocus
          />
        </div>

        {/* Role Selector */}
        <div>
          <label style={{ display: 'block', fontSize: 'var(--text-xs)', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '0.4rem' }}>
            Workspace Role <span style={{ color: 'var(--priority-p1)' }}>*</span>
          </label>
          <select
            className="input-control"
            value={roleId}
            onChange={(e) => setRoleId(e.target.value)}
            disabled={isSubmitting}
          >
            {roles.map((r) => (
              <option key={r.id} value={r.id}>
                {r.name}
              </option>
            ))}
          </select>
        </div>

        {/* Description */}
        <div>
          <label style={{ display: 'block', fontSize: 'var(--text-xs)', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '0.4rem' }}>
            Description (Optional)
          </label>
          <textarea
            className="input-control"
            rows={3}
            placeholder="Brief scope, target deliverables, or notes..."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            disabled={isSubmitting}
            style={{ resize: 'vertical' }}
          />
        </div>

        {/* Status & Dates Row */}
        <div className="grid grid-cols-3 gap-3">
          <div>
            <label style={{ display: 'block', fontSize: 'var(--text-xs)', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '0.4rem' }}>
              Status
            </label>
            <select
              className="input-control"
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              disabled={isSubmitting}
            >
              <option value="active">Active</option>
              <option value="paused">Paused</option>
              <option value="completed">Completed</option>
              <option value="archived">Archived</option>
            </select>
          </div>

          <div>
            <label style={{ display: 'block', fontSize: 'var(--text-xs)', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '0.4rem' }}>
              Start Date
            </label>
            <input
              type="date"
              className="input-control"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              disabled={isSubmitting}
            />
          </div>

          <div>
            <label style={{ display: 'block', fontSize: 'var(--text-xs)', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '0.4rem' }}>
              Target End Date
            </label>
            <input
              type="date"
              className="input-control"
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
              disabled={isSubmitting}
            />
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center justify-end gap-3" style={{ marginTop: '1rem', paddingTop: '1rem', borderTop: '1px solid var(--border-subtle)' }}>
          <Button onClick={onClose} variant="ghost" disabled={isSubmitting}>
            Cancel
          </Button>
          <Button type="submit" variant="primary" icon={projectToEdit ? Save : FolderPlus} isLoading={isSubmitting}>
            {projectToEdit ? 'Save Changes' : 'Create Project'}
          </Button>
        </div>
      </form>
    </Modal>
  );
}
