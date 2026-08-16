import React, { useState, useEffect } from 'react';
import Modal from '../ui/Modal.jsx';
import Button from '../ui/Button.jsx';
import { useAppContext } from '../../hooks/useAppContext.js';
import { Calendar, Clock, MapPin, Save, Plus, Trash2, CheckCircle2 } from 'lucide-react';

const DAYS_OF_WEEK = [
  { id: 'monday', label: 'Monday', short: 'Mon' },
  { id: 'tuesday', label: 'Tuesday', short: 'Tue' },
  { id: 'wednesday', label: 'Wednesday', short: 'Wed' },
  { id: 'thursday', label: 'Thursday', short: 'Thu' },
  { id: 'friday', label: 'Friday', short: 'Fri' },
  { id: 'saturday', label: 'Saturday', short: 'Sat' },
  { id: 'sunday', label: 'Sunday', short: 'Sun' },
];

export default function ScheduleForm({
  isOpen,
  onClose,
  scheduleToEdit = null,
  defaultRoleId = null,
  defaultDay = 'monday',
  defaultStartTime = '09:00',
  defaultEndTime = '10:30',
}) {
  const { roles, schedule, createSchedule, updateSchedule, deleteSchedule, confirmAction } = useAppContext();

  const [title, setTitle] = useState('');
  const [roleId, setRoleId] = useState('');
  const [location, setLocation] = useState('');
  const [selectedDays, setSelectedDays] = useState(['monday']);
  const [startTime, setStartTime] = useState('09:00');
  const [endTime, setEndTime] = useState('10:30');
  const [effectiveFrom, setEffectiveFrom] = useState('');
  const [effectiveUntil, setEffectiveUntil] = useState('');
  const [notes, setNotes] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  // Find existing sister sessions that share the same class title and role
  useEffect(() => {
    if (!isOpen) {
      setSuccessMsg('');
      setError('');
      return;
    }

    if (scheduleToEdit) {
      setTitle(scheduleToEdit.title || '');
      setRoleId(scheduleToEdit.role_id || roles[0]?.id || '');
      setLocation(scheduleToEdit.location || '');
      setStartTime(scheduleToEdit.start_time ? scheduleToEdit.start_time.substring(0, 5) : '09:00');
      setEndTime(scheduleToEdit.end_time ? scheduleToEdit.end_time.substring(0, 5) : '10:30');
      setEffectiveFrom(scheduleToEdit.effective_from ? scheduleToEdit.effective_from.split('T')[0] : '');
      setEffectiveUntil(scheduleToEdit.effective_until ? scheduleToEdit.effective_until.split('T')[0] : '');
      setNotes(scheduleToEdit.notes || '');

      // Check if there are other sessions with identical title & role
      const matching = schedule.filter(
        (s) =>
          s.title.trim().toLowerCase() === scheduleToEdit.title.trim().toLowerCase() &&
          s.role_id === scheduleToEdit.role_id
      );

      if (matching.length > 0) {
        const days = Array.from(new Set(matching.map((s) => s.day_of_week)));
        setSelectedDays(days.length > 0 ? days : [scheduleToEdit.day_of_week || 'monday']);
      } else {
        setSelectedDays([scheduleToEdit.day_of_week || 'monday']);
      }
    } else {
      setTitle('');
      setRoleId(defaultRoleId || roles[0]?.id || '');
      setLocation('');
      setSelectedDays([defaultDay || 'monday']);
      setStartTime(defaultStartTime || '09:00');
      setEndTime(defaultEndTime || '10:30');
      setEffectiveFrom('');
      setEffectiveUntil('');
      setNotes('');
    }
    setError('');
    setSuccessMsg('');
  }, [scheduleToEdit, defaultRoleId, defaultDay, defaultStartTime, defaultEndTime, roles, isOpen, schedule]);

  const toggleDay = (dayId) => {
    if (selectedDays.includes(dayId)) {
      if (selectedDays.length > 1) {
        setSelectedDays(selectedDays.filter((d) => d !== dayId));
      }
    } else {
      setSelectedDays([...selectedDays, dayId]);
    }
  };

  const applyPreset = (presetDays) => {
    setSelectedDays(presetDays);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title.trim()) {
      setError('Class / Session title is required');
      return;
    }
    if (!roleId) {
      setError('Please assign a workspace role');
      return;
    }
    if (!startTime || !endTime) {
      setError('Start time and End time are required');
      return;
    }
    if (selectedDays.length === 0) {
      setError('Please select at least one day of the week');
      return;
    }

    setIsSubmitting(true);
    setError('');
    setSuccessMsg('');

    try {
      const basePayload = {
        role_id: roleId,
        title: title.trim(),
        location: location.trim(),
        start_time: startTime.length === 5 ? `${startTime}:00` : startTime,
        end_time: endTime.length === 5 ? `${endTime}:00` : endTime,
        effective_from: effectiveFrom || null,
        effective_until: effectiveUntil || null,
        notes: notes.trim(),
      };

      if (scheduleToEdit) {
        // Find existing matching sessions with same title and role
        const matching = schedule.filter(
          (s) =>
            s.title.trim().toLowerCase() === scheduleToEdit.title.trim().toLowerCase() &&
            s.role_id === scheduleToEdit.role_id
        );

        // Track which sessions were updated or kept
        const existingDaysMap = new Map();
        matching.forEach((s) => existingDaysMap.set(s.day_of_week, s));

        // 1. Update matching sessions for days that remain selected
        for (const day of selectedDays) {
          if (existingDaysMap.has(day)) {
            const existingItem = existingDaysMap.get(day);
            await updateSchedule(existingItem.id, {
              ...basePayload,
              day_of_week: day,
            });
          } else if (matching.length === 1 && !selectedDays.includes(matching[0].day_of_week)) {
            // If the user changed the single day (e.g. from Monday to Tuesday)
            await updateSchedule(matching[0].id, {
              ...basePayload,
              day_of_week: day,
            });
          } else {
            // Create newly added day
            await createSchedule({
              ...basePayload,
              day_of_week: day,
            });
          }
        }

        // 2. Remove sessions for days that were deselected
        for (const [day, item] of existingDaysMap.entries()) {
          if (!selectedDays.includes(day) && matching.length > 1) {
            await deleteSchedule(item.id);
          }
        }
      } else {
        // Create recurring sessions for ALL selected days
        for (const day of selectedDays) {
          await createSchedule({
            ...basePayload,
            day_of_week: day,
          });
        }
      }

      setSuccessMsg(`Saved class schedule across ${selectedDays.length} day(s)!`);
      setTimeout(() => {
        onClose();
      }, 500);
    } catch (err) {
      setError(err.message || 'Failed to save schedule');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDelete = () => {
    if (!scheduleToEdit) return;
    confirmAction({
      title: 'Delete Class Session',
      message: `Are you sure you want to remove the class session "${scheduleToEdit.title}"?`,
      confirmText: 'Delete Session',
      onConfirm: async () => {
        setIsSubmitting(true);
        try {
          await deleteSchedule(scheduleToEdit.id);
          onClose();
        } catch (err) {
          setError(err.message || 'Failed to delete schedule');
        } finally {
          setIsSubmitting(false);
        }
      },
    });
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={scheduleToEdit ? 'Edit Class / Schedule Slot' : 'Add Class / Recurring Schedule'}
      subtitle="Define weekly recurring class meetings, lectures, and academic sessions."
      maxWidth="580px"
    >
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        {error && (
          <div className="badge badge-p1 flex items-center gap-2" style={{ padding: '0.6rem 1rem', width: '100%', borderRadius: 'var(--radius-md)' }}>
            <span>{error}</span>
          </div>
        )}

        {successMsg && (
          <div
            className="flex items-center gap-2 animate-fade-in"
            style={{
              padding: '0.6rem 1rem',
              width: '100%',
              borderRadius: 'var(--radius-md)',
              background: 'rgba(16, 185, 129, 0.15)',
              border: '1px solid rgba(16, 185, 129, 0.4)',
              color: 'var(--role-student)',
              fontSize: 'var(--text-xs)',
              fontWeight: 600,
            }}
          >
            <CheckCircle2 size={16} />
            <span>{successMsg}</span>
          </div>
        )}

        {/* Title */}
        <div>
          <label style={{ display: 'block', fontSize: 'var(--text-xs)', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '0.4rem' }}>
            Class / Session Title <span style={{ color: 'var(--priority-p1)' }}>*</span>
          </label>
          <input
            type="text"
            className="input-control"
            placeholder="e.g. CS101 Lecture / MIT Lab Section / Office Hours"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            disabled={isSubmitting}
            autoFocus
          />
        </div>

        {/* Workspace Role */}
        <div>
          <label style={{ display: 'block', fontSize: 'var(--text-xs)', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '0.4rem' }}>
            Workspace Role <span style={{ color: 'var(--priority-p1)' }}>*</span>
          </label>
          <select
            className="input-control"
            value={roleId}
            onChange={(e) => setRoleId(e.target.value)}
            disabled={isSubmitting}
          >
            {roles.map((r) => (
              <option key={r.id} value={r.id}>
                {r.name}
              </option>
            ))}
          </select>
        </div>

        {/* Multiple Day of Week Selector */}
        <div>
          <div className="flex items-center justify-between" style={{ marginBottom: '0.45rem' }}>
            <label style={{ fontSize: 'var(--text-xs)', fontWeight: 600, color: 'var(--text-secondary)' }}>
              Day(s) of Week <span style={{ color: 'var(--priority-p1)' }}>*</span>
              {selectedDays.length > 1 && (
                <span style={{ color: 'var(--role-instructor)', marginLeft: '6px', fontWeight: 700 }}>
                  ({selectedDays.length} days selected)
                </span>
              )}
            </label>

            {/* Quick Multi-day Presets (MWF, TTh, Weekdays) */}
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => applyPreset(['monday', 'wednesday', 'friday'])}
                style={{
                  fontSize: '10px',
                  padding: '2px 7px',
                  borderRadius: '4px',
                  background: 'var(--surface-2)',
                  color: 'var(--text-secondary)',
                  border: '1px solid var(--border-subtle)',
                  cursor: 'pointer',
                  fontWeight: 600,
                }}
              >
                MWF
              </button>
              <button
                type="button"
                onClick={() => applyPreset(['tuesday', 'thursday'])}
                style={{
                  fontSize: '10px',
                  padding: '2px 7px',
                  borderRadius: '4px',
                  background: 'var(--surface-2)',
                  color: 'var(--text-secondary)',
                  border: '1px solid var(--border-subtle)',
                  cursor: 'pointer',
                  fontWeight: 600,
                }}
              >
                TTh
              </button>
              <button
                type="button"
                onClick={() => applyPreset(['monday', 'tuesday', 'wednesday', 'thursday', 'friday'])}
                style={{
                  fontSize: '10px',
                  padding: '2px 7px',
                  borderRadius: '4px',
                  background: 'var(--surface-2)',
                  color: 'var(--text-secondary)',
                  border: '1px solid var(--border-subtle)',
                  cursor: 'pointer',
                  fontWeight: 600,
                }}
              >
                Mon–Fri
              </button>
            </div>
          </div>

          {/* Day Pills Group (Horizontal 7-day row) */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '6px' }}>
            {DAYS_OF_WEEK.map((d) => {
              const isSelected = selectedDays.includes(d.id);
              return (
                <button
                  key={d.id}
                  type="button"
                  onClick={() => toggleDay(d.id)}
                  title={d.label}
                  style={{
                    padding: '0.6rem 0.2rem',
                    textAlign: 'center',
                    borderRadius: 'var(--radius-md)',
                    fontSize: 'var(--text-xs)',
                    fontWeight: isSelected ? 700 : 500,
                    background: isSelected
                      ? 'linear-gradient(135deg, rgba(99, 102, 241, 0.3), rgba(99, 102, 241, 0.15))'
                      : 'var(--surface-1)',
                    border: isSelected
                      ? '1px solid rgba(99, 102, 241, 0.7)'
                      : '1px solid var(--border-subtle)',
                    color: isSelected ? 'var(--text-primary)' : 'var(--text-muted)',
                    boxShadow: isSelected ? '0 0 12px rgba(99, 102, 241, 0.25)' : 'none',
                    cursor: 'pointer',
                    transition: 'all var(--transition-fast)',
                  }}
                >
                  {d.short}
                </button>
              );
            })}
          </div>
        </div>

        {/* Start Time, End Time & Location */}
        <div className="grid grid-cols-3 gap-3">
          <div>
            <label style={{ display: 'block', fontSize: 'var(--text-xs)', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '0.4rem' }}>
              Start Time <span style={{ color: 'var(--priority-p1)' }}>*</span>
            </label>
            <input
              type="time"
              className="input-control"
              value={startTime}
              onChange={(e) => setStartTime(e.target.value)}
              disabled={isSubmitting}
            />
          </div>

          <div>
            <label style={{ display: 'block', fontSize: 'var(--text-xs)', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '0.4rem' }}>
              End Time <span style={{ color: 'var(--priority-p1)' }}>*</span>
            </label>
            <input
              type="time"
              className="input-control"
              value={endTime}
              onChange={(e) => setEndTime(e.target.value)}
              disabled={isSubmitting}
            />
          </div>

          <div>
            <label style={{ display: 'block', fontSize: 'var(--text-xs)', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '0.4rem' }}>
              Room / Link
            </label>
            <input
              type="text"
              className="input-control"
              placeholder="e.g. Room 204 / Zoom"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              disabled={isSubmitting}
            />
          </div>
        </div>

        {/* Semester Effective Range (Optional) */}
        <div>
          <div className="flex items-center justify-between" style={{ marginBottom: '0.4rem' }}>
            <label style={{ fontSize: 'var(--text-xs)', fontWeight: 600, color: 'var(--text-secondary)' }}>
              Semester Duration (Optional)
            </label>
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => {
                  setEffectiveFrom('2026-08-01');
                  setEffectiveUntil('2026-12-20');
                }}
                style={{
                  fontSize: '10px',
                  padding: '2px 7px',
                  borderRadius: '4px',
                  background: 'var(--surface-2)',
                  color: 'var(--text-secondary)',
                  border: '1px solid var(--border-subtle)',
                  cursor: 'pointer',
                  fontWeight: 600,
                }}
              >
                1st Sem (Aug–Dec 2026)
              </button>
              <button
                type="button"
                onClick={() => {
                  setEffectiveFrom('2027-01-10');
                  setEffectiveUntil('2027-05-30');
                }}
                style={{
                  fontSize: '10px',
                  padding: '2px 7px',
                  borderRadius: '4px',
                  background: 'var(--surface-2)',
                  color: 'var(--text-secondary)',
                  border: '1px solid var(--border-subtle)',
                  cursor: 'pointer',
                  fontWeight: 600,
                }}
              >
                2nd Sem (Jan–May 2027)
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label style={{ display: 'block', fontSize: '11px', color: 'var(--text-muted)', marginBottom: '0.25rem' }}>
                Starts On
              </label>
              <input
                type="date"
                className="input-control"
                value={effectiveFrom}
                onChange={(e) => setEffectiveFrom(e.target.value)}
                disabled={isSubmitting}
              />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '11px', color: 'var(--text-muted)', marginBottom: '0.25rem' }}>
                Ends On
              </label>
              <input
                type="date"
                className="input-control"
                value={effectiveUntil}
                onChange={(e) => setEffectiveUntil(e.target.value)}
                disabled={isSubmitting}
              />
            </div>
          </div>
        </div>

        {/* Notes */}
        <div>
          <label style={{ display: 'block', fontSize: 'var(--text-xs)', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '0.4rem' }}>
            Notes / Syllabus Info (Optional)
          </label>
          <textarea
            className="input-control"
            rows={3}
            placeholder="e.g. Zoom passcode, TA contact, projector requirements..."
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            disabled={isSubmitting}
            style={{ resize: 'vertical' }}
          />
        </div>

        {/* Actions Footer */}
        <div
          className="flex items-center justify-between gap-3"
          style={{ marginTop: '1rem', paddingTop: '1rem', borderTop: '1px solid var(--border-subtle)' }}
        >
          {scheduleToEdit ? (
            <Button
              type="button"
              onClick={handleDelete}
              variant="danger"
              icon={Trash2}
              disabled={isSubmitting}
            >
              Delete Session
            </Button>
          ) : (
            <div />
          )}

          <div className="flex items-center gap-2">
            <Button onClick={onClose} variant="ghost" disabled={isSubmitting}>
              Cancel
            </Button>
            <Button type="submit" variant="primary" icon={scheduleToEdit ? Save : Plus} isLoading={isSubmitting}>
              {scheduleToEdit ? 'Save Changes' : selectedDays.length > 1 ? `Add ${selectedDays.length} Classes` : 'Add Class'}
            </Button>
          </div>
        </div>
      </form>
    </Modal>
  );
}
