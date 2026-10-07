import React from 'react';

/**
 * Groups accomplishments by category while preserving their first-appearance order within the day.
 * Ensures each category header (STUDENT DEVELOPMENT, FACULTY DEVELOPMENT, CURRICULUM DEVELOPMENT, etc.)
 * is rendered only once, with all corresponding narratives and class tables listed as bullets underneath.
 */
function groupAccomplishmentsByCategory(accomplishments = []) {
  if (!Array.isArray(accomplishments) || accomplishments.length === 0) return [];

  const groups = [];
  const map = new Map();

  for (const acc of accomplishments) {
    const rawCat = (acc.category || '').trim();
    const key = rawCat.toUpperCase();

    if (map.has(key)) {
      map.get(key).items.push(acc);
    } else {
      const group = {
        category: rawCat,
        items: [acc],
      };
      map.set(key, group);
      groups.push(group);
    }
  }

  return groups;
}

/**
 * Strips leading bullets or dashes to prevent duplicated bullet markers in output.
 */
function cleanBulletText(text) {
  if (!text) return '';
  return text.trim().replace(/^[•\-\*]\s*/, '');
}

/**
 * ReportPrintDocument
 * Official Academic Accomplishment Report layout for print and PDF generation.
 * Conforms 100% to Quirino State University (QSU) institutional template with
 * repeating full-bleed header letterhead and accreditation footer on every page.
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
        padding: '0',
        margin: '0',
        fontFamily: '"Bookman Old Style", Georgia, "Times New Roman", serif',
        fontSize: '10pt',
        lineHeight: 1.3,
      }}
    >
      {/* Print Stylesheet injection */}
      <style>{`
        @page {
          size: 8.5in 13in; /* Folio (8.5 x 13 in) standard institutional paper */
          margin: 0; /* 0 margin allows edge-to-edge header and footer banners */
        }

        @media print {
          html, body {
            background: #FFFFFF !important;
            color: #000000 !important;
            margin: 0 !important;
            padding: 0 !important;
            -webkit-print-color-adjust: exact !important;
            print-color-adjust: exact !important;
            font-family: "Bookman Old Style", Georgia, "Times New Roman", serif !important;
          }

          .no-print {
            display: none !important;
          }

          .report-print-container {
            padding: 0 !important;
            margin: 0 !important;
            width: 100% !important;
            font-family: "Bookman Old Style", Georgia, "Times New Roman", serif !important;
          }

          /* Fixed Repeating Header Banner on EVERY single page */
          .official-fixed-header {
            position: fixed !important;
            top: 0 !important;
            left: 0 !important;
            right: 0 !important;
            width: 100% !important;
            height: 34mm !important;
            max-height: 34mm !important;
            overflow: hidden !important;
            z-index: 1000 !important;
            background: #FFFFFF !important;
            display: block !important;
            margin: 0 !important;
            padding: 0 !important;
            border: none !important;
          }

          .official-fixed-header img {
            width: 100% !important;
            height: 100% !important;
            object-fit: cover !important;
            display: block !important;
          }

          /* Fixed Repeating Footer Banner on EVERY single page */
          .official-fixed-footer {
            position: fixed !important;
            bottom: 0 !important;
            left: 0 !important;
            right: 0 !important;
            width: 100% !important;
            height: 24mm !important;
            max-height: 24mm !important;
            overflow: hidden !important;
            z-index: 1000 !important;
            background: #FFFFFF !important;
            display: block !important;
            margin: 0 !important;
            padding: 0 !important;
            border: none !important;
          }

          .official-fixed-footer img {
            width: 100% !important;
            height: 100% !important;
            object-fit: cover !important;
            display: block !important;
          }

          /* Master Table that mathematically forces clearance on EVERY page */
          .master-print-table {
            width: 100% !important;
            border-collapse: collapse !important;
            border: none !important;
            margin: 0 !important;
            padding: 0 !important;
          }

          .master-print-table > thead {
            display: table-header-group !important;
          }

          .master-print-table > tfoot {
            display: table-footer-group !important;
          }

          .master-header-spacer {
            height: 38mm !important;
            border: none !important;
            background: transparent !important;
            padding: 0 !important;
          }

          .master-footer-spacer {
            height: 28mm !important;
            border: none !important;
            background: transparent !important;
            padding: 0 !important;
          }

          .master-content-td {
            border: none !important;
            padding: 0 14mm !important;
            vertical-align: top !important;
          }

          .accomplishment-main-table {
            page-break-inside: auto;
            border-collapse: collapse !important;
            border: 1.5px solid #000000 !important;
          }

          .accomplishment-main-table thead {
            display: table-header-group !important;
          }

          .accomplishment-main-table tfoot {
            display: table-footer-group !important;
          }

          .accomplishment-main-table tfoot td {
            height: 0 !important;
            padding: 0 !important;
            margin: 0 !important;
            border: none !important;
            border-top: 1.5px solid #000000 !important;
            line-height: 0 !important;
            font-size: 0 !important;
          }

          .accomplishment-row {
            page-break-inside: auto;
          }

          .accomplishment-category-group {
            page-break-inside: auto;
            margin-bottom: 6px;
          }

          .accomplishment-category-group:last-child {
            margin-bottom: 0;
          }

          .accomplishment-category-title {
            font-weight: bold;
            text-decoration: underline;
            margin-bottom: 2px;
            font-size: 9pt;
            color: #111;
            text-transform: uppercase;
            page-break-after: avoid !important;
            break-after: avoid !important;
          }

          .accomplishment-item {
            page-break-inside: avoid !important;
            break-inside: avoid !important;
            margin-bottom: 3px;
          }

          .accomplishment-item:last-child {
            margin-bottom: 0;
          }

          .inner-class-table {
            page-break-inside: avoid !important;
            break-inside: avoid !important;
          }

          .signatures-block {
            page-break-inside: avoid !important;
            break-inside: avoid !important;
          }
        }

        /* Screen Preview Styles */
        .master-print-table {
          width: 100%;
          border-collapse: collapse;
        }

        .master-header-spacer {
          height: 0;
        }

        .master-footer-spacer {
          height: 0;
        }

        .master-content-td {
          padding: 24px 20px;
          vertical-align: top;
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

        .accomplishment-category-group {
          margin-bottom: 6px;
        }

        .accomplishment-category-group:last-child {
          margin-bottom: 0;
        }

        .accomplishment-category-title {
          font-weight: bold;
          text-decoration: underline;
          margin-bottom: 2px;
          font-size: 9pt;
          color: #111;
          text-transform: uppercase;
        }

        .accomplishment-item {
          margin-bottom: 3px;
        }

        .accomplishment-item:last-child {
          margin-bottom: 0;
        }
      `}</style>

      {/* 1. Official Fixed Repeating Header on Every Page */}
      {includeLetterhead && (
        <div className="official-fixed-header">
          <img
            src="/brand/qsu_complete_header.png"
            alt="Quirino State University Letterhead Header"
            style={{ width: '100%', height: 'auto', display: 'block' }}
          />
        </div>
      )}

      {/* 2. Official Fixed Repeating Footer on Every Page */}
      {includeLetterhead && (
        <div className="official-fixed-footer">
          <img
            src="/brand/qsu_complete_footer.png"
            alt="Quirino State University Accreditation Footer"
            style={{ width: '100%', height: 'auto', display: 'block' }}
          />
        </div>
      )}

      {/* 3. Master Table Architecture for Multi-Page Height Spacing */}
      <table className="master-print-table">
        <thead>
          <tr>
            <td className="master-header-spacer" />
          </tr>
        </thead>
        <tfoot>
          <tr>
            <td className="master-footer-spacer" />
          </tr>
        </tfoot>
        <tbody>
          <tr>
            <td className="master-content-td">
              {/* Document Header Title */}
              <div style={{ textAlign: 'center', marginBottom: '14px' }}>
                <h1
                  style={{
                    fontSize: '13pt',
                    fontWeight: 'bold',
                    margin: '0 0 10px 0',
                    letterSpacing: '0.05em',
                    textTransform: 'uppercase',
                    fontFamily: '"Bookman Old Style", Georgia, "Times New Roman", serif',
                  }}
                >
                  ACCOMPLISHMENT REPORT
                </h1>

                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'flex-start',
                    fontSize: '10pt',
                    marginTop: '4px',
                    fontFamily: '"Bookman Old Style", Georgia, "Times New Roman", serif',
                  }}
                >
                  <div style={{ textAlign: 'left' }}>
                    <div>
                      <span style={{ fontWeight: 'bold' }}>Name: </span>
                      <span style={{ textTransform: 'uppercase' }}>
                        {facultyProfile?.facultyName || 'JERALD C. PALECPEC'}
                      </span>
                    </div>
                    <div style={{ marginTop: '2px' }}>
                      <span style={{ fontWeight: 'bold' }}>Department: </span>
                      <span style={{ textTransform: 'uppercase' }}>
                        {facultyProfile?.department || 'BACHELOR OF SCIENCE IN COMPUTER SCIENCE'}
                      </span>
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

              {/* Main 3-Column Accomplishment Table */}
              <table className="accomplishment-main-table">
                <thead>
                  <tr>
                    <th style={{ width: '20%' }}>DATE/ DAY</th>
                    <th style={{ width: '65%' }}>ACCOMPLISHMENT/ OUTPUT</th>
                    <th style={{ width: '15%' }}>REMARKS</th>
                  </tr>
                </thead>
                <tfoot>
                  <tr>
                    <td
                      colSpan={3}
                      style={{
                        height: '0px',
                        padding: '0',
                        margin: '0',
                        border: 'none',
                        borderTop: '1.5px solid #000000',
                        lineHeight: '0',
                        fontSize: '0',
                      }}
                    />
                  </tr>
                </tfoot>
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
                            (() => {
                              const grouped = groupAccomplishmentsByCategory(day.accomplishments);
                              return grouped.map((group, gIdx) => (
                                <div
                                  key={gIdx}
                                  className="accomplishment-category-group"
                                  style={{
                                    marginBottom: gIdx < grouped.length - 1 ? '6px' : '0',
                                  }}
                                >
                                  {group.category && (
                                    <div
                                      className="accomplishment-category-title"
                                      style={{
                                        fontWeight: 'bold',
                                        textDecoration: 'underline',
                                        marginBottom: '2px',
                                        fontSize: '9pt',
                                        color: '#111',
                                        textTransform: 'uppercase',
                                      }}
                                    >
                                      {group.category}
                                    </div>
                                  )}

                                  {group.items.map((acc, aIdx) => (
                                    <div
                                      key={aIdx}
                                      className="accomplishment-item"
                                      style={{
                                        marginBottom: aIdx < group.items.length - 1 ? '3px' : '0',
                                      }}
                                    >
                                      {acc.narrative && (
                                        <div
                                          style={{
                                            marginBottom: acc.classes && acc.classes.length > 0 ? '4px' : '0',
                                            textAlign: 'justify',
                                          }}
                                        >
                                          • {cleanBulletText(acc.narrative)}
                                          {acc.memoRef &&
                                            !acc.narrative.toLowerCase().includes(acc.memoRef.toLowerCase()) && (
                                              <span style={{ fontStyle: 'italic', fontWeight: 'bold' }}>
                                                {' '}({acc.memoRef})
                                              </span>
                                            )}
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
                                  ))}
                                </div>
                              ));
                            })()
                          ) : (
                            <div>Prepared instructional materials and reviewed course curriculum.</div>
                          )}
                        </td>

                        {/* Column 3: Remarks */}
                        <td style={{ textAlign: 'center', verticalAlign: 'middle', fontWeight: 'bold' }}>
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

              {/* Signatures Block */}
              <div
                className="signatures-block"
                style={{
                  marginTop: '28px',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'flex-start',
                  fontSize: '10pt',
                  fontFamily: '"Bookman Old Style", Georgia, "Times New Roman", serif',
                }}
              >
                {/* Prepared by */}
                <div style={{ width: '45%' }}>
                  <div style={{ marginBottom: '32px' }}>Prepared by:</div>
                  <div style={{ fontWeight: 'bold', textTransform: 'uppercase', textDecoration: 'underline' }}>
                    {facultyProfile?.facultyName || 'JERALD C. PALECPEC'}
                  </div>
                  <div style={{ fontSize: '9pt', color: '#333333', marginTop: '2px' }}>
                    {facultyProfile?.designation || 'Instructor'}
                  </div>
                </div>

                {/* Noted by */}
                <div style={{ width: '45%' }}>
                  <div style={{ marginBottom: '32px' }}>Noted:</div>
                  <div style={{ fontWeight: 'bold', textTransform: 'uppercase', textDecoration: 'underline' }}>
                    {facultyProfile?.programChairName || 'MELIDIOSSA V. PAGUDPUD, DIT'}
                  </div>
                  <div style={{ fontSize: '9pt', color: '#333333', marginTop: '2px' }}>
                    {facultyProfile?.programChairTitle || 'BSCS, Program Chair'}
                  </div>
                </div>
              </div>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}
