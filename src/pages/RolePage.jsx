import React, { useState } from 'react';
import { useAppContext } from '../hooks/useAppContext.js';
import ProjectList from '../components/projects/ProjectList.jsx';
import TaskList from '../components/tasks/TaskList.jsx';
import Badge from '../components/ui/Badge.jsx';
import Button from '../components/ui/Button.jsx';
import ProgressBar from '../components/ui/ProgressBar.jsx';
import {
  GraduationCap,
  BookOpen,
  Home,
  Layers,
  FolderPlus,
  ListTodo,
  TrendingUp,
  Plus,
  Folder,
  X,
  Sparkles,
} from 'lucide-react';

export default function RolePage({
  onOpenNewProject,
  onEditProject,
  onOpenNewTask,
  onEditTask,
  onSelectTask,
}) {
  const { roles, projects, tasks, ui, selectProject } = useAppContext();
  const [activeTab, setActiveTab] = useState('all'); // 'all' | 'projects' | 'tasks'

  const selectedRole = roles.find((r) => r.id === ui.selectedRoleId);
  const isAllRoles = !selectedRole;

  const selectedProject = projects.find((p) => p.id === ui.selectedProjectId);

  // Filter projects by role
  const visibleProjects = isAllRoles
    ? projects
    : projects.filter((p) => p.role_id === selectedRole.id);

  // Filter tasks by role AND optionally by selected project
  const visibleTasks = (
    isAllRoles ? tasks : tasks.filter((t) => t.role_id === selectedRole.id)
  ).filter((t) => {
    if (selectedProject) {
      return t.project_id === selectedProject.id;
    }
    return true;
  });

  const completedTasks = visibleTasks.filter((t) => t.status === 'completed').length;
  const percentComplete =
    visibleTasks.length > 0
      ? Math.round((completedTasks / visibleTasks.length) * 100)
      : 0;

  const getRoleIcon = (iconName) => {
    switch (iconName) {
      case 'GraduationCap':
        return <GraduationCap size={24} />;
      case 'BookOpen':
        return <BookOpen size={24} />;
      case 'Home':
        return <Home size={24} />;
      default:
        return <Layers size={24} />;
    }
  };

  const roleColor = isAllRoles ? 'var(--role-instructor)' : selectedRole.color;

  return (
    <div className="flex flex-col gap-6 w-full animate-fade-in">
      {/* Role Workspace Banner */}
      <section
        className="glass-panel animate-slide-down"
        style={{
          padding: '1.75rem 2rem',
          background: isAllRoles
            ? 'linear-gradient(135deg, rgba(99, 102, 241, 0.12) 0%, rgba(16, 185, 129, 0.06) 100%)'
            : `linear-gradient(135deg, ${selectedRole.color}18 0%, rgba(18, 22, 33, 0.75) 100%)`,
          border: isAllRoles
            ? '1px solid var(--border-medium)'
            : `1px solid ${selectedRole.color}45`,
          boxShadow: isAllRoles ? 'var(--shadow-md)' : `0 0 24px ${selectedRole.color}15`,
        }}
      >
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div className="flex items-center gap-4">
            <div
              style={{
                width: '52px',
                height: '52px',
                borderRadius: 'var(--radius-lg)',
                background: isAllRoles ? 'var(--surface-2)' : `${selectedRole.color}25`,
                color: isAllRoles ? 'var(--text-primary)' : selectedRole.color,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: isAllRoles ? 'none' : `0 4px 16px ${selectedRole.color}40`,
              }}
            >
              {isAllRoles ? <Layers size={26} /> : getRoleIcon(selectedRole.icon)}
            </div>

            <div>
              <div className="flex items-center gap-2.5">
                <h2 style={{ fontSize: 'var(--text-2xl)', fontWeight: 800 }}>
                  {isAllRoles ? 'All Workspaces' : `${selectedRole.name} Workspace`}
                </h2>
                <Badge
                  type="role"
                  color={isAllRoles ? 'var(--text-muted)' : selectedRole.color}
                  value={isAllRoles ? 'Unified View' : selectedRole.name}
                  size="sm"
                />
              </div>
              <p style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)', marginTop: '3px' }}>
                {isAllRoles
                  ? 'Unified view across all your academic, professional, and personal tasks.'
                  : `Focus workspace for managing ${selectedRole.name.toLowerCase()} projects and tasks.`}
              </p>
            </div>
          </div>

          {/* Quick Metrics Bar */}
          <div className="flex items-center gap-3">
            <div className="surface-card flex items-center gap-4" style={{ padding: '0.65rem 1.25rem' }}>
              <div className="flex flex-col">
                <span style={{ fontSize: 'var(--text-2xs)', color: 'var(--text-muted)' }}>Projects</span>
                <span style={{ fontSize: 'var(--text-lg)', fontWeight: 800 }}>{visibleProjects.length}</span>
              </div>
              <div style={{ width: '1px', height: '28px', background: 'var(--border-subtle)' }} />
              <div className="flex flex-col">
                <span style={{ fontSize: 'var(--text-2xs)', color: 'var(--text-muted)' }}>Tasks</span>
                <span style={{ fontSize: 'var(--text-lg)', fontWeight: 800 }}>{visibleTasks.length}</span>
              </div>
              <div style={{ width: '1px', height: '28px', background: 'var(--border-subtle)' }} />
              <div className="flex flex-col">
                <span style={{ fontSize: 'var(--text-2xs)', color: 'var(--text-muted)' }}>Progress</span>
                <span style={{ fontSize: 'var(--text-lg)', fontWeight: 800, color: roleColor }}>
                  {percentComplete}%
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Selected Project Focused Banner (if filtering by a project) */}
      {selectedProject && (
        <div
          className="surface-card flex items-center justify-between animate-slide-down"
          style={{
            padding: '1rem 1.5rem',
            background: 'var(--surface-1)',
            borderLeft: `4px solid ${roleColor}`,
          }}
        >
          <div className="flex items-center gap-3">
            <div
              style={{
                width: '32px',
                height: '32px',
                borderRadius: 'var(--radius-sm)',
                background: `${roleColor}20`,
                color: roleColor,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Folder size={16} />
            </div>
            <div>
              <span style={{ fontSize: 'var(--text-2xs)', color: 'var(--text-muted)', textTransform: 'uppercase' }}>
                Filtered By Project:
              </span>
              <h4 style={{ fontSize: 'var(--text-base)', fontWeight: 700 }}>{selectedProject.name}</h4>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <span style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)' }}>
              {visibleTasks.length} task(s) in this project
            </span>
            <Button
              onClick={() => selectProject(null)}
              variant="secondary"
              size="sm"
              icon={X}
            >
              Clear Filter
            </Button>
          </div>
        </div>
      )}

      {/* View Switcher Tabs: Overview | Projects Only | Tasks Only */}
      <div className="flex items-center gap-2" style={{ borderBottom: '1px solid var(--border-subtle)', paddingBottom: '0.75rem' }}>
        {[
          { id: 'all', label: 'All Overview', icon: Layers },
          { id: 'projects', label: `Projects (${visibleProjects.length})`, icon: FolderPlus },
          { id: 'tasks', label: `Tasks (${visibleTasks.length})`, icon: ListTodo },
        ].map((tab) => {
          const IconComp = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              style={{
                padding: '0.45rem 1rem',
                borderRadius: 'var(--radius-md)',
                fontSize: 'var(--text-sm)',
                fontWeight: 600,
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                background: isActive ? 'var(--surface-2)' : 'transparent',
                color: isActive ? 'var(--text-primary)' : 'var(--text-secondary)',
                border: isActive ? '1px solid var(--border-medium)' : '1px solid transparent',
                cursor: 'pointer',
                transition: 'all var(--transition-fast)',
              }}
            >
              <IconComp size={16} color={isActive ? roleColor : 'var(--text-muted)'} />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Main Content Layout based on activeTab */}
      {activeTab === 'all' && (
        <div className="flex flex-col gap-8">
          {/* Projects Section */}
          <section className="flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <h3 style={{ fontSize: 'var(--text-base)', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <FolderPlus size={18} color={roleColor} />
                Projects ({visibleProjects.length})
              </h3>
            </div>
            <ProjectList
              projects={visibleProjects}
              onNewProject={onOpenNewProject}
              onEditProject={onEditProject}
              selectedProjectId={ui.selectedProjectId}
              onSelectProject={(p) => selectProject(ui.selectedProjectId === p.id ? null : p.id)}
            />
          </section>

          {/* Tasks Section */}
          <section className="flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <h3 style={{ fontSize: 'var(--text-base)', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <ListTodo size={18} color={roleColor} />
                Tasks & Deliverables ({visibleTasks.length})
              </h3>
            </div>
            <TaskList
              tasks={visibleTasks}
              onNewTask={onOpenNewTask}
              onEditTask={onEditTask}
              onSelectTask={onSelectTask}
            />
          </section>
        </div>
      )}

      {activeTab === 'projects' && (
        <ProjectList
          projects={visibleProjects}
          onNewProject={onOpenNewProject}
          onEditProject={onEditProject}
          selectedProjectId={ui.selectedProjectId}
          onSelectProject={(p) => selectProject(ui.selectedProjectId === p.id ? null : p.id)}
        />
      )}

      {activeTab === 'tasks' && (
        <TaskList
          tasks={visibleTasks}
          onNewTask={onOpenNewTask}
          onEditTask={onEditTask}
          onSelectTask={onSelectTask}
        />
      )}
    </div>
  );
}
