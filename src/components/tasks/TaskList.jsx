import React, { useState, useMemo } from 'react';
import TaskCard from './TaskCard.jsx';
import EmptyState from '../ui/EmptyState.jsx';
import Button from '../ui/Button.jsx';
import { sortTasks } from '../../lib/priorityUtils.js';
import {
  ListTodo,
  Search,
  Plus,
  Filter,
  ArrowUpDown,
  CheckCircle2,
} from 'lucide-react';

export default function TaskList({
  tasks = [],
  onNewTask,
  onEditTask,
  onSelectTask,
  selectedTaskId = null,
  emptyTitle = 'No tasks found',
  emptyDescription = 'Add a task to start tracking deliverables.',
  emptyActionLabel = null,
  emptyActionIcon = null,
  onEmptyAction = null,
  secondaryActionLabel = null,
  secondaryActionIcon = null,
  onSecondaryAction = null,
}) {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [priorityFilter, setPriorityFilter] = useState('all');
  const [sortBy, setSortBy] = useState('smart'); // 'smart' | 'dueDate' | 'priority' | 'alpha' | 'newest'

  // Filter and sort tasks
  const processedTasks = useMemo(() => {
    let result = tasks.filter((t) => {
      // Search
      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase();
        const matchesTitle = t.title.toLowerCase().includes(query);
        const matchesDesc = (t.description || '').toLowerCase().includes(query);
        if (!matchesTitle && !matchesDesc) return false;
      }

      // Status
      if (statusFilter === 'todo' && t.status === 'completed') return false;
      if (statusFilter === 'completed' && t.status !== 'completed') return false;
      if (statusFilter === 'in_progress' && t.status !== 'in_progress') return false;

      // Priority
      if (priorityFilter !== 'all' && t.priority !== priorityFilter) return false;

      return true;
    });

    // Sort
    if (sortBy === 'smart') {
      return sortTasks(result);
    }
    if (sortBy === 'dueDate') {
      return [...result].sort((a, b) => {
        if (a.due_date && b.due_date) return new Date(a.due_date) - new Date(b.due_date);
        if (a.due_date) return -1;
        if (b.due_date) return 1;
        return 0;
      });
    }
    if (sortBy === 'priority') {
      const pWeights = { P1: 1, P2: 2, P3: 3, P4: 4 };
      return [...result].sort((a, b) => (pWeights[a.priority] || 3) - (pWeights[b.priority] || 3));
    }
    if (sortBy === 'alpha') {
      return [...result].sort((a, b) => a.title.localeCompare(b.title));
    }
    if (sortBy === 'newest') {
      return [...result].sort((a, b) => new Date(b.created_at) - new Date(a.created_at));
    }

    return result;
  }, [tasks, searchQuery, statusFilter, priorityFilter, sortBy]);

  const activeCount = tasks.filter((t) => t.status !== 'completed').length;
  const completedCount = tasks.filter((t) => t.status === 'completed').length;

  return (
    <div className="flex flex-col gap-4">
      {/* Search & Filter Toolbar */}
      <div className="flex items-center justify-between flex-wrap gap-3">
        {/* Left: Search Input */}
        <div
          className="flex items-center gap-2 flex-1"
          style={{
            minWidth: '220px',
            maxWidth: '360px',
            background: 'var(--surface-0)',
            padding: '0.45rem 0.75rem',
            borderRadius: 'var(--radius-md)',
            border: '1px solid var(--border-medium)',
          }}
        >
          <Search size={15} color="var(--text-muted)" />
          <input
            type="text"
            placeholder="Search tasks..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            style={{ width: '100%', fontSize: 'var(--text-xs)' }}
          />
        </div>

        {/* Center: Status Tabs */}
        <div
          className="flex items-center gap-1"
          style={{
            background: 'var(--surface-0)',
            padding: '3px',
            borderRadius: 'var(--radius-md)',
            border: '1px solid var(--border-subtle)',
          }}
        >
          {[
            { id: 'all', label: `All (${tasks.length})` },
            { id: 'todo', label: `To Do (${activeCount})` },
            { id: 'completed', label: `Done (${completedCount})` },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setStatusFilter(tab.id)}
              style={{
                padding: '0.3rem 0.65rem',
                borderRadius: 'var(--radius-sm)',
                fontSize: 'var(--text-xs)',
                fontWeight: 600,
                background: statusFilter === tab.id ? 'var(--surface-2)' : 'transparent',
                color: statusFilter === tab.id ? 'var(--text-primary)' : 'var(--text-muted)',
                transition: 'all var(--transition-fast)',
                cursor: 'pointer',
              }}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Right: Priority & Sort Selectors & Add CTA */}
        <div className="flex items-center gap-2">
          {/* Priority Filter */}
          <select
            className="input-control"
            style={{ padding: '0.35rem 0.6rem', fontSize: 'var(--text-xs)', width: 'auto' }}
            value={priorityFilter}
            onChange={(e) => setPriorityFilter(e.target.value)}
          >
            <option value="all">All Priorities</option>
            <option value="P1">🔴 P1 Critical</option>
            <option value="P2">🟠 P2 High</option>
            <option value="P3">🟡 P3 Medium</option>
            <option value="P4">🔵 P4 Low</option>
          </select>

          {/* Sort Selector */}
          <select
            className="input-control"
            style={{ padding: '0.35rem 0.6rem', fontSize: 'var(--text-xs)', width: 'auto' }}
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
          >
            <option value="smart">Smart Sort</option>
            <option value="dueDate">Due Date</option>
            <option value="priority">Priority</option>
            <option value="newest">Newest First</option>
            <option value="alpha">Alphabetical</option>
          </select>

          <Button onClick={onNewTask} size="sm" icon={Plus}>
            Add Task
          </Button>
        </div>
      </div>

      {/* Task Rows List */}
      {processedTasks.length === 0 ? (
        <EmptyState
          icon={ListTodo}
          title={searchQuery ? 'No matching tasks' : emptyTitle}
          description={
            searchQuery
              ? `No tasks matched your search for "${searchQuery}".`
              : emptyDescription
          }
          actionLabel={searchQuery ? null : (emptyActionLabel || 'Create Task')}
          actionIcon={emptyActionIcon || Plus}
          onAction={onEmptyAction || onNewTask}
          secondaryActionLabel={searchQuery ? null : secondaryActionLabel}
          secondaryActionIcon={secondaryActionIcon}
          onSecondaryAction={onSecondaryAction}
        />
      ) : (
        <div className="flex flex-col gap-2">
          {processedTasks.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              onEdit={onEditTask}
              onClick={onSelectTask}
            />
          ))}
        </div>
      )}
    </div>
  );
}
