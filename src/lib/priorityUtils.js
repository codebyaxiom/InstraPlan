import { differenceInHours, parseISO, isValid } from 'date-fns';

export const PRIORITY_CONFIG = {
  P1: {
    label: 'Critical',
    color: 'var(--priority-p1)',
    badgeClass: 'badge-p1',
    description: 'Must do today / Overdue',
    weight: 1,
  },
  P2: {
    label: 'High',
    color: 'var(--priority-p2)',
    badgeClass: 'badge-p2',
    description: 'Due this week',
    weight: 2,
  },
  P3: {
    label: 'Medium',
    color: 'var(--priority-p3)',
    badgeClass: 'badge-p3',
    description: 'Due soon / flexible',
    weight: 3,
  },
  P4: {
    label: 'Low',
    color: 'var(--priority-p4)',
    badgeClass: 'badge-p4',
    description: 'Backlog / Someday',
    weight: 4,
  },
};

/**
 * Suggests priority level based on due date proximity
 */
export function suggestPriorityFromDueDate(dueDateString) {
  if (!dueDateString) return 'P3';
  const dueDate = parseISO(dueDateString);
  if (!isValid(dueDate)) return 'P3';

  const hoursRemaining = differenceInHours(dueDate, new Date());

  if (hoursRemaining <= 24) return 'P1';
  if (hoursRemaining <= 72) return 'P2';
  if (hoursRemaining <= 168) return 'P3'; // 7 days
  return 'P4';
}

/**
 * Sort tasks by completion status, priority, and due date
 */
export function sortTasks(tasks) {
  return [...tasks].sort((a, b) => {
    // 1. Completed tasks always go to bottom
    if (a.status === 'completed' && b.status !== 'completed') return 1;
    if (a.status !== 'completed' && b.status === 'completed') return -1;

    // 2. Sort by custom sort_order if present
    if (a.sort_order !== b.sort_order) {
      return (a.sort_order || 0) - (b.sort_order || 0);
    }

    // 3. Sort by priority weight (P1 < P2 < P3 < P4)
    const weightA = PRIORITY_CONFIG[a.priority]?.weight || 3;
    const weightB = PRIORITY_CONFIG[b.priority]?.weight || 3;
    if (weightA !== weightB) return weightA - weightB;

    // 4. Sort by due date (closest first)
    if (a.due_date && b.due_date) {
      return new Date(a.due_date) - new Date(b.due_date);
    }
    if (a.due_date && !b.due_date) return -1;
    if (!a.due_date && b.due_date) return 1;

    return 0;
  });
}
