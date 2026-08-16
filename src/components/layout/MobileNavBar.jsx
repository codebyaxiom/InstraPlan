import React from 'react';
import { useAppContext } from '../../hooks/useAppContext.js';
import { Layers, ListFilter, Calendar, Clock, Plus, Sparkles } from 'lucide-react';

export default function MobileNavBar({ onOpenNewTask, onToggleSidebar }) {
  const { ui, setView } = useAppContext();

  return (
    <nav
      className="mobile-only"
      style={{
        position: 'fixed',
        bottom: 0,
        left: 0,
        right: 0,
        height: '60px',
        background: 'rgba(14, 17, 24, 0.95)',
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
        borderTop: '1px solid var(--border-medium)',
        zIndex: 90,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-around',
        padding: '0 0.5rem',
        boxShadow: '0 -4px 20px rgba(0, 0, 0, 0.5)',
      }}
    >
      {/* 1. Workspaces Drawer Button */}
      <button
        onClick={onToggleSidebar}
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '2px',
          color: 'var(--text-secondary)',
          background: 'none',
          border: 'none',
          padding: '6px',
          cursor: 'pointer',
        }}
      >
        <Layers size={18} />
        <span style={{ fontSize: '10px', fontWeight: 600 }}>Roles</span>
      </button>

      {/* 2. Tasks Tab */}
      <button
        onClick={() => setView('list')}
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '2px',
          color: ui.view === 'list' ? 'var(--role-instructor)' : 'var(--text-muted)',
          background: 'none',
          border: 'none',
          padding: '6px',
          cursor: 'pointer',
        }}
      >
        <ListFilter size={18} />
        <span style={{ fontSize: '10px', fontWeight: 600 }}>Tasks</span>
      </button>

      {/* 3. Center Quick Add Button */}
      <button
        onClick={onOpenNewTask}
        style={{
          width: '42px',
          height: '42px',
          borderRadius: 'var(--radius-full)',
          background: 'linear-gradient(135deg, var(--role-instructor), #4f46e5)',
          color: '#FFF',
          border: 'none',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: '0 4px 14px rgba(99, 102, 241, 0.5)',
          cursor: 'pointer',
          marginTop: '-16px',
          flexShrink: 0,
        }}
      >
        <Plus size={22} />
      </button>

      {/* 4. Calendar Tab */}
      <button
        onClick={() => setView('calendar')}
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '2px',
          color: ui.view === 'calendar' ? 'var(--role-instructor)' : 'var(--text-muted)',
          background: 'none',
          border: 'none',
          padding: '6px',
          cursor: 'pointer',
        }}
      >
        <Calendar size={18} />
        <span style={{ fontSize: '10px', fontWeight: 600 }}>Calendar</span>
      </button>

      {/* 5. Timetable Tab */}
      <button
        onClick={() => setView('schedule')}
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '2px',
          color: ui.view === 'schedule' ? 'var(--role-instructor)' : 'var(--text-muted)',
          background: 'none',
          border: 'none',
          padding: '6px',
          cursor: 'pointer',
        }}
      >
        <Sparkles size={18} />
        <span style={{ fontSize: '10px', fontWeight: 600 }}>Classes</span>
      </button>
    </nav>
  );
}
