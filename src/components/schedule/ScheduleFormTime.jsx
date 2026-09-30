import React from 'react';

export default function ScheduleFormTime({
  startTime,
  setStartTime,
  endTime,
  setEndTime,
  location,
  setLocation,
  isSubmitting
}) {
  return (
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
  );
}
