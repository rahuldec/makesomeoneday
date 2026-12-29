function parseCsv(text) {
  const rows = [[]];
  let cell = '', quoted = false;
  text = text.replace(/^\uFEFF/, '');
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (quoted) {
      if (c !== '"') cell += c;
      else if (text[i + 1] === '"') { cell += '"'; i++; }
      else quoted = false;
    } else if (c === '"') quoted = true;
    else if (c === ',') { rows.at(-1).push(cell); cell = ''; }
    else if (c === '\n') { rows.at(-1).push(cell); cell = ''; rows.push([]); }
    else if (c !== '\r') cell += c;
  }
  rows.at(-1).push(cell);
  return rows;
}

// Returns only what the wall may show. The sender's name is deliberately never read.
function notesFromRows([header, ...rows]) {
  const column = (pattern) => header.findIndex((h) => pattern.test(h));
  const to = column(/^whom would you like/i);
  const reason = column(/^what would you like/i);
  const message = column(/appreciation message/i);
  if (to < 0 || message < 0) {
    throw new Error('This doesn’t have the form’s “Whom would you like to appreciate?” and “Write your appreciation message.” columns.');
  }
  const notes = rows
    .map((r) => ({ to: (r[to] || '').trim(), reason: (r[reason] || '').trim(), message: (r[message] || '').trim() }))
    .filter((n) => n.to && n.message);
  if (!notes.length) throw new Error('There are no appreciation messages yet.');
  return notes;
}

const notesFromCsv = (text) => notesFromRows(parseCsv(text));

// Google's sheet response: { cols: [{ label }], rows: [{ c: [{ v } | null] }] }
const notesFromTable = ({ cols, rows }) =>
  notesFromRows([cols.map((c) => c.label), ...rows.map((r) => r.c.map((cell) => String(cell?.v ?? '')))]);

if (typeof module !== 'undefined') module.exports = { notesFromCsv, notesFromTable };
