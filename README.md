# KPPSC PMS Prep — October 2026

A complete, offline-first study system for the KPPSC PMS competitive examination,
built around your exact paper selection (1500 total marks):

| Paper | Group | Marks |
|---|---|---|
| English (Précis & Composition) | Compulsory | 100 |
| English Essay | Compulsory | 100 |
| General Knowledge — Current Affairs | Compulsory | 100 |
| General Knowledge — Everyday Science | Compulsory | 100 |
| General Knowledge — Pakistan Studies | Compulsory | 100 |
| Islamiat | Compulsory | 100 |
| Sociology | Optional | 100 |
| Physics (Paper I + II) | Optional | 200 |
| Computer Science | Optional | 100 |
| Psychology incl. Experimental Psychology (Paper I + II) | Optional | 200 |
| Viva Voce | — | 300 |

## Features

- **Dashboard** — live countdown to the exam, marks-weighted syllabus mastery,
  day streak, today's tasks, weakest-subject radar.
- **Syllabus tracker** — every paper broken into real syllabus topics; cycle each
  through Not started → Learning → Revised → Mastered.
- **Study planner** — automatically builds a week-by-week roadmap from today to
  exam day in three phases (Foundation → Revision → Final mocks) and derives a
  daily task checklist. Recalculates whenever you change the exam date.
- **MCQ practice** — 150+ questions with explanations across all papers, with
  per-paper accuracy tracking.
- **Mock tests** — timed, exam-style (no feedback until the end), full answer
  review, saved history and trend.
- **Flashcards** — 110+ cards reviewed with spaced repetition (Again/Hard/Good/Easy).
- **Essay & précis room** — 26 past-paper-style topics, session timer, live word
  count, 10-point self-evaluation checklist, essay log.
- **Progress** — mastery per paper, MCQ accuracy, mock trend, streak.
- **Settings** — exam date, daily-hours target, JSON export/import backup, reset.

Light and dark themes, phone-friendly (bottom navigation), zero dependencies,
no internet needed. All data stays in your browser's local storage — export a
backup from Settings regularly.

## Run it

Open `index.html` in any modern browser. That's it — no build step, no server.

To use it on your phone, enable **GitHub Pages** for this repository
(Settings → Pages → Source: *GitHub Actions*); the included workflow
(`.github/workflows/pages.yml`) publishes the app on every push.

## Honest note

No app can guarantee a pass. What this app guarantees is that if you follow the
plan — cover every topic, keep mock scores above 70%, and never break the streak
for long — you will walk into the hall having done everything that can be done.

## Adding your own content

- Questions: `js/data/questions.js`
- Flashcards: `js/data/flashcards.js`
- Syllabus topics: `js/data/syllabus.js`
- Essay topics: `js/data/essays.js`

Each file is plain JavaScript with an obvious structure — add entries and refresh.
