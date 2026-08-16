import React from 'react';
import { PRIORITY_CONFIG } from '../../lib/priorityUtils.js';

export default function Badge({
  type = 'default', // 'priority' | 'role' | 'status' | 'default'
  value,
  label,
  color,
  size = 'md', // 'sm' | 'md'
  className = '',
  style = {},
  icon: Icon,
}) {
  const isSmall = size === 'sm';

  const getBadgeStyle = () => {
    if (type === 'priority') {
      const config = PRIORITY_CONFIG[value] || PRIORITY_CONFIG.P3;
      return {
        background: `var(--priority-${value.toLowerCase()}-bg)`,
        color: `var(--priority-${value.toLowerCase()})`,
        borderColor: `var(--priority-${value.toLowerCase()}-border)`,
        text: label || `${value} · ${config.label}`,
      };
    }

    if (type === 'role' && color) {
      return {
        background: `${color}18`,
        color: color,
        borderColor: `${color}40`,
        text: label || value,
      };
    }

    if (type === 'status') {
      const statusMap = {
        todo: { bg: 'rgba(148, 163, 184, 0.15)', color: 'var(--status-todo)', label: 'To Do' },
        in_progress: { bg: 'rgba(56, 189, 248, 0.15)', color: 'var(--status-inprogress)', label: 'In Progress' },
        blocked: { bg: 'rgba(244, 63, 94, 0.15)', color: 'var(--status-blocked)', label: 'Blocked' },
        completed: { bg: 'rgba(16, 185, 129, 0.15)', color: 'var(--status-completed)', label: 'Completed' },
      };
      const s = statusMap[value] || statusMap.todo;
      return {
        background: s.bg,
        color: s.color,
        borderColor: `${s.color}35`,
        text: label || s.label,
      };
    }

    return {
      background: 'var(--surface-2)',
      color: 'var(--text-secondary)',
      borderColor: 'var(--border-subtle)',
      text: label || value,
    };
  };

  const badge = getBadgeStyle();

  return (
    <span
      className={`badge ${className}`}
      style={{
        background: badge.background,
        color: badge.color,
        border: `1px solid ${badge.borderColor}`,
        fontSize: isSmall ? 'var(--text-2xs)' : 'var(--text-xs)',
        padding: isSmall ? '0.15rem 0.45rem' : '0.25rem 0.65rem',
        ...style,
      }}
    >
      {Icon && <Icon size={isSmall ? 11 : 13} />}
      <span>{badge.text}</span>
    </span>
  );
}
