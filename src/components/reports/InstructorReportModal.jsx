import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { createPortal } from 'react-dom';
import { useAppContext } from '../../hooks/useAppContext.js';
import {
  getFacultyProfile,
  saveFacultyProfile,
  DEFAULT_REMARKS,
  ACCOMPLISHMENT_CATEGORIES,
} from '../../lib/reportTemplate.js';
import { extractMonthlyData, synthesizeReportWithAI } from '../../lib/aiReportGenerator.js';
import ReportPrintDocument from './ReportPrintDocument.jsx';
import {
  X,
  Printer,
  Sparkles,
  Calendar,
  Settings,
  Plus,
  Trash2,
  Eye,
  Edit3,
  Check,
} from 'lucide-react';
import { getDaysInMonth } from 'date-fns';

const MONTH_OPTIONS = [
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

export default function InstructorReportModal({ isOpen, onClose }) {
  const { roles, tasks, schedule, showToast } = useAppContext();

  // Find the actual Instructor role ID dynamically
  const instructorRole = roles?.find((r) => r.name?.toLowerCase().includes('instructor')) || roles?.[0];
  const instructorRoleId = instructorRole?.id || 'role-1';

  // Selected month & year (defaults to August 2026 or current active date)
  const [selectedMonth, setSelectedMonth] = useState(7); // August (0-indexed)
  const [selectedYear, setSelectedYear] = useState(2026);

  // Profile & Settings
  const [profile, setProfile] = useState(getFacultyProfile());
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);

  // Report Data state
  const [daysData, setDaysData] = useState([]);
  const [isGeneratingAI, setIsGeneratingAI] = useState(false);
  const [activeTab, setActiveTab] = useState('editor'); // 'editor' | 'preview'

  // Computed period covered label (e.g. "AUGUST 1 - 31, 2026")
  const periodCovered = useMemo(() => {
    const monthName = MONTH_OPTIONS[selectedMonth]?.label?.toUpperCase() || 'AUGUST';
    const lastDay = getDaysInMonth(new Date(selectedYear, selectedMonth, 1));
    return `${monthName} 1 - ${lastDay}, ${selectedYear}`;
  }, [selectedMonth, selectedYear]);

  // Load initial data whenever month, year, tasks, or schedule changes
  useEffect(() => {
    if (isOpen) {
      const extracted = extractMonthlyData({
        year: selectedYear,
        month: selectedMonth,
        tasks,
        schedule,
        roles,
        instructorRoleId,
      });
      setDaysData(extracted);
    }
  }, [isOpen, selectedMonth, selectedYear, tasks, schedule, roles, instructorRoleId]);

  // Save profile changes
  const handleSaveProfile = (updatedProfile) => {
    setProfile(updatedProfile);
    saveFacultyProfile(updatedProfile);
  };

  // Trigger AI synthesis with robust fallback & toasts
  const handleAISynthesize = async () => {
    setIsGeneratingAI(true);
    try {
      const result = await synthesizeReportWithAI({
        daysData,
        facultyProfile: profile,
        periodCovered,
        apiKey: profile.geminiApiKey,
      });

      if (result.data) {
        setDaysData(result.data);
      }

      if (result.success) {
        showToast(result.message || 'Accomplishment report successfully refined!', 'success', 'AI Synthesis');
      } else {
        showToast(
          result.error ? `Gemini API Error: ${result.error}. Applied local academic polish.` : 'Applied local academic polish.',
          'warning',
          'AI Refine'
        );
      }
    } catch (err) {
      console.error('Error during AI synthesis:', err);
      showToast('Error during AI synthesis: ' + err.message, 'error', 'AI Error');
    } finally {
      setIsGeneratingAI(false);
    }
  };

  // 100% Immutable and pure handlers for updating cell contents (Fixes StrictMode multi-add bug)
  const handleUpdateNarrative = useCallback((dayIdx, accIdx, value) => {
    setDaysData((prev) =>
      prev.map((day, dIdx) => {
        if (dIdx !== dayIdx) return day;
        return {
          ...day,
          accomplishments: day.accomplishments.map((acc, aIdx) =>
            aIdx === accIdx ? { ...acc, narrative: value } : acc
          ),
        };
      })
    );
  }, []);

  const handleUpdateCategory = useCallback((dayIdx, accIdx, value) => {
    setDaysData((prev) =>
      prev.map((day, dIdx) => {
        if (dIdx !== dayIdx) return day;
        return {
          ...day,
          accomplishments: day.accomplishments.map((acc, aIdx) =>
            aIdx === accIdx ? { ...acc, category: value } : acc
          ),
        };
      })
    );
  }, []);

  const handleUpdateRemarks = useCallback((dayIdx, value) => {
    setDaysData((prev) =>
      prev.map((day, dIdx) => (dIdx === dayIdx ? { ...day, remarks: value } : day))
    );
  }, []);

  const handleAddAccomplishment = useCallback((dayIdx) => {
    setDaysData((prev) =>
      prev.map((day, dIdx) => {
        if (dIdx !== dayIdx) return day;
        return {
          ...day,
          accomplishments: [
            ...(day.accomplishments || []),
            {
              category: 'STUDENT DEVELOPMENT',
              narrative: '',
              classes: [],
            },
          ],
        };
      })
    );
  }, []);

  const handleRemoveAccomplishment = useCallback((dayIdx, accIdx) => {
    setDaysData((prev) =>
      prev.map((day, dIdx) => {
        if (dIdx !== dayIdx) return day;
        return {
          ...day,
          accomplishments: day.accomplishments.filter((_, aIdx) => aIdx !== accIdx),
        };
      })
    );
  }, []);

  // Trigger Print dialog
  const handlePrint = () => {
    window.print();
  };

  if (!isOpen) return null;

  // Summary Metrics
  const totalClassesCount = daysData.reduce(
    (acc, day) => acc + (day.accomplishments?.reduce((cAcc, a) => cAcc + (a.classes?.length || 0), 0) || 0),
    0
  );

  const printPortalRoot = typeof document !== 'undefined' ? document.getElementById('print-portal-root') : null;

  return (
    <>
      {/* 1. Interactive Modal Workspace (Hidden strictly during print) */}
      <div
        className="modal-overlay no-print"
        style={{
          position: 'fixed',
          inset: 0,
          background: 'rgba(5, 7, 12, 0.85)',
          backdropFilter: 'blur(16px)',
          WebkitBackdropFilter: 'blur(16px)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 1000,
          padding: '1.25rem',
        }}
        onClick={(e) => {
          if (e.target === e.currentTarget) onClose();
        }}
      >
        <div
          className="glass-card flex flex-col"
          style={{
            width: '100%',
            maxWidth: '1100px',
            maxHeight: '92vh',
            borderRadius: 'var(--radius-xl)',
            background: 'var(--surface-1)',
            border: '1px solid var(--border-medium)',
            boxShadow: '0 25px 60px rgba(0, 0, 0, 0.65)',
            overflow: 'hidden',
          }}
        >
          {/* Top Modal Header */}
          <div
            className="flex items-center justify-between"
            style={{
              padding: '1.25rem 1.75rem',
              borderBottom: '1px solid var(--border-subtle)',
              background: 'rgba(255, 255, 255, 0.02)',
            }}
          >
            <div className="flex items-center gap-3">
              <div
                style={{
                  width: '38px',
                  height: '38px',
                  borderRadius: 'var(--radius-md)',
                  background: 'linear-gradient(135deg, var(--role-instructor), #4338ca)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#FFF',
                  boxShadow: '0 0 15px rgba(99, 102, 241, 0.35)',
                }}
              >
                <Printer size={20} />
              </div>
              <div>
                <h2 style={{ fontSize: 'var(--text-lg)', fontWeight: 700, color: 'var(--text-primary)' }}>
                  Monthly Accomplishment Report Generator
                </h2>
                <p style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)' }}>
                  Official Academic Format (SY 2026-2027) · Bachelor of Science in Computer Science
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => setIsSettingsOpen(!isSettingsOpen)}
                className="btn btn-ghost"
                title="Faculty Profile & Institutional Settings"
                style={{
                  color: isSettingsOpen ? 'var(--role-instructor)' : 'var(--text-secondary)',
                  border: isSettingsOpen ? '1px solid var(--role-instructor)' : '1px solid var(--border-subtle)',
                }}
              >
                <Settings size={16} />
                <span className="hide-on-mobile" style={{ fontSize: 'var(--text-xs)' }}>Faculty Profile</span>
              </button>

              <button
                onClick={onClose}
                className="btn btn-ghost"
                style={{ padding: '8px', color: 'var(--text-muted)' }}
              >
                <X size={20} />
              </button>
            </div>
          </div>

          {/* Profile & Settings Collapsible Drawer */}
          {isSettingsOpen && (
            <div
              style={{
                padding: '1.25rem 1.75rem',
                background: 'rgba(15, 23, 42, 0.65)',
                borderBottom: '1px solid var(--border-subtle)',
              }}
            >
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1rem' }}>
                <div>
                  <label style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)', display: 'block', marginBottom: '4px' }}>
                    Faculty Name
                  </label>
                  <input
                    type="text"
                    className="input-field"
                    value={profile.facultyName}
                    onChange={(e) => handleSaveProfile({ ...profile, facultyName: e.target.value })}
                    placeholder="e.g. JERALD C. PALECPEC"
                    style={{ width: '100%', fontSize: 'var(--text-xs)', padding: '0.5rem 0.75rem' }}
                  />
                </div>

                <div>
                  <label style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)', display: 'block', marginBottom: '4px' }}>
                    Department / College
                  </label>
                  <input
                    type="text"
                    className="input-field"
                    value={profile.department}
                    onChange={(e) => handleSaveProfile({ ...profile, department: e.target.value })}
                    placeholder="e.g. BACHELOR OF SCIENCE IN COMPUTER SCIENCE"
                    style={{ width: '100%', fontSize: 'var(--text-xs)', padding: '0.5rem 0.75rem' }}
                  />
                </div>

                <div>
                  <label style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)', display: 'block', marginBottom: '4px' }}>
                    Program Chair / Noted By
                  </label>
                  <input
                    type="text"
                    className="input-field"
                    value={profile.programChairName}
                    onChange={(e) => handleSaveProfile({ ...profile, programChairName: e.target.value })}
                    placeholder="e.g. MELIDIOSSA V. PAGUDPUD, DIT"
                    style={{ width: '100%', fontSize: 'var(--text-xs)', padding: '0.5rem 0.75rem' }}
                  />
                </div>

                <div>
                  <label style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)', display: 'block', marginBottom: '4px' }}>
                    Google Gemini API Key (Optional)
                  </label>
                  <input
                    type="password"
                    className="input-field"
                    value={profile.geminiApiKey || ''}
                    onChange={(e) => handleSaveProfile({ ...profile, geminiApiKey: e.target.value })}
                    placeholder="AI Key for smart narrative polish"
                    style={{ width: '100%', fontSize: 'var(--text-xs)', padding: '0.5rem 0.75rem' }}
                  />
                </div>
              </div>
            </div>
          )}

          {/* Month Selector & Controls Bar */}
          <div
            className="flex items-center justify-between flex-wrap gap-3"
            style={{
              padding: '1rem 1.75rem',
              borderBottom: '1px solid var(--border-subtle)',
              background: 'var(--surface-0)',
            }}
          >
            {/* Month & Year Selectors */}
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2">
                <Calendar size={16} style={{ color: 'var(--role-instructor)' }} />
                <select
                  value={selectedMonth}
                  onChange={(e) => setSelectedMonth(parseInt(e.target.value, 10))}
                  style={{
                    background: 'var(--surface-2)',
                    color: 'var(--text-primary)',
                    border: '1px solid var(--border-medium)',
                    borderRadius: 'var(--radius-md)',
                    padding: '0.45rem 0.75rem',
                    fontSize: 'var(--text-sm)',
                    fontWeight: 600,
                    cursor: 'pointer',
                  }}
                >
                  {MONTH_OPTIONS.map((m) => (
                    <option key={m.value} value={m.value}>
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
                    padding: '0.45rem 0.75rem',
                    fontSize: 'var(--text-sm)',
                    fontWeight: 600,
                    cursor: 'pointer',
                  }}
                >
                  <option value={2026}>2026</option>
                  <option value={2027}>2027</option>
                </select>
              </div>

              {/* View Switcher Tabs */}
              <div
                style={{
                  display: 'flex',
                  background: 'var(--surface-2)',
                  borderRadius: 'var(--radius-md)',
                  padding: '3px',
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

            {/* Quick Metrics & Actions */}
            <div className="flex items-center gap-3">
              <div className="hide-on-mobile flex items-center gap-4 text-xs" style={{ color: 'var(--text-secondary)' }}>
                <span>📅 <strong>{daysData.length}</strong> Days</span>
                <span>🎓 <strong>{totalClassesCount}</strong> Teaching Slots</span>
              </div>

              {/* AI Polish Button */}
              <button
                onClick={handleAISynthesize}
                disabled={isGeneratingAI}
                className="btn btn-secondary flex items-center gap-2"
                style={{
                  padding: '0.45rem 0.9rem',
                  fontSize: 'var(--text-xs)',
                  borderColor: 'rgba(99, 102, 241, 0.4)',
                  background: 'rgba(99, 102, 241, 0.1)',
                  color: 'var(--role-instructor)',
                }}
              >
                <Sparkles size={14} className={isGeneratingAI ? 'animate-spin' : ''} />
                <span>{isGeneratingAI ? 'Polishing...' : 'AI Refine'}</span>
              </button>

              {/* Print / Export Button */}
              <button
                onClick={handlePrint}
                className="btn btn-primary flex items-center gap-2"
                style={{ padding: '0.45rem 1.1rem', fontSize: 'var(--text-xs)', fontWeight: 600 }}
              >
                <Printer size={15} />
                <span>Print / Save PDF</span>
              </button>
            </div>
          </div>

          {/* Main Body: Table Editor vs. Print Preview */}
          <div style={{ flex: 1, overflowY: 'auto', padding: '1.5rem', background: 'var(--surface-0)' }}>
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
                />
              </div>
            ) : (
              /* Interactive Table Editor */
              <div className="flex flex-col gap-4">
                {daysData.map((day, dIdx) => (
                  <div
                    key={day.id || dIdx}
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
                      </div>

                      {/* Remarks Select */}
                      <div className="flex items-center gap-2">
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
                          {DEFAULT_REMARKS.map((r) => (
                            <option key={r} value={r}>
                              {r}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    {/* Accomplishments List for this Day */}
                    <div className="flex flex-col gap-2.5">
                      {day.accomplishments?.map((acc, aIdx) => (
                        <div
                          key={aIdx}
                          style={{
                            background: 'var(--surface-2)',
                            borderRadius: 'var(--radius-md)',
                            padding: '0.75rem',
                            border: '1px solid var(--border-subtle)',
                          }}
                        >
                          <div className="flex items-center justify-between" style={{ marginBottom: '6px' }}>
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
                                <option key={cat.id} value={cat.label}>
                                  {cat.label}
                                </option>
                              ))}
                            </select>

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
                          {acc.classes && acc.classes.length > 0 && (
                            <div style={{ marginTop: '6px' }}>
                              <span style={{ fontSize: '10px', fontWeight: 600, color: 'var(--text-muted)', textTransform: 'uppercase' }}>
                                Class Teaching Schedule Slots ({acc.classes.length}):
                              </span>
                              <div className="flex flex-col gap-1" style={{ marginTop: '4px' }}>
                                {acc.classes.map((cls, cIdx) => (
                                  <div
                                    key={cIdx}
                                    className="flex items-center justify-between text-xs"
                                    style={{
                                      background: 'var(--surface-0)',
                                      padding: '4px 8px',
                                      borderRadius: 'var(--radius-sm)',
                                      border: '1px solid var(--border-subtle)',
                                    }}
                                  >
                                    <span style={{ color: 'var(--role-instructor)', fontWeight: 600 }}>{cls.time}</span>
                                    <span style={{ color: 'var(--text-primary)' }}>{cls.codeAndDesc}</span>
                                    <span style={{ color: 'var(--text-secondary)' }}>{cls.courseAndYear}</span>
                                  </div>
                                ))}
                              </div>
                            </div>
                          )}
                        </div>
                      ))}

                      {/* Add Extra Accomplishment Item for this day */}
                      <button
                        type="button"
                        onClick={() => handleAddAccomplishment(dIdx)}
                        className="btn btn-ghost flex items-center gap-1.5 justify-center"
                        style={{
                          fontSize: '11px',
                          padding: '6px',
                          color: 'var(--text-muted)',
                          border: '1px dashed var(--border-subtle)',
                          borderRadius: 'var(--radius-md)',
                          cursor: 'pointer',
                        }}
                      >
                        <Plus size={12} />
                        <span>Add Accomplishment Row</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* 2. Pure Print Document Portal (Mounted into #print-portal-root for 100% clean single-job print) */}
      {printPortalRoot &&
        createPortal(
          <div className="print-only-container">
            <ReportPrintDocument
              facultyProfile={profile}
              periodCovered={periodCovered}
              daysData={daysData}
            />
          </div>,
          printPortalRoot
        )}
    </>
  );
}
