import React from 'react';
import { useAppContext } from '../../hooks/useAppContext.js';
import { CheckCircle2, AlertTriangle, Info, X, Sparkles } from 'lucide-react';

export default function ToastContainer() {
  const { toasts = [], removeToast } = useAppContext();

  if (!toasts || toasts.length === 0) return null;

  return (
    <div
      style={{
        position: 'fixed',
        bottom: '24px',
        right: '24px',
        zIndex: 9999,
        display: 'flex',
        flexDirection: 'column',
        gap: '8px',
        maxWidth: '380px',
        width: 'calc(100vw - 48px)',
        pointerEvents: 'none',
      }}
    >
      {toasts.map((toast) => {
        const isSuccess = toast.type === 'success';
        const isError = toast.type === 'error';
        const isInfo = toast.type === 'info';

        const borderColor = isSuccess
          ? 'rgba(16, 185, 129, 0.5)'
          : isError
          ? 'rgba(239, 68, 68, 0.5)'
          : 'rgba(99, 102, 241, 0.5)';

        const bgColor = isSuccess
          ? 'linear-gradient(135deg, rgba(16, 185, 129, 0.18) 0%, rgba(6, 78, 59, 0.45) 100%)'
          : isError
          ? 'linear-gradient(135deg, rgba(239, 68, 68, 0.18) 0%, rgba(127, 29, 29, 0.45) 100%)'
          : 'linear-gradient(135deg, rgba(99, 102, 241, 0.18) 0%, rgba(49, 46, 129, 0.45) 100%)';

        const iconColor = isSuccess
          ? 'var(--role-student)'
          : isError
          ? 'var(--priority-p1)'
          : 'var(--role-instructor)';

        const IconComponent = isSuccess
          ? CheckCircle2
          : isError
          ? AlertTriangle
          : Sparkles;

        return (
          <div
            key={toast.id}
            className="animate-slide-up"
            style={{
              pointerEvents: 'auto',
              background: bgColor,
              border: `1px solid ${borderColor}`,
              backdropFilter: 'blur(16px)',
              WebkitBackdropFilter: 'blur(16px)',
              borderRadius: 'var(--radius-md)',
              padding: '0.75rem 1rem',
              boxShadow: '0 8px 24px rgba(0, 0, 0, 0.45)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '10px',
              transition: 'all var(--transition-fast)',
            }}
          >
            <div className="flex items-center gap-2.5" style={{ minWidth: 0 }}>
              <div
                style={{
                  width: '24px',
                  height: '24px',
                  borderRadius: 'var(--radius-full)',
                  background: 'rgba(0, 0, 0, 0.25)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}
              >
                <IconComponent size={14} color={iconColor} />
              </div>

              <div style={{ minWidth: 0 }}>
                {toast.title && (
                  <div
                    style={{
                      fontSize: 'var(--text-xs)',
                      fontWeight: 700,
                      color: 'var(--text-primary)',
                      lineHeight: 1.2,
                    }}
                  >
                    {toast.title}
                  </div>
                )}
                <div
                  style={{
                    fontSize: 'var(--text-xs)',
                    color: isError ? '#fca5a5' : 'var(--text-primary)',
                    fontWeight: toast.title ? 400 : 600,
                    lineHeight: 1.3,
                  }}
                >
                  {toast.message}
                </div>
              </div>
            </div>

            <button
              onClick={() => removeToast(toast.id)}
              style={{
                background: 'transparent',
                border: 'none',
                color: 'var(--text-muted)',
                cursor: 'pointer',
                padding: '4px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                borderRadius: 'var(--radius-sm)',
                flexShrink: 0,
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--text-primary)')}
              onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--text-muted)')}
            >
              <X size={14} />
            </button>
          </div>
        );
      })}
    </div>
  );
}
