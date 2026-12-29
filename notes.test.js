const assert = require('node:assert');
const { notesFromCsv, notesFromTable } = require('./notes.js');

const header = 'Added Time,IP Address,Name,Whom would you like to appreciate?,What would you like to appreciate them for?,Write your appreciation message.';
const notes = notesFromCsv(`\uFEFF${header}\r\n1,,SENDER,Asha,Great teamwork,"Thanks, you said ""yes""\nand stayed late"\r\n2,,SENDER,,Other,no recipient\r\n`);
assert.deepStrictEqual(notes, [{ to: 'Asha', reason: 'Great teamwork', message: 'Thanks, you said "yes"\nand stayed late' }]);
assert(!JSON.stringify(notes).includes('SENDER'));
assert.throws(() => notesFromCsv('a,b\n1,2'), /columns/);
assert.throws(() => notesFromCsv(header), /no appreciation messages/);
const table = {
  cols: header.split(',').map((label) => ({ label })),
  rows: [{ c: [{ v: 1 }, null, { v: 'SENDER' }, { v: 'Asha' }, null, { v: 42 }] }],
};
assert.deepStrictEqual(notesFromTable(table), [{ to: 'Asha', reason: '', message: '42' }]);
console.log('ok');
