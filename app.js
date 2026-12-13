import { subjects, lessons, roadmap, practiceQuestions } from './curriculum.js';

const STORAGE_KEY = 'jma-study-data-v1';
const initialState = {
  completed: [],
  profile: { name: '' },
  planner: { goalHours: 5 },
  practice: { attempts: 0, correct: 0, answered: {} }
};

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return structuredCloneSafe(initialState);
    const parsed = JSON.parse(raw);
    return {
      ...structuredCloneSafe(initialState),
      ...parsed,
      profile: { ...initialState.profile, ...(parsed.profile || {}) },
      planner: { ...initialState.planner, ...(parsed.planner || {}) },
      practice: { ...initialState.practice, ...(parsed.practice || {}) }
    };
  } catch (error) {
    console.warn('Could not load saved study data:', error);
    return structuredCloneSafe(initialState);
  }
}
function structuredCloneSafe(value) { return JSON.parse(JSON.stringify(value)); }
let state = loadState();
let activeSubject = 'english';
let currentLessonId = null;
let currentPracticeIndex = 0;
let practiceSelection = null;
let practiceSubmitted = false;
let toastTimer = null;

const $ = (selector) => document.querySelector(selector);
const escapeHtml = (value) => String(value).replace(/[&<>"']/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]));
const youtubeUrl = (query) => `https://www.youtube.com/results?search_query=${encodeURIComponent(query)}`;
const getSubject = (id) => subjects.find((subject) => subject.id === id);
const getLesson = (id) => lessons.find((lesson) => lesson.id === id);
const isDone = (id) => state.completed.includes(id);
const completedFor = (subjectId) => lessons.filter((lesson) => lesson.subject === subjectId && isDone(lesson.id)).length;
const totalFor = (subjectId) => lessons.filter((lesson) => lesson.subject === subjectId).length;
const percentFor = (subjectId) => totalFor(subjectId) ? Math.round(completedFor(subjectId) / totalFor(subjectId) * 100) : 0;
const overallPercent = () => lessons.length ? Math.round(state.completed.filter((id) => getLesson(id)).length / lessons.length * 100) : 0;

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (error) {
    console.warn('Could not save study data:', error);
    showToast('Could not save. Check your browser storage.');
  }
}
function showToast(message) {
  const toast = $('#toast');
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2300);
}
function switchView(viewId) {
  document.querySelectorAll('.view').forEach((view) => view.classList.toggle('active', view.id === viewId));
  document.querySelectorAll('.nav-item').forEach((button) => button.classList.toggle('active', button.dataset.view === viewId));
  if (viewId === 'dashboardView') renderDashboard();
  if (viewId === 'curriculumView') renderCurriculum();
  if (viewId === 'practiceView') renderPractice();
  if (viewId === 'plannerView') renderPlanner();
  if (viewId === 'progressView') renderProgress();
  if (viewId === 'settingsView') renderSettings();
  $('#mainContent').focus({ preventScroll: true });
  window.scrollTo({ top: 0, behavior: 'smooth' });
}
function navigateToCurriculum(subjectId = activeSubject) {
  activeSubject = subjectId;
  switchView('curriculumView');
}

function renderDashboard() {
  const name = state.profile.name.trim();
  $('#welcomeTitle').innerHTML = name ? `Welcome back,<br><em>${escapeHtml(name)}.</em>` : 'Small steps.<br><em>Big results.</em>';
  const done = state.completed.filter((id) => getLesson(id)).length;
  const pct = overallPercent();
  $('#overallPercent').textContent = `${pct}%`;
  $('#overallCount').textContent = `${done} / ${lessons.length} lessons`;
  $('#overallBar').style.width = `${pct}%`;
  $('#progressEncouragement').textContent = pct === 100 ? 'You completed every lesson currently in this starter library. Keep revising and practising.' : pct >= 60 ? 'You are building strong momentum. Keep going.' : pct >= 25 ? 'Good progress. A little study every day adds up.' : 'Your journey starts with one lesson. You’ve got this.';

  $('#subjectGrid').innerHTML = subjects.map((subject) => {
    const total = totalFor(subject.id); const completed = completedFor(subject.id); const percent = percentFor(subject.id);
    return `<button class="subject-card ${subject.color}" data-subject="${subject.id}">
      <div class="subject-card-top"><span class="subject-icon ${subject.color}">${subject.icon}</span><span class="item-arrow">↗</span></div>
      <strong>${subject.name}</strong><p>${subject.tagline}</p>
      <div class="mini-progress"><span style="width:${percent}%"></span></div><small>${completed} of ${total} starter lessons · ${percent}%</small>
    </button>`;
  }).join('');

  const nextLessons = lessons.filter((lesson) => !isDone(lesson.id)).slice(0, 3);
  const continueLessons = nextLessons.length ? nextLessons : lessons.slice(0, 3);
  $('#continueList').innerHTML = continueLessons.map((lesson) => {
    const subject = getSubject(lesson.subject);
    return `<button class="continue-item" data-lesson="${lesson.id}"><span class="lesson-symbol">${subject.icon}</span><span class="lesson-meta"><strong>${lesson.title}</strong><small>${subject.short} · ${lesson.level} · ${lesson.duration}</small></span><span class="item-arrow">›</span></button>`;
  }).join('');
  if (!continueLessons.length) $('#continueList').innerHTML = '<div class="empty-state">No lessons found.</div>';
}

function renderSubjectTabs() {
  $('#subjectTabs').innerHTML = subjects.map((subject) => `<button class="subject-tab ${activeSubject === subject.id ? 'active' : ''}" role="tab" aria-selected="${activeSubject === subject.id}" data-subject-tab="${subject.id}">${subject.icon} ${subject.short}</button>`).join('');
}
function renderCurriculum() {
  renderSubjectTabs();
  const subject = getSubject(activeSubject);
  if (!subject) return;
  const search = ($('#topicSearch')?.value || '').trim().toLowerCase();
  const subjectLessons = lessons.filter((lesson) => lesson.subject === activeSubject);
  const levels = [...new Set(subjectLessons.map((lesson) => lesson.level))];
  let html = `<div class="section-heading" style="margin-top:5px"><div><span class="eyebrow">${subject.track}</span><h2>${subject.name}</h2></div><span class="count-pill">${completedFor(activeSubject)} / ${totalFor(activeSubject)} done</span></div>`;
  const subjectRoadmap = roadmap[activeSubject] || {};
  const roadmapLevels = Object.keys(subjectRoadmap);
  const orderedLevels = [...new Set([...levels, ...roadmapLevels])];
  orderedLevels.forEach((level) => {
    const levelLessons = subjectLessons.filter((lesson) => lesson.level === level && `${lesson.title} ${lesson.overview} ${lesson.subtopics.join(' ')}`.toLowerCase().includes(search));
    const roadmapTopics = (subjectRoadmap[level] || []).filter((title) => !subjectLessons.some((lesson) => lesson.level === level && lesson.title === title));
    const filteredRoadmap = roadmapTopics.filter((title) => title.toLowerCase().includes(search));
    if (search && !levelLessons.length && !filteredRoadmap.length) return;
    html += `<section class="level-group"><div class="level-title"><h3>${level}</h3><span>${levelLessons.length} written starter lesson${levelLessons.length === 1 ? '' : 's'}</span></div><div class="topic-stack">`;
    html += levelLessons.map((lesson) => `<button class="topic-item ${isDone(lesson.id) ? 'done' : ''}" data-lesson="${lesson.id}"><span class="lesson-symbol">${subject.icon}</span><span class="lesson-meta"><strong>${lesson.title}</strong><small>${lesson.duration} · ${lesson.subtopics.length} subtopics</small></span><span class="topic-check">${isDone(lesson.id) ? '✓' : ''}</span></button>`).join('');
    html += '</div>';
    if (filteredRoadmap.length) {
      html += `<div class="roadmap-box"><h4>Curriculum roadmap · lesson content coming in future releases</h4><div class="roadmap-list">${filteredRoadmap.map((title) => `<span class="roadmap-chip">${escapeHtml(title)}</span>`).join('')}</div><p class="roadmap-note">These are planned curriculum areas, not completed lessons yet. They are not included in your completion percentage until full lesson content is added.</p></div>`;
    }
    html += '</section>';
  });
  $('#curriculumContent').innerHTML = html || '<div class="empty-state"><strong>No matching topic</strong>Try a different search word.</div>';
}

function renderLesson(lessonId) {
  const lesson = getLesson(lessonId);
  if (!lesson) { showToast('That lesson is not available yet.'); return; }
  currentLessonId = lessonId;
  const subject = getSubject(lesson.subject);
  const done = isDone(lesson.id);
  const video = youtubeUrl(lesson.youtubeQuery);
  const quiz = lesson.quiz;
  $('#lessonContent').innerHTML = `
    <div class="lesson-hero"><span class="eyebrow">${subject.name.toUpperCase()} · ${lesson.level}</span><h1 id="lessonTitle">${lesson.title}</h1><p>${lesson.overview}</p><div class="lesson-badges"><span>◷ ${lesson.duration}</span><span>✦ Beginner-friendly</span><span>${done ? '✓ Completed' : '○ Not completed'}</span></div></div>
    <section class="card lesson-section"><h3>1. Understand the idea</h3>${lesson.explanation.map((paragraph) => `<p>${paragraph}</p>`).join('')}</section>
    <section class="card lesson-section"><h3>2. Easy revision notes</h3><ul class="note-list">${lesson.notes.map((note) => `<li>${note}</li>`).join('')}</ul></section>
    <section class="card lesson-section"><h3>3. Worked example</h3><div class="example-box"><p>${lesson.example}</p></div><h3 style="margin-top:16px">Step by step</h3><ol class="steps">${lesson.steps.map((step) => `<li>${step}</li>`).join('')}</ol></section>
    <section class="card lesson-section"><h3>4. Subtopics and YouTube help</h3><p>Each link opens a YouTube search for this exact lesson area. Choose a clear explanation and compare it with your notes.</p>${lesson.subtopics.map((subtopic) => `<div class="subtopic-row"><span>${subtopic}</span><a class="youtube-link" href="${youtubeUrl(`${subject.name} ${lesson.level} ${subtopic} explanation`)}" target="_blank" rel="noopener">Watch videos ↗</a></div>`).join('')}<div class="subtopic-row"><strong style="font-size:12px">Full topic video search</strong><a class="youtube-link" href="${video}" target="_blank" rel="noopener">Find on YouTube ↗</a></div></section>
    <section class="card lesson-section quiz-inline"><span class="eyebrow">QUICK CHECK</span><h3>5. Test your understanding</h3><p class="question">${quiz.question}</p><div id="lessonQuizOptions">${quiz.options.map((option, index) => `<button class="answer-option" data-lesson-answer="${index}">${String.fromCharCode(65 + index)}. ${option}</button>`).join('')}</div><div id="lessonQuizFeedback" aria-live="polite"></div></section>
    <div class="lesson-actions"><button class="primary-button complete-button ${done ? 'done' : ''}" id="toggleComplete">${done ? '✓ Marked done · Undo' : '✓ Mark this lesson done'}</button><button class="secondary-button" id="lessonPractice">Practise a question →</button></div>
    <p class="muted" style="font-size:10px;text-align:center">Only mark a lesson done after you have studied and understood it. You can undo completion later.</p>`;
  switchView('lessonView');
}

function toggleLessonDone(id) {
  if (isDone(id)) state.completed = state.completed.filter((item) => item !== id);
  else state.completed.push(id);
  saveState();
  renderDashboard();
  renderProgress();
  if ($('#curriculumView').classList.contains('active')) renderCurriculum();
  if (currentLessonId === id) renderLesson(id);
  showToast(isDone(id) ? 'Lesson marked as done. Nice work!' : 'Lesson completion undone.');
}

function renderPractice() {
  $('#practiceScore').textContent = state.practice.correct;
  $('#practiceAttempts').textContent = state.practice.attempts;
  $('#practiceRate').textContent = state.practice.attempts ? `${Math.round(state.practice.correct / state.practice.attempts * 100)}%` : '—';
  renderPracticeQuestion();
}
function getFilteredQuestions() {
  const filter = $('#practiceSubject').value;
  return practiceQuestions.filter((question) => filter === 'all' || question.subject === filter);
}
function renderPracticeQuestion() {
  const questions = getFilteredQuestions();
  if (!questions.length) { $('#practiceCard').innerHTML = '<div class="empty-state">No questions are available for this filter yet.</div>'; return; }
  currentPracticeIndex = ((currentPracticeIndex % questions.length) + questions.length) % questions.length;
  const question = questions[currentPracticeIndex];
  const subject = getSubject(question.subject);
  const previous = state.practice.answered[question.topicId];
  practiceSelection = null;
  practiceSubmitted = false;
  $('#practiceCard').innerHTML = `<span class="topic-label">${subject.name.toUpperCase()} · ${question.topic}</span><h3>${question.question}</h3><div id="practiceOptions">${question.options.map((option, index) => `<button class="answer-option" data-practice-answer="${index}">${String.fromCharCode(65 + index)}. ${option}</button>`).join('')}</div><div id="practiceFeedback" aria-live="polite"></div><button class="primary-button practice-next" id="submitPractice">Check answer</button><button class="secondary-button practice-next" id="nextPractice" hidden>Next question →</button>${previous ? '<p class="muted" style="font-size:10px;margin-top:10px">You have answered this topic before. Try again to reinforce your understanding.</p>' : ''}`;
}
function submitPracticeAnswer() {
  const questions = getFilteredQuestions();
  const question = questions[currentPracticeIndex];
  if (!question || practiceSelection === null || practiceSubmitted) return;
  practiceSubmitted = true;
  const correct = practiceSelection === question.answer;
  state.practice.attempts += 1;
  if (correct) state.practice.correct += 1;
  state.practice.answered[question.topicId] = { selected: practiceSelection, correct, at: new Date().toISOString() };
  saveState();
  document.querySelectorAll('#practiceOptions .answer-option').forEach((button, index) => {
    button.disabled = true;
    if (index === question.answer) button.classList.add('correct');
    else if (index === practiceSelection) button.classList.add('wrong');
  });
  $('#practiceFeedback').innerHTML = `<div class="answer-feedback"><strong>${correct ? 'Correct! Well done.' : 'Not quite. Keep learning.'}</strong><br>${question.why}</div>`;
  $('#submitPractice').hidden = true;
  $('#nextPractice').hidden = false;
  $('#practiceScore').textContent = state.practice.correct;
  $('#practiceAttempts').textContent = state.practice.attempts;
  $('#practiceRate').textContent = `${Math.round(state.practice.correct / state.practice.attempts * 100)}%`;
}

const weeklySchedule = [
  ['Mon', ['Mathematics', 'English']], ['Tue', ['Physics', 'Mathematics']], ['Wed', ['English', 'Chemistry']],
  ['Thu', ['Mathematics', 'Physics']], ['Fri', ['Chemistry', 'English']], ['Sat', ['CBT practice', 'Revision']], ['Sun', ['Light revision', 'Rest']]
];
function renderPlanner() {
  $('#goalHours').value = state.planner.goalHours;
  $('#goalHoursLabel').textContent = state.planner.goalHours;
  $('#weeklyPlan').innerHTML = weeklySchedule.map(([day, items]) => `<div class="day-row"><span class="day-name">${day}</span><div class="day-subjects">${items.map((item) => `<span>${item}</span>`).join('')}</div></div>`).join('');
}
function renderProgress() {
  const done = state.completed.filter((id) => getLesson(id)).length;
  const pct = overallPercent();
  $('#progressBigPercent').textContent = `${pct}%`;
  $('#progressBigCount').textContent = `${done} / ${lessons.length} lessons`;
  $('#progressBigBar').style.width = `${pct}%`;
  $('#subjectProgress').innerHTML = subjects.map((subject) => `<div class="subject-progress"><div class="subject-progress-top"><strong>${subject.icon} ${subject.name}</strong><span>${completedFor(subject.id)} / ${totalFor(subject.id)} · ${percentFor(subject.id)}%</span></div><div class="progress-track"><div class="progress-fill" style="width:${percentFor(subject.id)}%"></div></div></div>`).join('');
  $('#dataInfo').textContent = `${done} of ${lessons.length} written starter lessons completed. ${state.practice.attempts} practice attempts recorded. Data is stored on this device.`;
}
function renderSettings() { $('#studentName').value = state.profile.name || ''; }

// Navigation and click handling

document.addEventListener('click', (event) => {
  const viewButton = event.target.closest('[data-view]');
  if (viewButton) { switchView(viewButton.dataset.view); return; }
  const goButton = event.target.closest('[data-go]');
  if (goButton) { const target = goButton.dataset.go; switchView(target.endsWith('View') ? target : `${target}View`); return; }
  const subjectButton = event.target.closest('[data-subject]');
  if (subjectButton) { navigateToCurriculum(subjectButton.dataset.subject); return; }
  const subjectTab = event.target.closest('[data-subject-tab]');
  if (subjectTab) { activeSubject = subjectTab.dataset.subjectTab; renderCurriculum(); return; }
  const lessonButton = event.target.closest('[data-lesson]');
  if (lessonButton) { renderLesson(lessonButton.dataset.lesson); return; }
  const doneButton = event.target.closest('#toggleComplete');
  if (doneButton && currentLessonId) { toggleLessonDone(currentLessonId); return; }
  const backButton = event.target.closest('#lessonBack');
  if (backButton) { switchView('curriculumView'); return; }
  const lessonPractice = event.target.closest('#lessonPractice');
  if (lessonPractice) { $('#practiceSubject').value = getLesson(currentLessonId)?.subject || 'all'; currentPracticeIndex = 0; switchView('practiceView'); return; }
  const lessonAnswer = event.target.closest('[data-lesson-answer]');
  if (lessonAnswer) { checkLessonAnswer(Number(lessonAnswer.dataset.lessonAnswer)); return; }
  const practiceAnswer = event.target.closest('[data-practice-answer]');
  if (practiceAnswer && !practiceSubmitted) {
    practiceSelection = Number(practiceAnswer.dataset.practiceAnswer);
    document.querySelectorAll('#practiceOptions .answer-option').forEach((button) => button.classList.toggle('selected', button === practiceAnswer));
    return;
  }
  if (event.target.closest('#submitPractice')) { submitPracticeAnswer(); return; }
  if (event.target.closest('#nextPractice')) { currentPracticeIndex += 1; renderPracticeQuestion(); return; }
});

function checkLessonAnswer(selectedIndex) {
  const lesson = getLesson(currentLessonId);
  if (!lesson) return;
  const options = document.querySelectorAll('[data-lesson-answer]');
  options.forEach((button, index) => {
    button.disabled = true;
    if (index === lesson.quiz.answer) button.classList.add('correct');
    else if (index === selectedIndex) button.classList.add('wrong');
  });
  const correct = selectedIndex === lesson.quiz.answer;
  $('#lessonQuizFeedback').innerHTML = `<div class="answer-feedback"><strong>${correct ? 'Correct!' : 'Let’s review that.'}</strong><br>${lesson.quiz.why}</div>`;
}

$('#topicSearch').addEventListener('input', renderCurriculum);
$('#practiceSubject').addEventListener('change', () => { currentPracticeIndex = 0; renderPracticeQuestion(); });
$('#goalHours').addEventListener('input', (event) => {
  state.planner.goalHours = Number(event.target.value);
  $('#goalHoursLabel').textContent = state.planner.goalHours;
  saveState();
});
$('#openSettings').addEventListener('click', () => switchView('settingsView'));
$('#saveProfile').addEventListener('click', () => {
  state.profile.name = $('#studentName').value.trim();
  saveState(); renderDashboard(); showToast(state.profile.name ? 'Name saved.' : 'Name cleared.');
});
$('#exportData').addEventListener('click', () => {
  const exportObject = { app: 'JAMB Master Academy', exportedAt: new Date().toISOString(), state, completedLessonTitles: state.completed.map((id) => getLesson(id)?.title).filter(Boolean) };
  const blob = new Blob([JSON.stringify(exportObject, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a'); anchor.href = url; anchor.download = 'jamb-master-academy-progress.json'; anchor.click(); URL.revokeObjectURL(url);
  showToast('Progress backup exported.');
});
$('#resetData').addEventListener('click', () => {
  if (!window.confirm('Reset your completed lessons, planner settings and practice history? This cannot be undone unless you exported a backup.')) return;
  state = structuredCloneSafe(initialState); saveState(); renderProgress(); renderDashboard(); renderPlanner(); renderSettings(); showToast('Study data reset.');
});

// Service worker is optional and only available on secure hosting (for example GitHub Pages).
if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
  window.addEventListener('load', () => navigator.serviceWorker.register('./service-worker.js').catch((error) => console.info('Offline support is unavailable:', error)));
}

renderDashboard();
renderCurriculum();
renderProgress();
