import React from 'react';
import { Loader2 } from 'lucide-react';

export default function Button({
  children,
  onClick,
  type = 'button',
  variant = 'primary', // 'primary' | 'secondary' | 'danger' | 'ghost'
  size = 'md', // 'sm' | 'md' | 'lg'
  icon: Icon,
  iconRight: IconRight,
  isLoading = false,
  disabled = false,
  className = '',
  style = {},
  ...props
}) {
  const getSizeStyles = () => {
    switch (size) {
      case 'sm':
        return { padding: '0.4rem 0.75rem', fontSize: 'var(--text-xs)' };
      case 'lg':
        return { padding: '0.75rem 1.35rem', fontSize: 'var(--text-base)' };
      case 'md':
      default:
        return { padding: '0.55rem 1rem', fontSize: 'var(--text-sm)' };
    }
  };

  const getVariantStyles = () => {
    switch (variant) {
      case 'danger':
        return {
          background: 'var(--priority-p1)',
          color: '#FFFFFF',
          boxShadow: '0 2px 10px rgba(239, 68, 68, 0.3)',
        };
      case 'secondary':
        return {
          background: 'var(--surface-2)',
          color: 'var(--text-primary)',
          border: '1px solid var(--border-medium)',
        };
      case 'ghost':
        return {
          background: 'transparent',
          color: 'var(--text-secondary)',
        };
      case 'primary':
      default:
        return {
          background: 'var(--role-instructor)',
          color: '#FFFFFF',
          boxShadow: '0 3px 12px rgba(99, 102, 241, 0.35)',
        };
    }
  };

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled || isLoading}
      className={`btn ${className}`}
      style={{
        ...getSizeStyles(),
        ...getVariantStyles(),
        opacity: disabled ? 0.6 : 1,
        cursor: disabled || isLoading ? 'not-allowed' : 'pointer',
        ...style,
      }}
      {...props}
    >
      {isLoading ? (
        <Loader2 size={16} className="animate-spin" />
      ) : (
        Icon && <Icon size={size === 'sm' ? 14 : 16} />
      )}
      <span>{children}</span>
      {!isLoading && IconRight && <IconRight size={size === 'sm' ? 14 : 16} />}
    </button>
  );
}
