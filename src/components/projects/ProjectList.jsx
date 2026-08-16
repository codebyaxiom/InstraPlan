import React, { useState } from 'react';
import ProjectCard from './ProjectCard.jsx';
import EmptyState from '../ui/EmptyState.jsx';
import Button from '../ui/Button.jsx';
import { FolderPlus, Layers, Plus } from 'lucide-react';

export default function ProjectList({
  projects = [],
  onNewProject,
  onEditProject,
  selectedProjectId = null,
  onSelectProject,
}) {
  const [statusFilter, setStatusFilter] = useState('all');

  const filteredProjects = projects.filter((p) => {
    if (statusFilter === 'all') return true;
    return p.status === statusFilter;
  });

  return (
    <div className="flex flex-col gap-4">
      {/* List Filter Toolbar */}
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div
          className="flex items-center gap-1"
          style={{
            background: 'var(--surface-0)',
            padding: '3px',
            borderRadius: 'var(--radius-md)',
            border: '1px solid var(--border-subtle)',
          }}
        >
          {['all', 'active', 'paused', 'completed'].map((tab) => (
            <button
              key={tab}
              onClick={() => setStatusFilter(tab)}
              style={{
                padding: '0.3rem 0.75rem',
                borderRadius: 'var(--radius-sm)',
                fontSize: 'var(--text-xs)',
                fontWeight: 600,
                textTransform: 'capitalize',
                background: statusFilter === tab ? 'var(--surface-2)' : 'transparent',
                color: statusFilter === tab ? 'var(--text-primary)' : 'var(--text-muted)',
                transition: 'all var(--transition-fast)',
                cursor: 'pointer',
              }}
            >
              {tab}
            </button>
          ))}
        </div>

        <Button onClick={onNewProject} size="sm" icon={Plus}>
          New Project
        </Button>
      </div>

      {/* Grid of Projects */}
      {filteredProjects.length === 0 ? (
        <EmptyState
          icon={FolderPlus}
          title={statusFilter === 'all' ? 'No projects yet' : `No ${statusFilter} projects`}
          description={
            statusFilter === 'all'
              ? 'Group related tasks into a project to track milestones and progress.'
              : `You don't have any projects marked as "${statusFilter}".`
          }
          actionLabel="Create Project"
          actionIcon={Plus}
          onAction={onNewProject}
        />
      ) : (
        <div
          className="grid grid-cols-2 gap-4"
          style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))' }}
        >
          {filteredProjects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              onEdit={onEditProject}
              onSelect={onSelectProject}
              isSelected={selectedProjectId === project.id}
            />
          ))}
        </div>
      )}
    </div>
  );
}
