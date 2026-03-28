# Study Tracker

A Next.js 15+ study to-do app organized as:
**Subject → Paper → Chapter → Class**

## Features
- ✅ Checkbox per class (done/not done)
- 📅 Due date per class, overdue highlighted in red
- ✅ Completed classes hidden automatically
- 📊 Progress bar per subject
- ▶ Click class name to open YouTube video in new tab
- 🔗 Edit/add YouTube URL per class
- ✏️ Full add / rename / delete at every level
- 💾 Data saved to localStorage (persists between sessions)

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Tech Stack
- Next.js 15 (App Router)
- TypeScript
- Tailwind CSS
- localStorage for persistence

## Project Structure
```
app/
  layout.tsx       # Root layout
  page.tsx         # Main page (client component)
  globals.css      # Global styles + font imports
components/
  SubjectCard.tsx  # Top-level subject with progress bar
  PaperBlock.tsx   # Paper (e.g. 1st Paper / 2nd Paper)
  ChapterBlock.tsx # Chapter with class list
  ClassRow.tsx     # Individual class with checkbox, link, due date
  Editable.tsx     # Inline rename component
lib/
  types.ts         # TypeScript interfaces
  storage.ts       # localStorage helpers
  seed.ts          # Default Chemistry Chapter 3 data
```
