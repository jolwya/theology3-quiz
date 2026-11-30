(() => {
  const DATA = window.THEOLOGY_DATA;

  // ---------- Utility Helpers ----------
  const $ = (sel) => document.querySelector(sel);
  const shuffle = (arr) => {
    const copy = [...arr];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  };
  const normalizeText = (str) =>
    String(str || "")
      .trim()
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/\s+/g, " ");

  const TYPE_LABELS = {
    mcq: "Multiple Choice",
    multi: "Multi-Select",
    tf: "True / False + Correction",
    fill: "Fill in the Blank",
    match: "Matching",
    short: "Short Identification",
    order: "Chronological Ordering"
  };

  // ---------- State ----------
  const state = {
    selectedSections: new Set(DATA.sections.map((s) => s.id)),
    deck: [],
    currentIndex: 0,
    answers: [], // { question, isCorrect, userSummary, correctSummary }
    instantFeedback: true,
    shuffleMode: true,
    currentSelection: null,
    submittedCurrent: false,
    // Builder state
    timelineCards: [],
    timelineChecked: false,
    hierarchyCards: [],
    hierarchyChecked: false
  };

  // ---------- Theme Toggle ----------
  const initTheme = () => {
    const saved = localStorage.getItem("theo3_theme") || "light";
    document.documentElement.setAttribute("data-theme", saved);
    $("#theme-icon").textContent = saved === "dark" ? "☀️" : "🌙";
    $("#theme-toggle").addEventListener("click", () => {
      const cur = document.documentElement.getAttribute("data-theme");
      const next = cur === "dark" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", next);
      localStorage.setItem("theo3_theme", next);
      $("#theme-icon").textContent = next === "dark" ? "☀️" : "🌙";
    });
  };

  // ---------- View Navigation ----------
  const showView = (viewId) => {
    ["#view-home", "#view-quiz", "#view-results", "#view-builder"].forEach((id) => {
      const el = $(id);
      const active = id === viewId;
      el.hidden = !active;
      el.classList.toggle("active", active);
    });
    $("#nav-quiz-btn").classList.toggle("active", viewId !== "#view-builder");
    $("#nav-builder-btn").classList.toggle("active", viewId === "#view-builder");
  };

  // ---------- Home Screen Setup ----------
  const updateAvailableCount = () => {
    const count = DATA.questions.filter((q) => state.selectedSections.has(q.section)).length;
    $("#available-count-note").textContent = `${count} question${count === 1 ? "" : "s"} available from selected sections.`;
    $("#start-quiz-btn").disabled = count === 0;
  };

  const renderHomeSections = () => {
    const container = $("#section-list");
    container.innerHTML = "";
    DATA.sections.forEach((sec) => {
      const qCount = DATA.questions.filter((q) => q.section === sec.id).length;
      const label = document.createElement("label");
      label.className = "section-tile";

      const cb = document.createElement("input");
      cb.type = "checkbox";
      cb.checked = state.selectedSections.has(sec.id);
      cb.addEventListener("change", () => {
        if (cb.checked) state.selectedSections.add(sec.id);
        else state.selectedSections.delete(sec.id);
        updateAvailableCount();
      });

      const info = document.createElement("div");
      info.innerHTML = `
        <span class="section-tile-title">${sec.title} (${qCount})</span>
        <span class="section-tile-sub">${sec.subtitle} · ${sec.pages}</span>
      `;
      label.append(cb, info);
      container.appendChild(label);
    });
    updateAvailableCount();
  };

  // ---------- Quiz Engine ----------
  const startQuiz = (customQuestions = null) => {
    state.shuffleMode = $("#shuffle-toggle").checked;
    state.instantFeedback = $("#instant-feedback-toggle").checked;

    let pool = customQuestions
      ? [...customQuestions]
      : DATA.questions.filter((q) => state.selectedSections.has(q.section));

    if (state.shuffleMode) pool = shuffle(pool);

    if (!customQuestions) {
      const countVal = $("#question-count").value;
      if (countVal !== "all") {
        pool = pool.slice(0, parseInt(countVal, 10));
      }
    }

    if (pool.length === 0) return;

    state.deck = pool;
    state.currentIndex = 0;
    state.answers = [];
    showView("#view-quiz");
    renderCurrentQuestion();
  };

  const renderCurrentQuestion = () => {
    const q = state.deck[state.currentIndex];
    state.submittedCurrent = false;
    state.currentSelection = null;

    const total = state.deck.length;
    const correctSoFar = state.answers.filter((a) => a.isCorrect).length;
    $("#hud-progress-text").textContent = `Question ${state.currentIndex + 1} of ${total}`;
    const secObj = DATA.sections.find((s) => s.id === q.section);
    $("#hud-section-badge").textContent = secObj ? secObj.title.split(":")[0] : q.section;
    $("#hud-type-badge").textContent = TYPE_LABELS[q.type] || q.type;
    $("#hud-score").textContent = state.instantFeedback
      ? `Score: ${correctSoFar} / ${state.answers.length}`
      : `Answered: ${state.answers.length} / ${total}`;
    $("#progress-fill").style.width = `${(state.currentIndex / total) * 100}%`;

    $("#question-text").textContent = q.question;
    $("#feedback-box").hidden = true;
    $("#feedback-box").className = "feedback-box";
    $("#submit-answer-btn").hidden = false;
    $("#submit-answer-btn").disabled = false;
    $("#next-question-btn").hidden = true;

    const body = $("#question-body");
    body.innerHTML = "";

    if (q.type === "mcq") {
      // Preserve original index tracking when shuffling options
      const indexed = q.options.map((text, idx) => ({ text, idx }));
      const opts = state.shuffleMode ? shuffle(indexed) : indexed;
      state.currentSelection = null;
      opts.forEach((opt) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "option-btn";
        btn.dataset.origIdx = opt.idx;
        btn.textContent = opt.text;
        btn.addEventListener("click", () => {
          if (state.submittedCurrent) return;
          body.querySelectorAll(".option-btn").forEach((b) => b.classList.remove("selected"));
          btn.classList.add("selected");
          state.currentSelection = opt.idx;
        });
        body.appendChild(btn);
      });
    } else if (q.type === "multi") {
      const indexed = q.options.map((text, idx) => ({ text, idx }));
      const opts = state.shuffleMode ? shuffle(indexed) : indexed;
      state.currentSelection = new Set();
      opts.forEach((opt) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "option-btn";
        btn.dataset.origIdx = opt.idx;
        btn.innerHTML = `<span>☐</span><span>${opt.text}</span>`;
        btn.addEventListener("click", () => {
          if (state.submittedCurrent) return;
          if (state.currentSelection.has(opt.idx)) {
            state.currentSelection.delete(opt.idx);
            btn.classList.remove("selected");
            btn.firstElementChild.textContent = "☐";
          } else {
            state.currentSelection.add(opt.idx);
            btn.classList.add("selected");
            btn.firstElementChild.textContent = "☑";
          }
        });
        body.appendChild(btn);
      });
    } else if (q.type === "tf") {
      state.currentSelection = { tf: null, correction: null };
      const tfWrap = document.createElement("div");
      ["True", "False"].forEach((label) => {
        const val = label === "True";
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "option-btn";
        btn.dataset.tfVal = String(val);
        btn.textContent = label;
        btn.addEventListener("click", () => {
          if (state.submittedCurrent) return;
          tfWrap.querySelectorAll(".option-btn").forEach((b) => b.classList.remove("selected"));
          btn.classList.add("selected");
          state.currentSelection.tf = val;
          corrBox.hidden = val === true;
        });
        tfWrap.appendChild(btn);
      });

      const corrBox = document.createElement("div");
      corrBox.className = "tf-correction-box";
      corrBox.hidden = true;
      corrBox.innerHTML = `<p class="option-label">Select the accurate correction:</p>`;
      q.correctionOptions.forEach((cText, idx) => {
        const cBtn = document.createElement("button");
        cBtn.type = "button";
        cBtn.className = "option-btn";
        cBtn.dataset.corrIdx = idx;
        cBtn.textContent = cText;
        cBtn.addEventListener("click", () => {
          if (state.submittedCurrent) return;
          corrBox.querySelectorAll(".option-btn").forEach((b) => b.classList.remove("selected"));
          cBtn.classList.add("selected");
          state.currentSelection.correction = idx;
        });
        corrBox.appendChild(cBtn);
      });
      body.append(tfWrap, corrBox);
    } else if (q.type === "fill" || q.type === "short") {
      const input = document.createElement("input");
      input.type = "text";
      input.className = "text-input";
      input.placeholder = q.type === "fill" ? "Type the missing term..." : "Type your short identification answer...";
      input.addEventListener("keydown", (e) => {
        if (e.key === "Enter" && !state.submittedCurrent) submitCurrentAnswer();
      });
      body.appendChild(input);
      state.currentSelection = input;
    } else if (q.type === "match") {
      const rightChoices = shuffle(q.pairs.map((p) => p.right));
      state.currentSelection = [];
      q.pairs.forEach((pair, idx) => {
        const row = document.createElement("div");
        row.className = "match-row";
        const left = document.createElement("div");
        left.className = "match-left";
        left.textContent = pair.left;

        const sel = document.createElement("select");
        sel.className = "select-input";
        sel.innerHTML = `<option value="">-- Choose match --</option>`;
        rightChoices.forEach((r) => {
          const opt = document.createElement("option");
          opt.value = r;
          opt.textContent = r;
          sel.appendChild(opt);
        });
        state.currentSelection[idx] = sel;
        row.append(left, sel);
        body.appendChild(row);
      });
    } else if (q.type === "order") {
      let currentOrder = shuffle(q.items);
      // Ensure shuffled isn't accidentally already identical if > 1 item
      if (currentOrder.length > 1 && currentOrder.every((v, i) => v === q.correctAnswer[i])) {
        [currentOrder[0], currentOrder[1]] = [currentOrder[1], currentOrder[0]];
      }
      state.currentSelection = currentOrder;
      renderOrderList(body, currentOrder);
    }
  };

  const renderOrderList = (container, items) => {
    container.innerHTML = "";
    const list = document.createElement("div");
    list.className = "dnd-list";
    items.forEach((text, idx) => {
      const card = document.createElement("div");
      card.className = "dnd-card";
      card.draggable = !state.submittedCurrent;

      card.addEventListener("dragstart", (e) => {
        e.dataTransfer.setData("text/plain", String(idx));
        card.classList.add("dragging");
      });
      card.addEventListener("dragend", () => card.classList.remove("dragging"));
      card.addEventListener("dragover", (e) => {
        e.preventDefault();
        card.classList.add("drag-over");
      });
      card.addEventListener("dragleave", () => card.classList.remove("drag-over"));
      card.addEventListener("drop", (e) => {
        e.preventDefault();
        card.classList.remove("drag-over");
        const fromIdx = parseInt(e.dataTransfer.getData("text/plain"), 10);
        if (!Number.isNaN(fromIdx) && fromIdx !== idx && !state.submittedCurrent) {
          const [moved] = items.splice(fromIdx, 1);
          items.splice(idx, 0, moved);
          renderOrderList(container, items);
        }
      });

      const num = document.createElement("span");
      num.className = "dnd-slot-num";
      num.textContent = String(idx + 1);

      const content = document.createElement("div");
      content.className = "dnd-content";
      content.innerHTML = `<div class="dnd-title">${text}</div>`;

      const arrows = document.createElement("div");
      arrows.className = "dnd-arrows";
      const up = document.createElement("button");
      up.type = "button";
      up.className = "arrow-btn";
      up.textContent = "▲";
      up.disabled = idx === 0 || state.submittedCurrent;
      up.addEventListener("click", () => {
        [items[idx - 1], items[idx]] = [items[idx], items[idx - 1]];
        renderOrderList(container, items);
      });

      const down = document.createElement("button");
      down.type = "button";
      down.className = "arrow-btn";
      down.textContent = "▼";
      down.disabled = idx === items.length - 1 || state.submittedCurrent;
      down.addEventListener("click", () => {
        [items[idx + 1], items[idx]] = [items[idx], items[idx + 1]];
        renderOrderList(container, items);
      });

      arrows.append(up, down);
      card.append(num, content, arrows);
      list.appendChild(card);
    });
    container.appendChild(list);
  };

  const submitCurrentAnswer = () => {
    const q = state.deck[state.currentIndex];
    let isCorrect = false;
    let userSummary = "";
    let correctSummary = "";

    if (q.type === "mcq") {
      if (state.currentSelection === null) return alert("Please select an answer.");
      isCorrect = state.currentSelection === q.correctAnswer;
      userSummary = q.options[state.currentSelection];
      correctSummary = q.options[q.correctAnswer];
      if (state.instantFeedback) {
        $("#question-body").querySelectorAll(".option-btn").forEach((btn) => {
          btn.disabled = true;
          const idx = parseInt(btn.dataset.origIdx, 10);
          if (idx === q.correctAnswer) btn.classList.add("correct");
          else if (idx === state.currentSelection && !isCorrect) btn.classList.add("incorrect");
        });
      }
    } else if (q.type === "multi") {
      if (!state.currentSelection || state.currentSelection.size === 0) {
        return alert("Please select at least one option.");
      }
      const chosen = [...state.currentSelection].sort((a, b) => a - b);
      const expected = [...q.correctAnswer].sort((a, b) => a - b);
      isCorrect =
        chosen.length === expected.length && chosen.every((v, i) => v === expected[i]);
      userSummary = chosen.map((i) => q.options[i]).join("; ");
      correctSummary = expected.map((i) => q.options[i]).join("; ");
      if (state.instantFeedback) {
        $("#question-body").querySelectorAll(".option-btn").forEach((btn) => {
          btn.disabled = true;
          const idx = parseInt(btn.dataset.origIdx, 10);
          if (q.correctAnswer.includes(idx)) btn.classList.add("correct");
          else if (state.currentSelection.has(idx)) btn.classList.add("incorrect");
        });
      }
    } else if (q.type === "tf") {
      if (state.currentSelection.tf === null) return alert("Please select True or False.");
      if (state.currentSelection.tf === false && state.currentSelection.correction === null) {
        return alert("Please select the correction for the False statement.");
      }
      isCorrect =
        state.currentSelection.tf === q.isTrue &&
        (q.isTrue || state.currentSelection.correction === q.correctCorrection);
      userSummary = state.currentSelection.tf
        ? "True"
        : `False — ${q.correctionOptions[state.currentSelection.correction]}`;
      correctSummary = q.isTrue
        ? "True"
        : `False — ${q.correctionOptions[q.correctCorrection]}`;
    } else if (q.type === "fill" || q.type === "short") {
      const raw = state.currentSelection.value.trim();
      if (!raw) return alert("Please type an answer.");
      const norm = normalizeText(raw);
      const exactMatch = q.correctAnswer.some((ans) => normalizeText(ans) === norm);
      const keywordMatch =
        q.acceptedKeywords &&
        q.acceptedKeywords.every((kw) => norm.includes(normalizeText(kw)));
      isCorrect = exactMatch || Boolean(keywordMatch);
      userSummary = raw;
      correctSummary = q.correctAnswer[0];
      state.currentSelection.disabled = true;
    } else if (q.type === "match") {
      const values = state.currentSelection.map((sel) => sel.value);
      if (values.some((v) => !v)) return alert("Please match all items.");
      isCorrect = q.pairs.every((p, i) => values[i] === p.right);
      userSummary = q.pairs.map((p, i) => `${p.left} -> ${values[i]}`).join(" | ");
      correctSummary = q.pairs.map((p) => `${p.left} -> ${p.right}`).join(" | ");
      state.currentSelection.forEach((sel) => (sel.disabled = true));
    } else if (q.type === "order") {
      const chosen = state.currentSelection;
      isCorrect = chosen.every((item, i) => item === q.correctAnswer[i]);
      userSummary = chosen.map((s, i) => `${i + 1}. ${s}`).join(" -> ");
      correctSummary = q.correctAnswer.map((s, i) => `${i + 1}. ${s}`).join(" -> ");
    }

    state.submittedCurrent = true;
    state.answers.push({ question: q, isCorrect, userSummary, correctSummary });

    if (state.instantFeedback) {
      const fb = $("#feedback-box");
      fb.hidden = false;
      fb.className = `feedback-box ${isCorrect ? "is-correct" : "is-incorrect"}`;
      $("#feedback-status").textContent = isCorrect
        ? "✓ Correct!"
        : `✗ Incorrect. Correct answer: ${correctSummary}`;
      $("#feedback-explanation").textContent = q.explanation;
      $("#submit-answer-btn").hidden = true;
      $("#next-question-btn").hidden = false;
      $("#next-question-btn").textContent =
        state.currentIndex === state.deck.length - 1 ? "View Results →" : "Next Question →";
      const correctSoFar = state.answers.filter((a) => a.isCorrect).length;
      $("#hud-score").textContent = `Score: ${correctSoFar} / ${state.answers.length}`;
    } else {
      advanceQuestion();
    }
  };

  const advanceQuestion = () => {
    if (state.currentIndex + 1 < state.deck.length) {
      state.currentIndex++;
      renderCurrentQuestion();
    } else {
      renderResults();
    }
  };

  const renderResults = () => {
    showView("#view-results");
    const total = state.answers.length;
    const correct = state.answers.filter((a) => a.isCorrect).length;
    const pct = total ? Math.round((correct / total) * 100) : 0;

    $("#final-score-pct").textContent = `${pct}%`;
    $("#final-score-raw").textContent = `${correct} / ${total}`;

    let verdict = "Keep reviewing your notes and retry the missed questions!";
    if (pct >= 90) verdict = "Summa Cum Laude! You have mastered the Theology 3 reviewer.";
    else if (pct >= 75) verdict = "Solid command of Church History! Review the missed nuances below.";
    else if (pct >= 60) verdict = "Passing, but watch the chronology and cause-and-effect details.";
    $("#final-verdict").textContent = verdict;

    const missed = state.answers.filter((a) => !a.isCorrect);
    const retryBtn = $("#retry-missed-btn");
    retryBtn.hidden = missed.length === 0;
    retryBtn.textContent = `Retry Missed Only (${missed.length})`;

    // Breakdown by section
    const breakdownEl = $("#section-breakdown");
    breakdownEl.innerHTML = "";
    DATA.sections.forEach((sec) => {
      const secAns = state.answers.filter((a) => a.question.section === sec.id);
      if (secAns.length === 0) return;
      const secCorrect = secAns.filter((a) => a.isCorrect).length;
      const row = document.createElement("div");
      row.className = "breakdown-item";
      row.innerHTML = `<span>${sec.title}</span><strong>${secCorrect} / ${secAns.length}</strong>`;
      breakdownEl.appendChild(row);
    });

    renderReviewList();
  };

  const renderReviewList = () => {
    const missedOnly = $("#filter-missed-only").checked;
    const list = $("#review-list");
    list.innerHTML = "";
    const items = missedOnly
      ? state.answers.filter((a) => !a.isCorrect)
      : state.answers;

    if (items.length === 0) {
      list.innerHTML = `<p class="muted-note">No missed questions to display — perfect score!</p>`;
      return;
    }

    items.forEach((a) => {
      const div = document.createElement("div");
      div.className = `review-item ${a.isCorrect ? "passed" : "missed"}`;
      div.innerHTML = `
        <div class="hud-top">
          <span class="badge">${a.question.id}</span>
          <span class="badge badge-outline">${TYPE_LABELS[a.question.type]}</span>
          <strong>${a.isCorrect ? "✓ Correct" : "✗ Missed"}</strong>
        </div>
        <p><strong>${a.question.question}</strong></p>
        <p class="muted-note"><strong>Your answer:</strong> ${a.userSummary}</p>
        ${!a.isCorrect ? `<p class="muted-note"><strong>Correct answer:</strong> ${a.correctSummary}</p>` : ""}
        <p style="margin-top:0.5rem;font-size:0.9rem;">${a.question.explanation}</p>
      `;
      list.appendChild(div);
    });
  };

  // ---------- STAGE 3: DRAG-AND-DROP TIMELINE & HIERARCHY BUILDER ----------
  const loadTimelineCards = () => {
    const era = $("#era-filter").value;
    const filtered =
      era === "ALL"
        ? DATA.timelineEvents
        : DATA.timelineEvents.filter((ev) => ev.era === era);
    state.timelineCards = shuffle(filtered);
    state.timelineChecked = false;
    $("#timeline-result-banner").hidden = true;
    renderTimelineCards();
  };

  const renderTimelineCards = () => {
    const container = $("#timeline-list");
    container.innerHTML = "";
    const expectedSorted = [...state.timelineCards].sort((a, b) => a.order - b.order);

    state.timelineCards.forEach((ev, idx) => {
      const card = document.createElement("div");
      card.className = "dnd-card";
      card.draggable = true;

      if (state.timelineChecked) {
        const isRightSpot = expectedSorted[idx].id === ev.id;
        card.classList.add(isRightSpot ? "slot-correct" : "slot-wrong");
      }

      card.addEventListener("dragstart", (e) => {
        e.dataTransfer.setData("text/plain", String(idx));
        card.classList.add("dragging");
      });
      card.addEventListener("dragend", () => card.classList.remove("dragging"));
      card.addEventListener("dragover", (e) => {
        e.preventDefault();
        card.classList.add("drag-over");
      });
      card.addEventListener("dragleave", () => card.classList.remove("drag-over"));
      card.addEventListener("drop", (e) => {
        e.preventDefault();
        card.classList.remove("drag-over");
        const from = parseInt(e.dataTransfer.getData("text/plain"), 10);
        if (!Number.isNaN(from) && from !== idx) {
          const [moved] = state.timelineCards.splice(from, 1);
          state.timelineCards.splice(idx, 0, moved);
          state.timelineChecked = false;
          $("#timeline-result-banner").hidden = true;
          renderTimelineCards();
        }
      });

      const handle = document.createElement("span");
      handle.className = "dnd-handle";
      handle.textContent = "⋮⋮";

      const num = document.createElement("span");
      num.className = "dnd-slot-num";
      num.textContent = String(idx + 1);

      const content = document.createElement("div");
      content.className = "dnd-content";
      const expectedRank = expectedSorted.findIndex((x) => x.id === ev.id) + 1;
      content.innerHTML = `
        <div class="dnd-title">${ev.title} <span class="badge badge-outline">Era ${ev.era}</span></div>
        <div class="dnd-meta">
          ${state.timelineChecked ? `<strong>${ev.year}</strong> — ${ev.detail} <em>(Expected position #${expectedRank})</em>` : ev.detail}
        </div>
      `;

      const arrows = document.createElement("div");
      arrows.className = "dnd-arrows";
      const up = document.createElement("button");
      up.type = "button";
      up.className = "arrow-btn";
      up.textContent = "▲";
      up.disabled = idx === 0;
      up.addEventListener("click", () => {
        [state.timelineCards[idx - 1], state.timelineCards[idx]] = [
          state.timelineCards[idx],
          state.timelineCards[idx - 1]
        ];
        state.timelineChecked = false;
        $("#timeline-result-banner").hidden = true;
        renderTimelineCards();
      });

      const down = document.createElement("button");
      down.type = "button";
      down.className = "arrow-btn";
      down.textContent = "▼";
      down.disabled = idx === state.timelineCards.length - 1;
      down.addEventListener("click", () => {
        [state.timelineCards[idx + 1], state.timelineCards[idx]] = [
          state.timelineCards[idx],
          state.timelineCards[idx + 1]
        ];
        state.timelineChecked = false;
        $("#timeline-result-banner").hidden = true;
        renderTimelineCards();
      });

      arrows.append(up, down);
      card.append(handle, num, content, arrows);
      container.appendChild(card);
    });
  };

  const checkTimeline = () => {
    state.timelineChecked = true;
    const expectedSorted = [...state.timelineCards].sort((a, b) => a.order - b.order);
    const correctCount = state.timelineCards.filter(
      (ev, idx) => expectedSorted[idx].id === ev.id
    ).length;
    const total = state.timelineCards.length;

    const banner = $("#timeline-result-banner");
    banner.hidden = false;
    banner.className = `feedback-box ${correctCount === total ? "is-correct" : "is-incorrect"}`;
    banner.innerHTML =
      correctCount === total
        ? `<div class="feedback-status">✓ Perfect Chronology! (${correctCount}/${total})</div><p class="feedback-explanation">Every event is in its exact historical sequence. Dates are now revealed on each card.</p>`
        : `<div class="feedback-status">${correctCount} / ${total} cards in the exact slot</div><p class="feedback-explanation">Green cards are in the right position; red cards are misplaced. Check the revealed dates and expected position numbers below to correct your timeline.</p>`;

    renderTimelineCards();
  };

  // Hierarchy Builder
  const initHierarchySelect = () => {
    const sel = $("#hierarchy-select");
    sel.innerHTML = "";
    DATA.hierarchies.forEach((h) => {
      const opt = document.createElement("option");
      opt.value = h.id;
      opt.textContent = h.title;
      sel.appendChild(opt);
    });
    loadHierarchyCards();
  };

  const loadHierarchyCards = () => {
    const hId = $("#hierarchy-select").value;
    const h = DATA.hierarchies.find((x) => x.id === hId) || DATA.hierarchies[0];
    $("#hierarchy-desc").textContent = h.description;
    state.hierarchyCards = shuffle(h.levels);
    state.hierarchyChecked = false;
    $("#hierarchy-result-banner").hidden = true;
    renderHierarchyCards();
  };

  const renderHierarchyCards = () => {
    const container = $("#hierarchy-list");
    container.innerHTML = "";
    state.hierarchyCards.forEach((lvl, idx) => {
      const card = document.createElement("div");
      card.className = "dnd-card";
      card.draggable = true;

      if (state.hierarchyChecked) {
        card.classList.add(lvl.rank === idx + 1 ? "slot-correct" : "slot-wrong");
      }

      card.addEventListener("dragstart", (e) => {
        e.dataTransfer.setData("text/plain", String(idx));
        card.classList.add("dragging");
      });
      card.addEventListener("dragend", () => card.classList.remove("dragging"));
      card.addEventListener("dragover", (e) => {
        e.preventDefault();
        card.classList.add("drag-over");
      });
      card.addEventListener("dragleave", () => card.classList.remove("drag-over"));
      card.addEventListener("drop", (e) => {
        e.preventDefault();
        card.classList.remove("drag-over");
        const from = parseInt(e.dataTransfer.getData("text/plain"), 10);
        if (!Number.isNaN(from) && from !== idx) {
          const [moved] = state.hierarchyCards.splice(from, 1);
          state.hierarchyCards.splice(idx, 0, moved);
          state.hierarchyChecked = false;
          $("#hierarchy-result-banner").hidden = true;
          renderHierarchyCards();
        }
      });

      const handle = document.createElement("span");
      handle.className = "dnd-handle";
      handle.textContent = "⋮⋮";

      const num = document.createElement("span");
      num.className = "dnd-slot-num";
      num.textContent = String(idx + 1);

      const content = document.createElement("div");
      content.className = "dnd-content";
      content.innerHTML = `
        <div class="dnd-title">${lvl.label}</div>
        ${state.hierarchyChecked ? `<div class="dnd-meta">${lvl.explanation} <em>(Expected rank #${lvl.rank})</em></div>` : ""}
      `;

      const arrows = document.createElement("div");
      arrows.className = "dnd-arrows";
      const up = document.createElement("button");
      up.type = "button";
      up.className = "arrow-btn";
      up.textContent = "▲";
      up.disabled = idx === 0;
      up.addEventListener("click", () => {
        [state.hierarchyCards[idx - 1], state.hierarchyCards[idx]] = [
          state.hierarchyCards[idx],
          state.hierarchyCards[idx - 1]
        ];
        state.hierarchyChecked = false;
        $("#hierarchy-result-banner").hidden = true;
        renderHierarchyCards();
      });

      const down = document.createElement("button");
      down.type = "button";
      down.className = "arrow-btn";
      down.textContent = "▼";
      down.disabled = idx === state.hierarchyCards.length - 1;
      down.addEventListener("click", () => {
        [state.hierarchyCards[idx + 1], state.hierarchyCards[idx]] = [
          state.hierarchyCards[idx],
          state.hierarchyCards[idx + 1]
        ];
        state.hierarchyChecked = false;
        $("#hierarchy-result-banner").hidden = true;
        renderHierarchyCards();
      });

      arrows.append(up, down);
      card.append(handle, num, content, arrows);
      container.appendChild(card);
    });
  };

  const checkHierarchy = () => {
    state.hierarchyChecked = true;
    const total = state.hierarchyCards.length;
    const correct = state.hierarchyCards.filter((lvl, idx) => lvl.rank === idx + 1).length;
    const banner = $("#hierarchy-result-banner");
    banner.hidden = false;
    banner.className = `feedback-box ${correct === total ? "is-correct" : "is-incorrect"}`;
    banner.innerHTML =
      correct === total
        ? `<div class="feedback-status">✓ Exact Hierarchy! (${correct}/${total})</div><p class="feedback-explanation">Every level is accurately placed.</p>`
        : `<div class="feedback-status">${correct} / ${total} levels correctly placed</div><p class="feedback-explanation">Review the explanations and expected ranks on the red cards.</p>`;
    renderHierarchyCards();
  };

  // ---------- Event Wiring ----------
  const initEvents = () => {
    $("#nav-quiz-btn").addEventListener("click", () => showView("#view-home"));
    $("#nav-builder-btn").addEventListener("click", () => showView("#view-builder"));

    $("#select-all-btn").addEventListener("click", () => {
      state.selectedSections = new Set(DATA.sections.map((s) => s.id));
      renderHomeSections();
    });
    $("#select-none-btn").addEventListener("click", () => {
      state.selectedSections.clear();
      renderHomeSections();
    });

    $("#start-quiz-btn").addEventListener("click", () => startQuiz());
    $("#quit-quiz-btn").addEventListener("click", () => showView("#view-home"));
    $("#submit-answer-btn").addEventListener("click", submitCurrentAnswer);
    $("#next-question-btn").addEventListener("click", advanceQuestion);

    $("#retry-missed-btn").addEventListener("click", () => {
      const missedQs = state.answers.filter((a) => !a.isCorrect).map((a) => a.question);
      startQuiz(missedQs);
    });
    $("#retake-all-btn").addEventListener("click", () => showView("#view-home"));
    $("#filter-missed-only").addEventListener("change", renderReviewList);

    // Builder sub-tabs
    $("#tab-timeline-btn").addEventListener("click", () => {
      $("#tab-timeline-btn").classList.add("active");
      $("#tab-hierarchy-btn").classList.remove("active");
      $("#builder-timeline-pane").hidden = false;
      $("#builder-hierarchy-pane").hidden = true;
    });
    $("#tab-hierarchy-btn").addEventListener("click", () => {
      $("#tab-hierarchy-btn").classList.add("active");
      $("#tab-timeline-btn").classList.remove("active");
      $("#builder-timeline-pane").hidden = true;
      $("#builder-hierarchy-pane").hidden = false;
    });

    $("#era-filter").addEventListener("change", loadTimelineCards);
    $("#shuffle-timeline-btn").addEventListener("click", loadTimelineCards);
    $("#check-timeline-btn").addEventListener("click", checkTimeline);

    $("#hierarchy-select").addEventListener("change", loadHierarchyCards);
    $("#shuffle-hierarchy-btn").addEventListener("click", loadHierarchyCards);
    $("#check-hierarchy-btn").addEventListener("click", checkHierarchy);
  };

  // ---------- Boot ----------
  initTheme();
  renderHomeSections();
  initHierarchySelect();
  loadTimelineCards();
  initEvents();
})();
