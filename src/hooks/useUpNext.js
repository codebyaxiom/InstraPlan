import { useMemo } from 'react';
import { useAppContext } from './useAppContext.js';
import { getCurrentDayOfWeek, timeToMinutes, formatTimeSlot } from '../lib/dateUtils.js';

const DAY_ORDER = ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'];

export function useUpNext() {
  const { schedule, roles } = useAppContext();

  return useMemo(() => {
    if (!schedule || schedule.length === 0) {
      return null;
    }

    const now = new Date();
    const currentDay = getCurrentDayOfWeek();
    const currentMinutes = now.getHours() * 60 + now.getMinutes();

    // 1. Check classes for TODAY
    const todayClasses = schedule
      .filter((s) => s.day_of_week === currentDay)
      .sort((a, b) => timeToMinutes(a.start_time) - timeToMinutes(b.start_time));

    for (const session of todayClasses) {
      const startMin = timeToMinutes(session.start_time);
      const endMin = timeToMinutes(session.end_time);
      const role = roles.find((r) => r.id === session.role_id);

      // Ongoing right now
      if (currentMinutes >= startMin && currentMinutes < endMin) {
        return {
          session,
          role,
          status: 'ongoing',
          label: 'Happening Now',
          timeDisplay: `${formatTimeSlot(session.start_time)} – ${formatTimeSlot(session.end_time)}`,
          location: session.location,
        };
      }

      // Upcoming later today
      if (currentMinutes < startMin) {
        const minutesUntil = startMin - currentMinutes;
        return {
          session,
          role,
          status: 'upcoming_today',
          label: minutesUntil <= 60 ? `In ${minutesUntil} mins` : 'Up Next Today',
          timeDisplay: formatTimeSlot(session.start_time),
          location: session.location,
        };
      }
    }

    // 2. No more classes today — find the earliest class in subsequent days
    const currentDayIndex = DAY_ORDER.indexOf(currentDay);
    for (let offset = 1; offset < 7; offset++) {
      const nextDayIndex = (currentDayIndex + offset) % 7;
      const nextDay = DAY_ORDER[nextDayIndex];
      const nextDayClasses = schedule
        .filter((s) => s.day_of_week === nextDay)
        .sort((a, b) => timeToMinutes(a.start_time) - timeToMinutes(b.start_time));

      if (nextDayClasses.length > 0) {
        const nextSession = nextDayClasses[0];
        const role = roles.find((r) => r.id === nextSession.role_id);
        const dayLabel = nextDay.charAt(0).toUpperCase() + nextDay.slice(1);

        return {
          session: nextSession,
          role,
          status: 'upcoming_future',
          label: `Next on ${dayLabel}`,
          timeDisplay: `${dayLabel} at ${formatTimeSlot(nextSession.start_time)}`,
          location: nextSession.location,
        };
      }
    }

    return null;
  }, [schedule, roles]);
}

export default useUpNext;
