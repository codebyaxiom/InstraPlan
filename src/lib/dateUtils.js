import {
  format,
  formatDistanceToNow,
  isBefore,
  isToday,
  isTomorrow,
  addDays,
  differenceInDays,
  differenceInMinutes,
  parseISO,
  isValid,
} from 'date-fns';

/**
 * Format a date string or timestamp into human-friendly format
 * e.g. "Aug 20, 2026", "Today", "Tomorrow", "In 3 days", "2 days overdue"
 */
export function formatDueDate(dateString) {
  if (!dateString) return null;
  const date = typeof dateString === 'string' ? parseISO(dateString) : new Date(dateString);
  if (!isValid(date)) return null;

  const now = new Date();

  if (isToday(date)) {
    return { text: 'Today', isUrgent: true, isOverdue: false };
  }
  if (isTomorrow(date)) {
    return { text: 'Tomorrow', isUrgent: true, isOverdue: false };
  }
  if (isBefore(date, now)) {
    const diff = Math.abs(differenceInDays(now, date));
    return {
      text: diff === 0 ? 'Overdue today' : `${diff}d overdue`,
      isUrgent: true,
      isOverdue: true,
    };
  }

  const diffDays = differenceInDays(date, now);
  if (diffDays <= 7) {
    return {
      text: format(date, 'EEE, MMM d'),
      isUrgent: diffDays <= 2,
      isOverdue: false,
    };
  }

  return {
    text: format(date, 'MMM d, yyyy'),
    isUrgent: false,
    isOverdue: false,
  };
}

/**
 * Format standard time e.g., "09:00:00" -> "9:00 AM"
 */
export function formatTimeSlot(timeString) {
  if (!timeString) return '';
  const parts = timeString.split(':');
  if (parts.length < 2) return timeString;
  const hours = parseInt(parts[0], 10);
  const minutes = parts[1];
  const ampm = hours >= 12 ? 'PM' : 'AM';
  const displayHours = hours % 12 || 12;
  return `${displayHours}:${minutes} ${ampm}`;
}

/**
 * Get current day of week as lowercase string (e.g. "monday", "tuesday")
 */
export function getCurrentDayOfWeek() {
  const days = ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'];
  return days[new Date().getDay()];
}

/**
 * Convert time string "HH:MM:SS" or "HH:MM" to total minutes from midnight
 */
export function timeToMinutes(timeString) {
  if (!timeString) return 0;
  const [h, m] = timeString.split(':').map((n) => parseInt(n, 10));
  return (h || 0) * 60 + (m || 0);
}

/**
 * Format total minutes into a human-friendly duration string
 * e.g. 45 -> "45m", 120 -> "2h", 2880 -> "2d", 10080 -> "1w", 43200 -> "1mo"
 */
export function formatDuration(minutes) {
  if (!minutes || minutes <= 0) return null;
  const mins = parseInt(minutes, 10);
  if (isNaN(mins) || mins <= 0) return null;

  if (mins < 60) return `${mins}m`;
  if (mins < 1440) {
    const hours = Math.round((mins / 60) * 10) / 10;
    return `${hours % 1 === 0 ? Math.floor(hours) : hours}h`;
  }
  if (mins < 10080) {
    const days = Math.round((mins / 1440) * 10) / 10;
    return `${days % 1 === 0 ? Math.floor(days) : days}d`;
  }
  if (mins < 43200) {
    const weeks = Math.round((mins / 10080) * 10) / 10;
    return `${weeks % 1 === 0 ? Math.floor(weeks) : weeks}w`;
  }
  const months = Math.round((mins / 43200) * 10) / 10;
  return `${months % 1 === 0 ? Math.floor(months) : months}mo`;
}
