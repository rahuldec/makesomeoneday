const assert = require('node:assert');
const { notesFromTable } = require('./notes.js');

const table = (labels, ...rows) => ({
  cols: labels.map((label) => ({ label })),
  rows: rows.map((r) => ({ c: r.map((v) => (v === null ? null : { v })) })),
});
const labels = ['Name', 'Whom would you like to appreciate?', 'What would you like to appreciate them for?', 'Write your appreciation message.'];

const notes = notesFromTable(table(labels, ['SENDER', ' Asha ', null, 42], ['SENDER', null, 'Other', 'no recipient'], ['SENDER', 'xyz', 'Other', '....']));
assert.deepStrictEqual(notes, [{ from: 'SENDER', to: 'Asha', reason: '', message: '42' }]);
assert.strictEqual(notesFromTable(table(labels.slice(1), ['Asha', 'Other', 'Thanks']))[0].from, '');
assert.throws(() => notesFromTable(table(['a', 'b'], [1, 2])), /columns/);
assert.throws(() => notesFromTable(table(labels)), /no appreciation messages/);
console.log('ok');
