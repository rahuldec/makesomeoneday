# Make Someone's Day: Digital Appreciation Wall

Okie Dokie TED, New Year Appreciation Campaign 2027.

1. Open `index.html`, click **Connect Google Sheet** and paste the sheet link. The browser remembers it; reload the page for new messages.
2. Click **Start guessing** to show one message at a time. The arrow keys move between messages.

The sheet must be viewable by anyone with the link. Don't share the responses sheet itself that way, because it contains sender names. Share a second sheet that holds only the recipient, reason and message columns:

    =IMPORTRANGE("<responses sheet link>", "Sheet1!D:F")

Or keep everything restricted and use **Load responses (CSV)**. The file is read in the browser and is not uploaded.

Sender names are never shown on the wall.

Never commit the responses file or sheet link: they expose sender names.

Test: `node notes.test.js`
