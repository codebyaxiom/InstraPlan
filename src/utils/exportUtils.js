/**
 * Utility functions for exporting tasks/schedule to different formats (e.g. CSV, JSON)
 */

export function exportToCSV(data, filename = 'export.csv') {
  if (!data || !data.length) return false;

  const keys = Object.keys(data[0]);
  const header = keys.join(',');
  const rows = data.map(item => {
    return keys.map(key => {
      let val = item[key];
      if (val === null || val === undefined) val = '';
      if (typeof val === 'string') {
         // Escape quotes and wrap in quotes if there's a comma
         val = val.replace(/"/g, '""');
         if (val.includes(',') || val.includes('\n')) {
           val = `"${val}"`;
         }
      }
      return val;
    }).join(',');
  });

  const csvContent = [header, ...rows].join('\n');
  return downloadFile(csvContent, filename, 'text/csv;charset=utf-8;');
}

export function exportToJSON(data, filename = 'export.json') {
  if (!data) return false;
  const jsonContent = JSON.stringify(data, null, 2);
  return downloadFile(jsonContent, filename, 'application/json');
}

function downloadFile(content, filename, contentType) {
  if (typeof window === 'undefined') return false; // For tests
  
  const blob = new Blob([content], { type: contentType });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.setAttribute('href', url);
  link.setAttribute('download', filename);
  link.style.display = 'none';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  return true;
}
