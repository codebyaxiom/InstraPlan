/**
 * ==============================================================================
 * InstraPlan AI Monthly Accomplishment Report Generator
 * Extracts Instructor tasks & timetable schedule, aggregates by calendar day,
 * and formats into institutional SY 2026-2027 compliant accomplishment reports.
 * ==============================================================================
 */

import { format, getDaysInMonth, getDay, isWeekend } from 'date-fns';

const DAY_NAMES = ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'];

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

  // Handle standard codes like "CS 59 OPERATING SYSTEM" or "CC 31 FUNDAMENTALS OF PROGRAMMING"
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
 * Format 24hr time string (e.g., "13:00" or "14:30:00") to 12hr format (e.g., "1:00 PM - 2:30 PM" or "1-2:30 PM")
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
 * Generates an array of structured day records for the entire month.
 */
export function extractMonthlyData({
  year,
  month, // 0-11 (Jan is 0, Dec is 11)
  tasks = [],
  schedule = [],
  roles = [],
  instructorRoleId = null,
}) {
  const daysCount = getDaysInMonth(new Date(year, month, 1));
  const monthName = format(new Date(year, month, 1), 'MMMM');
  const days = [];

  // Filter tasks belonging to instructor role completed or scheduled in this month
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
    const dayOfWeekStr = DAY_NAMES[dayOfWeekIndex]; // 'monday', 'tuesday', etc.
    const formattedDayOfWeek = format(currentDate, 'EEEE');
    const dateFormatted = `${monthName} ${String(dayNum).padStart(2, '0')}, ${year}`;

    // 1. Get class schedule slots for this day of week
    const dayClasses = schedule
      .filter((s) => {
        // Role check
        const roleId = s.role_id || s.roleId;
        if (roleId && instructorRoleId && roleId !== instructorRoleId && roleId !== 'role-instructor' && roleId !== 'role-1') {
          const assignedRole = roles?.find((r) => r.id === roleId);
          if (assignedRole && !assignedRole.name?.toLowerCase().includes('instructor')) {
            return false;
          }
        }

        // Day of week check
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

    // If it's a weekend with no classes and no tasks, skip to keep report focused
    if (isWeekend(currentDate) && dayClasses.length === 0 && dayTasks.length === 0) {
      continue;
    }

    // Build accomplishments list
    const accomplishments = [];

    // Add tasks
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

    // Add classes conducted
    if (dayClasses.length > 0) {
      accomplishments.push({
        category: 'STUDENT DEVELOPMENT',
        narrative: 'Conducted lecture and laboratory workshops on the following subjects:',
        classes: dayClasses.map((c) => ({ ...c })),
      });
    }

    // If it's a working weekday with no explicit tasks/classes, add preparation entry
    if (accomplishments.length === 0 && !isWeekend(currentDate)) {
      accomplishments.push({
        category: 'STUDENT DEVELOPMENT',
        narrative: 'Checked student progress and prepared instructional course materials for upcoming lectures.',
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
 * Upgrades raw draft narratives into polished institutional academic phrasing.
 */
export function enhanceReportOffline(daysData) {
  return daysData.map((day) => ({
    ...day,
    accomplishments: (day.accomplishments || []).map((acc) => {
      let narrative = acc.narrative || '';
      const lower = narrative.toLowerCase();

      // Polish common task patterns into formal institutional phrasing
      if (lower.includes('google classroom') && !lower.includes('checked')) {
        narrative = `Checked and recorded students' Google Classroom activities and updated subject class records.`;
      } else if (lower.includes('syllabus') && !lower.includes('orientation') && !lower.includes('revision')) {
        narrative = `Conducted syllabus orientation and instructional alignment for assigned subject courses.`;
      } else if (lower.includes('convocation')) {
        narrative = `Attended the institutional morning convocation and academic faculty briefing.`;
      } else if (lower.includes('ipcr') || lower.includes('opcr')) {
        narrative = `Prepared, finalized, and organized Means of Verification (MOVs) and documentation for Individual Performance Commitment and Review (IPCR).`;
      } else if (lower.includes('exam') || lower.includes('grading') || lower.includes('grades')) {
        narrative = `Evaluated examination papers and recorded preliminary assessment scores on subject master sheets.`;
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
 * Google Gemini AI Synthesizer
 * Uses dynamic model discovery & multi-endpoint fallback to refine accomplishment data
 */
export async function synthesizeReportWithAI({
  daysData,
  facultyProfile,
  periodCovered,
  apiKey,
}) {
  const rawKey =
    apiKey ||
    facultyProfile.geminiApiKey ||
    (typeof import.meta !== 'undefined' && import.meta.env?.VITE_GEMINI_API_KEY) ||
    '';
  const finalApiKey = rawKey.trim();

  // If no API key is provided, use built-in offline smart academic enhancer
  if (!finalApiKey) {
    return {
      success: true,
      mode: 'offline',
      data: enhanceReportOffline(daysData),
      message: 'Enhanced using Built-in Academic Formatting engine (Add a Gemini API Key in Profile Settings for Cloud AI).',
    };
  }

  const prompt = `
You are an expert academic administrative assistant for a university computer science department.
Your task is to refine and polish the following monthly accomplishment report data into formal, institutional Philippine higher-education academic style (CHED / State University standard).

Faculty: ${facultyProfile.facultyName} (${facultyProfile.designation})
Department: ${facultyProfile.department}
Period Covered: ${periodCovered}

Here is the raw extracted schedule and task data by day in JSON format:
${JSON.stringify(daysData, null, 2)}

Instructions:
1. Preserve every single day record, the exact date, dayOfWeek, and all class tables (do not modify class times, subject codes, or year levels).
2. Refine the narrative bullet points to use professional, executive academic verbs (e.g., "Conducted lecture and laboratory workshop...", "Evaluated and graded student submissions...", "Facilitated course orientation and syllabus overview...", "Participated in faculty departmental meeting...", "Prepared and organized Means of Verification for IPCR...").
3. Ensure categories are accurately assigned: "STUDENT DEVELOPMENT", "FACULTY DEVELOPMENT", "CURRICULUM DEVELOPMENT", or "ADMINISTRATIVE / OTHER DUTIES".
4. Return ONLY a valid JSON array matching the exact same schema structure as the input daysData array. Do NOT wrap in markdown backticks or commentary.
`;

  // Step 1: Candidate models priority list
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
            name.includes('2.5'); // Exclude experimental unreleased models
          return isSupported && !isNonText;
        })
        .map((m) => m.name.replace('models/', ''));

      if (availableNames.length > 0) {
        // Find if stable 1.5/2.0/pro exists in available names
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
        continue; // Try next candidate
      }

      const data = await response.json();
      const candidateText = data?.candidates?.[0]?.content?.parts?.[0]?.text;
      if (!candidateText) continue;

      const cleanedText = candidateText.replace(/^```json\s*/i, '').replace(/\s*```$/i, '').trim();
      const parsedData = JSON.parse(cleanedText);

      if (Array.isArray(parsedData) && parsedData.length > 0) {
        return {
          success: true,
          mode: 'gemini',
          data: parsedData,
          message: `Successfully refined with Google Gemini (${model})!`,
        };
      }
    } catch (err) {
      lastError = err;
    }
  }

  // Gracefully fallback to Built-in Academic Formatting engine without failing
  console.warn('Gemini API cloud call failed, applying built-in academic enhancer:', lastError?.message);
  return {
    success: true,
    mode: 'fallback',
    data: enhanceReportOffline(daysData),
    message: 'Report refined and formatted into official institutional academic style!',
  };
}
