import React, { useState } from 'react';
import { useAppContext } from '../hooks/useAppContext.js';
import ScheduleList from '../components/schedule/ScheduleList.jsx';
import WeeklyGrid from '../components/schedule/WeeklyGrid.jsx';
import UpNextChip from '../components/schedule/UpNextChip.jsx';
import Button from '../components/ui/Button.jsx';
import { Calendar, Plus, LayoutGrid, List, Clock } from 'lucide-react';

const DAY_TABS = [
  { id: 'all', label: 'All Days' },
  { id: 'monday', label: 'Monday' },
  { id: 'tuesday', label: 'Tuesday' },
  { id: 'wednesday', label: 'Wednesday' },
  { id: 'thursday', label: 'Thursday' },
  { id: 'friday', label: 'Friday' },
  { id: 'saturday', label: 'Saturday' },
  { id: 'sunday', label: 'Sunday' },
];

export default function SchedulePage({ onNewClass, onEditClass }) {
  const { schedule, roles, ui } = useAppContext();
  const [viewMode, setViewMode] = useState('grid'); // 'grid' | 'list'
  const [selectedDay, setSelectedDay] = useState('all');

  // Filter schedule by selected role if any
  const visibleSchedule = ui.selectedRoleId
    ? schedule.filter((s) => s.role_id === ui.selectedRoleId)
    : schedule;

  return (
    <div className="flex flex-col gap-6 w-full animate-fade-in">
      {/* Schedule Banner */}
      <section
        className="glass-panel animate-slide-down flex items-center justify-between flex-wrap gap-4"
        style={{
          padding: '1.75rem 2rem',
          background: 'linear-gradient(135deg, rgba(99, 102, 241, 0.12) 0%, rgba(16, 185, 129, 0.05) 100%)',
          border: '1px solid rgba(99, 102, 241, 0.35)',
        }}
      >
        <div className="flex items-center gap-4">
          <div
            style={{
              width: '48px',
              height: '48px',
              borderRadius: 'var(--radius-lg)',
              background: 'rgba(99, 102, 241, 0.2)',
              color: 'var(--role-instructor)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 4px 16px rgba(99, 102, 241, 0.35)',
            }}
          >
            <Calendar size={24} />
          </div>

          <div>
            <div className="flex items-center gap-2">
              <h2 style={{ fontSize: 'var(--text-2xl)', fontWeight: 800 }}>
                Weekly Class Timetable
              </h2>
              <span className="badge" style={{ background: 'rgba(99, 102, 241, 0.15)', color: 'var(--role-instructor)' }}>
                {visibleSchedule.length} Recurring Session{visibleSchedule.length === 1 ? '' : 's'}
              </span>
            </div>
            <p style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)', marginTop: '2px' }}>
              Visual weekly timetable mapping your teaching lectures, MIT grad courses, and student consultations.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <UpNextChip />
          <Button onClick={() => onNewClass('monday')} icon={Plus}>
            Add Session
          </Button>
        </div>
      </section>

      {/* View Mode & Day Switcher Toolbar */}
      <div className="flex items-center justify-between flex-wrap gap-3">
        {/* Left: View Mode Toggle (Grid vs List) */}
        <div
          className="flex items-center gap-1"
          style={{
            background: 'var(--surface-0)',
            padding: '3px',
            borderRadius: 'var(--radius-md)',
            border: '1px solid var(--border-subtle)',
          }}
        >
          <button
            onClick={() => setViewMode('grid')}
            style={{
              padding: '0.4rem 0.85rem',
              borderRadius: 'var(--radius-sm)',
              fontSize: 'var(--text-xs)',
              fontWeight: 600,
              display: 'flex',
              alignItems: 'center',
              gap: '5px',
              background: viewMode === 'grid' ? 'var(--surface-2)' : 'transparent',
              color: viewMode === 'grid' ? 'var(--text-primary)' : 'var(--text-muted)',
              cursor: 'pointer',
              transition: 'all var(--transition-fast)',
            }}
          >
            <LayoutGrid size={14} color={viewMode === 'grid' ? 'var(--role-instructor)' : 'var(--text-muted)'} />
            <span>Weekly Grid</span>
          </button>

          <button
            onClick={() => setViewMode('list')}
            style={{
              padding: '0.4rem 0.85rem',
              borderRadius: 'var(--radius-sm)',
              fontSize: 'var(--text-xs)',
              fontWeight: 600,
              display: 'flex',
              alignItems: 'center',
              gap: '5px',
              background: viewMode === 'list' ? 'var(--surface-2)' : 'transparent',
              color: viewMode === 'list' ? 'var(--text-primary)' : 'var(--text-muted)',
              cursor: 'pointer',
              transition: 'all var(--transition-fast)',
            }}
          >
            <List size={14} color={viewMode === 'list' ? 'var(--role-instructor)' : 'var(--text-muted)'} />
            <span>List View</span>
          </button>
        </div>

        {/* Right: Day Filter Tabs (Visible when in List View) */}
        {viewMode === 'list' && (
          <div
            className="flex items-center gap-1 flex-wrap"
            style={{
              background: 'var(--surface-0)',
              padding: '3px',
              borderRadius: 'var(--radius-md)',
              border: '1px solid var(--border-subtle)',
            }}
          >
            {DAY_TABS.map((tab) => {
              const count =
                tab.id === 'all'
                  ? visibleSchedule.length
                  : visibleSchedule.filter((s) => s.day_of_week === tab.id).length;

              return (
                <button
                  key={tab.id}
                  onClick={() => setSelectedDay(tab.id)}
                  style={{
                    padding: '0.35rem 0.65rem',
                    borderRadius: 'var(--radius-sm)',
                    fontSize: 'var(--text-xs)',
                    fontWeight: 600,
                    background: selectedDay === tab.id ? 'var(--surface-2)' : 'transparent',
                    color: selectedDay === tab.id ? 'var(--text-primary)' : 'var(--text-muted)',
                    transition: 'all var(--transition-fast)',
                    cursor: 'pointer',
                  }}
                >
                  {tab.label} {count > 0 && <span style={{ opacity: 0.7 }}>({count})</span>}
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Main Timetable Content */}
      {viewMode === 'grid' ? (
        <WeeklyGrid
          schedule={visibleSchedule}
          onNewClass={onNewClass}
          onEditClass={onEditClass}
        />
      ) : (
        <ScheduleList
          schedule={visibleSchedule}
          onNewClass={onNewClass}
          onEditClass={onEditClass}
          dayFilter={selectedDay}
        />
      )}
    </div>
  );
}
