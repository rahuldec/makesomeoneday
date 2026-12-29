# Make Someone's Day: Digital Appreciation Wall

Okie Dokie TED, New Year Appreciation Campaign 2027.

The wall loads its messages from the responses Google Sheet (`SHEET_ID` in `index.html`). Reload the page for new messages, then click **Start guessing** to show one at a time. The arrow keys move between messages.

The sheet must be viewable by anyone with the link. The page requests only the recipient, reason and message columns (D, E, F), but anyone who opens the sheet itself can see the sender names.

**Load responses (CSV)** is a backup. The file is read in the browser and is not uploaded.

Test: `node notes.test.js`
