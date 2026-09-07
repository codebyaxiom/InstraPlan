import React from 'react';
import Button from './Button.jsx';
import { Layers } from 'lucide-react';

export default function EmptyState({
  icon: Icon = Layers,
  title = 'No items found',
  description = 'Get started by creating your first item.',
  actionLabel,
  onAction,
  actionIcon,
  secondaryActionLabel,
  onSecondaryAction,
  secondaryActionIcon,
  children,
  className = '',
  style = {},
}) {
  return (
    <div
      className={`surface-card flex flex-col items-center justify-center text-center animate-fade-in ${className}`}
      style={{
        padding: '3rem 1.5rem',
        background: 'var(--surface-0)',
        border: '1px dashed var(--border-medium)',
        borderRadius: 'var(--radius-lg)',
        ...style,
      }}
    >
      <div
        style={{
          width: '56px',
          height: '56px',
          borderRadius: 'var(--radius-xl)',
          background: 'var(--surface-2)',
          color: 'var(--text-muted)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          marginBottom: '1rem',
        }}
      >
        <Icon size={28} />
      </div>

      <h4 style={{ fontSize: 'var(--text-base)', fontWeight: 700, marginBottom: '0.35rem' }}>
        {title}
      </h4>
      <p
        style={{
          fontSize: 'var(--text-xs)',
          color: 'var(--text-muted)',
          maxWidth: '360px',
          lineHeight: 1.5,
          marginBottom: (actionLabel || secondaryActionLabel || children) ? '1.25rem' : '0',
        }}
      >
        {description}
      </p>

      {(actionLabel || secondaryActionLabel || children) && (
        <div className="flex items-center justify-center gap-2 flex-wrap">
          {actionLabel && (
            <Button onClick={onAction} icon={actionIcon} size="sm">
              {actionLabel}
            </Button>
          )}
          {secondaryActionLabel && (
            <Button
              onClick={onSecondaryAction}
              icon={secondaryActionIcon}
              variant="secondary"
              size="sm"
            >
              {secondaryActionLabel}
            </Button>
          )}
          {children}
        </div>
      )}
    </div>
  );
}
