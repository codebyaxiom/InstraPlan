/**
 * ==============================================================================
 * InstraPlan AI Monthly Accomplishment Report Generator
 * Extracts Instructor tasks & timetable schedule, aggregates by calendar day,
 * and formats into institutional SY 2026-2027 compliant accomplishment reports.
 * ==============================================================================
 */

import { format, getDaysInMonth, getDay, isWeekend } from 'date-fns';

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
 * Extracts and maps monthly data for the instructor role.
 */
export function extractMonthlyData({
  year,
  month, // 0-11
  tasks = [],
  schedule = [],
  roles = [],
  instructorRoleId = null,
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
    const dayOfWeekIndex = getDay(currentDate);
    const dayOfWeekStr = DAY_NAMES[dayOfWeekIndex];
    const formattedDayOfWeek = format(currentDate, 'EEEE');
    const dateFormatted = `${monthName} ${String(dayNum).padStart(2, '0')}, ${year}`;

    // 1. Get class schedule slots for this day
    const dayClasses = schedule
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

    // 2. Get tasks completed on this day
    const dayTasks = instructorTasks.filter((t) => {
      const taskDateStr = t.completed_at || t.due_date;
      if (!taskDateStr) return false;
      const tDate = new Date(taskDateStr);
      return tDate.getDate() === dayNum;
    });

    if (isWeekend(currentDate) && dayClasses.length === 0 && dayTasks.length === 0) {
      continue;
    }

    const accomplishments = [];

    if (dayTasks.length > 0) {
      dayTasks.forEach((task) => {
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

        accomplishments.push({
          category,
          narrative: task.description ? `${task.title}. ${task.description}` : task.title,
          classes: [],
        });
      });
    }

    if (dayClasses.length > 0) {
      accomplishments.push({
        category: 'STUDENT DEVELOPMENT',
        narrative: 'Conducted lecture and laboratory workshops on the following subjects:',
        classes: dayClasses.map((c) => ({ ...c })),
      });
    }

    if (accomplishments.length === 0 && !isWeekend(currentDate)) {
      accomplishments.push({
        category: 'STUDENT DEVELOPMENT',
        narrative: 'Checked student progress and prepared instructional materials for class lectures.',
        classes: [],
      });
    }

    days.push({
      id: `day-${year}-${month}-${dayNum}`,
      dayNumber: dayNum,
      dateFormatted,
      dayOfWeek: formattedDayOfWeek,
      accomplishments,
      remarks: 'Accomplished',
    });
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
  let cleaned = text.trim();

  // 1. Common spelling & typo fixes
  cleaned = cleaned.replace(/\bi\b/g, 'I');
  cleaned = cleaned.replace(/\bi'm\b/gi, "I'm");
  cleaned = cleaned.replace(/\bgoogleclassroom\b/gi, 'Google Classroom');
  cleaned = cleaned.replace(/\bgoogle classroom\b/gi, 'Google Classroom');
  cleaned = cleaned.replace(/\bmsteams\b/gi, 'Microsoft Teams');
  cleaned = cleaned.replace(/\bms teams\b/gi, 'Microsoft Teams');
  cleaned = cleaned.replace(/\bquizes\b/gi, 'quizzes');
  cleaned = cleaned.replace(/\bquizs\b/gi, 'quizzes');
  cleaned = cleaned.replace(/\baugost\b/gi, 'August');
  cleaned = cleaned.replace(/\bdiscusion\b/gi, 'discussion');
  cleaned = cleaned.replace(/\bdiscus\b/gi, 'discuss');
  cleaned = cleaned.replace(/\brecieve\b/gi, 'receive');
  cleaned = cleaned.replace(/\bshedule\b/gi, 'schedule');
  cleaned = cleaned.replace(/\basignment\b/gi, 'assignment');
  cleaned = cleaned.replace(/\basignments\b/gi, 'assignments');
  cleaned = cleaned.replace(/\bsubmision\b/gi, 'submission');
  cleaned = cleaned.replace(/\bsubmisions\b/gi, 'submissions');
  cleaned = cleaned.replace(/\blaboratori\b/gi, 'laboratory');
  cleaned = cleaned.replace(/\bevaluat\b/gi, 'evaluate');
  cleaned = cleaned.replace(/\bmidterms\b/gi, 'midterm exams');
  cleaned = cleaned.replace(/\bprelims\b/gi, 'prelim exams');
  cleaned = cleaned.replace(/\bfinals\b/gi, 'final exams');

  // 2. Grammar / Article agreement fixes (e.g. "an online classes" -> "online classes")
  cleaned = cleaned.replace(/\ban\s+online\s+classes\b/gi, 'online classes');
  cleaned = cleaned.replace(/\ba\s+online\s+classes\b/gi, 'online classes');
  cleaned = cleaned.replace(/\ba\s+classes\b/gi, 'classes');
  cleaned = cleaned.replace(/\ban\s+quizzes\b/gi, 'quizzes');
  cleaned = cleaned.replace(/\ban\s+lectures\b/gi, 'lectures');
  cleaned = cleaned.replace(/\bon the following subject\b/gi, 'for assigned class sections');
  cleaned = cleaned.replace(/\bon the following subjects\b/gi, 'for assigned class sections');
  cleaned = cleaned.replace(/\s+/g, ' ');

  // Capitalize sentence start
  if (cleaned.length > 0) {
    cleaned = cleaned.charAt(0).toUpperCase() + cleaned.slice(1);
  }

  // 3. Mode-specific transformations
  const lower = cleaned.toLowerCase();

  if (mode === 'grammar') {
    // Keep sentence as close to user input as possible with perfect grammar
    return cleaned.endsWith('.') ? cleaned : `${cleaned}.`;
  }

  if (mode === 'simple') {
    if (lower.includes('online class') || lower.includes('google classroom')) {
      return 'Conducted online lecture sessions via Google Classroom for assigned class sections.';
    }
    if (lower.includes('quiz') || lower.includes('quizes')) {
      return 'Conducted lecture sessions and administered quizzes for assigned classes.';
    }
    if (lower.includes('google classroom') || lower.includes('submission')) {
      return 'Checked student Google Classroom submissions and updated subject records.';
    }
    if (lower.includes('syllabus')) {
      return 'Conducted syllabus orientation and course overview for students.';
    }
    if (lower.includes('ipcr') || lower.includes('opcr')) {
      return 'Organized and finalized Means of Verification (MOVs) for IPCR documentation.';
    }
    if (lower.includes('exam') || lower.includes('grading') || lower.includes('grade')) {
      return 'Evaluated student examination deliverables and recorded preliminary scores.';
    }
    return cleaned.endsWith('.') ? cleaned : `${cleaned}.`;
  }

  if (mode === 'formal') {
    if (lower.includes('online class') || lower.includes('google classroom')) {
      return 'Facilitated synchronous and asynchronous online instructional classes using Google Classroom.';
    }
    if (lower.includes('quiz') || lower.includes('quizes')) {
      return 'Facilitated instructional lectures and administered formative quizzes to evaluate student academic comprehension.';
    }
    if (lower.includes('syllabus')) {
      return 'Facilitated subject syllabus alignment and instructional orientation for assigned class sections.';
    }
    return cleaned.endsWith('.') ? cleaned : `${cleaned}.`;
  }

  if (mode === 'shorten') {
    if (lower.includes('online class') || lower.includes('google classroom')) {
      return 'Conducted online classes via Google Classroom.';
    }
    if (lower.includes('quiz')) {
      return 'Conducted lectures and class quizzes.';
    }
    return cleaned.replace(/Conducted lecture and laboratory workshops on the following subjects:\s*/i, '').trim();
  }

  if (customInstruction) {
    return `${cleaned} (${customInstruction})`;
  }

  return cleaned.endsWith('.') ? cleaned : `${cleaned}.`;
}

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
}) {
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
You are a writing assistant for university faculty accomplishment reports.
Rewrite this accomplishment narrative based on the style requirement:

Category: ${category}
Original Input: "${narrative}"
Style Requirement: ${styleDirective}

Return ONLY the rewritten sentence as plain text without quotes, markdown, or commentary.
`;

  let candidateModels = [
    { model: 'gemini-1.5-flash-latest', ver: 'v1beta' },
    { model: 'gemini-1.5-flash', ver: 'v1' },
    { model: 'gemini-2.0-flash', ver: 'v1beta' },
    { model: 'gemini-1.5-pro-latest', ver: 'v1beta' },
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
    console.log('Single refiner model discovery note:', discErr.message);
  }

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
            generationConfig: { temperature: 0.2, maxOutputTokens: 100 },
          }),
        }
      );

      if (response.ok) {
        const data = await response.json();
        const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;
        if (text) {
          const cleaned = text.trim().replace(/^["']|["']$/g, '').trim();
          if (cleaned.length > 0) {
            return cleaned;
          }
        }
      }
    } catch {
      // Try next candidate
    }
  }

  // Fallback to smart offline cleaner if API call fails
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
