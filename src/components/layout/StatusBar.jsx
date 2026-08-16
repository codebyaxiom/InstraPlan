import React from 'react';
import { useAppContext } from '../../hooks/useAppContext.js';
import { Database, CheckCircle2 } from 'lucide-react';
import { getDatabaseStatus } from '../../lib/api.js';

export default function StatusBar() {
  const { roles, tasks, roleStats } = useAppContext();

  const totalTasks = tasks.length;
  const completedTasks = tasks.filter((t) => t.status === 'completed').length;
  const overallPercent = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;
  const dbStatus = getDatabaseStatus();

  return (
    <footer
      className="glass-panel flex items-center justify-between flex-wrap gap-4"
      style={{
        padding: '0.75rem 1.5rem',
        marginTop: '2rem',
        borderRadius: 'var(--radius-md)',
        fontSize: 'var(--text-xs)',
        background: 'var(--surface-0)',
        border: '1px solid var(--border-subtle)',
      }}
    >
      {/* Left: Role Progress Bars */}
      <div className="flex items-center gap-5 flex-wrap">
        <span style={{ fontWeight: 700, color: 'var(--text-secondary)', textTransform: 'uppercase', fontSize: 'var(--text-2xs)', letterSpacing: '0.05em' }}>
          Role Progress:
        </span>

        {roles.map((role) => {
          const stats = roleStats[role.id] || { percent: 0, completed: 0, total: 0 };
          return (
            <div key={role.id} className="flex items-center gap-2" title={`${stats.completed}/${stats.total} tasks completed`}>
              <div
                style={{
                  width: '8px',
                  height: '8px',
                  borderRadius: 'var(--radius-full)',
                  background: role.color,
                }}
              />
              <span style={{ color: 'var(--text-secondary)' }}>{role.name}:</span>
              <span style={{ fontWeight: 700, color: role.color }}>{stats.percent}%</span>
              <div
                style={{
                  width: '45px',
                  height: '4px',
                  background: 'var(--surface-3)',
                  borderRadius: 'var(--radius-full)',
                  overflow: 'hidden',
                }}
              >
                <div
                  style={{
                    height: '100%',
                    width: `${stats.percent}%`,
                    background: role.color,
                    borderRadius: 'var(--radius-full)',
                  }}
                />
              </div>
            </div>
          );
        })}
      </div>

      {/* Right: Overall Stats & Database Sync */}
      <div className="flex items-center gap-4">
        {/* Total Tasks Done */}
        <div className="flex items-center gap-1.5" style={{ color: 'var(--role-student)' }}>
          <CheckCircle2 size={14} />
          <span>
            <b>{completedTasks}</b> / {totalTasks} Done ({overallPercent}%)
          </span>
        </div>

        {/* Database Status */}
        <div className="flex items-center gap-1.5" style={{ color: 'var(--text-muted)' }}>
          <Database size={13} color={dbStatus.color} />
          <span style={{ color: dbStatus.color, fontWeight: 600 }}>{dbStatus.label}</span>
        </div>
      </div>
    </footer>
  );
}
