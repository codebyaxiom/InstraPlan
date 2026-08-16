import React from 'react';
import { useUpNext } from '../../hooks/useUpNext.js';
import { Clock, MapPin, Sparkles } from 'lucide-react';

export default function UpNextChip({ className = '', style = {} }) {
  const upNext = useUpNext();

  if (!upNext) {
    return (
      <div
        className={`badge flex items-center gap-2 ${className}`}
        style={{
          background: 'var(--surface-1)',
          color: 'var(--text-muted)',
          border: '1px solid var(--border-subtle)',
          padding: '0.4rem 0.8rem',
          fontSize: 'var(--text-xs)',
          ...style,
        }}
      >
        <Clock size={13} />
        <span>No classes today</span>
      </div>
    );
  }

  const isOngoing = upNext.status === 'ongoing';
  const roleColor = upNext.role?.color || 'var(--role-instructor)';

  return (
    <div
      className={`glass-panel flex items-center gap-3 animate-fade-in ${className}`}
      style={{
        padding: '0.65rem 1rem',
        background: isOngoing ? 'rgba(239, 68, 68, 0.08)' : 'rgba(99, 102, 241, 0.08)',
        border: `1px solid ${isOngoing ? 'rgba(239, 68, 68, 0.35)' : 'rgba(99, 102, 241, 0.35)'}`,
        borderRadius: 'var(--radius-md)',
        ...style,
      }}
    >
      <div
        style={{
          width: '10px',
          height: '10px',
          borderRadius: 'var(--radius-full)',
          background: isOngoing ? 'var(--priority-p1)' : roleColor,
          boxShadow: `0 0 10px ${isOngoing ? 'var(--priority-p1)' : roleColor}`,
        }}
        className={isOngoing ? 'animate-pulse-glow' : ''}
      />

      <div className="flex flex-col">
        <div className="flex items-center gap-2">
          <span
            style={{
              fontSize: 'var(--text-2xs)',
              fontWeight: 700,
              textTransform: 'uppercase',
              color: isOngoing ? 'var(--priority-p1)' : roleColor,
              letterSpacing: '0.04em',
            }}
          >
            {upNext.label}
          </span>
          <span style={{ fontSize: 'var(--text-xs)', fontWeight: 700 }}>
            {upNext.session.title}
          </span>
        </div>

        <div className="flex items-center gap-3" style={{ fontSize: 'var(--text-2xs)', color: 'var(--text-muted)' }}>
          <span>{upNext.timeDisplay}</span>
          {upNext.location && (
            <span style={{ display: 'flex', alignItems: 'center', gap: '2px' }}>
              <MapPin size={10} /> {upNext.location}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
