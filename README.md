# CampusBloom: Student Management

A friendly student management website for admins and faculty. Register students, take attendance,
print ID cards and see how your campus is doing, in a clean light interface with a full dark mode.

Built with **React + Vite**, **Framer Motion** (animations), **Recharts** (charts) and **Lucide** (icons).

---

## What you can do

| Page | What it does |
| --- | --- |
| **Dashboard** | Greeting, today's date, quick actions, summary numbers, weekly attendance chart, newest students |
| **Students** | Table with search (name, ID, email), department and status filters, add, edit, delete (with confirmation), profile view, CSV export |
| **Registration** | Validated form that creates the student and their unique ID (like `CB2026013`). Recent registrations can be edited |
| **Attendance** | Pick a date, mark Present or Absent, see totals and percentage, save, browse saved days, export CSV |
| **ID Cards** | Card preview with a 3D tilt, optional photo upload, scannable barcode, print or save as PDF |
| **Analytics** | Weekly attendance, students per department, active vs inactive, overall attendance, students below 75% |
| **Notifications** | A history of what happened (registrations, attendance saved, deletions) |
| **Settings** | Your display name, Light / Dark / Same-as-device theme, backup download, restore demo data, delete all records |

---

## How to run it on Windows

### Step 1: Install Node.js (one time only)

1. Go to <https://nodejs.org> and download the **LTS** version.
2. Run the installer and keep clicking **Next** (the default options are fine).
3. Restart VS Code or Command Prompt afterwards.

To check it worked, open Command Prompt and type `node -v`. You should see a version number such as `v20.x.x`.

### Step 2: Open the project

**Option A: VS Code (recommended)**

1. Right-click the downloaded ZIP and choose **Extract All...**
2. Open VS Code, then **File > Open Folder...** and choose the extracted `campusbloom` folder.
3. Open the terminal inside VS Code: **Terminal > New Terminal** (or press `` Ctrl + ` ``).

**Option B: Command Prompt**

1. Extract the ZIP.
2. Press the Windows key, type `cmd`, press Enter.
3. Go to the folder (change the path to match where you extracted it):

   ```
   cd C:\Users\YourName\Downloads\campusbloom
   ```

### Step 3: Install and start

Type these two commands, one after the other:

```
npm install
```

Wait for it to finish (a minute or two), then:

```
npm run dev
```

Your browser opens automatically. If it doesn't, copy the address shown in the terminal
(usually `http://localhost:5173`) into your browser.

To stop the website, click the terminal and press `Ctrl + C`.

### Create a production build

```
npm run build
```

The finished website is created in the `dist` folder. To try that build locally:

```
npm run preview
```

To put it online, upload the contents of `dist` to any static host (Netlify, Vercel, GitHub Pages, and so on).

---

## Good to know

- **Your data lives in your browser.** Students, attendance, notifications and photos are saved with
  `localStorage` on this device and in this browser only. There is **no login, server or cloud sync**,
  and clearing browser data erases everything. Use **Settings > Download backup** now and then.
- **Demo data.** The first time you open the app it contains 12 demonstration students and 10 days of
  demonstration attendance so you can explore. They are clearly labelled, and every chart that includes them says so.
  Remove them any time with **Settings > Delete all records**.
- **Charts are calculated from saved records.** Nothing is invented: the dashboard and analytics read the
  same student and attendance data you see on the other pages. With no attendance saved, they show a friendly empty message.
- **Attendance percentage** for a student is the days they were Present divided by the days they were marked.
  Students under 75% are flagged.
- **New registrations start as "Pending".** Approve them with the tick button in the Students table or from their profile.
- **ID cards.** The card has a real Code 39 barcode of the student ID. Photos are cropped and shrunk to
  passport size before saving. In the print window choose **Save as PDF** as the destination.
- **Accessibility.** Keyboard navigation, visible focus, screen-reader labels, and animations switch off
  automatically if your device is set to "reduce motion".

---

## Project structure

```
campusbloom/
├── index.html              Page shell (also sets the saved theme before first paint)
├── package.json            Project name, scripts and libraries
├── vite.config.js          Vite settings
├── public/
│   └── favicon.svg         The CampusBloom logo, used as the browser tab icon
└── src/
    ├── main.jsx            Starts the app and loads fonts and styles
    ├── App.jsx             Page frame: sidebar, top bar, page transitions
    ├── context/
    │   └── AppContext.jsx  All app data and actions (students, attendance, theme, notifications)
    ├── pages/              One file per page (Dashboard, Students, Registration, ...)
    ├── components/         Reusable pieces (Sidebar, Modal, StudentForm, IDCard, Charts, ...)
    ├── hooks/              useLocalStorage, useRoute (page navigation), useMediaQuery
    ├── utils/              Plain helper functions: dates, CSV, IDs, validation, statistics, barcode
    ├── data/demo.js        The demonstration students and attendance
    └── styles/
        ├── tokens.css      Colours, shadows, sizes (light + dark themes live here)
        ├── base.css        Page-wide defaults
        ├── layout.css      Sidebar, top bar, grids
        ├── components.css  Buttons, cards, forms, tables, dialogs
        ├── pages.css       Styles for individual pages and the ID card
        └── print.css       What gets printed
```

## Changing the look

All colours are in **`src/styles/tokens.css`**. Change `--primary`, `--accent` and friends there and the
whole site follows. The dark theme values are in the `[data-theme='dark']` block below them.
To change the departments, years or blood groups, edit `src/utils/constants.js`.

## Troubleshooting

- **`'npm' is not recognized`**: Node.js isn't installed yet, or you need to restart VS Code / Command Prompt.
- **PowerShell says "running scripts is disabled"**: use **Command Prompt** instead (in VS Code's terminal
  dropdown choose *Command Prompt*), or run `Set-ExecutionPolicy -Scope CurrentUser RemoteSigned` once in PowerShell.
- **"Port 5173 is already in use"**: Vite will automatically pick the next free port and show it in the terminal.
- **Want to start fresh?** Open **Settings > Delete all records**, or clear the site's data in your browser.
