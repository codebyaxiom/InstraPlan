import React from 'react';
import { useAppContext } from '../../hooks/useAppContext.js';
import { formatTimeSlot, timeToMinutes } from '../../lib/dateUtils.js';
import Badge from '../ui/Badge.jsx';
import { Clock, MapPin, Plus, CheckSquare, CheckCircle2, Circle } from 'lucide-react';

const DAYS = [
  { id: 'monday', label: 'Mon', full: 'Monday' },
  { id: 'tuesday', label: 'Tue', full: 'Tuesday' },
  { id: 'wednesday', label: 'Wed', full: 'Wednesday' },
  { id: 'thursday', label: 'Thu', full: 'Thursday' },
  { id: 'friday', label: 'Fri', full: 'Friday' },
  { id: 'saturday', label: 'Sat', full: 'Saturday' },
  { id: 'sunday', label: 'Sun', full: 'Sunday' },
];

// Hours range: 7:00 AM to 9:00 PM (14 hours total)
const START_HOUR = 7;
const END_HOUR = 21;
const TOTAL_HOURS = END_HOUR - START_HOUR;
const ROW_HEIGHT_PX = 60; // 60px per hour

export default function WeeklyGrid({
  schedule = [],
  onNewClass,
  onEditClass,
  onSelectTask,
}) {
  const { roles, tasks, toggleTaskStatus } = useAppContext();

  // Helper to calculate top offset & height for a session
  const getSessionStyle = (session) => {
    const startMins = timeToMinutes(session.start_time);
    const endMins = timeToMinutes(session.end_time);

    const startFromGridTop = startMins - START_HOUR * 60;
    const durationMins = Math.max(30, endMins - startMins);

    const topPx = (startFromGridTop / 60) * ROW_HEIGHT_PX;
    const heightPx = (durationMins / 60) * ROW_HEIGHT_PX - 4; // 4px margin

    const role = roles.find((r) => r.id === session.role_id);
    const roleColor = role?.color || 'var(--role-instructor)';

    return {
      position: 'absolute',
      top: `${Math.max(0, topPx)}px`,
      height: `${Math.max(28, heightPx)}px`,
      left: '4px',
      right: '4px',
      background: `linear-gradient(135deg, ${roleColor}28 0%, ${roleColor}14 100%)`,
      border: `1px solid ${roleColor}60`,
      borderLeft: `4px solid ${roleColor}`,
      borderRadius: 'var(--radius-md)',
      padding: '0.4rem 0.6rem',
      cursor: 'pointer',
      overflow: 'hidden',
      transition: 'transform var(--transition-fast), box-shadow var(--transition-fast)',
      boxShadow: `0 2px 8px ${roleColor}20`,
      zIndex: 10,
    };
  };

  const hoursArray = Array.from({ length: TOTAL_HOURS + 1 }, (_, i) => START_HOUR + i);

  // Get current day of week for highlighting
  const currentDayIndex = new Date().getDay(); // 0 = Sun, 1 = Mon...
  const dayNames = ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'];
  const todayId = dayNames[currentDayIndex];

  return (
    <div
      className="glass-panel animate-fade-in"
      style={{
        overflowX: 'auto',
        background: 'var(--surface-0)',
        border: '1px solid var(--border-medium)',
        borderRadius: 'var(--radius-lg)',
        padding: '1.25rem',
      }}
    >
      {/* Grid Container */}
      <div style={{ minWidth: '850px' }}>
        {/* Day Column Headers */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '70px repeat(7, 1fr)',
            borderBottom: '2px solid var(--border-medium)',
            paddingBottom: '0.75rem',
            position: 'sticky',
            top: 0,
            background: 'var(--surface-0)',
            zIndex: 20,
          }}
        >
          {/* Time axis empty header */}
          <div style={{ fontSize: 'var(--text-2xs)', color: 'var(--text-muted)', fontWeight: 600, display: 'flex', alignItems: 'center' }}>
            TIME
          </div>

          {/* 7 Days Headers */}
          {DAYS.map((day) => {
            const isToday = day.id === todayId;
            const dayTasks = tasks.filter((t) => {
              if (!t.due_date) return false;
              const d = new Date(t.due_date);
              return dayNames[d.getDay()] === day.id;
            });

            return (
              <div
                key={day.id}
                className="flex flex-col items-center justify-center"
                style={{
                  padding: '0.25rem 0.5rem',
                  borderRadius: 'var(--radius-md)',
                  background: isToday ? 'rgba(99, 102, 241, 0.12)' : 'transparent',
                  border: isToday ? '1px solid rgba(99, 102, 241, 0.3)' : '1px solid transparent',
                }}
              >
                <span
                  style={{
                    fontSize: 'var(--text-xs)',
                    fontWeight: 700,
                    color: isToday ? 'var(--role-instructor)' : 'var(--text-primary)',
                  }}
                >
                  {day.label}
                </span>
                <span style={{ fontSize: '10px', color: 'var(--text-muted)' }}>
                  {day.full}
                </span>

                {/* Tasks Due Indicator Badge */}
                {dayTasks.length > 0 && (
                  <span
                    style={{
                      fontSize: '9px',
                      fontWeight: 700,
                      color: 'var(--role-instructor)',
                      background: 'rgba(99, 102, 241, 0.15)',
                      padding: '1px 5px',
                      borderRadius: 'var(--radius-full)',
                      marginTop: '3px',
                    }}
                  >
                    {dayTasks.length} task{dayTasks.length === 1 ? '' : 's'}
                  </span>
                )}
              </div>
            );
          })}
        </div>

        {/* Timetable Body (Hourly Grid Lines & Placed Session Blocks) */}
        <div
          style={{
            position: 'relative',
            display: 'grid',
            gridTemplateColumns: '70px repeat(7, 1fr)',
            height: `${TOTAL_HOURS * ROW_HEIGHT_PX}px`,
          }}
        >
          {/* Left Time Axis Labels */}
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              borderRight: '1px solid var(--border-subtle)',
            }}
          >
            {hoursArray.slice(0, -1).map((hour) => {
              const displayHour = hour > 12 ? `${hour - 12} PM` : hour === 12 ? '12 PM' : `${hour} AM`;
              return (
                <div
                  key={hour}
                  style={{
                    height: `${ROW_HEIGHT_PX}px`,
                    fontSize: 'var(--text-2xs)',
                    color: 'var(--text-muted)',
                    fontWeight: 600,
                    paddingTop: '4px',
                    paddingRight: '8px',
                    textAlign: 'right',
                    borderBottom: '1px solid var(--border-subtle)',
                  }}
                >
                  {displayHour}
                </div>
              );
            })}
          </div>

          {/* 7 Day Columns */}
          {DAYS.map((day) => {
            const dayClasses = schedule.filter((s) => s.day_of_week === day.id);
            const isToday = day.id === todayId;

            return (
              <div
                key={day.id}
                style={{
                  position: 'relative',
                  borderRight: '1px solid var(--border-subtle)',
                  background: isToday ? 'rgba(99, 102, 241, 0.02)' : 'transparent',
                }}
              >
                {/* Horizontal Hour Guideline Rows */}
                {hoursArray.slice(0, -1).map((hour) => (
                  <div
                    key={hour}
                    onClick={() => {
                      const timeString = `${hour.toString().padStart(2, '0')}:00`;
                      onNewClass(day.id, timeString);
                    }}
                    title={`Click to add class on ${day.full} at ${hour}:00`}
                    style={{
                      height: `${ROW_HEIGHT_PX}px`,
                      borderBottom: '1px solid var(--border-subtle)',
                      cursor: 'pointer',
                      transition: 'background var(--transition-fast)',
                    }}
                    onMouseEnter={(e) => (e.currentTarget.style.background = 'rgba(255, 255, 255, 0.03)')}
                    onMouseLeave={(e) => (e.currentTarget.style.background = 'transparent')}
                  />
                ))}

                {/* Placed Schedule Session Cards */}
                {dayClasses.map((item) => {
                  const role = roles.find((r) => r.id === item.role_id);
                  const roleColor = role?.color || 'var(--role-instructor)';

                  return (
                    <div
                      key={item.id}
                      style={getSessionStyle(item)}
                      onClick={(e) => {
                        e.stopPropagation();
                        onEditClass(item);
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.transform = 'translateY(-2px)';
                        e.currentTarget.style.boxShadow = `0 6px 16px ${roleColor}40`;
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.transform = 'translateY(0)';
                        e.currentTarget.style.boxShadow = `0 2px 8px ${roleColor}20`;
                      }}
                    >
                      <div className="flex flex-col h-full justify-between" style={{ minWidth: 0 }}>
                        <div>
                          <div className="flex items-center justify-between gap-1">
                            <span
                              style={{
                                fontSize: 'var(--text-xs)',
                                fontWeight: 700,
                                color: 'var(--text-primary)',
                                whiteSpace: 'nowrap',
                                overflow: 'hidden',
                                textOverflow: 'ellipsis',
                                display: 'block',
                              }}
                            >
                              {item.title}
                            </span>
                          </div>

                          <div
                            style={{
                              fontSize: '10px',
                              color: roleColor,
                              fontWeight: 600,
                              display: 'flex',
                              alignItems: 'center',
                              gap: '3px',
                              marginTop: '2px',
                            }}
                          >
                            <Clock size={10} />
                            {formatTimeSlot(item.start_time)} – {formatTimeSlot(item.end_time)}
                          </div>
                        </div>

                        {item.location && (
                          <div
                            style={{
                              fontSize: '10px',
                              color: 'var(--text-muted)',
                              display: 'flex',
                              alignItems: 'center',
                              gap: '2px',
                              whiteSpace: 'nowrap',
                              overflow: 'hidden',
                              textOverflow: 'ellipsis',
                            }}
                          >
                            <MapPin size={9} />
                            {item.location}
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
