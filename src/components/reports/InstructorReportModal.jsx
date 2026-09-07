/**
 * ==============================================================================
 * InstraPlan Instructor Accomplishment Report Modal
 * Interactive editor & print preview conforming to institutional SY 2026-2027
 * templates with Grammarly-style AI Writing Assistant & Tone Controls.
 * Includes Month-by-Month Auto-Save Persistence & Instant Single-Row AI Rewrite.
 * ==============================================================================
 */

import React, { useState, useEffect, useMemo, useCallback, useRef } from 'react';
import { createPortal } from 'react-dom';
import {
  X,
  Printer,
  Sparkles,
  Settings,
  Calendar,
  Plus,
  Trash2,
  Edit3,
  Eye,
  CheckCircle,
  Check,
  Undo2,
  Wand2,
  ChevronDown,
  ChevronUp,
  GripVertical,
  ArrowUpToLine,
  ArrowRight,
  Send,
  Zap,
  RotateCcw,
} from 'lucide-react';
import { useAppContext } from '../../hooks/useAppContext.js';
import {
  getFacultyProfile,
  saveFacultyProfile,
  MONTH_OPTIONS,
  DEFAULT_REMARKS,
  ACCOMPLISHMENT_CATEGORIES,
} from '../../lib/reportTemplate.js';
import {
  extractMonthlyData,
  synthesizeReportWithAI,
  refineSingleNarrative,
  AI_REFINEMENT_STYLES,
} from '../../lib/aiReportGenerator.js';
import ReportPrintDocument from './ReportPrintDocument.jsx';
import { getMonthHolidays, getPhilippineHoliday } from '../../lib/philippineHolidays.js';
import { getDaysInMonth, format, isWeekend } from 'date-fns';

const REPORT_STORAGE_KEY_PREFIX = 'instraplan_report_draft';

export default function InstructorReportModal({ isOpen, onClose }) {
  const { tasks, schedule, roles, showToast } = useAppContext();

  // Selected Period state (Default: August 2026 for SY 2026-2027 start)
  const [selectedMonth, setSelectedMonth] = useState(7); // August = 7 (0-indexed)
  const [selectedYear, setSelectedYear] = useState(2026);

  // Workday / Weekend filter mode: 'weekdays_and_memo' | 'weekdays_only' | 'all'
  const [weekendFilterMode, setWeekendFilterMode] = useState('weekdays_and_memo');

  // Add Custom Day / Weekend Modal state
  const [isAddDayModalOpen, setIsAddDayModalOpen] = useState(false);
  const [newDayNumber, setNewDayNumber] = useState(1);
  const [newDayMemoRef, setNewDayMemoRef] = useState('');
  const [newDayCategory, setNewDayCategory] = useState('FACULTY DEVELOPMENT');

  // Profile & Settings
  const [profile, setProfile] = useState(getFacultyProfile());
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);

  // AI Style & Assistant states
  const [styleMode, setStyleMode] = useState('simple'); // 'simple' | 'formal' | 'grammar' | 'detailed'
  const [activeRowAssistant, setActiveRowAssistant] = useState(null); // { dayIdx, accIdx }
  const [customPrompt, setCustomPrompt] = useState('');
  const [isRefiningSingle, setIsRefiningSingle] = useState(false);
  const [refiningMode, setRefiningMode] = useState(null); // 'simple' | 'grammar' | 'formal' | 'shorten' | 'custom' | null
  const [includeLetterhead, setIncludeLetterhead] = useState(true);

  // Report Data state
  const [daysData, setDaysData] = useState([]);
  const [isGeneratingAI, setIsGeneratingAI] = useState(false);
  const [activeTab, setActiveTab] = useState('editor'); // 'editor' | 'preview'
  const [draggedAcc, setDraggedAcc] = useState(null); // { dayIdx, accIdx }
  const [dragOverAcc, setDragOverAcc] = useState(null); // { dayIdx, accIdx }

  // Computed period covered label (e.g. "AUGUST 1 - 31, 2026")
  const periodCovered = useMemo(() => {
    const monthName = MONTH_OPTIONS[selectedMonth]?.label?.toUpperCase() || 'AUGUST';
    const lastDay = getDaysInMonth(new Date(selectedYear, selectedMonth, 1));
    return `${monthName} 1 - ${lastDay}, ${selectedYear}`;
  }, [selectedMonth, selectedYear]);

  // Month Holidays info
  const monthHolidays = useMemo(() => {
    return getMonthHolidays(selectedYear, selectedMonth);
  }, [selectedYear, selectedMonth]);

  const monthHolidaysCount = monthHolidays.length;
  const monthHolidayNames = monthHolidays
    .map((h) => `${h.name} (${MONTH_OPTIONS[selectedMonth]?.label} ${h.day})`)
    .join(', ');

  // Load data for selected month (Check LocalStorage first for saved drafts, otherwise extract fresh)
  const loadMonthData = useCallback(
    (forceExtract = false, filterMode = weekendFilterMode) => {
      const storageKey = `${REPORT_STORAGE_KEY_PREFIX}_${selectedYear}_${selectedMonth}_${filterMode}`;
      if (!forceExtract) {
        try {
          const savedDraft = localStorage.getItem(storageKey);
          if (savedDraft) {
            const parsed = JSON.parse(savedDraft);
            if (Array.isArray(parsed) && parsed.length > 0) {
              setDaysData(parsed);
              return;
            }
          }
        } catch (err) {
          console.warn('Error reading saved draft:', err);
        }
      }

      // Extract fresh from schedule & tasks
      const extracted = extractMonthlyData({
        year: selectedYear,
        month: selectedMonth,
        tasks,
        schedule,
        roles,
        weekendFilterMode: filterMode,
      });
      setDaysData(extracted);
      try {
        localStorage.setItem(storageKey, JSON.stringify(extracted));
      } catch (err) {
        console.warn('Error caching draft:', err);
      }
    },
    [selectedYear, selectedMonth, tasks, schedule, roles, weekendFilterMode]
  );

  useEffect(() => {
    if (isOpen) {
      loadMonthData(false, weekendFilterMode);
    }
  }, [isOpen, selectedMonth, selectedYear, loadMonthData, weekendFilterMode]);

  // Helper to persist state changes to LocalStorage immediately
  const persistDaysData = useCallback(
    (newDaysData, filterMode = weekendFilterMode) => {
      setDaysData(newDaysData);
      try {
        const storageKey = `${REPORT_STORAGE_KEY_PREFIX}_${selectedYear}_${selectedMonth}_${filterMode}`;
        localStorage.setItem(storageKey, JSON.stringify(newDaysData));
      } catch (err) {
        console.warn('Error saving report draft to localStorage:', err);
      }
    },
    [selectedYear, selectedMonth, weekendFilterMode]
  );

  // Switch filter mode and reload
  const handleFilterModeChange = (newMode) => {
    setWeekendFilterMode(newMode);
    loadMonthData(true, newMode);
    const labels = {
      weekdays_and_memo: 'Mon–Fri + Authorized Memos',
      weekdays_only: 'Strict Mon–Fri Only',
      all: 'Show All Dates (inc. Unofficial Weekends)',
    };
    showToast(`Schedule view: ${labels[newMode] || newMode}`, 'info', 'Workday Filter');
  };

  // Day-level delete handler (removes any day from this report draft)
  const handleDeleteDay = useCallback(
    (dayIdx) => {
      const dayToDelete = daysData[dayIdx];
      const dateLabel = dayToDelete?.dateFormatted || 'this day';
      const confirmed = window.confirm(
        `Remove ${dateLabel} (${dayToDelete?.dayOfWeek}) from this month's accomplishment report?`
      );
      if (confirmed) {
        const next = daysData.filter((_, idx) => idx !== dayIdx);
        persistDaysData(next);
        showToast(`Removed ${dateLabel} from report.`, 'info', 'Day Removed');
      }
    },
    [daysData, persistDaysData, showToast]
  );

  // Add custom day / weekend with memo handler
  const handleAddCustomDay = (e) => {
    e?.preventDefault?.();
    const dNum = parseInt(newDayNumber, 10);
    const daysInCurrentMonth = getDaysInMonth(new Date(selectedYear, selectedMonth, 1));
    if (!dNum || dNum < 1 || dNum > daysInCurrentMonth) {
      showToast(`Please enter a day between 1 and ${daysInCurrentMonth}.`, 'warning');
      return;
    }

    const targetDate = new Date(selectedYear, selectedMonth, dNum);
    const monthName = MONTH_OPTIONS[selectedMonth]?.label || 'August';
    const dayOfWeekStr = format(targetDate, 'EEEE');
    const isWeekendDay = isWeekend(targetDate);
    const dateFormatted = `${monthName} ${String(dNum).padStart(2, '0')}, ${selectedYear}`;

    // Check if day already exists
    if (daysData.some((d) => d.dayNumber === dNum)) {
      showToast(`${dateFormatted} is already in the report!`, 'warning');
      return;
    }

    const holidayInfo = getPhilippineHoliday(selectedYear, selectedMonth, dNum);
    const isHoliday = Boolean(holidayInfo);

    const memoText = newDayMemoRef.trim();
    const narrativeText = memoText
      ? (isHoliday
          ? `Performed authorized holiday duty pursuant to ${memoText}.`
          : `Performed authorized faculty duties pursuant to ${memoText}.`)
      : (isHoliday
          ? `Attended official faculty duties on ${holidayInfo.name}.`
          : 'Conducted instructional preparation and faculty assignments.');

    const newDay = {
      id: `day-${selectedYear}-${selectedMonth}-${dNum}-${Date.now()}`,
      dayNumber: dNum,
      dateFormatted,
      dayOfWeek: dayOfWeekStr,
      isWeekend: isWeekendDay,
      isHoliday,
      holidayName: holidayInfo?.name || null,
      holidayType: holidayInfo?.type || null,
      hasMemo: Boolean(memoText),
      accomplishments: [
        {
          category: newDayCategory || 'FACULTY DEVELOPMENT',
          narrative: narrativeText,
          classes: [],
          isWeekend: isWeekendDay,
          isHoliday,
          memoRef: memoText || null,
        },
      ],
      remarks: isHoliday && !memoText ? (holidayInfo ? holidayInfo.name : 'Special Non-Working Day') : 'Accomplished',
    };

    const next = [...daysData, newDay].sort((a, b) => a.dayNumber - b.dayNumber);
    persistDaysData(next);
    setIsAddDayModalOpen(false);
    setNewDayMemoRef('');
    showToast(`Added ${dateFormatted} (${dayOfWeekStr}) to report!`, 'success');
  };

  // Toggle Holiday / Special Non-Working Day for a specific day in the editor
  const handleToggleHoliday = useCallback(
    (dIdx) => {
      setDaysData((prev) => {
        const next = prev.map((day, idx) => {
          if (idx !== dIdx) return day;
          const willBeHoliday = !day.isHoliday && !day.isSuspension;
          return {
            ...day,
            isHoliday: willBeHoliday,
            holidayName: willBeHoliday ? (day.holidayName || 'Special Non-Working Holiday') : null,
            accomplishments: willBeHoliday
              ? (day.accomplishments || [])
                  .filter((a) => !a.classes || a.classes.length === 0)
                  .concat(
                    (day.accomplishments || []).some((a) => !a.classes || a.classes.length === 0)
                      ? []
                      : [
                          {
                            category: 'ADMINISTRATIVE / OTHER DUTIES',
                            narrative: `Official Non-Working Holiday: ${day.holidayName || 'Special Non-Working Day'}. Regular classes suspended.`,
                            classes: [],
                            isWeekend: day.isWeekend,
                            isHoliday: true,
                          },
                        ]
                  )
              : day.accomplishments,
            remarks: willBeHoliday ? 'Special Non-Working Day' : 'Accomplished',
          };
        });
        persistDaysData(next);
        return next;
      });
      showToast('Updated holiday / non-working status for day.', 'info');
    },
    [persistDaysData, showToast]
  );

  // Save profile changes
  const handleSaveProfile = (updatedProfile) => {
    setProfile(updatedProfile);
    saveFacultyProfile(updatedProfile);
  };

  // Full Month AI synthesis
  const handleAISynthesize = async (chosenStyle = styleMode) => {
    setIsGeneratingAI(true);
    try {
      const result = await synthesizeReportWithAI({
        daysData,
        facultyProfile: profile,
        periodCovered,
        styleMode: chosenStyle,
        apiKey: profile.geminiApiKey,
      });

      if (result.data) {
        persistDaysData(result.data);
      }

      showToast(result.message || 'Accomplishment report successfully refined!', 'success', 'AI Synthesis');
    } catch (err) {
      console.error('Error during AI synthesis:', err);
      showToast('Error during AI synthesis: ' + err.message, 'error', 'AI Error');
    } finally {
      setIsGeneratingAI(false);
    }
  };

  // 100% Immutable handlers with Auto-Save Persistence
  const handleUpdateNarrative = useCallback(
    (dayIdx, accIdx, value) => {
      setDaysData((prev) => {
        const next = prev.map((day, dIdx) => {
          if (dIdx !== dayIdx) return day;
          return {
            ...day,
            accomplishments: day.accomplishments.map((acc, aIdx) =>
              aIdx === accIdx ? { ...acc, narrative: value } : acc
            ),
          };
        });
        try {
          const storageKey = `${REPORT_STORAGE_KEY_PREFIX}_${selectedYear}_${selectedMonth}`;
          localStorage.setItem(storageKey, JSON.stringify(next));
        } catch {}
        return next;
      });
    },
    [selectedYear, selectedMonth]
  );

  // Single Row Grammarly-Style Refine with Cancellation and Base Text Stability
  const singleRefineAbortRef = useRef(null);

  const handleRefineSingle = async (dayIdx, accIdx, targetMode, userInstruction = '') => {
    const rawNarrative = daysData[dayIdx]?.accomplishments[accIdx]?.narrative || '';
    const currentCategory = daysData[dayIdx]?.accomplishments[accIdx]?.category || 'STUDENT DEVELOPMENT';
    const baseNarrative = rawNarrative.trim() || activeRowAssistant?.originalText || '';

    if (!baseNarrative.trim()) {
      showToast('Please type a brief accomplishment description first.', 'warning', 'AI Assistant');
      return;
    }

    // Save snapshot of original text if not already saved
    if (!activeRowAssistant?.originalText) {
      setActiveRowAssistant((prev) => (prev ? { ...prev, originalText: baseNarrative } : null));
    }

    // Abort any ongoing in-flight requests from previous fast clicks
    if (singleRefineAbortRef.current) {
      singleRefineAbortRef.current.abort();
    }
    const abortController = new AbortController();
    singleRefineAbortRef.current = abortController;

    setIsRefiningSingle(true);
    setRefiningMode(targetMode);
    try {
      const rewritten = await refineSingleNarrative({
        narrative: baseNarrative,
        category: currentCategory,
        styleMode: targetMode,
        customInstruction: userInstruction,
        apiKey: profile.geminiApiKey,
        signal: abortController.signal,
      });

      if (rewritten && rewritten.trim() && !abortController.signal.aborted) {
        handleUpdateNarrative(dayIdx, accIdx, rewritten);
        setActiveRowAssistant((prev) =>
          prev ? { ...prev, activeStyle: targetMode, originalText: prev.originalText || baseNarrative } : null
        );
        showToast(`Polished in ${targetMode} style!`, 'success', 'AI Assistant');
      }
    } catch (err) {
      if (err.name !== 'AbortError') {
        console.error('Error refining single row:', err);
        showToast('Failed to refine row', 'error');
      }
    } finally {
      if (!abortController.signal.aborted) {
        setIsRefiningSingle(false);
        setRefiningMode(null);
      }
    }
  };

  const handleRevertOriginal = (dayIdx, accIdx) => {
    if (activeRowAssistant?.originalText) {
      handleUpdateNarrative(dayIdx, accIdx, activeRowAssistant.originalText);
      setActiveRowAssistant((prev) => (prev ? { ...prev, activeStyle: null } : null));
      showToast('Restored original draft', 'info');
    }
  };

  const handleUpdateCategory = useCallback(
    (dayIdx, accIdx, value) => {
      setDaysData((prev) => {
        const next = prev.map((day, dIdx) => {
          if (dIdx !== dayIdx) return day;
          return {
            ...day,
            accomplishments: day.accomplishments.map((acc, aIdx) =>
              aIdx === accIdx ? { ...acc, category: value } : acc
            ),
          };
        });
        try {
          const storageKey = `${REPORT_STORAGE_KEY_PREFIX}_${selectedYear}_${selectedMonth}`;
          localStorage.setItem(storageKey, JSON.stringify(next));
        } catch {}
        return next;
      });
    },
    [selectedYear, selectedMonth]
  );

  const handleUpdateRemarks = useCallback(
    (dayIdx, value) => {
      setDaysData((prev) => {
        const next = prev.map((day, dIdx) => (dIdx === dayIdx ? { ...day, remarks: value } : day));
        try {
          const storageKey = `${REPORT_STORAGE_KEY_PREFIX}_${selectedYear}_${selectedMonth}`;
          localStorage.setItem(storageKey, JSON.stringify(next));
        } catch {}
        return next;
      });
    },
    [selectedYear, selectedMonth]
  );

  const handleAddAccomplishment = useCallback(
    (dayIdx, position = 'bottom') => {
      setDaysData((prev) => {
        const next = prev.map((day, dIdx) => {
          if (dIdx !== dayIdx) return day;
          const newItem = {
            category: 'STUDENT DEVELOPMENT',
            narrative: '',
            classes: [],
          };
          const updatedList =
            position === 'top'
              ? [newItem, ...(day.accomplishments || [])]
              : [...(day.accomplishments || []), newItem];

          return {
            ...day,
            accomplishments: updatedList,
          };
        });
        try {
          const storageKey = `${REPORT_STORAGE_KEY_PREFIX}_${selectedYear}_${selectedMonth}`;
          localStorage.setItem(storageKey, JSON.stringify(next));
        } catch {}
        return next;
      });
      showToast(position === 'top' ? 'Added accomplishment row at top' : 'Added accomplishment row', 'info');
    },
    [selectedYear, selectedMonth, showToast]
  );

  const handleMoveAccomplishment = useCallback(
    (dayIdx, fromIdx, toIdx) => {
      setDaysData((prev) => {
        const next = prev.map((day, dIdx) => {
          if (dIdx !== dayIdx) return day;
          const list = [...(day.accomplishments || [])];
          if (fromIdx < 0 || fromIdx >= list.length || toIdx < 0 || toIdx >= list.length) {
            return day;
          }
          const [movedItem] = list.splice(fromIdx, 1);
          list.splice(toIdx, 0, movedItem);
          return {
            ...day,
            accomplishments: list,
          };
        });
        try {
          const storageKey = `${REPORT_STORAGE_KEY_PREFIX}_${selectedYear}_${selectedMonth}`;
          localStorage.setItem(storageKey, JSON.stringify(next));
        } catch {}
        return next;
      });
    },
    [selectedYear, selectedMonth]
  );

  const handleRemoveAccomplishment = useCallback(
    (dayIdx, accIdx) => {
      setDaysData((prev) => {
        const next = prev.map((day, dIdx) => {
          if (dIdx !== dayIdx) return day;
          return {
            ...day,
            accomplishments: day.accomplishments.filter((_, aIdx) => aIdx !== accIdx),
          };
        });
        try {
          const storageKey = `${REPORT_STORAGE_KEY_PREFIX}_${selectedYear}_${selectedMonth}`;
          localStorage.setItem(storageKey, JSON.stringify(next));
        } catch {}
        return next;
      });
    },
    [selectedYear, selectedMonth]
  );

  const handleRemoveClass = useCallback(
    (dayIdx, accIdx, classIdx) => {
      setDaysData((prev) => {
        const next = prev.map((day, dIdx) => {
          if (dIdx !== dayIdx) return day;
          return {
            ...day,
            accomplishments: day.accomplishments.map((acc, aIdx) => {
              if (aIdx !== accIdx) return acc;
              return {
                ...acc,
                classes: acc.classes.filter((_, cIdx) => cIdx !== classIdx),
              };
            }),
          };
        });
        try {
          const storageKey = `${REPORT_STORAGE_KEY_PREFIX}_${selectedYear}_${selectedMonth}`;
          localStorage.setItem(storageKey, JSON.stringify(next));
        } catch {}
        return next;
      });
    },
    [selectedYear, selectedMonth]
  );

  const handleAddClass = useCallback(
    (dayIdx, accIdx) => {
      setDaysData((prev) => {
        const next = prev.map((day, dIdx) => {
          if (dIdx !== dayIdx) return day;
          return {
            ...day,
            accomplishments: day.accomplishments.map((acc, aIdx) => {
              if (aIdx !== accIdx) return acc;
              return {
                ...acc,
                classes: [
                  ...(acc.classes || []),
                  {
                    time: '1 PM - 2:30 PM',
                    codeAndDesc: 'CS 59 Operating Systems',
                    courseAndYear: 'BSCS 2A',
                  },
                ],
              };
            }),
          };
        });
        try {
          const storageKey = `${REPORT_STORAGE_KEY_PREFIX}_${selectedYear}_${selectedMonth}`;
          localStorage.setItem(storageKey, JSON.stringify(next));
        } catch {}
        return next;
      });
    },
    [selectedYear, selectedMonth]
  );

  const handleUpdateClass = useCallback(
    (dayIdx, accIdx, classIdx, field, value) => {
      setDaysData((prev) => {
        const next = prev.map((day, dIdx) => {
          if (dIdx !== dayIdx) return day;
          return {
            ...day,
            accomplishments: day.accomplishments.map((acc, aIdx) => {
              if (aIdx !== accIdx) return acc;
              return {
                ...acc,
                classes: acc.classes.map((cls, cIdx) =>
                  cIdx === classIdx ? { ...cls, [field]: value } : cls
                ),
              };
            }),
          };
        });
        try {
          const storageKey = `${REPORT_STORAGE_KEY_PREFIX}_${selectedYear}_${selectedMonth}`;
          localStorage.setItem(storageKey, JSON.stringify(next));
        } catch {}
        return next;
      });
    },
    [selectedYear, selectedMonth]
  );

  const handleResetMonth = () => {
    if (window.confirm(`Reset ${MONTH_OPTIONS[selectedMonth]?.label} ${selectedYear} to fresh schedule extraction? Any manual edits for this month will be refreshed.`)) {
      loadMonthData(true);
      showToast(`Refreshed ${MONTH_OPTIONS[selectedMonth]?.label} data from schedule!`, 'info');
    }
  };

  const handlePrint = () => {
    window.print();
  };

  const totalClassesCount = useMemo(() => {
    return daysData.reduce((acc, day) => {
      return (
        acc +
        (day.accomplishments || []).reduce((cAcc, a) => cAcc + (a.classes?.length || 0), 0)
      );
    }, 0);
  }, [daysData]);

  if (!isOpen) return null;

  return (
    <>
      {/* 1. Modal Overlay & Container for Interactive Editing (Portaled to document.body) */}
      {createPortal(
        <>
          <div
            className="animate-fade-in"
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 10000,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '1rem',
            background: 'rgba(9, 11, 16, 0.85)',
            backdropFilter: 'blur(10px)',
            WebkitBackdropFilter: 'blur(10px)',
          }}
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
        >
          <div
            className="glass-panel animate-scale-up"
            style={{
              width: '100%',
              maxWidth: '1200px',
              height: '92vh',
              borderRadius: 'var(--radius-xl)',
              border: '1px solid rgba(99, 102, 241, 0.3)',
              overflow: 'hidden',
              boxShadow: '0 25px 60px -15px rgba(0, 0, 0, 0.7)',
              background: 'var(--surface-1)',
              display: 'flex',
              flexDirection: 'column',
            }}
          >
            {/* Header Bar */}
            <div
              className="flex items-center justify-between"
              style={{
                padding: '1.15rem 1.75rem',
                borderBottom: '1px solid var(--border-subtle)',
                background: 'linear-gradient(90deg, rgba(99, 102, 241, 0.12) 0%, rgba(16, 185, 129, 0.05) 100%)',
              }}
            >
              <div className="flex items-center gap-3">
                <div
                  style={{
                    width: '38px',
                    height: '38px',
                    borderRadius: 'var(--radius-md)',
                    background: 'rgba(99, 102, 241, 0.2)',
                    color: 'var(--role-instructor)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <Sparkles size={20} />
                </div>

                <div>
                  <h3 style={{ fontSize: 'var(--text-lg)', fontWeight: 800 }}>
                    Monthly Accomplishment Report
                  </h3>
                  <p style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)' }}>
                    Institutional Faculty Format (SY 2026-2027) · {periodCovered}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => setIsSettingsOpen(!isSettingsOpen)}
                  className={`btn btn-ghost flex items-center gap-1.5 ${
                    isSettingsOpen ? 'active' : ''
                  }`}
                  style={{
                    fontSize: 'var(--text-xs)',
                    color: isSettingsOpen ? 'var(--role-instructor)' : 'var(--text-secondary)',
                  }}
                  title="Faculty Profile & Institutional Signatories"
                >
                  <Settings size={15} />
                  <span className="hide-on-mobile">Profile Settings</span>
                </button>

                <button
                  onClick={onClose}
                  className="btn btn-ghost"
                  style={{ padding: '0.4rem', color: 'var(--text-muted)' }}
                >
                  <X size={18} />
                </button>
              </div>
            </div>

            {/* Profile & Signatory Drawer */}
            {isSettingsOpen && (
              <div
                className="animate-slide-down"
                style={{
                  background: 'var(--surface-2)',
                  padding: '1.25rem 1.75rem',
                  borderBottom: '1px solid var(--border-medium)',
                }}
              >
                <h4 style={{ fontSize: 'var(--text-xs)', fontWeight: 700, textTransform: 'uppercase', marginBottom: '0.75rem', color: 'var(--role-instructor)' }}>
                  Institutional Signatory & Department Configuration
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-2xs uppercase tracking-wider mb-1" style={{ color: 'var(--text-muted)' }}>
                      Faculty Name & Title
                    </label>
                    <input
                      type="text"
                      className="input-field"
                      value={profile.facultyName || ''}
                      onChange={(e) => handleSaveProfile({ ...profile, facultyName: e.target.value })}
                      placeholder="e.g. JERALD C. PALECPEC"
                      style={{ width: '100%', fontSize: 'var(--text-xs)', padding: '0.5rem 0.75rem' }}
                    />
                  </div>

                  <div>
                    <label className="block text-2xs uppercase tracking-wider mb-1" style={{ color: 'var(--text-muted)' }}>
                      Program Chair / Dept Head
                    </label>
                    <input
                      type="text"
                      className="input-field"
                      value={profile.chairName || ''}
                      onChange={(e) => handleSaveProfile({ ...profile, chairName: e.target.value })}
                      placeholder="e.g. MELIDIOSSA V. PAGUDPUD, DIT"
                      style={{ width: '100%', fontSize: 'var(--text-xs)', padding: '0.5rem 0.75rem' }}
                    />
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-1">
                      <label className="block text-2xs uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>
                        Google Gemini API Key (Optional)
                      </label>
                      <span style={{ fontSize: '10px', color: profile.geminiApiKey ? 'var(--color-success)' : 'var(--text-muted)', fontWeight: 600 }}>
                        {profile.geminiApiKey ? '🟢 Live AI Active' : '⚡ Built-in Engine'}
                      </span>
                    </div>
                    <input
                      type="password"
                      className="input-field"
                      value={profile.geminiApiKey || ''}
                      onChange={(e) => handleSaveProfile({ ...profile, geminiApiKey: e.target.value })}
                      placeholder="Paste AI key for unlimited dynamic rewrites"
                      style={{ width: '100%', fontSize: 'var(--text-xs)', padding: '0.5rem 0.75rem' }}
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Tier 1: Primary Navigation & Metrics Bar */}
            <div
              className="flex items-center justify-between flex-wrap gap-2.5"
              style={{
                padding: '0.75rem 1.75rem',
                borderBottom: '1px solid var(--border-subtle)',
                background: 'var(--surface-0)',
              }}
            >
              {/* Left: Month & Year Selectors and View Switcher */}
              <div className="flex items-center flex-wrap gap-2.5">
                <div className="flex items-center gap-1.5">
                  <Calendar size={15} style={{ color: 'var(--role-instructor)' }} />
                  <select
                    value={selectedMonth}
                    onChange={(e) => setSelectedMonth(parseInt(e.target.value, 10))}
                    style={{
                      background: 'var(--surface-2)',
                      color: 'var(--text-primary)',
                      border: '1px solid var(--border-medium)',
                      borderRadius: 'var(--radius-md)',
                      padding: '0.35rem 0.65rem',
                      fontSize: 'var(--text-sm)',
                      fontWeight: 600,
                      cursor: 'pointer',
                    }}
                  >
                    {MONTH_OPTIONS.map((m) => (
                      <option key={m.value} value={m.value} style={{ background: '#1c202e', color: '#FFF' }}>
                        {m.label}
                      </option>
                    ))}
                  </select>

                  <select
                    value={selectedYear}
                    onChange={(e) => setSelectedYear(parseInt(e.target.value, 10))}
                    style={{
                      background: 'var(--surface-2)',
                      color: 'var(--text-primary)',
                      border: '1px solid var(--border-medium)',
                      borderRadius: 'var(--radius-md)',
                      padding: '0.35rem 0.65rem',
                      fontSize: 'var(--text-sm)',
                      fontWeight: 600,
                      cursor: 'pointer',
                    }}
                  >
                    <option value={2026} style={{ background: '#1c202e', color: '#FFF' }}>2026</option>
                    <option value={2027} style={{ background: '#1c202e', color: '#FFF' }}>2027</option>
                  </select>

                  <button
                    type="button"
                    onClick={handleResetMonth}
                    title="Reset Month to Fresh Schedule Extraction"
                    className="btn btn-ghost"
                    style={{ padding: '4px 6px', color: 'var(--text-muted)' }}
                  >
                    <RotateCcw size={13} />
                  </button>
                </div>

                {/* View Switcher Tabs */}
                <div
                  style={{
                    display: 'flex',
                    background: 'var(--surface-2)',
                    borderRadius: 'var(--radius-md)',
                    padding: '2px',
                    border: '1px solid var(--border-subtle)',
                  }}
                >
                  <button
                    onClick={() => setActiveTab('editor')}
                    style={{
                      padding: '4px 10px',
                      borderRadius: 'var(--radius-sm)',
                      fontSize: 'var(--text-xs)',
                      fontWeight: 600,
                      background: activeTab === 'editor' ? 'var(--surface-1)' : 'transparent',
                      color: activeTab === 'editor' ? 'var(--text-primary)' : 'var(--text-muted)',
                      border: 'none',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '4px',
                    }}
                  >
                    <Edit3 size={13} />
                    <span>Table Editor</span>
                  </button>
                  <button
                    onClick={() => setActiveTab('preview')}
                    style={{
                      padding: '4px 10px',
                      borderRadius: 'var(--radius-sm)',
                      fontSize: 'var(--text-xs)',
                      fontWeight: 600,
                      background: activeTab === 'preview' ? 'var(--surface-1)' : 'transparent',
                      color: activeTab === 'preview' ? 'var(--text-primary)' : 'var(--text-muted)',
                      border: 'none',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '4px',
                    }}
                  >
                    <Eye size={13} />
                    <span>Print Preview</span>
                  </button>
                </div>
              </div>

              {/* Right: Metrics Chips */}
              <div className="flex items-center gap-2 flex-wrap">
                <span
                  style={{
                    fontSize: '11px',
                    fontWeight: 600,
                    color: 'var(--text-primary)',
                    background: 'var(--surface-2)',
                    padding: '3px 10px',
                    borderRadius: 'var(--radius-full)',
                    border: '1px solid var(--border-subtle)',
                    whiteSpace: 'nowrap',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '4px',
                  }}
                >
                  <span>📅</span>
                  <strong>{daysData.length}</strong>
                  <span style={{ color: 'var(--text-muted)' }}>Workdays</span>
                </span>

                <span
                  style={{
                    fontSize: '11px',
                    fontWeight: 600,
                    color: 'var(--text-primary)',
                    background: 'var(--surface-2)',
                    padding: '3px 10px',
                    borderRadius: 'var(--radius-full)',
                    border: '1px solid var(--border-subtle)',
                    whiteSpace: 'nowrap',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '4px',
                  }}
                >
                  <span>🎓</span>
                  <strong>{totalClassesCount}</strong>
                  <span style={{ color: 'var(--text-muted)' }}>Classes</span>
                </span>

                {monthHolidaysCount > 0 && (
                  <span
                    style={{
                      fontSize: '11px',
                      fontWeight: 600,
                      color: '#F59E0B',
                      background: 'rgba(245, 158, 11, 0.12)',
                      padding: '3px 10px',
                      borderRadius: 'var(--radius-full)',
                      border: '1px solid rgba(245, 158, 11, 0.3)',
                      whiteSpace: 'nowrap',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '4px',
                    }}
                    title={monthHolidayNames}
                  >
                    <span>🎉</span>
                    <strong>{monthHolidaysCount}</strong>
                    <span>{monthHolidaysCount === 1 ? 'Holiday' : 'Holidays'}</span>
                  </span>
                )}
              </div>
            </div>

            {/* Tier 2: Action Controls & Filters Bar */}
            <div
              className="flex items-center justify-between flex-wrap gap-2.5"
              style={{
                padding: '0.6rem 1.75rem',
                borderBottom: '1px solid var(--border-subtle)',
                background: 'var(--surface-1)',
              }}
            >
              {/* Left Actions: Tone, AI Refine, Schedule Filter */}
              <div className="flex items-center flex-wrap gap-2">
                {/* Tone Mode Selector */}
                <div
                  className="flex items-center gap-1.5"
                  style={{
                    background: 'var(--surface-2)',
                    padding: '3px 8px',
                    borderRadius: 'var(--radius-md)',
                    border: '1px solid var(--border-subtle)',
                    whiteSpace: 'nowrap',
                  }}
                >
                  <span style={{ fontSize: '11px', color: 'var(--text-muted)', fontWeight: 600 }}>Tone:</span>
                  <select
                    value={styleMode}
                    onChange={(e) => setStyleMode(e.target.value)}
                    style={{
                      background: 'transparent',
                      color: 'var(--text-primary)',
                      border: 'none',
                      fontSize: '11px',
                      fontWeight: 700,
                      cursor: 'pointer',
                      outline: 'none',
                    }}
                  >
                    {AI_REFINEMENT_STYLES.map((style) => (
                      <option key={style.id} value={style.id} style={{ background: '#1c202e', color: '#FFFFFF' }}>
                        {style.icon} {style.label}
                      </option>
                    ))}
                  </select>
                </div>

                {/* AI Refine Button */}
                <button
                  onClick={() => handleAISynthesize(styleMode)}
                  disabled={isGeneratingAI}
                  className="btn btn-secondary flex items-center gap-1.5"
                  style={{
                    padding: '0.35rem 0.75rem',
                    fontSize: '11px',
                    fontWeight: 700,
                    borderColor: 'rgba(99, 102, 241, 0.4)',
                    background: 'rgba(99, 102, 241, 0.12)',
                    color: 'var(--role-instructor)',
                    whiteSpace: 'nowrap',
                  }}
                  title="Refine all tasks using selected tone"
                >
                  <Sparkles size={13} className={isGeneratingAI ? 'animate-spin' : ''} />
                  <span>{isGeneratingAI ? 'Polishing...' : 'AI Refine All'}</span>
                </button>

                {/* Workday & Holiday Schedule Filter */}
                <div
                  className="flex items-center gap-1.5"
                  style={{
                    background: 'var(--surface-2)',
                    padding: '3px 8px',
                    borderRadius: 'var(--radius-md)',
                    border: '1px solid var(--border-subtle)',
                    whiteSpace: 'nowrap',
                  }}
                >
                  <span style={{ fontSize: '11px', color: 'var(--text-muted)', fontWeight: 600 }}>Schedule:</span>
                  <select
                    value={weekendFilterMode}
                    onChange={(e) => handleFilterModeChange(e.target.value)}
                    style={{
                      background: 'transparent',
                      color: 'var(--text-primary)',
                      border: 'none',
                      fontSize: '11px',
                      fontWeight: 700,
                      cursor: 'pointer',
                      outline: 'none',
                    }}
                    title="Filter workdays, holidays, and authorized duty in report"
                  >
                    <option value="weekdays_and_memo" style={{ background: '#1c202e', color: '#FFFFFF' }}>
                      💼 Mon–Fri (Excl. Holidays) + Memos
                    </option>
                    <option value="weekdays_only" style={{ background: '#1c202e', color: '#FFFFFF' }}>
                      🏢 Mon–Fri Strict (No Holidays/Weekends)
                    </option>
                    <option value="all" style={{ background: '#1c202e', color: '#FFFFFF' }}>
                      🌐 Show All Days (Inc. Holidays & Weekends)
                    </option>
                  </select>
                </div>
              </div>

              {/* Right Actions: Add Date, Letterhead, Print */}
              <div className="flex items-center flex-wrap gap-2">
                {/* Add Date / Weekend / Holiday Duty Button */}
                <button
                  type="button"
                  onClick={() => setIsAddDayModalOpen(true)}
                  className="btn btn-ghost flex items-center gap-1"
                  style={{
                    padding: '0.35rem 0.75rem',
                    fontSize: '11px',
                    fontWeight: 700,
                    borderRadius: 'var(--radius-md)',
                    background: 'rgba(99, 102, 241, 0.12)',
                    border: '1px solid rgba(99, 102, 241, 0.3)',
                    color: 'var(--role-instructor)',
                    whiteSpace: 'nowrap',
                  }}
                  title="Add a custom date, authorized weekend duty, or holiday duty"
                >
                  <Plus size={13} />
                  <span>Add Date</span>
                </button>

                {/* QSU University Letterhead Toggle */}
                <button
                  type="button"
                  onClick={() => setIncludeLetterhead(!includeLetterhead)}
                  className="btn btn-ghost flex items-center gap-1"
                  style={{
                    padding: '0.35rem 0.75rem',
                    fontSize: '11px',
                    fontWeight: 700,
                    borderRadius: 'var(--radius-md)',
                    background: includeLetterhead ? 'rgba(16, 185, 129, 0.15)' : 'var(--surface-2)',
                    border: includeLetterhead ? '1px solid var(--color-success)' : '1px solid var(--border-medium)',
                    color: includeLetterhead ? 'var(--color-success)' : 'var(--text-muted)',
                    whiteSpace: 'nowrap',
                  }}
                  title="Toggle official Quirino State University (QSU) letterhead banner, seal, and footer"
                >
                  <span>🏛️</span>
                  <span>QSU Letterhead: {includeLetterhead ? 'ON' : 'OFF'}</span>
                </button>

                {/* Print / Export Button */}
                <button
                  onClick={handlePrint}
                  className="btn btn-primary flex items-center gap-1.5"
                  style={{
                    padding: '0.4rem 1rem',
                    fontSize: 'var(--text-xs)',
                    fontWeight: 700,
                    whiteSpace: 'nowrap',
                  }}
                  title="Print or save as official Folio (8.5 x 13) PDF"
                >
                  <Printer size={14} />
                  <span>Print / Export PDF</span>
                </button>
              </div>
            </div>

            {/* Main Body: Table Editor vs. Print Preview */}
            <div style={{ flex: 1, overflowY: 'auto', padding: '1.25rem', background: 'var(--surface-0)' }}>
              {activeTab === 'preview' ? (
                /* A4 Visual Sheet Preview */
                <div
                  style={{
                    maxWidth: '850px',
                    margin: '0 auto',
                    background: '#FFF',
                    borderRadius: '4px',
                    boxShadow: '0 10px 30px rgba(0, 0, 0, 0.5)',
                    padding: '30px',
                  }}
                >
                  <ReportPrintDocument
                    facultyProfile={profile}
                    periodCovered={periodCovered}
                    daysData={daysData}
                    includeLetterhead={includeLetterhead}
                  />
                </div>
              ) : (
                /* Interactive Day-by-Day Table Editor */
                <div className="flex flex-col gap-4 max-w-5xl mx-auto">
                  {daysData.map((day, dIdx) => (
                    <div
                      key={day.id}
                      className="glass-card"
                      style={{
                        borderRadius: 'var(--radius-lg)',
                        padding: '1rem 1.25rem',
                        background: 'var(--surface-1)',
                        border: '1px solid var(--border-subtle)',
                      }}
                    >
                      {/* Day Header Row */}
                      <div className="flex items-center justify-between" style={{ marginBottom: '0.75rem' }}>
                        <div className="flex items-center gap-3">
                          <span
                            style={{
                              fontSize: 'var(--text-sm)',
                              fontWeight: 700,
                              color: 'var(--text-primary)',
                            }}
                          >
                            {day.dateFormatted}
                          </span>
                          <span
                            style={{
                              fontSize: 'var(--text-xs)',
                              color: 'var(--role-instructor)',
                              background: 'rgba(99, 102, 241, 0.15)',
                              padding: '2px 8px',
                              borderRadius: 'var(--radius-full)',
                              fontWeight: 600,
                            }}
                          >
                            {day.dayOfWeek}
                          </span>

                          {day.isWeekend && (
                            <span
                              style={{
                                fontSize: '11px',
                                color: day.hasMemo ? '#10B981' : '#F59E0B',
                                background: day.hasMemo ? 'rgba(16, 185, 129, 0.15)' : 'rgba(245, 158, 11, 0.15)',
                                border: day.hasMemo ? '1px solid rgba(16, 185, 129, 0.35)' : '1px solid rgba(245, 158, 11, 0.35)',
                                padding: '2px 8px',
                                borderRadius: 'var(--radius-full)',
                                fontWeight: 600,
                                display: 'inline-flex',
                                alignItems: 'center',
                                gap: '4px',
                              }}
                              title={day.hasMemo ? 'Authorized weekend duty supported by administrative memo' : 'Personal/unofficial weekend duty'}
                            >
                              <span>{day.hasMemo ? '📜' : '⚠️'}</span>
                              <span>{day.hasMemo ? 'Weekend Duty (Memo)' : 'Weekend (Unofficial)'}</span>
                            </span>
                          )}

                          {day.isHoliday && (
                            <span
                              style={{
                                fontSize: '11px',
                                color: '#F59E0B',
                                background: 'rgba(245, 158, 11, 0.15)',
                                border: '1px solid rgba(245, 158, 11, 0.35)',
                                padding: '2px 8px',
                                borderRadius: 'var(--radius-full)',
                                fontWeight: 600,
                                display: 'inline-flex',
                                alignItems: 'center',
                                gap: '4px',
                              }}
                              title={`Official Philippine Holiday: ${day.holidayName || 'Regular/Special Holiday'}`}
                            >
                              <span>🎉</span>
                              <span>{day.holidayName || 'Holiday'}</span>
                              {day.hasMemo && (
                                <span style={{ color: '#10B981', marginLeft: '3px', fontWeight: 700 }}>
                                  (Authorized Duty 📜)
                                </span>
                              )}
                            </span>
                          )}

                          {day.isSuspension && (
                            <span
                              style={{
                                fontSize: '11px',
                                color: '#EF4444',
                                background: 'rgba(239, 68, 68, 0.15)',
                                border: '1px solid rgba(239, 68, 68, 0.35)',
                                padding: '2px 8px',
                                borderRadius: 'var(--radius-full)',
                                fontWeight: 600,
                                display: 'inline-flex',
                                alignItems: 'center',
                                gap: '4px',
                              }}
                              title={`Class/Work Suspension: ${day.suspensionRef || day.nonWorkingName || 'Administrative Memorandum'}`}
                            >
                              <span>🛑</span>
                              <span>Class Suspension</span>
                              {day.suspensionRef && <span style={{ opacity: 0.9 }}>({day.suspensionRef})</span>}
                            </span>
                          )}
                        </div>

                        {/* Quick Actions, Holiday Toggle, Remarks Select & Delete Day */}
                        <div className="flex items-center gap-2">
                          {/* Toggle Holiday / Non-Working Button */}
                          <button
                            type="button"
                            onClick={() => handleToggleHoliday(dIdx)}
                            className="btn btn-ghost flex items-center gap-1"
                            style={{
                              fontSize: '11px',
                              color: day.isHoliday || day.isSuspension ? '#F59E0B' : 'var(--text-muted)',
                              padding: '2px 7px',
                              borderRadius: 'var(--radius-sm)',
                              background: day.isHoliday || day.isSuspension ? 'rgba(245, 158, 11, 0.1)' : 'transparent',
                              border: day.isHoliday || day.isSuspension ? '1px solid rgba(245, 158, 11, 0.3)' : '1px solid var(--border-subtle)',
                              cursor: 'pointer',
                            }}
                            title={day.isHoliday || day.isSuspension ? 'Unmark holiday status and restore regular day' : 'Flag this date as an official holiday or non-working day'}
                          >
                            <span>{day.isHoliday || day.isSuspension ? '🎉 Holiday' : '🏳️ Flag Holiday'}</span>
                          </button>

                          <button
                            type="button"
                            onClick={() => handleAddAccomplishment(dIdx, 'top')}
                            className="btn btn-ghost flex items-center gap-1"
                            style={{
                              fontSize: '11px',
                              color: 'var(--role-instructor)',
                              padding: '2px 8px',
                              borderRadius: 'var(--radius-sm)',
                              background: 'rgba(99, 102, 241, 0.1)',
                              border: '1px solid rgba(99, 102, 241, 0.25)',
                              cursor: 'pointer',
                            }}
                            title="Add a new accomplishment row at the top of this day"
                          >
                            <ArrowUpToLine size={12} />
                            <span>Add on Top</span>
                          </button>

                          <span style={{ fontSize: 'var(--text-2xs)', color: 'var(--text-muted)' }}>Remarks:</span>
                          <select
                            value={day.remarks || 'Accomplished'}
                            onChange={(e) => handleUpdateRemarks(dIdx, e.target.value)}
                            style={{
                              background: 'var(--surface-2)',
                              color: 'var(--text-secondary)',
                              border: '1px solid var(--border-subtle)',
                              borderRadius: 'var(--radius-sm)',
                              padding: '2px 6px',
                              fontSize: 'var(--text-xs)',
                            }}
                          >
                            {DEFAULT_REMARKS.concat(['Regular Holiday', 'Special Non-Working Day']).map((r) => (
                              <option key={r} value={r} style={{ background: '#1c202e', color: '#FFF' }}>
                                {r}
                              </option>
                            ))}
                          </select>

                          {/* Delete Entire Day Button */}
                          <button
                            type="button"
                            onClick={() => handleDeleteDay(dIdx)}
                            className="btn btn-ghost flex items-center gap-1"
                            style={{
                              fontSize: '11px',
                              color: 'var(--priority-p1)',
                              padding: '2px 7px',
                              borderRadius: 'var(--radius-sm)',
                              background: 'rgba(239, 68, 68, 0.08)',
                              border: '1px solid rgba(239, 68, 68, 0.25)',
                              cursor: 'pointer',
                            }}
                            title="Remove this entire day from this month's accomplishment report"
                          >
                            <Trash2 size={12} />
                            <span>Delete Day</span>
                          </button>
                        </div>
                      </div>

                      {/* Accomplishments List for this Day */}
                      <div className="flex flex-col gap-2.5">
                        {day.accomplishments?.map((acc, aIdx) => {
                          const isAssistantOpen =
                            activeRowAssistant?.dayIdx === dIdx && activeRowAssistant?.accIdx === aIdx;
                          const isDragged = draggedAcc?.dayIdx === dIdx && draggedAcc?.accIdx === aIdx;
                          const isDragOver = dragOverAcc?.dayIdx === dIdx && dragOverAcc?.accIdx === aIdx;

                          return (
                            <div
                              key={aIdx}
                              onDragOver={(e) => {
                                e.preventDefault();
                                if (draggedAcc && draggedAcc.dayIdx === dIdx && draggedAcc.accIdx !== aIdx) {
                                  setDragOverAcc({ dayIdx: dIdx, accIdx: aIdx });
                                }
                              }}
                              onDragLeave={() => setDragOverAcc(null)}
                              onDrop={(e) => {
                                e.preventDefault();
                                if (draggedAcc && draggedAcc.dayIdx === dIdx && draggedAcc.accIdx !== aIdx) {
                                  handleMoveAccomplishment(dIdx, draggedAcc.accIdx, aIdx);
                                }
                                setDraggedAcc(null);
                                setDragOverAcc(null);
                              }}
                              style={{
                                background: 'var(--surface-2)',
                                borderRadius: 'var(--radius-md)',
                                padding: '0.75rem',
                                border: isDragOver
                                  ? '2px dashed var(--role-instructor)'
                                  : isAssistantOpen
                                  ? '1px solid var(--role-instructor)'
                                  : '1px solid var(--border-subtle)',
                                opacity: isDragged ? 0.4 : 1,
                                transition: 'all 0.15s ease',
                                position: 'relative',
                              }}
                            >
                              <div className="flex items-center justify-between" style={{ marginBottom: '6px' }}>
                                <div className="flex items-center gap-1.5">
                                  <div
                                    draggable={true}
                                    onDragStart={(e) => {
                                      e.dataTransfer.setData('text/plain', `${dIdx}:${aIdx}`);
                                      setDraggedAcc({ dayIdx: dIdx, accIdx: aIdx });
                                    }}
                                    onDragEnd={() => {
                                      setDraggedAcc(null);
                                      setDragOverAcc(null);
                                    }}
                                    className="cursor-grab hover:text-white"
                                    style={{ color: 'var(--text-muted)', display: 'flex', alignItems: 'center', padding: '2px' }}
                                    title="Drag to reorder"
                                  >
                                    <GripVertical size={14} />
                                  </div>

                                  <select
                                    value={acc.category || 'STUDENT DEVELOPMENT'}
                                    onChange={(e) => handleUpdateCategory(dIdx, aIdx, e.target.value)}
                                    style={{
                                      background: 'var(--surface-0)',
                                      color: 'var(--role-instructor)',
                                      border: '1px solid rgba(99, 102, 241, 0.3)',
                                      borderRadius: 'var(--radius-sm)',
                                      padding: '2px 8px',
                                      fontSize: '11px',
                                      fontWeight: 700,
                                    }}
                                  >
                                    {ACCOMPLISHMENT_CATEGORIES.map((cat) => (
                                      <option key={cat.id} value={cat.label} style={{ background: '#1c202e', color: '#FFF' }}>
                                        {cat.label}
                                      </option>
                                    ))}
                                  </select>
                                </div>

                                <div className="flex items-center gap-1">
                                  {/* Position Move Controls */}
                                  <div
                                    className="flex items-center"
                                    style={{
                                      background: 'var(--surface-0)',
                                      borderRadius: 'var(--radius-sm)',
                                      border: '1px solid var(--border-subtle)',
                                      padding: '1px 2px',
                                      marginRight: '2px',
                                    }}
                                  >
                                    <button
                                      type="button"
                                      onClick={() => handleMoveAccomplishment(dIdx, aIdx, 0)}
                                      disabled={aIdx === 0}
                                      className="btn btn-ghost"
                                      style={{
                                        padding: '2px 4px',
                                        color: aIdx === 0 ? 'var(--text-muted)' : 'var(--role-instructor)',
                                        cursor: aIdx === 0 ? 'not-allowed' : 'pointer',
                                        opacity: aIdx === 0 ? 0.35 : 1,
                                      }}
                                      title="Move directly to Top"
                                    >
                                      <ArrowUpToLine size={12} />
                                    </button>
                                    <button
                                      type="button"
                                      onClick={() => handleMoveAccomplishment(dIdx, aIdx, aIdx - 1)}
                                      disabled={aIdx === 0}
                                      className="btn btn-ghost"
                                      style={{
                                        padding: '2px 4px',
                                        color: aIdx === 0 ? 'var(--text-muted)' : 'var(--text-secondary)',
                                        cursor: aIdx === 0 ? 'not-allowed' : 'pointer',
                                        opacity: aIdx === 0 ? 0.35 : 1,
                                      }}
                                      title="Move Up"
                                    >
                                      <ChevronUp size={13} />
                                    </button>
                                    <button
                                      type="button"
                                      onClick={() => handleMoveAccomplishment(dIdx, aIdx, aIdx + 1)}
                                      disabled={aIdx === (day.accomplishments?.length || 1) - 1}
                                      className="btn btn-ghost"
                                      style={{
                                        padding: '2px 4px',
                                        color: aIdx === (day.accomplishments?.length || 1) - 1 ? 'var(--text-muted)' : 'var(--text-secondary)',
                                        cursor: aIdx === (day.accomplishments?.length || 1) - 1 ? 'not-allowed' : 'pointer',
                                        opacity: aIdx === (day.accomplishments?.length || 1) - 1 ? 0.35 : 1,
                                      }}
                                      title="Move Down"
                                    >
                                      <ChevronDown size={13} />
                                    </button>
                                  </div>

                                  {/* Inline Grammarly-Style AI Assistant Trigger */}
                                  <button
                                    type="button"
                                    onClick={() => {
                                      if (isAssistantOpen) {
                                        setActiveRowAssistant(null);
                                      } else {
                                        setActiveRowAssistant({
                                          dayIdx: dIdx,
                                          accIdx: aIdx,
                                          originalText: acc.narrative || '',
                                          activeStyle: null,
                                        });
                                      }
                                    }}
                                    className="btn btn-ghost flex items-center gap-1"
                                    style={{
                                      padding: '2px 8px',
                                      fontSize: '11px',
                                      fontWeight: 600,
                                      borderRadius: 'var(--radius-sm)',
                                      background: isAssistantOpen
                                        ? 'rgba(99, 102, 241, 0.25)'
                                        : 'rgba(99, 102, 241, 0.1)',
                                      color: 'var(--role-instructor)',
                                      border: '1px solid rgba(99, 102, 241, 0.3)',
                                      cursor: 'pointer',
                                    }}
                                    title="Grammarly-Style AI Assistant"
                                  >
                                    <Wand2 size={12} />
                                    <span>AI Rewrite</span>
                                  </button>

                                  <button
                                    type="button"
                                    onClick={() => handleRemoveAccomplishment(dIdx, aIdx)}
                                    className="btn btn-ghost"
                                    style={{ padding: '2px 6px', color: 'var(--color-danger)' }}
                                    title="Delete Item"
                                  >
                                    <Trash2 size={13} />
                                  </button>
                                </div>
                              </div>

                              {/* Grammarly-Style Assistant Floating Popover */}
                              {isAssistantOpen && (
                                <div
                                  className="animate-scale-up"
                                  style={{
                                    background: 'var(--surface-1)',
                                    border: '1px solid var(--role-instructor)',
                                    borderRadius: 'var(--radius-md)',
                                    padding: '0.85rem',
                                    marginBottom: '0.65rem',
                                    boxShadow: '0 8px 24px rgba(0, 0, 0, 0.4)',
                                  }}
                                >
                                  <div className="flex items-center justify-between" style={{ marginBottom: '8px' }}>
                                    <div className="flex items-center gap-2">
                                      <Sparkles size={13} style={{ color: 'var(--role-instructor)' }} />
                                      <span style={{ fontSize: '12px', fontWeight: 700, color: 'var(--text-primary)' }}>
                                        Grammarly AI Assistant
                                      </span>
                                      <span
                                        style={{
                                          fontSize: '10px',
                                          padding: '1px 6px',
                                          borderRadius: 'var(--radius-full)',
                                          background: profile.geminiApiKey ? 'rgba(16, 185, 129, 0.15)' : 'rgba(99, 102, 241, 0.15)',
                                          color: profile.geminiApiKey ? 'var(--color-success)' : 'var(--role-instructor)',
                                          fontWeight: 600,
                                        }}
                                      >
                                        {profile.geminiApiKey ? '🟢 Gemini Live AI' : '⚡ Built-in Engine'}
                                      </span>
                                    </div>

                                    <div className="flex items-center gap-2">
                                      <span style={{ fontSize: '10px', color: 'var(--text-muted)' }}>
                                        {isRefiningSingle ? '✨ Polishing...' : 'Click any style to preview'}
                                      </span>
                                      <button
                                        type="button"
                                        onClick={() => setActiveRowAssistant(null)}
                                        className="btn btn-ghost flex items-center gap-1"
                                        style={{ padding: '2px 6px', fontSize: '10px', color: 'var(--text-secondary)' }}
                                      >
                                        <Check size={11} />
                                        <span>Done</span>
                                      </button>
                                    </div>
                                  </div>

                                  {/* Quick 1-Click Action Chips */}
                                  <div className="flex flex-wrap items-center gap-1.5" style={{ marginBottom: '10px' }}>
                                    <button
                                      type="button"
                                      onClick={() => handleRefineSingle(dIdx, aIdx, 'simple')}
                                      disabled={isRefiningSingle}
                                      style={{
                                        padding: '5px 12px',
                                        fontSize: '11px',
                                        fontWeight: 700,
                                        borderRadius: 'var(--radius-sm)',
                                        background:
                                          activeRowAssistant?.activeStyle === 'simple' || refiningMode === 'simple'
                                            ? 'rgba(99, 102, 241, 0.35)'
                                            : 'var(--surface-2)',
                                        border:
                                          activeRowAssistant?.activeStyle === 'simple' || refiningMode === 'simple'
                                            ? '1px solid var(--role-instructor)'
                                            : '1px solid var(--border-medium)',
                                        color: '#FFF',
                                        cursor: isRefiningSingle ? 'not-allowed' : 'pointer',
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: '4px',
                                      }}
                                    >
                                      {refiningMode === 'simple' ? <Sparkles size={11} className="animate-spin" /> : <span>⚡</span>}
                                      <span>Simple & Direct</span>
                                    </button>

                                    <button
                                      type="button"
                                      onClick={() => handleRefineSingle(dIdx, aIdx, 'grammar')}
                                      disabled={isRefiningSingle}
                                      style={{
                                        padding: '5px 12px',
                                        fontSize: '11px',
                                        fontWeight: 700,
                                        borderRadius: 'var(--radius-sm)',
                                        background:
                                          activeRowAssistant?.activeStyle === 'grammar' || refiningMode === 'grammar'
                                            ? 'rgba(99, 102, 241, 0.35)'
                                            : 'var(--surface-2)',
                                        border:
                                          activeRowAssistant?.activeStyle === 'grammar' || refiningMode === 'grammar'
                                            ? '1px solid var(--role-instructor)'
                                            : '1px solid var(--border-medium)',
                                        color: '#FFF',
                                        cursor: isRefiningSingle ? 'not-allowed' : 'pointer',
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: '4px',
                                      }}
                                    >
                                      {refiningMode === 'grammar' ? <Sparkles size={11} className="animate-spin" /> : <span>✏️</span>}
                                      <span>Fix Grammar Only</span>
                                    </button>

                                    <button
                                      type="button"
                                      onClick={() => handleRefineSingle(dIdx, aIdx, 'formal')}
                                      disabled={isRefiningSingle}
                                      style={{
                                        padding: '5px 12px',
                                        fontSize: '11px',
                                        fontWeight: 700,
                                        borderRadius: 'var(--radius-sm)',
                                        background:
                                          activeRowAssistant?.activeStyle === 'formal' || refiningMode === 'formal'
                                            ? 'rgba(99, 102, 241, 0.35)'
                                            : 'var(--surface-2)',
                                        border:
                                          activeRowAssistant?.activeStyle === 'formal' || refiningMode === 'formal'
                                            ? '1px solid var(--role-instructor)'
                                            : '1px solid var(--border-medium)',
                                        color: '#FFF',
                                        cursor: isRefiningSingle ? 'not-allowed' : 'pointer',
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: '4px',
                                      }}
                                    >
                                      {refiningMode === 'formal' ? <Sparkles size={11} className="animate-spin" /> : <span>🏛️</span>}
                                      <span>Formal Faculty</span>
                                    </button>

                                    <button
                                      type="button"
                                      onClick={() => handleRefineSingle(dIdx, aIdx, 'shorten')}
                                      disabled={isRefiningSingle}
                                      style={{
                                        padding: '5px 12px',
                                        fontSize: '11px',
                                        fontWeight: 700,
                                        borderRadius: 'var(--radius-sm)',
                                        background:
                                          activeRowAssistant?.activeStyle === 'shorten' || refiningMode === 'shorten'
                                            ? 'rgba(99, 102, 241, 0.35)'
                                            : 'var(--surface-2)',
                                        border:
                                          activeRowAssistant?.activeStyle === 'shorten' || refiningMode === 'shorten'
                                            ? '1px solid var(--role-instructor)'
                                            : '1px solid var(--border-medium)',
                                        color: '#FFF',
                                        cursor: isRefiningSingle ? 'not-allowed' : 'pointer',
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: '4px',
                                      }}
                                    >
                                      {refiningMode === 'shorten' ? <Sparkles size={11} className="animate-spin" /> : <span>✂️</span>}
                                      <span>Shorten Words</span>
                                    </button>

                                    {/* Revert to Original Draft Button */}
                                    {activeRowAssistant?.originalText && (
                                      <button
                                        type="button"
                                        onClick={() => handleRevertOriginal(dIdx, aIdx)}
                                        disabled={isRefiningSingle}
                                        style={{
                                          padding: '5px 10px',
                                          fontSize: '11px',
                                          fontWeight: 600,
                                          borderRadius: 'var(--radius-sm)',
                                          background: 'transparent',
                                          border: '1px dashed var(--border-medium)',
                                          color: 'var(--text-muted)',
                                          cursor: isRefiningSingle ? 'not-allowed' : 'pointer',
                                          display: 'flex',
                                          alignItems: 'center',
                                          gap: '4px',
                                        }}
                                        title="Revert back to your original unedited text"
                                      >
                                        <Undo2 size={11} />
                                        <span>Original</span>
                                      </button>
                                    )}
                                  </div>

                                  {/* Optional Custom Prompt / Instruction Box */}
                                  <div className="flex items-center gap-2" style={{ paddingTop: '6px', borderTop: '1px solid var(--border-subtle)' }}>
                                    <input
                                      type="text"
                                      value={customPrompt}
                                      onChange={(e) => setCustomPrompt(e.target.value)}
                                      onKeyDown={(e) => {
                                        if (e.key === 'Enter') {
                                          handleRefineSingle(dIdx, aIdx, 'custom', customPrompt);
                                        }
                                      }}
                                      placeholder="Optional: Tell AI custom instructions (e.g. 'make it about lab quiz')..."
                                      style={{
                                        flex: 1,
                                        background: 'var(--surface-0)',
                                        border: '1px solid var(--border-medium)',
                                        borderRadius: 'var(--radius-sm)',
                                        padding: '6px 10px',
                                        fontSize: '11px',
                                        color: 'var(--text-primary)',
                                      }}
                                    />
                                    <button
                                      type="button"
                                      onClick={() => handleRefineSingle(dIdx, aIdx, 'custom', customPrompt)}
                                      disabled={isRefiningSingle}
                                      className="btn btn-primary flex items-center gap-1"
                                      style={{ padding: '6px 14px', fontSize: '11px', fontWeight: 600 }}
                                    >
                                      <Send size={12} />
                                      <span>{isRefiningSingle ? '...' : 'Apply'}</span>
                                    </button>
                                  </div>
                                </div>
                              )}

                              <textarea
                                rows={2}
                                value={acc.narrative || ''}
                                onChange={(e) => handleUpdateNarrative(dIdx, aIdx, e.target.value)}
                                placeholder="Describe accomplishment or activity conducted..."
                                style={{
                                  width: '100%',
                                  background: 'transparent',
                                  border: '1px solid var(--border-subtle)',
                                  borderRadius: 'var(--radius-sm)',
                                  color: 'var(--text-primary)',
                                  fontSize: 'var(--text-xs)',
                                  padding: '0.5rem',
                                  resize: 'vertical',
                                }}
                              />

                              {/* Nested Class Table in Editor */}
                              {acc.classes && (
                                <div style={{ marginTop: '8px' }}>
                                  <div className="flex items-center justify-between" style={{ marginBottom: '4px' }}>
                                    <span
                                      style={{
                                        fontSize: '10px',
                                        fontWeight: 700,
                                        color: 'var(--text-muted)',
                                        textTransform: 'uppercase',
                                      }}
                                    >
                                      Class Teaching Schedule Table:
                                    </span>
                                    <button
                                      type="button"
                                      onClick={() => handleAddClass(dIdx, aIdx)}
                                      className="btn btn-ghost flex items-center gap-1"
                                      style={{
                                        fontSize: '11px',
                                        color: 'var(--role-instructor)',
                                        padding: '2px 6px',
                                        borderRadius: 'var(--radius-sm)',
                                        background: 'rgba(99, 102, 241, 0.1)',
                                      }}
                                      title="Add an extra class slot for this day"
                                    >
                                      <Plus size={11} />
                                      <span>Add Class Slot</span>
                                    </button>
                                  </div>

                                  <div className="flex flex-col gap-1.5">
                                    {acc.classes.map((cls, cIdx) => (
                                      <div
                                        key={cIdx}
                                        className="flex items-center gap-2"
                                        style={{
                                          background: 'var(--surface-1)',
                                          padding: '4px 8px',
                                          borderRadius: 'var(--radius-sm)',
                                          border: '1px solid var(--border-subtle)',
                                        }}
                                      >
                                        <input
                                          type="text"
                                          value={cls.time || ''}
                                          onChange={(e) =>
                                            handleUpdateClass(dIdx, aIdx, cIdx, 'time', e.target.value)
                                          }
                                          placeholder="Time (e.g. 1 PM - 2:30 PM)"
                                          style={{
                                            flex: '1 1 25%',
                                            background: 'transparent',
                                            border: 'none',
                                            color: 'var(--role-instructor)',
                                            fontSize: '11px',
                                            fontWeight: 600,
                                          }}
                                        />
                                        <input
                                          type="text"
                                          value={cls.codeAndDesc || ''}
                                          onChange={(e) =>
                                            handleUpdateClass(dIdx, aIdx, cIdx, 'codeAndDesc', e.target.value)
                                          }
                                          placeholder="Course Code & Description"
                                          style={{
                                            flex: '2 1 45%',
                                            background: 'transparent',
                                            border: 'none',
                                            color: 'var(--text-primary)',
                                            fontSize: '11px',
                                          }}
                                        />
                                        <input
                                          type="text"
                                          value={cls.courseAndYear || ''}
                                          onChange={(e) =>
                                            handleUpdateClass(dIdx, aIdx, cIdx, 'courseAndYear', e.target.value)
                                          }
                                          placeholder="Section (e.g. BSCS 2A)"
                                          style={{
                                            flex: '1 1 20%',
                                            background: 'transparent',
                                            border: 'none',
                                            color: 'var(--text-secondary)',
                                            fontSize: '11px',
                                          }}
                                        />
                                        <button
                                          type="button"
                                          onClick={() => handleRemoveClass(dIdx, aIdx, cIdx)}
                                          className="btn btn-ghost"
                                          style={{ padding: '2px 4px', color: 'var(--color-danger)', flexShrink: 0 }}
                                          title="Remove this class slot (e.g. for half-day / suspended classes)"
                                        >
                                          <Trash2 size={12} />
                                        </button>
                                      </div>
                                    ))}

                                    {acc.classes.length === 0 && (
                                      <p style={{ fontSize: '11px', color: 'var(--text-muted)', fontStyle: 'italic', padding: '4px 0' }}>
                                        No classes scheduled for this day (Click "+ Add Class Slot" to add one).
                                      </p>
                                    )}
                                  </div>
                                </div>
                              )}
                            </div>
                          );
                        })}

                        {/* Add Activity Buttons */}
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => handleAddAccomplishment(dIdx, 'bottom')}
                            className="btn btn-ghost flex-1 flex items-center justify-center gap-1.5"
                            style={{
                              padding: '0.4rem',
                              fontSize: 'var(--text-xs)',
                              border: '1px dashed var(--border-medium)',
                              borderRadius: 'var(--radius-md)',
                              color: 'var(--text-secondary)',
                            }}
                          >
                            <Plus size={13} />
                            <span>Add Accomplishment Row (Bottom)</span>
                          </button>

                          <button
                            type="button"
                            onClick={() => handleAddAccomplishment(dIdx, 'top')}
                            className="btn btn-ghost flex items-center justify-center gap-1.5"
                            style={{
                              padding: '0.4rem 0.8rem',
                              fontSize: 'var(--text-xs)',
                              border: '1px dashed var(--border-medium)',
                              borderRadius: 'var(--radius-md)',
                              color: 'var(--role-instructor)',
                              background: 'rgba(99, 102, 241, 0.08)',
                            }}
                            title="Add a new accomplishment row at the top of this day"
                          >
                            <ArrowUpToLine size={13} />
                            <span>Add on Top</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}

                  {/* Bottom Action: Add Custom Date / Weekend Duty */}
                  <div className="flex items-center justify-center py-4">
                    <button
                      type="button"
                      onClick={() => setIsAddDayModalOpen(true)}
                      className="btn btn-ghost flex items-center gap-2"
                      style={{
                        padding: '0.6rem 1.35rem',
                        fontSize: 'var(--text-xs)',
                        fontWeight: 600,
                        borderRadius: 'var(--radius-lg)',
                        background: 'rgba(99, 102, 241, 0.1)',
                        border: '1px dashed rgba(99, 102, 241, 0.35)',
                        color: 'var(--role-instructor)',
                        cursor: 'pointer',
                      }}
                    >
                      <Plus size={15} />
                      <span>Add Custom Date / Authorized Weekend Duty</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* 3. Add Custom Date / Authorized Weekend Modal */}
        {isAddDayModalOpen && (
          <div
            style={{
              position: 'fixed',
              inset: 0,
              zIndex: 10001,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              background: 'rgba(0, 0, 0, 0.75)',
              backdropFilter: 'blur(6px)',
            }}
            onClick={() => setIsAddDayModalOpen(false)}
          >
            <div
              className="glass-panel animate-scale-up"
              style={{
                width: '100%',
                maxWidth: '450px',
                padding: '1.5rem',
                borderRadius: 'var(--radius-xl)',
                background: 'var(--surface-1)',
                border: '1px solid rgba(99, 102, 241, 0.4)',
                boxShadow: '0 25px 60px rgba(0, 0, 0, 0.8)',
              }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between" style={{ marginBottom: '1.2rem' }}>
                <div className="flex items-center gap-2">
                  <div
                    style={{
                      width: '32px',
                      height: '32px',
                      borderRadius: 'var(--radius-md)',
                      background: 'rgba(99, 102, 241, 0.2)',
                      color: 'var(--role-instructor)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <Calendar size={18} />
                  </div>
                  <h4 style={{ fontSize: 'var(--text-base)', fontWeight: 700, color: 'var(--text-primary)' }}>
                    Add Date / Weekend Duty
                  </h4>
                </div>
                <button
                  type="button"
                  onClick={() => setIsAddDayModalOpen(false)}
                  className="btn btn-ghost"
                  style={{ padding: '0.3rem', color: 'var(--text-muted)' }}
                >
                  <X size={16} />
                </button>
              </div>

              <form onSubmit={handleAddCustomDay} className="flex flex-col gap-3.5">
                <div>
                  <label style={{ display: 'block', fontSize: 'var(--text-xs)', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '0.4rem' }}>
                    Day of the Month (1 – {getDaysInMonth(new Date(selectedYear, selectedMonth, 1))})
                  </label>
                  <input
                    type="number"
                    min="1"
                    max={getDaysInMonth(new Date(selectedYear, selectedMonth, 1))}
                    value={newDayNumber}
                    onChange={(e) => setNewDayNumber(e.target.value)}
                    className="input-control"
                    required
                    autoFocus
                  />
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: 'var(--text-xs)', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '0.4rem' }}>
                    Official Memo / Administrative Authority (Optional)
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Memo No. 12, s. 2026 / Special Order #04 / OB"
                    value={newDayMemoRef}
                    onChange={(e) => setNewDayMemoRef(e.target.value)}
                    className="input-control"
                  />
                  <span style={{ fontSize: '10px', color: 'var(--text-muted)', marginTop: '0.25rem', display: 'block' }}>
                    Sanctions weekend, holiday, or special non-working duty for audit and HR compliance.
                  </span>
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: 'var(--text-xs)', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '0.4rem' }}>
                    Accomplishment Category
                  </label>
                  <select
                    value={newDayCategory}
                    onChange={(e) => setNewDayCategory(e.target.value)}
                    className="input-control"
                  >
                    {ACCOMPLISHMENT_CATEGORIES.map((cat) => (
                      <option key={cat.id || cat} value={cat.label || cat} style={{ background: '#1c202e', color: '#FFF' }}>
                        {cat.label || cat}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="flex items-center justify-end gap-2" style={{ marginTop: '0.85rem', paddingTop: '0.85rem', borderTop: '1px solid var(--border-subtle)' }}>
                  <button
                    type="button"
                    onClick={() => setIsAddDayModalOpen(false)}
                    className="btn btn-ghost"
                    style={{ fontSize: 'var(--text-xs)' }}
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="btn btn-primary"
                    style={{ fontSize: 'var(--text-xs)', padding: '0.45rem 1.1rem' }}
                  >
                    Add to Report
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </>,
      document.body
    )}

      {/* 2. Isolated Print Portal Document mounted directly into #print-portal-root */}
      {createPortal(
        <div id="instraplan-printable-document" className="print-only-container">
          <ReportPrintDocument
            facultyProfile={profile}
            periodCovered={periodCovered}
            daysData={daysData}
            includeLetterhead={includeLetterhead}
          />
        </div>,
        document.getElementById('print-portal-root') || document.body
      )}
    </>
  );
}
