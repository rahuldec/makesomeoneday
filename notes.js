// `from` is empty unless the host view asked the sheet for the sender column.
function notesFromRows([header, ...rows]) {
  const column = (pattern) => header.findIndex((h) => pattern.test(h));
  const from = column(/^name$/i);
  const to = column(/^whom would you like/i);
  const reason = column(/^what would you like/i);
  const message = column(/appreciation message/i);
  if (to < 0 || message < 0) {
    throw new Error('The sheet doesn’t have the form’s “Whom would you like to appreciate?” and “Write your appreciation message.” columns.');
  }
  const notes = rows
    .map((r) => ({ from: (r[from] || '').trim(), to: (r[to] || '').trim(), reason: (r[reason] || '').trim(), message: (r[message] || '').trim() }))
    // "xyz" is TED's test entry in the responses sheet
    .filter((n) => n.to && n.message && n.to.toLowerCase() !== 'xyz');
  if (!notes.length) throw new Error('There are no appreciation messages yet.');
  return notes;
}

// Google's sheet response: { cols: [{ label }], rows: [{ c: [{ v } | null] }] }
const notesFromTable = ({ cols, rows }) =>
  notesFromRows([cols.map((c) => c.label), ...rows.map((r) => r.c.map((cell) => String(cell?.v ?? '')))]);

if (typeof module !== 'undefined') module.exports = { notesFromTable };
