import React from 'react';

/**
 * ReportPrintDocument
 * Official Academic Accomplishment Report layout for print and PDF generation.
 * Styled with pure inline + print-specific styles to ensure 100% fidelity with sample DOCX files.
 */
export default function ReportPrintDocument({
  facultyProfile,
  periodCovered,
  daysData = [],
  includeLetterhead = true,
}) {
  return (
    <div
      className="report-print-container"
      style={{
        background: '#FFFFFF',
        color: '#000000',
        padding: '24px 20px',
        fontFamily: '"Bookman Old Style", Georgia, "Times New Roman", serif',
        fontSize: '10pt',
        lineHeight: 1.3,
      }}
    >
      {/* Print Stylesheet injection */}
      <style>{`
        @media print {
          @page {
            size: auto;
            margin: 6mm 12mm 10mm 12mm;
          }
          body {
            background: #FFFFFF !important;
            color: #000000 !important;
            -webkit-print-color-adjust: exact !important;
            print-color-adjust: exact !important;
            font-family: "Bookman Old Style", Georgia, "Times New Roman", serif !important;
            font-size: 9.5pt;
            line-height: 1.25;
          }
          .no-print {
            display: none !important;
          }
          .report-print-container {
            padding: 0 !important;
            width: 100% !important;
            font-family: "Bookman Old Style", Georgia, "Times New Roman", serif !important;
          }
          thead {
            display: table-header-group;
          }
          .accomplishment-main-table {
            page-break-inside: auto;
          }
          .accomplishment-row {
            page-break-inside: auto;
          }
          .accomplishment-item {
            page-break-inside: avoid !important;
            break-inside: avoid !important;
            margin-bottom: 6px;
          }
          .inner-class-table {
            page-break-inside: avoid !important;
            break-inside: avoid !important;
          }
          .signatures-block {
            page-break-inside: avoid !important;
            break-inside: avoid !important;
          }
          .official-footer-block {
            page-break-inside: avoid !important;
            break-inside: avoid !important;
          }
        }

        .accomplishment-main-table {
          width: 100%;
          border-collapse: collapse;
          border: 1.5px solid #000000;
          margin-top: 10px;
          margin-bottom: 14px;
          font-family: "Bookman Old Style", Georgia, "Times New Roman", serif;
        }

        .accomplishment-main-table th {
          border: 1px solid #000000;
          padding: 6px 8px;
          text-align: center;
          font-weight: bold;
          font-size: 9.5pt;
          background-color: #F2F2F2;
          text-transform: uppercase;
          font-family: "Bookman Old Style", Georgia, "Times New Roman", serif;
        }

        .accomplishment-main-table td {
          border: 1px solid #000000 !important;
          padding: 5px 8px;
          vertical-align: top;
          font-size: 9pt;
          line-height: 1.25;
          font-family: "Bookman Old Style", Georgia, "Times New Roman", serif;
        }

        .inner-class-table {
          width: 100%;
          border-collapse: collapse;
          margin-top: 4px;
          margin-bottom: 4px;
          border: 1px solid #000000;
          font-family: "Bookman Old Style", Georgia, "Times New Roman", serif;
        }

        .inner-class-table th {
          border: 1px solid #000000;
          padding: 3px 6px;
          text-align: left;
          font-size: 8pt;
          font-weight: bold;
          background-color: #F8F8F8;
        }

        .inner-class-table td {
          border: 1px solid #000000;
          padding: 3px 6px;
          font-size: 8pt;
          line-height: 1.15;
        }
      `}</style>

      {/* 0. Official University Letterhead Banner & College Seal */}
      {includeLetterhead && (
        <div style={{ marginBottom: '10px' }}>
          <img
            src="/brand/header_banner.png"
            alt="Quirino State University"
            style={{ width: '100%', height: 'auto', display: 'block', marginBottom: '6px' }}
          />
          <div style={{ textAlign: 'center', marginBottom: '6px' }}>
            <img
              src="/brand/image2.png"
              alt="College of Information Technology and Computing Sciences"
              style={{ width: '54px', height: 'auto', margin: '0 auto 3px auto', display: 'block' }}
            />
            <div style={{ fontWeight: 'bold', fontSize: '10.5pt', color: '#0B6623', letterSpacing: '0.04em' }}>
              {facultyProfile?.department || 'BACHELOR OF SCIENCE IN COMPUTER SCIENCE'}
            </div>
          </div>
        </div>
      )}

      {/* 1. Header Block */}
      <div style={{ textAlign: 'center', marginBottom: '14px' }}>
        <h1 style={{ fontSize: '13pt', fontWeight: 'bold', margin: '0 0 10px 0', letterSpacing: '0.05em', textTransform: 'uppercase' }}>
          ACCOMPLISHMENT REPORT
        </h1>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', fontSize: '10pt', marginTop: '4px' }}>
          <div style={{ textAlign: 'left' }}>
            <div>
              <span style={{ fontWeight: 'bold' }}>Name: </span>
              <span style={{ textTransform: 'uppercase' }}>{facultyProfile?.facultyName || 'JERALD C. PALECPEC'}</span>
            </div>
            <div style={{ marginTop: '2px' }}>
              <span style={{ fontWeight: 'bold' }}>Department: </span>
              <span style={{ textTransform: 'uppercase' }}>{facultyProfile?.department || 'BACHELOR OF SCIENCE IN COMPUTER SCIENCE'}</span>
            </div>
          </div>

          <div style={{ textAlign: 'right' }}>
            <div>
              <span style={{ fontWeight: 'bold' }}>Period Covered: </span>
              <span style={{ textTransform: 'uppercase', fontWeight: 'bold' }}>{periodCovered}</span>
            </div>
          </div>
        </div>
      </div>

      {/* 2. Main 3-Column Accomplishment Table */}
      <table className="accomplishment-main-table">
        <thead>
          <tr>
            <th style={{ width: '22%' }}>DATE/ DAY</th>
            <th style={{ width: '63%' }}>ACCOMPLISHMENT/ OUTPUT</th>
            <th style={{ width: '15%' }}>REMARKS</th>
          </tr>
        </thead>
        <tbody>
          {daysData && daysData.length > 0 ? (
            daysData.map((day) => (
              <tr key={day.id || day.dateFormatted} className="accomplishment-row">
                {/* Column 1: Date and Day of Week */}
                <td style={{ fontWeight: 'bold', textAlign: 'center' }}>
                  <div>{day.dateFormatted}</div>
                  <div style={{ fontWeight: 'normal', fontStyle: 'italic', marginTop: '2px' }}>
                    ({day.dayOfWeek})
                  </div>
                </td>

                {/* Column 2: Accomplishments grouped by Category with inner class tables */}
                <td>
                  {day.accomplishments && day.accomplishments.length > 0 ? (
                    day.accomplishments.map((acc, aIdx) => (
                      <div key={aIdx} className="accomplishment-item" style={{ marginBottom: aIdx < day.accomplishments.length - 1 ? '6px' : '0' }}>
                        {acc.category && (
                          <div style={{ fontWeight: 'bold', textDecoration: 'underline', marginBottom: '2px', fontSize: '9pt', color: '#111' }}>
                            {acc.category}
                          </div>
                        )}
                        {acc.narrative && (
                          <div style={{ marginBottom: acc.classes && acc.classes.length > 0 ? '4px' : '0' }}>
                            {acc.narrative}
                          </div>
                        )}

                        {/* Nested Class Timetable Sub-Table */}
                        {acc.classes && acc.classes.length > 0 && (
                          <table className="inner-class-table">
                            <thead>
                              <tr>
                                <th style={{ width: '25%' }}>Time</th>
                                <th style={{ width: '45%' }}>Course Code & Description</th>
                                <th style={{ width: '30%' }}>Course and Year</th>
                              </tr>
                            </thead>
                            <tbody>
                              {acc.classes.map((cls, cIdx) => (
                                <tr key={cIdx}>
                                  <td>{cls.time}</td>
                                  <td>{cls.codeAndDesc}</td>
                                  <td>{cls.courseAndYear}</td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        )}
                      </div>
                    ))
                  ) : (
                    <div>Prepared instructional materials and reviewed course curriculum.</div>
                  )}
                </td>

                {/* Column 3: Remarks */}
                <td style={{ textAlign: 'center', verticalAlign: 'middle' }}>
                  {day.remarks || 'Accomplished'}
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan={3} style={{ textAlign: 'center', padding: '20px' }}>
                No accomplishment logs recorded for this period.
              </td>
            </tr>
          )}
        </tbody>
      </table>

      {/* 3. Signatures Block */}
      <div className="signatures-block" style={{ marginTop: '24px', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', fontSize: '10pt' }}>
        {/* Prepared by */}
        <div style={{ width: '45%' }}>
          <div style={{ marginBottom: '30px' }}>Prepared by:</div>
          <div style={{ fontWeight: 'bold', textTransform: 'uppercase', textDecoration: 'underline' }}>
            {facultyProfile?.facultyName || 'JERALD C. PALECPEC'}
          </div>
          <div style={{ fontSize: '9pt', color: '#333333' }}>
            {facultyProfile?.designation || 'Instructor'}
          </div>
        </div>

        {/* Noted by */}
        <div style={{ width: '45%' }}>
          <div style={{ marginBottom: '30px' }}>Noted:</div>
          <div style={{ fontWeight: 'bold', textTransform: 'uppercase', textDecoration: 'underline' }}>
            {facultyProfile?.programChairName || 'MELIDIOSSA V. PAGUDPUD, DIT'}
          </div>
          <div style={{ fontSize: '9pt', color: '#333333' }}>
            {facultyProfile?.programChairTitle || 'BSCS, Program Chair'}
          </div>
        </div>
      </div>

      {/* 4. Official University Footer Banner & Contact Info */}
      {includeLetterhead && (
        <div className="official-footer-block" style={{ marginTop: '20px' }}>
          <img
            src="/brand/footer_banner.png"
            alt="Quirino State University Acculturizing Innovation"
            style={{ width: '100%', height: 'auto', display: 'block', marginBottom: '4px' }}
          />
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              background: '#0B6623',
              color: '#FFFFFF',
              padding: '4px 14px',
              fontSize: '8pt',
              fontWeight: 600,
              borderRadius: '2px',
            }}
          >
            <span>🌐 www.qsu.edu.ph</span>
            <span>✉️ info@qsu.edu.ph</span>
            <span>📞 09539041335</span>
          </div>
        </div>
      )}
    </div>
  );
}
