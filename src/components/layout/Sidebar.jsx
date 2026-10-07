import React from 'react';
import { useAppContext } from '../../hooks/useAppContext.js';
import RoleNavItem from '../roles/RoleNavItem.jsx';
import {
  Calendar,
  Plus,
  Settings,
  Layers,
  Sparkles,
  ChevronLeft,
  ChevronRight,
  FolderPlus,
  FileText,
} from 'lucide-react';

export default function Sidebar({
  isCollapsed = false,
  onToggleCollapse,
  onOpenNewProject,
  onOpenNewTask,
  onOpenRoleManager,
  onOpenAccomplishmentReport,
}) {
  const { roles, tasks, projects, ui, selectRole, setView } = useAppContext();

  // Total active tasks
  const totalTasksCount = tasks.filter((t) => t.status !== 'completed').length;

  return (
    <aside
      className="flex flex-col justify-between"
      style={{
        position: 'relative',
        width: isCollapsed ? '72px' : '260px',
        minWidth: isCollapsed ? '72px' : '260px',
        height: '100%',
        padding: isCollapsed ? '1.5rem 0.5rem' : '1.5rem 1.25rem',
        background: 'var(--surface-0)',
        borderRight: '1px solid var(--border-medium)',
        flexShrink: 0,
        transition: 'width 0.25s cubic-bezier(0.4, 0, 0.2, 1), min-width 0.25s cubic-bezier(0.4, 0, 0.2, 1), padding 0.25s ease',
        overflow: 'visible', // Allows edge toggle button to sit neatly on the border
        zIndex: 30,
      }}
    >
      {/* Modern Floating Edge Toggle Button (< / >) */}
      <button
        type="button"
        onClick={onToggleCollapse}
        title={isCollapsed ? 'Expand Sidebar' : 'Collapse Sidebar'}
        style={{
          position: 'absolute',
          top: '20px',
          right: '-11px',
          width: '22px',
          height: '22px',
          borderRadius: 'var(--radius-full)',
          background: 'var(--surface-2)',
          border: '1px solid var(--border-medium)',
          color: 'var(--text-secondary)',
          boxShadow: '0 2px 8px rgba(0, 0, 0, 0.45)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          cursor: 'pointer',
          zIndex: 50,
          transition: 'all var(--transition-fast)',
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.background = 'var(--role-instructor)';
          e.currentTarget.style.color = '#FFF';
          e.currentTarget.style.borderColor = 'var(--role-instructor)';
          e.currentTarget.style.transform = 'scale(1.12)';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.background = 'var(--surface-2)';
          e.currentTarget.style.color = 'var(--text-secondary)';
          e.currentTarget.style.borderColor = 'var(--border-medium)';
          e.currentTarget.style.transform = 'scale(1)';
        }}
      >
        {isCollapsed ? <ChevronRight size={12} strokeWidth={2.5} /> : <ChevronLeft size={12} strokeWidth={2.5} />}
      </button>

      {/* Top Section: Navigation Links */}
      <div className="flex flex-col gap-5" style={{ overflowY: 'auto', flex: 1, overflowX: 'hidden' }}>
        {/* Roles Section Header */}
        <div>
          <div
            className="flex items-center justify-between"
            style={{
              padding: isCollapsed ? '0' : '0 0.5rem',
              marginBottom: '0.6rem',
              justifyContent: isCollapsed ? 'center' : 'space-between',
            }}
          >
            {!isCollapsed && (
              <span
                style={{
                  fontSize: 'var(--text-2xs)',
                  fontWeight: 700,
                  color: 'var(--text-muted)',
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase',
                }}
              >
                Workspaces
              </span>
            )}
            <button
              onClick={onOpenRoleManager}
              title="Manage Workspace Roles"
              style={{
                color: 'var(--text-muted)',
                fontSize: 'var(--text-2xs)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                background: 'transparent',
                border: 'none',
                padding: '4px',
                borderRadius: 'var(--radius-sm)',
              }}
            >
              <Settings size={14} />
            </button>
          </div>

          <div className="flex flex-col gap-1">
            {/* All Roles */}
            {isCollapsed ? (
              <button
                onClick={() => {
                  selectRole(null);
                  setView('list');
                }}
                title={`All Workspaces (${totalTasksCount} tasks)`}
                style={{
                  width: '44px',
                  height: '44px',
                  margin: '0 auto',
                  borderRadius: 'var(--radius-md)',
                  background: ui.selectedRoleId === null && ui.view === 'list' ? 'rgba(99, 102, 241, 0.2)' : 'transparent',
                  border: ui.selectedRoleId === null && ui.view === 'list' ? '1px solid rgba(99, 102, 241, 0.5)' : '1px solid transparent',
                  color: ui.selectedRoleId === null && ui.view === 'list' ? 'var(--role-instructor)' : 'var(--text-muted)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                  position: 'relative',
                }}
              >
                <Layers size={18} />
                {totalTasksCount > 0 && (
                  <span
                    style={{
                      position: 'absolute',
                      top: '4px',
                      right: '4px',
                      width: '6px',
                      height: '6px',
                      borderRadius: 'var(--radius-full)',
                      background: 'var(--role-instructor)',
                    }}
                  />
                )}
              </button>
            ) : (
              <RoleNavItem
                role={null}
                isActive={ui.selectedRoleId === null && ui.view === 'list'}
                onClick={() => {
                  selectRole(null);
                  setView('list');
                }}
                taskCount={totalTasksCount}
              />
            )}

            {/* Individual Role Items */}
            {roles.map((role) => {
              const roleActiveTasks = tasks.filter(
                (t) => t.role_id === role.id && t.status !== 'completed'
              ).length;

              if (isCollapsed) {
                const isActive = ui.selectedRoleId === role.id && ui.view === 'list';
                const roleColor = role.color || 'var(--role-instructor)';

                return (
                  <button
                    key={role.id}
                    onClick={() => {
                      selectRole(role.id);
                      setView('list');
                    }}
                    title={`${role.name} (${roleActiveTasks} tasks)`}
                    style={{
                      width: '44px',
                      height: '44px',
                      margin: '0 auto',
                      borderRadius: 'var(--radius-md)',
                      background: isActive ? `${roleColor}25` : 'transparent',
                      border: isActive ? `1px solid ${roleColor}80` : '1px solid transparent',
                      color: isActive ? roleColor : 'var(--text-secondary)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      cursor: 'pointer',
                      position: 'relative',
                    }}
                  >
                    <div
                      style={{
                        width: '10px',
                        height: '10px',
                        borderRadius: 'var(--radius-full)',
                        background: roleColor,
                        boxShadow: `0 0 6px ${roleColor}`,
                      }}
                    />
                    {roleActiveTasks > 0 && (
                      <span
                        style={{
                          position: 'absolute',
                          top: '4px',
                          right: '4px',
                          fontSize: '9px',
                          fontWeight: 700,
                          color: roleColor,
                        }}
                      >
                        {roleActiveTasks}
                      </span>
                    )}
                  </button>
                );
              }

              return (
                <RoleNavItem
                  key={role.id}
                  role={role}
                  isActive={ui.selectedRoleId === role.id && ui.view === 'list'}
                  onClick={() => {
                    selectRole(role.id);
                    setView('list');
                  }}
                  taskCount={roleActiveTasks}
                />
              );
            })}
          </div>
        </div>

        {/* Separator */}
        <div style={{ height: '1px', background: 'var(--border-subtle)', margin: isCollapsed ? '0 auto' : '0 0.5rem', width: isCollapsed ? '40px' : 'auto' }} />

        {/* Schedule & Views Section */}
        <div>
          {!isCollapsed && (
            <div style={{ padding: '0 0.5rem', marginBottom: '0.6rem' }}>
              <span
                style={{
                  fontSize: 'var(--text-2xs)',
                  fontWeight: 700,
                  color: 'var(--text-muted)',
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase',
                }}
              >
                Planning & Timeline
              </span>
            </div>
          )}

          <div className="flex flex-col gap-1">
            {/* Monthly Calendar View */}
            {isCollapsed ? (
              <button
                onClick={() => setView('calendar')}
                title="Monthly Calendar"
                style={{
                  width: '44px',
                  height: '44px',
                  margin: '0 auto',
                  borderRadius: 'var(--radius-md)',
                  background: ui.view === 'calendar' ? 'rgba(99, 102, 241, 0.2)' : 'transparent',
                  border: ui.view === 'calendar' ? '1px solid rgba(99, 102, 241, 0.5)' : '1px solid transparent',
                  color: ui.view === 'calendar' ? 'var(--role-instructor)' : 'var(--text-secondary)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                }}
              >
                <Calendar size={18} />
              </button>
            ) : (
              <button
                onClick={() => setView('calendar')}
                className="flex items-center justify-between w-full"
                style={{
                  padding: '0.65rem 0.85rem',
                  borderRadius: 'var(--radius-md)',
                  background: ui.view === 'calendar' ? 'rgba(99, 102, 241, 0.15)' : 'transparent',
                  border: ui.view === 'calendar' ? '1px solid rgba(99, 102, 241, 0.4)' : '1px solid transparent',
                  color: ui.view === 'calendar' ? 'var(--text-primary)' : 'var(--text-secondary)',
                  cursor: 'pointer',
                  transition: 'all var(--transition-fast)',
                }}
              >
                <div className="flex items-center gap-2.5">
                  <div
                    style={{
                      width: '28px',
                      height: '28px',
                      borderRadius: 'var(--radius-sm)',
                      background: 'rgba(6, 182, 212, 0.2)',
                      color: 'var(--role-researcher)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <Calendar size={16} />
                  </div>
                  <span style={{ fontSize: 'var(--text-sm)', fontWeight: ui.view === 'calendar' ? 600 : 500 }}>
                    Monthly Calendar
                  </span>
                </div>
              </button>
            )}

            {/* Weekly Class Timetable View */}
            {isCollapsed ? (
              <button
                onClick={() => setView('schedule')}
                title="Class Timetable"
                style={{
                  width: '44px',
                  height: '44px',
                  margin: '0 auto',
                  borderRadius: 'var(--radius-md)',
                  background: ui.view === 'schedule' ? 'rgba(99, 102, 241, 0.2)' : 'transparent',
                  border: ui.view === 'schedule' ? '1px solid rgba(99, 102, 241, 0.5)' : '1px solid transparent',
                  color: ui.view === 'schedule' ? 'var(--role-instructor)' : 'var(--text-secondary)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                }}
              >
                <Sparkles size={18} />
              </button>
            ) : (
              <button
                onClick={() => setView('schedule')}
                className="flex items-center justify-between w-full"
                style={{
                  padding: '0.65rem 0.85rem',
                  borderRadius: 'var(--radius-md)',
                  background: ui.view === 'schedule' ? 'rgba(99, 102, 241, 0.15)' : 'transparent',
                  border: ui.view === 'schedule' ? '1px solid rgba(99, 102, 241, 0.4)' : '1px solid transparent',
                  color: ui.view === 'schedule' ? 'var(--text-primary)' : 'var(--text-secondary)',
                  cursor: 'pointer',
                  transition: 'all var(--transition-fast)',
                }}
              >
                <div className="flex items-center gap-2.5">
                  <div
                    style={{
                      width: '28px',
                      height: '28px',
                      borderRadius: 'var(--radius-sm)',
                      background: 'rgba(99, 102, 241, 0.2)',
                      color: 'var(--role-instructor)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <Sparkles size={16} />
                  </div>
                  <span style={{ fontSize: 'var(--text-sm)', fontWeight: ui.view === 'schedule' ? 600 : 500 }}>
                    Class Timetable
                  </span>
                </div>
              </button>
            )}

            {/* Instructor Accomplishment Report CTA (Visible on Instructor role) */}
            {onOpenAccomplishmentReport && (
              isCollapsed ? (
                <button
                  onClick={onOpenAccomplishmentReport}
                  title="Accomplishment Report"
                  style={{
                    width: '44px',
                    height: '44px',
                    margin: '0 auto',
                    borderRadius: 'var(--radius-md)',
                    background: 'rgba(99, 102, 241, 0.15)',
                    border: '1px solid rgba(99, 102, 241, 0.4)',
                    color: 'var(--role-instructor)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: 'pointer',
                  }}
                >
                  <FileText size={18} />
                </button>
              ) : (
                <button
                  onClick={onOpenAccomplishmentReport}
                  className="flex items-center justify-between w-full"
                  style={{
                    padding: '0.65rem 0.85rem',
                    borderRadius: 'var(--radius-md)',
                    background: 'rgba(99, 102, 241, 0.12)',
                    border: '1px solid rgba(99, 102, 241, 0.3)',
                    color: 'var(--role-instructor)',
                    cursor: 'pointer',
                    transition: 'all var(--transition-fast)',
                  }}
                >
                  <div className="flex items-center gap-2.5">
                    <div
                      style={{
                        width: '28px',
                        height: '28px',
                        borderRadius: 'var(--radius-sm)',
                        background: 'rgba(99, 102, 241, 0.25)',
                        color: 'var(--role-instructor)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      <FileText size={16} />
                    </div>
                    <span style={{ fontSize: 'var(--text-sm)', fontWeight: 600 }}>
                      Accomplishment Report
                    </span>
                  </div>
                </button>
              )
            )}
          </div>
        </div>
      </div>

      {/* Bottom Section: Quick Add CTA Buttons (Clean without extra text row) */}
      <div
        className="flex flex-col gap-2"
        style={{
          paddingTop: '1rem',
          borderTop: '1px solid var(--border-subtle)',
          marginTop: '0.5rem',
          alignItems: isCollapsed ? 'center' : 'stretch',
        }}
      >
        {isCollapsed ? (
          <>
            <button
              onClick={onOpenNewTask}
              title="Create New Task"
              style={{
                width: '44px',
                height: '44px',
                borderRadius: 'var(--radius-md)',
                background: 'linear-gradient(135deg, var(--role-instructor), #4f46e5)',
                color: '#FFF',
                border: 'none',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                boxShadow: '0 2px 10px rgba(99, 102, 241, 0.4)',
              }}
            >
              <Plus size={18} />
            </button>
            <button
              onClick={onOpenNewProject}
              title="Create New Project"
              style={{
                width: '44px',
                height: '44px',
                borderRadius: 'var(--radius-md)',
                background: 'var(--surface-2)',
                color: 'var(--text-primary)',
                border: '1px solid var(--border-subtle)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
              }}
            >
              <FolderPlus size={16} />
            </button>
          </>
        ) : (
          <>
            <button
              onClick={onOpenNewTask}
              className="btn btn-primary w-full flex items-center justify-center gap-2"
              style={{ width: '100%', padding: '0.6rem' }}
            >
              <Plus size={15} />
              <span>New Task</span>
            </button>

            <button
              onClick={onOpenNewProject}
              className="btn btn-secondary w-full flex items-center justify-center gap-2"
              style={{ width: '100%', padding: '0.55rem', fontSize: 'var(--text-xs)' }}
            >
              <Plus size={13} />
              <span>New Project</span>
            </button>
          </>
        )}
      </div>
    </aside>
  );
}
