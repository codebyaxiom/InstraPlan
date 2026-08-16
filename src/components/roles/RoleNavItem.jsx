import React from 'react';
import { GraduationCap, BookOpen, Home, Layers } from 'lucide-react';

export default function RoleNavItem({
  role,
  isActive = false,
  onClick,
  taskCount = 0,
  percentComplete = 0,
}) {
  const getRoleIcon = (iconName) => {
    switch (iconName) {
      case 'GraduationCap':
        return <GraduationCap size={18} />;
      case 'BookOpen':
        return <BookOpen size={18} />;
      case 'Home':
        return <Home size={18} />;
      default:
        return <Layers size={18} />;
    }
  };

  const isAllRoles = !role;
  const roleName = isAllRoles ? 'All Workspaces' : role.name;
  const roleColor = isAllRoles ? 'var(--text-primary)' : role.color;

  return (
    <button
      onClick={onClick}
      className="flex items-center justify-between w-full"
      style={{
        padding: '0.65rem 0.85rem',
        borderRadius: 'var(--radius-md)',
        background: isActive
          ? isAllRoles
            ? 'var(--surface-2)'
            : `${role.color}15`
          : 'transparent',
        border: isActive
          ? isAllRoles
            ? '1px solid var(--border-medium)'
            : `1px solid ${role.color}40`
          : '1px solid transparent',
        color: isActive ? 'var(--text-primary)' : 'var(--text-secondary)',
        cursor: 'pointer',
        transition: 'all var(--transition-fast)',
        textAlign: 'left',
        boxShadow: isActive && !isAllRoles ? `0 0 12px ${role.color}20` : 'none',
      }}
      onMouseEnter={(e) => {
        if (!isActive) {
          e.currentTarget.style.background = 'var(--surface-1)';
          e.currentTarget.style.color = 'var(--text-primary)';
        }
      }}
      onMouseLeave={(e) => {
        if (!isActive) {
          e.currentTarget.style.background = 'transparent';
          e.currentTarget.style.color = 'var(--text-secondary)';
        }
      }}
    >
      <div className="flex items-center gap-2.5">
        <div
          style={{
            width: '28px',
            height: '28px',
            borderRadius: 'var(--radius-sm)',
            background: isAllRoles ? 'var(--surface-2)' : `${role.color}22`,
            color: roleColor,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          {isAllRoles ? <Layers size={16} /> : getRoleIcon(role.icon)}
        </div>
        <span style={{ fontSize: 'var(--text-sm)', fontWeight: isActive ? 600 : 500 }}>
          {roleName}
        </span>
      </div>

      {/* Task Count Badge */}
      {taskCount > 0 && (
        <span
          style={{
            fontSize: 'var(--text-2xs)',
            fontWeight: 700,
            padding: '0.15rem 0.45rem',
            borderRadius: 'var(--radius-full)',
            background: isActive ? (isAllRoles ? 'var(--surface-3)' : `${role.color}30`) : 'var(--surface-2)',
            color: isActive ? (isAllRoles ? 'var(--text-primary)' : role.color) : 'var(--text-muted)',
          }}
        >
          {taskCount}
        </span>
      )}
    </button>
  );
}
