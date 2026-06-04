# TaskFlow — Sprint 1 SAC Project

## Project Structure

```
task-manager/
├── index.html       ← Main HTML page (Bootstrap layout, form, task list)
└── validation.js    ← Separate JS file (form validation + task logic)
```

## Features Implemented

### ✅ Task Form (Bootstrap)
- All 5 required fields: **Name, Description, AssignedTo, DueDate, Status**
- `<select>` element for Status with all 4 options: TODO, IN PROGRESS, REVIEW, DONE
- Properly labelled, organized layout using Bootstrap 5

### ✅ Task Card & Task List
- Card layout displays all 5 task fields
- List group (flex column) renders multiple cards
- **5 pre-loaded sample tasks** included

### ✅ Form Validation (JavaScript — separate file)
- All 5 fields validated on form submission
- Meaningful inline error messages per field
- Minimum length checks for Name (3 chars) and Description (5 chars)
- Live validation on field blur
- JS is in `validation.js`, linked in HTML with no errors

## How to Run

Simply open `index.html` in any modern browser.  
No server or build step required — all dependencies load from CDN.

## Technologies Used
- **Bootstrap 5.3** — layout, form components
- **Bootstrap Icons** — UI icons
- **Vanilla JavaScript** — form validation, DOM manipulation
- **Google Fonts** — Syne + DM Sans
