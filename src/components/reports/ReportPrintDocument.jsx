import React from 'react';

/**
 * ReportPrintDocument
 * Official Academic Accomplishment Report layout for print and PDF generation.
 * Conforms 100% to Quirino State University (QSU) institutional template with
 * repeating header letterhead and accreditation footer on every single page
 * using W3C table-header-group / table-footer-group pagination.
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
          margin: 6mm 8mm 6mm 8mm; /* Clean uniform page margins */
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

          /* W3C Standard Page-Header and Page-Footer repeating architecture */
          .print-root-table {
            width: 100% !important;
            border-collapse: collapse !important;
            border: none !important;
          }

          .print-root-table > thead {
            display: table-header-group !important;
          }

          .print-root-table > tfoot {
            display: table-footer-group !important;
          }

          .print-root-table > tbody > tr > td {
            border: none !important;
            padding: 0 !important;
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
            margin-bottom: 5px;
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

        .print-root-table {
          width: 100%;
          border-collapse: collapse;
          border: none;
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

      {/* Root Layout Table for Browser-Native Repeating Header & Footer */}
      <table className="print-root-table">
        {/* 1. REPEATS AUTOMATICALLY AT THE TOP OF EVERY PRINTED PAGE */}
        {includeLetterhead && (
          <thead>
            <tr>
              <th style={{ border: 'none', padding: '0', margin: '0', fontWeight: 'normal' }}>
                <div style={{ width: '100%', marginBottom: '6px' }}>
                  <img
                    src="/brand/qsu_complete_header.png"
                    alt="Quirino State University Header"
                    style={{ width: '100%', height: 'auto', display: 'block' }}
                  />
                </div>
              </th>
            </tr>
          </thead>
        )}

        {/* 2. REPEATS AUTOMATICALLY AT THE BOTTOM OF EVERY PRINTED PAGE */}
        {includeLetterhead && (
          <tfoot>
            <tr>
              <td style={{ border: 'none', padding: '0', margin: '0' }}>
                <div style={{ width: '100%', marginTop: '6px' }}>
                  <img
                    src="/brand/qsu_complete_footer.png"
                    alt="Quirino State University Footer"
                    style={{ width: '100%', height: 'auto', display: 'block' }}
                  />
                </div>
              </td>
            </tr>
          </tfoot>
        )}

        {/* 3. DOCUMENT CONTENT FLOWS SEAMLESSLY WITHOUT OVERLAPS */}
        <tbody>
          <tr>
            <td style={{ border: 'none', padding: '0 4px', verticalAlign: 'top' }}>
              {/* Document Header Title */}
              <div style={{ textAlign: 'center', marginBottom: '12px' }}>
                <h1
                  style={{
                    fontSize: '13pt',
                    fontWeight: 'bold',
                    margin: '0 0 8px 0',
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
                      <span style={{ textTransform: 'uppercase' }}>{facultyProfile?.facultyName || 'JERALD C. PALECPEC'}</span>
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
                              <div
                                key={aIdx}
                                className="accomplishment-item"
                                style={{ marginBottom: aIdx < day.accomplishments.length - 1 ? '6px' : '0' }}
                              >
                                {acc.category && (
                                  <div
                                    style={{
                                      fontWeight: 'bold',
                                      textDecoration: 'underline',
                                      marginBottom: '2px',
                                      fontSize: '9pt',
                                      color: '#111',
                                    }}
                                  >
                                    {acc.category}
                                  </div>
                                )}
                                {acc.narrative && (
                                  <div
                                    style={{
                                      marginBottom: acc.classes && acc.classes.length > 0 ? '4px' : '0',
                                      textAlign: 'justify',
                                    }}
                                  >
                                    • {acc.narrative}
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
                  marginTop: '24px',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'flex-start',
                  fontSize: '10pt',
                  fontFamily: '"Bookman Old Style", Georgia, "Times New Roman", serif',
                }}
              >
                {/* Prepared by */}
                <div style={{ width: '45%' }}>
                  <div style={{ marginBottom: '30px' }}>Prepared by:</div>
                  <div style={{ fontWeight: 'bold', textTransform: 'uppercase', textDecoration: 'underline' }}>
                    {facultyProfile?.facultyName || 'JERALD C. PALECPEC'}
                  </div>
                  <div style={{ fontSize: '9pt', color: '#333333', marginTop: '2px' }}>
                    {facultyProfile?.designation || 'Instructor'}
                  </div>
                </div>

                {/* Noted by */}
                <div style={{ width: '45%' }}>
                  <div style={{ marginBottom: '30px' }}>Noted:</div>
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
