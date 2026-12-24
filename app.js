(() => {
  const STORAGE_KEY = "ot_tl_state_v1";
  const defaultState = {
    theme: "light",
    subject: "tel1482",
    mode: "study",
    status: {}, // { [questionId]: "unseen" | "review" | "mastered" }
    blurMode: false,
    playbackRate: 1,
    voiceId: "mp3-google"
  };

  let state = loadState();
  let currentGroup = "ALL";
  let currentStatusFilter = "all";
  let searchQuery = "";
  let allExpanded = true;

  // Flashcards state
  let fcDeck = [];
  let fcIndex = 0;
  let fcFlipped = false;

  // Podcast state
  const audioEl = document.getElementById("podcastAudio");
  const synth = ("speechSynthesis" in window) ? window.speechSynthesis : null;
  let podSubject = state.subject;
  let podIndex = -1;
  let podAutoNext = true;
  let podSeeking = false;
  let viVoices = [];
  let speechPlaying = false;
  let speechPaused = false;
  let speechSentences = [];
  let speechSentIdx = 0;
  let speechRunToken = 0;
  const SPEEDS = [0.85, 1, 1.15, 1.25, 1.5];

  // Exam state
  let examPaper = [];
  let examSeconds = 75 * 60;
  let examInterval = null;
  let examRunning = false;
  let examSubmitted = false;

  const $ = (id) => document.getElementById(id);

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return { ...defaultState };
      const parsed = JSON.parse(raw);
      return { ...defaultState, ...parsed, status: parsed.status || {} };
    } catch {
      return { ...defaultState };
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch { /* ignore */ }
  }

  function getSubject() {
    return window.STUDY_DATA[state.subject] || window.STUDY_DATA.tel1482;
  }

  function getQStatus(qid) {
    return state.status[qid] || "unseen";
  }

  function setQStatus(qid, val) {
    state.status[qid] = val;
    saveState();
    updateProgress();
  }

  function applyTheme() {
    document.documentElement.setAttribute("data-theme", state.theme);
    $("themeIcon").textContent = state.theme === "dark" ? "☀️" : "🌙";
  }

  function updateProgress() {
    const subj = getSubject();
    const total = subj.questions.length;
    const mastered = subj.questions.filter((q) => getQStatus(q.id) === "mastered").length;
    const pct = total ? Math.round((mastered / total) * 100) : 0;
    $("progressFill").style.width = `${pct}%`;
    $("progressText").textContent = `${pct}% (${mastered}/${total})`;
    $("subjectSubtitle").textContent = subj.subtitle;
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function renderBlocksHtml(blocks) {
    return blocks.map((b) => {
      if (b.type === "p") return `<p>${b.html}</p>`;
      if (b.type === "ul") {
        return `<ul>${b.items.map((it) => `<li>${it}</li>`).join("")}</ul>`;
      }
      if (b.type === "formula") {
        return `<div class="formula-box"><span class="kw">${b.html}</span>${b.note ? `<span class="formula-note">${b.note}</span>` : ""}</div>`;
      }
      if (b.type === "callout") {
        const cls = b.kind === "warn" ? "callout-warn" : b.kind === "tip" ? "callout-tip" : "callout-info";
        return `<div class="callout ${cls}">${b.html}</div>`;
      }
      if (b.type === "table") {
        const th = b.headers.map((h) => `<th>${escapeHtml(h)}</th>`).join("");
        const trs = b.rows.map((row) =>
          `<tr>${row.map((cell) => `<td>${escapeHtml(cell)}</td>`).join("")}</tr>`
        ).join("");
        return `
          <div class="table-hint">↔ Vuốt ngang để xem hết bảng</div>
          <div class="table-wrap">
            <table class="study-table">
              <thead><tr>${th}</tr></thead>
              <tbody>${trs}</tbody>
            </table>
          </div>`;
      }
      if (b.type === "figure") {
        return `
          <figure class="figure-block">
            <img src="${b.src}" alt="${escapeHtml(b.caption)}" loading="lazy" data-caption="${escapeHtml(b.caption)}">
            <figcaption class="figure-cap">${escapeHtml(b.caption)} (Chạm để phóng to)</figcaption>
          </figure>`;
      }
      return "";
    }).join("");
  }

  function statusLabel(st) {
    if (st === "mastered") return "✓ Đã thuộc";
    if (st === "review") return "↻ Cần ôn";
    return "Chưa thuộc";
  }

  // ============ MODE SWITCHING ============
  function switchMode(mode) {
    state.mode = mode;
    saveState();
    document.querySelectorAll(".mode-section").forEach((s) => s.classList.remove("active"));
    $(`mode-${mode}`).classList.add("active");
    document.querySelectorAll(".nav-tab, .bottom-tab").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.mode === mode);
    });
    if (mode === "flashcards") buildFlashcardDeck(false);
    if (mode === "podcast") renderPodcastPlaylist();
    if (mode === "practice") populatePracticeSelect();
    if (mode === "exam" && examPaper.length === 0) generateExamPaper();
    updateMiniPlayerVisibility();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function switchSubject(subjId) {
    state.subject = subjId;
    currentGroup = "ALL";
    currentStatusFilter = "all";
    searchQuery = "";
    $("searchInput").value = "";
    $("statusFilter").value = "all";
    saveState();

    document.querySelectorAll(".subject-btn").forEach((btn) => {
      const active = btn.dataset.subject === subjId;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-selected", String(active));
    });

    updateProgress();
    renderGroupPills();
    renderStudyList();
    buildFlashcardDeck(false);
    renderPodcastPlaylist();
    populatePracticeSelect();
    generateExamPaper();
  }

  // ============ MODE 1: STUDY & BLUR-RECALL ============
  function renderGroupPills() {
    const subj = getSubject();
    $("groupFilter").innerHTML = subj.groups.map((g) =>
      `<button type="button" class="pill-btn ${g.id === currentGroup ? "active" : ""}" data-group="${g.id}">${escapeHtml(g.label)}</button>`
    ).join("");
  }

  function getFilteredQuestions() {
    const subj = getSubject();
    const qLower = searchQuery.trim().toLowerCase();
    return subj.questions.filter((q) => {
      if (currentGroup !== "ALL" && q.group !== currentGroup) return false;
      const st = getQStatus(q.id);
      if (currentStatusFilter !== "all" && st !== currentStatusFilter) return false;
      if (qLower) {
        const hay = `${q.code} ${q.title} ${q.question} ${q.summaryPoints.join(" ")}`.toLowerCase();
        if (!hay.includes(qLower)) return false;
      }
      return true;
    });
  }

  function renderStudyList() {
    const list = getFilteredQuestions();
    const container = $("studyList");
    $("studyEmpty").hidden = list.length > 0;
    container.innerHTML = list.map((q) => {
      const st = getQStatus(q.id);
      const stBadge = st === "mastered"
        ? `<span class="badge badge-status-mastered">✓ Đã thuộc</span>`
        : st === "review"
          ? `<span class="badge badge-status-review">↻ Cần ôn</span>`
          : "";
      const ptsBadge = q.points ? `<span class="badge badge-points">${q.points} điểm</span>` : "";
      return `
        <article class="q-card status-${st} ${allExpanded ? "" : "collapsed"}" data-qid="${q.id}">
          <button type="button" class="q-header" aria-expanded="${allExpanded}">
            <div class="q-header-main">
              <div class="q-badges">
                <span class="badge">${escapeHtml(q.code)}</span>
                ${ptsBadge}
                ${stBadge}
              </div>
              <h2 class="q-title">${escapeHtml(q.title)}</h2>
            </div>
            <span class="q-chevron" aria-hidden="true">▼</span>
          </button>
          <div class="q-body">
            <div class="q-prompt"><strong>Đề hỏi:</strong> ${escapeHtml(q.question)}</div>
            <button type="button" class="q-audio-btn ${isTrackPlaying(q.id) ? "playing" : ""}" data-audio-qid="${q.id}">${isTrackPlaying(q.id) ? "⏸ Đang đọc câu này" : "🔊 Nghe câu này"}</button>
            <div class="q-content">${renderBlocksHtml(q.blocks)}</div>
            <div class="q-footer">
              <button type="button" class="rate-btn rate-unseen ${st === "unseen" ? "active" : ""}" data-qid="${q.id}" data-rate="unseen">✗ Chưa thuộc</button>
              <button type="button" class="rate-btn rate-review ${st === "review" ? "active" : ""}" data-qid="${q.id}" data-rate="review">↻ Cần ôn lại</button>
              <button type="button" class="rate-btn rate-mastered ${st === "mastered" ? "active" : ""}" data-qid="${q.id}" data-rate="mastered">✓ Đã thuộc</button>
            </div>
          </div>
        </article>`;
    }).join("");
  }

  function applyBlurMode() {
    document.body.classList.toggle("blur-mode", state.blurMode);
    const btn = $("blurToggleBtn");
    btn.classList.toggle("active", state.blurMode);
    btn.setAttribute("aria-pressed", String(state.blurMode));
    $("blurToggleLabel").textContent = state.blurMode ? "Hiện tất cả" : "Che từ khóa";
    $("blurHint").hidden = !state.blurMode;
    if (!state.blurMode) {
      document.querySelectorAll(".revealed").forEach((el) => el.classList.remove("revealed"));
    }
  }

  // ============ MODE 2: FLASHCARDS ============
  function buildFlashcardDeck(shuffle = false) {
    const subj = getSubject();
    const onlyPending = $("fcOnlyPending").checked;
    let items = subj.questions.filter((q) => !onlyPending || getQStatus(q.id) !== "mastered");
    if (shuffle) {
      items = [...items].sort(() => Math.random() - 0.5);
    }
    fcDeck = items;
    fcIndex = 0;
    fcFlipped = false;
    renderFlashcard();
  }

  function renderFlashcard() {
    const front = $("fcFront");
    const back = $("fcBack");
    if (fcDeck.length === 0) {
      $("fcCounter").textContent = "0 / 0";
      front.hidden = false;
      back.hidden = true;
      front.innerHTML = `<div class="fc-front-badge">Hoàn thành 🎉</div><h2>Bạn đã thuộc hết các câu!</h2><p>Bỏ chọn "Chỉ ôn câu chưa thuộc" để xem lại toàn bộ.</p>`;
      return;
    }
    if (fcIndex < 0) fcIndex = fcDeck.length - 1;
    if (fcIndex >= fcDeck.length) fcIndex = 0;
    const q = fcDeck[fcIndex];
    const st = getQStatus(q.id);
    $("fcCounter").textContent = `${fcIndex + 1} / ${fcDeck.length}`;

    front.hidden = fcFlipped;
    back.hidden = !fcFlipped;

    front.innerHTML = `
      <div class="fc-front-badge">${escapeHtml(q.code)}${q.points ? ` · ${q.points}đ` : ""} · ${statusLabel(st)}</div>
      <h2>${escapeHtml(q.title)}</h2>
      <p>${escapeHtml(q.question)}</p>`;

    const imgs = q.blocks.filter((b) => b.type === "figure").map((f) =>
      `<figure class="figure-block"><img src="${f.src}" alt="${escapeHtml(f.caption)}" data-caption="${escapeHtml(f.caption)}"></figure>`
    ).join("");

    back.innerHTML = `
      <div class="fc-back-head">Dàn ý cần nhớ — ${escapeHtml(q.code)}</div>
      <ul>${q.summaryPoints.map((pt) => `<li>${escapeHtml(pt)}</li>`).join("")}</ul>
      ${imgs}`;

    document.querySelectorAll(".fc-rate-row .rate-btn").forEach((b) => {
      b.classList.toggle("active", b.dataset.rate === st);
    });
    updateAudioButtons();
  }

  // ============ MODE 5: PODCAST & AUDIO (MP3 + Multi-Voice Web Speech) ============
  function isUsingSpeech() {
    return Boolean(state.voiceId && state.voiceId.startsWith("speech:") && synth);
  }

  function isAnyPlaying() {
    return isUsingSpeech() ? (speechPlaying && !speechPaused) : !audioEl.paused;
  }

  function getPodList(subjId = state.subject) {
    return (window.PODCAST_DATA && window.PODCAST_DATA[subjId]) ? window.PODCAST_DATA[subjId] : [];
  }

  function getActiveTrack() {
    const list = getPodList(podSubject);
    return (podIndex >= 0 && podIndex < list.length) ? list[podIndex] : null;
  }

  function isTrackPlaying(qid) {
    const t = getActiveTrack();
    return Boolean(t && t.id === qid && isAnyPlaying());
  }

  function formatTime(sec) {
    if (!Number.isFinite(sec) || sec < 0) return "00:00";
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  }

  function formatVoiceLabel(v) {
    const isNatural = /natural|online/i.test(v.name);
    let clean = v.name
      .replace(/^Microsoft\s+/i, "")
      .replace(/\s+Online\s*\(Natural\)\s*-\s*Vietnamese.*$/i, "")
      .replace(/\s*\(Vietnamese.*\)$/i, "")
      .trim();
    if (/hoaimy/i.test(clean)) clean = "Hoài My (Nữ – Tự nhiên)";
    else if (/namminh/i.test(clean)) clean = "Nam Minh (Nam – Tự nhiên)";
    return `${isNatural ? "⭐ " : "🗣️ "}${clean}`;
  }

  function populateVoiceSelector() {
    const sel = $("podVoiceSelect");
    if (!sel) return;
    if (synth) {
      const all = synth.getVoices() || [];
      viVoices = all
        .filter((v) => /^vi/i.test(v.lang))
        .sort((a, b) => {
          const an = /natural|online/i.test(a.name) ? 0 : 1;
          const bn = /natural|online/i.test(b.name) ? 0 : 1;
          return an - bn || a.name.localeCompare(b.name);
        });
    } else {
      viVoices = [];
    }

    const opts = [
      `<option value="mp3-google">🎵 Giọng Nữ chuẩn (MP3 – Ổn định mọi máy)</option>`
    ];
    viVoices.forEach((v) => {
      opts.push(`<option value="speech:${escapeHtml(v.voiceURI)}">${escapeHtml(formatVoiceLabel(v))}</option>`);
    });
    sel.innerHTML = opts.join("");

    // Restore saved voice if still available
    const valid = state.voiceId === "mp3-google" ||
      viVoices.some((v) => `speech:${v.voiceURI}` === state.voiceId);
    if (!valid) state.voiceId = "mp3-google";
    sel.value = state.voiceId;

    const note = $("podVoiceNote");
    if (note) {
      if (viVoices.length > 0) {
        note.textContent = `Đã tìm thấy ${viVoices.length} giọng tiếng Việt trên trình duyệt này (⭐ = giọng tự nhiên).`;
      } else {
        note.textContent = "💡 Mở trên Microsoft Edge để có thêm giọng Hoài My (nữ) & Nam Minh (nam) tự nhiên.";
      }
    }
  }

  function findSelectedSpeechVoice() {
    const uri = state.voiceId.replace(/^speech:/, "");
    return viVoices.find((v) => v.voiceURI === uri) || viVoices[0] || null;
  }

  function splitSentences(text) {
    return String(text || "")
      .split(/(?<=[.!?])\s+/)
      .map((s) => s.trim())
      .filter(Boolean);
  }

  function stopSpeech() {
    speechRunToken += 1;
    speechPlaying = false;
    speechPaused = false;
    if (synth) {
      try { synth.cancel(); } catch { /* ignore */ }
    }
  }

  function stopAllAudio() {
    stopSpeech();
    audioEl.pause();
  }

  function speakCurrentSentence(token) {
    if (!synth || token !== speechRunToken) return;
    if (speechSentIdx >= speechSentences.length) {
      speechPlaying = false;
      speechPaused = false;
      if (podAutoNext) {
        const list = getPodList(podSubject);
        if (podIndex + 1 < list.length) {
          playTrack(podSubject, podIndex + 1, true);
          return;
        }
      }
      renderPodcastPlayerUI();
      renderPodcastPlaylist();
      updateAudioButtons();
      return;
    }

    const total = speechSentences.length;
    const utt = new SpeechSynthesisUtterance(speechSentences[speechSentIdx]);
    const voice = findSelectedSpeechVoice();
    if (voice) utt.voice = voice;
    utt.lang = voice ? voice.lang : "vi-VN";
    utt.rate = Number(state.playbackRate) || 1;

    $("podSeek").value = ((speechSentIdx + 1) / total) * 100;
    $("podCurrentTime").textContent = `Câu ${speechSentIdx + 1}`;
    $("podDuration").textContent = `${total} câu`;

    utt.onend = () => {
      if (token !== speechRunToken || speechPaused) return;
      speechSentIdx += 1;
      speakCurrentSentence(token);
    };
    utt.onerror = () => {
      if (token !== speechRunToken) return;
      speechPlaying = false;
      speechPaused = false;
      renderPodcastPlayerUI();
      renderPodcastPlaylist();
      updateAudioButtons();
    };

    try {
      synth.speak(utt);
    } catch {
      speechPlaying = false;
    }
  }

  function startSpeechTrack(track, startSentenceIdx = 0) {
    stopAllAudio();
    const raw = track.ttsText || track.transcript;
    speechSentences = splitSentences(raw);
    speechSentIdx = Math.max(0, Math.min(startSentenceIdx, speechSentences.length - 1));
    speechPlaying = true;
    speechPaused = false;
    const token = speechRunToken;
    renderPodcastPlayerUI();
    renderPodcastPlaylist();
    updateAudioButtons();
    updateMiniPlayerVisibility();
    speakCurrentSentence(token);
  }

  function applyPlaybackRate(rate) {
    state.playbackRate = rate;
    audioEl.playbackRate = rate;
    saveState();
    document.querySelectorAll(".speed-btn").forEach((b) => {
      b.classList.toggle("active", Number(b.dataset.speed) === rate);
    });
    $("miniSpeedBtn").textContent = `${rate}x`;
    if (isUsingSpeech() && speechPlaying && !speechPaused) {
      const track = getActiveTrack();
      if (track) startSpeechTrack(track, speechSentIdx);
    }
  }

  function togglePlayPause() {
    const track = getActiveTrack();
    if (!track) {
      playTrack(state.subject, 0, true);
      return;
    }
    if (isUsingSpeech()) {
      if (speechPlaying && !speechPaused) {
        speechPaused = true;
        speechRunToken += 1;
        if (synth) synth.cancel();
      } else {
        startSpeechTrack(track, speechSentIdx < speechSentences.length ? speechSentIdx : 0);
      }
      renderPodcastPlayerUI();
      renderPodcastPlaylist();
      updateAudioButtons();
    } else {
      if (audioEl.getAttribute("src") !== track.audio) {
        playTrack(podSubject, podIndex, podAutoNext);
      } else if (audioEl.paused) {
        audioEl.play().catch(() => {});
      } else {
        audioEl.pause();
      }
    }
  }

  function updateMediaSession(track) {
    if (!("mediaSession" in navigator) || !track) return;
    try {
      const subj = window.STUDY_DATA[podSubject];
      navigator.mediaSession.metadata = new MediaMetadata({
        title: `${track.code} – ${track.title}`,
        artist: subj ? subj.name : "Ôn Tập Tự Luận",
        album: "Podcast Ôn Thi Tự Luận"
      });
      navigator.mediaSession.setActionHandler("play", () => togglePlayPause());
      navigator.mediaSession.setActionHandler("pause", () => togglePlayPause());
      navigator.mediaSession.setActionHandler("previoustrack", () => playAdjacentTrack(-1));
      navigator.mediaSession.setActionHandler("nexttrack", () => playAdjacentTrack(1));
    } catch { /* ignore */ }
  }

  function playTrack(subjId, index, autoNext = true) {
    const list = getPodList(subjId);
    if (!list[index]) return;
    podSubject = subjId;
    podIndex = index;
    podAutoNext = autoNext;
    const track = list[index];
    updateMediaSession(track);

    if (isUsingSpeech()) {
      startSpeechTrack(track, 0);
      return;
    }

    stopSpeech();
    if (audioEl.getAttribute("src") !== track.audio) {
      audioEl.setAttribute("src", track.audio);
      audioEl.load();
    }
    audioEl.playbackRate = state.playbackRate || 1;
    audioEl.play().catch(() => {});
    renderPodcastPlayerUI();
    renderPodcastPlaylist();
    updateAudioButtons();
    updateMiniPlayerVisibility();
  }

  function playByQuestionId(qid) {
    const subjId = state.subject;
    const list = getPodList(subjId);
    const idx = list.findIndex((t) => t.id === qid);
    if (idx === -1) return;
    const active = getActiveTrack();
    if (active && active.id === qid && podSubject === subjId) {
      togglePlayPause();
      return;
    }
    playTrack(subjId, idx, false);
  }

  function playAdjacentTrack(delta) {
    const list = getPodList(podSubject);
    if (list.length === 0) return;
    let next = podIndex + delta;
    if (next < 0) next = list.length - 1;
    if (next >= list.length) next = 0;
    playTrack(podSubject, next, true);
  }

  function renderPodcastPlayerUI() {
    const track = getActiveTrack();
    const subj = window.STUDY_DATA[state.subject];
    const playing = isAnyPlaying();
    $("podSubjectBadge").textContent = track
      ? `${window.STUDY_DATA[podSubject].shortName} · ${track.code}`
      : subj.shortName;

    if (track) {
      $("podTrackTitle").textContent = `${track.code}. ${track.title}`;
      $("podTrackSub").textContent = podAutoNext ? "Đang bật tự động chuyển câu tiếp theo" : "Đang phát lẻ câu này";
      $("podTranscriptText").textContent = track.transcript;
      $("miniTitle").textContent = `${track.code} – ${track.title}`;
      $("miniSub").textContent = window.STUDY_DATA[podSubject].shortName + (playing ? " · Đang đọc" : " · Tạm dừng");
    } else {
      $("podTrackTitle").textContent = "Chọn một câu hoặc nhấn Nghe trọn bộ";
      $("podTrackSub").textContent = "Tự động đọc nối tiếp toàn bộ câu hỏi của môn đang chọn.";
      $("podTranscriptText").textContent = "Lời thoại sẽ hiển thị ở đây khi bạn chọn câu nghe.";
    }
    const playIcon = playing ? "⏸" : "▶";
    $("podPlayBtn").textContent = playIcon;
    $("miniPlayBtn").textContent = playIcon;
  }

  function renderPodcastPlaylist() {
    const list = getPodList(state.subject);
    const playing = isAnyPlaying();
    $("podPlaylistCount").textContent = list.length;
    $("podPlaylist").innerHTML = list.map((t, idx) => {
      const isActive = podSubject === state.subject && podIndex === idx;
      const icon = isActive ? (playing ? "🔊" : "⏸") : "▶";
      return `
        <button type="button" class="playlist-item ${isActive ? "active" : ""}" data-pod-idx="${idx}">
          <span class="pl-left">
            <span class="pl-code">${escapeHtml(t.code)}</span>
            <span class="pl-title">${escapeHtml(t.title)}</span>
          </span>
          <span class="pl-icon">${icon}</span>
        </button>`;
    }).join("");
    renderPodcastPlayerUI();
  }

  function updateAudioButtons() {
    document.querySelectorAll(".q-audio-btn").forEach((btn) => {
      const playing = isTrackPlaying(btn.dataset.audioQid);
      btn.classList.toggle("playing", playing);
      btn.textContent = playing ? "⏸ Đang đọc câu này" : "🔊 Nghe câu này";
    });
    const fcBtn = $("fcAudioBtn");
    if (fcBtn) {
      const curFc = fcDeck[fcIndex];
      const playing = curFc ? isTrackPlaying(curFc.id) : false;
      fcBtn.classList.toggle("playing", playing);
      fcBtn.textContent = playing ? "⏸ Đang đọc câu này" : "🔊 Nghe câu này";
    }
  }

  function updateMiniPlayerVisibility() {
    const track = getActiveTrack();
    $("miniPlayer").hidden = !track || state.mode === "podcast";
  }

  // ============ MODE 3: ESSAY PRACTICE ============
  function populatePracticeSelect() {
    const subj = getSubject();
    const sel = $("practiceSelect");
    const prev = sel.value;
    sel.innerHTML = subj.questions.map((q) =>
      `<option value="${q.id}">${escapeHtml(q.code)} – ${escapeHtml(q.title)}</option>`
    ).join("");
    if (subj.questions.some((q) => q.id === prev)) sel.value = prev;
    renderPracticeQuestion();
  }

  function renderPracticeQuestion() {
    const subj = getSubject();
    const q = subj.questions.find((x) => x.id === $("practiceSelect").value) || subj.questions[0];
    if (!q) return;
    $("practiceHead").innerHTML = `
      <div class="q-badges">
        <span class="badge">${escapeHtml(q.code)}</span>
        ${q.points ? `<span class="badge badge-points">${q.points} điểm</span>` : ""}
      </div>
      <h2>${escapeHtml(q.title)}</h2>
      <div class="q-prompt">${escapeHtml(q.question)}</div>`;
    $("practiceResult").hidden = true;
    $("practiceAnswer").innerHTML = "";
    $("practiceRubric").innerHTML = "";
  }

  function revealPracticeAnswer() {
    const subj = getSubject();
    const q = subj.questions.find((x) => x.id === $("practiceSelect").value) || subj.questions[0];
    if (!q) return;
    const total = q.summaryPoints.length;
    $("practiceRubric").innerHTML = `
      <div class="rubric-head">
        <span>✅ Tự chấm ý đã nhớ:</span>
        <span class="rubric-score" id="practiceRubricScore">0 / ${total} ý (0%)</span>
      </div>
      ${q.summaryPoints.map((pt, i) => `
        <label class="rubric-item">
          <input type="checkbox" class="prac-chk" data-idx="${i}">
          <span>${escapeHtml(pt)}</span>
        </label>`).join("")}`;
    $("practiceAnswer").innerHTML = `<div class="q-content">${renderBlocksHtml(q.blocks)}</div>`;
    $("practiceResult").hidden = false;
  }

  // ============ MODE 4: MOCK EXAM ============
  function stopExamTimer() {
    if (examInterval) clearInterval(examInterval);
    examInterval = null;
    examRunning = false;
    $("examStartBtn").textContent = "Bắt đầu";
  }

  function renderExamTimer() {
    const m = Math.floor(examSeconds / 60);
    const s = examSeconds % 60;
    const el = $("examTimer");
    el.textContent = `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
    el.classList.toggle("urgent", examSeconds <= 300);
  }

  function pickRandom(arr, n = 1) {
    const copy = [...arr].sort(() => Math.random() - 0.5);
    return copy.slice(0, n);
  }

  function generateExamPaper() {
    stopExamTimer();
    examSubmitted = false;
    const subj = getSubject();
    examSeconds = subj.examMinutes * 60;
    renderExamTimer();
    $("examScoreBanner").hidden = true;

    if (subj.id === "tel1482") {
      examPaper = ["A", "B", "C", "D"].flatMap((grp) =>
        pickRandom(subj.questions.filter((q) => q.group === grp), 1)
      );
      $("examMeta").textContent = "Đề thi thử TEL1482: 4 câu (1A · 2đ, 1B · 2đ, 1C · 3đ, 1D · 3đ) — Thời gian 75 phút, không xem tài liệu.";
    } else {
      examPaper = pickRandom(subj.questions, 3);
      $("examMeta").textContent = "Đề thi thử Điện toán đám mây: 3 câu ngẫu nhiên (mỗi câu ~3,33đ) — Thời gian 60 phút, không xem tài liệu.";
    }

    $("examQuestions").innerHTML = examPaper.map((q, idx) => {
      const pts = q.points || (10 / examPaper.length);
      return `
        <div class="exam-q-card" data-exam-idx="${idx}">
          <div class="q-badges">
            <span class="badge">Câu ${idx + 1} (${escapeHtml(q.code)})</span>
            <span class="badge badge-points">${Number(pts.toFixed(2))} điểm</span>
          </div>
          <h3>${escapeHtml(q.title)}</h3>
          <p class="q-prompt">${escapeHtml(q.question)}</p>
          <textarea class="draft-textarea" rows="4" placeholder="Gõ dàn ý / câu trả lời của bạn..."></textarea>
          <div class="exam-review-area" hidden></div>
        </div>`;
    }).join("");
  }

  function submitExam() {
    if (examPaper.length === 0) return;
    stopExamTimer();
    examSubmitted = true;
    document.querySelectorAll(".exam-q-card").forEach((card, idx) => {
      const q = examPaper[idx];
      const box = card.querySelector(".exam-review-area");
      box.hidden = false;
      box.innerHTML = `
        <div class="rubric-box" style="margin-top:10px;">
          <div class="rubric-head"><span>Tự tick các ý bạn đã viết đúng:</span></div>
          ${q.summaryPoints.map((pt) => `
            <label class="rubric-item">
              <input type="checkbox" class="exam-chk" data-qidx="${idx}">
              <span>${escapeHtml(pt)}</span>
            </label>`).join("")}
        </div>
        <details style="margin-top:6px;">
          <summary style="cursor:pointer;font-weight:700;color:var(--primary);padding:4px 0;">Xem đáp án chi tiết</summary>
          <div class="q-content">${renderBlocksHtml(q.blocks)}</div>
        </details>`;
    });
    updateExamScore();
    $("examScoreBanner").hidden = false;
    $("examScoreBanner").scrollIntoView({ behavior: "smooth", block: "center" });
  }

  function updateExamScore() {
    if (!examSubmitted) return;
    let totalScore = 0;
    examPaper.forEach((q, idx) => {
      const pts = q.points || (10 / examPaper.length);
      const chks = document.querySelectorAll(`.exam-chk[data-qidx="${idx}"]`);
      const checked = Array.from(chks).filter((c) => c.checked).length;
      if (chks.length > 0) totalScore += pts * (checked / chks.length);
    });
    $("examScoreBanner").textContent = `Điểm tự chấm dự kiến: ${totalScore.toFixed(1)} / 10 điểm (Tick vào các ý đúng bên dưới để cập nhật điểm)`;
  }

  // ============ LIGHTBOX ============
  function openLightbox(src, caption) {
    $("lightboxImg").src = src;
    $("lightboxCap").textContent = caption || "";
    $("lightbox").hidden = false;
  }

  function closeLightbox() {
    $("lightbox").hidden = true;
    $("lightboxImg").removeAttribute("src");
  }

  // ============ EVENT BINDINGS ============
  function bindEvents() {
    $("themeToggle").addEventListener("click", () => {
      state.theme = state.theme === "dark" ? "light" : "dark";
      saveState();
      applyTheme();
    });

    document.querySelectorAll(".subject-btn").forEach((btn) => {
      btn.addEventListener("click", () => switchSubject(btn.dataset.subject));
    });

    document.querySelectorAll(".nav-tab, .bottom-tab").forEach((btn) => {
      btn.addEventListener("click", () => switchMode(btn.dataset.mode));
    });

    // Study toolbar
    $("searchInput").addEventListener("input", (e) => {
      searchQuery = e.target.value;
      renderStudyList();
    });
    $("statusFilter").addEventListener("change", (e) => {
      currentStatusFilter = e.target.value;
      renderStudyList();
    });
    $("groupFilter").addEventListener("click", (e) => {
      const btn = e.target.closest(".pill-btn");
      if (!btn) return;
      currentGroup = btn.dataset.group;
      renderGroupPills();
      renderStudyList();
    });
    $("blurToggleBtn").addEventListener("click", () => {
      state.blurMode = !state.blurMode;
      saveState();
      applyBlurMode();
    });
    $("expandAllBtn").addEventListener("click", () => {
      allExpanded = !allExpanded;
      $("expandAllBtn").textContent = allExpanded ? "Thu gọn tất cả" : "Mở tất cả";
      renderStudyList();
    });
    $("resetFilterBtn").addEventListener("click", () => {
      currentGroup = "ALL";
      currentStatusFilter = "all";
      searchQuery = "";
      $("searchInput").value = "";
      $("statusFilter").value = "all";
      renderGroupPills();
      renderStudyList();
    });

    // Study list delegated events
    $("studyList").addEventListener("click", (e) => {
      // Tap to reveal blurred keyword/cell
      if (state.blurMode) {
        const kw = e.target.closest(".kw");
        if (kw) {
          kw.classList.toggle("revealed");
          return;
        }
        const td = e.target.closest(".study-table td:not(:first-child)");
        if (td) {
          td.classList.toggle("revealed");
          return;
        }
      }
      // Audio button on card
      const audioBtn = e.target.closest(".q-audio-btn");
      if (audioBtn) {
        playByQuestionId(audioBtn.dataset.audioQid);
        return;
      }
      // Collapse / expand card
      const header = e.target.closest(".q-header");
      if (header) {
        const card = header.closest(".q-card");
        card.classList.toggle("collapsed");
        header.setAttribute("aria-expanded", String(!card.classList.contains("collapsed")));
        return;
      }
      // Rate buttons
      const rateBtn = e.target.closest(".rate-btn");
      if (rateBtn) {
        setQStatus(rateBtn.dataset.qid, rateBtn.dataset.rate);
        renderStudyList();
      }
    });

    // Global image click -> Lightbox
    document.addEventListener("click", (e) => {
      const img = e.target.closest(".figure-block img");
      if (img) {
        e.stopPropagation();
        openLightbox(img.src, img.dataset.caption || img.alt);
      }
    });
    $("lightboxClose").addEventListener("click", closeLightbox);
    $("lightbox").addEventListener("click", (e) => {
      if (e.target === $("lightbox")) closeLightbox();
    });

    // Flashcards
    $("fcOnlyPending").addEventListener("change", () => buildFlashcardDeck(false));
    $("fcShuffleBtn").addEventListener("click", () => buildFlashcardDeck(true));
    $("fcFlipBtn").addEventListener("click", () => {
      fcFlipped = !fcFlipped;
      renderFlashcard();
    });
    $("fcPrevBtn").addEventListener("click", () => {
      fcIndex -= 1;
      fcFlipped = false;
      renderFlashcard();
    });
    $("fcNextBtn").addEventListener("click", () => {
      fcIndex += 1;
      fcFlipped = false;
      renderFlashcard();
    });
    $("flashcard").addEventListener("click", (e) => {
      if (e.target.closest("img")) return;
      fcFlipped = !fcFlipped;
      renderFlashcard();
    });
    document.querySelectorAll(".fc-rate-row .rate-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (fcDeck.length === 0) return;
        const q = fcDeck[fcIndex];
        setQStatus(q.id, btn.dataset.rate);
        if (fcIndex < fcDeck.length - 1) fcIndex += 1;
        fcFlipped = false;
        renderFlashcard();
      });
    });

    // Touch swipe on Flashcard (mobile)
    let touchStartX = 0;
    let touchStartY = 0;
    $("flashcard").addEventListener("touchstart", (e) => {
      touchStartX = e.changedTouches[0].screenX;
      touchStartY = e.changedTouches[0].screenY;
    }, { passive: true });
    $("flashcard").addEventListener("touchend", (e) => {
      const dx = e.changedTouches[0].screenX - touchStartX;
      const dy = e.changedTouches[0].screenY - touchStartY;
      if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy)) {
        fcIndex += dx < 0 ? 1 : -1;
        fcFlipped = false;
        renderFlashcard();
      }
    }, { passive: true });

    // Keyboard shortcuts for flashcards
    document.addEventListener("keydown", (e) => {
      if (!$("lightbox").hidden && e.key === "Escape") return closeLightbox();
      if (state.mode !== "flashcards") return;
      if (e.target.matches("input, textarea, select")) return;
      if (e.code === "Space") {
        e.preventDefault();
        fcFlipped = !fcFlipped;
        renderFlashcard();
      } else if (e.key === "ArrowRight") {
        fcIndex += 1; fcFlipped = false; renderFlashcard();
      } else if (e.key === "ArrowLeft") {
        fcIndex -= 1; fcFlipped = false; renderFlashcard();
      } else if (["1", "2", "3"].includes(e.key) && fcDeck.length > 0) {
        const map = { "1": "unseen", "2": "review", "3": "mastered" };
        setQStatus(fcDeck[fcIndex].id, map[e.key]);
        renderFlashcard();
      }
    });

    $("fcAudioBtn").addEventListener("click", () => {
      if (fcDeck.length === 0) return;
      playByQuestionId(fcDeck[fcIndex].id);
    });

    // Podcast audio events
    audioEl.addEventListener("play", () => {
      renderPodcastPlayerUI();
      renderPodcastPlaylist();
      updateAudioButtons();
    });
    audioEl.addEventListener("pause", () => {
      renderPodcastPlayerUI();
      renderPodcastPlaylist();
      updateAudioButtons();
    });
    audioEl.addEventListener("timeupdate", () => {
      if (podSeeking || !Number.isFinite(audioEl.duration) || audioEl.duration <= 0) return;
      $("podSeek").value = (audioEl.currentTime / audioEl.duration) * 100;
      $("podCurrentTime").textContent = formatTime(audioEl.currentTime);
      $("podDuration").textContent = formatTime(audioEl.duration);
    });
    audioEl.addEventListener("loadedmetadata", () => {
      $("podDuration").textContent = formatTime(audioEl.duration);
    });
    audioEl.addEventListener("ended", () => {
      if (podAutoNext) {
        const list = getPodList(podSubject);
        if (podIndex + 1 < list.length) {
          playTrack(podSubject, podIndex + 1, true);
          return;
        }
      }
      renderPodcastPlayerUI();
      renderPodcastPlaylist();
      updateAudioButtons();
    });

    $("podSeek").addEventListener("input", () => {
      podSeeking = true;
      if (Number.isFinite(audioEl.duration) && audioEl.duration > 0) {
        const target = (Number($("podSeek").value) / 100) * audioEl.duration;
        $("podCurrentTime").textContent = formatTime(target);
      }
    });
    $("podSeek").addEventListener("change", () => {
      if (isUsingSpeech()) {
        if (speechSentences.length > 0) {
          const targetIdx = Math.min(
            speechSentences.length - 1,
            Math.floor((Number($("podSeek").value) / 100) * speechSentences.length)
          );
          const track = getActiveTrack();
          if (track) startSpeechTrack(track, targetIdx);
        }
      } else if (Number.isFinite(audioEl.duration) && audioEl.duration > 0) {
        audioEl.currentTime = (Number($("podSeek").value) / 100) * audioEl.duration;
      }
      podSeeking = false;
    });
    $("podPlayBtn").addEventListener("click", togglePlayPause);
    $("podPlayAllBtn").addEventListener("click", () => playTrack(state.subject, 0, true));
    $("podPrevBtn").addEventListener("click", () => playAdjacentTrack(-1));
    $("podNextBtn").addEventListener("click", () => playAdjacentTrack(1));
    $("podBack10Btn").addEventListener("click", () => {
      if (isUsingSpeech()) {
        const track = getActiveTrack();
        if (track) startSpeechTrack(track, Math.max(0, speechSentIdx - 1));
      } else {
        audioEl.currentTime = Math.max(0, audioEl.currentTime - 10);
      }
    });
    $("podFwd10Btn").addEventListener("click", () => {
      if (isUsingSpeech()) {
        const track = getActiveTrack();
        if (track) startSpeechTrack(track, Math.min(speechSentences.length - 1, speechSentIdx + 1));
      } else if (Number.isFinite(audioEl.duration)) {
        audioEl.currentTime = Math.min(audioEl.duration, audioEl.currentTime + 10);
      }
    });
    $("podVoiceSelect").addEventListener("change", (e) => {
      const wasPlaying = isAnyPlaying();
      stopAllAudio();
      state.voiceId = e.target.value;
      saveState();
      if (wasPlaying && getActiveTrack()) {
        playTrack(podSubject, podIndex, podAutoNext);
      } else {
        renderPodcastPlayerUI();
        renderPodcastPlaylist();
        updateAudioButtons();
      }
    });
    $("podTestVoiceBtn").addEventListener("click", () => {
      if (isUsingSpeech()) {
        stopAllAudio();
        const utt = new SpeechSynthesisUtterance(
          "Xin chào bạn! Mình sẽ đồng hành cùng bạn ôn tập tự luận hai môn hôm nay."
        );
        const voice = findSelectedSpeechVoice();
        if (voice) utt.voice = voice;
        utt.lang = voice ? voice.lang : "vi-VN";
        utt.rate = Number(state.playbackRate) || 1;
        synth.speak(utt);
      } else {
        playTrack(state.subject, 0, false);
      }
    });
    document.querySelectorAll(".speed-btn").forEach((btn) => {
      btn.addEventListener("click", () => applyPlaybackRate(Number(btn.dataset.speed)));
    });
    $("podPlaylist").addEventListener("click", (e) => {
      const item = e.target.closest(".playlist-item");
      if (!item) return;
      playTrack(state.subject, Number(item.dataset.podIdx), true);
    });

    // Mini player
    $("miniOpenPodcast").addEventListener("click", () => switchMode("podcast"));
    $("miniPlayBtn").addEventListener("click", togglePlayPause);
    $("miniNextBtn").addEventListener("click", () => playAdjacentTrack(1));
    $("miniSpeedBtn").addEventListener("click", () => {
      const curIdx = SPEEDS.indexOf(Number(state.playbackRate));
      const nextRate = SPEEDS[(curIdx + 1) % SPEEDS.length];
      applyPlaybackRate(nextRate);
    });
    $("miniCloseBtn").addEventListener("click", () => {
      stopAllAudio();
      audioEl.removeAttribute("src");
      podIndex = -1;
      renderPodcastPlayerUI();
      renderPodcastPlaylist();
      updateAudioButtons();
      updateMiniPlayerVisibility();
    });

    // Essay practice
    $("practiceSelect").addEventListener("change", renderPracticeQuestion);
    $("practiceRandomBtn").addEventListener("click", () => {
      const subj = getSubject();
      const rand = subj.questions[Math.floor(Math.random() * subj.questions.length)];
      $("practiceSelect").value = rand.id;
      $("practiceDraft").value = "";
      renderPracticeQuestion();
    });
    $("practiceRevealBtn").addEventListener("click", revealPracticeAnswer);
    $("practiceClearBtn").addEventListener("click", () => {
      $("practiceDraft").value = "";
      $("practiceResult").hidden = true;
    });
    $("practiceRubric").addEventListener("change", (e) => {
      if (!e.target.classList.contains("prac-chk")) return;
      const chks = document.querySelectorAll(".prac-chk");
      const done = Array.from(chks).filter((c) => c.checked).length;
      const pct = chks.length ? Math.round((done / chks.length) * 100) : 0;
      $("practiceRubricScore").textContent = `${done} / ${chks.length} ý (${pct}%)`;
    });

    // Exam mode
    $("examNewBtn").addEventListener("click", generateExamPaper);
    $("examSubmitBtn").addEventListener("click", submitExam);
    $("examResetTimerBtn").addEventListener("click", () => {
      stopExamTimer();
      examSeconds = getSubject().examMinutes * 60;
      renderExamTimer();
    });
    $("examStartBtn").addEventListener("click", () => {
      if (examRunning) {
        stopExamTimer();
        return;
      }
      examRunning = true;
      $("examStartBtn").textContent = "Tạm dừng";
      examInterval = setInterval(() => {
        if (examSeconds > 0) {
          examSeconds -= 1;
          renderExamTimer();
        } else {
          stopExamTimer();
          submitExam();
        }
      }, 1000);
    });
    $("examQuestions").addEventListener("change", (e) => {
      if (e.target.classList.contains("exam-chk")) updateExamScore();
    });
  }

  // Init
  applyTheme();
  applyBlurMode();
  populateVoiceSelector();
  if (synth) {
    if ("onvoiceschanged" in synth) {
      synth.addEventListener("voiceschanged", populateVoiceSelector);
    }
    setTimeout(populateVoiceSelector, 450);
  }
  applyPlaybackRate(Number(state.playbackRate) || 1);
  document.querySelectorAll(".subject-btn").forEach((btn) => {
    const active = btn.dataset.subject === state.subject;
    btn.classList.toggle("active", active);
    btn.setAttribute("aria-selected", String(active));
  });
  updateProgress();
  renderGroupPills();
  renderStudyList();
  renderPodcastPlaylist();
  populatePracticeSelect();
  generateExamPaper();
  bindEvents();
  switchMode(state.mode || "study");
})();
