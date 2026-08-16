import React from 'react';

export default function ProgressBar({
  value = 0, // 0 - 100
  color = 'var(--role-instructor)',
  height = 6,
  showLabel = false,
  label = '',
  className = '',
  style = {},
}) {
  const clampedValue = Math.min(100, Math.max(0, value));

  return (
    <div className={`flex flex-col gap-1 w-full ${className}`} style={style}>
      {showLabel && (
        <div className="flex items-center justify-between text-xs" style={{ fontSize: 'var(--text-2xs)', color: 'var(--text-muted)' }}>
          <span>{label}</span>
          <span style={{ fontWeight: 700, color }}>{clampedValue}%</span>
        </div>
      )}
      <div
        style={{
          width: '100%',
          height: `${height}px`,
          background: 'var(--surface-3)',
          borderRadius: 'var(--radius-full)',
          overflow: 'hidden',
          position: 'relative',
        }}
      >
        <div
          style={{
            height: '100%',
            width: `${clampedValue}%`,
            background: color,
            borderRadius: 'var(--radius-full)',
            transition: 'width var(--transition-normal)',
            boxShadow: `0 0 8px ${color}50`,
          }}
        />
      </div>
    </div>
  );
}
