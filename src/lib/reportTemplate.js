/**
 * ==============================================================================
 * Master Institutional Accomplishment Report Template Specification
 * School Year: SY 2026-2027
 * Source: C:\Users\Axiom's\Desktop\SY-26-27\ACCOMPLISHMENT_REPORT
 * ==============================================================================
 */

export const DEFAULT_FACULTY_PROFILE = {
  facultyName: 'JERALD C. PALECPEC',
  designation: 'Instructor',
  department: 'BACHELOR OF SCIENCE IN COMPUTER SCIENCE',
  programChairName: 'MELIDIOSSA V. PAGUDPUD, DIT',
  programChairTitle: 'BSCS, Program Chair',
  geminiApiKey: '', // Optional user-provided Gemini API key
};

const PROFILE_STORAGE_KEY = 'instraplan_faculty_profile';

export function getFacultyProfile() {
  try {
    const saved = localStorage.getItem(PROFILE_STORAGE_KEY);
    return saved ? { ...DEFAULT_FACULTY_PROFILE, ...JSON.parse(saved) } : DEFAULT_FACULTY_PROFILE;
  } catch {
    return DEFAULT_FACULTY_PROFILE;
  }
}

export function saveFacultyProfile(profile) {
  try {
    localStorage.setItem(PROFILE_STORAGE_KEY, JSON.stringify(profile));
  } catch (err) {
    console.error('Error saving faculty profile:', err);
  }
}

export const MONTH_OPTIONS = [
  { value: 0, label: 'January' },
  { value: 1, label: 'February' },
  { value: 2, label: 'March' },
  { value: 3, label: 'April' },
  { value: 4, label: 'May' },
  { value: 5, label: 'June' },
  { value: 6, label: 'July' },
  { value: 7, label: 'August' },
  { value: 8, label: 'September' },
  { value: 9, label: 'October' },
  { value: 10, label: 'November' },
  { value: 11, label: 'December' },
];

export const ACCOMPLISHMENT_CATEGORIES = [
  { id: 'STUDENT_DEV', label: 'STUDENT DEVELOPMENT' },
  { id: 'FACULTY_DEV', label: 'FACULTY DEVELOPMENT' },
  { id: 'CURRICULUM_DEV', label: 'CURRICULUM DEVELOPMENT' },
  { id: 'ADMIN_DUTIES', label: 'ADMINISTRATIVE / OTHER DUTIES' },
];

export const DEFAULT_REMARKS = ['Accomplished', 'Work From Home', 'On Leave', 'Official Business'];
