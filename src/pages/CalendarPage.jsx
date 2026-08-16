import React, { useState } from 'react';
import { useAppContext } from '../hooks/useAppContext.js';
import Badge from '../components/ui/Badge.jsx';
import Button from '../components/ui/Button.jsx';
import IconButton from '../components/ui/IconButton.jsx';
import { formatDueDate, formatTimeSlot } from '../lib/dateUtils.js';
import {
  Calendar as CalendarIcon,
  ChevronLeft,
  ChevronRight,
  Plus,
  Clock,
  CheckCircle2,
  Circle,
  Folder,
  Sparkles,
  BookOpen,
} from 'lucide-react';
import {
  format,
  startOfMonth,
  endOfMonth,
  startOfWeek,
  endOfWeek,
  eachDayOfInterval,
  isSameMonth,
  isSameDay,
  isToday,
  addMonths,
  subMonths,
} from 'date-fns';

const DAY_NAMES = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
const MAX_ITEMS_PER_CELL = 2; // Fixed cap to ensure uniform, neat calendar grid

export default function CalendarPage({ onNewTask, onSelectTask }) {
  const { tasks, schedule, roles, ui, toggleTaskStatus } = useAppContext();
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [showTasks, setShowTasks] = useState(true);
  const [showClasses, setShowClasses] = useState(false);

  // Filter items by selected role if any
  const visibleTasks = ui.selectedRoleId
    ? tasks.filter((t) => t.role_id === ui.selectedRoleId)
    : tasks;

  const visibleSchedule = ui.selectedRoleId
    ? schedule.filter((s) => s.role_id === ui.selectedRoleId)
    : schedule;

  // Month navigation
  const prevMonth = () => setCurrentMonth(subMonths(currentMonth, 1));
  const nextMonth = () => setCurrentMonth(addMonths(currentMonth, 1));
  const goToToday = () => setCurrentMonth(new Date());

  // Calculate calendar grid days for current month (starting Monday)
  const monthStart = startOfMonth(currentMonth);
  const monthEnd = endOfMonth(monthStart);
  const startDate = startOfWeek(monthStart, { weekStartsOn: 1 });
  const endDate = endOfWeek(monthEnd, { weekStartsOn: 1 });

  const days = eachDayOfInterval({ start: startDate, end: endDate });

  return (
    <div className="flex flex-col gap-5 w-full animate-fade-in">
      {/* Calendar Header Banner */}
      <section
        className="glass-panel animate-slide-down flex items-center justify-between flex-wrap gap-3"
        style={{
          padding: '1rem 1.5rem',
          background: 'linear-gradient(135deg, rgba(99, 102, 241, 0.12) 0%, rgba(6, 182, 212, 0.06) 100%)',
          border: '1px solid rgba(99, 102, 241, 0.35)',
        }}
      >
        <div className="flex items-center gap-3">
          <div
            style={{
              width: '38px',
              height: '38px',
              borderRadius: 'var(--radius-md)',
              background: 'rgba(99, 102, 241, 0.2)',
              color: 'var(--role-instructor)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 2px 10px rgba(99, 102, 241, 0.35)',
            }}
          >
            <CalendarIcon size={20} />
          </div>

          <div>
            <div className="flex items-center gap-2">
              <h2 style={{ fontSize: 'var(--text-xl)', fontWeight: 800, lineHeight: 1.2 }}>
                {format(currentMonth, 'MMMM yyyy')}
              </h2>
              <span className="badge" style={{ background: 'rgba(99, 102, 241, 0.15)', color: 'var(--role-instructor)', padding: '0.15rem 0.5rem', fontSize: '11px' }}>
                {visibleTasks.filter((t) => t.due_date).length} Dated Tasks
              </span>
            </div>
          </div>
        </div>

        {/* Month Navigation, Layer Toggles & Action Buttons */}
        <div className="flex items-center gap-2.5 flex-wrap">
          {/* Layer Filter Toggles: Tasks & Classes */}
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
              onClick={() => setShowTasks(!showTasks)}
              style={{
                padding: '0.3rem 0.65rem',
                fontSize: 'var(--text-xs)',
                fontWeight: 600,
                borderRadius: 'var(--radius-sm)',
                background: showTasks ? 'rgba(99, 102, 241, 0.2)' : 'transparent',
                color: showTasks ? 'var(--text-primary)' : 'var(--text-muted)',
                border: showTasks ? '1px solid rgba(99, 102, 241, 0.4)' : '1px solid transparent',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '4px',
              }}
            >
              <CheckCircle2 size={13} color={showTasks ? 'var(--role-instructor)' : 'var(--text-muted)'} />
              <span>Tasks</span>
            </button>

            <button
              onClick={() => setShowClasses(!showClasses)}
              style={{
                padding: '0.3rem 0.65rem',
                fontSize: 'var(--text-xs)',
                fontWeight: 600,
                borderRadius: 'var(--radius-sm)',
                background: showClasses ? 'rgba(6, 182, 212, 0.2)' : 'transparent',
                color: showClasses ? 'var(--text-primary)' : 'var(--text-muted)',
                border: showClasses ? '1px solid rgba(6, 182, 212, 0.4)' : '1px solid transparent',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '4px',
              }}
            >
              <Clock size={13} color={showClasses ? 'var(--role-researcher)' : 'var(--text-muted)'} />
              <span>Classes</span>
            </button>
          </div>

          {/* Month Stepper */}
          <div
            className="flex items-center gap-1"
            style={{
              background: 'var(--surface-0)',
              padding: '3px',
              borderRadius: 'var(--radius-md)',
              border: '1px solid var(--border-subtle)',
            }}
          >
            <IconButton icon={ChevronLeft} onClick={prevMonth} title="Previous Month" variant="ghost" size={15} />
            <button
              onClick={goToToday}
              style={{
                padding: '0.3rem 0.65rem',
                fontSize: 'var(--text-xs)',
                fontWeight: 600,
                background: 'transparent',
                border: 'none',
                color: 'var(--text-primary)',
                cursor: 'pointer',
              }}
            >
              Today
            </button>
            <IconButton icon={ChevronRight} onClick={nextMonth} title="Next Month" variant="ghost" size={15} />
          </div>

          <Button onClick={() => onNewTask()} icon={Plus}>
            New Task
          </Button>
        </div>
      </section>

      {/* Monthly Calendar Grid with Fixed Uniform Cells */}
      <div
        className="glass-panel"
        style={{
          background: 'var(--surface-0)',
          border: '1px solid var(--border-medium)',
          borderRadius: 'var(--radius-lg)',
          overflow: 'hidden',
        }}
      >
        {/* Day of Week Headers */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(7, 1fr)',
            background: 'var(--surface-1)',
            borderBottom: '1px solid var(--border-medium)',
          }}
        >
          {DAY_NAMES.map((name) => (
            <div
              key={name}
              style={{
                padding: '0.65rem 0.5rem',
                textAlign: 'center',
                fontSize: 'var(--text-xs)',
                fontWeight: 700,
                color: 'var(--text-secondary)',
                letterSpacing: '0.05em',
                textTransform: 'uppercase',
              }}
            >
              {name}
            </div>
          ))}
        </div>

        {/* Calendar Day Cells Grid (Uniform Fixed Height Rows) */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(7, 1fr)',
            gap: '1px',
            background: 'var(--border-subtle)',
          }}
        >
          {days.map((day) => {
            const dayKey = format(day, 'yyyy-MM-dd');
            const dayOfWeekStr = format(day, 'EEEE').toLowerCase(); // e.g. "monday"
            const isCurrentMonth = isSameMonth(day, monthStart);
            const isCurrentDay = isToday(day);

            // Tasks due on this day
            const dayTasks = showTasks
              ? visibleTasks.filter((t) => {
                  if (!t.due_date) return false;
                  return isSameDay(new Date(t.due_date), day);
                })
              : [];

            // Classes scheduled on this day (with semester date range check)
            const dayClasses = showClasses
              ? visibleSchedule.filter((s) => {
                  if (s.day_of_week !== dayOfWeekStr) return false;
                  if (s.effective_from) {
                    const fromDate = new Date(s.effective_from);
                    fromDate.setHours(0, 0, 0, 0);
                    if (day < fromDate) return false;
                  }
                  if (s.effective_until) {
                    const untilDate = new Date(s.effective_until);
                    untilDate.setHours(23, 59, 59, 999);
                    if (day > untilDate) return false;
                  }
                  return true;
                })
              : [];

            // Combine items to respect fixed height cell cap
            const allItems = [
              ...dayTasks.map((t) => ({ type: 'task', data: t })),
              ...dayClasses.map((c) => ({ type: 'class', data: c })),
            ];

            const totalItemsCount = allItems.length;
            const displayedItems = allItems.slice(0, MAX_ITEMS_PER_CELL);
            const hiddenCount = totalItemsCount - MAX_ITEMS_PER_CELL;

            return (
              <div
                key={dayKey}
                style={{
                  height: '115px',
                  maxHeight: '115px',
                  minHeight: '115px',
                  background: isCurrentDay
                    ? 'rgba(99, 102, 241, 0.06)'
                    : isCurrentMonth
                    ? 'var(--surface-0)'
                    : 'rgba(9, 11, 16, 0.4)',
                  opacity: isCurrentMonth ? 1 : 0.35,
                  padding: '0.45rem 0.55rem',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '3px',
                  overflow: 'hidden',
                  position: 'relative',
                }}
              >
                {/* Date Number Header */}
                <div className="flex items-center justify-between" style={{ marginBottom: '1px' }}>
                  <span
                    style={{
                      width: '22px',
                      height: '22px',
                      borderRadius: 'var(--radius-full)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '11px',
                      fontWeight: isCurrentDay ? 800 : 600,
                      background: isCurrentDay ? 'var(--role-instructor)' : 'transparent',
                      color: isCurrentDay ? '#FFF' : 'var(--text-primary)',
                      boxShadow: isCurrentDay ? '0 2px 6px rgba(99, 102, 241, 0.5)' : 'none',
                    }}
                  >
                    {format(day, 'd')}
                  </span>

                  {dayTasks.length > 0 && (
                    <span style={{ fontSize: '10px', color: 'var(--role-instructor)', fontWeight: 700 }}>
                      {dayTasks.length} task{dayTasks.length === 1 ? '' : 's'}
                    </span>
                  )}
                </div>

                {/* Day Items List (Max 2 compact pills with ellipsis) */}
                <div className="flex flex-col gap-1" style={{ flex: 1, minWidth: 0, overflow: 'hidden' }}>
                  {displayedItems.map((item, idx) => {
                    if (item.type === 'task') {
                      const task = item.data;
                      const role = roles.find((r) => r.id === task.role_id);
                      const roleColor = role?.color || 'var(--role-instructor)';
                      const isDone = task.status === 'completed';

                      return (
                        <div
                          key={`task-${task.id}`}
                          onClick={() => onSelectTask(task)}
                          style={{
                            height: '24px',
                            maxHeight: '24px',
                            padding: '0 5px',
                            borderRadius: 'var(--radius-sm)',
                            background: isDone ? 'rgba(16, 185, 129, 0.08)' : 'var(--surface-2)',
                            borderLeft: `3px solid ${roleColor}`,
                            border: isDone ? '1px solid rgba(16, 185, 129, 0.3)' : '1px solid var(--border-subtle)',
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '4px',
                            minWidth: 0,
                            overflow: 'hidden',
                          }}
                          title={`${task.title} (${role?.name || ''} · ${task.priority})`}
                        >
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              toggleTaskStatus(task);
                            }}
                            style={{
                              background: 'none',
                              border: 'none',
                              color: isDone ? 'var(--role-student)' : 'var(--text-muted)',
                              cursor: 'pointer',
                              padding: 0,
                              display: 'flex',
                              alignItems: 'center',
                              flexShrink: 0,
                            }}
                          >
                            {isDone ? <CheckCircle2 size={12} /> : <Circle size={12} />}
                          </button>

                          <span
                            style={{
                              fontSize: '11px',
                              fontWeight: isDone ? 400 : 600,
                              textDecoration: isDone ? 'line-through' : 'none',
                              color: isDone ? 'var(--text-muted)' : 'var(--text-primary)',
                              whiteSpace: 'nowrap',
                              overflow: 'hidden',
                              textOverflow: 'ellipsis',
                              flex: 1,
                              minWidth: 0,
                            }}
                          >
                            {task.title}
                          </span>

                          <span
                            style={{
                              fontSize: '9px',
                              fontWeight: 700,
                              color: task.priority === 'P1' ? 'var(--priority-p1)' : 'var(--priority-p2)',
                              flexShrink: 0,
                            }}
                          >
                            {task.priority}
                          </span>
                        </div>
                      );
                    }

                    // Class Session Item
                    const cls = item.data;
                    const role = roles.find((r) => r.id === cls.role_id);
                    const roleColor = role?.color || 'var(--role-instructor)';

                    return (
                      <div
                        key={`class-${cls.id}-${idx}`}
                        style={{
                          height: '22px',
                          maxHeight: '22px',
                          padding: '0 5px',
                          borderRadius: 'var(--radius-sm)',
                          background: `linear-gradient(135deg, ${roleColor}22 0%, ${roleColor}11 100%)`,
                          borderLeft: `2px solid ${roleColor}`,
                          border: `1px solid ${roleColor}40`,
                          fontSize: '10px',
                          color: 'var(--text-secondary)',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '3px',
                          minWidth: 0,
                          overflow: 'hidden',
                        }}
                        title={`Class: ${cls.title} (${formatTimeSlot(cls.start_time)})`}
                      >
                        <Clock size={9} color={roleColor} style={{ flexShrink: 0 }} />
                        <span
                          style={{
                            fontWeight: 600,
                            whiteSpace: 'nowrap',
                            overflow: 'hidden',
                            textOverflow: 'ellipsis',
                            flex: 1,
                            minWidth: 0,
                          }}
                        >
                          {cls.title}
                        </span>
                        <span style={{ fontSize: '9px', color: 'var(--text-muted)', flexShrink: 0 }}>
                          {formatTimeSlot(cls.start_time)}
                        </span>
                      </div>
                    );
                  })}

                  {/* Clean +N more indicator */}
                  {hiddenCount > 0 && (
                    <div
                      title={allItems.map((i) => i.data.title).join('\n')}
                      style={{
                        fontSize: '10px',
                        fontWeight: 700,
                        color: 'var(--text-muted)',
                        padding: '1px 3px',
                        cursor: 'default',
                        whiteSpace: 'nowrap',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '2px',
                      }}
                    >
                      <span>+{hiddenCount} more...</span>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
