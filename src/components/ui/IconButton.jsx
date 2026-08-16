import React from 'react';

export default function IconButton({
  icon: Icon,
  onClick,
  title,
  variant = 'ghost', // 'ghost' | 'secondary' | 'primary'
  active = false,
  badgeCount = 0,
  size = 18,
  className = '',
  style = {},
  ...props
}) {
  const getVariantStyles = () => {
    if (active) {
      return {
        background: 'var(--surface-3)',
        color: 'var(--text-primary)',
        borderColor: 'var(--border-strong)',
      };
    }
    switch (variant) {
      case 'primary':
        return {
          background: 'var(--role-instructor)',
          color: '#FFFFFF',
          boxShadow: '0 2px 10px rgba(99, 102, 241, 0.3)',
        };
      case 'secondary':
        return {
          background: 'var(--surface-2)',
          color: 'var(--text-primary)',
          border: '1px solid var(--border-medium)',
        };
      case 'ghost':
      default:
        return {
          background: 'transparent',
          color: 'var(--text-secondary)',
        };
    }
  };

  return (
    <button
      onClick={onClick}
      title={title}
      aria-label={title}
      className={`btn-icon flex items-center justify-center relative ${className}`}
      style={{
        width: '36px',
        height: '36px',
        borderRadius: 'var(--radius-md)',
        transition: 'all var(--transition-fast)',
        ...getVariantStyles(),
        ...style,
      }}
      {...props}
    >
      {Icon && <Icon size={size} />}
      {badgeCount > 0 && (
        <span
          style={{
            position: 'absolute',
            top: '-2px',
            right: '-2px',
            background: 'var(--priority-p1)',
            color: '#FFFFFF',
            fontSize: '10px',
            fontWeight: 700,
            borderRadius: 'var(--radius-full)',
            padding: '1px 5px',
            lineHeight: 1,
            boxShadow: '0 0 4px rgba(239, 68, 68, 0.6)',
          }}
        >
          {badgeCount}
        </span>
      )}
    </button>
  );
}
