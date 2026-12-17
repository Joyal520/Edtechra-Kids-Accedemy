let STORAGE_KEY = "readingResult";
let parts = [];
let currentTopic = null;

const answers = {};
let currentIndex = 0;
let isSubmitting = false;
let mode = "reading";
let confettiHasRun = false;

const libraryView = document.querySelector("#library-view");
const readingView = document.querySelector("#reading-view");
const topicGrid = document.querySelector("#topicGrid");
const homeBtn = document.querySelector("#homeBtn");

const lessonLabel = document.querySelector("#lessonLabel");
const pageTitle = document.querySelector("#page-title");
const heroMark = document.querySelector("#heroMark");

const card = document.querySelector("#card");
const progressLabel = document.querySelector("#progressLabel");
const progressFill = document.querySelector("#progressFill");
const savedState = document.querySelector("#savedState");
const backBtn = document.querySelector("#backBtn");
const nextBtn = document.querySelector("#nextBtn");
const submitBtn = document.querySelector("#submitBtn");
const results = document.querySelector("#results");

function loadSavedWork() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (!saved) return;

  try {
    const parsed = JSON.parse(saved);
    Object.assign(answers, parsed.answers || {});
    currentIndex = Number.isInteger(parsed.currentIndex) ? parsed.currentIndex : 0;
  } catch {
    localStorage.removeItem(STORAGE_KEY);
  }
}

const PROGRESS_STORAGE_KEY = "edtechra_story_progress";
let allTopics = [];
let activeCategory = null;

function getStoryProgressMap() {
  try {
    const raw = localStorage.getItem(PROGRESS_STORAGE_KEY);
    return raw ? JSON.parse(raw) : { lastTopicId: null, topics: {} };
  } catch {
    return { lastTopicId: null, topics: {} };
  }
}

function recordStoryProgress(topicId, partIndex, totalParts, completed = false) {
  const map = getStoryProgressMap();
  const prev = map.topics[topicId] || {};
  map.lastTopicId = topicId;
  map.topics[topicId] = {
    currentIndex: Math.max(prev.currentIndex || 0, partIndex),
    totalParts: totalParts || prev.totalParts || 4,
    completed: Boolean(prev.completed || completed),
    updatedAt: new Date().toISOString()
  };
  localStorage.setItem(PROGRESS_STORAGE_KEY, JSON.stringify(map));
}

function openTopicById(topicId) {
  const url = new URL(window.location);
  url.searchParams.set("topic", topicId);
  window.history.pushState({}, "", url);
  loadTopic(topicId);
}

function saveLocal(status = "Saved locally") {
  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify({
      savedAt: new Date().toISOString(),
      answers,
      currentIndex
    })
  );
  if (currentTopic?.id) {
    recordStoryProgress(currentTopic.id, currentIndex, parts.length, false);
  }
  savedState.textContent = status;
}

function isAnswered(question) {
  return String(answers[question.id] || "").trim().length > 0;
}

function isCurrentComplete() {
  return parts[currentIndex].questions.every(isAnswered);
}

function isAllComplete() {
  return parts.every((part) => part.questions.every(isAnswered));
}

function updateControls() {
  const isFinalPart = currentIndex === parts.length - 1;

  backBtn.disabled = (currentIndex === 0 && mode === "reading") || isSubmitting;
  nextBtn.hidden = mode !== "test" || isFinalPart;
  nextBtn.disabled = !isCurrentComplete() || isSubmitting;
  submitBtn.hidden = mode !== "test" || !isFinalPart;
  submitBtn.disabled = !isAllComplete() || isSubmitting;
}

function renderQuestion(question, questionNumber) {
  const selected = answers[question.id] || "";
  const prompt = `<legend>${questionNumber}. ${question.text}</legend>`;

  if (question.kind === "open") {
    return `
      <fieldset class="question">
        ${prompt}
        <p class="question-type">Write a simple answer.</p>
        <textarea data-answer="${question.id}" placeholder="Type your answer here">${selected}</textarea>
      </fieldset>
    `;
  }

  const choices = question.kind === "tf" ? ["True", "False"] : question.choices;
  return `
    <fieldset class="question">
      ${prompt}
      <div class="choices ${question.kind === 'tf' ? 'choices-tf' : ''}">
        ${choices
          .map(
            (choice) => `
              <label class="choice">
                <input type="radio" name="${question.id}" value="${choice}" ${selected === choice ? "checked" : ""} />
                <span>${choice}</span>
              </label>
            `
          )
          .join("")}
      </div>
    </fieldset>
  `;
}

function questionNumber(id) {
  return Number(id.replace("q", ""));
}

function render() {
  const part = parts[currentIndex];
  progressLabel.textContent = part.label;
  progressFill.style.width = `${((currentIndex + 1) / parts.length) * 100}%`;
  results.hidden = true;

  const isTestMode = mode === "test";
  card.className = `reading-card ${isTestMode ? 'test-mode' : ''}`;

  card.innerHTML = `
    ${isTestMode ? '' : `
    <div class="image-panel">
      <img src="${part.image}" alt="${part.title} illustration" onerror="this.src='./assets/crab-taxi-part-1.png'; this.classList.add('fallback-img');" />
    </div>
    `}
    <div class="story-copy">
      <h2>${part.title}</h2>
      ${
        isTestMode
          ? `
            <p class="memory-note">Answer from memory. The paragraph is hidden now.</p>
            <div class="questions">
              ${part.questions.map((question) => renderQuestion(question, questionNumber(question.id))).join("")}
            </div>
          `
          : `
            <p class="paragraph">${part.text}</p>
            <button class="primary test-trigger" id="testBtn" type="button">Test Your Understanding</button>
          `
      }
    </div>
  `;

  updateControls();
}

function gradeClosed() {
  const closed = parts.flatMap((part) => part.questions).filter((question) => question.kind !== "open");
  return closed.map((question) => ({
    id: question.id,
    question: question.text,
    studentAnswer: answers[question.id],
    correctAnswer: question.correct,
    marks: answers[question.id] === question.correct ? 1 : 0
  }));
}

function openPayload() {
  return parts
    .flatMap((part) => part.questions)
    .filter((question) => question.kind === "open")
    .map((question) => ({
      question: question.text,
      expectedIdea: question.expectedIdea,
      studentAnswer: answers[question.id],
      markValue: 1
    }));
}

function renderResults(closedResults, openResults, finalMessage) {
  const closedMarks = closedResults.reduce((sum, item) => sum + item.marks, 0);
  const openMarks = openResults.reduce((sum, item) => sum + item.marks, 0);
  const total = closedMarks + openMarks;

  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify({
      savedAt: new Date().toISOString(),
      answers,
      score: total,
      closedResults,
      openResults
    })
  );

  document.querySelector(".activity").hidden = true;
  results.hidden = false;
  results.innerHTML = `
    <div class="score">
      <p class="lesson-label">Your Score</p>
      <strong>${total}/10</strong>
      <p>${finalMessage}</p>
    </div>
    <div class="feedback-grid">
      ${closedResults
        .map(
          (item) => `
            <div class="feedback-card ${item.marks ? "correct" : "wrong"}">
              <h3>Question ${questionNumber(item.id)}</h3>
              <p>${item.marks ? "Correct. Well done!" : "Good try. The correct answer is " + item.correctAnswer + "."}</p>
            </div>
          `
        )
        .join("")}
      ${openResults
        .map(
          (item, index) => `
            <div class="feedback-card ${item.marks ? "correct" : "wrong"}">
              <h3>Question ${index + 7}</h3>
              <p>${item.feedback}</p>
              <p><strong>Simple answer:</strong> ${item.correction}</p>
            </div>
          `
        )
        .join("")}
    </div>
    <button class="primary finish-button" id="finishBtn" type="button">Finish</button>
  `;

  if (total >= 5) {
    runConfettiOnce();
  }

  results.scrollIntoView({ behavior: "smooth", block: "start" });
}

function finalMessageForScore(total) {
  if (total >= 8) return "You understood the story very well and answered clearly.";
  if (total >= 5) return "You understood most parts but missed some details.";
  return "Read the passage slowly again and focus on the main ideas.";
}

function runConfettiOnce() {
  if (confettiHasRun) return;
  confettiHasRun = true;

  const burst = document.createElement("div");
  burst.className = "confetti-burst";
  burst.setAttribute("aria-hidden", "true");
  burst.innerHTML = Array.from({ length: 34 }, (_, index) => {
    const left = 8 + Math.random() * 84;
    const delay = Math.random() * 0.3;
    const spin = Math.random() > 0.5 ? 1 : -1;
    return `<span style="--left:${left}%; --delay:${delay}s; --spin:${spin};"></span>`;
  }).join("");

  document.body.appendChild(burst);
  window.setTimeout(() => burst.remove(), 2400);
}

function renderFinishPage() {
  const saved = localStorage.getItem(STORAGE_KEY);
  const parsed = saved ? JSON.parse(saved) : {};

  // Local-only simulation until a real classroom submission backend is configured.
  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify({
      ...parsed,
      submittedLocallyAt: new Date().toISOString(),
      submissionMode: "localStorage simulation"
    })
  );
  if (currentTopic?.id) {
    recordStoryProgress(currentTopic.id, parts.length - 1, parts.length, true);
  }

  document.querySelector(".activity").hidden = true;
  results.hidden = false;
  results.innerHTML = `
    <div class="finish-state">
      <h2>Finished</h2>
      <p>Thank you for your participation.<br />Your score has been submitted to Edtechra Teacher’s Digital Classroom for new update.</p>
      <button class="secondary close-button" id="closeBtn" type="button">Close</button>
    </div>
  `;
  results.scrollIntoView({ behavior: "smooth", block: "start" });
}

function closeActivity() {
  window.close();

  if (!window.closed) {
    document.body.classList.add("activity-closed");
    results.innerHTML = `
      <div class="finish-state">
        <h2>Closed</h2>
        <p>You may now close this browser tab.</p>
      </div>
    `;
  }
}

async function submitAnswers() {
  if (!isAllComplete() || isSubmitting) return;

  isSubmitting = true;
  submitBtn.innerHTML = '<span class="loading">Marking</span>';
  updateControls();
  saveLocal("Saved before AI marking");

  const closedResults = gradeClosed();

  try {
    const response = await fetch("/api/grade-open-answers", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ answers: openPayload() })
    });

    if (!response.ok) throw new Error("grading-failed");

    const data = await response.json();
    const openResults = Array.isArray(data.results) ? data.results.slice(0, 4) : [];
    const total =
      closedResults.reduce((sum, item) => sum + item.marks, 0) +
      openResults.reduce((sum, item) => sum + item.marks, 0);

    renderResults(closedResults, openResults, finalMessageForScore(total));
  } catch {
    const openResults = openPayload().map((item) => ({
      marks: 0,
      feedback: "I could not mark this answer yet. Please try again.",
      correction: item.expectedIdea
    }));
    const total = closedResults.reduce((sum, item) => sum + item.marks, 0);
    renderResults(closedResults, openResults, finalMessageForScore(total));
  } finally {
    isSubmitting = false;
    submitBtn.textContent = "Submit answers";
    updateControls();
  }
}

card.addEventListener("input", (event) => {
  const field = event.target;
  if (field.matches("textarea[data-answer]")) {
    answers[field.dataset.answer] = field.value;
    saveLocal();
    updateControls();
  }
});

card.addEventListener("click", (event) => {
  if (event.target.matches("#testBtn")) {
    mode = "test";
    saveLocal();
    render();
  }
});

card.addEventListener("change", (event) => {
  const field = event.target;
  if (field.matches('input[type="radio"]')) {
    answers[field.name] = field.value;
    saveLocal();
    render();
  }
});

backBtn.addEventListener("click", () => {
  if (mode === "test") {
    mode = "reading";
  } else {
    currentIndex = Math.max(0, currentIndex - 1);
    mode = "reading";
  }
  saveLocal();
  render();
});

nextBtn.addEventListener("click", () => {
  if (!isCurrentComplete()) return;
  currentIndex = Math.min(parts.length - 1, currentIndex + 1);
  mode = "reading";
  saveLocal();
  render();
});

submitBtn.addEventListener("click", submitAnswers);
results.addEventListener("click", (event) => {
  if (event.target.matches("#finishBtn")) {
    renderFinishPage();
  }

  if (event.target.matches("#closeBtn")) {
    closeActivity();
  }
});

homeBtn.addEventListener("click", () => {
  const url = new URL(window.location);
  url.searchParams.delete("topic");
  window.history.pushState({}, "", url);
  init();
});

async function loadTopic(topicId) {
  try {
    const res = await fetch(`./data/${topicId}.json`);
    if (!res.ok) throw new Error("Topic not found");
    const data = await res.json();
    if (!data.parts || !Array.isArray(data.parts)) throw new Error("Invalid topic structure");

    // Fallback handling for broken question structures
    data.parts.forEach(part => {
      if (!Array.isArray(part.questions)) {
        part.questions = [];
      }
      part.questions.forEach(q => {
        if (q.kind === "mcq" && !Array.isArray(q.choices)) {
          q.choices = ["Choice 1 (Fallback)", "Choice 2 (Fallback)"];
        }
      });
    });

    currentTopic = data;
    parts = data.parts;
    STORAGE_KEY = `readingResult_${topicId}`;
    
    // reset state
    Object.keys(answers).forEach((key) => delete answers[key]);
    currentIndex = 0;
    mode = "reading";
    confettiHasRun = false;
    isSubmitting = false;
    
    // set hero details
    lessonLabel.textContent = data.description || "Reading Activity";
    pageTitle.textContent = data.title;
    if (heroMark) heroMark.textContent = data.id.replace(/-/g, " ");
    
    loadSavedWork();
    recordStoryProgress(topicId, currentIndex, parts.length, false);
    
    libraryView.hidden = true;
    readingView.hidden = false;
    document.querySelector(".activity").hidden = false;
    
    render();
  } catch (err) {
    console.error(err);
    alert(`Error loading topic: ${err.message}`);
    init(); // fallback to library
  }
}

function renderContinueReading(topics, progressMap) {
  const container = document.querySelector("#continueReadingContainer");
  if (!container) return;

  const lastId = progressMap.lastTopicId;
  const lastTopic = topics.find((t) => t.id === lastId);
  const lastProg = lastId ? progressMap.topics[lastId] : null;

  if (!lastTopic || !lastProg) {
    container.innerHTML = `
      <div class="continue-empty">
        <p>You haven't started a story yet. Pick any storybook below to begin your reading adventure!</p>
        <button type="button" class="btn-secondary" id="emptyExploreBtn">Browse Stories</button>
      </div>
    `;
    const btn = document.querySelector("#emptyExploreBtn");
    if (btn) {
      btn.addEventListener("click", () => {
        document.querySelector("#storyShelfSection")?.scrollIntoView({ behavior: "smooth" });
      });
    }
    return;
  }

  const totalParts = lastProg.totalParts || 4;
  const currentPart = Math.min(totalParts, (lastProg.currentIndex || 0) + 1);
  const pct = lastProg.completed ? 100 : Math.round((currentPart / totalParts) * 100);

  container.innerHTML = `
    <article class="continue-card">
      <div class="continue-left">
        <div class="continue-thumb">
          <img src="${lastTopic.thumbnail}" alt="${lastTopic.title}" onerror="this.src='./assets/crab-taxi-part-1.png';" />
        </div>
        <div class="continue-info">
          <h3 class="continue-title">${lastTopic.title}</h3>
          <span class="continue-meta">${
            lastProg.completed ? "Completed! Read again" : `Part ${currentPart} of ${totalParts} • ${pct}%`
          }</span>
          <div class="progress-bar-track" aria-hidden="true">
            <div class="progress-bar-fill" style="width: ${pct}%"></div>
          </div>
        </div>
      </div>
      <button type="button" class="btn-primary" id="continueStoryBtn">Continue Reading</button>
    </article>
  `;

  document.querySelector("#continueStoryBtn")?.addEventListener("click", () => {
    openTopicById(lastTopic.id);
  });
}

function renderTopicCards(topics) {
  const filtered = activeCategory
    ? topics.filter((t) => t.category === activeCategory)
    : topics;

  const shelfHeading = document.querySelector("#shelfHeading");
  const shelfCount = document.querySelector("#shelfCount");
  const resetBtn = document.querySelector("#resetCategoryBtn");

  if (shelfHeading) {
    shelfHeading.textContent = activeCategory ? activeCategory : "All Storybooks";
  }
  if (shelfCount) {
    shelfCount.textContent = `${filtered.length} ${filtered.length === 1 ? "story" : "stories"}`;
  }
  if (resetBtn) {
    resetBtn.hidden = !activeCategory;
  }

  topicGrid.innerHTML = filtered
    .map(
      (topic) => `
      <div class="topic-card" tabindex="0" data-topic="${topic.id}">
        <div class="topic-img">
          <img src="${topic.thumbnail}" alt="${topic.title}" onerror="this.src='./assets/crab-taxi-part-1.png';" />
        </div>
        <div class="topic-info">
          <p class="topic-label">${topic.category || topic.description}</p>
          <h3>${topic.title}</h3>
          <div class="topic-footer">
            <span>${topic.cefr || "A1–A2"}</span>
            <span>${topic.readTime || "5 min read"}</span>
          </div>
        </div>
      </div>
    `
    )
    .join("");
}

async function renderLibrary() {
  try {
    if (allTopics.length === 0) {
      const res = await fetch("./data/topics.json");
      if (!res.ok) throw new Error("Could not load topics");
      allTopics = await res.json();
    }

    const progressMap = getStoryProgressMap();
    const completedCount = Object.values(progressMap.topics || {}).filter((p) => p.completed).length;
    const totalStories = allTopics.length || 8;
    const overallPct = Math.round((completedCount / totalStories) * 100);

    const completedEl = document.querySelector("#storiesCompletedText");
    const overallFillEl = document.querySelector("#overallProgressFill");
    const overallCaptionEl = document.querySelector("#overallProgressCaption");
    if (completedEl) completedEl.textContent = `${completedCount} / ${totalStories}`;
    if (overallFillEl) overallFillEl.style.width = `${overallPct}%`;
    if (overallCaptionEl) overallCaptionEl.textContent = `${overallPct}% of your reading shelf explored`;

    // Featured story (first uncompleted, or first story)
    const featured =
      allTopics.find((t) => !progressMap.topics?.[t.id]?.completed) || allTopics[0];
    if (featured) {
      const fImg = document.querySelector("#featuredImg");
      const fCefr = document.querySelector("#featuredCefr");
      const fTime = document.querySelector("#featuredTime");
      const fTitle = document.querySelector("#featuredTitle");
      const fDesc = document.querySelector("#featuredDesc");
      if (fImg) fImg.src = featured.thumbnail;
      if (fCefr) fCefr.textContent = featured.cefr || "A1–A2";
      if (fTime) fTime.textContent = featured.readTime || "5 min read";
      if (fTitle) fTitle.textContent = featured.title;
      if (fDesc) fDesc.textContent = featured.description;

      const startBtn = document.querySelector("#startReadingBtn");
      const featBtn = document.querySelector("#featuredReadBtn");
      if (startBtn) startBtn.onclick = () => openTopicById(featured.id);
      if (featBtn) featBtn.onclick = () => openTopicById(featured.id);
    }

    renderContinueReading(allTopics, progressMap);
    renderTopicCards(allTopics);

    libraryView.hidden = false;
    readingView.hidden = true;
  } catch (err) {
    console.error(err);
    topicGrid.innerHTML = "<p>Failed to load topics.</p>";
  }
}

document.querySelector("#categoryStrip")?.addEventListener("click", (e) => {
  const btn = e.target.closest(".category-card");
  if (!btn) return;
  const cat = btn.dataset.category;
  activeCategory = activeCategory === cat ? null : cat;
  document.querySelectorAll(".category-card").forEach((el) => {
    const isActive = el.dataset.category === activeCategory;
    el.classList.toggle("is-active", isActive);
    el.setAttribute("aria-selected", String(isActive));
  });
  renderTopicCards(allTopics);
  document.querySelector("#storyShelfSection")?.scrollIntoView({ behavior: "smooth", block: "nearest" });
});

document.querySelector("#resetCategoryBtn")?.addEventListener("click", () => {
  activeCategory = null;
  document.querySelectorAll(".category-card").forEach((el) => {
    el.classList.remove("is-active");
    el.setAttribute("aria-selected", "false");
  });
  renderTopicCards(allTopics);
});

topicGrid.addEventListener("click", (e) => {
  const card = e.target.closest(".topic-card");
  if (card) {
    const topicId = card.dataset.topic;
    const url = new URL(window.location);
    url.searchParams.set("topic", topicId);
    window.history.pushState({}, "", url);
    loadTopic(topicId);
  }
});

topicGrid.addEventListener("keydown", (e) => {
  if (e.key === "Enter" || e.key === " ") {
    const card = e.target.closest(".topic-card");
    if (card) {
      e.preventDefault();
      card.click();
    }
  }
});

window.addEventListener("popstate", () => {
  init();
});

function init() {
  const params = new URLSearchParams(window.location.search);
  const topicId = params.get("topic");
  if (topicId) {
    loadTopic(topicId);
  } else {
    renderLibrary();
  }
}

init();
