# UI Rush

[日本語](README.md) | English

UI Rush is a four-choice quiz for UI component names, readings, and descriptions. You look at an
interactive demo and answer "what is this UI called?" Each question has a 3–8 second limit.

Public URL: <https://tonbiattack.github.io/ui-rush/>

[![Play flow](docs/screenshots/play.gif)](https://tonbiattack.github.io/ui-rush/)

- Specification: [`docs/spec.md`](docs/spec.md) (Japanese)
- Design notes: [`docs/design.md`](docs/design.md) (Japanese)

## Screenshots

| Home | Quiz | Answer and explanation |
| --- | --- | --- |
| ![Home](docs/screenshots/home.png) | ![Quiz](docs/screenshots/quiz-question.png) | ![Answer and explanation](docs/screenshots/quiz-answer.png) |

| Result and sharing | Glossary | Terms and aliases |
| --- | --- | --- |
| ![Result and sharing](docs/screenshots/result.png) | ![Glossary](docs/screenshots/terms.png) | ![Terms and aliases](docs/screenshots/dictionary.png) |

Use the "日本語 / English" switch at the top right to change the display language.

![English UI](docs/screenshots/english.png)

The screenshots above show the Japanese UI; the switch translates the interface, questions,
explanations, AI instruction examples, and alias search.

## Features

- **100 terms** plus **10 keyboard questions**. Every term has an interactive demo
- Each question has a **3, 5, or 8 second limit (5 seconds by default)**. The remaining time and a
  progress bar are shown; at zero the answer counts as a timeout
- **Scoring** is 100 base points + 0–100 speed bonus + 0–100 streak bonus (300 max). Wrong answers and
  timeouts score 0
  - While answering, the points you would get for a correct answer decrease with the remaining time, so
    you choose between answering quickly and answering carefully
  - After answering, the breakdown (base / speed / streak / total) is shown
  - The result screen shows the score, grade (S/A/B/C/D), longest streak, and the best score for the
    same conditions
- **Answer time** is shown per question; the result screen lists the average and fastest correct
  times and each question's time. Reveal wait time is not counted
- A **stamp animation** (correct / incorrect / timeout) appears when an answer is confirmed. On a
  wrong answer the specimen frame shakes slightly
- **The start button is at the top of the home screen**. Settings and scoring rules are collapsed and
  closed by default (no scrolling at 375×667)
- On the first visit only, a one-line explanation of the score appears under the score rail on question 1
  (no separate tutorial screen)
- One answer per question. Answer/timer races, double taps, and returning from the background still
  produce **one result per question**
- While the result and short explanation are shown, the **timer stops**. Press "Next" when you have
  finished reading (auto-advance is also available)
- Explanations include an **AI instruction example** ("show a toast in the top right saying 'Saved'",
  etc.)
- Modes:
  - **Normal**: see the demo and pick the name from four choices
  - **Reverse lookup**: read a requirement such as "a menu that slides up from the bottom" and pick the name
  - **Confusable drill**: focused two-choice practice on easily confused pairs
  - **Practical case**: pick the right UI for a requirement that shows the reasoning. After answering,
    the reason for the correct choice and the reasons the other choices do not fit are shown side by side
  - **Keyboard**: Tab / Esc / Space and other basic operations in four-choice questions
  - **Find the part**: press the matching part directly on a simulated screen
  - **60-second time attack**: how many correct answers you can get in 60 seconds. The best score is saved
  - **Weak review**: questions you answered wrong or timed out
  - **Today's review**: spaced repetition (1 → 3 → 7 → 14 → 30 → 60 days) for terms that are due
  - **Daily 10**: the same 10 questions for everyone on a given date (5 seconds each). On the same day
    every player gets the same questions in the same choice order. The result and personal best are saved locally
- **Glossary** (`/terms`): open and operate the demo for every term, grouped by category (no time limit)
- **Terms and aliases** (`/dictionary`): search by alias, reading, or English name, and compare
  confusable pairs in one list
- **Voice answer**: in supported browsers, say the name from "Answer by voice" (spelling variants are
  normalized)
- **Japanese / English switch**: the button at the top right translates the UI, questions, explanations,
  AI instruction examples, and alias search. The choice is saved in `localStorage`; learning history and
  term IDs are shared across languages
- **Share the result**: post to X (formerly Twitter) or copy the share text from the result screen. Only
  the score and accuracy are shared, not learning history
- 5 / 10 / 20 questions per session, shuffled each time (no duplicates within a session)
- On PC, press **1–4** to answer and **Enter / Space** to continue
- The number of correct, incorrect, and timeout answers per question, plus the next review date, are
  stored in `localStorage`
- Best scores are stored **per mode, question count, and time limit**
- The public site uses Cloudflare Web Analytics for page views only (no cookies, no personal data). The
  quiz itself needs no network requests
- Mobile-first responsive layout, `prefers-reduced-motion` support, and correct/incorrect feedback that
  does not rely on color alone

## Setup

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Deploy (GitHub Pages)

Pushing to `main` makes `.github/workflows/deploy-pages.yml` build the static site and publish it to
GitHub Pages.

To check the same output locally:

```bash
NEXT_PUBLIC_BASE_PATH=/ui-rush npm run build   # Windows PowerShell: $env:NEXT_PUBLIC_BASE_PATH="/ui-rush"
npx serve out
```

Project pages are served under `/<repo>/`, so `NEXT_PUBLIC_BASE_PATH` is set to the repository name.
For a custom domain or a user page, leave it empty.

### Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Development server |
| `npm run build` | Production build |
| `npm start` | Start the build output |
| `npm run lint` | ESLint |
| `npm run typecheck` | TypeScript type check |
| `npm test` | Unit tests (Vitest) |

## Layout

```
src/
  app/
    page.tsx            Home (settings, modes, history, best scores)
    quiz/page.tsx       Quiz (reads settings from the query string)
    result/page.tsx     Result
    terms/page.tsx      Glossary (by category, with demos)
    dictionary/page.tsx Terms and aliases (search, confusable pairs)
  components/
    ui-kit.tsx          Shared parts: rules, specimen frame, spec rows
    quiz-client.tsx     Timer, answering, manual/auto advance
    spotlight-client.tsx Find the part (pick a part on a simulated screen)
    result-client.tsx   Result summary and review links
    dictionary-client.tsx Alias search and confusable pairs
    ui-demos.tsx        The original 20 interactive UI demos
    ui-demos-extra.tsx  30 more demos and keyboard diagrams
    ui-demos-data.tsx   17 data-display, layout, and content demos
    ui-demos-form.tsx   17 form and overlay demos
    ui-demos-nav.tsx    16 navigation and feedback demos
    term-detail.tsx     Instruction example, confusable note, term summary
    term-card.tsx       One glossary entry (demo in a collapsible panel)
    terms-client.tsx    Glossary list (categories, language switching)
    language-switch.tsx Japanese / English switch
  lib/
    questions.ts        Question data (names, aliases, readings, categories, instructions, reverse prompts, confusable pairs)
    practical-cases.ts  Practical cases (requirements, correct reasons, reasons per distractor)
    quiz.ts             Question generation, state transitions, timeout handling, summary (pure functions)
    score.ts            Scoring (speed bonus, streak bonus, grade; pure functions)
    history.ts          localStorage learning history (save, restore, weak questions, spaced repetition)
    result-storage.ts   Passes the last session result through sessionStorage
    use-best-scores.ts  Time attack and per-condition best scores
    daily.ts            Daily 10 date, seed, and best-record logic (pure functions)
    use-daily.ts        Daily 10 result storage and subscription (localStorage)
    use-onboarding.ts   First-visit notice flag
    use-speech.ts       Voice answers (Web Speech API, spelling normalization)
    use-locale.ts       Display language (localStorage, subscription)
    i18n.ts             Locale list and message interpolation (pure functions)
    messages.ts         Japanese / English UI message catalog
    locale-types.ts     Types for the English data
    term-text.ts        Per-language resolution of terms, practical cases, and confusable pairs
    en/                 English term descriptions, practical cases, and confusable pairs (keyed by term ID)
```

Question flow, state transitions, and summaries are pure functions in `src/lib/quiz.ts`; scoring is in
`src/lib/score.ts`. They are covered by `src/lib/quiz.test.ts`, `src/lib/modes.test.ts`,
`src/lib/score.test.ts`, and `src/lib/daily.test.ts`.
The timer uses real time from `performance.now()`, so a backgrounded tab catches up to the correct
remaining time when it returns.
The Daily 10 seeds a pseudo-random generator with a hash of the date string, so the same date always
produces the same 10 questions (`src/lib/daily.test.ts` verifies reproducibility and the date boundary).

## Data

There is no backend, database, or authentication. Learning history and settings are stored only in the
browser's `localStorage` and can be deleted from the home screen. Daily 10 results and the personal best
are stored separately under `ui-rush/daily/v1`, keeping the last 90 days.
Corrupted stored data is restored only for the parts that can be read; if nothing can be read, it is
treated as an empty history.

## License

[MIT License](LICENSE) (Copyright (c) 2026 tonbiattack).

Licenses for bundled third-party software and fonts are listed in
[THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).
The fonts (Barlow Semi Condensed / Zen Kaku Gothic New) are under the SIL Open Font License 1.1.
