import React from 'react';
import ScheduleCard from './ScheduleCard.jsx';
import EmptyState from '../ui/EmptyState.jsx';
import Button from '../ui/Button.jsx';
import { timeToMinutes } from '../../lib/dateUtils.js';
import { Calendar, Plus } from 'lucide-react';

const DAYS_OF_WEEK = [
  { id: 'monday', label: 'Monday' },
  { id: 'tuesday', label: 'Tuesday' },
  { id: 'wednesday', label: 'Wednesday' },
  { id: 'thursday', label: 'Thursday' },
  { id: 'friday', label: 'Friday' },
  { id: 'saturday', label: 'Saturday' },
  { id: 'sunday', label: 'Sunday' },
];

export default function ScheduleList({
  schedule = [],
  onNewClass,
  onEditClass,
  dayFilter = 'all',
}) {
  const visibleDays =
    dayFilter === 'all'
      ? DAYS_OF_WEEK
      : DAYS_OF_WEEK.filter((d) => d.id === dayFilter);

  const hasAnySchedule = schedule.length > 0;

  if (!hasAnySchedule) {
    return (
      <EmptyState
        icon={Calendar}
        title="No classes scheduled"
        description="Add your recurring lectures, office hours, and MIT graduate seminar slots."
        actionLabel="Add Class Session"
        actionIcon={Plus}
        onAction={() => onNewClass('monday')}
      />
    );
  }

  return (
    <div className="flex flex-col gap-6">
      {visibleDays.map((day) => {
        const dayClasses = schedule
          .filter((s) => s.day_of_week === day.id)
          .sort((a, b) => timeToMinutes(a.start_time) - timeToMinutes(b.start_time));

        if (dayFilter === 'all' && dayClasses.length === 0) {
          return null; // hide empty days in "All Days" view for a cleaner layout
        }

        return (
          <div key={day.id} className="flex flex-col gap-3">
            {/* Day Header */}
            <div className="flex items-center justify-between" style={{ borderBottom: '1px solid var(--border-subtle)', paddingBottom: '0.4rem' }}>
              <div className="flex items-center gap-2">
                <span
                  style={{
                    width: '8px',
                    height: '8px',
                    borderRadius: 'var(--radius-full)',
                    background: 'var(--role-instructor)',
                  }}
                />
                <h4 style={{ fontSize: 'var(--text-base)', fontWeight: 700 }}>
                  {day.label}
                </h4>
                <span style={{ fontSize: 'var(--text-2xs)', color: 'var(--text-muted)' }}>
                  ({dayClasses.length} session{dayClasses.length === 1 ? '' : 's'})
                </span>
              </div>

              <button
                onClick={() => onNewClass(day.id)}
                style={{
                  fontSize: 'var(--text-2xs)',
                  fontWeight: 600,
                  color: 'var(--role-instructor)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '3px',
                  cursor: 'pointer',
                }}
              >
                <Plus size={12} /> Add Session
              </button>
            </div>

            {/* Day Session Cards */}
            {dayClasses.length === 0 ? (
              <p style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)', padding: '1rem', background: 'var(--surface-0)', borderRadius: 'var(--radius-md)', textAlign: 'center' }}>
                No sessions scheduled for {day.label}.
              </p>
            ) : (
              <div
                className="grid grid-cols-2 gap-3"
                style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))' }}
              >
                {dayClasses.map((item) => (
                  <ScheduleCard key={item.id} item={item} onEdit={onEditClass} />
                ))}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
