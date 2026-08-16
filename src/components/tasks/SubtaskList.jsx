import React, { useState } from 'react';
import { useAppContext } from '../../hooks/useAppContext.js';
import SubtaskItem from './SubtaskItem.jsx';
import ProgressBar from '../ui/ProgressBar.jsx';
import { Plus, CheckSquare } from 'lucide-react';

export default function SubtaskList({ taskId }) {
  const { subtasks, createSubtask, showToast } = useAppContext();
  const [newTitle, setNewTitle] = useState('');
  const [isAdding, setIsAdding] = useState(false);

  // Filter subtasks for this task
  const taskSubtasks = subtasks.filter((s) => s.task_id === taskId);
  const completedCount = taskSubtasks.filter((s) => s.completed).length;
  const totalCount = taskSubtasks.length;
  const percent = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

  const handleAdd = async (e) => {
    e.preventDefault();
    if (!newTitle.trim()) return;
    setIsAdding(true);
    try {
      await createSubtask({
        task_id: taskId,
        title: newTitle.trim(),
        completed: false,
        sort_order: totalCount + 1,
      });
      setNewTitle('');
    } catch (err) {
      showToast(err.message || 'Failed to add subtask', 'error');
    } finally {
      setIsAdding(false);
    }
  };

  return (
    <div className="flex flex-col gap-3">
      {/* Subtasks Header & Progress */}
      <div className="flex items-center justify-between">
        <h4 style={{ fontSize: 'var(--text-sm)', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
          <CheckSquare size={16} color="var(--role-student)" />
          Subtasks Checklist ({completedCount}/{totalCount})
        </h4>
        {totalCount > 0 && (
          <span style={{ fontSize: 'var(--text-2xs)', fontWeight: 700, color: 'var(--role-student)' }}>
            {percent}% Complete
          </span>
        )}
      </div>

      {totalCount > 0 && (
        <ProgressBar value={percent} color="var(--role-student)" height={4} />
      )}

      {/* Add Subtask Input Form */}
      <form onSubmit={handleAdd} className="flex gap-2">
        <input
          type="text"
          className="input-control"
          placeholder="Add a step / checklist item (press Enter)..."
          value={newTitle}
          onChange={(e) => setNewTitle(e.target.value)}
          disabled={isAdding}
          style={{ padding: '0.45rem 0.75rem', fontSize: 'var(--text-xs)' }}
        />
        <button
          type="submit"
          className="btn btn-secondary"
          disabled={isAdding || !newTitle.trim()}
          style={{ padding: '0.45rem 0.75rem', fontSize: 'var(--text-xs)' }}
        >
          <Plus size={14} /> Add
        </button>
      </form>

      {/* Subtask Items */}
      <div className="flex flex-col gap-1.5" style={{ maxHeight: '280px', overflowY: 'auto' }}>
        {taskSubtasks.length === 0 ? (
          <p style={{ fontSize: 'var(--text-2xs)', color: 'var(--text-muted)', padding: '0.5rem 0' }}>
            No subtasks yet. Break this task down into smaller actionable steps above.
          </p>
        ) : (
          taskSubtasks.map((st) => <SubtaskItem key={st.id} subtask={st} />)
        )}
      </div>
    </div>
  );
}
