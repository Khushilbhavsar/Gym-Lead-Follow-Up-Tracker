Build a simple web app in this Next.js project. Put it on the home page and remove the default Next.js content. Heading and browser tab title: "Gym Lead Follow-Up Tracker". A gym owner uses it to save people who asked about joining.

Each lead has: id, name, email, phone, status (New, Contacted, Won, Lost) and an optional follow-up date saved as YYYY-MM-DD text. The default status is New.

Form:
- Use one form to add and edit a lead.
- Remove extra spaces from the start and end of the inputs before checking and saving.
- Name is required. At least one of email or phone is required. Only spaces counts as empty.
- Show clear error messages near the form.
- When I click Edit, fill the form with that lead and show Update and Cancel buttons. Update must change the same lead, not make a new one.
- Clear the form after saving.

List: show all leads in a table with name, email, phone, status, follow-up date and an Edit button. If there are no leads, show "No leads yet".

Saving: save leads in localStorage so new leads and edits stay after refresh. Load them after the page opens, so there is no hydration error. Do not overwrite saved leads with an empty list when the page first loads.

Design: clean and simple, light theme only, clear dark text, and it should also work on a phone screen.

Keep the code simple with short comments so a beginner can explain it. Do not install extra libraries. Do not add search, filter or overdue yet.