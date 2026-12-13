# JAMB Master Academy — Starter Build

A mobile-first, no-subscription JAMB study companion made with plain HTML, CSS and JavaScript modules. There is no build step, API key, paid database or account required.

## Included in this starter version

- Four subject areas: English Language, Mathematics, Physics and Chemistry.
- 16 written beginner-friendly starter lessons (4 per subject).
- Each written lesson includes a plain-language explanation, revision notes, a worked example, step-by-step working, subtopics, YouTube search links and a quick check question.
- A wider JSS1–SSS3 curriculum roadmap. Roadmap entries are clearly labelled as planned content, not completed lessons.
- Topic completion tracking and percentage progress, saved in the browser's local storage.
- A small practice zone with feedback and score history.
- A weekly study rotation and adjustable daily study goal.
- Exportable progress backup.
- Optional PWA install/offline shell support when hosted over HTTPS.

## Run it

Because the app uses JavaScript modules, open it from a web server rather than directly as a `file://` page. The easiest phone-friendly option is GitHub Pages.

## Publish free with GitHub Pages (phone steps)

1. Download and extract the ZIP file.
2. Sign in to GitHub in your phone browser at https://github.com.
3. Create a new public repository, for example `jamb-master-academy`.
4. Upload the contents of this folder to the repository's root. Make sure `index.html`, `app.js`, `curriculum.js`, `styles.css`, `manifest.webmanifest`, `service-worker.js` and `icon.svg` are at the root level.
5. Open the repository's **Settings → Pages**.
6. Under **Build and deployment**, choose **Deploy from a branch**, select `main` and `/ (root)`, then save.
7. Wait for GitHub Pages to finish deploying and open the URL it shows. The app should work in your mobile browser.

## Important notes

- The current app is a working starter build, not yet a complete JSS1–SSS3 textbook. It has 16 written lessons plus a roadmap showing planned areas to author next.
- Progress counts only lessons that have full written lesson content. Planned roadmap entries do not inflate or distort the percentage.
- Progress is stored on the device and browser where you study. Use **Progress → Export my progress** to keep a backup before clearing browser data or changing devices.
- YouTube links are search links generated for each lesson and subtopic. They are not endorsements of a specific channel or video.
- For the current official UTME subject syllabus, check JAMB's Integrated Brochure and Syllabus System: https://ibass.jamb.gov.ng/.
- Verify the subject syllabi and exam requirements through JAMB IBASS because official examination materials can be updated.

## Project structure

```text
jamb-master-academy/
├── index.html             # App shell and screen layout
├── styles.css             # Responsive mobile-first interface
├── app.js                 # Navigation, lessons, quizzes and progress logic
├── curriculum.js          # Subject catalogue, written lessons and roadmap
├── manifest.webmanifest   # PWA metadata
├── service-worker.js      # Optional app-shell caching for offline revisits
├── icon.svg               # App icon
└── README.md              # Setup and publishing guide
```

## Data and privacy

The app does not send study progress to a server. It stores the learner's name, completed lesson IDs, study goal and practice results in browser `localStorage`. Do not use a shared or public device if you need your study data to remain private.
