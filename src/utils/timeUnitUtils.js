/**
 * Helper to convert total minutes into { value, unit }
 */
export function minutesToUnit(mins) {
  if (!mins || mins <= 0) return { value: '', unit: 'hours' };
  if (mins % 43200 === 0 && mins >= 43200) return { value: mins / 43200, unit: 'months' };
  if (mins % 10080 === 0 && mins >= 10080) return { value: mins / 10080, unit: 'weeks' };
  if (mins % 1440 === 0 && mins >= 1440) return { value: mins / 1440, unit: 'days' };
  if (mins % 60 === 0 && mins >= 60) return { value: mins / 60, unit: 'hours' };
  return { value: mins, unit: 'minutes' };
}

/**
 * Helper to convert { value, unit } into total minutes
 */
export function unitToMinutes(value, unit) {
  const num = parseFloat(value);
  if (isNaN(num) || num <= 0) return 0;

  switch (unit) {
    case 'minutes':
      return Math.round(num);
    case 'hours':
      return Math.round(num * 60);
    case 'days':
      return Math.round(num * 1440);
    case 'weeks':
      return Math.round(num * 10080);
    case 'months':
      return Math.round(num * 43200);
    default:
      return Math.round(num);
  }
}
