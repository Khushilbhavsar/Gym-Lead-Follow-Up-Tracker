# Gym Lead Follow-Up Tracker

A simple web app for a gym owner to save people who asked about joining, and to see who needs a follow-up.

## Features

- Add and edit leads with one form
- Save a name, email, phone, status and follow-up date for each lead
- Search leads by name (capital and small letters do not matter)
- Filter leads by status: New, Contacted, Won or Lost
- Use search and filter together
- See overdue leads with a red badge, a light red row and a total count
- Leads stay saved after a page refresh
- Works on computer and phone screens

## Built with

- Next.js 16 (App Router)
- React 19
- JavaScript and plain CSS
- Browser localStorage for saving leads

No extra libraries are used.

## Run it on your computer

You need [Node.js](https://nodejs.org) 20.9.0 or newer.

```bash
git clone https://github.com/Khushilbhavsar/Gym-Lead-Follow-Up-Tracker.git
cd Gym-Lead-Follow-Up-Tracker
npm install
npm run dev
```

Then open http://localhost:3000

Other commands:

| Command | What it does |
| --- | --- |
| `npm run build` | Makes the production version |
| `npm start` | Runs the production version (build it first) |
| `npm run lint` | Checks the code for common mistakes |

## How to use it

1. Enter a name and at least an email or a phone number.
2. Choose a status and, if you want, a follow-up date.
3. Click **Add lead**. The lead appears in the table.
4. Click **Edit** to change a lead, then **Update** to save or **Cancel** to stop.

## Form rules

- Name is required.
- At least one of email or phone is required.
- Extra spaces at the start and end are removed. Only spaces counts as empty.
- The format of the email and phone number is not checked.

## When is a lead overdue?

A lead is overdue only if both are true:

- its status is New or Contacted
- its follow-up date is before today

Today, a future date or an empty date is not overdue. Won and Lost leads are never overdue. "Today" uses the local time of the user's device, not UTC.

## Project files

| File | What is inside |
| --- | --- |
| `app/page.js` | The form, table, search, filter, overdue check and saving code |
| `app/globals.css` | The styles |
| `app/layout.js` | The browser tab title |

## Where leads are saved

Leads are saved only in the browser you use. They are not sent to a server and are not shared with other browsers or devices. Clearing the browser's site data deletes them.
