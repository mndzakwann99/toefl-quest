// TOEFL Quest — Main Application Logic

(() => {
  const STORAGE_KEY = "toefl_quest_state_v1";
  const DATA = window.TOEFL_DATA;

  const defaultState = {
    xp: 0,
    dailyGoal: 50,
    dailyXp: 0,
    dailyStreak: 0,
    lastDailyDate: "",
    lastGoalMetDate: "",
    completedDates: [],
    bestStreak: 0,
    masteredConcepts: [],
    unlockedBadges: [],
    highScores: { grammar: 0 },
    gamesPlayed: { grammar: 0, error: 0, reading: 0, listening: 0 },
    perfectGames: [],
    mistakes: [], // { id, mode, question, yourAnswer, correctAnswer, explanation, conceptId }
    theme: "light",
    muted: false
  };

  let state = loadState();
  let activeView = "dashboard";
  let selectedConceptId = DATA.concepts[0]?.id || null;
  let conceptFilter = "All";
  let gameDifficulty = "Bertahap";
  let activeGameCleanup = null;

  // --- Persistence & Helpers ---
  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return structuredClone(defaultState);
      const parsed = JSON.parse(raw);
      return {
        ...structuredClone(defaultState),
        ...parsed,
        highScores: { ...defaultState.highScores, ...(parsed.highScores || {}) },
        gamesPlayed: { ...defaultState.gamesPlayed, ...(parsed.gamesPlayed || {}) }
      };
    } catch {
      return structuredClone(defaultState);
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota issues
    }
  }

  function getLevelInfo(xp) {
    const level = Math.floor(xp / 100) + 1;
    const currentLevelXp = xp % 100;
    const ranks = [
      "Pemula Ambisius",
      "Penjelajah Grammar",
      "Detektif Bacaan",
      "Master Struktur",
      "Kandidat Skor 600+",
      "Legenda TOEFL"
    ];
    const rankName = ranks[Math.min(level - 1, ranks.length - 1)];
    return { level, currentLevelXp, nextLevelXp: 100, rankName };
  }

  function getDateKey(offsetDays = 0) {
    const d = new Date();
    d.setDate(d.getDate() + offsetDays);
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return `${y}-${m}-${day}`;
  }

  function syncDailyRollover() {
    const today = getDateKey(0);
    const yesterday = getDateKey(-1);
    if (state.lastDailyDate !== today) {
      state.dailyXp = 0;
      state.lastDailyDate = today;
    }
    if (state.lastGoalMetDate && state.lastGoalMetDate !== today && state.lastGoalMetDate !== yesterday) {
      state.dailyStreak = 0;
    }
  }

  function addXP(amount, reason = "") {
    syncDailyRollover();
    const today = getDateKey(0);
    const yesterday = getDateKey(-1);
    const prevLevel = getLevelInfo(state.xp).level;
    state.xp += amount;
    state.dailyXp += amount;

    if (state.dailyXp >= state.dailyGoal && !state.completedDates.includes(today)) {
      state.completedDates.push(today);
      if (state.completedDates.length > 30) state.completedDates.shift();
      state.dailyStreak = state.lastGoalMetDate === yesterday ? (state.dailyStreak || 0) + 1 : 1;
      state.lastGoalMetDate = today;
      window.SoundFX.levelUp();
      showToast(`🎯 Target Harian Tercapai! Runtutan: ${state.dailyStreak} hari!`);
    }

    const newLevel = getLevelInfo(state.xp).level;
    if (newLevel > prevLevel) {
      window.SoundFX.levelUp();
      showToast(`🎉 Level Up! Kamu naik ke Level ${newLevel}!`);
    } else if (reason) {
      showToast(`+${amount} XP — ${reason}`);
    }
    checkBadges();
    saveState();
    renderHUD();
    if (activeView === "dashboard") renderDashboard();
  }

  function checkBadges() {
    let newlyUnlocked = false;
    DATA.badges.forEach((b) => {
      if (!state.unlockedBadges.includes(b.id) && b.condition(state)) {
        state.unlockedBadges.push(b.id);
        newlyUnlocked = true;
        showToast(`🏆 Lencana Terbuka: ${b.icon} ${b.name}!`);
      }
    });
    if (newlyUnlocked) {
      window.SoundFX.levelUp();
      saveState();
    }
  }

  function recordMistake(item) {
    const exists = state.mistakes.some((m) => m.id === item.id);
    if (!exists) {
      state.mistakes.unshift(item);
      if (state.mistakes.length > 40) state.mistakes.pop();
      saveState();
      renderHUD();
    }
  }

  function shuffle(arr) {
    const copy = [...arr];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function showToast(msg) {
    const container = document.getElementById("toastContainer");
    const el = document.createElement("div");
    el.className = "toast";
    el.textContent = msg;
    container.appendChild(el);
    setTimeout(() => {
      el.remove();
    }, 3200);
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function getConceptTitle(conceptId) {
    const c = DATA.concepts.find((x) => x.id === conceptId);
    return c ? `${c.section}: ${c.title}` : "Konsep TOEFL";
  }

  function prepareQuestionPool(items) {
    if (gameDifficulty === "Bertahap") {
      const dasar = shuffle(items.filter((x) => x.difficulty === "Dasar"));
      const menengah = shuffle(items.filter((x) => x.difficulty === "Menengah"));
      const lanjutan = shuffle(items.filter((x) => x.difficulty === "Lanjutan"));
      return [...dasar, ...menengah, ...lanjutan];
    }
    const filtered = items.filter((x) => x.difficulty === gameDifficulty);
    return shuffle(filtered.length > 0 ? filtered : items);
  }

  function renderDiffBadge(diff) {
    const map = {
      Dasar: { cls: "diff-dasar", icon: "🌱" },
      Menengah: { cls: "diff-menengah", icon: "🔥" },
      Lanjutan: { cls: "diff-lanjutan", icon: "🏆" }
    };
    const info = map[diff] || map.Dasar;
    return `<span class="diff-badge ${info.cls}">${info.icon} ${escapeHtml(diff || "Dasar")}</span>`;
  }

  // --- Navigation & HUD ---
  function switchView(viewName) {
    if (activeGameCleanup && viewName !== "games") {
      activeGameCleanup();
      activeGameCleanup = null;
    }
    window.SpeechManager.stop();
    activeView = viewName;

    document.querySelectorAll(".view").forEach((v) => v.classList.remove("active"));
    const target = document.getElementById(`view-${viewName}`);
    if (target) target.classList.add("active");

    document.querySelectorAll(".nav-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.view === viewName);
    });

    if (viewName === "dashboard") renderDashboard();
    if (viewName === "concepts") renderConceptsView();
    if (viewName === "review") renderMistakeBank();
    if (viewName === "games" && !activeGameCleanup) showGameSelector();
  }

  function renderHUD() {
    syncDailyRollover();
    const info = getLevelInfo(state.xp);
    document.getElementById("hudLevel").textContent = `Lv. ${info.level}`;
    document.getElementById("hudXP").textContent = `${state.xp} XP`;
    document.getElementById("hudDailyStreak").textContent = `${state.dailyStreak || 0} Hari`;
    document.getElementById("hudStreak").textContent = state.bestStreak;
    document.getElementById("mistakeCountPill").textContent = state.mistakes.length;
  }

  function applyThemeAndSound() {
    document.documentElement.setAttribute("data-theme", state.theme);
    document.getElementById("themeToggleBtn").textContent = state.theme === "dark" ? "☀️" : "🌙";
    window.SoundFX.setMuted(state.muted);
    document.getElementById("soundToggleBtn").textContent = state.muted ? "🔇" : "🔊";
  }

  // --- Dashboard ---
  function renderDashboard() {
    syncDailyRollover();
    const info = getLevelInfo(state.xp);
    document.getElementById("dashRankName").textContent = info.rankName;
    document.getElementById("dashXpBar").style.width = `${info.currentLevelXp}%`;
    document.getElementById("dashXpDetail").textContent = `${info.currentLevelXp} / ${info.nextLevelXp} XP ke Level ${info.level + 1}`;
    document.getElementById("dashConceptsDone").textContent = `${state.masteredConcepts.length}/${DATA.concepts.length} Konsep Dikuasai`;

    document.getElementById("statHighGrammar").textContent = state.highScores.grammar || 0;
    const totalGames = Object.values(state.gamesPlayed).reduce((a, b) => a + b, 0);
    document.getElementById("statGamesPlayed").textContent = totalGames;
    document.getElementById("statBadgesCount").textContent = `${state.unlockedBadges.length}/${DATA.badges.length}`;

    // Daily Goal & 7-Day Streak Strip
    const pct = Math.min(100, Math.round((state.dailyXp / state.dailyGoal) * 100));
    document.getElementById("dailyXpBar").style.width = `${pct}%`;
    document.getElementById("dailyXpText").textContent = `${state.dailyXp} / ${state.dailyGoal} XP hari ini (${pct}%)`;
    document.getElementById("dailyStreakBadge").textContent = `📅 ${state.dailyStreak || 0} Hari Beruntun`;
    document.getElementById("dailyGoalSubtitle").textContent =
      state.dailyXp >= state.dailyGoal
        ? "✅ Target hari ini sudah tercapai! Keren, pertahankan besok ya!"
        : `Butuh ${state.dailyGoal - state.dailyXp} XP lagi hari ini untuk menjaga runtutan belajarmu.`;

    document.querySelectorAll("#dailyGoalSelector .filter-btn").forEach((btn) => {
      btn.classList.toggle("active", Number(btn.dataset.goal) === state.dailyGoal);
    });

    const dayNames = ["Min", "Sen", "Sel", "Rab", "Kam", "Jum", "Sab"];
    const weekHtml = [];
    for (let i = -6; i <= 0; i++) {
      const key = getDateKey(i);
      const d = new Date();
      d.setDate(d.getDate() + i);
      const label = dayNames[d.getDay()];
      const done = state.completedDates.includes(key);
      const isToday = i === 0;
      weekHtml.push(
        `<div class="day-dot ${done ? "done" : ""} ${isToday ? "today" : ""}" title="${key}">
          <span>${label}</span>
          <span>${done ? "✓" : "•"}</span>
        </div>`
      );
    }
    document.getElementById("weekStrip").innerHTML = weekHtml.join("");

    const badgesGrid = document.getElementById("badgesGrid");
    badgesGrid.innerHTML = DATA.badges
      .map((b) => {
        const unlocked = state.unlockedBadges.includes(b.id);
        return `
          <div class="badge-card ${unlocked ? "unlocked" : "locked"}">
            <div class="badge-icon">${b.icon}</div>
            <div class="badge-info">
              <h4>${escapeHtml(b.name)} ${unlocked ? "✓" : "🔒"}</h4>
              <p>${escapeHtml(b.desc)}</p>
            </div>
          </div>
        `;
      })
      .join("");
  }

  // --- Concept Academy ---
  function openConceptById(conceptId) {
    selectedConceptId = conceptId;
    conceptFilter = "All";
    document.querySelectorAll("#conceptFilterPills .filter-btn").forEach((b) => {
      b.classList.toggle("active", b.dataset.filter === "All");
    });
    switchView("concepts");
  }

  function renderConceptsView() {
    const listEl = document.getElementById("conceptsList");
    const filtered = conceptFilter === "All"
      ? DATA.concepts
      : DATA.concepts.filter((c) => c.section === conceptFilter);

    if (!filtered.some((c) => c.id === selectedConceptId) && filtered.length > 0) {
      selectedConceptId = filtered[0].id;
    }

    listEl.innerHTML = filtered
      .map((c) => {
        const mastered = state.masteredConcepts.includes(c.id);
        const isActive = c.id === selectedConceptId;
        return `
          <div class="concept-item ${isActive ? "active" : ""}" data-concept-id="${c.id}">
            <div class="concept-item-top">
              <span class="tag-sec">${escapeHtml(c.section)} • ${escapeHtml(c.level)}</span>
              ${mastered ? `<span class="tag-mastered">✓ Dikuasai</span>` : ""}
            </div>
            <h4>${escapeHtml(c.title)}</h4>
            <p>${escapeHtml(c.summary)}</p>
          </div>
        `;
      })
      .join("");

    listEl.querySelectorAll(".concept-item").forEach((el) => {
      el.addEventListener("click", () => {
        window.SoundFX.click();
        selectedConceptId = el.dataset.conceptId;
        renderConceptsView();
      });
    });

    renderConceptDetail();
  }

  function renderConceptDetail() {
    const pane = document.getElementById("conceptDetailPane");
    const concept = DATA.concepts.find((c) => c.id === selectedConceptId);
    if (!concept) return;

    const mastered = state.masteredConcepts.includes(concept.id);
    const mc = concept.miniCheck;
    const letters = ["A", "B", "C", "D"];

    pane.innerHTML = `
      <div class="concept-item-top" style="margin-bottom:10px;">
        <span class="tag-sec">${escapeHtml(concept.section)} • Level ${escapeHtml(concept.level)}</span>
        ${mastered ? `<span class="tag-mastered">✅ Konsep Dikuasai (+15 XP)</span>` : ""}
      </div>
      <h2 style="margin-bottom:12px;">${escapeHtml(concept.title)}</h2>
      <p style="color:var(--text-muted); margin-bottom:16px;">${concept.explanation}</p>

      <div class="formula-box">📌 Pola / Rumus: ${escapeHtml(concept.formula)}</div>

      <h4 style="margin:14px 0 8px;">Contoh Kalimat:</h4>
      ${concept.examples
        .map(
          (ex) => `
          <div class="example-card">
            <div class="example-en">${ex.en}</div>
            <div class="example-id">💡 ${escapeHtml(ex.id)}</div>
          </div>
        `
        )
        .join("")}

      <div class="trap-box">
        <strong>⚠️ Trap Alert (Jebakan TOEFL):</strong><br/>
        ${escapeHtml(concept.trap)}
      </div>

      <div class="mini-check-box">
        <h4 style="margin-bottom:10px;">🎯 Mini-Check Konsep (Hadiah +15 XP)</h4>
        <p style="font-weight:700; margin-bottom:12px;">${escapeHtml(mc.question)}</p>
        <div class="options-grid" id="miniCheckOptions">
          ${mc.options
            .map(
              (opt, idx) => `
              <button class="option-btn" data-opt-idx="${idx}">
                <span class="opt-letter">${letters[idx]}</span>
                <span>${escapeHtml(opt)}</span>
              </button>
            `
            )
            .join("")}
        </div>
        <div id="miniCheckFeedback"></div>
      </div>
    `;

    const optsContainer = document.getElementById("miniCheckOptions");
    optsContainer.querySelectorAll(".option-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const chosen = Number(btn.dataset.optIdx);
        const isCorrect = chosen === mc.correct;
        optsContainer.querySelectorAll(".option-btn").forEach((b, idx) => {
          b.disabled = true;
          if (idx === mc.correct) b.classList.add("correct");
          else if (idx === chosen) b.classList.add("wrong");
        });

        if (isCorrect) {
          window.SoundFX.correct();
          if (!state.masteredConcepts.includes(concept.id)) {
            state.masteredConcepts.push(concept.id);
            addXP(15, `Menguasai ${concept.title}`);
          } else {
            showToast("✅ Benar! Konsep ini sudah kamu kuasai.");
          }
          renderConceptsView();
          // Re-show feedback after re-render
          showMiniCheckResult(true, mc.explanation);
        } else {
          window.SoundFX.wrong();
          showMiniCheckResult(false, mc.explanation);
        }
      });
    });
  }

  function showMiniCheckResult(isCorrect, explanation) {
    const fb = document.getElementById("miniCheckFeedback");
    if (!fb) return;
    fb.innerHTML = `
      <div class="explanation-box ${isCorrect ? "is-correct" : "is-wrong"}">
        <div class="exp-title">${isCorrect ? "✅ Tepat Sekali!" : "❌ Kurang Tepat — Ini Pembahasannya:"}</div>
        <div class="exp-body">${escapeHtml(explanation)}</div>
      </div>
    `;
  }

  // --- Games Hub ---
  function showGameSelector() {
    if (activeGameCleanup) {
      activeGameCleanup();
      activeGameCleanup = null;
    }
    window.SpeechManager.stop();
    document.getElementById("gameSelectorScreen").classList.remove("hidden");
    const stage = document.getElementById("activeGameStage");
    stage.classList.add("hidden");
    stage.innerHTML = "";
  }

  function startGame(mode) {
    switchView("games");
    document.getElementById("gameSelectorScreen").classList.add("hidden");
    const stage = document.getElementById("activeGameStage");
    stage.classList.remove("hidden");

    if (mode === "grammar") runGrammarBlitz(stage);
    else if (mode === "error") runErrorHunter(stage);
    else if (mode === "reading") runReadingDetective(stage);
    else if (mode === "listening") runListeningEcho(stage);
  }

  // --- GAME 1: Grammar Blitz (60s Time Attack) ---
  function runGrammarBlitz(stage) {
    const pool = prepareQuestionPool(DATA.grammarBlitz);
    let idx = 0;
    let timeLeft = 60;
    let score = 0;
    let combo = 0;
    let correctCount = 0;
    let totalAnswered = 0;
    let sessionHistory = [];
    let timerId = null;
    let ended = false;

    function cleanup() {
      if (timerId) clearInterval(timerId);
      timerId = null;
    }
    activeGameCleanup = cleanup;

    function renderQuestion() {
      if (ended) return;
      if (idx >= pool.length) {
        idx = 0; // loop shuffled pool if player is super fast
      }
      const q = pool[idx];
      const mult = combo >= 4 ? 3 : combo >= 2 ? 2 : 1;
      const letters = ["A", "B", "C", "D"];

      stage.innerHTML = `
        <div class="game-stage-card">
          <div class="game-hud">
            <div class="hud-group">
              <button class="btn btn-outline" id="exitGameBtn">← Keluar</button>
              <strong>⚡ Grammar Blitz</strong>
              ${renderDiffBadge(q.difficulty)}
            </div>
            <div class="hud-group">
              <span class="combo-pill">🔥 Combo: ${combo} (x${mult})</span>
              <span class="stat-chip">Skor: ${score}</span>
              <span class="timer-pill" id="gbTimer">⏱️ ${timeLeft}s</span>
            </div>
          </div>

          <p class="question-text">${escapeHtml(q.question)}</p>
          <div class="options-grid" id="gbOptions">
            ${q.options
              .map(
                (opt, i) => `
              <button class="option-btn" data-idx="${i}">
                <span class="opt-letter">${letters[i]}</span>
                <span>${escapeHtml(opt)}</span>
              </button>
            `
              )
              .join("")}
          </div>
          <div id="gbFeedback"></div>
        </div>
      `;

      document.getElementById("exitGameBtn").addEventListener("click", showGameSelector);

      document.querySelectorAll("#gbOptions .option-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          if (ended) return;
          const chosen = Number(btn.dataset.idx);
          const isCorrect = chosen === q.correct;
          totalAnswered += 1;

          document.querySelectorAll("#gbOptions .option-btn").forEach((b, i) => {
            b.disabled = true;
            if (i === q.correct) b.classList.add("correct");
            else if (i === chosen) b.classList.add("wrong");
          });

          if (isCorrect) {
            combo += 1;
            if (combo > state.bestStreak) state.bestStreak = combo;
            const gained = 15 * (combo >= 4 ? 3 : combo >= 2 ? 2 : 1);
            score += gained;
            correctCount += 1;
            window.SoundFX.correct();
          } else {
            combo = 0;
            window.SoundFX.wrong();
            recordMistake({
              id: q.id,
              mode: "Grammar Blitz",
              question: q.question,
              yourAnswer: q.options[chosen],
              correctAnswer: q.options[q.correct],
              explanation: `${q.explanation} (${q.distractors})`,
              conceptId: q.conceptId
            });
          }

          sessionHistory.push({ q, chosen, isCorrect });

          const fb = document.getElementById("gbFeedback");
          fb.innerHTML = `
            <div class="explanation-box ${isCorrect ? "is-correct" : "is-wrong"}">
              <div class="exp-title">
                <span>${isCorrect ? "✅ Benar!" : "❌ Kurang Tepat"}</span>
                <span class="tag-sec">${escapeHtml(getConceptTitle(q.conceptId))}</span>
              </div>
              <div class="exp-body">
                <strong>Pembahasan:</strong> ${escapeHtml(q.explanation)}<br/>
                <small style="color:var(--text-muted)">Jebakan lain: ${escapeHtml(q.distractors)}</small>
              </div>
              <div class="exp-actions">
                <button class="btn btn-primary" id="gbNextBtn">Soal Berikutnya →</button>
              </div>
            </div>
          `;
          document.getElementById("gbNextBtn").addEventListener("click", () => {
            idx += 1;
            renderQuestion();
          });
        });
      });
    }

    function finishBlitz() {
      if (ended) return;
      ended = true;
      cleanup();

      state.gamesPlayed.grammar = (state.gamesPlayed.grammar || 0) + 1;
      if (score > (state.highScores.grammar || 0)) {
        state.highScores.grammar = score;
      }
      const xpEarned = Math.max(10, Math.round(score / 3));
      addXP(xpEarned, "Selesai Grammar Blitz");

      stage.innerHTML = `
        <div class="game-stage-card" style="text-align:center;">
          <div style="font-size:3rem; margin-bottom:8px;">⚡</div>
          <h2>Waktu Habis! Skor Akhir: ${score}</h2>
          <p style="color:var(--text-muted); margin:8px 0 20px;">
            Kamu menjawab ${correctCount} benar dari ${totalAnswered} soal • Rekor High Score: <strong>${state.highScores.grammar}</strong>
          </p>
          <div class="hero-actions" style="justify-content:center; margin-bottom:24px;">
            <button class="btn btn-primary" id="replayBlitzBtn">🔄 Main Lagi</button>
            <button class="btn btn-secondary" id="backMenuBtn">🎮 Pilih Game Lain</button>
          </div>
          ${renderSessionSummaryList(sessionHistory, (item) => ({
            q: item.q.question,
            ans: item.q.options[item.q.correct],
            exp: item.q.explanation,
            ok: item.isCorrect
          }))}
        </div>
      `;
      document.getElementById("replayBlitzBtn").addEventListener("click", () => startGame("grammar"));
      document.getElementById("backMenuBtn").addEventListener("click", showGameSelector);
    }

    renderQuestion();
    timerId = setInterval(() => {
      timeLeft -= 1;
      const tEl = document.getElementById("gbTimer");
      if (tEl) tEl.textContent = `⏱️ ${timeLeft}s`;
      if (timeLeft <= 0) finishBlitz();
    }, 1000);
  }

  // --- GAME 2: Error Hunter ---
  function runErrorHunter(stage) {
    const items = prepareQuestionPool(DATA.errorHunter).slice(0, 9);
    let idx = 0;
    let correctCount = 0;
    let combo = 0;
    let sessionHistory = [];
    activeGameCleanup = () => {};

    function renderItem() {
      if (idx >= items.length) {
        state.gamesPlayed.error = (state.gamesPlayed.error || 0) + 1;
        if (correctCount === items.length && !state.perfectGames.includes("error")) {
          state.perfectGames.push("error");
        }
        addXP(correctCount * 15 + 10, "Selesai Error Hunter");

        stage.innerHTML = `
          <div class="game-stage-card" style="text-align:center;">
            <div style="font-size:3rem; margin-bottom:8px;">🦅</div>
            <h2>Berburu Error Selesai!</h2>
            <p style="color:var(--text-muted); margin:8px 0 20px;">Akurasi: <strong>${correctCount}/${items.length}</strong> soal benar.</p>
            <div class="hero-actions" style="justify-content:center; margin-bottom:24px;">
              <button class="btn btn-primary" id="replayErrorBtn">🔄 Main Lagi</button>
              <button class="btn btn-secondary" id="backMenuBtn">🎮 Pilih Game Lain</button>
            </div>
            ${renderSessionSummaryList(sessionHistory, (item) => ({
              q: item.sentenceText,
              ans: `[${item.item.errorMark}] → Perbaikan: ${item.item.correction}`,
              exp: item.item.explanation,
              ok: item.isCorrect
            }))}
          </div>
        `;
        document.getElementById("replayErrorBtn").addEventListener("click", () => startGame("error"));
        document.getElementById("backMenuBtn").addEventListener("click", showGameSelector);
        return;
      }

      const item = items[idx];
      const sentenceHtml = item.parts
        .map((p) => {
          if (!p.mark) return `<span>${escapeHtml(p.text)}</span>`;
          return `<span class="eh-token" data-mark="${p.mark}">${escapeHtml(p.text)}<span class="eh-mark">[${p.mark}]</span></span>`;
        })
        .join(" ");
      const plainSentence = item.parts.map((p) => (p.mark ? `${p.text} [${p.mark}]` : p.text)).join(" ");

      stage.innerHTML = `
        <div class="game-stage-card">
          <div class="game-hud">
            <div class="hud-group">
              <button class="btn btn-outline" id="exitGameBtn">← Keluar</button>
              <strong>🦅 Error Hunter</strong>
              ${renderDiffBadge(item.difficulty)}
            </div>
            <div class="hud-group">
              <span class="combo-pill">🔥 Combo: ${combo}</span>
              <span class="stat-chip">Soal ${idx + 1}/${items.length}</span>
            </div>
          </div>

          <p style="color:var(--text-muted); margin-bottom:12px;">Klik langsung kata/frasa bergaris bawah <strong>[A], [B], [C], atau [D]</strong> yang menurutmu SALAH secara gramatikal:</p>
          <div class="eh-sentence" id="ehSentence">${sentenceHtml}</div>
          <div id="ehFeedback"></div>
        </div>
      `;

      document.getElementById("exitGameBtn").addEventListener("click", showGameSelector);

      let answered = false;
      document.querySelectorAll("#ehSentence .eh-token").forEach((tok) => {
        tok.addEventListener("click", () => {
          if (answered) return;
          answered = true;
          const chosenMark = tok.dataset.mark;
          const isCorrect = chosenMark === item.errorMark;

          document.querySelectorAll("#ehSentence .eh-token").forEach((t) => {
            if (t.dataset.mark === item.errorMark) t.classList.add("correct");
            else if (t.dataset.mark === chosenMark && !isCorrect) t.classList.add("wrong");
          });

          if (isCorrect) {
            correctCount += 1;
            combo += 1;
            if (combo > state.bestStreak) state.bestStreak = combo;
            window.SoundFX.correct();
          } else {
            combo = 0;
            window.SoundFX.wrong();
            recordMistake({
              id: item.id,
              mode: "Error Hunter",
              question: plainSentence,
              yourAnswer: `Bagian [${chosenMark}]`,
              correctAnswer: `Bagian [${item.errorMark}] (seharusnya: ${item.correction})`,
              explanation: item.explanation,
              conceptId: item.conceptId
            });
          }

          sessionHistory.push({ item, sentenceText: plainSentence, isCorrect });

          document.getElementById("ehFeedback").innerHTML = `
            <div class="explanation-box ${isCorrect ? "is-correct" : "is-wrong"}">
              <div class="exp-title">
                <span>${isCorrect ? "✅ Tepat! Error ditemukan di [" + item.errorMark + "]" : "❌ Salah! Error ada di [" + item.errorMark + "]"}</span>
                <span class="tag-sec">${escapeHtml(getConceptTitle(item.conceptId))}</span>
              </div>
              <div class="exp-body">
                <strong>Seharusnya:</strong> <code>${escapeHtml(item.correction)}</code><br/>
                ${escapeHtml(item.explanation)}
              </div>
              <div class="exp-actions">
                <button class="btn btn-outline" id="ehLearnBtn">📘 Pelajari Konsep</button>
                <button class="btn btn-primary" id="ehNextBtn">${idx + 1 < items.length ? "Soal Berikutnya →" : "Lihat Hasil →"}</button>
              </div>
            </div>
          `;
          document.getElementById("ehLearnBtn").addEventListener("click", () => openConceptById(item.conceptId));
          document.getElementById("ehNextBtn").addEventListener("click", () => {
            idx += 1;
            renderItem();
          });
        });
      });
    }

    renderItem();
  }

  // --- GAME 3: Reading Detective ---
  function runReadingDetective(stage) {
    const passages = gameDifficulty === "Bertahap"
      ? [...DATA.readingPassages]
      : (DATA.readingPassages.filter((p) => p.difficulty === gameDifficulty).length
          ? DATA.readingPassages.filter((p) => p.difficulty === gameDifficulty)
          : [...DATA.readingPassages]);
    let passageIdx = 0;
    let qIdx = 0;
    let correctCount = 0;
    let totalQs = passages.reduce((acc, p) => acc + p.questions.length, 0);
    let highlightEvidence = false;
    activeGameCleanup = () => {};

    function renderReading() {
      if (passageIdx >= passages.length) {
        state.gamesPlayed.reading = (state.gamesPlayed.reading || 0) + 1;
        addXP(correctCount * 15 + 15, "Selesai Reading Detective");

        stage.innerHTML = `
          <div class="game-stage-card" style="text-align:center;">
            <div style="font-size:3rem; margin-bottom:8px;">🔍</div>
            <h2>Investigasi Reading Selesai!</h2>
            <p style="color:var(--text-muted); margin:8px 0 20px;">Kamu menjawab benar <strong>${correctCount}/${totalQs}</strong> pertanyaan bacaan akademik.</p>
            <div class="hero-actions" style="justify-content:center;">
              <button class="btn btn-primary" id="replayReadBtn">🔄 Ulangi Paket Reading</button>
              <button class="btn btn-secondary" id="backMenuBtn">🎮 Pilih Game Lain</button>
            </div>
          </div>
        `;
        document.getElementById("replayReadBtn").addEventListener("click", () => startGame("reading"));
        document.getElementById("backMenuBtn").addEventListener("click", showGameSelector);
        return;
      }

      const passage = passages[passageIdx];
      const q = passage.questions[qIdx];
      const letters = ["A", "B", "C", "D"];

      const paragraphsHtml = passage.paragraphs
        .map((pText) => {
          let safe = escapeHtml(pText);
          if (highlightEvidence && q.evidence) {
            const evSafe = escapeHtml(q.evidence);
            if (safe.includes(evSafe)) {
              safe = safe.replace(evSafe, `<mark class="evidence-highlight">${evSafe}</mark>`);
            }
          }
          return `<p>${safe}</p>`;
        })
        .join("");

      stage.innerHTML = `
        <div class="game-stage-card" style="max-width:1050px;">
          <div class="game-hud">
            <div class="hud-group">
              <button class="btn btn-outline" id="exitGameBtn">← Keluar</button>
              <strong>🔍 Reading Detective — ${escapeHtml(passage.topic)}</strong>
              ${renderDiffBadge(q.difficulty || passage.difficulty)}
            </div>
            <div class="hud-group">
              <span class="stat-chip">Teks ${passageIdx + 1}/${passages.length} • Soal ${qIdx + 1}/${passage.questions.length}</span>
            </div>
          </div>

          <div class="reading-split">
            <div class="passage-box">
              <h3>${escapeHtml(passage.title)}</h3>
              ${paragraphsHtml}
            </div>
            <div>
              <p class="question-text">${escapeHtml(q.question)}</p>
              <div class="options-grid" id="rdOptions">
                ${q.options
                  .map(
                    (opt, i) => `
                  <button class="option-btn" data-idx="${i}">
                    <span class="opt-letter">${letters[i]}</span>
                    <span>${escapeHtml(opt)}</span>
                  </button>
                `
                  )
                  .join("")}
              </div>
              <div id="rdFeedback"></div>
            </div>
          </div>
        </div>
      `;

      document.getElementById("exitGameBtn").addEventListener("click", showGameSelector);

      document.querySelectorAll("#rdOptions .option-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          const chosen = Number(btn.dataset.idx);
          const isCorrect = chosen === q.correct;

          document.querySelectorAll("#rdOptions .option-btn").forEach((b, i) => {
            b.disabled = true;
            if (i === q.correct) b.classList.add("correct");
            else if (i === chosen) b.classList.add("wrong");
          });

          if (isCorrect) {
            correctCount += 1;
            window.SoundFX.correct();
          } else {
            window.SoundFX.wrong();
            recordMistake({
              id: q.id,
              mode: "Reading Detective",
              question: `[${passage.title}] ${q.question}`,
              yourAnswer: q.options[chosen],
              correctAnswer: q.options[q.correct],
              explanation: q.explanation,
              conceptId: q.conceptId
            });
          }

          // Highlight evidence in passage automatically after answering
          highlightEvidence = true;
          const passageBox = stage.querySelector(".passage-box");
          passageBox.innerHTML = `<h3>${escapeHtml(passage.title)}</h3>` + passage.paragraphs
            .map((pText) => {
              let safe = escapeHtml(pText);
              const evSafe = escapeHtml(q.evidence);
              if (q.evidence && safe.includes(evSafe)) {
                safe = safe.replace(evSafe, `<mark class="evidence-highlight">${evSafe}</mark>`);
              }
              return `<p>${safe}</p>`;
            })
            .join("");

          document.getElementById("rdFeedback").innerHTML = `
            <div class="explanation-box ${isCorrect ? "is-correct" : "is-wrong"}">
              <div class="exp-title">
                <span>${isCorrect ? "✅ Analisis Tepat!" : "❌ Kurang Tepat"}</span>
                <span class="tag-sec">Bukti Disorot Kuning</span>
              </div>
              <div class="exp-body">${escapeHtml(q.explanation)}</div>
              <div class="exp-actions">
                <button class="btn btn-primary" id="rdNextBtn">Lanjut →</button>
              </div>
            </div>
          `;

          document.getElementById("rdNextBtn").addEventListener("click", () => {
            highlightEvidence = false;
            qIdx += 1;
            if (qIdx >= passage.questions.length) {
              passageIdx += 1;
              qIdx = 0;
            }
            renderReading();
          });
        });
      });
    }

    renderReading();
  }

  // --- GAME 4: Listening Echo ---
  function runListeningEcho(stage) {
    const items = prepareQuestionPool(DATA.listeningItems);
    let idx = 0;
    let correctCount = 0;
    let rate = 1.0;

    activeGameCleanup = () => {
      window.SpeechManager.stop();
    };

    function renderListening() {
      window.SpeechManager.stop();
      if (idx >= items.length) {
        state.gamesPlayed.listening = (state.gamesPlayed.listening || 0) + 1;
        addXP(correctCount * 15 + 15, "Selesai Listening Echo");

        stage.innerHTML = `
          <div class="game-stage-card" style="text-align:center;">
            <div style="font-size:3rem; margin-bottom:8px;">🎧</div>
            <h2>Sesi Listening Echo Selesai!</h2>
            <p style="color:var(--text-muted); margin:8px 0 20px;">Skor Listening: <strong>${correctCount}/${items.length}</strong> soal benar.</p>
            <div class="hero-actions" style="justify-content:center;">
              <button class="btn btn-primary" id="replayListBtn">🔄 Ulangi Sesi</button>
              <button class="btn btn-secondary" id="backMenuBtn">🎮 Pilih Game Lain</button>
            </div>
          </div>
        `;
        document.getElementById("replayListBtn").addEventListener("click", () => startGame("listening"));
        document.getElementById("backMenuBtn").addEventListener("click", showGameSelector);
        return;
      }

      const item = items[idx];
      const letters = ["A", "B", "C", "D"];
      const supported = window.SpeechManager.isSupported();

      stage.innerHTML = `
        <div class="game-stage-card">
          <div class="game-hud">
            <div class="hud-group">
              <button class="btn btn-outline" id="exitGameBtn">← Keluar</button>
              <strong>🎧 Listening Echo — ${escapeHtml(item.type)}</strong>
              ${renderDiffBadge(item.difficulty)}
            </div>
            <div class="hud-group">
              <span class="stat-chip">Audio ${idx + 1}/${items.length}</span>
            </div>
          </div>

          <div class="audio-player-box">
            <div>
              <h3 style="margin-bottom:4px;">${escapeHtml(item.title)}</h3>
              <p style="font-size:0.85rem; color:var(--text-muted);" id="audioStatusText">
                ${supported ? "Tekan Putar Audio untuk mendengarkan percakapan/kuliah." : "Browser tidak mendukung Text-to-Speech; gunakan tombol Tampilkan Transkrip."}
              </p>
            </div>
            <div class="hud-group">
              <button class="btn btn-primary" id="playAudioBtn" ${supported ? "" : "disabled"}>▶️ Putar Audio</button>
              <button class="btn btn-secondary" id="speedToggleBtn">Kecepatan: ${rate}x</button>
              <button class="btn btn-outline" id="peekTranscriptBtn">📄 Transkrip</button>
            </div>
          </div>

          <div id="transcriptWrap" class="hidden transcript-box">
            ${item.dialogue.map((d) => `<p style="margin-bottom:6px;"><strong>${escapeHtml(d.speaker)}:</strong> ${escapeHtml(d.text)}</p>`).join("")}
          </div>

          <p class="question-text" style="margin-top:16px;">${escapeHtml(item.question)}</p>
          <div class="options-grid" id="lsOptions">
            ${item.options
              .map(
                (opt, i) => `
              <button class="option-btn" data-idx="${i}">
                <span class="opt-letter">${letters[i]}</span>
                <span>${escapeHtml(opt)}</span>
              </button>
            `
              )
              .join("")}
          </div>
          <div id="lsFeedback"></div>
        </div>
      `;

      document.getElementById("exitGameBtn").addEventListener("click", showGameSelector);

      document.getElementById("playAudioBtn").addEventListener("click", () => {
        window.SpeechManager.playDialogue(item.dialogue, rate, (st) => {
          const statusEl = document.getElementById("audioStatusText");
          if (!statusEl) return;
          if (st === "playing") statusEl.textContent = "🔊 Sedang memutar audio...";
          else if (st === "ended") statusEl.textContent = "✅ Audio selesai. Pilih jawabanmu!";
        });
      });

      document.getElementById("speedToggleBtn").addEventListener("click", (e) => {
        rate = rate === 1.0 ? 0.85 : 1.0;
        e.target.textContent = `Kecepatan: ${rate}x`;
      });

      document.getElementById("peekTranscriptBtn").addEventListener("click", () => {
        document.getElementById("transcriptWrap").classList.toggle("hidden");
      });

      document.querySelectorAll("#lsOptions .option-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          window.SpeechManager.stop();
          const chosen = Number(btn.dataset.idx);
          const isCorrect = chosen === item.correct;

          document.querySelectorAll("#lsOptions .option-btn").forEach((b, i) => {
            b.disabled = true;
            if (i === item.correct) b.classList.add("correct");
            else if (i === chosen) b.classList.add("wrong");
          });

          if (isCorrect) {
            correctCount += 1;
            window.SoundFX.correct();
          } else {
            window.SoundFX.wrong();
            recordMistake({
              id: item.id,
              mode: "Listening Echo",
              question: `[${item.title}] ${item.question}`,
              yourAnswer: item.options[chosen],
              correctAnswer: item.options[item.correct],
              explanation: item.explanation,
              conceptId: item.conceptId
            });
          }

          document.getElementById("transcriptWrap").classList.remove("hidden");
          document.getElementById("lsFeedback").innerHTML = `
            <div class="explanation-box ${isCorrect ? "is-correct" : "is-wrong"}">
              <div class="exp-title">
                <span>${isCorrect ? "✅ Pendengaran Tajam!" : "❌ Kurang Tepat"}</span>
                <span class="tag-sec">${escapeHtml(getConceptTitle(item.conceptId))}</span>
              </div>
              <div class="exp-body">${escapeHtml(item.explanation)}</div>
              <div class="exp-actions">
                <button class="btn btn-primary" id="lsNextBtn">${idx + 1 < items.length ? "Audio Berikutnya →" : "Lihat Hasil →"}</button>
              </div>
            </div>
          `;

          document.getElementById("lsNextBtn").addEventListener("click", () => {
            idx += 1;
            renderListening();
          });
        });
      });
    }

    renderListening();
  }

  function renderSessionSummaryList(history, mapper) {
    if (!history.length) return "";
    return `
      <div style="text-align:left; margin-top:16px;">
        <h3 style="margin-bottom:12px;">📋 Ringkasan Pembahasan Sesi Ini</h3>
        <div class="mistake-list">
          ${history
            .map((h) => {
              const m = mapper(h);
              return `
                <div class="mistake-card" style="border-left-color: ${m.ok ? "var(--success)" : "var(--danger)"}">
                  <div style="font-weight:700; margin-bottom:6px;">${m.ok ? "✅" : "❌"} ${escapeHtml(m.q)}</div>
                  <div style="font-size:0.86rem; color:var(--success); margin-bottom:4px;"><strong>Jawaban Benar:</strong> ${escapeHtml(m.ans)}</div>
                  <div style="font-size:0.86rem; color:var(--text-muted);">${escapeHtml(m.exp)}</div>
                </div>
              `;
            })
            .join("")}
        </div>
      </div>
    `;
  }

  // --- Mistake Bank ---
  function renderMistakeBank() {
    const container = document.getElementById("mistakeListContainer");
    if (state.mistakes.length === 0) {
      container.innerHTML = `
        <div class="empty-state" style="background:var(--surface); border:1px solid var(--border); border-radius:20px;">
          <div class="empty-icon">🎉</div>
          <h3>Bank Salah Masih Kosong</h3>
          <p>Belum ada catatan kesalahan. Mainkan game di Arena Game—jika ada soal keliru, pembahasannya akan tersimpan di sini.</p>
        </div>
      `;
      return;
    }

    container.innerHTML = state.mistakes
      .map(
        (m) => `
        <div class="mistake-card">
          <div class="concept-item-top">
            <span class="tag-sec">${escapeHtml(m.mode)}</span>
            <button class="btn btn-outline" style="padding:4px 10px; font-size:0.78rem;" data-learn-concept="${m.conceptId}">📘 Buka Konsep</button>
          </div>
          <p style="font-weight:700; margin:8px 0;">${escapeHtml(m.question)}</p>
          <p style="font-size:0.86rem; color:var(--danger);"><strong>Jawabanmu:</strong> ${escapeHtml(m.yourAnswer)}</p>
          <p style="font-size:0.86rem; color:var(--success); margin-bottom:8px;"><strong>Jawaban Benar:</strong> ${escapeHtml(m.correctAnswer)}</p>
          <p style="font-size:0.88rem; color:var(--text-muted);"><strong>Pembahasan:</strong> ${escapeHtml(m.explanation)}</p>
        </div>
      `
      )
      .join("");

    container.querySelectorAll("[data-learn-concept]").forEach((btn) => {
      btn.addEventListener("click", () => openConceptById(btn.dataset.learnConcept));
    });
  }

  // --- Event Listeners ---
  function initEvents() {
    document.getElementById("navHomeBtn").addEventListener("click", () => switchView("dashboard"));

    document.querySelectorAll(".nav-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        window.SoundFX.click();
        switchView(btn.dataset.view);
      });
    });

    document.querySelectorAll("[data-goto]").forEach((btn) => {
      btn.addEventListener("click", () => {
        window.SoundFX.click();
        switchView(btn.dataset.goto);
      });
    });

    document.querySelectorAll("[data-start-game]").forEach((el) => {
      el.addEventListener("click", () => {
        window.SoundFX.click();
        startGame(el.dataset.startGame);
      });
    });

    document.querySelectorAll("#conceptFilterPills .filter-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        window.SoundFX.click();
        conceptFilter = btn.dataset.filter;
        document.querySelectorAll("#conceptFilterPills .filter-btn").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        renderConceptsView();
      });
    });

    document.querySelectorAll("#difficultyFilterPills .filter-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        window.SoundFX.click();
        gameDifficulty = btn.dataset.diff;
        document.querySelectorAll("#difficultyFilterPills .filter-btn").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
      });
    });

    document.querySelectorAll("#dailyGoalSelector .filter-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        window.SoundFX.click();
        state.dailyGoal = Number(btn.dataset.goal);
        saveState();
        renderDashboard();
        showToast(`🎯 Target harian diubah menjadi ${state.dailyGoal} XP`);
      });
    });

    document.getElementById("themeToggleBtn").addEventListener("click", () => {
      state.theme = state.theme === "light" ? "dark" : "light";
      saveState();
      applyThemeAndSound();
    });

    document.getElementById("soundToggleBtn").addEventListener("click", () => {
      state.muted = !state.muted;
      saveState();
      applyThemeAndSound();
    });

    document.getElementById("clearMistakesBtn").addEventListener("click", () => {
      state.mistakes = [];
      saveState();
      renderHUD();
      renderMistakeBank();
      showToast("🗑️ Bank Salah berhasil dibersihkan.");
    });
  }

  // --- Boot ---
  applyThemeAndSound();
  renderHUD();
  renderDashboard();
  initEvents();
})();
