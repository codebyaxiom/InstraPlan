import React from 'react';

const DAYS_OF_WEEK = [
  { id: 'monday', label: 'Monday', short: 'Mon' },
  { id: 'tuesday', label: 'Tuesday', short: 'Tue' },
  { id: 'wednesday', label: 'Wednesday', short: 'Wed' },
  { id: 'thursday', label: 'Thursday', short: 'Thu' },
  { id: 'friday', label: 'Friday', short: 'Fri' },
  { id: 'saturday', label: 'Saturday', short: 'Sat' },
  { id: 'sunday', label: 'Sunday', short: 'Sun' },
];

export default function ScheduleFormDays({ selectedDays, setSelectedDays }) {
  const toggleDay = (dayId) => {
    setSelectedDays((prev) =>
      prev.includes(dayId) ? prev.filter((d) => d !== dayId) : [...prev, dayId]
    );
  };

  const applyPreset = (daysArray) => {
    setSelectedDays(daysArray);
  };

  return (
    <div>
      <div className="flex items-center justify-between" style={{ marginBottom: '0.45rem' }}>
        <label style={{ fontSize: 'var(--text-xs)', fontWeight: 600, color: 'var(--text-secondary)' }}>
          Day(s) of Week <span style={{ color: 'var(--priority-p1)' }}>*</span>
          {selectedDays.length > 1 && (
            <span style={{ color: 'var(--role-instructor)', marginLeft: '6px', fontWeight: 700 }}>
              ({selectedDays.length} days selected)
            </span>
          )}
        </label>

        {/* Quick Multi-day Presets (MWF, TTh, Weekdays) */}
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => applyPreset(['monday', 'wednesday', 'friday'])}
            style={{
              fontSize: '10px',
              padding: '2px 7px',
              borderRadius: '4px',
              background: 'var(--surface-2)',
              color: 'var(--text-secondary)',
              border: '1px solid var(--border-subtle)',
              cursor: 'pointer',
              fontWeight: 600,
            }}
          >
            MWF
          </button>
          <button
            type="button"
            onClick={() => applyPreset(['tuesday', 'thursday'])}
            style={{
              fontSize: '10px',
              padding: '2px 7px',
              borderRadius: '4px',
              background: 'var(--surface-2)',
              color: 'var(--text-secondary)',
              border: '1px solid var(--border-subtle)',
              cursor: 'pointer',
              fontWeight: 600,
            }}
          >
            TTh
          </button>
          <button
            type="button"
            onClick={() => applyPreset(['monday', 'tuesday', 'wednesday', 'thursday', 'friday'])}
            style={{
              fontSize: '10px',
              padding: '2px 7px',
              borderRadius: '4px',
              background: 'var(--surface-2)',
              color: 'var(--text-secondary)',
              border: '1px solid var(--border-subtle)',
              cursor: 'pointer',
              fontWeight: 600,
            }}
          >
            MonΓÇôFri
          </button>
        </div>
      </div>

      {/* Day Pills Group (Horizontal 7-day row) */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '6px' }}>
        {DAYS_OF_WEEK.map((d) => {
          const isSelected = selectedDays.includes(d.id);
          return (
            <button
              key={d.id}
              type="button"
              onClick={() => toggleDay(d.id)}
              title={d.label}
              style={{
                padding: '0.6rem 0.2rem',
                textAlign: 'center',
                borderRadius: 'var(--radius-md)',
                fontSize: 'var(--text-xs)',
                fontWeight: isSelected ? 700 : 500,
                background: isSelected
                  ? 'linear-gradient(135deg, rgba(99, 102, 241, 0.3), rgba(99, 102, 241, 0.15))'
                  : 'var(--surface-1)',
                border: isSelected
                  ? '1px solid rgba(99, 102, 241, 0.7)'
                  : '1px solid var(--border-subtle)',
                color: isSelected ? 'var(--text-primary)' : 'var(--text-muted)',
                boxShadow: isSelected ? '0 0 12px rgba(99, 102, 241, 0.25)' : 'none',
                cursor: 'pointer',
                transition: 'all var(--transition-fast)',
              }}
            >
              {d.short}
            </button>
          );
        })}
      </div>
    </div>
  );
}
