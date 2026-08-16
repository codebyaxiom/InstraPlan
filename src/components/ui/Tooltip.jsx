import React, { useState } from 'react';

export default function Tooltip({
  text,
  children,
  position = 'top', // 'top' | 'bottom' | 'left' | 'right'
  className = '',
}) {
  const [isVisible, setIsVisible] = useState(false);

  if (!text) return children;

  const getPositionStyles = () => {
    switch (position) {
      case 'bottom':
        return {
          top: 'calc(100% + 6px)',
          left: '50%',
          transform: 'translateX(-50%)',
        };
      case 'left':
        return {
          right: 'calc(100% + 6px)',
          top: '50%',
          transform: 'translateY(-50%)',
        };
      case 'right':
        return {
          left: 'calc(100% + 6px)',
          top: '50%',
          transform: 'translateY(-50%)',
        };
      case 'top':
      default:
        return {
          bottom: 'calc(100% + 6px)',
          left: '50%',
          transform: 'translateX(-50%)',
        };
    }
  };

  return (
    <div
      className={`relative inline-flex ${className}`}
      onMouseEnter={() => setIsVisible(true)}
      onMouseLeave={() => setIsVisible(false)}
      style={{ position: 'relative', display: 'inline-flex' }}
    >
      {children}
      {isVisible && (
        <div
          className="animate-fade-in"
          style={{
            position: 'absolute',
            zIndex: 100,
            whiteSpace: 'nowrap',
            padding: '0.35rem 0.65rem',
            background: 'var(--surface-3)',
            color: 'var(--text-primary)',
            fontSize: 'var(--text-2xs)',
            fontWeight: 600,
            borderRadius: 'var(--radius-sm)',
            border: '1px solid var(--border-medium)',
            boxShadow: 'var(--shadow-md)',
            pointerEvents: 'none',
            ...getPositionStyles(),
          }}
        >
          {text}
        </div>
      )}
    </div>
  );
}
