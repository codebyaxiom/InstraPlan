/**
 * Philippine National Holidays & Administrative Suspension Engine
 * Supports official Republic Act No. 9492 / Proclamations for State Universities & Colleges.
 * Accurately computes fixed and movable Philippine holidays (including National Heroes Day
 * on the last Monday of August, Easter Holy Week, Ninoy Aquino Day, and suspension memos).
 */

/**
 * Computes Gregorian Easter Sunday for a given year.
 */
function getEasterSunday(year) {
  const a = year % 19;
  const b = Math.floor(year / 100);
  const c = year % 100;
  const d = Math.floor(b / 4);
  const e = b % 4;
  const f = Math.floor((b + 8) / 25);
  const g = Math.floor((b - f + 1) / 3);
  const h = (19 * a + b - d - g + 15) % 30;
  const i = Math.floor(c / 4);
  const k = c % 4;
  const l = (32 + 2 * e + 2 * i - h - k) % 7;
  const m = Math.floor((a + 11 * h + 22 * l) / 451);
  const month = Math.floor((h + l - 7 * m + 114) / 31) - 1; // 0-indexed (2 = March, 3 = April)
  const day = ((h + l - 7 * m + 114) % 31) + 1;
  return new Date(year, month, day);
}

/**
 * Computes the day of the month for the last Monday of August (National Heroes Day).
 */
export function getLastMondayOfAugust(year) {
  const lastDay = new Date(year, 7, 31); // August 31
  const dayOfWeek = lastDay.getDay(); // 0 = Sunday, 1 = Monday, ...
  const diff = (dayOfWeek + 6) % 7;
  return 31 - diff;
}

/**
 * Returns an array of official Philippine holidays for a given year and month (0-indexed).
 * @param {number} year - e.g. 2026
 * @param {number} month - 0-indexed (0 = Jan, 7 = Aug, 11 = Dec)
 * @returns {Array<{ day: number, name: string, type: 'regular' | 'special_non_working', description: string }>}
 */
export function getMonthHolidays(year, month) {
  const holidays = [];

  // 1. Fixed Regular Holidays & Special Non-Working Days
  const fixedHolidays = [
    // January (month 0)
    { month: 0, day: 1, name: "New Year's Day", type: 'regular', desc: 'Regular National Holiday' },
    { month: 0, day: 2, name: 'Special Non-Working Day', type: 'special_non_working', desc: 'New Year celebration' },

    // February (month 1)
    { month: 1, day: 25, name: 'EDSA People Power Revolution Anniversary', type: 'special_non_working', desc: 'Special Non-Working Day' },

    // April (month 3)
    { month: 3, day: 9, name: 'Araw ng Kagitingan (Day of Valor)', type: 'regular', desc: 'Regular National Holiday' },

    // May (month 4)
    { month: 4, day: 1, name: 'Labor Day', type: 'regular', desc: 'Regular National Holiday' },

    // June (month 5)
    { month: 5, day: 12, name: 'Philippine Independence Day', type: 'regular', desc: 'Regular National Holiday' },

    // August (month 7)
    { month: 7, day: 21, name: 'Ninoy Aquino Day', type: 'special_non_working', desc: 'Special Non-Working Day' },

    // November (month 10)
    { month: 10, day: 1, name: "All Saints' Day", type: 'special_non_working', desc: 'Special Non-Working Day' },
    { month: 10, day: 2, name: "All Souls' Day", type: 'special_non_working', desc: 'Special Non-Working Day' },
    { month: 10, day: 30, name: 'Bonifacio Day', type: 'regular', desc: 'Regular National Holiday' },

    // December (month 11)
    { month: 11, day: 8, name: 'Feast of the Immaculate Conception of Mary', type: 'special_non_working', desc: 'Special Non-Working Day' },
    { month: 11, day: 24, name: 'Christmas Eve', type: 'special_non_working', desc: 'Special Non-Working Day' },
    { month: 11, day: 25, name: 'Christmas Day', type: 'regular', desc: 'Regular National Holiday' },
    { month: 11, day: 30, name: 'Rizal Day', type: 'regular', desc: 'Regular National Holiday' },
    { month: 11, day: 31, name: 'Last Day of the Year', type: 'special_non_working', desc: 'Special Non-Working Day' },
  ];

  fixedHolidays.forEach((h) => {
    if (h.month === month) {
      holidays.push({
        day: h.day,
        name: h.name,
        type: h.type,
        description: h.desc,
      });
    }
  });

  // 2. Movable National Heroes Day (Last Monday of August)
  if (month === 7) {
    const heroesDay = getLastMondayOfAugust(year);
    // Avoid duplicate if already in list
    if (!holidays.some((h) => h.day === heroesDay)) {
      holidays.push({
        day: heroesDay,
        name: 'National Heroes Day (Araw ng mga Bayani)',
        type: 'regular',
        description: 'Regular National Holiday (Last Monday of August - RA 9492)',
      });
    }
  }

  // 3. Movable Holy Week (Maundy Thursday, Good Friday, Black Saturday)
  const easter = getEasterSunday(year);
  const maundyThursday = new Date(easter);
  maundyThursday.setDate(easter.getDate() - 3);
  const goodFriday = new Date(easter);
  goodFriday.setDate(easter.getDate() - 2);
  const blackSaturday = new Date(easter);
  blackSaturday.setDate(easter.getDate() - 1);

  if (maundyThursday.getMonth() === month) {
    holidays.push({
      day: maundyThursday.getDate(),
      name: 'Maundy Thursday',
      type: 'regular',
      description: 'Regular National Holiday (Holy Week)',
    });
  }
  if (goodFriday.getMonth() === month) {
    holidays.push({
      day: goodFriday.getDate(),
      name: 'Good Friday',
      type: 'regular',
      description: 'Regular National Holiday (Holy Week)',
    });
  }
  if (blackSaturday.getMonth() === month) {
    holidays.push({
      day: blackSaturday.getDate(),
      name: 'Black Saturday',
      type: 'special_non_working',
      description: 'Special Non-Working Day (Holy Week)',
    });
  }

  // Sort by day number
  return holidays.sort((a, b) => a.day - b.day);
}

/**
 * Checks if a specific day of a given year and month is an official Philippine holiday.
 * @returns {object|null}
 */
export function getPhilippineHoliday(year, month, day) {
  const monthHolidays = getMonthHolidays(year, month);
  return monthHolidays.find((h) => h.day === day) || null;
}

/**
 * Checks if a task represents an administrative suspension or special non-working day memo.
 * Detects typhoon suspensions, disaster alerts, executive orders, or local non-working announcements.
 */
export function isSpecialNonWorkingMemoTask(task) {
  if (!task) return false;

  // Direct boolean flags
  if (task.is_holiday || task.is_suspension || task.is_non_working || task.isSuspension) {
    return true;
  }

  const combined = (
    (task.title || '') +
    ' ' +
    (task.description || '') +
    ' ' +
    (task.tags ? task.tags.join(' ') : '')
  ).toLowerCase();

  const suspensionKeywords = [
    'suspension of classes',
    'class suspension',
    'work suspension',
    'classes are suspended',
    'classes suspended',
    'work suspended',
    'typhoon suspension',
    'storm signal',
    'tropical storm',
    'calamity',
    'special non-working',
    'special non working',
    'non-working holiday',
    'regular holiday',
    'walang pasok',
    'adverse weather',
    'inclement weather',
    'presidential proclamation',
    'executive order',
    'memorandum circular',
    'university charter day',
    'foundation day suspension',
    '[suspension]',
    '[holiday]',
    '[non-working]',
  ];

  return suspensionKeywords.some((kw) => combined.includes(kw));
}

/**
 * Extracts suspension or memo authority reference from a task.
 */
export function extractSuspensionReference(task) {
  if (!task) return null;
  const combined = (task.title || '') + ' ' + (task.description || '');

  // Look for bracketed memo or explicit reference
  const match = combined.match(
    /\[(?:memo|order|circular|proclamation|authority):\s*([^\]]+)\]/i
  ) || combined.match(
    /(?:memo(?:randum)?(?:\s+(?:no\.?|circular|order))?|special\s+order|executive\s+order|proclamation)\s+(?:no\.?\s*)?([A-Z0-9\-\.\,\s]{3,35})/i
  );

  return match ? match[0].replace(/^\[|\]$/g, '').trim() : null;
}
