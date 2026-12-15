# StudyLab — PHAR1059

A complete static pharmacology study website based on the four supplied study guides. No external JS framework, backend, database, npm install, or API key is required. JavaScript is used for browser interactions (not Java).

## Start locally

1. Extract the entire ZIP; keep the folder structure intact.
2. Open `index.html` in a modern browser. If your browser restricts local file access, open this folder in VS Code and use Live Server, or from this folder run `python -m http.server 8000` and visit `http://localhost:8000`.
3. All local lessons, page images and PDF files are included. The links to supplemental external references require internet access.

## GitHub Pages

Upload the contents of this folder to a GitHub repository, with `index.html` at the repository root. In repository Settings > Pages, deploy from the main branch and root. No build step is needed. The ZIP is not itself a website: unzip it first.

## Source code

- `index.html`: semantic page shell
- `css/styles.css`: responsive styles, typography, light and dark modes, printing
- `js/content.js`: 77 topics, plain-language and expanded explanations, 59 glossary definitions, source paths
- `js/app.js`: navigation, lesson reader, drug index, visualizations, flashcards, 188 practice questions (154 generated recall and 34 clinical reasoning questions), timed exams, review and source viewer
- `js/tools.js`: matching, lesson self-checks, two-topic comparison, notes, study planner, and progress backup
- `js/init.js`: initializes the application
- `resources/guides/`: four unchanged source PDFs
- `resources/pages/`: ten original guide page images

## Study methods

Study a lesson, answer the quick check, bookmark unfamiliar topics, then practice with flashcards and a randomized test. Review missed questions and use the matching game or comparison tool. Your local browser stores progress and personal notes when localStorage is available. Use Review > Export backup to move progress across browsers. No cloud sync or account login is included.

## Educational safety and provenance

The uploaded PHAR1059 study guides are the primary course sources. Expanded explanations and selected clinical clarifications are supplemental study context, not an official correction sheet or prescribing protocol. Use the original guides for course-specific terminology and consult current drug labels, local protocols, and instructors for clinical practice. The app includes links to Open RN and OpenStax textbooks and clinical reference sites. This question bank is not an official exam or independently clinically validated.

## Testing

JavaScript syntax checks passed. Chromium rendering and interactions were smoke-tested using a test harness with the same local HTML/CSS/JS loaded inline, including lesson checks, notes, matching, comparison, planner, visualizations, flashcards, 10-question exam scoring, review, and 390px-wide layout. Direct file/localhost browser navigation was blocked by the testing environment, so live deployment and persistent browser storage were not end-to-end verified.
