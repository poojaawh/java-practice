// =========================================================================
// APP ENGINE (Offline Editor + Optional Google Sheet Auto-Submission)
// =========================================================================
let currentIdx = 0;
let answers = {};
let flagged = {};
let secondsLeft = EXAM_CONFIG.durationMinutes * 60;
let timerVisible = true;

const KEY_ANSWERS = `${EXAM_CONFIG.storageKeyPrefix}_answers`;
const KEY_FLAGGED = `${EXAM_CONFIG.storageKeyPrefix}_flagged`;
const KEY_STUDENT = `${EXAM_CONFIG.storageKeyPrefix}_student`;

const editor = document.getElementById("codeEditor");
const lineNumbers = document.getElementById("lineNumbers");

function init() {
  document.getElementById("headerBadge").textContent = EXAM_CONFIG.badgeText;
  document.getElementById("headerTitle").textContent = EXAM_CONFIG.title;
  document.title = EXAM_CONFIG.title;

  updateTimerDisplay();
  loadState();
  renderPills();
  loadQuestion(0);
  startTimer();
}

function loadQuestion(index) {
  currentIdx = index;
  const q = QUESTIONS[index];

  const marksText = q.marks ? ` (${q.marks} Mark${q.marks > 1 ? "s" : ""})` : "";
  document.getElementById("qLabel").textContent = `Question ${index + 1} of ${QUESTIONS.length}${marksText}`;
  document.getElementById("questionContent").innerHTML = `<h2>${q.title}</h2>${q.body}`;

  const flagBtn = document.getElementById("flagBtn");
  if (flagged[q.id]) {
    flagBtn.classList.add("flagged");
    flagBtn.textContent = "⚑ Marked for Review";
  } else {
    flagBtn.classList.remove("flagged");
    flagBtn.textContent = "⚑ Mark for Review";
  }

  if (q.type === "mcq") {
    document.getElementById("editorHeaderTitle").textContent = "Select One Answer";
    document.getElementById("codeActions").style.display = "none";
    document.getElementById("codeContainer").style.display = "none";
    const mcqBox = document.getElementById("mcqContainer");
    mcqBox.style.display = "flex";
    mcqBox.innerHTML = "";

    const letters = ["A", "B", "C", "D"];
    q.options.forEach((opt, i) => {
      const div = document.createElement("div");
      div.className = "mcq-option" + (answers[q.id] === letters[i] ? " selected" : "");
      div.innerHTML = `<div class="option-letter">${letters[i]}</div><code>${escapeHtml(opt)}</code>`;
      div.onclick = () => {
        answers[q.id] = letters[i];
        saveState();
        loadQuestion(currentIdx);
        renderPills();
      };
      mcqBox.appendChild(div);
    });
  } else {
    document.getElementById("editorHeaderTitle").textContent = q.fileName || "Solution.java";
    document.getElementById("codeActions").style.display = "flex";
    document.getElementById("mcqContainer").style.display = "none";
    document.getElementById("codeContainer").style.display = "flex";

    editor.value = answers[q.id] !== undefined ? answers[q.id] : (q.starterCode || "");
    updateLineNumbers();
  }

  document.getElementById("prevBtn").disabled = index === 0;
  document.getElementById("nextBtn").disabled = index === QUESTIONS.length - 1;
  renderPills();
}

function changeQuestion(step) {
  const next = currentIdx + step;
  if (next >= 0 && next < QUESTIONS.length) {
    loadQuestion(next);
  }
}

function renderPills() {
  const container = document.getElementById("qPills");
  container.innerHTML = "";
  QUESTIONS.forEach((q, idx) => {
    const btn = document.createElement("button");
    btn.className = "q-pill";
    btn.textContent = idx + 1;
    if (idx === currentIdx) btn.classList.add("active");
    if (isAnswered(q)) btn.classList.add("answered");
    if (flagged[q.id]) btn.classList.add("flagged");
    btn.onclick = () => loadQuestion(idx);
    container.appendChild(btn);
  });
}

function isAnswered(q) {
  const val = answers[q.id];
  if (!val) return false;
  if (q.type === "mcq") return true;
  return val.trim() !== "" && val.trim() !== (q.starterCode || "").trim();
}

function toggleFlag() {
  const qId = QUESTIONS[currentIdx].id;
  flagged[qId] = !flagged[qId];
  saveState();
  loadQuestion(currentIdx);
}

function resetStarterCode() {
  const q = QUESTIONS[currentIdx];
  if (confirm("Reset this editor back to the original starter code?")) {
    answers[q.id] = q.starterCode || "";
    editor.value = answers[q.id];
    updateLineNumbers();
    saveState();
    renderPills();
  }
}

function clearAllSession() {
  if (confirm("Clear all student answers and reset timer for a new student?")) {
    localStorage.removeItem(KEY_ANSWERS);
    localStorage.removeItem(KEY_FLAGGED);
    localStorage.removeItem(KEY_STUDENT);
    answers = {};
    flagged = {};
    secondsLeft = EXAM_CONFIG.durationMinutes * 60;
    updateTimerDisplay();
    document.getElementById("studentName").value = "";
    loadQuestion(0);
  }
}

editor.addEventListener("input", () => {
  answers[QUESTIONS[currentIdx].id] = editor.value;
  updateLineNumbers();
  saveState();
  renderPills();
});

editor.addEventListener("scroll", () => {
  lineNumbers.scrollTop = editor.scrollTop;
});

editor.addEventListener("keydown", (e) => {
  if (e.key === "Tab") {
    e.preventDefault();
    const start = editor.selectionStart;
    const end = editor.selectionEnd;
    editor.value = editor.value.substring(0, start) + "    " + editor.value.substring(end);
    editor.selectionStart = editor.selectionEnd = start + 4;
    editor.dispatchEvent(new Event("input"));
  }
});

function updateLineNumbers() {
  const lines = editor.value.split("\n").length;
  lineNumbers.innerHTML = Array.from({ length: lines }, (_, i) => i + 1).join("<br>");
}

function updateTimerDisplay() {
  const mins = Math.floor(secondsLeft / 60);
  const secs = secondsLeft % 60;
  document.getElementById("timerDisplay").textContent =
    `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

function startTimer() {
  setInterval(() => {
    if (secondsLeft > 0) {
      secondsLeft--;
      updateTimerDisplay();
    }
  }, 1000);
}

function toggleTimer() {
  timerVisible = !timerVisible;
  document.getElementById("timerDisplay").style.visibility = timerVisible ? "visible" : "hidden";
  document.getElementById("timerToggleBtn").textContent = timerVisible ? "Hide" : "Show";
}

function saveState() {
  localStorage.setItem(KEY_ANSWERS, JSON.stringify(answers));
  localStorage.setItem(KEY_FLAGGED, JSON.stringify(flagged));
  localStorage.setItem(KEY_STUDENT, document.getElementById("studentName").value);
}

function loadState() {
  try {
    const savedAns = localStorage.getItem(KEY_ANSWERS);
    const savedFlag = localStorage.getItem(KEY_FLAGGED);
    const savedName = localStorage.getItem(KEY_STUDENT);
    if (savedAns) answers = JSON.parse(savedAns);
    if (savedFlag) flagged = JSON.parse(savedFlag);
    if (savedName) document.getElementById("studentName").value = savedName;
  } catch (e) {}
}

function calculateResults() {
  let mcqEarned = 0;
  let mcqTotal = 0;
  let mcqCorrectCount = 0;
  let mcqCount = 0;
  let codeTotal = 0;
  let plainSummary = "";

  QUESTIONS.forEach((q) => {
    const qMarks = q.marks || 1;
    const ans = answers[q.id] || "(No Answer)";
    if (q.type === "mcq") {
      mcqCount++;
      mcqTotal += qMarks;
      const isCorrect = ans && q.correctAnswer && ans.toUpperCase() === q.correctAnswer.toUpperCase();
      if (isCorrect) {
        mcqEarned += qMarks;
        mcqCorrectCount++;
      }
      plainSummary += `Q${q.id} [MCQ]: ${ans} (${isCorrect ? "Correct" : "Wrong - Ans: " + q.correctAnswer})\n`;
    } else {
      codeTotal += qMarks;
      plainSummary += `\n--- Q${q.id}: ${q.title} ---\n${ans}\n`;
    }
  });

  return {
    mcqEarned,
    mcqTotal,
    mcqCorrectCount,
    mcqCount,
    codeTotal,
    grandTotal: mcqTotal + codeTotal,
    plainSummary
  };
}

// Send directly to Google Sheet if URL is configured, then open PDF download
async function exportSubmission() {
  const nameInput = document.getElementById("studentName").value.trim();
  if (!nameInput) {
    alert("Please enter your Student Name at the top before finishing!");
    document.getElementById("studentName").focus();
    return;
  }

  const results = calculateResults();
  const sheetUrl = (EXAM_CONFIG.googleSheetWebAppUrl || "").trim();

  if (sheetUrl !== "") {
    const submitBtn = document.querySelector(".btn-submit");
    const originalText = submitBtn.textContent;
    submitBtn.textContent = "Sending to Teacher...";
    submitBtn.disabled = true;

    try {
      await fetch(sheetUrl, {
        method: "POST",
        mode: "no-cors",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          timestamp: new Date().toLocaleString(),
          examTitle: EXAM_CONFIG.title,
          studentName: nameInput,
          mcqScore: `${results.mcqEarned} / ${results.mcqTotal}`,
          mcqCorrect: `${results.mcqCorrectCount} of ${results.mcqCount}`,
          fullSubmission: results.plainSummary
        })
      });
      alert("✅ Your answers and MCQ score have been sent to your teacher's Google Sheet!\n\nNext, click OK to save your backup PDF copy.");
    } catch (err) {
      alert("⚠️ Could not reach Google Sheets (you may be offline). Saving your PDF copy instead so you can send it manually.");
    } finally {
      submitBtn.textContent = originalText;
      submitBtn.disabled = false;
    }
  }

  buildAndPrintReport(nameInput, results);
}

function buildAndPrintReport(name, results) {
  const date = new Date().toLocaleDateString();
  let html = `
    <h1 style="margin-bottom:4px; color:#0f2544;">${escapeHtml(EXAM_CONFIG.title)} — Submission</h1>
    <p style="margin-bottom:14px; color:#374151;"><strong>Student Name:</strong> ${escapeHtml(name)} &nbsp;&nbsp;|&nbsp;&nbsp; <strong>Date:</strong> ${date}</p>
    
    <div style="background:#f8fafc; border:1.5px solid #cbd5e1; border-radius:8px; padding:14px 18px; margin-bottom:20px; display:flex; justify-content:space-between; page-break-inside:avoid;">
      <div>
        <div style="font-size:12px; text-transform:uppercase; color:#64748b; font-weight:700;">Auto-Graded MCQ Score</div>
        <div style="font-size:20px; font-weight:700; color:#0f2544; margin-top:2px;">${results.mcqEarned} / ${results.mcqTotal} Marks <span style="font-size:13px; font-weight:400; color:#475569;">(${results.mcqCorrectCount} of ${results.mcqCount} correct)</span></div>
      </div>
      <div>
        <div style="font-size:12px; text-transform:uppercase; color:#64748b; font-weight:700;">Coding Section (Manual)</div>
        <div style="font-size:20px; font-weight:700; color:#475569; margin-top:2px;">_____ / ${results.codeTotal} Marks</div>
      </div>
      <div>
        <div style="font-size:12px; text-transform:uppercase; color:#64748b; font-weight:700;">Final Total Score</div>
        <div style="font-size:20px; font-weight:700; color:#0f2544; margin-top:2px;">_____ / ${results.grandTotal} Marks</div>
      </div>
    </div>
    <hr style="margin-bottom:20px;">
  `;

  QUESTIONS.forEach((q) => {
    const ans = answers[q.id] || "(No Answer Provided)";
    const qMarks = q.marks || 1;
    html += `<div style="margin-bottom:24px; page-break-inside:avoid;">
      <h3 style="margin-bottom:6px; color:#111827;">${q.title} <span style="font-size:13px; font-weight:400; color:#6b7280;">[${qMarks} Mark${qMarks > 1 ? "s" : ""}]</span></h3>`;

    if (q.type === "mcq") {
      const letters = ["A", "B", "C", "D"];
      const idx = letters.indexOf(ans);
      const selectedText = idx >= 0 ? `${ans}) ${q.options[idx]}` : ans;
      const isCorrect = q.correctAnswer && ans.toUpperCase() === q.correctAnswer.toUpperCase();
      const statusBadge = isCorrect
        ? `<span style="background:#dcfce7; color:#166534; padding:2px 8px; border-radius:4px; font-weight:700; font-size:12px;">✓ CORRECT (+${qMarks})</span>`
        : `<span style="background:#fee2e2; color:#991b1b; padding:2px 8px; border-radius:4px; font-weight:700; font-size:12px;">✗ INCORRECT (0/${qMarks})</span>`;

      const correctIdx = q.correctAnswer ? letters.indexOf(q.correctAnswer.toUpperCase()) : -1;
      const correctText = correctIdx >= 0 ? `${q.correctAnswer.toUpperCase()}) ${q.options[correctIdx]}` : "";

      html += `<div style="background:#f9fafb; border:1px solid #e5e7eb; padding:10px 14px; border-radius:6px;">
        <p style="margin-bottom:4px;"><strong>Selected Answer:</strong> ${escapeHtml(selectedText)} &nbsp; ${statusBadge}</p>
        ${!isCorrect && correctText ? `<p style="font-size:13px; color:#374151;"><strong>Correct Answer:</strong> ${escapeHtml(correctText)}</p>` : ""}
      </div>`;
    } else {
      html += `<pre style="background:#f8fafc; border:1px solid #cbd5e1; padding:12px; border-radius:6px; font-family:Consolas, monospace; font-size:12.5px; white-space:pre-wrap;">${escapeHtml(ans)}</pre>`;
    }
    html += `</div>`;
  });

  document.getElementById("printReport").innerHTML = html;
  window.print();
}

function escapeHtml(str) {
  return str.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

init();
