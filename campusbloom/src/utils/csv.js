// Small CSV helpers used by the Students and Attendance pages.

// Cells that start with = + - @ can run as formulas when opened in Excel.
// A leading apostrophe keeps them as plain text.
function cleanCell(value) {
  let text = String(value ?? '')
  if (/^[=+\-@]/.test(text)) text = `'${text}`
  return `"${text.replaceAll('"', '""')}"`
}

export function toCsv(rows) {
  return rows.map((row) => row.map(cleanCell).join(',')).join('\r\n')
}

export function downloadFile(filename, content, type) {
  const blob = new Blob([content], { type })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = filename
  document.body.appendChild(link)
  link.click()
  link.remove()
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}

export function downloadCsv(filename, rows) {
  // The BOM at the start helps Excel read the file as UTF-8.
  downloadFile(filename, '\uFEFF' + toCsv(rows), 'text/csv;charset=utf-8')
}
