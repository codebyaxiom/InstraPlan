import React, { useState } from 'react';
import { useAppContext } from '../hooks/useAppContext.js';
import ProjectList from '../components/projects/ProjectList.jsx';
import TaskList from '../components/tasks/TaskList.jsx';
import Badge from '../components/ui/Badge.jsx';
import Button from '../components/ui/Button.jsx';
import {
  GraduationCap,
  BookOpen,
  Home,
  Layers,
  FolderPlus,
  ListTodo,
  Folder,
  X,
  Plus,
  FileText,
} from 'lucide-react';

export default function RolePage({
  onOpenNewProject,
  onOpenNewTask,
  onEditProject,
  onEditTask,
  onSelectTask,
  onOpenAccomplishmentReport,
}) {
  const { roles, projects, tasks, ui, selectProject } = useAppContext();
  const [activeTab, setActiveTab] = useState('all'); // 'all' | 'projects' | 'tasks'

  // Selected Role (null means All Roles)
  const isAllRoles = ui.selectedRoleId === null;
  const selectedRole = roles.find((r) => r.id === ui.selectedRoleId);

  // All tasks belonging to the current workspace role (or all roles)
  const roleTasks = tasks.filter((t) => {
    if (isAllRoles) return true;
    return t.role_id === ui.selectedRoleId;
  });

  // Filtered Projects based on selected Role
  const visibleProjects = projects.filter((p) => {
    if (isAllRoles) return true;
    return p.role_id === ui.selectedRoleId;
  });

  // Selected Project (if drilling down into a single project)
  const selectedProject = projects.find((p) => p.id === ui.selectedProjectId);

  // Filtered Tasks based on Role and Project
  const visibleTasks = tasks.filter((t) => {
    if (ui.selectedProjectId) {
      return t.project_id === ui.selectedProjectId;
    }
    if (isAllRoles) return true;
    return t.role_id === ui.selectedRoleId;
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

  const roleColor = isAllRoles ? 'var(--role-instructor)' : (selectedRole?.color || 'var(--role-instructor)');

  const isInstructorRole = selectedRole?.name?.toLowerCase().includes('instructor') || selectedRole?.id === 'role-1';

  return (
    <div className="flex flex-col gap-6 w-full animate-fade-in">
      {/* Role Workspace Banner */}
      <section
        className="glass-panel animate-slide-down"
        style={{
          padding: '1.25rem 1.5rem',
          background: isAllRoles
            ? 'linear-gradient(135deg, rgba(99, 102, 241, 0.12) 0%, rgba(16, 185, 129, 0.06) 100%)'
            : `linear-gradient(135deg, ${roleColor}18 0%, rgba(18, 22, 33, 0.75) 100%)`,
          border: isAllRoles
            ? '1px solid var(--border-medium)'
            : `1px solid ${roleColor}45`,
          boxShadow: isAllRoles ? 'var(--shadow-md)' : `0 0 24px ${roleColor}15`,
        }}
      >
        <div className="flex items-center justify-between flex-wrap gap-4 role-hero-mobile">
          <div className="flex items-center gap-3.5" style={{ minWidth: 0 }}>
            <div
              style={{
                width: '44px',
                height: '44px',
                borderRadius: 'var(--radius-lg)',
                background: isAllRoles ? 'var(--surface-2)' : `${roleColor}25`,
                color: isAllRoles ? 'var(--text-primary)' : roleColor,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: isAllRoles ? 'none' : `0 4px 16px ${roleColor}40`,
                flexShrink: 0,
              }}
            >
              {isAllRoles ? <Layers size={22} /> : getRoleIcon(selectedRole?.icon)}
            </div>

            <div style={{ minWidth: 0 }}>
              <div className="flex items-center gap-2 flex-wrap">
                <h2 style={{ fontSize: 'var(--text-xl)', fontWeight: 800 }}>
                  {isAllRoles ? 'All Workspaces' : `${selectedRole?.name || 'Role'} Workspace`}
                </h2>
                <Badge
                  type="role"
                  color={isAllRoles ? 'var(--text-muted)' : roleColor}
                  value={isAllRoles ? 'Unified View' : selectedRole?.name}
                  size="sm"
                />
              </div>
              <p style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)', marginTop: '2px' }}>
                {isAllRoles
                  ? 'Unified view across all your academic and personal tasks.'
                  : `Focus workspace for ${selectedRole?.name?.toLowerCase() || 'role'} projects and tasks.`}
              </p>
            </div>
          </div>

          {/* Quick Metrics & Actions Bar */}
          <div className="flex items-center gap-3 stats-card-mobile flex-wrap">
            <div className="surface-card flex items-center justify-around gap-3" style={{ padding: '0.5rem 1rem' }}>
              <div className="flex flex-col items-center">
                <span style={{ fontSize: '10px', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Projects</span>
                <span style={{ fontSize: 'var(--text-base)', fontWeight: 800 }}>{visibleProjects.length}</span>
              </div>
              <div style={{ width: '1px', height: '22px', background: 'var(--border-subtle)' }} />
              <div className="flex flex-col items-center">
                <span style={{ fontSize: '10px', color: 'var(--text-muted)', textTransform: 'uppercase' }}>
                  {ui.selectedProjectId ? 'Tasks (Filtered)' : 'Tasks'}
                </span>
                <div className="flex items-baseline gap-1">
                  <span style={{ fontSize: 'var(--text-base)', fontWeight: 800 }}>
                    {ui.selectedProjectId ? visibleTasks.length : roleTasks.length}
                  </span>
                  {ui.selectedProjectId && (
                    <span style={{ fontSize: '11px', color: 'var(--text-muted)', fontWeight: 600 }}>
                      / {roleTasks.length}
                    </span>
                  )}
                </div>
              </div>
              <div style={{ width: '1px', height: '22px', background: 'var(--border-subtle)' }} />
              <div className="flex flex-col items-center">
                <span style={{ fontSize: '10px', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Progress</span>
                <span style={{ fontSize: 'var(--text-base)', fontWeight: 800, color: roleColor }}>
                  {percentComplete}%
                </span>
              </div>
            </div>

            {/* Instructor-Only Accomplishment Report Action */}
            {isInstructorRole && onOpenAccomplishmentReport && (
              <button
                onClick={onOpenAccomplishmentReport}
                className="btn flex items-center gap-1.5"
                style={{
                  padding: '0.55rem 1rem',
                  fontSize: 'var(--text-xs)',
                  fontWeight: 700,
                  background: 'linear-gradient(135deg, rgba(99, 102, 241, 0.25), rgba(79, 70, 229, 0.15))',
                  color: '#FFF',
                  border: '1px solid rgba(99, 102, 241, 0.5)',
                  boxShadow: '0 4px 14px rgba(99, 102, 241, 0.25)',
                  borderRadius: 'var(--radius-md)',
                  cursor: 'pointer',
                  transition: 'all var(--transition-fast)',
                }}
              >
                <FileText size={15} color="var(--role-instructor)" />
                <span>Accomplishment Report</span>
              </button>
            )}
          </div>
        </div>
      </section>

      {/* Selected Project Focused Banner (if filtering by a project) */}
      {selectedProject && (
        <div
          className="surface-card flex items-center justify-between flex-wrap gap-3 animate-slide-down"
          style={{
            padding: '0.85rem 1.25rem',
            background: 'var(--surface-1)',
            borderLeft: `4px solid ${roleColor}`,
            border: '1px solid var(--border-medium)',
            borderRadius: 'var(--radius-md)',
          }}
        >
          <div className="flex items-center gap-3">
            <div
              style={{
                width: '34px',
                height: '34px',
                borderRadius: 'var(--radius-sm)',
                background: `${roleColor}20`,
                color: roleColor,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
              }}
            >
              <Folder size={16} />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span style={{ fontSize: '10px', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 600 }}>
                  Filtered By Project:
                </span>
                <span style={{ fontSize: '11px', color: 'var(--text-secondary)' }}>
                  (Showing {visibleTasks.length} of {roleTasks.length} workspace tasks)
                </span>
              </div>
              <h4 style={{ fontSize: 'var(--text-sm)', fontWeight: 700 }}>{selectedProject.name}</h4>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Button
              onClick={() => selectProject(null)}
              variant="secondary"
              size="sm"
              icon={X}
            >
              Show All Tasks ({roleTasks.length})
            </Button>
          </div>
        </div>
      )}

      {/* View Switcher Tabs: Overview | Projects Only | Tasks Only */}
      <div
        className="flex items-center gap-2"
        style={{
          borderBottom: '1px solid var(--border-subtle)',
          paddingBottom: '0.5rem',
          overflowX: 'auto',
          whiteSpace: 'nowrap',
        }}
      >
        {[
          { id: 'all', label: 'All Overview', icon: Layers },
          { id: 'projects', label: `Projects (${visibleProjects.length})`, icon: FolderPlus },
          {
            id: 'tasks',
            label: ui.selectedProjectId
              ? `Tasks (${visibleTasks.length} of ${roleTasks.length})`
              : `Tasks (${roleTasks.length})`,
            icon: ListTodo,
          },
        ].map((tab) => {
          const IconComp = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              style={{
                padding: '0.4rem 0.85rem',
                borderRadius: 'var(--radius-md)',
                fontSize: 'var(--text-xs)',
                fontWeight: 600,
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                background: isActive ? 'var(--surface-2)' : 'transparent',
                color: isActive ? 'var(--text-primary)' : 'var(--text-secondary)',
                border: isActive ? '1px solid var(--border-medium)' : '1px solid transparent',
                cursor: 'pointer',
                transition: 'all var(--transition-fast)',
                flexShrink: 0,
              }}
            >
              <IconComp size={15} color={isActive ? roleColor : 'var(--text-muted)'} />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Main Content Layout based on activeTab */}
      {activeTab === 'all' && (
        <div className="flex flex-col gap-6">
          {/* Projects Section */}
          <section className="flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <h3 style={{ fontSize: 'var(--text-sm)', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                <FolderPlus size={16} color={roleColor} />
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
          <section className="flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <h3 style={{ fontSize: 'var(--text-sm)', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                <ListTodo size={16} color={roleColor} />
                Tasks & Deliverables ({visibleTasks.length}{ui.selectedProjectId ? ` of ${roleTasks.length}` : ''})
              </h3>
            </div>
            <TaskList
              tasks={visibleTasks}
              onNewTask={onOpenNewTask}
              onEditTask={onEditTask}
              onSelectTask={onSelectTask}
              emptyTitle={
                selectedProject
                  ? `No tasks in "${selectedProject.name}"`
                  : 'No tasks found'
              }
              emptyDescription={
                selectedProject
                  ? `You have ${roleTasks.length} task${roleTasks.length === 1 ? '' : 's'} outside this project. Click below to view all tasks, or create a task directly in this project.`
                  : 'Create one using the Quick Add above or the Add Task button.'
              }
              emptyActionLabel={
                selectedProject
                  ? `Show All ${roleTasks.length} Tasks`
                  : 'Create Task'
              }
              emptyActionIcon={selectedProject ? Layers : Plus}
              onEmptyAction={
                selectedProject
                  ? () => selectProject(null)
                  : onOpenNewTask
              }
              secondaryActionLabel={
                selectedProject
                  ? `Add Task to ${selectedProject.name}`
                  : null
              }
              secondaryActionIcon={Plus}
              onSecondaryAction={
                selectedProject
                  ? onOpenNewTask
                  : null
              }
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
          emptyTitle={
            selectedProject
              ? `No tasks in "${selectedProject.name}"`
              : 'No tasks found'
          }
          emptyDescription={
            selectedProject
              ? `You have ${roleTasks.length} task${roleTasks.length === 1 ? '' : 's'} outside this project. Click below to view all tasks, or create a task directly in this project.`
              : 'Create one using the Quick Add above or the Add Task button.'
          }
          emptyActionLabel={
            selectedProject
              ? `Show All ${roleTasks.length} Tasks`
              : 'Create Task'
          }
          emptyActionIcon={selectedProject ? Layers : Plus}
          onEmptyAction={
            selectedProject
              ? () => selectProject(null)
              : onOpenNewTask
          }
          secondaryActionLabel={
            selectedProject
              ? `Add Task to ${selectedProject.name}`
              : null
          }
          secondaryActionIcon={Plus}
          onSecondaryAction={
            selectedProject
              ? onOpenNewTask
              : null
          }
        />
      )}
    </div>
  );
}
