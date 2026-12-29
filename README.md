# Make Someone's Day: Digital Appreciation Wall

Okie Dokie TED, New Year Appreciation Campaign 2027.

The wall loads its messages from the responses Google Sheet (`SHEET_ID` in `index.html`). Reload the page for new messages, then click **Start guessing** to show one at a time. The arrow keys move between messages.

The sheet must be viewable by anyone with the link. The normal page requests only the recipient, reason and message columns (D, E, F).

**Host view:** open the site with `#host` at the end of the address. Each message then has a scratch card that reveals who wrote it. This is not a password: anyone who opens the sheet itself can see the sender names.

Test: `node notes.test.js`
