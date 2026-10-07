/**
 * ==============================================================================
 * InstraPlan AI Monthly Accomplishment Report Generator
 * Extracts Instructor tasks & timetable schedule, aggregates by calendar day,
 * and formats into institutional SY 2026-2027 compliant accomplishment reports.
 * ==============================================================================
 */

import { format, getDaysInMonth, getDay, isWeekend } from 'date-fns';
import {
  getPhilippineHoliday,
  isSpecialNonWorkingMemoTask,
  extractSuspensionReference,
} from './philippineHolidays.js';

const DAY_NAMES = ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'];

export const AI_REFINEMENT_STYLES = [
  {
    id: 'simple',
    label: 'Simple & Direct',
    icon: '⚡',
    description: 'Concise, natural, action-first phrasing without wordy fluff (e.g. "Administered quizzes for assigned classes").',
  },
  {
    id: 'formal',
    label: 'Formal Institutional',
    icon: '🏛️',
    description: 'Official university faculty style (CHED / State University standard).',
  },
  {
    id: 'grammar',
    label: 'Fix Grammar & Typos Only',
    icon: '✏️',
    description: 'Fixes spelling and typos while keeping your exact concise words.',
  },
  {
    id: 'detailed',
    label: 'Detailed & Comprehensive',
    icon: '📋',
    description: 'In-depth description detailing deliverables, rubrics, and outcomes.',
  },
];

/**
 * Parses title into Course Description and Section/Year
 * e.g., "Operating Systems - BSCS 2A" -> { description: "Operating Systems", section: "BSCS 2A" }
 * e.g., "CS 59 OPERATING SYSTEM" -> { description: "CS 59 Operating Systems", section: "BSCS 2A" }
 */
export function parseCourseInfo(title = '') {
  if (!title) return { description: 'Class Lecture / Lab', section: 'BSCS' };

  if (title.includes(' - ')) {
    const parts = title.split(' - ');
    return {
      description: parts[0].trim(),
      section: parts.slice(1).join(' - ').trim(),
    };
  }

  if (title.includes('(') && title.includes(')')) {
    const match = title.match(/^(.*?)\((.*?)\)$/);
    if (match) {
      return {
        description: match[1].trim(),
        section: match[2].trim(),
      };
    }
  }

  const upper = title.toUpperCase();
  if (upper.includes('OPERATING SYSTEM') || upper.includes('CS 59') || upper.includes('OS')) {
    return { description: 'CS 59 Operating Systems', section: 'BSCS 2' };
  }
  if (upper.includes('FUNDAMENTALS OF PROGRAMMING') || upper.includes('CC 31') || upper.includes('FOP')) {
    return { description: 'CC 31 Fundamentals of Programming', section: 'BSCS 1' };
  }

  return { description: title.trim(), section: 'BSCS' };
}

/**
 * Format 24hr time string (e.g., "13:00" or "14:30:00") to 12hr format
 */
export function formatTimeRange(startTime, endTime) {
  if (!startTime) return '';
  const formatSingle = (timeStr) => {
    if (!timeStr) return '';
    const parts = timeStr.split(':');
    let h = parseInt(parts[0], 10);
    const m = parts[1] || '00';
    const ampm = h >= 12 ? 'PM' : 'AM';
    h = h % 12 || 12;
    return m === '00' ? `${h} ${ampm}` : `${h}:${m} ${ampm}`;
  };

  const startFormatted = formatSingle(startTime);
  const endFormatted = formatSingle(endTime);

  if (startFormatted && endFormatted) {
    return `${startFormatted} - ${endFormatted}`;
  }
  return startFormatted || endFormatted || '';
}

/**
 * Detects whether a task is an authorized official duty / with memorandum.
 * Checks explicit flags or keyword patterns in title and description.
 */
export function isOfficialMemoTask(task) {
  if (!task) return false;
  if (task.is_official_duty || task.with_memo || task.isOfficialDuty || task.withMemo) {
    return true;
  }
  const text = `${task.title || ''} ${task.description || ''}`.toLowerCase();

  // Memo / administrative patterns
  const memoPatterns = [
    /\bmemo\b/,
    /\bmemorandum\b/,
    /\bspecial\s*order\b/,
    /\bs\.?o\.?\s*#?\d*/,
    /\btravel\s*order\b/,
    /\bt\.?o\.?\s*#?\d*/,
    /\bofficial\s*business\b/,
    /\b\(?ob\)?\b/,
    /\bofficial\s*time\b/,
    /\bofficial\s*duty\b/,
    /\bofficial\s*overtime\b/,
    /\bcommencement\b/,
    /\bconvocation\b/,
    /\bgraduation\b/,
    /\bbaccalaureate\b/,
    /\baccreditation\b/,
    /\bboard\s*exam\b/,
    /\bproctoring\b/,
    /\bweekend\s*duty\b/,
    /\buniversity\s*event\b/,
    /\[memo[^\]]*\]/i,
  ];

  return memoPatterns.some((pattern) => pattern.test(text));
}

/**
 * Extracts memo reference string if present (e.g. "Memo No. 12, s. 2026")
 */
export function extractMemoReference(task) {
  if (!task) return null;
  if (task.memo_ref || task.memoRef) return task.memo_ref || task.memoRef;
  const text = `${task.title || ''} ${task.description || ''}`;
  const match = text.match(/\[(?:memo|so|special order|ref):\s*([^\]]+)\]/i) ||
                text.match(/\b(?:memo(?:randum)?\s*(?:no\.?|#)?\s*[\w\d\-\,\.\s]+)/i) ||
                text.match(/\b(?:special\s*order\s*(?:no\.?|#)?\s*[\w\d\-\,\.\s]+)/i);
  return match ? match[0].replace(/^\[|\]$/g, '').trim() : null;
}

/**
 * Extracts and maps monthly data for the instructor role.
 * Supports flexible weekend filtering (weekdays_and_memo, weekdays_only, all).
 */
export function extractMonthlyData({
  year,
  month, // 0-11
  tasks = [],
  schedule = [],
  roles = [],
  instructorRoleId = null,
  weekendFilterMode = 'weekdays_and_memo', // 'weekdays_and_memo' | 'weekdays_only' | 'all'
}) {
  const daysCount = getDaysInMonth(new Date(year, month, 1));
  const monthName = format(new Date(year, month, 1), 'MMMM');
  const days = [];

  const instructorTasks = tasks.filter((t) => {
    const roleId = t.role_id || t.roleId;
    if (roleId && instructorRoleId && roleId !== instructorRoleId && roleId !== 'role-instructor' && roleId !== 'role-1') {
      const assignedRole = roles?.find((r) => r.id === roleId);
      if (assignedRole && !assignedRole.name?.toLowerCase().includes('instructor')) {
        return false;
      }
    }

    const taskDateStr = t.completed_at || t.due_date || t.created_at;
    if (!taskDateStr) return false;
    const taskDate = new Date(taskDateStr);
    return taskDate.getFullYear() === year && taskDate.getMonth() === month;
  });

  for (let dayNum = 1; dayNum <= daysCount; dayNum++) {
    const currentDate = new Date(year, month, dayNum);
    const isCurrentDayWeekend = isWeekend(currentDate);
    const dayOfWeekIndex = getDay(currentDate);
    const dayOfWeekStr = DAY_NAMES[dayOfWeekIndex];
    const formattedDayOfWeek = format(currentDate, 'EEEE');
    const dateFormatted = `${monthName} ${String(dayNum).padStart(2, '0')}, ${year}`;

    // 1. Check for official Philippine holidays & special non-working days
    const holidayInfo = getPhilippineHoliday(year, month, dayNum);
    const isHoliday = Boolean(holidayInfo);

    // 2. Get tasks completed/due on this day
    const dayTasks = instructorTasks.filter((t) => {
      const taskDateStr = t.completed_at || t.due_date;
      if (!taskDateStr) return false;
      const tDate = new Date(taskDateStr);
      return tDate.getDate() === dayNum;
    });

    // 3. Check for Special Non-Working Day or Class/Work Suspension memo in tasks
    const suspensionTask = dayTasks.find((t) => isSpecialNonWorkingMemoTask(t));
    const isSuspension = Boolean(suspensionTask);
    const suspensionRef = suspensionTask ? extractSuspensionReference(suspensionTask) : null;
    const isNonWorkingDay = isHoliday || isSuspension;
    const nonWorkingName = holidayInfo ? holidayInfo.name : (suspensionTask?.title || 'Special Non-Working Day');

    // 4. Get class schedule slots for this day
    // CRITICAL: Regular classes are NEVER held on official holidays or suspension days!
    const rawDayClasses = schedule
      .filter((s) => {
        const roleId = s.role_id || s.roleId;
        if (roleId && instructorRoleId && roleId !== instructorRoleId && roleId !== 'role-instructor' && roleId !== 'role-1') {
          const assignedRole = roles?.find((r) => r.id === roleId);
          if (assignedRole && !assignedRole.name?.toLowerCase().includes('instructor')) {
            return false;
          }
        }

        const schedDay = (s.day_of_week || s.dayOfWeek || s.day || '').toLowerCase().trim();
        return schedDay === dayOfWeekStr || schedDay === dayOfWeekStr.substring(0, 3);
      })
      .sort((a, b) => (a.start_time || a.startTime || '').localeCompare(b.start_time || b.startTime || ''))
      .map((s) => {
        const course = parseCourseInfo(s.title);
        return {
          time: formatTimeRange(s.start_time || s.startTime, s.end_time || s.endTime),
          codeAndDesc: course.description,
          courseAndYear: course.section,
        };
      });

    // If it is a holiday or suspension day, class lectures are suspended:
    const dayClasses = isNonWorkingDay ? [] : rawDayClasses;

    // 5. Workday, Weekend & Holiday Filtering:
    // Instructors work Monday to Friday.
    // Casual weekend tasks and holidays without official duty memos are excluded by default.
    let tasksToInclude = dayTasks;

    if (isNonWorkingDay) {
      // Find tasks on this holiday that represent authorized duty (excluding the suspension notice itself)
      const authorizedDutyTasks = dayTasks.filter(
        (t) => isOfficialMemoTask(t) && !isSpecialNonWorkingMemoTask(t)
      );

      if (weekendFilterMode === 'weekdays_only') {
        // Strict Monday-to-Friday only: skip holidays and weekends completely
        continue;
      }
      if (weekendFilterMode === 'weekdays_and_memo') {
        // Only include holiday if instructor had an authorized duty memo to work on that day
        if (authorizedDutyTasks.length === 0) {
          continue;
        }
        tasksToInclude = authorizedDutyTasks;
      }
      if (weekendFilterMode === 'all') {
        tasksToInclude = authorizedDutyTasks;
      }
    } else if (isCurrentDayWeekend) {
      if (weekendFilterMode === 'weekdays_only') {
        // Strict Monday-to-Friday only: skip all weekend dates
        continue;
      }
      if (weekendFilterMode === 'weekdays_and_memo') {
        // Include weekend only if there is a scheduled class or an authorized task with a memo/official duty
        const memoTasks = dayTasks.filter((t) => isOfficialMemoTask(t));
        if (dayClasses.length === 0 && memoTasks.length === 0) {
          continue;
        }
        // Only include the authorized memo tasks; omit unofficial/casual tasks
        tasksToInclude = memoTasks;
      }
      if (weekendFilterMode === 'all') {
        if (dayClasses.length === 0 && dayTasks.length === 0) {
          continue;
        }
      }
    }

    const accomplishments = [];

    if (tasksToInclude.length > 0) {
      tasksToInclude.forEach((task) => {
        let category = 'STUDENT DEVELOPMENT';
        const lower = (task.title + ' ' + (task.description || '')).toLowerCase();
        if (
          lower.includes('syllabus') ||
          lower.includes('curriculum') ||
          lower.includes('module') ||
          lower.includes('lesson plan')
        ) {
          category = 'CURRICULUM DEVELOPMENT';
        } else if (
          lower.includes('convocation') ||
          lower.includes('seminar') ||
          lower.includes('training') ||
          lower.includes('meeting') ||
          lower.includes('faculty') ||
          lower.includes('planning') ||
          lower.includes('ipcr') ||
          lower.includes('opcr')
        ) {
          category = 'FACULTY DEVELOPMENT';
        } else if (
          lower.includes('enrollment') ||
          lower.includes('evaluation') ||
          lower.includes('admin') ||
          lower.includes('report')
        ) {
          category = 'ADMINISTRATIVE / OTHER DUTIES';
        }

        const memoRef = extractMemoReference(task);

        accomplishments.push({
          category,
          narrative: task.description ? `${task.title}. ${task.description}` : task.title,
          classes: [],
          isWeekend: isCurrentDayWeekend,
          isHoliday,
          memoRef: memoRef || null,
        });
      });
    }

    if (dayClasses.length > 0) {
      accomplishments.push({
        category: 'STUDENT DEVELOPMENT',
        narrative: 'Conducted lecture and laboratory workshops on the following subjects:',
        classes: dayClasses.map((c) => ({ ...c })),
        isWeekend: isCurrentDayWeekend,
        isHoliday: false,
      });
    }

    if (accomplishments.length === 0 && !isCurrentDayWeekend && !isNonWorkingDay) {
      accomplishments.push({
        category: 'STUDENT DEVELOPMENT',
        narrative: 'Checked student progress and prepared instructional materials for class lectures.',
        classes: [],
        isWeekend: false,
        isHoliday: false,
      });
    } else if (accomplishments.length === 0 && isNonWorkingDay && weekendFilterMode === 'all') {
      accomplishments.push({
        category: 'ADMINISTRATIVE / OTHER DUTIES',
        narrative: `Official Non-Working Holiday: ${nonWorkingName}. No regular classes held.`,
        classes: [],
        isWeekend: isCurrentDayWeekend,
        isHoliday: true,
      });
    }

    // Only add day if it has accomplishments
    if (accomplishments.length > 0) {
      const hasMemo = (isCurrentDayWeekend || isNonWorkingDay) && tasksToInclude.some((t) => isOfficialMemoTask(t));
      days.push({
        id: `day-${year}-${month}-${dayNum}`,
        dayNumber: dayNum,
        dateFormatted,
        dayOfWeek: formattedDayOfWeek,
        isWeekend: isCurrentDayWeekend,
        isHoliday,
        holidayName: holidayInfo?.name || null,
        holidayType: holidayInfo?.type || null,
        isSuspension,
        suspensionRef,
        nonWorkingName: isNonWorkingDay ? nonWorkingName : null,
        hasMemo,
        accomplishments,
        remarks: isNonWorkingDay && !hasMemo ? (holidayInfo ? holidayInfo.name : 'Special Non-Working') : 'Accomplished',
      });
    }
  }

  return days;
}

/**
 * Built-in Smart Academic Enhancer (Offline Fallback)
 */
export function enhanceReportOffline(daysData, styleMode = 'simple') {
  return daysData.map((day) => ({
    ...day,
    accomplishments: (day.accomplishments || []).map((acc) => {
      let narrative = acc.narrative || '';
      const lower = narrative.toLowerCase();

      if (styleMode === 'simple') {
        if (lower.includes('quiz') || lower.includes('quizes')) {
          narrative = 'Administered and checked quizzes for assigned classes.';
        } else if (lower.includes('google classroom')) {
          narrative = 'Checked student Google Classroom submissions and updated records.';
        } else if (lower.includes('syllabus')) {
          narrative = 'Conducted syllabus orientation and course overview.';
        } else if (lower.includes('convocation')) {
          narrative = 'Attended morning faculty convocation.';
        } else if (lower.includes('ipcr') || lower.includes('opcr')) {
          narrative = 'Organized and prepared MOVs for IPCR.';
        } else if (lower.includes('exam') || lower.includes('grading') || lower.includes('grades')) {
          narrative = 'Evaluated exam papers and recorded preliminary grades.';
        }
      } else if (styleMode === 'formal') {
        if (lower.includes('quiz') || lower.includes('quizes')) {
          narrative = 'Administered formative quizzes and recorded student assessment results.';
        } else if (lower.includes('google classroom')) {
          narrative = 'Evaluated and recorded students\' Google Classroom activities on subject master records.';
        } else if (lower.includes('syllabus')) {
          narrative = 'Facilitated subject syllabus alignment and course guidelines orientation.';
        } else if (lower.includes('convocation')) {
          narrative = 'Attended the institutional morning convocation and faculty briefing.';
        } else if (lower.includes('ipcr') || lower.includes('opcr')) {
          narrative = 'Prepared, finalized, and organized Means of Verification (MOVs) for Individual Performance Commitment and Review (IPCR).';
        } else if (lower.includes('exam') || lower.includes('grades')) {
          narrative = 'Evaluated examination papers and recorded preliminary scores on subject sheets.';
        }
      }

      return {
        ...acc,
        narrative,
        classes: (acc.classes || []).map((c) => ({ ...c })),
      };
    }),
  }));
}

/**
 * Smart Natural Language Grammar & Text Polisher (Offline Engine)
 */
function smartOfflineGrammarPolish(text, mode = 'simple', customInstruction = '') {
  if (!text) return '';
  let raw = text.trim();

  // 1. Clean bullet prefixes, quotes, and leading personal pronouns
  let s = raw
    .replace(/^[•\-\*\s]+/, '')
    .replace(/^["']|["']$/g, '')
    .trim();

  // Strip leading "i ", "we ", "i have ", "we have ", "i am ", "i just "
  s = s.replace(/^(i\s+have\s+|we\s+have\s+|i\s+am\s+|we\s+are\s+|i\s+just\s+|we\s+just\s+|i\s+|we\s+)/i, '');

  // 2. Acronyms, typos, and term normalizations
  const replacements = [
    [/\bgoogleclassroom\b/gi, 'Google Classroom'],
    [/\bgoogle classroom\b/gi, 'Google Classroom'],
    [/\bmsteams\b/gi, 'Microsoft Teams'],
    [/\bms teams\b/gi, 'Microsoft Teams'],
    [/\bquizes\b/gi, 'quizzes'],
    [/\bquizs\b/gi, 'quizzes'],
    [/\baugost\b/gi, 'August'],
    [/\bdiscusion\b/gi, 'discussion'],
    [/\bdiscus\b/gi, 'discuss'],
    [/\bdiscused\b/gi, 'discussed'],
    [/\brecieve\b/gi, 'receive'],
    [/\bshedule\b/gi, 'schedule'],
    [/\basignment\b/gi, 'assignment'],
    [/\basignments\b/gi, 'assignments'],
    [/\bsubmision\b/gi, 'submission'],
    [/\bsubmisions\b/gi, 'submissions'],
    [/\blaboratori\b/gi, 'laboratory'],
    [/\bevaluat\b/gi, 'evaluate'],
    [/\bmidterms\b/gi, 'midterm examinations'],
    [/\bprelims\b/gi, 'preliminary examinations'],
    [/\bfinals\b/gi, 'final examinations'],
    [/\btroubleshoting\b/gi, 'troubleshooting'],
    [/\btrouble shooting\b/gi, 'troubleshooting'],
    [/\bturn over\b/gi, 'turnover'],
    [/\bturn-over\b/gi, 'turnover'],
    [/\bflag ceremony\b/gi, 'flag raising ceremony'],
    [/\bflag-raising\b/gi, 'flag raising'],
    [/\bipcr cleaning\b/gi, 'IPCR files and MOVs organization'],
    [/\bipcr\b/gi, 'IPCR'],
    [/\bopcr\b/gi, 'OPCR'],
    [/\bmovs\b/gi, 'MOVs'],
    [/\bmov\b/gi, 'MOV'],
    [/\bcs59\b/gi, 'CS 59'],
    [/\bcc31\b/gi, 'CC 31'],
    [/\bos\b/gi, 'Operating Systems'],
    [/\bfop\b/gi, 'Fundamentals of Programming'],
    [/\bbscs\b/gi, 'BSCS'],
    [/\bqsu\b/gi, 'QSU'],
    [/\bcitcs\b/gi, 'CITCS'],
  ];

  replacements.forEach(([rgx, rep]) => {
    s = s.replace(rgx, rep);
  });

  // Preposition & grammatical glue fixes
  s = s.replace(/\bparticipated\s+the\b/gi, 'participated in the');
  s = s.replace(/\bparticipate\s+the\b/gi, 'participate in the');
  s = s.replace(/\battend\s+and\s+participated\b/gi, 'attended and participated');
  s = s.replace(/\battend\s+and\s+participate\b/gi, 'attended and participated');
  s = s.replace(/\ban\s+online\s+classes\b/gi, 'online classes');
  s = s.replace(/\ba\s+online\s+classes\b/gi, 'online classes');
  s = s.replace(/\ba\s+classes\b/gi, 'classes');
  s = s.replace(/\ban\s+quizzes\b/gi, 'quizzes');
  s = s.replace(/\ban\s+lectures\b/gi, 'lectures');
  s = s.replace(/\bon the following subject\b/gi, 'for assigned class sections');
  s = s.replace(/\bon the following subjects\b/gi, 'for assigned class sections');
  s = s.replace(/\s+/g, ' ').trim();

  // Mode: 'grammar' - Just fix grammar, spelling, and sentence case
  if (mode === 'grammar') {
    if (s.length > 0) {
      s = s.charAt(0).toUpperCase() + s.slice(1);
      s = s.replace(/^Attend\b/, 'Attended');
      s = s.replace(/^Participate\b/, 'Participated');
      s = s.replace(/^Conduct\b/, 'Conducted');
      s = s.replace(/^Prepare\b/, 'Prepared');
      s = s.replace(/^Check\b/, 'Checked');
      s = s.replace(/^Administer\b/, 'Administered');
      if (!s.endsWith('.')) s += '.';
    }
    return s;
  }

  const lower = s.toLowerCase();
  let result = s;

  // 3. SEMANTIC DOMAIN RECOGNITION

  // Domain A: Flag raising / Turnover / Ceremonies / University Assemblies
  if (lower.includes('flag') || lower.includes('turnover') || lower.includes('ceremony') || lower.includes('convocation')) {
    const hasFlag = lower.includes('flag');
    const hasTurnover = lower.includes('turnover');

    let eventDesc = 'flag raising and turnover ceremony';
    if (hasFlag && hasTurnover) {
      eventDesc = 'flag raising and turnover ceremony';
    } else if (hasFlag) {
      eventDesc = 'flag raising ceremony';
    } else if (hasTurnover) {
      eventDesc = 'turnover ceremony';
    } else if (lower.includes('convocation')) {
      eventDesc = 'university convocation ceremony';
    }

    if (mode === 'shorten') {
      result = `Attended ${eventDesc}`;
    } else if (mode === 'formal') {
      result = `Attended and actively participated in the official institutional ${eventDesc}`;
    } else {
      result = `Attended and participated in the institutional ${eventDesc}`;
    }
  }

  // Domain B: Meetings / Conferences / Assemblies
  else if (lower.includes('meeting') || lower.includes('assembly') || lower.includes('conference')) {
    let meetingType = 'departmental faculty meeting';
    if (lower.includes('dean')) meetingType = 'faculty meeting with the College Dean';
    else if (lower.includes('department') || lower.includes('dept')) meetingType = 'departmental faculty meeting';
    else if (lower.includes('curriculum')) meetingType = 'curriculum review meeting';

    if (mode === 'shorten') {
      result = `Attended ${meetingType}`;
    } else if (mode === 'formal') {
      result = `Participated in the official ${meetingType}`;
    } else {
      result = `Attended ${meetingType}`;
    }
  }

  // Domain C: IPCR / OPCR / MOVs / Administrative Organizing
  else if (lower.includes('ipcr') || lower.includes('opcr') || lower.includes('mov') || lower.includes('cleaning of files')) {
    let focus = 'IPCR documentation';
    if (lower.includes('pamphlet') || lower.includes('troubleshooting')) {
      focus = 'instructional pamphlet on basic computer troubleshooting for IPCR';
    } else if (lower.includes('mov')) {
      focus = 'Means of Verification (MOVs) for IPCR';
    }

    if (lower.includes('pamphlet') || lower.includes('brochure') || lower.includes('module')) {
      if (mode === 'shorten') result = 'Prepared IPCR computer troubleshooting pamphlet';
      else if (mode === 'formal') result = `Developed and finalized ${focus}`;
      else result = `Prepared ${focus}`;
    } else {
      if (mode === 'shorten') result = 'Organized files and IPCR MOVs';
      else if (mode === 'formal') result = 'Systematically compiled and organized Means of Verification (MOVs) for institutional IPCR documentation';
      else result = 'Organized files and finalized Means of Verification (MOVs) for IPCR';
    }
  }

  // Domain D: Examinations / Quizzes / Assessments / Prelims / Finals
  else if (lower.includes('quiz') || lower.includes('exam') || lower.includes('test') || lower.includes('grading') || lower.includes('grade')) {
    const isGrading = lower.includes('grade') || lower.includes('grading') || lower.includes('record') || lower.includes('check');
    let subject = '';
    if (lower.includes('cs 59')) subject = ' for CS 59 Operating Systems';
    else if (lower.includes('cc 31')) subject = ' for CC 31 Fundamentals of Programming';

    if (isGrading) {
      if (mode === 'shorten') result = `Recorded student grades${subject}`;
      else if (mode === 'formal') result = `Evaluated examination outputs and officially recorded preliminary grades${subject}`;
      else result = `Evaluated student deliverables and recorded preliminary scores${subject}`;
    } else {
      const examName = lower.includes('quiz') ? 'formative quizzes' : 'preliminary examinations';
      if (mode === 'shorten') result = `Administered ${examName}${subject}`;
      else if (mode === 'formal') result = `Facilitated and administered official ${examName}${subject}`;
      else result = `Administered ${examName}${subject}`;
    }
  }

  // Domain E: Teaching / Lecture / Presentation / Syllabus / Classroom
  else if (lower.includes('lecture') || lower.includes('teach') || lower.includes('presentation') || lower.includes('syllabus') || lower.includes('class') || lower.includes('online class')) {
    let topicOrSubject = '';
    if (lower.includes('cs 59')) topicOrSubject = 'CS 59 Operating Systems';
    else if (lower.includes('cc 31')) topicOrSubject = 'CC 31 Fundamentals of Programming';

    if (lower.includes('syllabus')) {
      if (mode === 'shorten') result = 'Conducted syllabus orientation';
      else if (mode === 'formal') result = 'Facilitated subject syllabus alignment and instructional course overview';
      else result = 'Conducted syllabus orientation and course overview for students';
    } else if (lower.includes('presentation') || lower.includes('slides')) {
      if (mode === 'shorten') result = `Prepared ${topicOrSubject || 'lecture'} presentation slides`;
      else if (mode === 'formal') result = `Developed instructional presentation materials and slide decks for ${topicOrSubject || 'assigned courses'}`;
      else result = `Prepared lecture presentation for ${topicOrSubject || 'assigned courses'}`;
    } else if (lower.includes('online class') || lower.includes('google classroom')) {
      if (mode === 'shorten') result = 'Conducted online classes via Google Classroom';
      else if (mode === 'formal') result = 'Facilitated synchronous and asynchronous instructional classes using Google Classroom';
      else result = 'Conducted online lecture sessions via Google Classroom for assigned class sections';
    } else {
      if (mode === 'shorten') result = `Conducted lecture on ${topicOrSubject || 'assigned subjects'}`;
      else if (mode === 'formal') result = `Facilitated instructional lecture sessions on ${topicOrSubject || 'assigned subjects'}`;
      else result = `Conducted lecture and discussion on ${topicOrSubject || 'assigned subjects'}`;
    }
  }

  // Domain F: General fallback (cleanly normalizes verbs without doubling)
  else {
    let cleanFallback = s;
    cleanFallback = cleanFallback.replace(/^(i\s+|we\s+)?(made|created|prepare|prepared|make)\s+/i, 'Prepared ');
    cleanFallback = cleanFallback.replace(/^(i\s+|we\s+)?(check|checked|checking)\s+/i, 'Checked ');
    cleanFallback = cleanFallback.replace(/^(i\s+|we\s+)?(clean|cleaned|cleaning)\s+/i, 'Organized ');
    cleanFallback = cleanFallback.replace(/^(i\s+|we\s+)?(teach|taught|teaching|conduct|conducted)\s+/i, 'Conducted ');

    if (!/^(Attended|Conducted|Prepared|Facilitated|Administered|Evaluated|Organized|Developed|Coordinated|Checked|Presented)\b/i.test(cleanFallback)) {
      cleanFallback = `Conducted ${cleanFallback.charAt(0).toLowerCase() + cleanFallback.slice(1)}`;
    }
    result = cleanFallback;
  }

  if (customInstruction) {
    result = `${result} (${customInstruction})`;
  }

  result = result.trim();
  if (result.length > 0) {
    result = result.charAt(0).toUpperCase() + result.slice(1);
    if (!result.endsWith('.')) result += '.';
  }

  return result;
}

let CACHED_WORKING_MODEL = null;

/**
 * Single Narrative Refiner (Grammarly Style)
 * Rewrites a single accomplishment string with instant feedback
 */
export async function refineSingleNarrative({
  narrative,
  category = 'STUDENT DEVELOPMENT',
  styleMode = 'simple',
  customInstruction = '',
  apiKey = '',
  signal = null,
}) {
  if (signal?.aborted) return narrative;

  const rawKey =
    apiKey ||
    (typeof import.meta !== 'undefined' && import.meta.env?.VITE_GEMINI_API_KEY) ||
    '';
  const finalApiKey = rawKey.trim();

  let styleDirective = 'Rewrite to be concise, natural, and direct (under 15 words). Avoid corporate fluff.';
  if (styleMode === 'formal') {
    styleDirective = 'Use formal Philippine higher-education faculty style (CHED standard).';
  } else if (styleMode === 'grammar') {
    styleDirective = 'Fix spelling, punctuation, typos, and grammar ONLY. Keep the exact user phrasing simple and natural.';
  } else if (styleMode === 'detailed') {
    styleDirective = 'Provide a comprehensive academic description with deliverables and outcomes.';
  } else if (styleMode === 'shorten') {
    styleDirective = 'Shorten into a very brief, punchy action bullet point under 8 words.';
  }

  if (customInstruction) {
    styleDirective += ` User instruction: ${customInstruction}`;
  }

  // If no Cloud API Key, use smart offline natural language engine
  if (!finalApiKey) {
    return smartOfflineGrammarPolish(narrative, styleMode, customInstruction);
  }

  const prompt = `
You are an expert academic writing assistant for university faculty accomplishment reports (Philippine Higher Education / State University standard).
Your task is to refine and rewrite a single faculty accomplishment bullet point to be grammatically flawless, natural, and professional.

Faculty Category: ${category}
User Draft: "${narrative}"
Target Style: ${styleDirective}

Rules:
1. Do NOT add fabricated subjects, class times, or topics that the user did not mention.
2. If the user mentions attending a ceremony, flag raising, meeting, or turnover, output a clean attendance sentence (e.g. "Attended and participated in the institutional flag raising and turnover ceremony.").
3. Eliminate informal filler, fix typos ("turn over" -> "turnover", "quizes" -> "quizzes"), fix preposition agreement ("participated the" -> "participated in the"), and ensure proper past-tense academic phrasing.
4. Return ONLY the final polished sentence without quotation marks, bullet symbols, markdown, or commentary.
`;

  let candidateModels = [
    { model: 'gemini-1.5-flash', ver: 'v1beta' },
    { model: 'gemini-2.0-flash', ver: 'v1beta' },
    { model: 'gemini-1.5-pro', ver: 'v1beta' },
  ];

  if (CACHED_WORKING_MODEL) {
    candidateModels = [CACHED_WORKING_MODEL, ...candidateModels];
  }

  for (const item of candidateModels) {
    if (signal?.aborted) return narrative;

    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 2000);

      // Listen to external parent abort signal
      if (signal) {
        signal.addEventListener('abort', () => controller.abort(), { once: true });
      }

      const response = await fetch(
        `https://generativelanguage.googleapis.com/${item.ver}/models/${item.model}:generateContent?key=${encodeURIComponent(
          finalApiKey
        )}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            contents: [{ parts: [{ text: prompt }] }],
            generationConfig: { temperature: 0.2, maxOutputTokens: 100 },
          }),
          signal: controller.signal,
        }
      );

      clearTimeout(timeoutId);

      if (response.status === 400 || response.status === 401 || response.status === 403) {
        // Invalid or unauthorized API key - immediately fallback to smart offline engine without lag
        break;
      }

      if (response.ok) {
        const data = await response.json();
        const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;
        if (text) {
          const cleaned = text.trim().replace(/^["']|["']$/g, '').trim();
          if (cleaned.length > 0) {
            CACHED_WORKING_MODEL = item;
            return cleaned;
          }
        }
      }
    } catch (err) {
      if (signal?.aborted) return narrative;
      // Proceed to next candidate or fallback
    }
  }

  if (signal?.aborted) return narrative;

  // Instant fallback to smart offline cleaner if API key is invalid, offline, or timed out
  return smartOfflineGrammarPolish(narrative, styleMode, customInstruction);
}

/**
 * Full Report Google Gemini AI Synthesizer with Tone/Style Controls
 */
export async function synthesizeReportWithAI({
  daysData,
  facultyProfile,
  periodCovered,
  styleMode = 'simple',
  apiKey,
}) {
  const rawKey =
    apiKey ||
    facultyProfile.geminiApiKey ||
    (typeof import.meta !== 'undefined' && import.meta.env?.VITE_GEMINI_API_KEY) ||
    '';
  const finalApiKey = rawKey.trim();

  if (!finalApiKey) {
    return {
      success: true,
      mode: 'offline',
      data: enhanceReportOffline(daysData, styleMode),
      message: `Refined using Built-in Engine (${AI_REFINEMENT_STYLES.find((s) => s.id === styleMode)?.label || 'Simple'}).`,
    };
  }

  let styleGuidance = 'Keep narrative bullet points concise, natural, and direct (under 15 words). Avoid overly complicated or robotic buzzwords (e.g. use "Administered quizzes for assigned classes." rather than "Designed, administered, and evaluated formative quizzes to assess...").';

  if (styleMode === 'formal') {
    styleGuidance = 'Use formal Philippine higher-education faculty style (CHED standard) with clear action verbs.';
  } else if (styleMode === 'grammar') {
    styleGuidance = 'Only fix spelling, typos, and grammar mistakes. Do NOT inflate or overcomplicate the sentences.';
  } else if (styleMode === 'detailed') {
    styleGuidance = 'Provide comprehensive academic narratives detailing subject materials, methodologies, and student deliverables.';
  }

  const prompt = `
You are an academic writing assistant for a university computer science department.
Your task is to refine and polish the monthly accomplishment report data based on the requested tone.

Faculty: ${facultyProfile.facultyName} (${facultyProfile.designation})
Department: ${facultyProfile.department}
Period Covered: ${periodCovered}
Tone / Style Rule: ${styleGuidance}

Here is the raw extracted schedule and task data by day in JSON format:
${JSON.stringify(daysData, null, 2)}

Instructions:
1. Preserve every single day record, the exact date, dayOfWeek, and all class tables (do not modify class times, subject codes, or year levels).
2. Refine the narrative bullet points following the Style Rule strictly.
3. Ensure categories are accurately assigned: "STUDENT DEVELOPMENT", "FACULTY DEVELOPMENT", "CURRICULUM DEVELOPMENT", or "ADMINISTRATIVE / OTHER DUTIES".
4. Return ONLY a valid JSON array matching the exact same schema structure as the input daysData array. Do NOT wrap in markdown backticks or commentary.
`;

  let candidateModels = [
    { model: 'gemini-1.5-flash-latest', ver: 'v1beta' },
    { model: 'gemini-1.5-flash', ver: 'v1' },
    { model: 'gemini-2.0-flash', ver: 'v1beta' },
    { model: 'gemini-1.5-pro-latest', ver: 'v1beta' },
    { model: 'gemini-1.5-pro', ver: 'v1' },
    { model: 'gemini-pro', ver: 'v1' },
  ];

  try {
    const modelListRes = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models?key=${encodeURIComponent(finalApiKey)}`
    );
    if (modelListRes.ok) {
      const modelListData = await modelListRes.json();
      const availableNames = (modelListData.models || [])
        .filter((m) => {
          const name = (m.name || '').toLowerCase();
          const isSupported = m.supportedGenerationMethods?.includes('generateContent');
          const isNonText =
            name.includes('tts') ||
            name.includes('audio') ||
            name.includes('image') ||
            name.includes('embed') ||
            name.includes('2.5');
          return isSupported && !isNonText;
        })
        .map((m) => m.name.replace('models/', ''));

      if (availableNames.length > 0) {
        const bestDiscovered = availableNames
          .filter((n) => n.includes('flash') || n.includes('pro'))
          .map((name) => ({ model: name, ver: 'v1beta' }));
        if (bestDiscovered.length > 0) {
          candidateModels = [...bestDiscovered, ...candidateModels];
        }
      }
    }
  } catch (discErr) {
    console.log('Model discovery note:', discErr.message);
  }

  let lastError = null;

  for (const { model, ver } of candidateModels) {
    try {
      const response = await fetch(
        `https://generativelanguage.googleapis.com/${ver}/models/${model}:generateContent?key=${encodeURIComponent(
          finalApiKey
        )}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            contents: [{ parts: [{ text: prompt }] }],
            generationConfig: {
              temperature: 0.2,
              responseMimeType: 'application/json',
            },
          }),
        }
      );

      if (!response.ok) {
        const errJson = await response.json().catch(() => ({}));
        const errMsg = errJson?.error?.message || `HTTP ${response.status}`;
        lastError = new Error(errMsg);
        continue;
      }

      const data = await response.json();
      const candidateText = data?.candidates?.[0]?.content?.parts?.[0]?.text;
      if (!candidateText) continue;

      const cleanedText = candidateText.replace(/^```json\s*/i, '').replace(/\s*```$/i, '').trim();
      const parsedData = JSON.parse(cleanedText);

      if (Array.isArray(parsedData) && parsedData.length > 0) {
        const styleLabel = AI_REFINEMENT_STYLES.find((s) => s.id === styleMode)?.label || 'Simple';
        return {
          success: true,
          mode: 'gemini',
          data: parsedData,
          message: `Refined with Google Gemini (${styleLabel})!`,
        };
      }
    } catch (err) {
      lastError = err;
    }
  }

  console.warn('Gemini API synthesis failed, applying built-in academic enhancer:', lastError?.message);
  return {
    success: true,
    mode: 'fallback',
    data: enhanceReportOffline(daysData, styleMode),
    message: `Report refined in ${AI_REFINEMENT_STYLES.find((s) => s.id === styleMode)?.label || 'Simple'} style!`,
  };
}
