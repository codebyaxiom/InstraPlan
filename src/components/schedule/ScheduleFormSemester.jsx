import React from 'react';

export default function ScheduleFormSemester({
  effectiveFrom,
  setEffectiveFrom,
  effectiveUntil,
  setEffectiveUntil,
  isSubmitting,
}) {
  return (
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
            1st Sem (AugΓÇôDec 2026)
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
            2nd Sem (JanΓÇôMay 2027)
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
  );
}
