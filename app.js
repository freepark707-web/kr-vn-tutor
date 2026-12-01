(() => {
  "use strict";

  const STORAGE_KEYS = {
    PROGRESS: "kr_vn_free_progress_v1",
    CUSTOM: "kr_vn_free_custom_v1",
    PREFS: "kr_vn_free_prefs_v1",
  };

  const SRS_DAYS = { 0: 0, 1: 1, 2: 3, 3: 7, 4: 14, 5: 30 };

  const UI_TEXT = {
    ko_to_vi: {
      appTitle: "한·베 무료 양방향 학습실",
      appSubtitle: "유치원~성인 · 200개 원어민 음성 · 아이폰/안드로이드/PC 평생 무료",
      labelStudied: "학습 완료",
      labelMastered: "완전 익힘",
      labelDue: "복습 필요",
      badgeFree: "💰 0원 · 서버 불필요",
      tabLearn: "📖 배우기",
      tabSpeak: "🎤 따라 말하기",
      tabQuiz: "🎯 퀴즈",
      tabReview: "⭐ 복습·단어추가",
      btnPlayNormal: "🔊 듣기",
      btnPlaySlow: "🐢 천천히 듣기",
      labelExample: "예문",
      btnPlayExample: "🔊 예문 듣기",
      btnNeedReview: "🔁 다시 볼래요",
      btnKnown: "✅ 알겠어요!",
      btnPrev: "⬅ 이전",
      btnNext: "다음 ➡",
      labelQuickList: "이 단계 전체 목록 (눌러서 바로 이동)",
      btnSpeakListen: "🔊 먼저 듣기",
      btnSpeakSlow: "🐢 천천히",
      micBtnText: "누르고 따라 말하기",
      micListening: "듣고 있어요... 지금 말씀해 주세요!",
      micUnsupported: "이 기기/주소에서는 자동 음성인식이 제한돼요. 아래 '셀프 체크'로 연습해 보세요!",
      btnSelfSpeakDone: "👍 소리 내어 따라 읽었어요 (셀프 체크)",
      selfSpeakSuccess: "🎉 훌륭해요! 소리 내어 따라 읽은 기록이 저장되었습니다.",
      labelYouSaid: "내 발음 인식:",
      pronPrefix: "발음: ",
      msgKnown: "👍 잘했어요! 복습 일정에 자동 저장되었습니다.",
      msgReview: "🔁 복습장에 담아두었어요. 나중에 다시 연습해요!",
      quizScorePrefix: "점수: ",
      btnRestartQuiz: "🔄 새 퀴즈",
      btnQuizAudio: "🔊 정답 발음 힌트 듣기",
      btnQuizNext: "다음 문제 ➡",
      quizCorrect: "🎉 정답입니다! 아주 잘했어요!",
      quizWrongPrefix: "아쉬워요! 정답은: ",
      quizDoneTitle: "퀴즈 완료!",
      quizDoneDesc: "점수를 기록했어요. 새 퀴즈로 다시 도전해 보세요!",
      labelDueList: "🔁 복습이 필요한 표현",
      dueEmpty: "복습할 항목이 없어요! '배우기'에서 새로운 표현을 익혀보세요.",
      dueDoneBtn: "✅ 완료",
      labelAddCustom: "➕ 내 단어·문장 직접 추가하기",
      labelFormLevel: "단계 선택",
      labelFormKo: "한국어 표현 *",
      labelFormVi: "베트남어 표현 *",
      labelFormPron: "발음 메모 (선택)",
      btnAddCustom: "💾 내 학습장에 저장하기",
      customSaved: "✅ 저장 완료! 선택한 단계 목록에 바로 추가되었습니다.",
      footerFree: "💰 100% 무료 순수 웹앱 (토큰 0원 · 서버 불필요 · 내 기기에 자동 저장)",
      footerIosTip: "📱 아이폰: Safari 공유 → '홈 화면에 추가'로 앱처럼 사용!",
      speakGreat: "🌟 완벽에 가까워요! 원어민처럼 자연스러워요.",
      speakGood: "👍 아주 좋아요! 한 번 더 듣고 말하면 더 정확해져요.",
      speakTry: "💪 좋아요! '천천히'로 다시 듣고 따라 해볼까요?",
      deleteLabel: "삭제",
      allCategory: "전체",
      searchPlaceholder: "🔍 단어·문장 검색 (예: 병원, 커피, 품질, xin chào)",
      noSearchResult: "검색 결과가 없어요. 다른 단어로 검색해 보세요.",
      quizCountUnit: "문제",
    },
    vi_to_ko: {
      appTitle: "Phòng Học Hàn - Việt Miễn Phí",
      appSubtitle: "Mẫu giáo ~ Người lớn · 200 âm thanh bản xứ · iPhone/Android/PC miễn phí",
      labelStudied: "Đã học",
      labelMastered: "Đã thuộc",
      labelDue: "Cần ôn tập",
      badgeFree: "💰 0đ · Không cần server",
      tabLearn: "📖 Học bài",
      tabSpeak: "🎤 Luyện nói",
      tabQuiz: "🎯 Trắc nghiệm",
      tabReview: "⭐ Ôn tập & Thêm từ",
      btnPlayNormal: "🔊 Nghe",
      btnPlaySlow: "🐢 Nghe chậm",
      labelExample: "Câu ví dụ",
      btnPlayExample: "🔊 Nghe ví dụ",
      btnNeedReview: "🔁 Xem lại sau",
      btnKnown: "✅ Đã hiểu!",
      btnPrev: "⬅ Trước",
      btnNext: "Tiếp ➡",
      labelQuickList: "Danh sách bài học trong cấp độ này (bấm để chuyển nhanh)",
      btnSpeakListen: "🔊 Nghe mẫu",
      btnSpeakSlow: "🐢 Nghe chậm",
      micBtnText: "Bấm để nói theo",
      micListening: "Đang nghe... Hãy nói ngay bây giờ!",
      micUnsupported: "Thiết bị/trình duyệt này chưa bật nhận diện giọng nói. Hãy dùng nút 'Tự kiểm tra' bên dưới!",
      btnSelfSpeakDone: "👍 Tôi đã đọc to theo mẫu (Tự kiểm tra)",
      selfSpeakSuccess: "🎉 Tuyệt vời! Đã ghi nhận lượt luyện phát âm của bạn.",
      labelYouSaid: "Máy nghe được:",
      pronPrefix: "Phát âm: ",
      msgKnown: "👍 Tuyệt vời! Đã lưu vào lịch ôn tập tự động.",
      msgReview: "🔁 Đã đưa vào danh sách ôn tập. Cùng luyện lại sau nhé!",
      quizScorePrefix: "Điểm: ",
      btnRestartQuiz: "🔄 Đề mới",
      btnQuizAudio: "🔊 Nghe gợi ý phát âm",
      btnQuizNext: "Câu tiếp theo ➡",
      quizCorrect: "🎉 Chính xác! Bạn làm rất tốt!",
      quizWrongPrefix: "Tiếc quá! Đáp án đúng là: ",
      quizDoneTitle: "Hoàn thành bài trắc nghiệm!",
      quizDoneDesc: "Bạn có thể bấm 'Đề mới' để luyện thêm nhé!",
      labelDueList: "🔁 Các câu cần ôn tập",
      dueEmpty: "Chưa có mục nào cần ôn tập! Hãy học thêm ở tab 'Học bài'.",
      dueDoneBtn: "✅ Xong",
      labelAddCustom: "➕ Tự thêm từ / câu của riêng bạn",
      labelFormLevel: "Chọn cấp độ",
      labelFormKo: "Tiếng Hàn *",
      labelFormVi: "Tiếng Việt *",
      labelFormPron: "Ghi chú phát âm (tùy chọn)",
      btnAddCustom: "💾 Lưu vào sổ học",
      customSaved: "✅ Đã lưu! Từ mới đã xuất hiện trong cấp độ bạn chọn.",
      footerFree: "💰 Web App miễn phí 100% (0đ token · Không cần máy chủ · Tự lưu trên máy)",
      footerIosTip: "📱 iPhone: Bấm Chia sẻ trên Safari → 'Thêm vào MH chính'!",
      speakGreat: "🌟 Phát âm rất chuẩn! Tự nhiên như người bản xứ.",
      speakGood: "👍 Khá tốt rồi! Nghe lại và đọc thêm một lần nữa nhé.",
      speakTry: "💪 Cố lên! Hãy bấm 'Nghe chậm' rồi thử đọc lại nhé.",
      deleteLabel: "Xóa",
      allCategory: "Tất cả",
      searchPlaceholder: "🔍 Tìm từ / câu (VD: bệnh viện, cà phê, 안녕)",
      noSearchResult: "Không tìm thấy kết quả phù hợp. Hãy thử từ khóa khác.",
      quizCountUnit: " câu",
    },
  };

  const rawData = window.KR_VN_DATA || { levels: [], items: [] };

  const state = {
    direction: "ko_to_vi",
    level: "kinder",
    mode: "learn",
    levels: rawData.levels,
    builtinItems: rawData.items.map((x) => Object.assign({}, x, { is_custom: false })),
    customItems: [],
    progressMap: {},
    allLevelItems: [],
    items: [],
    selectedCategory: "ALL",
    searchQuery: "",
    currentIndex: 0,
    quiz: {
      questions: [],
      index: 0,
      score: 0,
      answered: false,
      count: 10,
    },
    isListening: false,
  };

  const $ = (id) => document.getElementById(id);
  const audioPlayer = $("audioPlayer");

  function t(key) {
    return UI_TEXT[state.direction][key] || key;
  }

  function getTargetLang() {
    return state.direction === "ko_to_vi" ? "vi" : "ko";
  }

  function readJson(key, fallback) {
    try {
      const val = localStorage.getItem(key);
      return val ? JSON.parse(val) : fallback;
    } catch (_e) {
      return fallback;
    }
  }

  function writeJson(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (_e) {
      // Ignore private-mode storage quota errors
    }
  }

  function loadLocalStorage() {
    state.progressMap = readJson(STORAGE_KEYS.PROGRESS, {});
    state.customItems = readJson(STORAGE_KEYS.CUSTOM, []);
    const prefs = readJson(STORAGE_KEYS.PREFS, {});
    if (prefs.direction === "ko_to_vi" || prefs.direction === "vi_to_ko") {
      state.direction = prefs.direction;
    }
    if (["kinder", "elementary", "teen", "adult"].includes(prefs.level)) {
      state.level = prefs.level;
    }
  }

  function savePrefs() {
    writeJson(STORAGE_KEYS.PREFS, {
      direction: state.direction,
      level: state.level,
    });
  }

  function getAllItems() {
    return state.builtinItems.concat(state.customItems);
  }

  function progKey(itemId, direction) {
    return `${direction}::${itemId}`;
  }

  function getProgress(itemId) {
    return state.progressMap[progKey(itemId, state.direction)] || null;
  }

  function getFields(item) {
    if (state.direction === "ko_to_vi") {
      return {
        category: item.category_ko,
        source: item.ko,
        target: item.vi,
        pron: item.vi_pron_ko || "",
        exampleTarget: item.vi_example || "",
        exampleSource: item.ko_example || "",
        tip: item.tip_ko || "",
      };
    }
    return {
      category: item.category_vi,
      source: item.vi,
      target: item.ko,
      pron: item.ko_rom || "",
      exampleTarget: item.ko_example || "",
      exampleSource: item.vi_example || "",
      tip: item.tip_vi || "",
    };
  }

  function speakViaBrowserTTS(text, lang, slow = false) {
    if (!text || !("speechSynthesis" in window)) return;
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = lang === "vi" ? "vi-VN" : "ko-KR";
    utter.rate = slow ? 0.72 : 1.0;
    window.speechSynthesis.speak(utter);
  }

  function playItemAudio(item, lang, slow = false) {
    if (!item) return;
    const text = lang === "vi" ? item.vi : item.ko;
    if (!item.is_custom) {
      const mp3Url = `./audio/${lang}/${item.id}.mp3`;
      try {
        audioPlayer.pause();
        audioPlayer.src = mp3Url;
        audioPlayer.playbackRate = slow ? 0.72 : 1.0;
        const promise = audioPlayer.play();
        if (promise && typeof promise.catch === "function") {
          promise.catch(() => speakViaBrowserTTS(text, lang, slow));
        }
        return;
      } catch (_e) {
        // Fallback below
      }
    }
    speakViaBrowserTTS(text, lang, slow);
  }

  function computeStats() {
    const allItems = getAllItems();
    const nowMs = Date.now();
    let studied = 0;
    let mastered = 0;
    const dueItems = [];
    const byLevel = {};

    state.levels.forEach((lvl) => {
      byLevel[lvl.id] = { total: 0, studied: 0, mastered: 0 };
    });

    allItems.forEach((item) => {
      if (byLevel[item.level]) byLevel[item.level].total += 1;
      const p = getProgress(item.id);
      if (p) {
        studied += 1;
        if (byLevel[item.level]) byLevel[item.level].studied += 1;
        if (p.mastery_level >= 2) {
          mastered += 1;
          if (byLevel[item.level]) byLevel[item.level].mastered += 1;
        }
        if (p.next_review_ms <= nowMs || p.mastery_level === 0) {
          dueItems.push(item);
        }
      }
    });

    return {
      total: allItems.length,
      studied,
      mastered,
      dueCount: dueItems.length,
      dueItems,
      byLevel,
    };
  }

  function markProgress(itemId, known, showFeedback = true) {
    const key = progKey(itemId, state.direction);
    const prev = state.progressMap[key];
    const nowMs = Date.now();
    const prevMastery = prev ? prev.mastery_level : 0;
    const newMastery = known
      ? Math.min(5, prevMastery + 1)
      : Math.max(0, prevMastery - 1);
    const days = SRS_DAYS[newMastery] ?? 1;

    state.progressMap[key] = {
      mastery_level: newMastery,
      review_count: (prev ? prev.review_count : 0) + 1,
      correct_count: (prev ? prev.correct_count : 0) + (known ? 1 : 0),
      next_review_ms: nowMs + days * 24 * 60 * 60 * 1000,
      last_studied_ms: nowMs,
    };

    writeJson(STORAGE_KEYS.PROGRESS, state.progressMap);
    if (showFeedback) {
      $("learnFeedback").textContent = known ? t("msgKnown") : t("msgReview");
    }
    renderAll();
  }

  function applyStaticLabels() {
    document.documentElement.lang = state.direction === "ko_to_vi" ? "ko" : "vi";
    $("appTitle").textContent = t("appTitle");
    $("appSubtitle").textContent = t("appSubtitle");
    $("labelStudied").textContent = t("labelStudied");
    $("labelMastered").textContent = t("labelMastered");
    $("labelDue").textContent = t("labelDue");
    $("badgeFree").textContent = t("badgeFree");
    $("tabLearn").textContent = t("tabLearn");
    $("tabSpeak").textContent = t("tabSpeak");
    $("tabQuiz").textContent = t("tabQuiz");
    $("tabReview").textContent = t("tabReview");
    $("btnPlayNormal").textContent = t("btnPlayNormal");
    $("btnPlaySlow").textContent = t("btnPlaySlow");
    $("labelExample").textContent = t("labelExample");
    $("btnPlayExample").textContent = t("btnPlayExample");
    $("btnNeedReview").textContent = t("btnNeedReview");
    $("btnKnown").textContent = t("btnKnown");
    $("btnPrevCard").textContent = t("btnPrev");
    $("btnNextCard").textContent = t("btnNext");
    $("btnSpeakPrev").textContent = t("btnPrev");
    $("btnSpeakNext").textContent = t("btnNext");
    $("labelQuickList").textContent = t("labelQuickList");
    $("btnSpeakListen").textContent = t("btnSpeakListen");
    $("btnSpeakSlow").textContent = t("btnSpeakSlow");
    $("micBtnText").textContent = state.isListening ? t("micListening") : t("micBtnText");
    $("btnSelfSpeakDone").textContent = t("btnSelfSpeakDone");
    $("labelYouSaid").textContent = t("labelYouSaid");
    $("btnRestartQuiz").textContent = t("btnRestartQuiz");
    $("btnQuizAudio").textContent = t("btnQuizAudio");
    $("btnQuizNext").textContent = t("btnQuizNext");
    $("labelDueList").textContent = t("labelDueList");
    $("labelAddCustom").textContent = t("labelAddCustom");
    $("labelFormLevel").textContent = t("labelFormLevel");
    $("labelFormKo").textContent = t("labelFormKo");
    $("labelFormVi").textContent = t("labelFormVi");
    $("labelFormPron").textContent = t("labelFormPron");
    $("btnAddCustom").textContent = t("btnAddCustom");
    $("footerFree").textContent = t("footerFree");
    $("footerIosTip").textContent = t("footerIosTip");
    $("searchInput").placeholder = t("searchPlaceholder");

    Array.from($("quizCountSelect").options).forEach((opt) => {
      opt.textContent = `${opt.value}${t("quizCountUnit")}`;
    });

    $("dirKoToVi").classList.toggle("active", state.direction === "ko_to_vi");
    $("dirViToKo").classList.toggle("active", state.direction === "vi_to_ko");
  }

  function renderLevels(stats) {
    const bar = $("levelBar");
    bar.innerHTML = "";
    document.body.classList.toggle("kids-mode", state.level === "kinder");

    state.levels.forEach((lvl) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `level-btn ${state.level === lvl.id ? "active" : ""}`;
      const st = stats.byLevel[lvl.id];
      const progText = st ? `${st.studied}/${st.total}` : "";
      btn.innerHTML = `
        <span class="level-icon">${lvl.icon}</span>
        <span class="level-name">${state.direction === "ko_to_vi" ? lvl.name_ko : lvl.name_vi}</span>
        <span class="level-prog">${progText}</span>
      `;
      btn.addEventListener("click", () => selectLevel(lvl.id));
      bar.appendChild(btn);
    });
  }

  function renderCategoryChips() {
    const container = $("categoryChips");
    container.innerHTML = "";
    const counts = new Map();
    state.allLevelItems.forEach((item) => {
      const cat = state.direction === "ko_to_vi" ? item.category_ko : item.category_vi;
      counts.set(cat, (counts.get(cat) || 0) + 1);
    });

    const allBtn = document.createElement("button");
    allBtn.type = "button";
    allBtn.className = `cat-chip ${state.selectedCategory === "ALL" ? "active" : ""}`;
    allBtn.textContent = `${t("allCategory")} (${state.allLevelItems.length})`;
    allBtn.addEventListener("click", () => {
      state.selectedCategory = "ALL";
      applyFilters();
    });
    container.appendChild(allBtn);

    counts.forEach((cnt, cat) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `cat-chip ${state.selectedCategory === cat ? "active" : ""}`;
      btn.textContent = `${cat} (${cnt})`;
      btn.addEventListener("click", () => {
        state.selectedCategory = cat;
        applyFilters();
      });
      container.appendChild(btn);
    });
  }

  function refreshLevelItems() {
    state.allLevelItems = getAllItems().filter((item) => item.level === state.level);
  }

  function applyFilters() {
    const q = state.searchQuery.trim().toLowerCase();
    state.items = state.allLevelItems.filter((item) => {
      const cat = state.direction === "ko_to_vi" ? item.category_ko : item.category_vi;
      if (state.selectedCategory !== "ALL" && cat !== state.selectedCategory) {
        return false;
      }
      if (!q) return true;
      const hay = [item.ko, item.vi, item.vi_pron_ko, item.ko_rom, item.category_ko, item.category_vi]
        .join(" ")
        .toLowerCase();
      return hay.includes(q);
    });
    if (state.currentIndex >= state.items.length) state.currentIndex = 0;
    renderCategoryChips();
    renderCurrentCard();
  }

  function renderCurrentCard() {
    if (!state.items.length) {
      $("learnCounter").textContent = "0 / 0";
      $("learnEmoji").textContent = "🔍";
      $("learnSource").textContent = "";
      $("learnTarget").textContent = t("noSearchResult");
      $("learnPron").classList.add("hidden");
      $("exampleBox").classList.add("hidden");
      $("learnTipBox").classList.add("hidden");
      renderQuickList();
      return;
    }

    const item = state.items[state.currentIndex];
    const f = getFields(item);

    $("learnCategory").textContent = f.category;
    $("learnCounter").textContent = `${state.currentIndex + 1} / ${state.items.length}`;
    $("learnEmoji").textContent = item.emoji || "⭐";
    $("learnSource").textContent = f.source;
    $("learnTarget").textContent = f.target;
    $("learnPron").textContent = f.pron ? `${t("pronPrefix")}${f.pron}` : "";
    $("learnPron").classList.toggle("hidden", !f.pron);

    const hasExample = Boolean(f.exampleTarget);
    $("exampleBox").classList.toggle("hidden", !hasExample);
    $("learnExampleTarget").textContent = f.exampleTarget;
    $("learnExampleSource").textContent = f.exampleSource;

    $("learnTipBox").classList.toggle("hidden", !f.tip);
    $("learnTip").textContent = f.tip;

    $("speakEmoji").textContent = item.emoji || "⭐";
    $("speakSource").textContent = f.source;
    $("speakTarget").textContent = f.target;
    $("speakPron").textContent = f.pron ? `${t("pronPrefix")}${f.pron}` : "";
    $("speakPron").classList.toggle("hidden", !f.pron);

    renderQuickList();
  }

  function renderQuickList() {
    const wrap = $("quickList");
    wrap.innerHTML = "";
    state.items.forEach((item, idx) => {
      const f = getFields(item);
      const p = getProgress(item.id);
      const mastered = p && p.mastery_level >= 2;
      const chip = document.createElement("button");
      chip.type = "button";
      chip.className = `quick-chip ${idx === state.currentIndex ? "active" : ""} ${
        mastered ? "mastered" : ""
      }`;
      chip.innerHTML = `
        <span>${item.emoji || "⭐"}</span>
        <span class="quick-chip-text">${f.target}</span>
      `;
      chip.addEventListener("click", () => {
        state.currentIndex = idx;
        $("learnFeedback").textContent = "";
        $("speakResultBox").classList.add("hidden");
        renderCurrentCard();
      });
      wrap.appendChild(chip);
    });
  }

  function renderDueList(stats) {
    const container = $("dueList");
    container.innerHTML = "";
    if (!stats.dueItems.length) {
      container.innerHTML = `<p class="subtitle">${t("dueEmpty")}</p>`;
      return;
    }

    stats.dueItems.forEach((item) => {
      const f = getFields(item);
      const row = document.createElement("div");
      row.className = "due-item";
      row.innerHTML = `
        <div class="due-main">
          <strong>${item.emoji || "⭐"} ${f.target}</strong>
          <span>${f.source}</span>
        </div>
        <div class="due-btns"></div>
      `;
      const btns = row.querySelector(".due-btns");

      const playBtn = document.createElement("button");
      playBtn.type = "button";
      playBtn.className = "btn btn-mini";
      playBtn.textContent = "🔊";
      playBtn.addEventListener("click", () => playItemAudio(item, getTargetLang(), false));

      const doneBtn = document.createElement("button");
      doneBtn.type = "button";
      doneBtn.className = "btn btn-mini";
      doneBtn.textContent = t("dueDoneBtn");
      doneBtn.addEventListener("click", () => markProgress(item.id, true, false));

      btns.appendChild(playBtn);
      btns.appendChild(doneBtn);

      if (item.is_custom) {
        const delBtn = document.createElement("button");
        delBtn.type = "button";
        delBtn.className = "btn-danger-mini";
        delBtn.textContent = t("deleteLabel");
        delBtn.addEventListener("click", () => {
          state.customItems = state.customItems.filter((c) => c.id !== item.id);
          delete state.progressMap[progKey(item.id, "ko_to_vi")];
          delete state.progressMap[progKey(item.id, "vi_to_ko")];
          writeJson(STORAGE_KEYS.CUSTOM, state.customItems);
          writeJson(STORAGE_KEYS.PROGRESS, state.progressMap);
          refreshLevelItems();
          renderAll();
        });
        btns.appendChild(delBtn);
      }

      container.appendChild(row);
    });
  }

  function renderAll() {
    const stats = computeStats();
    $("statStudied").textContent = `${stats.studied} / ${stats.total}`;
    $("statMastered").textContent = `${stats.mastered}`;
    $("statDue").textContent = `${stats.dueCount}`;
    renderLevels(stats);
    applyFilters();
    renderDueList(stats);
  }

  function selectLevel(levelId) {
    state.level = levelId;
    state.selectedCategory = "ALL";
    state.currentIndex = 0;
    savePrefs();
    refreshLevelItems();
    renderAll();
    if (state.mode === "quiz") {
      buildQuiz();
    }
  }

  function switchMode(mode) {
    state.mode = mode;
    document.querySelectorAll(".mode-tab").forEach((tab) => {
      tab.classList.toggle("active", tab.dataset.mode === mode);
    });
    $("panelLearn").classList.toggle("active", mode === "learn");
    $("panelSpeak").classList.toggle("active", mode === "speak");
    $("panelQuiz").classList.toggle("active", mode === "quiz");
    $("panelReview").classList.toggle("active", mode === "review");

    if (mode === "quiz" && !state.quiz.questions.length) {
      buildQuiz();
    }
  }

  // ==================== Client-side Quiz ====================
  function shuffle(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function buildQuiz() {
    const quizCount = parseInt($("quizCountSelect").value, 10) || 10;
    let pool = state.allLevelItems.slice();
    if (pool.length < 4) pool = getAllItems();
    const selected = shuffle(pool).slice(0, Math.min(quizCount, pool.length));

    const questions = selected.map((item) => {
      const wrong = shuffle(pool.filter((o) => o.id !== item.id)).slice(0, 3);
      const choices = shuffle([item].concat(wrong));
      const f = getFields(item);
      return {
        item,
        item_id: item.id,
        emoji: item.emoji,
        prompt: f.source,
        answer_id: item.id,
        answer_text: f.target,
        target_lang: getTargetLang(),
        options: choices.map((o) => {
          const of = getFields(o);
          return { id: o.id, text: of.target, hint: of.pron };
        }),
      };
    });

    state.quiz = {
      questions,
      index: 0,
      score: 0,
      answered: false,
      count: quizCount,
    };
    renderQuizQuestion();
  }

  function renderQuizQuestion() {
    const qState = state.quiz;
    const total = qState.questions.length;
    $("quizScoreText").textContent = `${t("quizScorePrefix")}${qState.score}`;

    if (!total || qState.index >= total) {
      $("quizProgress").textContent = `${total} / ${total}`;
      $("quizEmoji").textContent = "🏆";
      $("quizPrompt").textContent = `${t("quizDoneTitle")} (${qState.score} / ${total})`;
      $("quizOptions").innerHTML = "";
      $("quizFeedback").textContent = t("quizDoneDesc");
      $("btnQuizNext").classList.add("hidden");
      $("btnQuizAudio").classList.add("hidden");
      return;
    }

    const q = qState.questions[qState.index];
    qState.answered = false;
    $("quizProgress").textContent = `${qState.index + 1} / ${total}`;
    $("quizEmoji").textContent = q.emoji || "🎯";
    $("quizPrompt").textContent = q.prompt;
    $("quizFeedback").textContent = "";
    $("btnQuizNext").classList.add("hidden");
    $("btnQuizAudio").classList.remove("hidden");

    const optionsEl = $("quizOptions");
    optionsEl.innerHTML = "";
    q.options.forEach((opt) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "quiz-opt";
      btn.innerHTML = `
        <span>${opt.text}</span>
        ${opt.hint ? `<span class="quiz-opt-hint">${opt.hint}</span>` : ""}
      `;
      btn.addEventListener("click", () => handleQuizAnswer(btn, opt.id, q));
      optionsEl.appendChild(btn);
    });
  }

  function handleQuizAnswer(clickedBtn, chosenId, q) {
    if (state.quiz.answered) return;
    state.quiz.answered = true;
    const isCorrect = chosenId === q.answer_id;

    document.querySelectorAll(".quiz-opt").forEach((btn, i) => {
      btn.disabled = true;
      if (q.options[i].id === q.answer_id) {
        btn.classList.add("correct");
      }
    });

    if (isCorrect) {
      state.quiz.score += 1;
      $("quizFeedback").textContent = t("quizCorrect");
      $("quizFeedback").style.color = "var(--success)";
    } else {
      clickedBtn.classList.add("wrong");
      $("quizFeedback").textContent = `${t("quizWrongPrefix")}${q.answer_text}`;
      $("quizFeedback").style.color = "var(--danger)";
    }

    $("quizScoreText").textContent = `${t("quizScorePrefix")}${state.quiz.score}`;
    $("btnQuizNext").classList.remove("hidden");
    playItemAudio(q.item, q.target_lang, false);
    markProgress(q.item_id, isCorrect, false);
  }

  // ==================== Free Speech Recognition + iOS Fallback ====================
  function normalizeSpeech(str) {
    return (str || "")
      .toLowerCase()
      .replace(/[.,!?~'"()\-·/]/g, "")
      .replace(/\s+/g, " ")
      .trim();
  }

  function similarityScore(a, b) {
    const s1 = normalizeSpeech(a);
    const s2 = normalizeSpeech(b);
    if (!s1 || !s2) return 0;
    if (s1 === s2) return 100;
    const len1 = s1.length;
    const len2 = s2.length;
    const dp = Array.from({ length: len1 + 1 }, () => new Array(len2 + 1).fill(0));
    for (let i = 0; i <= len1; i++) dp[i][0] = i;
    for (let j = 0; j <= len2; j++) dp[0][j] = j;
    for (let i = 1; i <= len1; i++) {
      for (let j = 1; j <= len2; j++) {
        const cost = s1[i - 1] === s2[j - 1] ? 0 : 1;
        dp[i][j] = Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1, dp[i - 1][j - 1] + cost);
      }
    }
    return Math.max(0, Math.round((1 - dp[len1][len2] / Math.max(len1, len2)) * 100));
  }

  function startSpeechPractice() {
    const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRec) {
      $("micStatus").textContent = t("micUnsupported");
      return;
    }
    if (state.isListening) return;

    const item = state.items[state.currentIndex];
    if (!item) return;
    const f = getFields(item);

    const rec = new SpeechRec();
    rec.lang = getTargetLang() === "vi" ? "vi-VN" : "ko-KR";
    rec.interimResults = false;
    rec.maxAlternatives = 1;

    state.isListening = true;
    $("btnMic").classList.add("listening");
    $("micBtnText").textContent = t("micListening");
    $("micStatus").textContent = "";

    rec.onresult = (event) => {
      const spoken = event.results[0][0].transcript;
      const score = similarityScore(spoken, f.target);
      $("speakResultBox").classList.remove("hidden");
      $("speakScoreBadge").textContent = `${score}%`;
      $("speakRecognized").textContent = spoken;
      if (score >= 80) {
        $("speakComment").textContent = t("speakGreat");
        markProgress(item.id, true, false);
      } else if (score >= 55) {
        $("speakComment").textContent = t("speakGood");
      } else {
        $("speakComment").textContent = t("speakTry");
      }
    };

    rec.onerror = () => {
      $("micStatus").textContent = t("micUnsupported");
    };

    rec.onend = () => {
      state.isListening = false;
      $("btnMic").classList.remove("listening");
      $("micBtnText").textContent = t("micBtnText");
    };

    try {
      rec.start();
    } catch (_e) {
      state.isListening = false;
      $("btnMic").classList.remove("listening");
      $("micStatus").textContent = t("micUnsupported");
    }
  }

  // ==================== Event Bindings ====================
  function bindEvents() {
    const switchDir = (dir) => {
      if (state.direction === dir) return;
      state.direction = dir;
      state.selectedCategory = "ALL";
      savePrefs();
      applyStaticLabels();
      renderAll();
      if (state.mode === "quiz") buildQuiz();
    };

    $("dirKoToVi").addEventListener("click", () => switchDir("ko_to_vi"));
    $("dirViToKo").addEventListener("click", () => switchDir("vi_to_ko"));

    document.querySelectorAll(".mode-tab").forEach((tab) => {
      tab.addEventListener("click", () => switchMode(tab.dataset.mode));
    });

    const playCurrent = (slow) => {
      const item = state.items[state.currentIndex];
      if (item) playItemAudio(item, getTargetLang(), slow);
    };

    $("btnPlayNormal").addEventListener("click", () => playCurrent(false));
    $("btnPlaySlow").addEventListener("click", () => playCurrent(true));
    $("btnSpeakListen").addEventListener("click", () => playCurrent(false));
    $("btnSpeakSlow").addEventListener("click", () => playCurrent(true));

    $("btnPlayExample").addEventListener("click", () => {
      const item = state.items[state.currentIndex];
      if (!item) return;
      const ex = getFields(item).exampleTarget;
      if (ex) speakViaBrowserTTS(ex, getTargetLang(), false);
    });

    $("btnKnown").addEventListener("click", () => {
      const item = state.items[state.currentIndex];
      if (item) markProgress(item.id, true, true);
    });

    $("btnNeedReview").addEventListener("click", () => {
      const item = state.items[state.currentIndex];
      if (item) markProgress(item.id, false, true);
    });

    const stepCard = (delta) => {
      if (!state.items.length) return;
      state.currentIndex = (state.currentIndex + delta + state.items.length) % state.items.length;
      $("learnFeedback").textContent = "";
      $("speakResultBox").classList.add("hidden");
      renderCurrentCard();
    };

    $("btnPrevCard").addEventListener("click", () => stepCard(-1));
    $("btnNextCard").addEventListener("click", () => stepCard(1));
    $("btnSpeakPrev").addEventListener("click", () => stepCard(-1));
    $("btnSpeakNext").addEventListener("click", () => stepCard(1));

    $("btnMic").addEventListener("click", startSpeechPractice);
    $("btnSelfSpeakDone").addEventListener("click", () => {
      const item = state.items[state.currentIndex];
      if (!item) return;
      markProgress(item.id, true, false);
      $("micStatus").textContent = t("selfSpeakSuccess");
    });

    $("btnRestartQuiz").addEventListener("click", buildQuiz);
    $("quizCountSelect").addEventListener("change", buildQuiz);
    $("btnQuizNext").addEventListener("click", () => {
      state.quiz.index += 1;
      renderQuizQuestion();
    });
    $("btnQuizAudio").addEventListener("click", () => {
      const q = state.quiz.questions[state.quiz.index];
      if (q) playItemAudio(q.item, q.target_lang, false);
    });

    $("searchInput").addEventListener("input", (e) => {
      state.searchQuery = e.target.value;
      applyFilters();
    });

    $("customForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const level = $("customLevel").value;
      const ko = $("customKo").value.trim();
      const vi = $("customVi").value.trim();
      const pron = $("customPron").value.trim();
      if (!ko || !vi) return;

      const newItem = {
        id: `custom_${Date.now().toString(36)}`,
        level,
        category_ko: "내 단어",
        category_vi: "Từ của tôi",
        emoji: "⭐",
        ko,
        ko_rom: state.direction === "vi_to_ko" ? pron : "",
        ko_example: "",
        vi,
        vi_pron_ko: state.direction === "ko_to_vi" ? pron : "",
        vi_example: "",
        tip_ko: "내가 직접 추가한 학습 표현이에요.",
        tip_vi: "Câu/từ vựng do bạn tự thêm.",
        is_custom: true,
      };

      state.customItems.unshift(newItem);
      writeJson(STORAGE_KEYS.CUSTOM, state.customItems);

      $("customKo").value = "";
      $("customVi").value = "";
      $("customPron").value = "";
      $("customFeedback").textContent = t("customSaved");
      state.level = level;
      state.selectedCategory = "ALL";
      refreshLevelItems();
      renderAll();
    });
  }

  function init() {
    loadLocalStorage();
    applyStaticLabels();
    bindEvents();
    refreshLevelItems();
    renderAll();
  }

  document.addEventListener("DOMContentLoaded", init);
})();
