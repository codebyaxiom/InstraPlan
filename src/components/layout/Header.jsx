import React from 'react';
import { useAppContext } from '../../hooks/useAppContext.js';
import { useUpNext } from '../../hooks/useUpNext.js';
import IconButton from '../ui/IconButton.jsx';
import {
  Sparkles,
  Sun,
  Moon,
  Bell,
  Clock,
  MapPin,
  ListFilter,
  Grid3X3,
  Menu,
} from 'lucide-react';

export default function Header({
  isSidebarCollapsed,
  onToggleSidebar,
}) {
  const { ui, tasks, toggleTheme, setView } = useAppContext();
  const upNext = useUpNext();

  // Calculate overdue tasks count for notification badge
  const now = new Date();
  const overdueCount = tasks.filter(
    (t) => t.status !== 'completed' && t.due_date && new Date(t.due_date) < now
  ).length;

  return (
    <header
      style={{
        position: 'sticky',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 60,
        height: '60px',
        width: '100%',
        background: 'rgba(9, 11, 16, 0.94)',
        backdropFilter: 'blur(16px)',
        WebkitBackdropFilter: 'blur(16px)',
        borderBottom: '1px solid var(--border-medium)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '0 1rem',
      }}
    >
      {/* Left: Mobile Menu Button + Brand Logo & Title */}
      <div className="flex items-center gap-2.5">
        {/* Mobile Hamburger Menu Toggle */}
        <button
          className="mobile-only"
          onClick={onToggleSidebar}
          title="Toggle Navigation Menu"
          style={{
            color: 'var(--text-primary)',
            background: 'var(--surface-1)',
            border: '1px solid var(--border-subtle)',
            borderRadius: 'var(--radius-sm)',
            padding: '6px',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <Menu size={18} />
        </button>

        <div
          style={{
            width: '32px',
            height: '32px',
            borderRadius: 'var(--radius-md)',
            background: 'linear-gradient(135deg, var(--role-instructor), var(--role-student))',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 2px 10px rgba(99, 102, 241, 0.35)',
            flexShrink: 0,
          }}
        >
          <Sparkles size={16} color="#FFF" />
        </div>

        <div>
          <h1 style={{ fontSize: 'var(--text-sm)', fontWeight: 800, letterSpacing: '-0.03em', lineHeight: 1.2 }}>
            InstraPlan
          </h1>
          <p className="desktop-only" style={{ fontSize: '10px', color: 'var(--text-muted)', lineHeight: 1 }}>
            Multi-Role Planning Hub
          </p>
        </div>
      </div>

      {/* Center: "Up Next" Class Session Chip (Desktop only) */}
      {upNext ? (
        <div
          className="desktop-only items-center gap-2 animate-fade-in"
          style={{
            padding: '0.35rem 0.85rem',
            background: 'rgba(99, 102, 241, 0.12)',
            border: '1px solid rgba(99, 102, 241, 0.3)',
            borderRadius: 'var(--radius-full)',
          }}
        >
          <div
            style={{
              width: '8px',
              height: '8px',
              borderRadius: 'var(--radius-full)',
              background: upNext.status === 'ongoing' ? 'var(--priority-p1)' : 'var(--role-instructor)',
              boxShadow: `0 0 8px ${upNext.status === 'ongoing' ? 'var(--priority-p1)' : 'var(--role-instructor)'}`,
            }}
          />
          <span style={{ fontSize: 'var(--text-2xs)', fontWeight: 700, textTransform: 'uppercase', color: 'var(--role-instructor)' }}>
            {upNext.label}:
          </span>
          <span
            style={{
              fontSize: 'var(--text-xs)',
              fontWeight: 600,
              color: 'var(--text-primary)',
              whiteSpace: 'nowrap',
            }}
          >
            {upNext.session.title}
          </span>
          <span style={{ fontSize: 'var(--text-2xs)', color: 'var(--text-muted)' }}>
            · {upNext.timeDisplay}
          </span>
          {upNext.location && (
            <span style={{ fontSize: 'var(--text-2xs)', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '3px', marginLeft: '2px' }}>
              <MapPin size={10} /> {upNext.location}
            </span>
          )}
        </div>
      ) : (
        <div style={{ flex: 1 }} />
      )}

      {/* Right: View Toggle, Notifications, Theme Toggle */}
      <div className="flex items-center gap-1.5">
        {/* Desktop View Switcher: Tasks | Calendar | Timetable */}
        <div
          className="desktop-only items-center gap-1"
          style={{
            background: 'var(--surface-0)',
            padding: '3px',
            borderRadius: 'var(--radius-md)',
            border: '1px solid var(--border-subtle)',
          }}
        >
          <button
            onClick={() => setView('list')}
            title="Workspaces & Tasks"
            style={{
              padding: '0.3rem 0.65rem',
              borderRadius: 'var(--radius-sm)',
              fontSize: 'var(--text-xs)',
              fontWeight: 600,
              display: 'flex',
              alignItems: 'center',
              gap: '4px',
              background: ui.view === 'list' ? 'var(--surface-2)' : 'transparent',
              color: ui.view === 'list' ? 'var(--text-primary)' : 'var(--text-muted)',
              transition: 'all var(--transition-fast)',
              cursor: 'pointer',
            }}
          >
            <ListFilter size={13} />
            <span>Tasks</span>
          </button>
          <button
            onClick={() => setView('calendar')}
            title="Master Monthly Calendar"
            style={{
              padding: '0.3rem 0.65rem',
              borderRadius: 'var(--radius-sm)',
              fontSize: 'var(--text-xs)',
              fontWeight: 600,
              display: 'flex',
              alignItems: 'center',
              gap: '4px',
              background: ui.view === 'calendar' ? 'var(--surface-2)' : 'transparent',
              color: ui.view === 'calendar' ? 'var(--text-primary)' : 'var(--text-muted)',
              transition: 'all var(--transition-fast)',
              cursor: 'pointer',
            }}
          >
            <Clock size={13} />
            <span>Calendar</span>
          </button>
          <button
            onClick={() => setView('schedule')}
            title="Class Timetable Grid"
            style={{
              padding: '0.3rem 0.65rem',
              borderRadius: 'var(--radius-sm)',
              fontSize: 'var(--text-xs)',
              fontWeight: 600,
              display: 'flex',
              alignItems: 'center',
              gap: '4px',
              background: ui.view === 'schedule' ? 'var(--surface-2)' : 'transparent',
              color: ui.view === 'schedule' ? 'var(--text-primary)' : 'var(--text-muted)',
              transition: 'all var(--transition-fast)',
              cursor: 'pointer',
            }}
          >
            <Grid3X3 size={13} />
            <span>Timetable</span>
          </button>
        </div>

        {/* Overdue Notification Bell */}
        <IconButton
          icon={Bell}
          title={overdueCount > 0 ? `${overdueCount} overdue task(s)` : 'No overdue tasks'}
          badgeCount={overdueCount}
          variant="secondary"
          size={14}
        />

        {/* Theme Toggle */}
        <IconButton
          icon={ui.theme === 'dark' ? Sun : Moon}
          onClick={toggleTheme}
          title={`Switch to ${ui.theme === 'dark' ? 'Light' : 'Dark'} Mode`}
          variant="secondary"
          size={14}
        />
      </div>
    </header>
  );
}
