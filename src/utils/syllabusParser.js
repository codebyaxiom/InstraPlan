/**
 * Parses raw syllabus text into structured class schedule and tasks.
 * Expects unstructured text and uses regex to extract basic schedule info and deliverables.
 */

export function parseSyllabus(text) {
  if (!text || typeof text !== 'string') {
    return { schedule: [], tasks: [] };
  }

  const result = {
    schedule: [],
    tasks: [],
  };

  // 1. Try to extract basic schedule details (e.g. MWF 10:00-11:00)
  // This is highly heuristic.
  const timeRegex = /([MTWRFSU][a-z]*|\b[MTWRFSU]\b)[\s,-]*(?:1[0-2]|0?[1-9])(?::[0-5][0-9])?\s*(?:am|pm)?\s*-\s*(?:1[0-2]|0?[1-9])(?::[0-5][0-9])?\s*(?:am|pm)?/gi;
  const times = text.match(timeRegex);
  if (times) {
    result.schedule = times.map(t => ({ rawTimeInfo: t.trim() }));
  }

  // 2. Try to extract potential deliverables/tasks (looking for 'Due', 'Assignment', 'Exam' + dates)
  const taskRegex = /(?:due|assignment|exam|project|quiz).*?(?:jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec|\d{1,2}\/\d{1,2})(?:\s*\d{1,2}(?:st|nd|rd|th)?)?/gi;
  
  const tasks = text.match(taskRegex);
  if (tasks) {
    result.tasks = tasks.map(t => ({ rawTaskInfo: t.trim() }));
  }

  return result;
}
