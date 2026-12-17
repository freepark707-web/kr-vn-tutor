(() => {
  "use strict";

  const STORAGE_KEYS = {
    PROGRESS: "kr_vn_free_progress_v1",
    CUSTOM: "kr_vn_free_custom_v1",
    PREFS: "kr_vn_free_prefs_v1",
    STARS: "kr_vn_free_stars_v1",
    STREAK: "kr_vn_free_streak_v1",
  };

  const SRS_DAYS = { 0: 0, 1: 1, 2: 3, 3: 7, 4: 14, 5: 30 };

  const UI_TEXT = {
    ko_to_vi: {
      appTitle: "한·베 무료 양방향 학습실",
      appSubtitle: "2,150표현 · 초급1(1~15과) · 달력 · 파파고급 통번역 · 37역할극",
      labelStudied: "학습 완료",
      labelMastered: "완전 익힘",
      labelDue: "복습 필요",
      labelAudioSpeed: "🔊 속도",
      badgeFree: "v10.5 · 0원",
      tabLearn: "📖 배우기",
      tabTranslate: "🌐 번역",
      tabBasics: "🔤 기초·달력",
      tabDialogue: "🎭 역할극",
      tabSpeak: "🎤 말하기",
      tabQuiz: "🎯 퀴즈",
      tabReview: "📚 단어장",
      btnPlayNormal: "🔊 듣기",
      btnPlaySlow: "🐢 천천히 듣기",
      labelExample: "예문",
      btnPlayExample: "🔊 예문 듣기",
      btnNeedReview: "🔁 다시 볼래요",
      btnKnown: "✅ 알겠어요!",
      btnPrev: "⬅ 이전",
      btnNext: "다음 ➡",
      labelQuickList: "이 단계 전체 목록 (눌러서 바로 이동)",
      btnBasicsVi: "🇻🇳 베트남어 6성조 & 특수발음",
      btnBasicsKo: "🇰🇷 한국어 한글 자모 & 받침",
      btnBasicsCal: "📅 달력·요일·날짜",
      labelCalLiveTitle: "📅 실시간 양방향 달력 (날짜를 눌러 발음 듣기!)",
      labelCalLiveDesc: "그제 · 어제 · 오늘 · 내일 · 모레가 달력에 자동 표시돼요.",
      btnCalToday: "오늘",
      btnCalSpeakSelected: "🔊 선택 날짜 듣기",
      labelCalRelTitle: "⏳ 그제 · 어제 · 오늘 · 내일 · 모레 · 글피",
      labelCalRelDesc: "시간 순서대로 눌러서 하노이 북부 원어민 발음을 들어보세요.",
      btnPlayAllRelDays: "▶ 연속 듣기",
      labelCalWdTitle: "📆 월 · 화 · 수 · 목 · 금 · 토 · 일 (7요일)",
      labelCalWdDesc: "베트남어 요일은 월요일이 숫자 2(Thứ Hai)부터 시작하고, 일요일만 Chủ Nhật이에요!",
      btnPlayAllWeekdays: "▶ 월~일 연속 듣기",
      labelCalPeriodTitle: "🔄 지난주 · 이번 주 · 다음 주 · 작년 · 올해 · 내년",
      labelCalMonthTitle: "🌸 1월 ~ 12월 & 사계절",
      btnPlayAllMonths: "▶ 1~12월 연속 듣기",
      labelCalSenTitle: "💬 달력·요일 실전 필수 문장 6개",
      labelCalQuizTitle: "🎯 달력·요일 1초 퀴즈",
      labelCalQuizDesc: "요일과 그제/어제/오늘/내일/모레를 바로 맞춰 보세요!",
      labelViTonesTitle: "🎵 베트남어 6성조 비교 훈련 (눌러서 소리 비교!)",
      labelViTonesDesc: "똑같은 'ma'와 'ba'가 성조에 따라 6가지 완전히 다른 뜻이 돼요.",
      btnPlayAllTones: "▶ 6성조 연속 듣기",
      labelViSpecialTitle: "🔤 꼭 알아야 할 베트남어 특수 모음·자음 12개",
      labelKoConsTitle: "🇰🇷 기본 자음 14개 (Phụ âm cơ bản) — 눌러서 발음 듣기",
      labelKoVowelTitle: "🇰🇷 기본 모음 10개 (Nguyên âm cơ bản) — 눌러서 발음 듣기",
      labelKoDoubleTitle: "🇰🇷 쌍자음 5개 & 받침 규칙 (Phụ âm căng & Batchim)",
      btnDlgPlayAll: "▶ 전체 연속 듣기",
      btnDlgStop: "⏹ 멈추기",
      btnDlgHideTrans: "🙈 번역 가리기",
      btnDlgShowTrans: "👀 번역 보기",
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
      btnQuizAudio: "🔊 듣기",
      btnQuizSlow: "🐢 천천히",
      btnQuizNext: "다음 문제 ➡",
      quizCorrect: "🎉 정답입니다! 아주 잘했어요!",
      quizWrongPrefix: "아쉬워요! 정답은: ",
      quizDoneTitle: "퀴즈 완료!",
      quizDoneDesc: "점수를 기록했어요. 새 퀴즈로 다시 도전해 보세요!",
      qModeChoice: "🧠 4지선다",
      qModeListen: "🎧 듣기",
      qModeOx: "⚡ OX",
      qModeBuild: "🧩 문장조립",
      qScopeLevel: "현재 단계",
      qScopeDue: "복습·오답 집중",
      qScopeAll: "전체 2,000개",
      qHintOn: "💡 힌트 ON",
      qHintOff: "🙈 힌트 OFF",
      labelOxTrue: "맞아요!",
      labelOxFalse: "틀려요!",
      btnBuildClear: "↩ 다시 선택",
      btnBuildCheck: "✅ 정답 확인",
      buildPlaceholder: "아래 단어 블록을 순서대로 눌러 문장을 완성해 보세요",
      listenPrompt: "🎧 소리를 잘 듣고 알맞은 뜻을 고르세요!",
      oxQuestionLabel: "이 뜻이 맞을까요?",
      buildPromptHint: "단어를 순서대로 조립해 보세요",
      labelQuizWrongTitle: "📝 틀린 문제 바로 복습",
      btnRetryWrong: "🔁 틀린 문제만 다시 풀기",
      btnSummaryNewQuiz: "🔄 새 퀴즈 도전",
      tapToListen: "🔊 터치해서 바로 듣기",
      wbTitle: "📚 한·베 자동 연동 단어장",
      wbSubAllPrefix: "📚 전체 단어장",
      wbSubDuePrefix: "🔁 복습장",
      wbSubAdd: "➕ 단어 추가",
      wbSearchPlaceholder: "🔍 전체 단어장 검색 (한국어·베트남어·발음·주제)",
      btnWbPlayLoop: "▶ 자동",
      btnWbStopLoop: "⏹ 멈춤",
      btnWbHideSource: "🙈 뜻 가리기",
      btnWbHideTarget: "🙈 외국어",
      btnWbToggleFilter: "🔍 필터",
      btnWbCardPlay: "🔊 듣기",
      btnWbCardSlow: "🐢 천천히",
      btnWbCardAgain: "🔁 몰라요",
      btnWbCardKnown: "✅ 외웠어요!",
      btnWbRandom: "🔀 랜덤",
      wbSwipeHint: "👈 좌우로 밀거나 아래 버튼으로 1개씩 넘기세요 👉",
      wbCatAll: "전체 주제",
      wbStatusAll: "전체 상태",
      wbStatusStar: "⭐ 즐겨찾기",
      wbStatusUnstudied: "📌 미학습",
      wbStatusMastered: "✅ 암기완료",
      wbStatusDue: "🔁 복습필요",
      wbLoadMorePrefix: "⬇ 50개 더 보기",
      btnWbScrollTop: "⬆ 맨 위로",
      wbEmpty: "조건에 맞는 단어가 없어요. 필터를 초기화해 보세요!",
      starSave: "☆ 저장",
      starSaved: "⭐ 저장됨",
      wbJumpCard: "📖 카드",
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
      footerFree: "💰 100% 무료 순수 웹앱 v8.6 (2,000개 표현 + 기초 + 32개 역할극 · 느린 하노이 북부 & 서울)",
      footerIosTip: "📱 아이폰: Safari 공유 → '홈 화면에 추가'로 앱처럼 사용!",
      speakGreat: "🌟 완벽에 가까워요! 원어민처럼 자연스러워요.",
      speakGood: "👍 아주 좋아요! 한 번 더 듣고 말하면 더 정확해져요.",
      speakTry: "💪 좋아요! '천천히'로 다시 듣고 따라 해볼까요?",
      deleteLabel: "삭제",
      allCategory: "전체",
      searchPlaceholder: "🔍 2,000개 표현 검색 (예: 병원, 품질, 커피, xin chào)",
      noSearchResult: "검색 결과가 없어요. 다른 단어로 검색해 보세요.",
      quizCountUnit: "문제",
      dlgPlayLine: "🔊 듣기",
      dlgSlowLine: "🐢 천천히",
      btnDlgModeStudy: "🎧 전체 듣기·보기",
      btnDlgModeRoleplay: "🎭 티키타카 역할극",
      rpRolePrefix: "👤 내가 ",
      btnRpHideCue: "🙈 내 대사 가리기",
      btnRpShowCue: "👀 내 대사 보기",
      btnRpStart: "▶ 역할극 시작",
      rpTurnLabel: "🎤 내 차례! 아래 의미를 보고 직접 말해 보세요",
      rpMicText: "누르고 말하기",
      btnRpHintAudio: "🔊 모범 발음",
      btnRpSelfPass: "👍 말했어요 → 다음",
      rpDoneTitle: "🎉 역할극 완주!",
      btnRpSwapRetry: "🔄 역할 바꿔서 다시 도전 (A ↔ B)",
      btnRpReplay: "🔁 같은 역할 다시 하기",
      rpPartnerWait: "🔊 상대방이 말하고 있어요...",
      rpDoneSummaryText: "대화를 끝까지 주고받았어요! 역할을 바꿔서도 도전해 보세요.",
      rpScoreMsg: "발음 일치도: ",
      labelAiTitle: "📹 AI 원어민 영상통화 선생님",
      labelAiAutoSpeak: "🔊 자동 읽기",
      btnAiReset: "🔄 새 통화",
      btnAiToggleSettings: "⚙️ 고속 키 설정",
      btnAiViewVideo: "📹 영상통화",
      btnAiViewChat: "💬 채팅 보기",
      labelVcHandsFree: "🔄 자동 이어듣기",
      lblVcSub: "자막",
      lblVcHint: "힌트",
      lblVcReplay: "다시듣기",
      lblVcEnd: "종료",
      vcReportTitle: "📊 오늘의 영상통화 성적표",
      btnVcCallAgain: "📞 다시 통화하기",
      btnVcOpenChatLog: "💬 전체 대화 보기",
      labelAiSettingsDesc: "키 없이도 무료 공용 AI로 바로 영상통화됩니다! 1초 컷 고속 모드를 원하실 때만 무료 Groq/Gemini 키 또는 Cloudflare 주소를 입력하세요.",
      labelAiProxyUrl: "🌐 공용 중계 서버 URL (Cloudflare Workers)",
      labelAiDirectKey: "🔑 개인 무료 API 키 (선택: Groq gsk_... 또는 Gemini AIza...)",
      btnAiSaveSettings: "💾 설정 저장",
      btnAiTestConn: "🔌 연결 테스트",
      btnAiHideSettings: "🙈 숨기기",
      btnAiSend: "전송",
      labelAiSuggestions: "💬 이렇게 답해 보세요 (🔊 듣기 · 탭하면 즉시 전송)",
      aiVoiceIdle: "탭해서 말하기 (말 끝나면 한 번 더 탭 → 즉시 전송!)",
      aiVoiceStopSend: "말 끝! 지금 바로 전송",
      aiVoiceTranscribing: "⚡ 초고속 음성 인식 중...",
      aiVoiceCancel: "✕ 취소",
      labelAiMicLang: "🎤 내가 말할 언어:",
      aiCorrTitle: "✏️ 더 자연스러운 원어민 표현",
      aiPlaceholder: "직접 입력하거나 위 음성 버튼을 눌러 말해보세요...",
      aiWelcome: "안녕하세요! 하노이 북부 원어민 AI 선생님이에요. 위에서 상황을 고르고 편하게 말을 걸어 보세요!",
      aiStatusProxy: "🟢 공용 고속 서버 연결됨",
      aiStatusDirectGroq: "🟢 Groq 초고속 모드 연결됨",
      aiStatusDirectGemini: "🟢 Gemini 고속 모드 연결됨",
      aiStatusUnset: "🟢 무료 공용 AI (5~8초) · 터치해 Groq키 넣으면 0.5초 초고속!",
      aiThinking: "선생님이 답변을 생각하고 있어요...",
      aiQuotaErr: "오늘 공용 무료 AI 한도가 마감되었어요! 내일 다시 이용하시거나 ⚙️에서 본인 무료 Groq 키를 입력해 바로 이어갈 수 있어요.",
      aiSavedMsg: "✅ 저장되었습니다!",
      aiNeedConfig: "먼저 오른쪽 위 '⚙️ 서버/키 설정'에서 Cloudflare 서버 URL 또는 무료 Groq/Gemini 키를 입력해 주세요.",
    },
    vi_to_ko: {
      appTitle: "Phòng Học Hàn - Việt Miễn Phí",
      appSubtitle: "2.150 câu · Sơ cấp 1 (15 bài) · Lịch · Dịch Papago · 37 nhập vai",
      labelStudied: "Đã học",
      labelMastered: "Đã thuộc",
      labelDue: "Cần ôn tập",
      labelAudioSpeed: "🔊 Tốc độ",
      badgeFree: "v10.5 · 0đ",
      tabLearn: "📖 Học",
      tabTranslate: "🌐 Dịch",
      tabBasics: "🔤 Cơ bản·Lịch",
      tabDialogue: "🎭 Nhập vai",
      tabSpeak: "🎤 Nói",
      tabQuiz: "🎯 Quiz",
      tabReview: "📚 Sổ từ",
      btnPlayNormal: "🔊 Nghe",
      btnPlaySlow: "🐢 Nghe chậm",
      labelExample: "Câu ví dụ",
      btnPlayExample: "🔊 Nghe ví dụ",
      btnNeedReview: "🔁 Xem lại sau",
      btnKnown: "✅ Đã hiểu!",
      btnPrev: "⬅ Trước",
      btnNext: "Tiếp ➡",
      labelQuickList: "Danh sách bài học trong cấp độ này (bấm để chuyển nhanh)",
      btnBasicsVi: "🇻🇳 6 thanh điệu & chữ tiếng Việt",
      btnBasicsKo: "🇰🇷 Bảng chữ cái Hangul & Batchim",
      btnBasicsCal: "📅 Lịch · Thứ · Ngày",
      labelCalLiveTitle: "📅 Lịch tương tác Hàn - Việt (Bấm ngày để nghe!)",
      labelCalLiveDesc: "Tự động đánh dấu Hôm kia · Hôm qua · Hôm nay · Ngày mai · Ngày kia.",
      btnCalToday: "Hôm nay",
      btnCalSpeakSelected: "🔊 Nghe ngày đã chọn",
      labelCalRelTitle: "⏳ Hôm kia · Hôm qua · Hôm nay · Ngày mai · Ngày kia",
      labelCalRelDesc: "Bấm theo thứ tự thời gian để nghe phát âm tiếng Hàn chuẩn Seoul.",
      btnPlayAllRelDays: "▶ Nghe liền",
      labelCalWdTitle: "📆 Thứ Hai ~ Chủ Nhật (7 ngày trong tuần)",
      labelCalWdDesc: "Tiếng Hàn dùng 7 chữ Hán-Hàn + 요일: 월·화·수·목·금·토·일!",
      btnPlayAllWeekdays: "▶ Nghe 7 thứ",
      labelCalPeriodTitle: "🔄 Tuần trước · Tuần này · Tuần sau · Năm ngoái · Năm nay",
      labelCalMonthTitle: "🌸 Tháng 1 ~ Tháng 12 & 4 mùa",
      btnPlayAllMonths: "▶ Nghe 12 tháng",
      labelCalSenTitle: "💬 6 câu giao tiếp về Lịch & Thứ thực tế",
      labelCalQuizTitle: "🎯 Quiz nhanh Lịch & Thứ",
      labelCalQuizDesc: "Thử đoán nhanh các thứ và hôm qua / hôm nay / ngày mai nhé!",
      labelViTonesTitle: "🎵 So sánh 6 thanh điệu tiếng Việt (Bấm để nghe!)",
      labelViTonesDesc: "Cùng âm 'ma' và 'ba' nhưng đổi thanh điệu sẽ thành 6 nghĩa khác nhau.",
      btnPlayAllTones: "▶ Nghe liền 6 thanh",
      labelViSpecialTitle: "🔤 12 nguyên âm & phụ âm đặc biệt tiếng Việt",
      labelKoConsTitle: "🇰🇷 14 Phụ âm cơ bản tiếng Hàn — Bấm để nghe phát âm chuẩn",
      labelKoVowelTitle: "🇰🇷 10 Nguyên âm cơ bản tiếng Hàn — Bấm để nghe phát âm chuẩn",
      labelKoDoubleTitle: "🇰🇷 5 Phụ âm căng & Quy tắc âm cuối (Batchim)",
      btnDlgPlayAll: "▶ Nghe cả đoạn hội thoại",
      btnDlgStop: "⏹ Dừng lại",
      btnDlgHideTrans: "🙈 Ẩn bản dịch",
      btnDlgShowTrans: "👀 Hiện bản dịch",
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
      btnQuizAudio: "🔊 Nghe",
      btnQuizSlow: "🐢 Chậm",
      btnQuizNext: "Câu tiếp theo ➡",
      quizCorrect: "🎉 Chính xác! Bạn làm rất tốt!",
      quizWrongPrefix: "Tiếc quá! Đáp án đúng là: ",
      quizDoneTitle: "Hoàn thành bài trắc nghiệm!",
      quizDoneDesc: "Bạn có thể bấm 'Đề mới' để luyện thêm nhé!",
      qModeChoice: "🧠 4 đáp án",
      qModeListen: "🎧 Nghe",
      qModeOx: "⚡ Đúng/Sai",
      qModeBuild: "🧩 Ghép câu",
      qScopeLevel: "Cấp độ này",
      qScopeDue: "Câu cần ôn",
      qScopeAll: "Tất cả 2.000",
      qHintOn: "💡 Gợi ý BẬT",
      qHintOff: "🙈 Gợi ý TẮT",
      labelOxTrue: "Đúng rồi!",
      labelOxFalse: "Sai rồi!",
      btnBuildClear: "↩ Chọn lại",
      btnBuildCheck: "✅ Kiểm tra",
      buildPlaceholder: "Bấm lần lượt các từ bên dưới để ghép thành câu đúng",
      listenPrompt: "🎧 Nghe thật kỹ và chọn nghĩa đúng!",
      oxQuestionLabel: "Nghĩa này đúng hay sai?",
      buildPromptHint: "Hãy ghép các từ theo đúng thứ tự",
      labelQuizWrongTitle: "📝 Ôn ngay các câu làm sai",
      btnRetryWrong: "🔁 Làm lại câu sai",
      btnSummaryNewQuiz: "🔄 Đề mới",
      tapToListen: "🔊 Chạm để nghe ngay",
      wbTitle: "📚 Sổ Từ Vựng Tự Động Đồng Bộ",
      wbSubAllPrefix: "📚 Tất cả từ",
      wbSubDuePrefix: "🔁 Ôn tập",
      wbSubAdd: "➕ Thêm từ",
      wbSearchPlaceholder: "🔍 Tìm trong toàn bộ sổ từ (Hàn · Việt · Phát âm)",
      btnWbPlayLoop: "▶ Tự động",
      btnWbStopLoop: "⏹ Dừng",
      btnWbHideSource: "🙈 Ẩn nghĩa",
      btnWbHideTarget: "🙈 Ẩn từ",
      btnWbToggleFilter: "🔍 Lọc",
      btnWbCardPlay: "🔊 Nghe",
      btnWbCardSlow: "🐢 Chậm",
      btnWbCardAgain: "🔁 Chưa nhớ",
      btnWbCardKnown: "✅ Đã thuộc!",
      btnWbRandom: "🔀 Ngẫu nhiên",
      wbSwipeHint: "👈 Vuốt trái/phải hoặc bấm nút để chuyển từng từ 👉",
      wbCatAll: "Tất cả chủ đề",
      wbStatusAll: "Mọi trạng thái",
      wbStatusStar: "⭐ Yêu thích",
      wbStatusUnstudied: "📌 Chưa học",
      wbStatusMastered: "✅ Đã thuộc",
      wbStatusDue: "🔁 Cần ôn",
      wbLoadMorePrefix: "⬇ Xem thêm 50 từ",
      btnWbScrollTop: "⬆ Lên đầu",
      wbEmpty: "Không có từ nào phù hợp bộ lọc!",
      starSave: "☆ Lưu",
      starSaved: "⭐ Đã lưu",
      wbJumpCard: "📖 Thẻ",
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
      footerFree: "💰 Web App miễn phí v8.6 (2.000 câu + Cơ bản + 32 nhập vai · Giọng Hà Nội chậm & Seoul)",
      footerIosTip: "📱 iPhone: Bấm Chia sẻ trên Safari → 'Thêm vào MH chính'!",
      speakGreat: "🌟 Phát âm rất chuẩn! Tự nhiên như người bản xứ.",
      speakGood: "👍 Khá tốt rồi! Nghe lại và đọc thêm một lần nữa nhé.",
      speakTry: "💪 Cố lên! Hãy bấm 'Nghe chậm' rồi thử đọc lại nhé.",
      deleteLabel: "Xóa",
      allCategory: "Tất cả",
      searchPlaceholder: "🔍 Tìm trong 2.000 câu (VD: bệnh viện, cà phê, 안녕)",
      noSearchResult: "Không tìm thấy kết quả phù hợp. Hãy thử từ khóa khác.",
      quizCountUnit: " câu",
      dlgPlayLine: "🔊 Nghe",
      dlgSlowLine: "🐢 Chậm",
      btnDlgModeStudy: "🎧 Nghe & Xem toàn bộ",
      btnDlgModeRoleplay: "🎭 Nhập vai đối thoại",
      rpRolePrefix: "👤 Tôi đóng vai ",
      btnRpHideCue: "🙈 Ẩn lời thoại",
      btnRpShowCue: "👀 Hiện lời thoại",
      btnRpStart: "▶ Bắt đầu nhập vai",
      rpTurnLabel: "🎤 Đến lượt bạn! Hãy nhìn nghĩa và nói to câu trả lời",
      rpMicText: "Bấm để nói",
      btnRpHintAudio: "🔊 Nghe mẫu",
      btnRpSelfPass: "👍 Đã nói → Tiếp",
      rpDoneTitle: "🎉 Hoàn thành nhập vai!",
      btnRpSwapRetry: "🔄 Đổi vai luyện lại (A ↔ B)",
      btnRpReplay: "🔁 Luyện lại vai này",
      rpPartnerWait: "🔊 Đối phương đang nói...",
      rpDoneSummaryText: "Bạn đã hoàn thành toàn bộ đoạn hội thoại! Hãy thử đổi vai nhé.",
      rpScoreMsg: "Độ chính xác: ",
      labelAiTitle: "📹 Gọi Video 1:1 với Gia sư AI Bản xứ",
      labelAiAutoSpeak: "🔊 Tự động đọc",
      btnAiReset: "🔄 Cuộc gọi mới",
      btnAiToggleSettings: "⚙️ Key tăng tốc",
      btnAiViewVideo: "📹 Gọi Video",
      btnAiViewChat: "💬 Xem Chat",
      labelVcHandsFree: "🔄 Tự động nghe tiếp",
      lblVcSub: "Phụ đề",
      lblVcHint: "Gợi ý",
      lblVcReplay: "Nghe lại",
      lblVcEnd: "Kết thúc",
      vcReportTitle: "📊 Bảng điểm cuộc gọi hôm nay",
      btnVcCallAgain: "📞 Gọi lại lần nữa",
      btnVcOpenChatLog: "💬 Xem toàn bộ hội thoại",
      labelAiSettingsDesc: "Có thể gọi video AI miễn phí ngay không cần key! Chỉ cần nhập Groq/Gemini Key hoặc Cloudflare URL nếu bạn muốn phản hồi siêu tốc 1 giây.",
      labelAiProxyUrl: "🌐 URL Máy chủ Trung gian (Cloudflare Workers)",
      labelAiDirectKey: "🔑 API Key miễn phí cá nhân (Tùy chọn: Groq gsk_... hoặc Gemini AIza...)",
      btnAiSaveSettings: "💾 Lưu cài đặt",
      btnAiTestConn: "🔌 Kiểm tra kết nối",
      btnAiHideSettings: "🙈 Ẩn",
      btnAiSend: "Gửi",
      labelAiSuggestions: "💬 Gợi ý trả lời (🔊 Nghe thử · Bấm để gửi ngay)",
      aiVoiceIdle: "Bấm để nói (Nói xong bấm lại → Gửi ngay lập tức!)",
      aiVoiceStopSend: "Nói xong! Gửi ngay",
      aiVoiceTranscribing: "⚡ Đang nhận diện giọng nói siêu tốc...",
      aiVoiceCancel: "✕ Hủy",
      labelAiMicLang: "🎤 Ngôn ngữ bạn nói:",
      aiCorrTitle: "✏️ Cách nói tự nhiên như người bản xứ",
      aiPlaceholder: "Nhập tin nhắn hoặc bấm nút giọng nói ở trên...",
      aiWelcome: "Xin chào! Mình là gia sư AI tiếng Hàn chuẩn Seoul. Chọn tình huống ở trên và bắt đầu trò chuyện tự do nhé!",
      aiStatusProxy: "🟢 Đã kết nối máy chủ tốc độ cao",
      aiStatusDirectGroq: "🟢 Đã kết nối Groq siêu tốc",
      aiStatusDirectGemini: "🟢 Đã kết nối Gemini tốc độ cao",
      aiStatusUnset: "🟢 AI miễn phí sẵn sàng (Không cần Key · Bấm để cài đặt)",
      aiThinking: "Gia sư AI đang trả lời...",
      aiQuotaErr: "Hạn mức miễn phí hôm nay đã hết! Hãy thử lại vào ngày mai hoặc nhập Groq Key cá nhân trong ⚙️.",
      aiSavedMsg: "✅ Đã lưu cài đặt!",
      aiNeedConfig: "Vui lòng bấm '⚙️ Cài đặt Server/Key' để nhập URL Cloudflare Worker hoặc Key Groq/Gemini miễn phí.",
    },
  };

  const rawData = window.KR_VN_DATA || {
    levels: [],
    items: [],
    basics: { vi_tones: [], vi_special: [], ko_consonants: [], ko_vowels: [], ko_double_batchim: [] },
    dialogues: [],
  };

  const state = {
    direction: "ko_to_vi",
    level: "kinder",
    mode: "learn",
    basicsSubtab: "vi",
    calYear: new Date().getFullYear(),
    calMonth: new Date().getMonth(),
    calSelectedIso: "",
    calQuizStreak: 0,
    calQuizCurrent: null,
    levels: rawData.levels,
    basics: rawData.basics || { vi_tones: [], vi_special: [], ko_consonants: [], ko_vowels: [], ko_double_batchim: [] },
    dialogues: rawData.dialogues || [],
    dialogueFilterLevel: "all",
    activeDialogueId: (rawData.dialogues && rawData.dialogues[0] && rawData.dialogues[0].id) || null,
    dlgSubMode: "study", // "study" | "roleplay"
    hideDlgTrans: false,
    rp: {
      userRole: "A", // "A" | "B"
      hideCue: false,
      running: false,
      stepIndex: 0,
      scores: [],
    },
    sequenceAbort: false,
    globalPlaybackRate: 1.0,
    playbackRateVi: 1.0,
    playbackRateKo: 1.0,
    builtinItems: rawData.items.map((x) => Object.assign({}, x, { is_custom: false })),
    customItems: [],
    progressMap: {},
    starsMap: {},
    wb: {
      subtab: "all", // "all" | "due" | "add"
      level: "ALL",
      category: "ALL",
      status: "all",
      query: "",
      hideSource: false,
      hideTarget: false,
      index: 0,
      playing: false,
      loopMode: "ko_vi", // "ko_vi" | "vi_ko" | "target"
    },
    commute: {
      playing: false,
      scope: "level",
      wakeLock: null,
    },
    streak: {
      dailyGoal: 10,
      streakDays: 0,
      lastDate: "",
      todayDate: "",
      todayCount: 0,
    },
    allLevelItems: [],
    items: [],
    selectedCategory: "ALL",
    searchQuery: "",
    currentIndex: 0,
    quiz: {
      qmode: "choice", // "choice" | "listen" | "ox" | "build"
      scope: "level", // "level" | "due" | "all"
      showHints: true,
      questions: [],
      index: 0,
      score: 0,
      streak: 0,
      bestStreak: 0,
      wrongItems: [],
      buildPicked: [],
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
      // Ignore private-mode storage errors
    }
  }

  function loadLocalStorage() {
    state.progressMap = readJson(STORAGE_KEYS.PROGRESS, {});
    state.customItems = readJson(STORAGE_KEYS.CUSTOM, []);
    state.starsMap = readJson(STORAGE_KEYS.STARS, {});
    const prefs = readJson(STORAGE_KEYS.PREFS, {});
    if (prefs.direction === "ko_to_vi" || prefs.direction === "vi_to_ko") {
      state.direction = prefs.direction;
    }
    if (["kinder", "elementary", "teen", "adult"].includes(prefs.level)) {
      state.level = prefs.level;
    }
    const savedRate = typeof prefs.globalPlaybackRateV11 === "number"
      ? prefs.globalPlaybackRateV11
      : (typeof prefs.playbackRateViV7 === "number" ? prefs.playbackRateViV7 : 1.0);
    if (savedRate >= 0.65 && savedRate <= 1.3) {
      state.globalPlaybackRate = savedRate;
      state.playbackRateVi = savedRate;
      state.playbackRateKo = savedRate;
    }
    if (["ko_vi", "vi_ko", "target"].includes(prefs.wbLoopMode)) {
      state.wb.loopMode = prefs.wbLoopMode;
    }
    state.basicsSubtab = state.direction === "ko_to_vi" ? "vi" : "ko";
  }

  function savePrefs() {
    writeJson(STORAGE_KEYS.PREFS, {
      direction: state.direction,
      level: state.level,
      globalPlaybackRateV11: state.globalPlaybackRate,
      playbackRateViV7: state.globalPlaybackRate,
      playbackRateKo: state.globalPlaybackRate,
      wbLoopMode: state.wb.loopMode || "ko_vi",
    });
  }

  const IS_IOS = /iPad|iPhone|iPod/.test(navigator.userAgent) ||
    (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  const IS_IOS_STANDALONE = IS_IOS && Boolean(
    window.navigator.standalone ||
    (window.matchMedia && window.matchMedia("(display-mode: standalone)").matches)
  );

  // v11.3: ONE Unified Global Speed Preset synced identically across ALL modes (Learn, Dialogue Loop, Wordbook Auto, Commute Loop, Quiz, Translator!)
  const GLOBAL_SPEED_PRESETS = [0.7, 0.85, 1.0, 1.15];

  function getActiveSpeedRate(_lang) {
    return Number(state.globalPlaybackRate || 1.0);
  }

  function setGlobalSpeedRate(rate) {
    const clean = Math.max(0.65, Math.min(1.3, Number(rate) || 1.0));
    state.globalPlaybackRate = clean;
    state.playbackRateVi = clean;
    state.playbackRateKo = clean;
    savePrefs();
    renderSpeedButtons();
    if (audioPlayer && !audioPlayer.paused) {
      try {
        audioPlayer.defaultPlaybackRate = clean;
        audioPlayer.playbackRate = clean;
      } catch (_e) { /* ignore */ }
    }
  }

  function getEffectiveRate(slow = false, _lang = null) {
    const base = getActiveSpeedRate();
    return slow ? Math.max(0.6, Number((base * 0.82).toFixed(2))) : base;
  }

  function getTtsRate(slow = false, _lang = null) {
    const base = getEffectiveRate(slow);
    return IS_IOS ? Math.max(0.55, Number((base * 0.92).toFixed(2))) : base;
  }

  function renderSpeedButtons() {
    const current = getActiveSpeedRate();
    const containers = document.querySelectorAll("#speedBtns, .speed-btns-sync");
    containers.forEach((wrap) => {
      wrap.innerHTML = "";
      GLOBAL_SPEED_PRESETS.forEach((rate) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = `speed-btn ${Math.abs(rate - current) < 0.01 ? "active" : ""}`;
        btn.dataset.rate = String(rate);
        btn.textContent = `${rate}x`;
        btn.addEventListener("click", () => setGlobalSpeedRate(rate));
        wrap.appendChild(btn);
      });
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

  let ttsUnlocked = false;
  // Tiny 44-byte silent WAV to unlock iOS Safari <audio> autoplay synchronously on user tap
  const SILENT_WAV_URI = "data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA";

  let speechSynthUnlocked = false;
  let audioElementUnlocked = false;

  function unlockSpeechSynthesis(skipAudioEl = false) {
    if (!speechSynthUnlocked && "speechSynthesis" in window) {
      speechSynthUnlocked = true;
      try {
        const silent = new SpeechSynthesisUtterance("");
        silent.volume = 0;
        window.speechSynthesis.speak(silent);
      } catch (_e) { /* ignore */ }
    }
    if (!skipAudioEl && !audioElementUnlocked && audioPlayer && audioPlayer.paused && !audioPlayer.src) {
      audioElementUnlocked = true;
      ttsUnlocked = true;
      try {
        audioPlayer.muted = false;
        audioPlayer.src = SILENT_WAV_URI;
        const p = audioPlayer.play();
        if (p && typeof p.catch === "function") p.catch(() => {});
      } catch (_e) { /* ignore */ }
    }
  }

  // Unlock iOS Safari WebKit speechSynthesis on very first user gesture (without touching audioPlayer.src!)
  (function bindIosGestureUnlock() {
    const onFirstGesture = () => {
      unlockSpeechSynthesis(true);
      document.removeEventListener("touchstart", onFirstGesture, true);
      document.removeEventListener("pointerdown", onFirstGesture, true);
    };
    document.addEventListener("touchstart", onFirstGesture, { capture: true, passive: true });
    document.addEventListener("pointerdown", onFirstGesture, { capture: true, passive: true });
  })();

  function pickBestVoice(lang) {
    if (!("speechSynthesis" in window)) return null;
    const voices = window.speechSynthesis.getVoices() || [];
    const prefix = lang === "vi" ? "vi" : "ko";
    // STRICT Northern Hanoi voices ONLY (ban Southern Ho Chi Minh 'linh', 'hoaimy', 'namminh'!)
    const preferred = lang === "vi"
      ? ["google", "an", "hanoi", "north"]
      : ["sunhi", "injoon", "yuna", "sora", "google"];
    const matching = voices.filter((v) => (v.lang || "").toLowerCase().startsWith(prefix));
    if (!matching.length) return null;
    for (const kw of preferred) {
      const hit = matching.find((v) => (v.name || "").toLowerCase().includes(kw));
      if (hit) return hit;
    }
    return matching[0];
  }

  function splitTtsChunks(text, maxLen = 170) {
    const clean = String(text || "").replace(/\s+/g, " ").trim();
    if (!clean) return [];
    if (clean.length <= maxLen) return [clean];
    const parts = clean.split(/(?<=[.!?。,;])\s+/);
    const out = [];
    let cur = "";
    for (const p of parts) {
      if ((cur + " " + p).trim().length <= maxLen) {
        cur = (cur + " " + p).trim();
      } else {
        if (cur) out.push(cur);
        cur = p.slice(0, maxLen);
      }
    }
    if (cur) out.push(cur);
    return out;
  }

  let dynamicSpeakToken = 0;
  let audioToken = 0;
  let activeSeqToken = 0;
  let pendingAudioDone = null;

  function setAudioStopUi(playing) {
    const btn = $("btnStopAudioTop");
    if (btn) btn.classList.toggle("hidden", !playing);
    const stat = $("mobileStatMini");
    if (stat) stat.classList.toggle("hidden", Boolean(playing));
  }

  function clearAudioHandlers() {
    if (!audioPlayer) return;
    audioPlayer.onloadedmetadata = null;
    audioPlayer.oncanplay = null;
    audioPlayer.onplay = null;
    audioPlayer.onplaying = null;
    audioPlayer.onended = null;
    audioPlayer.onerror = null;
  }

  let fallbackAudioEl = null;

  function stopAllAudio(forNextTrack = false) {
    audioToken += 1;
    dynamicSpeakToken += 1;
    if (pendingAudioDone) {
      const fn = pendingAudioDone;
      pendingAudioDone = null;
      try { fn(false); } catch (_e) { /* ignore */ }
    }
    try {
      clearAudioHandlers();
      if (fallbackAudioEl) {
        try { fallbackAudioEl.onended = null; fallbackAudioEl.onerror = null; fallbackAudioEl.pause(); } catch (_e) { /* ignore */ }
        fallbackAudioEl = null;
      }
      // On iOS Safari, avoid redundant pause()+currentTime=0 on an already-paused/ended element right before swapping src!
      if (audioPlayer && !audioPlayer.paused && !audioPlayer.ended) {
        audioPlayer.pause();
      }
      if (!forNextTrack && audioPlayer && audioPlayer.readyState >= 2) {
        try { audioPlayer.currentTime = 0; } catch (_e) { /* ignore */ }
      }
      const mv = $("myVoicePlayer");
      if (mv && !mv.paused) {
        mv.pause();
        try { mv.currentTime = 0; } catch (_e) { /* ignore */ }
      }
    } catch (_e) { /* ignore */ }
    if ("speechSynthesis" in window) {
      try {
        if (window.speechSynthesis.speaking || window.speechSynthesis.pending) {
          window.speechSynthesis.cancel();
        }
      } catch (_e) { /* ignore */ }
    }
    setAudioStopUi(false);
  }

  function speakNativeSpeechSynth(text, lang, slow = false) {
    return new Promise((resolve) => {
      if (!text || !("speechSynthesis" in window)) {
        resolve(false);
        return;
      }
      const myToken = ++audioToken;
      let settled = false;
      const done = (ok = true) => {
        if (settled) return;
        settled = true;
        clearTimeout(timer);
        if (pendingAudioDone === done) pendingAudioDone = null;
        if (myToken === audioToken) setAudioStopUi(false);
        resolve(ok);
      };
      pendingAudioDone = done;
      const timer = setTimeout(() => done(false), 12000);
      try {
        if (window.speechSynthesis.speaking || window.speechSynthesis.pending) {
          window.speechSynthesis.cancel();
        }
      } catch (_e) { /* ignore */ }
      const utter = new SpeechSynthesisUtterance(text);
      utter.lang = lang === "vi" ? "vi-VN" : "ko-KR";
      const best = pickBestVoice(lang);
      if (best) utter.voice = best;
      utter.rate = getTtsRate(slow, lang);
      utter.onend = () => done(true);
      utter.onerror = () => done(false);
      setAudioStopUi(true);
      // iOS Safari REQUIRES synchronous speak() inside user gesture; Android Chrome needs 40ms after cancel()
      const doSpeak = () => {
        if (myToken !== audioToken || settled) {
          done(false);
          return;
        }
        try {
          window.speechSynthesis.speak(utter);
        } catch (_e) {
          done(false);
        }
      };
      if (IS_IOS) {
        doSpeak();
      } else {
        setTimeout(doSpeak, 40);
      }
    });
  }

  function buildOnlineTtsUrls(chunk, lang) {
    const clean = String(chunk || "").replace(/\s*\/\s*/g, ", ").replace(/\s+/g, " ").trim();
    const tl = lang === "vi" ? "vi" : "ko";
    const ttsSpeed = "1"; // v11.0: Preserve authentic 6-tone Hanoi pitch contour (slow uses playbackRate=0.78 + preservesPitch)
    const q = encodeURIComponent(clean);
    return [
      `https://translate.google.com/translate_tts?ie=UTF-8&client=tw-ob&tl=${tl}&ttsspeed=${ttsSpeed}&q=${q}`,
      `https://translate.googleapis.com/translate_tts?ie=UTF-8&client=gtx&tl=${tl}&q=${q}`,
    ];
  }

  function playOnlineTtsChunk(chunk, lang, slow, myToken, mirrorIdx = 0) {
    const urls = buildOnlineTtsUrls(chunk, lang);
    if (mirrorIdx >= urls.length) return Promise.resolve(false);
    const ttsUrl = urls[mirrorIdx];

    return new Promise((resolve) => {
      if (myToken !== audioToken) {
        resolve(false);
        return;
      }
      let settled = false;
      const done = (ok) => {
        if (settled) return;
        settled = true;
        clearTimeout(safetyTimer);
        if (pendingAudioDone === done) pendingAudioDone = null;
        if (myToken === audioToken) clearAudioHandlers();
        resolve(ok);
      };
      pendingAudioDone = done;
      const safetyTimer = setTimeout(() => done(false), 14000);

      try {
        const rate = getEffectiveRate(slow, lang);
        const enforceRate = () => {
          if (myToken !== audioToken) return;
          try {
            audioPlayer.defaultPlaybackRate = rate;
            audioPlayer.playbackRate = rate;
          } catch (_e) { /* ignore */ }
        };

        try { audioPlayer.referrerPolicy = "no-referrer"; } catch (_e) { /* ignore */ }
        audioPlayer.preservesPitch = true;
        audioPlayer.webkitPreservesPitch = true;
        audioPlayer.onloadedmetadata = enforceRate;
        audioPlayer.oncanplay = enforceRate;
        audioPlayer.onplay = enforceRate;
        audioPlayer.onended = () => done(myToken === audioToken);
        audioPlayer.onerror = () => {
          if (myToken !== audioToken) {
            done(false);
            return;
          }
          clearAudioHandlers();
          if (mirrorIdx + 1 < urls.length) {
            playOnlineTtsChunk(chunk, lang, slow, myToken, mirrorIdx + 1).then(done);
          } else {
            done(false);
          }
        };

        lastLoadedMp3Url = ttsUrl;
        audioPlayer.src = ttsUrl;
        enforceRate();
        setAudioStopUi(true);

        const p = audioPlayer.play();
        if (p && typeof p.catch === "function") {
          p.catch((err) => {
            if (myToken !== audioToken) {
              done(false);
              return;
            }
            if (err && err.name === "AbortError") {
              done(false);
              return;
            }
            if (mirrorIdx + 1 < urls.length) {
              playOnlineTtsChunk(chunk, lang, slow, myToken, mirrorIdx + 1).then(done);
            } else {
              done(false);
            }
          });
        }
      } catch (_e) {
        done(false);
      }
    });
  }

  function findBuiltinAudioIdByText(cleanText, lang) {
    const norm = String(cleanText || "").trim().toLowerCase();
    if (!norm || !state.builtinItems || !state.builtinItems.length) return null;
    for (let i = 0; i < state.builtinItems.length; i += 1) {
      const it = state.builtinItems[i];
      const val = (lang === "vi" ? it.vi : it.ko) || "";
      if (val.trim().toLowerCase() === norm) return it.id;
    }
    return null;
  }

  async function speakViaBrowserTTS(text, lang, slow = false) {
    const clean = String(text || "").replace(/\s*\/\s*/g, ", ").replace(/\s+/g, " ").trim();
    if (!clean) return false;

    // If this custom/dictionary phrase matches one of our 2,150 local Azure Neural MP3s, play the 100% local MP3!
    const matchedBuiltinId = findBuiltinAudioIdByText(clean, lang);
    if (matchedBuiltinId) {
      return await playMp3ById(matchedBuiltinId, lang, clean, slow);
    }

    // Warm up iOS speechSynthesis synchronously during tap so fallback still speaks if Google TTS returns 403!
    if (IS_IOS) unlockSpeechSynthesis(true);

    // 1st choice: Real <audio> MP3 stream (100% works on Korean Android phones even without vi-VN TTS voice pack!)
    // Started synchronously inside click handler to preserve Android Chrome / iOS Safari user gesture!
    stopAllAudio(true);
    const myToken = ++audioToken;
    const chunks = splitTtsChunks(clean, 150);
    let anyPlayed = false;

    for (let i = 0; i < chunks.length; i += 1) {
      if (myToken !== audioToken) return false;
      const ok = await playOnlineTtsChunk(chunks[i], lang, slow, myToken, 0);
      if (!ok) {
        if (myToken !== audioToken) return false;
        // 2nd choice (offline fallback): Native browser SpeechSynthesis
        const rem = chunks.slice(i).join(" ");
        return await speakNativeSpeechSynth(rem, lang, slow);
      }
      anyPlayed = true;
    }
    if (myToken === audioToken) setAudioStopUi(false);
    return anyPlayed;
  }

  function stopSequence() {
    activeSeqToken += 1;
    state.sequenceAbort = true;
    state.rp.running = false;
    state.wb.playing = false;
    state.commute.playing = false;
    releaseCommuteWakeLock();
    stopAllAudio();
    if (typeof stopSpeechPractice === "function") stopSpeechPractice(true);
    if (typeof stopVoiceRecorder === "function") stopVoiceRecorder(true);
    if (typeof stopRoleplayMic === "function") stopRoleplayMic(true);
    if ($("btnDlgStop")) $("btnDlgStop").classList.add("hidden");
    if ($("btnDlgPlayAll")) $("btnDlgPlayAll").classList.remove("hidden");
    if ($("btnWbStopLoop")) $("btnWbStopLoop").classList.add("hidden");
    if ($("btnWbPlayLoop")) $("btnWbPlayLoop").classList.remove("hidden");
    if ($("wbLoopStatus")) $("wbLoopStatus").classList.add("hidden");
    if ($("wbCardTargetWrap")) $("wbCardTargetWrap").classList.remove("wb-speaking-now");
    if ($("wbCardSourceWrap")) $("wbCardSourceWrap").classList.remove("wb-speaking-now");
    if ($("btnCommuteStop")) $("btnCommuteStop").classList.add("hidden");
    if ($("btnCommuteStart")) $("btnCommuteStart").classList.remove("hidden");
    if ($("commuteStatus")) $("commuteStatus").classList.add("hidden");
    document.querySelectorAll(".chat-bubble.speaking").forEach((el) => el.classList.remove("speaking"));
    document.querySelectorAll(".tone-card.playing").forEach((el) => el.classList.remove("playing"));
  }

  let lastLoadedMp3Url = "";

  function playMp3ById(audioId, lang, fallbackText, slow = false) {
    // 100% static local MP3 (Azure Neural Northern Hanoi VI & Seoul Neural KO)
    // v11.3c: Bulletproof iPhone Safari / PWA / KakaoTalk WebView / Android Chrome playback!
    stopAllAudio(true);
    const myToken = ++audioToken;
    const mp3Url = `./audio/${lang}/${audioId}.mp3?v=11.4`;

    return new Promise((resolve) => {
      let settled = false;
      const done = (ok) => {
        if (settled) return;
        settled = true;
        clearTimeout(safetyTimer);
        if (pendingAudioDone === done) pendingAudioDone = null;
        if (myToken === audioToken) {
          clearAudioHandlers();
          setAudioStopUi(false);
        }
        resolve(ok);
      };
      pendingAudioDone = done;
      const safetyTimer = setTimeout(() => done(false), 15000);

      const showAudioBlockedHint = () => {
        let tip = document.getElementById("audioHelpToast");
        if (!tip) {
          tip = document.createElement("div");
          tip.id = "audioHelpToast";
          tip.style.cssText = "position:fixed;left:50%;bottom:82px;transform:translateX(-50%);z-index:9999;max-width:92vw;background:#1e293b;color:#fff;padding:11px 16px;border-radius:14px;font-size:13px;font-weight:800;text-align:center;box-shadow:0 8px 24px rgba(0,0,0,0.35);line-height:1.4;";
          document.body.appendChild(tip);
        }
        tip.textContent = isKoUi()
          ? "🔇 아이폰 소리가 안 나오면 ① 측면 무음 스위치(주황색) 해제·볼륨 ↑ ② 카톡에서는 우측 하단 ⋮ → 'Safari로 열기'를 눌러주세요!"
          : "🔇 Nếu iPhone không có tiếng: ① Tắt công tắc im lặng bên hông & tăng âm lượng ② Mở bằng Safari nếu đang ở KakaoTalk/Zalo!";
        tip.style.display = "block";
        clearTimeout(tip._t);
        tip._t = setTimeout(() => { tip.style.display = "none"; }, 5000);
      };

      const rate = getEffectiveRate(slow, lang);
      const tryFreshAudioFallback = () => {
        if (myToken !== audioToken) { done(false); return; }
        try {
          const fresh = new Audio(mp3Url);
          fresh.playsInline = true;
          fresh.setAttribute("playsinline", "");
          fresh.muted = false;
          fresh.volume = 1.0;
          fresh.preservesPitch = true;
          fresh.webkitPreservesPitch = true;
          fallbackAudioEl = fresh;
          const applyFreshRate = () => {
            try {
              fresh.defaultPlaybackRate = rate;
              fresh.playbackRate = rate;
            } catch (_e) { /* ignore */ }
          };
          fresh.onloadedmetadata = applyFreshRate;
          fresh.onplay = applyFreshRate;
          fresh.onended = () => {
            if (fallbackAudioEl === fresh) fallbackAudioEl = null;
            done(myToken === audioToken);
          };
          fresh.onerror = () => {
            if (fallbackAudioEl === fresh) fallbackAudioEl = null;
            if (myToken === audioToken && fallbackText) {
              speakNativeSpeechSynth(fallbackText, lang, slow).then(() => done(false));
            } else {
              done(false);
            }
          };
          const fp = fresh.play();
          if (fp && typeof fp.catch === "function") {
            fp.catch(() => {
              if (fallbackAudioEl === fresh) fallbackAudioEl = null;
              if (myToken === audioToken && fallbackText) {
                speakNativeSpeechSynth(fallbackText, lang, slow).then(() => done(false));
              } else {
                showAudioBlockedHint();
                done(false);
              }
            });
          }
        } catch (_e) {
          if (myToken === audioToken && fallbackText) {
            speakNativeSpeechSynth(fallbackText, lang, slow).then(() => done(false));
          } else {
            done(false);
          }
        }
      };

      try {
        const enforceRate = () => {
          if (myToken !== audioToken) return;
          try {
            audioPlayer.defaultPlaybackRate = rate;
            audioPlayer.playbackRate = rate;
          } catch (_e) { /* ignore */ }
        };

        audioPlayer.preservesPitch = true;
        audioPlayer.webkitPreservesPitch = true;
        audioPlayer.onloadedmetadata = enforceRate;
        audioPlayer.oncanplay = enforceRate;
        audioPlayer.onplay = enforceRate;
        audioPlayer.onplaying = () => {
          audioElementUnlocked = true;
          enforceRate();
          setTimeout(() => {
            if (myToken === audioToken && !audioPlayer.paused) enforceRate();
          }, 60);
        };
        audioPlayer.onended = () => {
          if (myToken !== audioToken) {
            done(false);
            return;
          }
          done(true);
        };
        audioPlayer.onerror = () => {
          // NEVER trigger fallback if user stopped or switched track!
          if (myToken !== audioToken) {
            done(false);
            return;
          }
          clearAudioHandlers();
          lastLoadedMp3Url = "";
          tryFreshAudioFallback();
        };

        // v11.3c: NEVER call audioPlayer.load() right before play() (known iOS Safari WebKit AbortError/stall bug!)
        audioPlayer.muted = false;
        audioPlayer.volume = 1.0;
        const canReuse = lastLoadedMp3Url === mp3Url && !audioPlayer.error && audioPlayer.readyState >= 2;
        if (canReuse) {
          try { audioPlayer.currentTime = 0; } catch (_e) { /* ignore */ }
          enforceRate();
        } else {
          lastLoadedMp3Url = mp3Url;
          audioPlayer.src = mp3Url;
          if (!IS_IOS) enforceRate();
        }
        setAudioStopUi(true);

        const p = audioPlayer.play();
        if (p && typeof p.catch === "function") {
          p.catch((err) => {
            if (myToken !== audioToken) {
              done(false);
              return;
            }
            if (err && err.name === "NotAllowedError") {
              // If user-gesture blocked, still try fresh Audio / show clear iPhone hint
              showAudioBlockedHint();
              done(false);
              return;
            }
            // AbortError or wedged singleton <audio> on iOS Safari -> recover immediately with fresh Audio()!
            lastLoadedMp3Url = "";
            tryFreshAudioFallback();
          });
        }
      } catch (_e) {
        tryFreshAudioFallback();
      }
    });
  }

  function playItemAudio(item, lang, slow = false, keepSequence = false) {
    if (!item) return Promise.resolve(false);
    if (!keepSequence) {
      activeSeqToken += 1;
      state.sequenceAbort = true;
      state.rp.running = false;
      state.wb.playing = false;
      state.commute.playing = false;
      releaseCommuteWakeLock();
      if ($("btnDlgStop")) $("btnDlgStop").classList.add("hidden");
      if ($("btnDlgPlayAll")) $("btnDlgPlayAll").classList.remove("hidden");
      if ($("btnWbStopLoop")) $("btnWbStopLoop").classList.add("hidden");
      if ($("btnWbPlayLoop")) $("btnWbPlayLoop").classList.remove("hidden");
      if ($("wbLoopStatus")) $("wbLoopStatus").classList.add("hidden");
      if ($("wbCardTargetWrap")) $("wbCardTargetWrap").classList.remove("wb-speaking-now");
      if ($("wbCardSourceWrap")) $("wbCardSourceWrap").classList.remove("wb-speaking-now");
      if ($("btnCommuteStop")) $("btnCommuteStop").classList.add("hidden");
      if ($("btnCommuteStart")) $("btnCommuteStart").classList.remove("hidden");
      if ($("commuteStatus")) $("commuteStatus").classList.add("hidden");
    }
    const text = lang === "vi" ? item.vi : item.ko;
    if (!item.is_custom) {
      return playMp3ById(item.id, lang, text, slow);
    }
    return speakViaBrowserTTS(text, lang, slow);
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

    return { total: allItems.length, studied, mastered, dueCount: dueItems.length, dueItems, byLevel };
  }

  function markProgress(itemId, known, showFeedback = true) {
    const key = progKey(itemId, state.direction);
    const prev = state.progressMap[key];
    const nowMs = Date.now();
    const prevMastery = prev ? prev.mastery_level : 0;
    const newMastery = known ? Math.min(5, prevMastery + 1) : Math.max(0, prevMastery - 1);
    const days = SRS_DAYS[newMastery] ?? 1;

    state.progressMap[key] = {
      mastery_level: newMastery,
      review_count: (prev ? prev.review_count : 0) + 1,
      correct_count: (prev ? prev.correct_count : 0) + (known ? 1 : 0),
      next_review_ms: nowMs + days * 24 * 60 * 60 * 1000,
      last_studied_ms: nowMs,
    };

    writeJson(STORAGE_KEYS.PROGRESS, state.progressMap);
    recordDailyActivity(1);
    if (showFeedback) {
      $("learnFeedback").textContent = known ? t("msgKnown") : t("msgReview");
    }
    renderAll();
  }

  function applyStaticLabels() {
    document.documentElement.lang = state.direction === "ko_to_vi" ? "ko" : "vi";
    const idMap = [
      "appTitle", "appSubtitle", "labelStudied", "labelMastered", "labelDue", "labelAudioSpeed", "badgeFree",
      "btnPlayNormal", "btnPlaySlow", "labelExample", "btnPlayExample", "btnNeedReview",
      "btnKnown", "labelQuickList", "btnBasicsVi", "btnBasicsKo", "btnBasicsCal", "labelViTonesTitle",
      "labelCalLiveTitle", "labelCalLiveDesc", "btnCalToday", "btnCalSpeakSelected",
      "labelCalRelTitle", "labelCalRelDesc", "btnPlayAllRelDays",
      "labelCalWdTitle", "labelCalWdDesc", "btnPlayAllWeekdays",
      "labelCalPeriodTitle", "labelCalMonthTitle", "btnPlayAllMonths",
      "labelCalSenTitle", "labelCalQuizTitle", "labelCalQuizDesc",
      "labelViTonesDesc", "btnPlayAllTones", "labelViSpecialTitle", "labelKoConsTitle",
      "labelKoVowelTitle", "labelKoDoubleTitle", "btnDlgPlayAll", "btnDlgStop",
      "btnSpeakListen", "btnSpeakSlow", "btnSelfSpeakDone", "labelYouSaid",
      "btnRestartQuiz", "btnQuizAudio", "btnQuizSlow", "btnQuizNext", "labelDueList", "labelAddCustom",
      "qModeChoice", "qModeListen", "qModeOx", "qModeBuild",
      "labelOxTrue", "labelOxFalse", "btnBuildClear", "btnBuildCheck",
      "labelQuizWrongTitle", "btnRetryWrong", "btnSummaryNewQuiz",
      "labelFormLevel", "labelFormKo", "labelFormVi", "labelFormPron", "btnAddCustom",
      "footerFree", "footerIosTip",
      "btnDlgModeStudy", "btnDlgModeRoleplay", "btnRpStart", "rpTurnLabel",
      "rpMicText", "btnRpHintAudio", "btnRpSelfPass", "rpDoneTitle",
      "btnRpSwapRetry", "btnRpReplay",
    ];
    idMap.forEach((id) => {
      if ($(id)) $(id).textContent = t(id);
    });
    ["tabLearn", "tabTranslate", "tabBasics", "tabDialogue", "tabSpeak", "tabQuiz", "tabReview"].forEach((id) => {
      const el = $(id);
      if (!el) return;
      const raw = t(id) || "";
      const idx = raw.indexOf(" ");
      const ic = idx > 0 ? raw.slice(0, idx) : "";
      const tx = idx > 0 ? raw.slice(idx + 1) : raw;
      el.innerHTML = `<span class="tab-ic">${ic}</span><span class="tab-tx">${tx}</span>`;
    });
    $("btnRpHideCue").textContent = state.rp.hideCue ? t("btnRpShowCue") : t("btnRpHideCue");
    $("btnPrevCard").textContent = t("btnPrev");
    $("btnNextCard").textContent = t("btnNext");
    $("btnSpeakPrev").textContent = t("btnPrev");
    $("btnSpeakNext").textContent = t("btnNext");
    $("micBtnText").textContent = state.isListening ? t("micListening") : t("micBtnText");
    $("btnDlgToggleTrans").textContent = state.hideDlgTrans ? t("btnDlgShowTrans") : t("btnDlgHideTrans");
    $("searchInput").placeholder = t("searchPlaceholder");
    if ($("wbSearchInput")) $("wbSearchInput").placeholder = t("wbSearchPlaceholder");
    if ($("wbTitle")) $("wbTitle").textContent = t("wbTitle");
    if ($("wbSubAdd")) $("wbSubAdd").textContent = t("wbSubAdd");
    if ($("btnWbPlayLoop")) $("btnWbPlayLoop").textContent = t("btnWbPlayLoop");
    if ($("btnWbStopLoop")) $("btnWbStopLoop").textContent = t("btnWbStopLoop");
    if ($("btnWbHideSource")) $("btnWbHideSource").textContent = t("btnWbHideSource");
    if ($("btnWbHideTarget")) $("btnWbHideTarget").textContent = t("btnWbHideTarget");
    if ($("btnWbToggleFilter")) $("btnWbToggleFilter").textContent = t("btnWbToggleFilter");
    if ($("btnWbCardPlay")) $("btnWbCardPlay").textContent = t("btnWbCardPlay");
    if ($("btnWbCardSlow")) $("btnWbCardSlow").textContent = t("btnWbCardSlow");
    if ($("btnWbCardAgain")) $("btnWbCardAgain").textContent = t("btnWbCardAgain");
    if ($("btnWbCardKnown")) $("btnWbCardKnown").textContent = t("btnWbCardKnown");
    if ($("btnWbPrev")) $("btnWbPrev").textContent = t("btnPrev");
    if ($("btnWbNext")) $("btnWbNext").textContent = t("btnNext");
    if ($("btnWbRandom")) $("btnWbRandom").textContent = t("btnWbRandom");
    if ($("wbSwipeHint")) $("wbSwipeHint").textContent = t("wbSwipeHint");
    if ($("wbStatusSelect")) {
      const sopts = $("wbStatusSelect").options;
      if (sopts[0]) sopts[0].textContent = t("wbStatusAll");
      if (sopts[1]) sopts[1].textContent = t("wbStatusStar");
      if (sopts[2]) sopts[2].textContent = t("wbStatusUnstudied");
      if (sopts[3]) sopts[3].textContent = t("wbStatusMastered");
      if (sopts[4]) sopts[4].textContent = t("wbStatusDue");
    }

    Array.from($("quizCountSelect").options).forEach((opt) => {
      opt.textContent = `${opt.value}${t("quizCountUnit")}`;
    });
    if ($("quizScopeSelect")) {
      const opts = $("quizScopeSelect").options;
      if (opts[0]) opts[0].textContent = t("qScopeLevel");
      if (opts[1]) opts[1].textContent = t("qScopeDue");
      if (opts[2]) opts[2].textContent = t("qScopeAll");
    }
    if ($("btnQuizHintToggle")) {
      $("btnQuizHintToggle").textContent = state.quiz.showHints ? t("qHintOn") : t("qHintOff");
      $("btnQuizHintToggle").classList.toggle("active", state.quiz.showHints);
    }

    $("dirKoToVi").classList.toggle("active", state.direction === "ko_to_vi");
    $("dirViToKo").classList.toggle("active", state.direction === "vi_to_ko");
    const koUi = state.direction === "ko_to_vi";
    if ($("btnStopAudioTop")) $("btnStopAudioTop").textContent = koUi ? "⏹ 멈춤" : "⏹ Dừng";
    if ($("btnToggleFilter")) $("btnToggleFilter").textContent = koUi ? "🔍 주제·검색" : "🔍 Chủ đề·Tìm";
    if ($("btnVoiceRec") && !$("btnVoiceRec").classList.contains("recording")) {
      $("btnVoiceRec").textContent = koUi ? "🎙️ 내 목소리 녹음·비교" : "🎙️ Ghi âm & so sánh giọng";
    }
    if ($("btnVoicePlayMine")) $("btnVoicePlayMine").textContent = koUi ? "▶ 내 발음 듣기" : "▶ Nghe lại giọng tôi";
    if ($("iosDictationInput")) {
      $("iosDictationInput").placeholder = koUi
        ? "📱 아이폰 키보드 🎤 눌러 말하면 자동 채점!"
        : "📱 Bấm 🎤 trên bàn phím iPhone để nói & chấm điểm!";
    }
    if ($("btnDictationGrade")) $("btnDictationGrade").textContent = koUi ? "✅ 채점" : "✅ Chấm điểm";
    if ($("quizScoreText")) $("quizScoreText").textContent = `${t("quizScorePrefix")}${state.quiz ? state.quiz.score : 0}`;
    if ($("customLevel")) {
      const copts = $("customLevel").options;
      if (copts[0]) copts[0].textContent = koUi ? "🐣 유치원" : "🐣 Mẫu giáo";
      if (copts[1]) copts[1].textContent = koUi ? "🎒 초등" : "🎒 Tiểu học";
      if (copts[2]) copts[2].textContent = koUi ? "📚 중·고등" : "📚 Trung học";
      if (copts[3]) copts[3].textContent = koUi ? "💼 성인·실전" : "💼 Người lớn";
    }
    if ($("customKo")) $("customKo").placeholder = koUi ? "예: 오늘 점심 뭐 먹을까요?" : "VD: 오늘 점심 뭐 먹을까요?";
    if ($("customVi")) $("customVi").placeholder = koUi ? "예: Trưa nay ăn gì?" : "VD: Trưa nay ăn gì?";
    if ($("customPron")) $("customPron").placeholder = koUi ? "예: 쯔어 나이 안 지?" : "VD: oneul jeomsim mwo meogeulkkayo?";
    applyDictLabels();
    applyV95Labels();
    if (typeof applyV10Labels === "function") applyV10Labels();
  }

  function renderLevels(stats) {
    const bar = $("levelBar");
    bar.innerHTML = "";
    document.body.classList.toggle("kids-mode", state.level === "kinder");

    state.levels.forEach((lvl) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `level-btn ${state.level === lvl.id ? "active" : ""}`;
      btn.dataset.level = lvl.id;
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
    const ft = $("learnFilterToolbar");
    if (ft && state.level === "socap1") ft.classList.remove("collapsed-mobile");
    renderCategoryChips();
    renderCurrentCard();
  }

  function renderSocap1Grammar(item) {
    const box = $("socap1GrammarBox");
    if (!box) return;
    if (state.level !== "socap1" || !item) {
      box.classList.add("hidden");
      return;
    }
    const gMap = (window.KR_VN_DATA && window.KR_VN_DATA.socap1_grammar) || {};
    const g = gMap[item.category_ko];
    if (!g) {
      box.classList.add("hidden");
      return;
    }
    const isKoToVi = state.direction === "ko_to_vi";
    const title = isKoToVi ? g.title_ko : g.title_vi;
    const badge = isKoToVi ? "초급1 진도 연동" : "Lộ trình Sơ cấp 1";
    const rowsHtml = (g.points || []).map((pt) => `
      <div class="sc1-gram-row">
        <span class="sc1-formula">${pt.formula}</span>
        <span class="sc1-desc">${isKoToVi ? pt.ko : pt.vi}</span>
      </div>
    `).join("");
    box.innerHTML = `
      <div class="sc1-gram-head">
        <span class="sc1-gram-title">📘 ${title}</span>
        <span class="sc1-gram-badge">${badge}</span>
      </div>
      <div class="sc1-gram-list">${rowsHtml}</div>
    `;
    box.classList.remove("hidden");
  }

  function renderCurrentCard() {
    const V = window.KR_VN_VISUALS;
    if (!state.items.length) {
      $("learnCounter").textContent = "0 / 0";
      if (V) {
        V.renderVisualBanner($("learnVisual"), { emoji: "🔍", badgeLeft: t("allCategory"), badgeRight: "0 / 0", forceTheme: "warm" });
        V.renderVisualBanner($("speakVisual"), { emoji: "🔍", badgeLeft: t("allCategory"), badgeRight: "0 / 0", forceTheme: "warm" });
      }
      $("learnSource").textContent = "";
      $("learnTarget").textContent = t("noSearchResult");
      $("learnPron").classList.add("hidden");
      $("exampleBox").classList.add("hidden");
      $("learnTipBox").classList.add("hidden");
      renderQuickList();
      return;
    }

    const item = state.items[state.currentIndex];
    renderSocap1Grammar(item);
    const f = getFields(item);
    const counterStr = `${state.currentIndex + 1} / ${state.items.length}`;

    $("learnCategory").textContent = f.category;
    $("learnCounter").textContent = counterStr;
    updateLearnStarBtn(item.id);
    if (V) {
      V.renderVisualBanner($("learnVisual"), {
        item,
        emoji: item.emoji || "⭐",
        badgeLeft: f.category,
        badgeRight: counterStr,
        subtitle: t("tapToListen"),
        onClick: () => playItemAudio(item, getTargetLang(), false),
      });
      V.renderVisualBanner($("speakVisual"), {
        item,
        emoji: item.emoji || "⭐",
        badgeLeft: f.category,
        badgeRight: counterStr,
        subtitle: t("tapToListen"),
        onClick: () => playItemAudio(item, getTargetLang(), false),
      });
    }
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

    $("speakSource").textContent = f.source;
    $("speakTarget").textContent = f.target;
    $("speakPron").textContent = f.pron ? `${t("pronPrefix")}${f.pron}` : "";
    $("speakPron").classList.toggle("hidden", !f.pron);

    state.activeSwap = null;
    if (typeof renderLearnV11Enhancements === "function") {
      renderLearnV11Enhancements(item);
    }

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
        <span>${escapeHtmlDict(item.emoji || "⭐")}</span>
        <span class="quick-chip-text">${escapeHtmlDict(f.target)}</span>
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

  // ==================== Basics Soundboard (6 Tones & Hangul) ====================
  function renderBasics() {
    const isViTab = state.basicsSubtab === "vi";
    const isKoTab = state.basicsSubtab === "ko";
    const isCalTab = state.basicsSubtab === "cal";
    $("btnBasicsVi").classList.toggle("active", isViTab);
    $("btnBasicsKo").classList.toggle("active", isKoTab);
    if ($("btnBasicsCal")) $("btnBasicsCal").classList.toggle("active", isCalTab);
    $("basicsViWrap").classList.toggle("hidden", !isViTab);
    $("basicsKoWrap").classList.toggle("hidden", !isKoTab);
    if ($("basicsCalWrap")) $("basicsCalWrap").classList.toggle("hidden", !isCalTab);
    if (isCalTab) {
      renderCalendarBasics();
      return;
    }

    // 1. Vietnamese 6 Tones
    const tonesGrid = $("viTonesGrid");
    tonesGrid.innerHTML = "";
    (state.basics.vi_tones || []).forEach((tone) => {
      const card = document.createElement("div");
      card.className = "tone-card";
      card.dataset.toneId = tone.id;
      const name = state.direction === "ko_to_vi" ? tone.name_ko : tone.name_vi;
      const desc = state.direction === "ko_to_vi" ? tone.desc_ko : tone.desc_vi;
      card.innerHTML = `
        <div class="tone-top">
          <span class="tone-name">${name}</span>
          <span class="tone-curve">${tone.curve}</span>
        </div>
        <p class="tone-desc">${desc}</p>
        <div class="tone-pairs">
          <button type="button" class="tone-play-btn" data-audio="${tone.pair_ma.audio_id}" data-word="${tone.pair_ma.word}">
            <strong>🔊 ${tone.pair_ma.word}</strong>
            <span>${tone.pair_ma.pron} · ${tone.pair_ma.ko}</span>
          </button>
          <button type="button" class="tone-play-btn" data-audio="${tone.pair_ba.audio_id}" data-word="${tone.pair_ba.word}">
            <strong>🔊 ${tone.pair_ba.word}</strong>
            <span>${tone.pair_ba.pron} · ${tone.pair_ba.ko}</span>
          </button>
        </div>
      `;
      card.querySelectorAll(".tone-play-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          stopSequence();
          playMp3ById(btn.dataset.audio, "vi", btn.dataset.word, false);
        });
      });
      tonesGrid.appendChild(card);
    });

    // 2. Vietnamese 12 Special letters
    const spGrid = $("viSpecialGrid");
    spGrid.innerHTML = "";
    (state.basics.vi_special || []).forEach((sp) => {
      const tile = document.createElement("button");
      tile.type = "button";
      tile.className = "sound-tile";
      tile.innerHTML = `
        <div class="sound-main">${sp.letter}</div>
        <div class="sound-sub">🔊 ${sp.example}</div>
        <div class="sound-meta">${sp.pron_ko} · ${sp.meaning_ko}</div>
        <div class="sound-meta">${sp.tip_ko}</div>
      `;
      tile.addEventListener("click", () => {
        stopSequence();
        playMp3ById(sp.id, "vi", sp.example, false);
      });
      spGrid.appendChild(tile);
    });

    // 3. Korean Hangul grids
    const renderKoGroup = (gridId, list) => {
      const grid = $(gridId);
      grid.innerHTML = "";
      (list || []).forEach((entry) => {
        const tile = document.createElement("button");
        tile.type = "button";
        tile.className = "sound-tile";
        tile.innerHTML = `
          <div class="sound-main">${entry.char}</div>
          <div class="sound-sub">🔊 ${entry.syllable} · ${entry.word}</div>
          <div class="sound-meta">[${entry.rom}] ${entry.meaning_vi}</div>
          <div class="sound-meta">${entry.tip_vi}</div>
        `;
        tile.addEventListener("click", () => {
          stopSequence();
          playMp3ById(entry.id, "ko", `${entry.syllable}, ${entry.word}`, false);
        });
        grid.appendChild(tile);
      });
    };

    renderKoGroup("koConsGrid", state.basics.ko_consonants);
    renderKoGroup("koVowelGrid", state.basics.ko_vowels);
    renderKoGroup("koDoubleGrid", state.basics.ko_double_batchim);
  }

  async function playAllSixTones() {
    stopSequence();
    const mySeq = ++activeSeqToken;
    state.sequenceAbort = false;
    const tones = state.basics.vi_tones || [];
    for (const tone of tones) {
      if (mySeq !== activeSeqToken || state.sequenceAbort) break;
      const card = document.querySelector(`.tone-card[data-tone-id="${tone.id}"]`);
      if (card) card.classList.add("playing");
      await playMp3ById(tone.pair_ma.audio_id, "vi", tone.pair_ma.word, false);
      if (card) card.classList.remove("playing");
      if (mySeq !== activeSeqToken || state.sequenceAbort) break;
      await new Promise((r) => setTimeout(r, 450));
    }
  }

  // ==================== Bidirectional Calendar Studio (v10.4) ====================
  function calTargetLang() {
    return state.direction === "ko_to_vi" ? "vi" : "ko";
  }

  function calTexts(entry) {
    const isKoToVi = state.direction === "ko_to_vi";
    return {
      src: isKoToVi ? entry.ko : entry.vi,
      tgt: isKoToVi ? entry.vi : entry.ko,
      pron: isKoToVi ? (entry.pron_vi_ko || "") : (entry.pron_ko_vi || ""),
      lang: isKoToVi ? "vi" : "ko",
    };
  }

  function isoLocal(d) {
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return `${y}-${m}-${day}`;
  }

  function diffDaysFromToday(dateObj) {
    const now = new Date();
    const a = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const b = new Date(dateObj.getFullYear(), dateObj.getMonth(), dateObj.getDate());
    return Math.round((b - a) / 86400000);
  }

  async function playCalendarSequence(items, selectorPrefix) {
    stopSequence();
    const mySeq = ++activeSeqToken;
    state.sequenceAbort = false;
    const lang = calTargetLang();
    for (const item of items) {
      if (mySeq !== activeSeqToken || state.sequenceAbort) break;
      const el = document.querySelector(`[data-cal-id="${item.id}"]`);
      if (el) el.classList.add("playing");
      const text = lang === "vi" ? item.vi : item.ko;
      await playMp3ById(item.id, lang, text, false);
      if (el) el.classList.remove("playing");
      if (mySeq !== activeSeqToken || state.sequenceAbort) break;
      await new Promise((r) => setTimeout(r, 380));
    }
  }

  function renderInteractiveMonthCalendar(cal) {
    const isKoToVi = state.direction === "ko_to_vi";
    const year = state.calYear;
    const month = state.calMonth;
    const now = new Date();
    const todayIso = isoLocal(now);
    if (!state.calSelectedIso) state.calSelectedIso = todayIso;

    $("calMonthTitle").textContent = isKoToVi
      ? `${year}년 ${month + 1}월`
      : `Tháng ${month + 1} / ${year}`;

    // Weekday headers (Mon -> Sun)
    const wds = cal.weekdays || [];
    $("calWeekdaysHead").innerHTML = wds.map((w) => {
      const cls = w.dow === 6 ? " sat" : w.dow === 0 ? " sun" : "";
      return `<div class="cal-wh-cell${cls}">${isKoToVi ? `${w.short_ko} · ${w.short_vi}` : `${w.short_vi} · ${w.short_ko}`}</div>`;
    }).join("");

    // Map relative days by offset (-2..+3)
    const relByOff = {};
    (cal.relative_days || []).forEach((r) => { relByOff[r.offset] = r; });

    // Build month cells (Monday first: Mon=0 .. Sun=6)
    const firstDowJs = new Date(year, month, 1).getDay();
    const padStart = (firstDowJs + 6) % 7;
    const daysInMonth = new Date(year, month + 1, 0).getDate();

    const grid = $("calDaysGrid");
    grid.innerHTML = "";
    for (let i = 0; i < padStart; i++) {
      const emp = document.createElement("div");
      emp.className = "cal-day-cell empty";
      grid.appendChild(emp);
    }

    let selectedDateObj = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    for (let day = 1; day <= daysInMonth; day++) {
      const dObj = new Date(year, month, day);
      const iso = isoLocal(dObj);
      const dow = dObj.getDay();
      const diff = diffDaysFromToday(dObj);
      const rel = relByOff[diff];

      if (iso === state.calSelectedIso) selectedDateObj = dObj;

      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "cal-day-cell"
        + (dow === 6 ? " sat" : dow === 0 ? " sun" : "")
        + (iso === todayIso ? " is-today" : "")
        + (iso === state.calSelectedIso ? " is-selected" : "");

      let pillHtml = "";
      if (rel) {
        const pCls = diff < 0 ? "past" : diff === 0 ? "today" : "future";
        const pTxt = isKoToVi ? rel.ko : rel.vi.replace("Ngày ", "").replace("Hôm ", "");
        pillHtml = `<span class="cal-rel-pill ${pCls}">${pTxt}</span>`;
      }
      btn.innerHTML = `<span class="cal-day-num">${day}</span>${pillHtml}`;
      btn.addEventListener("click", () => {
        state.calSelectedIso = iso;
        renderInteractiveMonthCalendar(cal);
        speakSelectedCalendarDate(dObj, cal);
      });
      grid.appendChild(btn);
    }

    // Update Selected Date Banner
    const selDiff = diffDaysFromToday(selectedDateObj);
    const selRel = relByOff[selDiff];
    const selWd = wds.find((w) => w.dow === selectedDateObj.getDay()) || wds[0];
    const selMonthObj = (cal.months || [])[selectedDateObj.getMonth()];
    const dayNum = selectedDateObj.getDate();

    let badgeTxt = "";
    if (selRel) {
      badgeTxt = `${selRel.ko} · ${selRel.vi}`;
    } else if (selDiff < 0) {
      badgeTxt = isKoToVi ? `${Math.abs(selDiff)}일 전` : `${Math.abs(selDiff)} ngày trước`;
    } else {
      badgeTxt = isKoToVi ? `${selDiff}일 뒤` : `${selDiff} ngày nữa`;
    }
    $("calSelBadge").textContent = badgeTxt;

    const koFull = `${selectedDateObj.getMonth() + 1}월 ${dayNum}일 ${selWd ? selWd.ko : ""}`;
    const viFull = `${selWd ? selWd.vi : ""}, ngày ${dayNum} tháng ${selectedDateObj.getMonth() + 1}`;
    if (isKoToVi) {
      $("calSelMain").textContent = `${koFull}  →  ${viFull}`;
      $("calSelSub").textContent = `${selRel ? `${selRel.pron_vi_ko} · ` : ""}${selWd ? selWd.pron_vi_ko : ""}${selMonthObj ? ` · ${selMonthObj.pron_vi_ko}` : ""}`;
    } else {
      $("calSelMain").textContent = `${viFull}  →  ${koFull}`;
      $("calSelSub").textContent = `${selRel ? `${selRel.pron_ko_vi} · ` : ""}${selWd ? selWd.pron_ko_vi : ""}${selMonthObj ? ` · ${selMonthObj.pron_ko_vi}` : ""}`;
    }

    $("btnCalSpeakSelected").onclick = () => speakSelectedCalendarDate(selectedDateObj, cal);
  }

  async function speakSelectedCalendarDate(dateObj, cal) {
    stopSequence();
    const mySeq = ++activeSeqToken;
    state.sequenceAbort = false;
    const lang = calTargetLang();
    const diff = diffDaysFromToday(dateObj);
    const rel = (cal.relative_days || []).find((r) => r.offset === diff);
    const wd = (cal.weekdays || []).find((w) => w.dow === dateObj.getDay());
    const mon = (cal.months || [])[dateObj.getMonth()];

    const queue = [rel, wd, mon].filter(Boolean);
    for (const item of queue) {
      if (mySeq !== activeSeqToken || state.sequenceAbort) break;
      await playMp3ById(item.id, lang, lang === "vi" ? item.vi : item.ko, false);
      if (mySeq !== activeSeqToken || state.sequenceAbort) break;
      await new Promise((r) => setTimeout(r, 260));
    }
  }

  function renderCalendarQuiz(cal) {
    const isKoToVi = state.direction === "ko_to_vi";
    const wds = cal.weekdays || [];
    const rels = cal.relative_days || [];
    const pers = cal.periods || [];
    $("calQuizStreak").textContent = isKoToVi
      ? `🔥 연속 ${state.calQuizStreak}`
      : `🔥 Chuỗi ${state.calQuizStreak}`;

    // Pick a fun calendar question (either relative-day math OR direct vocab translation)
    const modeRoll = Math.random();
    let qText = "";
    let correct = null;
    let pool = [];

    if (modeRoll < 0.45 && wds.length === 7) {
      // Relative weekday puzzle! e.g., "오늘이 수요일이면 모레는?"
      const baseIdx = Math.floor(Math.random() * 7);
      const offsets = [-2, -1, 1, 2];
      const off = offsets[Math.floor(Math.random() * offsets.length)];
      const relObj = rels.find((r) => r.offset === off);
      const baseWd = wds[baseIdx];
      const ansWd = wds[(baseIdx + off + 7) % 7];
      qText = isKoToVi
        ? `오늘이 '${baseWd.ko}'이면 '${relObj.ko}'는 무슨 요일일까요?`
        : `Hôm nay là '${baseWd.vi}', vậy '${relObj.vi}' là thứ mấy?`;
      correct = ansWd;
      pool = wds;
    } else {
      const allVocab = [...rels, ...wds, ...pers.slice(0, 9)];
      correct = allVocab[Math.floor(Math.random() * allVocab.length)];
      pool = allVocab;
      const askWord = isKoToVi ? correct.ko : correct.vi;
      qText = isKoToVi
        ? `'${askWord}'을(를) 베트남어로 하면?`
        : `'${askWord}' trong tiếng Hàn là gì?`;
    }

    const distractors = pool
      .filter((x) => x.id !== correct.id)
      .sort(() => Math.random() - 0.5)
      .slice(0, 3);
    const options = [correct, ...distractors].sort(() => Math.random() - 0.5);

    $("calQuizQuestion").textContent = qText;
    $("calQuizFeedback").textContent = "";
    const optWrap = $("calQuizOptions");
    optWrap.innerHTML = "";
    let answered = false;

    options.forEach((opt) => {
      const tx = calTexts(opt);
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "cal-quiz-opt";
      btn.innerHTML = `<span>${tx.tgt}</span><small>${tx.pron}</small>`;
      btn.addEventListener("click", () => {
        if (answered) return;
        answered = true;
        playMp3ById(correct.id, tx.lang, calTexts(correct).tgt, false);
        if (opt.id === correct.id) {
          btn.classList.add("correct");
          state.calQuizStreak += 1;
          $("calQuizFeedback").textContent = isKoToVi
            ? `✅ 정답! ${correct.ko} = ${correct.vi} (${correct.pron_vi_ko})`
            : `✅ Chính xác! ${correct.vi} = ${correct.ko} (${correct.pron_ko_vi})`;
        } else {
          btn.classList.add("wrong");
          state.calQuizStreak = 0;
          optWrap.querySelectorAll(".cal-quiz-opt").forEach((b, idx) => {
            if (options[idx].id === correct.id) b.classList.add("correct");
          });
          $("calQuizFeedback").textContent = isKoToVi
            ? `💡 정답은 '${correct.vi}' (${correct.ko})예요!`
            : `💡 Đáp án đúng là '${correct.ko}' (${correct.vi})!`;
        }
        $("calQuizStreak").textContent = isKoToVi
          ? `🔥 연속 ${state.calQuizStreak}`
          : `🔥 Chuỗi ${state.calQuizStreak}`;
        setTimeout(() => {
          if (state.basicsSubtab === "cal") renderCalendarQuiz(cal);
        }, 1600);
      });
      optWrap.appendChild(btn);
    });
  }

  function renderCalendarBasics() {
    const cal = state.basics.calendar;
    if (!cal) return;
    const isKoToVi = state.direction === "ko_to_vi";
    const todayDow = new Date().getDay();

    // 1. Live Interactive Monthly Calendar
    renderInteractiveMonthCalendar(cal);

    // 2. Relative Days Timeline (그제 ~ 글피)
    const relGrid = $("calRelGrid");
    relGrid.innerHTML = "";
    (cal.relative_days || []).forEach((r) => {
      const tx = calTexts(r);
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "cal-card-btn" + (r.offset === 0 ? " is-today-card" : "");
      btn.dataset.calId = r.id;
      btn.innerHTML = `
        <span class="cal-card-tag">${isKoToVi ? r.tag_ko : r.tag_vi}</span>
        <span class="cal-card-src">${tx.src}</span>
        <span class="cal-card-tgt">🔊 ${tx.tgt}</span>
        <span class="cal-card-pron">${tx.pron}</span>
      `;
      btn.addEventListener("click", () => {
        stopSequence();
        playMp3ById(r.id, tx.lang, tx.tgt, false);
      });
      relGrid.appendChild(btn);
    });

    // 3. 7 Weekdays (월 ~ 일)
    const wdGrid = $("calWeekdaysGrid");
    wdGrid.innerHTML = "";
    (cal.weekdays || []).forEach((w) => {
      const tx = calTexts(w);
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "cal-card-btn"
        + (w.dow === todayDow ? " is-today-card" : "")
        + (w.dow === 6 ? " sat" : w.dow === 0 ? " sun" : "");
      btn.dataset.calId = w.id;
      btn.innerHTML = `
        <span class="cal-card-tag">${isKoToVi ? w.short_ko : w.short_vi}</span>
        <span class="cal-card-src">${tx.src}</span>
        <span class="cal-card-tgt">🔊 ${tx.tgt}</span>
        <span class="cal-card-pron">${tx.pron}</span>
        <span class="cal-card-tip">${isKoToVi ? w.tip_ko : w.tip_vi}</span>
      `;
      btn.addEventListener("click", () => {
        stopSequence();
        playMp3ById(w.id, tx.lang, tx.tgt, false);
      });
      wdGrid.appendChild(btn);
    });

    // 4. Periods (지난주/이번주/다음주, 작년/올해/내년, 평일/주말, 아침/오후/저녁)
    const perGrid = $("calPeriodGrid");
    perGrid.innerHTML = "";
    (cal.periods || []).forEach((p) => {
      const tx = calTexts(p);
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "cal-card-btn";
      btn.dataset.calId = p.id;
      btn.innerHTML = `
        <span class="cal-card-src">${tx.src}</span>
        <span class="cal-card-tgt">🔊 ${tx.tgt}</span>
        <span class="cal-card-pron">${tx.pron}</span>
      `;
      btn.addEventListener("click", () => {
        stopSequence();
        playMp3ById(p.id, tx.lang, tx.tgt, false);
      });
      perGrid.appendChild(btn);
    });

    // 5. Months 1~12 & Seasons
    const monGrid = $("calMonthsGrid");
    monGrid.innerHTML = "";
    (cal.months || []).forEach((m) => {
      const tx = calTexts(m);
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "cal-card-btn" + (m.num === new Date().getMonth() + 1 ? " is-today-card" : "");
      btn.dataset.calId = m.id;
      btn.innerHTML = `
        <span class="cal-card-src">${tx.src}</span>
        <span class="cal-card-tgt">🔊 ${tx.tgt}</span>
        <span class="cal-card-pron">${tx.pron}</span>
      `;
      btn.addEventListener("click", () => {
        stopSequence();
        playMp3ById(m.id, tx.lang, tx.tgt, false);
      });
      monGrid.appendChild(btn);
    });

    const seaGrid = $("calSeasonsGrid");
    seaGrid.innerHTML = "";
    (cal.seasons || []).forEach((s) => {
      const tx = calTexts(s);
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "cal-card-btn";
      btn.dataset.calId = s.id;
      btn.innerHTML = `
        <span class="cal-card-src">${s.icon} ${tx.src}</span>
        <span class="cal-card-tgt">🔊 ${tx.tgt}</span>
        <span class="cal-card-pron">${tx.pron}</span>
      `;
      btn.addEventListener("click", () => {
        stopSequence();
        playMp3ById(s.id, tx.lang, tx.tgt, false);
      });
      seaGrid.appendChild(btn);
    });

    // 6. Calendar Sentences
    const senList = $("calSentencesList");
    senList.innerHTML = "";
    (cal.sentences || []).forEach((s) => {
      const tx = calTexts(s);
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "cal-sen-row";
      btn.dataset.calId = s.id;
      btn.innerHTML = `
        <div class="cal-sen-texts">
          <span class="cal-sen-src">${tx.src}</span>
          <span class="cal-sen-tgt">${tx.tgt}</span>
          <span class="cal-sen-pron">${tx.pron}</span>
        </div>
        <span class="btn btn-soft btn-mini">🔊</span>
      `;
      btn.addEventListener("click", () => {
        stopSequence();
        playMp3ById(s.id, tx.lang, tx.tgt, false);
      });
      senList.appendChild(btn);
    });

    // 7. Quick Calendar Quiz
    renderCalendarQuiz(cal);
  }

  // ==================== Roleplay Dialogues (16) ====================
  function getLevelLabel(levelId) {
    const found = state.levels.find((l) => l.id === levelId);
    if (!found) return levelId;
    return `${found.icon} ${state.direction === "ko_to_vi" ? found.name_ko : found.name_vi}`;
  }

  function renderDialogues() {
    const filterRow = $("dialogueLevelFilter");
    filterRow.innerHTML = "";

    const filters = [{ id: "all", label: `${t("allCategory")} (${state.dialogues.length})` }].concat(
      state.levels.map((lvl) => {
        const cnt = state.dialogues.filter((d) => d.level === lvl.id).length;
        return {
          id: lvl.id,
          label: `${lvl.icon} ${state.direction === "ko_to_vi" ? lvl.name_ko : lvl.name_vi} (${cnt})`,
        };
      })
    );

    filters.forEach((f) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `cat-chip ${state.dialogueFilterLevel === f.id ? "active" : ""}`;
      btn.textContent = f.label;
      btn.addEventListener("click", () => {
        stopSequence();
        state.dialogueFilterLevel = f.id;
        renderDialogues();
      });
      filterRow.appendChild(btn);
    });

    const visible = state.dialogues.filter(
      (d) => state.dialogueFilterLevel === "all" || d.level === state.dialogueFilterLevel
    );

    if (!visible.some((d) => d.id === state.activeDialogueId) && visible.length) {
      state.activeDialogueId = visible[0].id;
    }

    const listEl = $("dialogueList");
    listEl.innerHTML = "";
    visible.forEach((dlg) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `dlg-item-btn ${dlg.id === state.activeDialogueId ? "active" : ""}`;
      const title = state.direction === "ko_to_vi" ? dlg.title_ko : dlg.title_vi;
      btn.innerHTML = `<span>${dlg.emoji}</span><span>${title}</span>`;
      btn.addEventListener("click", () => {
        stopSequence();
        state.activeDialogueId = dlg.id;
        renderDialogues();
      });
      listEl.appendChild(btn);
    });

    const activeDlg = state.dialogues.find((d) => d.id === state.activeDialogueId);
    if (!activeDlg) return;

    $("dlgBadge").textContent = getLevelLabel(activeDlg.level);
    $("dlgTitle").textContent = `${activeDlg.emoji} ${
      state.direction === "ko_to_vi" ? activeDlg.title_ko : activeDlg.title_vi
    }`;

    const linesEl = $("dlgLines");
    linesEl.innerHTML = "";
    const targetLang = getTargetLang();

    activeDlg.lines.forEach((line) => {
      const row = document.createElement("div");
      row.className = `chat-row ${line.speaker === "A" ? "speaker-a" : "speaker-b"}`;
      const speakerName = state.direction === "ko_to_vi" ? line.name_ko : line.name_vi;
      const targetText = state.direction === "ko_to_vi" ? line.vi : line.ko;
      const sourceText = state.direction === "ko_to_vi" ? line.ko : line.vi;
      const pronText = state.direction === "ko_to_vi" ? line.vi_pron_ko : line.ko_rom;

      const voiceTag = line.speaker === "A" ? "👩 A" : "👨 B";
      row.innerHTML = `
        <div class="chat-speaker"><span class="spk-pill spk-${line.speaker.toLowerCase()}">${voiceTag}</span> ${speakerName}</div>
        <div class="chat-bubble" data-line-id="${line.id}">
          <div class="chat-target">${targetText}</div>
          <div class="chat-pron">${pronText}</div>
          <div class="chat-source ${state.hideDlgTrans ? "hidden" : ""}">${sourceText}</div>
          <div class="chat-actions">
            <button type="button" class="btn btn-mini btn-play-line">${t("dlgPlayLine")}</button>
            <button type="button" class="btn btn-mini btn-slow-line">${t("dlgSlowLine")}</button>
            <button type="button" class="btn btn-mini btn-wb-line">🧩 단어·성조</button>
          </div>
          <div class="chat-wb-wrap hidden"></div>
        </div>
      `;

      row.querySelector(".btn-play-line").addEventListener("click", () => {
        stopSequence();
        playMp3ById(line.id, targetLang, targetText, false);
      });
      row.querySelector(".btn-slow-line").addEventListener("click", () => {
        stopSequence();
        playMp3ById(line.id, targetLang, targetText, true);
      });
      const wbBtn = row.querySelector(".btn-wb-line");
      const wbWrap = row.querySelector(".chat-wb-wrap");
      wbBtn.addEventListener("click", () => {
        const isHidden = wbWrap.classList.contains("hidden");
        wbWrap.classList.toggle("hidden", !isHidden);
        wbBtn.classList.toggle("active", isHidden);
        if (isHidden && !wbWrap.dataset.built) {
          wbWrap.dataset.built = "1";
          if (typeof renderWordBreakdownInto === "function") {
            renderWordBreakdownInto(line.vi, wbWrap);
          }
        }
      });
      linesEl.appendChild(row);
    });

    renderRoleplaySetup(activeDlg);
  }

  function setDlgSubMode(subMode) {
    stopSequence();
    state.dlgSubMode = subMode;
    $("btnDlgModeStudy").classList.toggle("active", subMode === "study");
    $("btnDlgModeRoleplay").classList.toggle("active", subMode === "roleplay");
    $("dlgStudyWrap").classList.toggle("hidden", subMode !== "study");
    $("dlgRoleplayWrap").classList.toggle("hidden", subMode !== "roleplay");
    const activeDlg = state.dialogues.find((d) => d.id === state.activeDialogueId);
    if (activeDlg && subMode === "roleplay") {
      renderRoleplaySetup(activeDlg);
    }
  }

  function renderRoleplaySetup(activeDlg) {
    if (!activeDlg) return;
    const lineA = activeDlg.lines.find((l) => l.speaker === "A");
    const lineB = activeDlg.lines.find((l) => l.speaker === "B");
    const nameA = lineA ? (state.direction === "ko_to_vi" ? lineA.name_ko : lineA.name_vi) : "A";
    const nameB = lineB ? (state.direction === "ko_to_vi" ? lineB.name_ko : lineB.name_vi) : "B";

    $("btnRpRoleA").textContent = `${t("rpRolePrefix")}${nameA} (A)`;
    $("btnRpRoleB").textContent = `${t("rpRolePrefix")}${nameB} (B)`;
    $("btnRpRoleA").classList.toggle("active", state.rp.userRole === "A");
    $("btnRpRoleB").classList.toggle("active", state.rp.userRole === "B");
    $("btnRpHideCue").textContent = state.rp.hideCue ? t("btnRpShowCue") : t("btnRpHideCue");

    if (!state.rp.running) {
      $("rpLog").innerHTML = "";
      $("rpTurnBox").classList.add("hidden");
      $("rpDoneBox").classList.add("hidden");
    }
  }

  function appendRoleplayBubble(line, isUser, extraBadge = "") {
    const logEl = $("rpLog");
    const row = document.createElement("div");
    row.className = `chat-row ${isUser ? "speaker-b" : "speaker-a"}`;
    const speakerName = state.direction === "ko_to_vi" ? line.name_ko : line.name_vi;
    const targetText = state.direction === "ko_to_vi" ? line.vi : line.ko;
    const sourceText = state.direction === "ko_to_vi" ? line.ko : line.vi;
    const pronText = state.direction === "ko_to_vi" ? line.vi_pron_ko : line.ko_rom;
    const targetLang = getTargetLang();

    row.innerHTML = `
      <div class="chat-speaker">${isUser ? "🙋 " : "🗣️ "}${speakerName}${extraBadge ? ` · ${extraBadge}` : ""}</div>
      <div class="chat-bubble">
        <div class="chat-target">${targetText}</div>
        <div class="chat-pron">${pronText}</div>
        <div class="chat-source">${sourceText}</div>
        <div class="chat-actions">
          <button type="button" class="btn btn-mini btn-rp-replay-line">${t("dlgPlayLine")}</button>
        </div>
      </div>
    `;
    row.querySelector(".btn-rp-replay-line").addEventListener("click", () => {
      playMp3ById(line.id, targetLang, targetText, false);
    });
    logEl.appendChild(row);
    row.scrollIntoView({ behavior: "smooth", block: "nearest" });
    return row.querySelector(".chat-bubble");
  }

  async function startRoleplay() {
    const activeDlg = state.dialogues.find((d) => d.id === state.activeDialogueId);
    if (!activeDlg) return;
    stopSequence();
    state.sequenceAbort = false;
    state.rp.running = true;
    state.rp.stepIndex = 0;
    state.rp.scores = [];
    $("rpLog").innerHTML = "";
    $("rpTurnBox").classList.add("hidden");
    $("rpDoneBox").classList.add("hidden");
    await advanceRoleplayStep();
  }

  async function advanceRoleplayStep() {
    const activeDlg = state.dialogues.find((d) => d.id === state.activeDialogueId);
    if (!activeDlg || !state.rp.running) return;

    if (state.rp.stepIndex >= activeDlg.lines.length) {
      // Finished!
      state.rp.running = false;
      $("rpTurnBox").classList.add("hidden");
      $("rpDoneBox").classList.remove("hidden");
      const scores = state.rp.scores;
      const avg = scores.length ? Math.round(scores.reduce((a, b) => a + b, 0) / scores.length) : null;
      $("rpDoneSummary").textContent = avg !== null
        ? `${t("rpScoreMsg")}${avg}% · ${t("rpDoneSummaryText")}`
        : t("rpDoneSummaryText");
      return;
    }

    const line = activeDlg.lines[state.rp.stepIndex];
    const targetLang = getTargetLang();
    const targetText = state.direction === "ko_to_vi" ? line.vi : line.ko;
    const sourceText = state.direction === "ko_to_vi" ? line.ko : line.vi;
    const pronText = state.direction === "ko_to_vi" ? line.vi_pron_ko : line.ko_rom;

    if (line.speaker !== state.rp.userRole) {
      // Partner's turn: speak automatically with Neural MP3!
      $("rpTurnBox").classList.add("hidden");
      const bubble = appendRoleplayBubble(line, false);
      bubble.classList.add("speaking");
      await playMp3ById(line.id, targetLang, targetText, false);
      bubble.classList.remove("speaking");
      if (state.sequenceAbort || !state.rp.running) return;
      await new Promise((r) => setTimeout(r, 350));
      state.rp.stepIndex += 1;
      await advanceRoleplayStep();
    } else {
      // User's turn!
      $("rpTurnBox").classList.remove("hidden");
      $("rpCueMeaning").textContent = sourceText;
      $("rpCueTarget").textContent = targetText;
      $("rpCuePron").textContent = pronText;
      $("rpCueTarget").classList.toggle("hidden", state.rp.hideCue);
      $("rpCuePron").classList.toggle("hidden", state.rp.hideCue);
      $("rpTurnFeedback").textContent = "";
      $("rpTurnBox").scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  }

  function completeUserRoleplayTurn(score = null) {
    const activeDlg = state.dialogues.find((d) => d.id === state.activeDialogueId);
    if (!activeDlg || !state.rp.running) return;
    const line = activeDlg.lines[state.rp.stepIndex];
    if (!line) return;
    if (score !== null) state.rp.scores.push(score);
    const badge = score !== null ? `${score}%` : "✅";
    appendRoleplayBubble(line, true, badge);
    recordDailyActivity(1);
    $("rpTurnBox").classList.add("hidden");
    state.rp.stepIndex += 1;
    // Call synchronously inside user tap so iPhone Safari allows partner MP3 playback!
    advanceRoleplayStep();
  }

  let activeRpRec = null;
  let rpRecSafetyTimer = null;
  let rpLastInterim = "";
  let rpScoredCurrent = false;

  function resetRoleplayMicUi() {
    activeRpRec = null;
    if (rpRecSafetyTimer) {
      clearTimeout(rpRecSafetyTimer);
      rpRecSafetyTimer = null;
    }
    if ($("btnRpMic")) $("btnRpMic").classList.remove("listening");
    if ($("rpMicText")) $("rpMicText").textContent = t("rpMicText");
  }

  function stopRoleplayMic(silent = false) {
    const rec = activeRpRec;
    const captured = rpLastInterim;
    resetRoleplayMicUi();
    if (rec) {
      try { rec.onresult = null; rec.onerror = null; rec.onend = null; } catch (_e) { /* ignore */ }
      try { rec.stop(); } catch (_e) {
        try { rec.abort(); } catch (_e2) { /* ignore */ }
      }
    }
    if (!silent && captured && !rpScoredCurrent && state.rp.running) {
      const activeDlg = state.dialogues.find((d) => d.id === state.activeDialogueId);
      const line = activeDlg && activeDlg.lines[state.rp.stepIndex];
      if (line) {
        rpScoredCurrent = true;
        const targetText = state.direction === "ko_to_vi" ? line.vi : line.ko;
        const score = similarityScore(captured, targetText);
        $("rpTurnFeedback").textContent = `${t("rpScoreMsg")}${score}% ("${captured}")`;
        if (score >= 45) completeUserRoleplayTurn(score);
      }
    }
  }

  function runRoleplayMic() {
    if (activeRpRec) {
      stopRoleplayMic(false);
      return;
    }

    const activeDlg = state.dialogues.find((d) => d.id === state.activeDialogueId);
    if (!activeDlg || !state.rp.running) return;
    const line = activeDlg.lines[state.rp.stepIndex];
    if (!line) return;

    const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRec) {
      $("rpTurnFeedback").textContent = IS_IOS
        ? "📱 아이폰에서는 Safari로 열거나 오른쪽 '👍 말했어요 → 다음' 버튼을 이용해 주세요!"
        : t("micUnsupported");
      return;
    }

    stopAllAudio();

    const targetText = state.direction === "ko_to_vi" ? line.vi : line.ko;
    let rec;
    try {
      rec = new SpeechRec();
    } catch (_e) {
      $("rpTurnFeedback").textContent = t("micUnsupported");
      return;
    }
    rec.lang = getTargetLang() === "vi" ? "vi-VN" : "ko-KR";
    rec.interimResults = true;
    rec.continuous = false;
    rec.maxAlternatives = 1;

    activeRpRec = rec;
    rpLastInterim = "";
    rpScoredCurrent = false;
    $("btnRpMic").classList.add("listening");
    $("rpMicText").textContent = state.direction === "ko_to_vi"
      ? "⏹ 듣고 있어요 (끝나면 다시 누르기)"
      : "⏹ Đang nghe (Xong bấm lại)";
    $("rpTurnFeedback").textContent = state.direction === "ko_to_vi"
      ? "🎤 지금 또박또박 말해 보세요..."
      : "🎤 Hãy nói to rõ ngay bây giờ...";

    rpRecSafetyTimer = setTimeout(() => {
      if (activeRpRec) stopRoleplayMic(false);
    }, 10000);

    rec.onresult = (event) => {
      let fullText = "";
      let isFinal = false;
      for (let i = 0; i < event.results.length; i++) {
        const res = event.results[i];
        if (res && res[0] && res[0].transcript) {
          fullText += res[0].transcript + " ";
          if (res.isFinal) isFinal = true;
        }
      }
      const spoken = fullText.trim();
      if (spoken) {
        rpLastInterim = spoken;
        $("rpTurnFeedback").textContent = `🎤 "${spoken}"`;
      }
      if (isFinal && spoken && !rpScoredCurrent) {
        rpScoredCurrent = true;
        const score = similarityScore(spoken, targetText);
        $("rpTurnFeedback").textContent = `${t("rpScoreMsg")}${score}% ("${spoken}")`;
        stopRoleplayMic(true);
        if (score >= 45) {
          completeUserRoleplayTurn(score);
        }
      }
    };

    rec.onerror = (ev) => {
      const code = ev && ev.error ? ev.error : "";
      if (rpLastInterim && !rpScoredCurrent) {
        stopRoleplayMic(false);
        return;
      }
      if (code === "not-allowed" || code === "service-not-allowed") {
        $("rpTurnFeedback").textContent = IS_IOS
          ? "🔒 아이폰 [설정 → Safari → 마이크 허용] 및 [일반 → 키보드 → 받아쓰기 활성화]를 켜주세요!"
          : "🔒 마이크 권한을 허용해 주세요!";
      } else {
        $("rpTurnFeedback").textContent = t("micUnsupported");
      }
      resetRoleplayMicUi();
    };

    rec.onend = () => {
      if (rpLastInterim && !rpScoredCurrent) {
        stopRoleplayMic(false);
      } else {
        resetRoleplayMicUi();
      }
    };

    try {
      rec.start();
    } catch (_e) {
      resetRoleplayMicUi();
      $("rpTurnFeedback").textContent = t("micUnsupported");
    }
  }

  async function playActiveDialogueAll() {
    const activeDlg = state.dialogues.find((d) => d.id === state.activeDialogueId);
    if (!activeDlg) return;
    stopSequence();
    const mySeq = ++activeSeqToken;
    state.sequenceAbort = false;
    $("btnDlgPlayAll").classList.add("hidden");
    $("btnDlgStop").classList.remove("hidden");

    const targetLang = getTargetLang();
    for (const line of activeDlg.lines) {
      if (mySeq !== activeSeqToken || state.sequenceAbort) break;
      const bubble = document.querySelector(`.chat-bubble[data-line-id="${line.id}"]`);
      if (bubble) {
        bubble.classList.add("speaking");
        bubble.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }
      const targetText = state.direction === "ko_to_vi" ? line.vi : line.ko;
      await playMp3ById(line.id, targetLang, targetText, false);
      if (bubble) bubble.classList.remove("speaking");
      if (mySeq !== activeSeqToken || state.sequenceAbort) break;
      await new Promise((r) => setTimeout(r, 500));
    }

    if (mySeq === activeSeqToken) {
      $("btnDlgStop").classList.add("hidden");
      $("btnDlgPlayAll").classList.remove("hidden");
    }
  }

  // ==================== Review & Custom ====================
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
          <strong>${escapeHtmlDict(item.emoji || "⭐")} ${escapeHtmlDict(f.target)}</strong>
          <span>${escapeHtmlDict(f.source)}</span>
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

  function openDashDrawer() {
    if ($("dashDrawer")) $("dashDrawer").classList.add("open");
    if ($("dashBackdrop")) $("dashBackdrop").classList.remove("hidden");
  }

  function closeDashDrawer() {
    if ($("dashDrawer")) $("dashDrawer").classList.remove("open");
    if ($("dashBackdrop")) $("dashBackdrop").classList.add("hidden");
  }

  function updateMobileAppBar(stats) {
    const lvlObj = state.levels.find((l) => l.id === state.level);
    if ($("btnQuickLevel") && lvlObj) {
      const name = state.direction === "ko_to_vi" ? lvlObj.name_ko : lvlObj.name_vi;
      $("btnQuickLevel").textContent = `${lvlObj.icon} ${name} ▾`;
    }
    if ($("mobileStatMini") && stats) {
      $("mobileStatMini").textContent = `${stats.studied}/${stats.total}`;
    }
    if ($("btnQuickDir")) {
      $("btnQuickDir").textContent = state.direction === "ko_to_vi" ? "🇰🇷→🇻🇳" : "🇻🇳→🇰🇷";
    }
    if ($("btnToggleFilter")) {
      $("btnToggleFilter").textContent = state.direction === "ko_to_vi" ? "🔍 주제·검색" : "🔍 Chủ đề·Tìm";
    }
  }

  // ==================== Auto-Growing Master Wordbook (2,000+ Auto-Synced) ====================
  function isStarred(itemId) {
    return Boolean(state.starsMap && state.starsMap[itemId]);
  }

  function updateLearnStarBtn(itemId) {
    const btn = $("btnLearnStar");
    if (!btn) return;
    const on = isStarred(itemId);
    btn.textContent = on ? t("starSaved") : t("starSave");
    btn.classList.toggle("active", on);
  }

  function toggleStar(itemId) {
    if (!itemId) return;
    if (state.starsMap[itemId]) delete state.starsMap[itemId];
    else state.starsMap[itemId] = 1;
    writeJson(STORAGE_KEYS.STARS, state.starsMap);
    const cur = state.items[state.currentIndex];
    if (cur && cur.id === itemId) updateLearnStarBtn(itemId);
    renderWordbook();
  }

  function setWbSubtab(sub) {
    stopSequence();
    state.wb.subtab = sub;
    document.querySelectorAll(".wb-subtab").forEach((b) => {
      b.classList.toggle("active", b.dataset.wbsub === sub);
    });
    if ($("wbAllWrap")) $("wbAllWrap").classList.toggle("hidden", sub !== "all");
    if ($("wbDueWrap")) $("wbDueWrap").classList.toggle("hidden", sub !== "due");
    if ($("wbAddWrap")) $("wbAddWrap").classList.toggle("hidden", sub !== "add");
    if (sub === "all") renderWordbook();
  }

  function getWordbookFilteredItems() {
    const all = getAllItems();
    const wb = state.wb;
    const nowMs = Date.now();
    const q = (wb.query || "").trim().toLowerCase();

    return all.filter((item) => {
      if (wb.level !== "ALL" && item.level !== wb.level) return false;
      const cat = state.direction === "ko_to_vi" ? item.category_ko : item.category_vi;
      if (wb.category !== "ALL" && cat !== wb.category) return false;

      if (wb.status === "star" && !isStarred(item.id)) return false;
      const p = getProgress(item.id);
      if (wb.status === "unstudied" && p) return false;
      if (wb.status === "mastered" && (!p || p.mastery_level < 2)) return false;
      if (wb.status === "due" && (!p || (p.next_review_ms > nowMs && p.mastery_level > 0))) return false;

      if (q) {
        const hay = `${item.ko} ${item.vi} ${item.vi_pron_ko || ""} ${item.ko_rom || ""} ${item.category_ko || ""} ${item.category_vi || ""}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }

  function renderWordbook(statsOverride = null) {
    if (!$("wbSingleCard")) return;
    const allItems = getAllItems();
    const stats = statsOverride || computeStats();
    const isKo = state.direction === "ko_to_vi";
    const totalFmt = allItems.length.toLocaleString();

    if ($("wbSubAll")) $("wbSubAll").textContent = `${t("wbSubAllPrefix")} (${totalFmt})`;
    if ($("wbSubDue")) $("wbSubDue").textContent = `${t("wbSubDuePrefix")} (${stats.dueCount})`;
    if ($("wbSubtitle")) {
      $("wbSubtitle").textContent = isKo
        ? `전체 ${totalFmt}개 실시간 연동 · 학습 카드가 늘어나면 자동 증가`
        : `Đồng bộ trực tiếp ${totalFmt} câu · Tự động tăng khi mở rộng kho bài`;
    }

    // Dynamic level filter chips (auto-scales with any future expansion!)
    const lvlBar = $("wbLevelBar");
    if (lvlBar) {
      lvlBar.innerHTML = "";
      const lvlChoices = [{ id: "ALL", label: `${t("allCategory")} (${totalFmt})` }].concat(
        state.levels.map((lvl) => {
          const cnt = allItems.filter((x) => x.level === lvl.id).length;
          return {
            id: lvl.id,
            label: `${lvl.icon} ${isKo ? lvl.name_ko : lvl.name_vi} (${cnt.toLocaleString()})`,
          };
        })
      );
      lvlChoices.forEach((c) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = `cat-chip ${state.wb.level === c.id ? "active" : ""}`;
        btn.textContent = c.label;
        btn.addEventListener("click", () => {
          stopSequence();
          state.wb.level = c.id;
          state.wb.category = "ALL";
          state.wb.index = 0;
          renderWordbook();
        });
        lvlBar.appendChild(btn);
      });
    }

    // Dynamic category dropdown based on active level
    const catSel = $("wbCategorySelect");
    if (catSel) {
      const catCounts = new Map();
      allItems.forEach((item) => {
        if (state.wb.level !== "ALL" && item.level !== state.wb.level) return;
        const cat = isKo ? item.category_ko : item.category_vi;
        catCounts.set(cat, (catCounts.get(cat) || 0) + 1);
      });
      if (state.wb.category !== "ALL" && !catCounts.has(state.wb.category)) {
        state.wb.category = "ALL";
      }
      catSel.innerHTML = `<option value="ALL">${t("wbCatAll")} (${catCounts.size})</option>`;
      catCounts.forEach((cnt, cat) => {
        const opt = document.createElement("option");
        opt.value = cat;
        opt.textContent = `${cat} (${cnt})`;
        if (state.wb.category === cat) opt.selected = true;
        catSel.appendChild(opt);
      });
    }

    if ($("btnWbHideSource")) $("btnWbHideSource").classList.toggle("active", state.wb.hideSource);
    if ($("btnWbHideTarget")) $("btnWbHideTarget").classList.toggle("active", state.wb.hideTarget);

    const filtered = getWordbookFilteredItems();
    const V = window.KR_VN_VISUALS;

    // Active filter summary chip
    if ($("wbActiveFilterLabel")) {
      const parts = [];
      if (state.wb.level !== "ALL") {
        const lo = state.levels.find((l) => l.id === state.wb.level);
        if (lo) parts.push(`${lo.icon} ${isKo ? lo.name_ko : lo.name_vi}`);
      } else {
        parts.push(t("allCategory"));
      }
      if (state.wb.category !== "ALL") parts.push(state.wb.category);
      if (state.wb.status !== "all") {
        const stMap = {
          star: t("wbStatusStar"),
          unstudied: t("wbStatusUnstudied"),
          mastered: t("wbStatusMastered"),
          due: t("wbStatusDue"),
        };
        parts.push(stMap[state.wb.status] || "");
      }
      $("wbActiveFilterLabel").textContent = parts.filter(Boolean).join(" · ");
    }

    if (!filtered.length) {
      if ($("wbResultCount")) $("wbResultCount").textContent = "0 / 0";
      if ($("wbDeckProgressFill")) $("wbDeckProgressFill").style.width = "0%";
      if (V) {
        V.renderVisualBanner($("wbVisual"), { emoji: "🔍", badgeLeft: t("allCategory"), badgeRight: "0 / 0", forceTheme: "warm", compact: true });
      }
      $("wbCardTarget").textContent = t("wbEmpty");
      $("wbCardPron").classList.add("hidden");
      $("wbCardSource").textContent = "";
      return;
    }

    if (state.wb.index >= filtered.length) state.wb.index = 0;
    if (state.wb.index < 0) state.wb.index = filtered.length - 1;

    const item = filtered[state.wb.index];
    const f = getFields(item);
    const p = getProgress(item.id);
    const mastered = p && p.mastery_level >= 2;
    const starred = isStarred(item.id);
    const lvlObj = state.levels.find((l) => l.id === item.level);
    const counterStr = `${(state.wb.index + 1).toLocaleString()} / ${filtered.length.toLocaleString()}`;
    const pct = Math.max(2, Math.round(((state.wb.index + 1) / filtered.length) * 100));

    if ($("wbResultCount")) $("wbResultCount").textContent = counterStr;
    if ($("wbDeckProgressFill")) $("wbDeckProgressFill").style.width = `${pct}%`;

    const cardEl = $("wbSingleCard");
    cardEl.classList.toggle("wb-mastered", Boolean(mastered));

    if (V) {
      V.renderVisualBanner($("wbVisual"), {
        item,
        emoji: item.emoji || "⭐",
        badgeLeft: `${lvlObj ? lvlObj.icon : "⭐"} ${f.category}`,
        badgeRight: `${mastered ? "✅ " : ""}${counterStr}`,
        compact: true,
        onClick: () => {
          playItemAudio(item, getTargetLang(), false);
        },
      });
    }

    const targetWrap = $("wbCardTargetWrap");
    const sourceWrap = $("wbCardSourceWrap");
    $("wbCardTarget").textContent = f.target;
    $("wbCardPron").textContent = f.pron || "";
    $("wbCardPron").classList.toggle("hidden", !f.pron);
    $("wbCardSource").textContent = f.source;

    targetWrap.classList.toggle("wb-masked", state.wb.hideTarget);
    targetWrap.classList.remove("wb-revealed");
    sourceWrap.classList.toggle("wb-masked", state.wb.hideSource);
    sourceWrap.classList.remove("wb-revealed");

    const starBtn = $("btnWbCardStar");
    if (starBtn) {
      starBtn.textContent = starred ? t("starSaved") : t("starSave");
      starBtn.classList.toggle("active", starred);
    }
    renderWbLoopModeUi();
  }

  function stepWordbookCard(delta) {
    const filtered = getWordbookFilteredItems();
    if (!filtered.length) return;
    state.wb.index = (state.wb.index + delta + filtered.length) % filtered.length;
    renderWordbook();
  }

  function randomWordbookCard() {
    const filtered = getWordbookFilteredItems();
    if (filtered.length <= 1) return;
    let nextIdx = state.wb.index;
    while (nextIdx === state.wb.index) {
      nextIdx = Math.floor(Math.random() * filtered.length);
    }
    state.wb.index = nextIdx;
    renderWordbook();
  }

  function renderWbLoopModeUi() {
    const mode = state.wb.loopMode || "ko_vi";
    const ko = isKoUi();
    if ($("labelWbLoopMode")) $("labelWbLoopMode").textContent = ko ? "🎧 자동듣기" : "🎧 Nghe liên tiếp";
    if ($("btnWbModeKoVi")) $("btnWbModeKoVi").textContent = ko ? "🇰🇷→🇻🇳 한·베" : "🇰🇷→🇻🇳 Hàn·Việt";
    if ($("btnWbModeViKo")) $("btnWbModeViKo").textContent = ko ? "🇻🇳→🇰🇷 베·한" : "🇻🇳→🇰🇷 Việt·Hàn";
    if ($("btnWbModeTarget")) $("btnWbModeTarget").textContent = ko ? "🔊 외국어만" : "🔊 1 ngôn ngữ";
    document.querySelectorAll(".wb-loop-mode-btn").forEach((b) => {
      b.classList.toggle("active", b.dataset.wbloop === mode);
    });
  }

  function setWbLoopMode(mode) {
    if (!["ko_vi", "vi_ko", "target"].includes(mode)) return;
    state.wb.loopMode = mode;
    savePrefs();
    renderWbLoopModeUi();
  }

  function setWbSpeakingHighlight(lang) {
    const tWrap = $("wbCardTargetWrap");
    const sWrap = $("wbCardSourceWrap");
    if (!tWrap || !sWrap) return;
    tWrap.classList.remove("wb-speaking-now");
    sWrap.classList.remove("wb-speaking-now");
    if (!lang) return;
    const tgtLang = getTargetLang();
    if (lang === tgtLang) tWrap.classList.add("wb-speaking-now");
    else sWrap.classList.add("wb-speaking-now");
  }

  function setWbLoopStatus(msg) {
    const el = $("wbLoopStatus");
    if (!el) return;
    if (!msg) {
      el.classList.add("hidden");
      el.textContent = "";
      return;
    }
    el.textContent = msg;
    el.classList.remove("hidden");
  }

  async function playWordbookLoop() {
    const filtered = getWordbookFilteredItems();
    if (!filtered.length) return;
    if (state.wb.index >= filtered.length || state.wb.index < 0) state.wb.index = 0;

    // Cancel any previous loop WITHOUT double-pausing audioPlayer before synchronous iOS play()!
    activeSeqToken += 1;
    const mySeq = activeSeqToken;
    state.sequenceAbort = false;
    state.rp.running = false;
    state.commute.playing = false;
    state.wb.playing = true;
    if ($("btnWbPlayLoop")) $("btnWbPlayLoop").classList.add("hidden");
    if ($("btnWbStopLoop")) $("btnWbStopLoop").classList.remove("hidden");
    requestCommuteWakeLock();

    const playLangForItem = (item, lang) => {
      const text = lang === "vi" ? item.vi : item.ko;
      return !item.is_custom
        ? playMp3ById(item.id, lang, text, false)
        : speakViaBrowserTTS(text, lang, false);
    };

    let isFirstTick = true;
    while (mySeq === activeSeqToken && !state.sequenceAbort && state.wb.playing && state.wb.index < filtered.length) {
      const item = filtered[state.wb.index];
      const mode = state.wb.loopMode || "ko_vi";
      const langs = mode === "ko_vi" ? ["ko", "vi"] : (mode === "vi_ko" ? ["vi", "ko"] : [getTargetLang()]);
      const spdLbl = `${getActiveSpeedRate()}x`;
      const posLbl = `${(state.wb.index + 1).toLocaleString()}/${filtered.length.toLocaleString()}`;
      const koUi = isKoUi();

      for (let stepIdx = 0; stepIdx < langs.length; stepIdx += 1) {
        if (mySeq !== activeSeqToken || state.sequenceAbort || !state.wb.playing) break;
        const lang = langs[stepIdx];
        const langTag = lang === "ko"
          ? (koUi ? "🇰🇷 한국어" : "🇰🇷 Tiếng Hàn")
          : (koUi ? "🇻🇳 베트남어" : "🇻🇳 Tiếng Việt");

        // On very first audio call, start SYNCHRONOUSLY inside user click gesture BEFORE heavy DOM rebuild (iOS Safari rule!)
        const playPromise = playLangForItem(item, lang);
        if (!isFirstTick && stepIdx === 0) {
          renderWordbook();
        }
        isFirstTick = false;
        setWbSpeakingHighlight(lang);
        setWbLoopStatus(`🎧 [${posLbl}] ${langTag} (${spdLbl})`);

        await playPromise;
        if (mySeq !== activeSeqToken || state.sequenceAbort || !state.wb.playing) break;

        if (stepIdx < langs.length - 1) {
          if (!(await waitAbortable(380, mySeq))) break;
        }
      }

      if (mySeq !== activeSeqToken || state.sequenceAbort || !state.wb.playing) break;
      setWbSpeakingHighlight(null);
      if (!(await waitAbortable(650, mySeq))) break;
      if (mySeq !== activeSeqToken || state.sequenceAbort || !state.wb.playing) break;
      state.wb.index = (state.wb.index + 1) % filtered.length;
    }

    if (mySeq === activeSeqToken) {
      state.wb.playing = false;
      releaseCommuteWakeLock();
      setWbSpeakingHighlight(null);
      setWbLoopStatus("");
      if ($("btnWbStopLoop")) $("btnWbStopLoop").classList.add("hidden");
      if ($("btnWbPlayLoop")) $("btnWbPlayLoop").classList.remove("hidden");
    }
  }

  function renderAll() {
    const stats = computeStats();
    $("statStudied").textContent = `${stats.studied} / ${stats.total}`;
    $("statMastered").textContent = `${stats.mastered}`;
    $("statDue").textContent = `${stats.dueCount}`;
    renderLevels(stats);
    updateMobileAppBar(stats);
    applyFilters();
    renderBasics();
    renderDialogues();
    renderDueList(stats);
    renderWordbook(stats);
    renderDailyGoalStrip();
  }

  function selectLevel(levelId) {
    stopSequence();
    state.level = levelId;
    state.selectedCategory = "ALL";
    state.currentIndex = 0;
    closeDashDrawer();
    savePrefs();
    refreshLevelItems();
    renderAll();
    if (state.mode === "quiz") buildQuiz();
  }

  function switchMode(mode) {
    stopSequence();
    closeDashDrawer();
    state.mode = mode;
    document.querySelectorAll(".mode-tab").forEach((tab) => {
      tab.classList.toggle("active", tab.dataset.mode === mode);
    });
    const panels = {
      learn: "panelLearn",
      translate: "panelTranslate",
      basics: "panelBasics",
      dialogue: "panelDialogue",
      speak: "panelSpeak",
      quiz: "panelQuiz",
      review: "panelReview",
    };
    Object.entries(panels).forEach(([k, id]) => {
      if ($(id)) $(id).classList.toggle("active", k === mode);
    });
    try { window.scrollTo(0, 0); } catch (_e) { /* ignore */ }

    if (mode === "quiz" && !state.quiz.questions.length) {
      buildQuiz();
    }
  }

  // ==================== Quiz v8.1 (4 Modes + Combo + Wrong-Answer Review) ====================
  function shuffle(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function tokenizeSentence(text) {
    return (text || "")
      .replace(/[.,!?~"'()]/g, " ")
      .trim()
      .split(/\s+/)
      .filter(Boolean);
  }

  function getQuizPool(customItemsList) {
    if (Array.isArray(customItemsList) && customItemsList.length) {
      return customItemsList.slice();
    }
    const scope = ($("quizScopeSelect") && $("quizScopeSelect").value) || state.quiz.scope || "level";
    state.quiz.scope = scope;
    if (scope === "all") return getAllItems();
    if (scope === "due") {
      const stats = computeStats();
      if (stats.dueItems.length >= 2) return stats.dueItems.slice();
    }
    const lvlPool = state.allLevelItems.slice();
    return lvlPool.length >= 4 ? lvlPool : getAllItems();
  }

  function buildQuiz(customItemsList = null) {
    stopSequence();
    const quizCount = parseInt($("quizCountSelect").value, 10) || 10;
    const qmode = state.quiz.qmode || "choice";
    const distractorBase = state.allLevelItems.length >= 4 ? state.allLevelItems : getAllItems();
    let pool = getQuizPool(customItemsList);

    if (qmode === "build") {
      const multiWord = pool.filter((item) => tokenizeSentence(getFields(item).target).length >= 2);
      if (multiWord.length >= 3) pool = multiWord;
      else pool = getAllItems().filter((item) => tokenizeSentence(getFields(item).target).length >= 2);
    }

    const selected = customItemsList
      ? shuffle(pool)
      : shuffle(pool).slice(0, Math.min(quizCount, pool.length));

    const questions = selected.map((item) => {
      const f = getFields(item);
      const others = distractorBase.filter((o) => o.id !== item.id);
      const wrong = shuffle(others).slice(0, 3);
      const choices = shuffle([item].concat(wrong));
      const base = {
        qmode,
        item,
        item_id: item.id,
        emoji: item.emoji || "🎯",
        category: f.category,
        prompt: f.source,
        answer_id: item.id,
        answer_text: f.target,
        answer_pron: f.pron,
        source_text: f.source,
        target_lang: getTargetLang(),
      };

      if (qmode === "listen") {
        base.options = choices.map((o) => {
          const of = getFields(o);
          return { id: o.id, text: of.source, hint: "" };
        });
      } else if (qmode === "ox") {
        const isTrue = Math.random() < 0.5 || !wrong.length;
        const shownItem = isTrue ? item : wrong[0];
        const sf = getFields(shownItem);
        base.oxIsTrue = isTrue;
        base.oxShownTarget = sf.target;
        base.oxShownPron = sf.pron;
      } else if (qmode === "build") {
        const tokens = tokenizeSentence(f.target);
        let shuffledTokens = shuffle(tokens.map((word, idx) => ({ idx, word })));
        if (tokens.length > 1 && shuffledTokens.map((x) => x.word).join(" ") === tokens.join(" ")) {
          shuffledTokens = shuffledTokens.slice(1).concat(shuffledTokens[0]);
        }
        base.buildTokens = tokens;
        base.buildBank = shuffledTokens;
      } else {
        base.options = choices.map((o) => {
          const of = getFields(o);
          return { id: o.id, text: of.target, hint: of.pron };
        });
      }
      return base;
    });

    state.quiz.questions = questions;
    state.quiz.index = 0;
    state.quiz.score = 0;
    state.quiz.streak = 0;
    state.quiz.bestStreak = 0;
    state.quiz.wrongItems = [];
    state.quiz.buildPicked = [];
    state.quiz.answered = false;
    state.quiz.count = questions.length;
    renderQuizQuestion();
  }

  function updateQuizHud() {
    const qState = state.quiz;
    const total = qState.questions.length || 1;
    const currentNum = Math.min(qState.index + 1, total);
    const pct = qState.index >= total ? 100 : Math.round(((qState.index + (qState.answered ? 1 : 0)) / total) * 100);
    $("quizProgress").textContent = qState.index >= total ? `${total} / ${total}` : `${currentNum} / ${total}`;
    $("quizScoreText").textContent = `${t("quizScorePrefix")}${qState.score}`;
    if ($("quizProgressFill")) $("quizProgressFill").style.width = `${Math.max(5, pct)}%`;
    const streakEl = $("quizStreakBadge");
    if (streakEl) {
      if (qState.streak >= 2) {
        streakEl.textContent = `🔥 ${qState.streak}${state.direction === "ko_to_vi" ? "연속!" : " liên tiếp!"}`;
        streakEl.classList.remove("hidden");
      } else {
        streakEl.classList.add("hidden");
      }
    }
  }

  function renderQuizSummary() {
    const qState = state.quiz;
    const total = qState.questions.length || 1;
    const pct = Math.round((qState.score / total) * 100);
    const V = window.KR_VN_VISUALS;

    updateQuizHud();
    if (V) {
      V.renderVisualBanner($("quizVisual"), {
        emoji: pct >= 80 ? "🏆" : pct >= 50 ? "🌟" : "💪",
        badgeLeft: t("quizDoneTitle"),
        badgeRight: `${pct}%`,
        forceTheme: pct >= 80 ? "play" : "warm",
        compact: true,
      });
    }

    $("quizPrompt").textContent = "";
    $("quizSubPrompt").classList.add("hidden");
    $("quizAudioRow").classList.add("hidden");
    $("quizOptions").innerHTML = "";
    $("quizOptions").classList.add("hidden");
    $("quizOxWrap").classList.add("hidden");
    $("quizBuildWrap").classList.add("hidden");
    $("quizFeedback").textContent = "";
    $("btnQuizNext").classList.add("hidden");

    const summary = $("quizSummaryBox");
    summary.classList.remove("hidden");
    const grade = pct === 100 ? "🏆 S" : pct >= 80 ? "🌟 A" : pct >= 60 ? "👍 B" : "💪 C";
    const isKo = state.direction === "ko_to_vi";
    const gradeTitle = pct === 100
      ? (isKo ? "완벽 마스터!" : "Xuất sắc tuyệt đối!")
      : pct >= 80
        ? (isKo ? "아주 훌륭해요!" : "Rất giỏi!")
        : pct >= 60
          ? (isKo ? "잘하고 있어요!" : "Khá tốt rồi!")
          : (isKo ? "조금만 더 복습해 봐요!" : "Ôn lại thêm chút nữa nhé!");

    $("quizGradeBadge").textContent = grade;
    $("quizGradeTitle").textContent = gradeTitle;
    $("quizGradeMeta").textContent = isKo
      ? `${qState.score} / ${total} (${pct}%) · 최고 콤보 🔥 ${qState.bestStreak}`
      : `${qState.score} / ${total} (${pct}%) · Chuỗi cao nhất 🔥 ${qState.bestStreak}`;

    const wrongWrap = $("quizWrongListWrap");
    const wrongList = $("quizWrongList");
    const retryBtn = $("btnRetryWrong");
    wrongList.innerHTML = "";

    if (qState.wrongItems.length) {
      wrongWrap.classList.remove("hidden");
      retryBtn.classList.remove("hidden");
      qState.wrongItems.forEach((item) => {
        const f = getFields(item);
        const row = document.createElement("div");
        row.className = "quiz-wrong-item";
        row.innerHTML = `
          <div class="qwi-text">
            <strong>${item.emoji || "⭐"} ${f.target}</strong>
            <span>${f.source}${f.pron ? ` · ${f.pron}` : ""}</span>
          </div>
          <button type="button" class="btn btn-mini qwi-play">🔊</button>
        `;
        row.querySelector(".qwi-play").addEventListener("click", () => {
          playItemAudio(item, getTargetLang(), false);
        });
        wrongList.appendChild(row);
      });
    } else {
      wrongWrap.classList.add("hidden");
      retryBtn.classList.add("hidden");
    }
  }

  function renderBuildQuizStage(q) {
    const slotsEl = $("quizBuildSlots");
    const bankEl = $("quizBuildBank");
    slotsEl.innerHTML = "";
    bankEl.innerHTML = "";

    if (!state.quiz.buildPicked.length) {
      const ph = document.createElement("span");
      ph.className = "build-placeholder";
      ph.textContent = t("buildPlaceholder");
      slotsEl.appendChild(ph);
    } else {
      state.quiz.buildPicked.forEach((bankIdx, pos) => {
        const tok = q.buildBank[bankIdx];
        const chip = document.createElement("button");
        chip.type = "button";
        chip.className = "build-chip picked";
        chip.textContent = tok.word;
        chip.disabled = state.quiz.answered;
        chip.addEventListener("click", () => {
          if (state.quiz.answered) return;
          state.quiz.buildPicked.splice(pos, 1);
          renderBuildQuizStage(q);
        });
        slotsEl.appendChild(chip);
      });
    }

    q.buildBank.forEach((tok, bankIdx) => {
      const used = state.quiz.buildPicked.includes(bankIdx);
      const chip = document.createElement("button");
      chip.type = "button";
      chip.className = `build-chip ${used ? "used" : ""}`;
      chip.textContent = tok.word;
      chip.disabled = used || state.quiz.answered;
      chip.addEventListener("click", () => {
        if (state.quiz.answered || used) return;
        state.quiz.buildPicked.push(bankIdx);
        renderBuildQuizStage(q);
      });
      bankEl.appendChild(chip);
    });

    $("btnBuildCheck").disabled = state.quiz.answered || !state.quiz.buildPicked.length;
    $("btnBuildClear").disabled = state.quiz.answered || !state.quiz.buildPicked.length;
  }

  function renderQuizQuestion() {
    const qState = state.quiz;
    const total = qState.questions.length;
    const V = window.KR_VN_VISUALS;

    if (!total || qState.index >= total) {
      renderQuizSummary();
      return;
    }

    const q = qState.questions[qState.index];
    qState.answered = false;
    qState.buildPicked = [];
    updateQuizHud();

    $("quizSummaryBox").classList.add("hidden");
    $("quizFeedback").textContent = "";
    $("btnQuizNext").classList.add("hidden");
    $("quizAudioRow").classList.remove("hidden");

    const modeBadgeMap = {
      choice: t("qModeChoice"),
      listen: t("qModeListen"),
      ox: t("qModeOx"),
      build: t("qModeBuild"),
    };

    if (V) {
      if (q.qmode === "listen") {
        V.renderVisualBanner($("quizVisual"), {
          emoji: "🎧",
          badgeLeft: modeBadgeMap.listen,
          badgeRight: `${qState.index + 1} / ${total}`,
          subtitle: t("tapToListen"),
          forceTheme: "listen",
          compact: true,
          onClick: () => playItemAudio(q.item, q.target_lang, false),
        });
      } else {
        V.renderVisualBanner($("quizVisual"), {
          item: q.item,
          emoji: q.emoji || "🎯",
          badgeLeft: `${modeBadgeMap[q.qmode] || ""} · ${q.category}`,
          badgeRight: `${qState.index + 1} / ${total}`,
          compact: true,
          onClick: () => playItemAudio(q.item, q.target_lang, false),
        });
      }
    }

    $("quizOptions").classList.toggle("hidden", q.qmode !== "choice" && q.qmode !== "listen");
    $("quizOxWrap").classList.toggle("hidden", q.qmode !== "ox");
    $("quizBuildWrap").classList.toggle("hidden", q.qmode !== "build");

    if (q.qmode === "listen") {
      $("quizPrompt").textContent = t("listenPrompt");
      $("quizSubPrompt").classList.add("hidden");
      // Call synchronously inside user tap so Android Chrome allows autoplay!
      if (state.mode === "quiz") {
        playItemAudio(q.item, q.target_lang, false);
      }
    } else if (q.qmode === "ox") {
      $("quizPrompt").textContent = q.source_text;
      $("quizSubPrompt").classList.remove("hidden");
      const pronLine = qState.showHints && q.oxShownPron ? ` <span class="ox-pron">(${escapeHtmlDict(q.oxShownPron)})</span>` : "";
      $("quizSubPrompt").innerHTML = `<span class="ox-eq">=</span> <strong>${escapeHtmlDict(q.oxShownTarget)}</strong>${pronLine}`;
      $("btnOxTrue").disabled = false;
      $("btnOxFalse").disabled = false;
      $("btnOxTrue").classList.remove("correct", "wrong");
      $("btnOxFalse").classList.remove("correct", "wrong");
    } else if (q.qmode === "build") {
      $("quizPrompt").textContent = q.source_text;
      $("quizSubPrompt").classList.remove("hidden");
      $("quizSubPrompt").textContent = qState.showHints && q.answer_pron
        ? `${t("pronPrefix")}${q.answer_pron}`
        : t("buildPromptHint");
      renderBuildQuizStage(q);
    } else {
      $("quizPrompt").textContent = q.prompt;
      $("quizSubPrompt").classList.add("hidden");
    }

    if (q.qmode === "choice" || q.qmode === "listen") {
      const optionsEl = $("quizOptions");
      optionsEl.innerHTML = "";
      const letters = ["A", "B", "C", "D"];
      q.options.forEach((opt, idx) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "quiz-opt";
        const showHint = qState.showHints && opt.hint;
        btn.innerHTML = `
          <span class="quiz-opt-letter">${letters[idx] || idx + 1}</span>
          <span class="quiz-opt-body">
            <span class="quiz-opt-main">${escapeHtmlDict(opt.text)}</span>
            ${showHint ? `<span class="quiz-opt-hint">${escapeHtmlDict(opt.hint)}</span>` : ""}
          </span>
        `;
        btn.addEventListener("click", () => handleQuizAnswer(btn, opt.id, q));
        optionsEl.appendChild(btn);
      });
    }
  }

  function finalizeQuizResult(isCorrect, q, customMsg = null) {
    state.quiz.answered = true;
    if (isCorrect) {
      state.quiz.score += 1;
      state.quiz.streak += 1;
      if (state.quiz.streak > state.quiz.bestStreak) state.quiz.bestStreak = state.quiz.streak;
      $("quizFeedback").textContent = customMsg || t("quizCorrect");
      $("quizFeedback").style.color = "var(--success)";
    } else {
      state.quiz.streak = 0;
      if (!state.quiz.wrongItems.some((x) => x.id === q.item_id)) {
        state.quiz.wrongItems.push(q.item);
      }
      const correctDisplay = q.qmode === "listen"
        ? `${q.answer_text} (${q.source_text})`
        : `${q.answer_text}${q.answer_pron ? ` [${q.answer_pron}]` : ""}`;
      $("quizFeedback").textContent = customMsg || `${t("quizWrongPrefix")}${correctDisplay}`;
      $("quizFeedback").style.color = "var(--danger)";
    }

    updateQuizHud();
    $("btnQuizNext").classList.remove("hidden");
    playItemAudio(q.item, q.target_lang, false);
    markProgress(q.item_id, isCorrect, false);
  }

  function handleQuizAnswer(clickedBtn, chosenId, q) {
    if (state.quiz.answered) return;
    const isCorrect = chosenId === q.answer_id;

    document.querySelectorAll(".quiz-opt").forEach((btn, i) => {
      btn.disabled = true;
      if (q.options[i] && q.options[i].id === q.answer_id) btn.classList.add("correct");
    });
    if (!isCorrect && clickedBtn) clickedBtn.classList.add("wrong");
    finalizeQuizResult(isCorrect, q);
  }

  function handleOxAnswer(userSaysTrue) {
    const q = state.quiz.questions[state.quiz.index];
    if (!q || state.quiz.answered) return;
    const isCorrect = userSaysTrue === q.oxIsTrue;
    $("btnOxTrue").disabled = true;
    $("btnOxFalse").disabled = true;
    const correctBtn = q.oxIsTrue ? $("btnOxTrue") : $("btnOxFalse");
    const chosenBtn = userSaysTrue ? $("btnOxTrue") : $("btnOxFalse");
    correctBtn.classList.add("correct");
    if (!isCorrect) chosenBtn.classList.add("wrong");
    const msg = isCorrect
      ? `${t("quizCorrect")} (${q.answer_text})`
      : `${t("quizWrongPrefix")}${q.answer_text}${q.answer_pron ? ` [${q.answer_pron}]` : ""}`;
    finalizeQuizResult(isCorrect, q, msg);
  }

  function handleBuildCheck() {
    const q = state.quiz.questions[state.quiz.index];
    if (!q || state.quiz.answered || !state.quiz.buildPicked.length) return;
    const userBuilt = state.quiz.buildPicked.map((i) => q.buildBank[i].word).join(" ");
    const targetClean = q.buildTokens.join(" ");
    const isCorrect = normalizeSpeech(userBuilt) === normalizeSpeech(targetClean);
    finalizeQuizResult(isCorrect, q);
    renderBuildQuizStage(q);
  }

  // ==================== Speech Recognition ====================
  function normalizeSpeech(str) {
    return (str || "").toLowerCase().replace(/[.,!?~'"()\-·/]/g, "").replace(/\s+/g, " ").trim();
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

  let activeSpeechRec = null;
  let speechSafetyTimer = null;
  let speechStartWatchdog = null;
  let lastInterimSpoken = "";
  let speechScoredCurrent = false;
  let speechRetryAttempted = false;

  // Layer 2: iPhone 100%-working Local Voice Recorder (MediaRecorder + Live Meter)
  let voiceRecorder = null;
  let voiceStream = null;
  let voiceChunks = [];
  let voiceBlobUrl = "";
  let voiceMeterRaf = null;
  let voiceAudioCtx = null;
  let voiceStopTimer = null;
  let dictationDebounceTimer = null;

  function resetSpeechUi() {
    state.isListening = false;
    activeSpeechRec = null;
    if (speechSafetyTimer) {
      clearTimeout(speechSafetyTimer);
      speechSafetyTimer = null;
    }
    if (speechStartWatchdog) {
      clearTimeout(speechStartWatchdog);
      speechStartWatchdog = null;
    }
    if ($("btnMic")) $("btnMic").classList.remove("listening");
    if ($("speakWave")) $("speakWave").classList.add("hidden");
    if ($("micBtnText")) $("micBtnText").textContent = t("micBtnText");
  }

  function applySpeakScore(spoken, item, f, force = false) {
    if (!spoken || (speechScoredCurrent && !force)) return;
    speechScoredCurrent = true;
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
  }

  function stopSpeechPractice(silent = false) {
    const rec = activeSpeechRec;
    const captured = lastInterimSpoken;
    const item = state.items[state.currentIndex];
    resetSpeechUi();
    if (rec) {
      try { rec.onstart = null; rec.onresult = null; rec.onerror = null; rec.onend = null; } catch (_e) { /* ignore */ }
      try { rec.stop(); } catch (_e) {
        try { rec.abort(); } catch (_e2) { /* ignore */ }
      }
    }
    if (!silent && captured && item) {
      applySpeakScore(captured, item, getFields(item));
    }
  }

  function setMicStatus(msg, tone = "") {
    const el = $("micStatus");
    if (!el) return;
    el.textContent = msg || "";
    el.className = `mic-status${msg ? " is-visible" : ""}${tone ? ` is-${tone}` : ""}`;
    if ($("btnSelfSpeakDone")) {
      $("btnSelfSpeakDone").classList.toggle("self-highlight", tone === "warn");
    }
    if ($("iosSpeakTools")) {
      $("iosSpeakTools").classList.toggle("tools-spotlight", tone === "warn");
    }
  }

  async function primeIosAudioSessionForMic() {
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) return false;
    try {
      const s = await navigator.mediaDevices.getUserMedia({ audio: true });
      s.getTracks().forEach((tr) => tr.stop());
      return true;
    } catch (_e) {
      return false;
    }
  }

  function launchSpeechRecognition(item, f, useShortLang = false) {
    const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRec) return false;

    let rec;
    try {
      rec = new SpeechRec();
    } catch (_e) {
      return false;
    }

    const targetLang = getTargetLang();
    rec.lang = useShortLang ? targetLang : (targetLang === "vi" ? "vi-VN" : "ko-KR");
    rec.interimResults = true;
    rec.continuous = false;
    rec.maxAlternatives = 1;

    activeSpeechRec = rec;
    lastInterimSpoken = "";
    speechScoredCurrent = false;
    state.isListening = true;
    let didStart = false;

    $("btnMic").classList.add("listening");
    if ($("speakWave")) $("speakWave").classList.remove("hidden");
    $("micBtnText").textContent = state.direction === "ko_to_vi"
      ? "⏹ 듣고 있어요 (말 끝나면 다시 누르기)"
      : "⏹ Đang nghe (Nói xong bấm lại)";
    setMicStatus(
      state.direction === "ko_to_vi"
        ? "🎤 지금 또박또박 말해 보세요..."
        : "🎤 Hãy nói to rõ ngay bây giờ...",
      "info"
    );

    const handleIosFallback = async (reasonCode) => {
      if (IS_IOS && !speechRetryAttempted) {
        speechRetryAttempted = true;
        stopSpeechPractice(true);
        setMicStatus("🔄 아이폰 오디오 세션을 전환하고 다시 연결 중...", "info");
        await primeIosAudioSessionForMic();
        setTimeout(() => {
          if (!state.isListening && state.mode === "speak") {
            const ok = launchSpeechRecognition(item, f, true);
            if (!ok) {
              setMicStatus(
                `📱 아이폰 정책으로 웹 음성인식이 차단되었습니다(${reasonCode || "iOS"}). 바로 아래 [🎙️ 내 목소리 녹음·비교] 또는 [📱 키보드 🎤 채점]을 쓰시면 100% 됩니다!`,
                "warn"
              );
            }
          }
        }, 250);
        return;
      }
      resetSpeechUi();
      setMicStatus(
        IS_IOS
          ? `📱 아이폰 Safari/웹뷰가 웹 음성인식을 차단했습니다(${reasonCode || "iOS 제한"}). 바로 아래 [🎙️ 내 목소리 녹음·비교] 또는 [📱 아이폰 키보드 🎤 채점]을 이용해 주세요!`
          : t("micUnsupported"),
        "warn"
      );
    };

    // 1.6s onstart watchdog catches iOS Safari silent post-audio deadlock!
    if (IS_IOS) {
      speechStartWatchdog = setTimeout(() => {
        if (state.isListening && activeSpeechRec === rec && !didStart && !lastInterimSpoken) {
          handleIosFallback("no-start");
        }
      }, 1600);
    }

    // 10s overall safety watchdog
    speechSafetyTimer = setTimeout(() => {
      if (state.isListening) stopSpeechPractice(false);
    }, 10000);

    rec.onstart = () => {
      didStart = true;
      if (speechStartWatchdog) {
        clearTimeout(speechStartWatchdog);
        speechStartWatchdog = null;
      }
    };

    rec.onresult = (event) => {
      didStart = true;
      if (speechStartWatchdog) {
        clearTimeout(speechStartWatchdog);
        speechStartWatchdog = null;
      }
      let fullText = "";
      let isFinal = false;
      for (let i = 0; i < event.results.length; i++) {
        const res = event.results[i];
        if (res && res[0] && res[0].transcript) {
          fullText += res[0].transcript + " ";
          if (res.isFinal) isFinal = true;
        }
      }
      const clean = fullText.trim();
      if (clean) {
        lastInterimSpoken = clean;
        setMicStatus(`🎤 "${clean}"`, "info");
      }
      if (isFinal && clean) {
        applySpeakScore(clean, item, f);
        setMicStatus("", "");
        stopSpeechPractice(true);
      }
    };

    rec.onerror = (ev) => {
      const code = ev && ev.error ? ev.error : "";
      if (lastInterimSpoken && !speechScoredCurrent) {
        applySpeakScore(lastInterimSpoken, item, f);
        setMicStatus("", "");
        resetSpeechUi();
        return;
      }
      if (IS_IOS && !speechRetryAttempted && (code === "audio-capture" || code === "aborted" || code === "service-not-allowed" || code === "language-not-supported")) {
        handleIosFallback(code);
        return;
      }
      if (code === "not-allowed" || code === "service-not-allowed") {
        setMicStatus(
          IS_IOS
            ? `📱 아이폰 웹 음성인식이 차단되어 있습니다(${code}). 아래 [🎙️ 내 목소리 녹음·비교] 또는 [📱 키보드 🎤 채점]을 누르면 바로 연습·채점됩니다!`
            : "🔒 마이크 권한을 허용해 주세요!",
          "warn"
        );
      } else if (code === "no-speech") {
        setMicStatus(
          state.direction === "ko_to_vi"
            ? "🎤 목소리가 잘 안 들렸어요. 다시 누르고 크게 말하거나 아래 [🎙️ 내 목소리 녹음]을 써보세요!"
            : "🎤 Chưa nghe rõ giọng bạn. Bấm lại và nói to hơn nhé!",
          "warn"
        );
      } else {
        setMicStatus(
          IS_IOS
            ? `📱 아이폰 음성인식 제한(${code || "iOS"}). 아래 [🎙️ 내 목소리 녹음·비교] 또는 [📱 키보드 🎤 채점]은 100% 작동합니다!`
            : t("micUnsupported"),
          "warn"
        );
      }
      resetSpeechUi();
    };

    rec.onend = () => {
      if (lastInterimSpoken && !speechScoredCurrent) {
        applySpeakScore(lastInterimSpoken, item, f);
        setMicStatus("", "");
      }
      resetSpeechUi();
    };

    try {
      rec.start();
      return true;
    } catch (_e) {
      resetSpeechUi();
      return false;
    }
  }

  function startSpeechPractice() {
    // True Start/Stop toggle so iPhone Safari NEVER deadlocks!
    if (state.isListening) {
      stopSpeechPractice(false);
      return;
    }

    stopVoiceRecorder(true);

    const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (IS_IOS_STANDALONE || !SpeechRec) {
      setMicStatus(
        IS_IOS
          ? "📱 아이폰 홈화면 앱(PWA)이나 인앱 브라우저는 애플 정책상 웹 음성인식이 차단됩니다. 바로 아래 [🎙️ 내 목소리 녹음·비교] 또는 [📱 키보드 🎤 채점]을 사용하세요 (100% 작동)!"
          : t("micUnsupported"),
        "warn"
      );
      if ($("iosDictationInput")) $("iosDictationInput").focus();
      return;
    }

    const item = state.items[state.currentIndex];
    if (!item) return;
    const f = getFields(item);

    // Pause audio cleanly BEFORE opening iOS mic (without breaking <audio> src!)
    stopAllAudio();
    speechRetryAttempted = false;

    const ok = launchSpeechRecognition(item, f, false);
    if (!ok) {
      setMicStatus(
        IS_IOS
          ? "📱 아이폰 웹 음성인식 시작이 차단되었습니다. 아래 [🎙️ 내 목소리 녹음·비교] 또는 [📱 키보드 🎤 채점]으로 바로 연습하세요!"
          : t("micUnsupported"),
        "warn"
      );
    }
  }

  // ==================== Layer 2: iPhone 100%-Guaranteed Voice Recorder & Playback ====================
  function getBestRecorderMime() {
    if (typeof MediaRecorder === "undefined" || !MediaRecorder.isTypeSupported) return "";
    const list = ["audio/mp4", "audio/webm;codecs=opus", "audio/webm", "audio/ogg"];
    for (const mime of list) {
      try {
        if (MediaRecorder.isTypeSupported(mime)) return mime;
      } catch (_e) { /* ignore */ }
    }
    return "";
  }

  function cleanupVoiceMeter() {
    if (voiceMeterRaf) {
      cancelAnimationFrame(voiceMeterRaf);
      voiceMeterRaf = null;
    }
    if (voiceStopTimer) {
      clearTimeout(voiceStopTimer);
      voiceStopTimer = null;
    }
    if (voiceAudioCtx) {
      try { voiceAudioCtx.close(); } catch (_e) { /* ignore */ }
      voiceAudioCtx = null;
    }
    if ($("voiceMeterWrap")) $("voiceMeterWrap").classList.add("hidden");
    if ($("voiceMeterFill")) $("voiceMeterFill").style.width = "12%";
  }

  function stopVoiceRecorder(silent = false) {
    cleanupVoiceMeter();
    if ($("btnVoiceRec")) {
      $("btnVoiceRec").classList.remove("recording");
      $("btnVoiceRec").textContent = state.direction === "ko_to_vi"
        ? "🎙️ 내 목소리 녹음·비교"
        : "🎙️ Ghi âm & So sánh";
    }
    const mr = voiceRecorder;
    voiceRecorder = null;
    if (mr && mr.state !== "inactive") {
      try {
        if (silent) mr.onstop = null;
        mr.stop();
      } catch (_e) { /* ignore */ }
    }
    if (voiceStream) {
      try { voiceStream.getTracks().forEach((tr) => tr.stop()); } catch (_e) { /* ignore */ }
      voiceStream = null;
    }
  }

  function playMyRecordedVoice() {
    if (!voiceBlobUrl) return;
    stopAllAudio();
    const mv = $("myVoicePlayer");
    if (!mv) return;
    mv.src = voiceBlobUrl;
    setAudioStopUi(true);
    mv.onended = () => setAudioStopUi(false);
    mv.onerror = () => setAudioStopUi(false);
    const p = mv.play();
    if (p && typeof p.catch === "function") {
      p.catch(() => setAudioStopUi(false));
    }
  }

  async function toggleVoiceRecorder() {
    if (voiceRecorder && voiceRecorder.state === "recording") {
      stopVoiceRecorder(false);
      return;
    }

    stopSpeechPractice(true);
    stopAllAudio();

    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia || typeof MediaRecorder === "undefined") {
      setMicStatus("📱 이 브라우저에서는 녹음이 제한됩니다. 아래 [📱 키보드 🎤 채점] 입력창을 이용해 주세요!", "warn");
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      voiceStream = stream;
      voiceChunks = [];
      const mime = getBestRecorderMime();
      const mr = mime ? new MediaRecorder(stream, { mimeType: mime }) : new MediaRecorder(stream);
      voiceRecorder = mr;

      mr.ondataavailable = (ev) => {
        if (ev.data && ev.data.size > 0) voiceChunks.push(ev.data);
      };

      mr.onstop = () => {
        cleanupVoiceMeter();
        if (voiceStream) {
          try { voiceStream.getTracks().forEach((tr) => tr.stop()); } catch (_e) { /* ignore */ }
          voiceStream = null;
        }
        if ($("btnVoiceRec")) {
          $("btnVoiceRec").classList.remove("recording");
          $("btnVoiceRec").textContent = state.direction === "ko_to_vi"
            ? "🎙️ 다시 녹음하기"
            : "🎙️ Ghi âm lại";
        }
        if (!voiceChunks.length) return;
        const blob = new Blob(voiceChunks, { type: mr.mimeType || mime || "audio/mp4" });
        if (voiceBlobUrl) {
          try { URL.revokeObjectURL(voiceBlobUrl); } catch (_e) { /* ignore */ }
        }
        voiceBlobUrl = URL.createObjectURL(blob);
        if ($("btnVoicePlayMine")) $("btnVoicePlayMine").classList.remove("hidden");
        setMicStatus("✅ 녹음 완료! 방금 녹음한 내 발음을 바로 재생해 드립니다. 원어민과 비교해 보세요!", "ok");
        playMyRecordedVoice();
      };

      mr.start();
      if ($("btnVoiceRec")) {
        $("btnVoiceRec").classList.add("recording");
        $("btnVoiceRec").textContent = state.direction === "ko_to_vi"
          ? "⏹ 녹음 끝 → 내 발음 듣기"
          : "⏹ Dừng & Nghe lại";
      }
      setMicStatus("🎙️ 녹음 중! 따라 말한 뒤 [⏹ 녹음 끝]을 누르면 내 목소리가 바로 재생됩니다.", "info");

      // Live real-time mic level meter so user sees mic working immediately!
      try {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (AudioCtx && $("voiceMeterWrap") && $("voiceMeterFill")) {
          $("voiceMeterWrap").classList.remove("hidden");
          voiceAudioCtx = new AudioCtx();
          const srcNode = voiceAudioCtx.createMediaStreamSource(stream);
          const analyser = voiceAudioCtx.createAnalyser();
          analyser.fftSize = 256;
          srcNode.connect(analyser);
          const dataArr = new Uint8Array(analyser.frequencyBinCount);
          const tick = () => {
            if (!voiceRecorder || voiceRecorder.state !== "recording") return;
            analyser.getByteFrequencyData(dataArr);
            let sum = 0;
            for (let i = 0; i < dataArr.length; i++) sum += dataArr[i];
            const pct = Math.min(100, Math.max(10, Math.round((sum / dataArr.length) * 1.9)));
            if ($("voiceMeterFill")) $("voiceMeterFill").style.width = `${pct}%`;
            voiceMeterRaf = requestAnimationFrame(tick);
          };
          tick();
        }
      } catch (_e) { /* meter optional */ }

      // Auto-stop after 20 seconds (generous window for full sentences without mid-speech cutoff)
      voiceStopTimer = setTimeout(() => {
        if (voiceRecorder && voiceRecorder.state === "recording") stopVoiceRecorder(false);
      }, 20000);
    } catch (_err) {
      stopVoiceRecorder(true);
      setMicStatus("🔒 마이크 접근이 거부되었습니다. Safari 주소창 왼쪽 '가/AA' → 웹사이트 설정 → 마이크 [허용]으로 바꿔주세요!", "warn");
    }
  }

  // ==================== Layer 3: iPhone Native Keyboard Dictation Grader ====================
  function gradeDictationInput() {
    const inp = $("iosDictationInput");
    if (!inp) return;
    const spoken = inp.value.trim();
    const item = state.items[state.currentIndex];
    if (!spoken || !item) {
      setMicStatus("📱 입력창을 누르고 아이폰 키보드 오른쪽 아래 🎤 아이콘을 눌러 말해 보세요!", "info");
      inp.focus();
      return;
    }
    applySpeakScore(spoken, item, getFields(item), true);
    setMicStatus(`✅ 키보드 받아쓰기 채점 완료: "${spoken}"`, "ok");
  }

  // ==================== Event Bindings ====================
  function bindEvents() {
    const switchDir = (dir) => {
      if (state.direction === dir) return;
      stopSequence();
      state.direction = dir;
      state.selectedCategory = "ALL";
      if (state.basicsSubtab !== "cal") state.basicsSubtab = dir === "ko_to_vi" ? "vi" : "ko";
      renderSpeedButtons();
      savePrefs();
      applyStaticLabels();
      renderAll();
      if (state.mode === "quiz") buildQuiz();
    };

    $("dirKoToVi").addEventListener("click", () => { switchDir("ko_to_vi"); closeDashDrawer(); });
    $("dirViToKo").addEventListener("click", () => { switchDir("vi_to_ko"); closeDashDrawer(); });
    if ($("btnOpenMenu")) $("btnOpenMenu").addEventListener("click", openDashDrawer);
    if ($("btnStopAudioTop")) $("btnStopAudioTop").addEventListener("click", stopSequence);
    document.addEventListener("visibilitychange", () => {
      if (document.hidden && !state.commute.playing) stopSequence();
    });
    window.addEventListener("pagehide", stopSequence);
    if ($("btnQuickLevel")) $("btnQuickLevel").addEventListener("click", openDashDrawer);
    if ($("btnCloseMenu")) $("btnCloseMenu").addEventListener("click", closeDashDrawer);
    if ($("dashBackdrop")) $("dashBackdrop").addEventListener("click", closeDashDrawer);
    if ($("btnQuickDir")) {
      $("btnQuickDir").addEventListener("click", () => {
        switchDir(state.direction === "ko_to_vi" ? "vi_to_ko" : "ko_to_vi");
      });
    }
    if ($("btnToggleFilter")) {
      $("btnToggleFilter").addEventListener("click", () => {
        $("learnFilterToolbar").classList.toggle("collapsed-mobile");
      });
    }
    if ($("btnToggleQuickList")) {
      $("btnToggleQuickList").addEventListener("click", () => {
        const ql = $("quickList");
        const isHidden = ql.classList.toggle("hidden");
        if ($("quickListArrow")) $("quickListArrow").textContent = isHidden ? "▾" : "▴";
      });
    }
    renderSpeedButtons();

    document.querySelectorAll(".mode-tab").forEach((tab) => {
      tab.addEventListener("click", () => switchMode(tab.dataset.mode));
    });

    $("btnBasicsVi").addEventListener("click", () => {
      stopSequence();
      state.basicsSubtab = "vi";
      renderBasics();
    });
    $("btnBasicsKo").addEventListener("click", () => {
      stopSequence();
      state.basicsSubtab = "ko";
      renderBasics();
    });
    if ($("btnBasicsCal")) {
      $("btnBasicsCal").addEventListener("click", () => {
        stopSequence();
        state.basicsSubtab = "cal";
        renderBasics();
      });
    }
    if ($("btnCalPrevMonth")) {
      $("btnCalPrevMonth").addEventListener("click", () => {
        state.calMonth -= 1;
        if (state.calMonth < 0) { state.calMonth = 11; state.calYear -= 1; }
        if (state.basics.calendar) renderInteractiveMonthCalendar(state.basics.calendar);
      });
      $("btnCalNextMonth").addEventListener("click", () => {
        state.calMonth += 1;
        if (state.calMonth > 11) { state.calMonth = 0; state.calYear += 1; }
        if (state.basics.calendar) renderInteractiveMonthCalendar(state.basics.calendar);
      });
      $("btnCalToday").addEventListener("click", () => {
        const now = new Date();
        state.calYear = now.getFullYear();
        state.calMonth = now.getMonth();
        state.calSelectedIso = isoLocal(now);
        if (state.basics.calendar) renderInteractiveMonthCalendar(state.basics.calendar);
      });
      $("btnPlayAllRelDays").addEventListener("click", () => {
        if (state.basics.calendar) playCalendarSequence(state.basics.calendar.relative_days || []);
      });
      $("btnPlayAllWeekdays").addEventListener("click", () => {
        if (state.basics.calendar) playCalendarSequence(state.basics.calendar.weekdays || []);
      });
      $("btnPlayAllMonths").addEventListener("click", () => {
        if (state.basics.calendar) playCalendarSequence(state.basics.calendar.months || []);
      });
    }
    $("btnPlayAllTones").addEventListener("click", playAllSixTones);

    $("btnDlgPlayAll").addEventListener("click", playActiveDialogueAll);
    $("btnDlgStop").addEventListener("click", stopSequence);
    $("btnDlgToggleTrans").addEventListener("click", () => {
      state.hideDlgTrans = !state.hideDlgTrans;
      $("btnDlgToggleTrans").textContent = state.hideDlgTrans ? t("btnDlgShowTrans") : t("btnDlgHideTrans");
      renderDialogues();
    });

    $("btnDlgModeStudy").addEventListener("click", () => setDlgSubMode("study"));
    $("btnDlgModeRoleplay").addEventListener("click", () => setDlgSubMode("roleplay"));
    $("btnRpRoleA").addEventListener("click", () => {
      state.rp.userRole = "A";
      state.rp.running = false;
      renderRoleplaySetup(state.dialogues.find((d) => d.id === state.activeDialogueId));
    });
    $("btnRpRoleB").addEventListener("click", () => {
      state.rp.userRole = "B";
      state.rp.running = false;
      renderRoleplaySetup(state.dialogues.find((d) => d.id === state.activeDialogueId));
    });
    $("btnRpHideCue").addEventListener("click", () => {
      state.rp.hideCue = !state.rp.hideCue;
      $("btnRpHideCue").textContent = state.rp.hideCue ? t("btnRpShowCue") : t("btnRpHideCue");
      $("rpCueTarget").classList.toggle("hidden", state.rp.hideCue);
      $("rpCuePron").classList.toggle("hidden", state.rp.hideCue);
    });
    $("btnRpStart").addEventListener("click", startRoleplay);
    $("btnRpReplay").addEventListener("click", startRoleplay);
    $("btnRpSwapRetry").addEventListener("click", () => {
      state.rp.userRole = state.rp.userRole === "A" ? "B" : "A";
      renderRoleplaySetup(state.dialogues.find((d) => d.id === state.activeDialogueId));
      startRoleplay();
    });
    $("btnRpMic").addEventListener("click", runRoleplayMic);
    $("btnRpSelfPass").addEventListener("click", () => completeUserRoleplayTurn(null));
    $("btnRpHintAudio").addEventListener("click", () => {
      const activeDlg = state.dialogues.find((d) => d.id === state.activeDialogueId);
      const line = activeDlg && activeDlg.lines[state.rp.stepIndex];
      if (!line) return;
      const targetText = state.direction === "ko_to_vi" ? line.vi : line.ko;
      playMp3ById(line.id, getTargetLang(), targetText, false);
    });

    const playCurrent = (slow) => {
      const item = state.items[state.currentIndex];
      if (!item) return;
      if (state.activeSwap && state.activeSwap.targetText) {
        speakViaBrowserTTS(state.activeSwap.targetText, getTargetLang(), slow);
        return;
      }
      playItemAudio(item, getTargetLang(), slow);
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
      stopSpeechPractice(true);
      stopVoiceRecorder(true);
      state.currentIndex = (state.currentIndex + delta + state.items.length) % state.items.length;
      $("learnFeedback").textContent = "";
      $("speakResultBox").classList.add("hidden");
      if ($("iosDictationInput")) $("iosDictationInput").value = "";
      if ($("btnVoicePlayMine")) $("btnVoicePlayMine").classList.add("hidden");
      setMicStatus("", "");
      renderCurrentCard();
    };

    $("btnPrevCard").addEventListener("click", () => stepCard(-1));
    $("btnNextCard").addEventListener("click", () => stepCard(1));
    $("btnSpeakPrev").addEventListener("click", () => stepCard(-1));
    $("btnSpeakNext").addEventListener("click", () => stepCard(1));

    $("btnMic").addEventListener("click", startSpeechPractice);
    if ($("btnVoiceRec")) $("btnVoiceRec").addEventListener("click", toggleVoiceRecorder);
    if ($("btnVoicePlayMine")) $("btnVoicePlayMine").addEventListener("click", playMyRecordedVoice);
    if ($("btnDictationGrade")) $("btnDictationGrade").addEventListener("click", gradeDictationInput);
    if ($("iosDictationInput")) {
      $("iosDictationInput").addEventListener("keydown", (e) => {
        if (e.key === "Enter") {
          e.preventDefault();
          gradeDictationInput();
        }
      });
      $("iosDictationInput").addEventListener("input", () => {
        if (dictationDebounceTimer) clearTimeout(dictationDebounceTimer);
        const v = $("iosDictationInput").value.trim();
        if (v.length >= 2) {
          dictationDebounceTimer = setTimeout(() => {
            if ($("iosDictationInput") && $("iosDictationInput").value.trim().length >= 2) {
              gradeDictationInput();
            }
          }, 1200);
        }
      });
    }
    $("btnSelfSpeakDone").addEventListener("click", () => {
      const item = state.items[state.currentIndex];
      if (!item) return;
      markProgress(item.id, true, false);
      setMicStatus(t("selfSpeakSuccess"), "ok");
    });

    $("btnRestartQuiz").addEventListener("click", () => buildQuiz());
    $("quizCountSelect").addEventListener("change", () => buildQuiz());
    if ($("quizScopeSelect")) $("quizScopeSelect").addEventListener("change", () => buildQuiz());
    document.querySelectorAll(".qmode-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.quiz.qmode = btn.dataset.qmode;
        document.querySelectorAll(".qmode-btn").forEach((b) => {
          b.classList.toggle("active", b.dataset.qmode === state.quiz.qmode);
        });
        buildQuiz();
      });
    });
    if ($("btnQuizHintToggle")) {
      $("btnQuizHintToggle").addEventListener("click", () => {
        state.quiz.showHints = !state.quiz.showHints;
        $("btnQuizHintToggle").textContent = state.quiz.showHints ? t("qHintOn") : t("qHintOff");
        $("btnQuizHintToggle").classList.toggle("active", state.quiz.showHints);
        if (state.quiz.questions.length && state.quiz.index < state.quiz.questions.length && !state.quiz.answered) {
          renderQuizQuestion();
        }
      });
    }
    $("btnQuizNext").addEventListener("click", () => {
      state.quiz.index += 1;
      renderQuizQuestion();
    });
    $("btnQuizAudio").addEventListener("click", () => {
      const q = state.quiz.questions[state.quiz.index];
      if (q) playItemAudio(q.item, q.target_lang, false);
    });
    if ($("btnQuizSlow")) {
      $("btnQuizSlow").addEventListener("click", () => {
        const q = state.quiz.questions[state.quiz.index];
        if (q) playItemAudio(q.item, q.target_lang, true);
      });
    }
    if ($("btnOxTrue")) $("btnOxTrue").addEventListener("click", () => handleOxAnswer(true));
    if ($("btnOxFalse")) $("btnOxFalse").addEventListener("click", () => handleOxAnswer(false));
    if ($("btnBuildClear")) {
      $("btnBuildClear").addEventListener("click", () => {
        const q = state.quiz.questions[state.quiz.index];
        if (!q || state.quiz.answered) return;
        state.quiz.buildPicked = [];
        renderBuildQuizStage(q);
      });
    }
    if ($("btnBuildCheck")) $("btnBuildCheck").addEventListener("click", handleBuildCheck);
    if ($("btnRetryWrong")) {
      $("btnRetryWrong").addEventListener("click", () => {
        const missed = state.quiz.wrongItems.slice();
        if (missed.length) buildQuiz(missed);
      });
    }
    if ($("btnSummaryNewQuiz")) $("btnSummaryNewQuiz").addEventListener("click", () => buildQuiz());

    $("searchInput").addEventListener("input", (e) => {
      state.searchQuery = e.target.value;
      applyFilters();
    });

    if ($("btnLearnStar")) {
      $("btnLearnStar").addEventListener("click", () => {
        const item = state.items[state.currentIndex];
        if (item) toggleStar(item.id);
      });
    }

    document.querySelectorAll(".wb-subtab").forEach((btn) => {
      btn.addEventListener("click", () => setWbSubtab(btn.dataset.wbsub));
    });
    if ($("btnWbToggleFilter")) {
      $("btnWbToggleFilter").addEventListener("click", () => {
        if ($("wbFilterBox")) $("wbFilterBox").classList.toggle("hidden");
      });
    }
    if ($("wbSearchInput")) {
      $("wbSearchInput").addEventListener("input", (e) => {
        state.wb.query = e.target.value;
        state.wb.index = 0;
        renderWordbook();
      });
    }
    if ($("wbCategorySelect")) {
      $("wbCategorySelect").addEventListener("change", (e) => {
        state.wb.category = e.target.value;
        state.wb.index = 0;
        renderWordbook();
      });
    }
    if ($("wbStatusSelect")) {
      $("wbStatusSelect").addEventListener("change", (e) => {
        state.wb.status = e.target.value;
        state.wb.index = 0;
        renderWordbook();
      });
    }
    if ($("btnWbHideSource")) {
      $("btnWbHideSource").addEventListener("click", () => {
        state.wb.hideSource = !state.wb.hideSource;
        renderWordbook();
      });
    }
    if ($("btnWbHideTarget")) {
      $("btnWbHideTarget").addEventListener("click", () => {
        state.wb.hideTarget = !state.wb.hideTarget;
        renderWordbook();
      });
    }
    const getCurWbItem = () => {
      const f = getWordbookFilteredItems();
      if (!f.length) return null;
      const idx = Math.max(0, Math.min(state.wb.index, f.length - 1));
      return f[idx] || null;
    };
    if ($("wbCardTargetWrap")) {
      $("wbCardTargetWrap").addEventListener("click", () => {
        if (state.wb.hideTarget && !$("wbCardTargetWrap").classList.contains("wb-revealed")) {
          $("wbCardTargetWrap").classList.add("wb-revealed");
        }
        const item = getCurWbItem();
        if (item) playItemAudio(item, getTargetLang(), false);
      });
    }
    if ($("wbCardSourceWrap")) {
      $("wbCardSourceWrap").addEventListener("click", () => {
        if (state.wb.hideSource && !$("wbCardSourceWrap").classList.contains("wb-revealed")) {
          $("wbCardSourceWrap").classList.add("wb-revealed");
        }
        const item = getCurWbItem();
        if (item) {
          const srcLang = state.direction === "ko_to_vi" ? "ko" : "vi";
          playItemAudio(item, srcLang, false);
        }
      });
    }
    document.querySelectorAll(".wb-loop-mode-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        setWbLoopMode(btn.dataset.wbloop || "ko_vi");
      });
    });
    if ($("btnWbCardPlay")) {
      $("btnWbCardPlay").addEventListener("click", () => {
        const item = getCurWbItem();
        if (item) playItemAudio(item, getTargetLang(), false);
      });
    }
    if ($("btnWbCardSlow")) {
      $("btnWbCardSlow").addEventListener("click", () => {
        const item = getCurWbItem();
        if (item) playItemAudio(item, getTargetLang(), true);
      });
    }
    if ($("btnWbCardStar")) {
      $("btnWbCardStar").addEventListener("click", () => {
        const item = getCurWbItem();
        if (item) toggleStar(item.id);
      });
    }
    if ($("btnWbCardAgain")) {
      $("btnWbCardAgain").addEventListener("click", () => {
        stopSequence();
        const item = getCurWbItem();
        if (!item) return;
        markProgress(item.id, false, false);
        stepWordbookCard(1);
      });
    }
    if ($("btnWbCardKnown")) {
      $("btnWbCardKnown").addEventListener("click", () => {
        stopSequence();
        const item = getCurWbItem();
        if (!item) return;
        markProgress(item.id, true, false);
        stepWordbookCard(1);
      });
    }
    if ($("btnWbPrev")) $("btnWbPrev").addEventListener("click", () => { stopSequence(); stepWordbookCard(-1); });
    if ($("btnWbNext")) $("btnWbNext").addEventListener("click", () => { stopSequence(); stepWordbookCard(1); });
    if ($("btnWbRandom")) $("btnWbRandom").addEventListener("click", () => { stopSequence(); randomWordbookCard(); });
    if ($("wbSingleCard")) {
      let touchStartX = 0;
      let touchStartY = 0;
      $("wbSingleCard").addEventListener("touchstart", (e) => {
        if (!e.touches || !e.touches.length) return;
        touchStartX = e.touches[0].clientX;
        touchStartY = e.touches[0].clientY;
      }, { passive: true });
      $("wbSingleCard").addEventListener("touchend", (e) => {
        if (!e.changedTouches || !e.changedTouches.length) return;
        const dx = e.changedTouches[0].clientX - touchStartX;
        const dy = e.changedTouches[0].clientY - touchStartY;
        if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.4) {
          stopSequence();
          stepWordbookCard(dx < 0 ? 1 : -1);
        }
      }, { passive: true });
    }
    if ($("btnWbPlayLoop")) $("btnWbPlayLoop").addEventListener("click", playWordbookLoop);
    if ($("btnWbStopLoop")) {
      $("btnWbStopLoop").addEventListener("click", () => {
        stopSequence();
        state.wb.playing = false;
        $("btnWbStopLoop").classList.add("hidden");
        $("btnWbPlayLoop").classList.remove("hidden");
      });
    }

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

  /* ==================== 🔍 한·베 무제한 실시간 사전 (v8.8) ==================== */
  const DICT_HISTORY_KEY = "krvn_dict_history_v1";
  let dictDirMode = "auto"; // auto | ko_vi | vi_ko
  let dictSearchSeq = 0;

  function isKoUi() {
    return state.direction === "ko_to_vi";
  }

  function stripViDiacritics(str) {
    return String(str || "")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[đĐ]/g, (m) => (m === "đ" ? "d" : "D"))
      .toLowerCase()
      .trim();
  }

  function escapeHtmlDict(s) {
    return String(s || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function applyDictLabels() {
    const ko = isKoUi();
    if ($("btnOpenDictMobile")) $("btnOpenDictMobile").textContent = ko ? "🔍 사전" : "🔍 Từ điển";
    if ($("btnOpenDictDesktop")) $("btnOpenDictDesktop").textContent = ko ? "🔍 한·베 무제한 사전" : "🔍 Từ điển Hàn-Việt";
    if ($("dqbTitle")) $("dqbTitle").textContent = ko ? "한·베 무제한 사전" : "Từ điển Hàn - Việt";
    if ($("dqbSub")) {
      $("dqbSub").textContent = ko
        ? "단어·문장 검색 · 발음 듣기 · 단어장 저장"
        : "Tra từ & câu · nghe phát âm · lưu sổ từ";
    }
    if ($("dqbCta")) $("dqbCta").textContent = ko ? "바로 검색 ▸" : "Tra ngay ▸";
    if ($("dictModalTitle")) $("dictModalTitle").textContent = ko ? "🔍 한·베 무제한 사전" : "🔍 Từ điển Hàn - Việt không giới hạn";
    if ($("dictModalSub")) {
      $("dictModalSub").textContent = ko
        ? "내장 2,000단어 + 실시간 무제한 단어·문장 검색 (0원)"
        : "2.000 từ sẵn có + tra cứu không giới hạn miễn phí";
    }
    if ($("dictQueryInput")) {
      $("dictQueryInput").placeholder = ko
        ? "한국어 또는 베트남어 입력 (성조 없이도 OK: cam on, 약속...)"
        : "Nhập tiếng Việt hoặc tiếng Hàn (vd: hạnh phúc, 약속...)";
    }
    if ($("btnDictSearch")) $("btnDictSearch").textContent = ko ? "검색" : "Tra";
    if ($("dictDirAuto")) $("dictDirAuto").textContent = ko ? "✨ 자동감지" : "✨ Tự động";
    if ($("dictDirKoVi")) $("dictDirKoVi").textContent = ko ? "🇰🇷→🇻🇳 한→베" : "🇰🇷→🇻🇳 Hàn→Việt";
    if ($("dictDirViKo")) $("dictDirViKo").textContent = ko ? "🇻🇳→🇰🇷 베→한" : "🇻🇳→🇰🇷 Việt→Hàn";
    if ($("dictEmptyHint")) {
      $("dictEmptyHint").innerHTML = ko
        ? "💡 궁금한 단어·문장을 입력하세요! (예: <b>약속</b>, <b>회의</b>, <b>cam on</b>, <b>hạnh phúc</b>)<br/>찾은 단어는 <b>➕ 내 단어장 저장</b>으로 복습장·퀴즈에 바로 추가할 수 있어요."
        : "💡 Nhập từ hoặc câu bất kỳ! (vd: <b>hạnh phúc</b>, <b>약속</b>, <b>cảm ơn</b>)<br/>Bấm <b>➕ Lưu vào sổ từ</b> để ôn tập & làm trắc nghiệm ngay.";
    }
  }

  function loadDictHistory() {
    try {
      const arr = JSON.parse(localStorage.getItem(DICT_HISTORY_KEY) || "[]");
      return Array.isArray(arr) ? arr.slice(0, 10) : [];
    } catch (_) {
      return [];
    }
  }

  function pushDictHistory(term) {
    const clean = (term || "").trim();
    if (!clean) return;
    const prev = loadDictHistory().filter((x) => x.toLowerCase() !== clean.toLowerCase());
    prev.unshift(clean);
    try {
      localStorage.setItem(DICT_HISTORY_KEY, JSON.stringify(prev.slice(0, 10)));
    } catch (_) {}
    renderDictHistory();
  }

  function renderDictHistory() {
    const row = $("dictHistoryRow");
    if (!row) return;
    const hist = loadDictHistory();
    if (!hist.length) {
      row.classList.add("hidden");
      row.innerHTML = "";
      return;
    }
    row.classList.remove("hidden");
    row.innerHTML = "";
    hist.forEach((term) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "dict-hist-chip";
      b.textContent = `🕘 ${term}`;
      b.addEventListener("click", () => {
        $("dictQueryInput").value = term;
        runDictLookup(term);
      });
      row.appendChild(b);
    });
  }

  function detectDictLangPair(query) {
    if (dictDirMode === "ko_vi") return { sl: "ko", tl: "vi" };
    if (dictDirMode === "vi_ko") return { sl: "vi", tl: "ko" };
    const hasHangul = /[가-힣ㄱ-ㅎㅏ-ㅣ]/.test(query);
    return hasHangul ? { sl: "ko", tl: "vi" } : { sl: "vi", tl: "ko" };
  }

  function searchLocalDictionary(query) {
    const qRaw = (query || "").trim().toLowerCase();
    const qFlat = stripViDiacritics(query);
    if (!qRaw) return [];
    const all = getAllItems();
    const scored = [];
    for (let i = 0; i < all.length; i++) {
      const it = all[i];
      const koL = (it.ko || "").toLowerCase();
      const viL = (it.vi || "").toLowerCase();
      const viFlat = stripViDiacritics(it.vi || "");
      const pronL = (it.vi_pron_ko || "").toLowerCase();
      let score = 0;
      if (koL === qRaw || viL === qRaw || viFlat === qFlat) score = 100;
      else if (koL.startsWith(qRaw) || viL.startsWith(qRaw) || viFlat.startsWith(qFlat)) score = 75;
      else if (koL.includes(qRaw) || viL.includes(qRaw) || viFlat.includes(qFlat) || pronL.includes(qRaw)) score = 45;
      if (score > 0) scored.push({ score, item: it });
    }
    scored.sort((a, b) => b.score - a.score);
    return scored.slice(0, 12).map((x) => x.item);
  }

  function addItemToReviewQueue(itemId) {
    const nowMs = Date.now();
    ["ko_to_vi", "vi_to_ko"].forEach((dir) => {
      const k = progKey(itemId, dir);
      const prev = state.progressMap[k];
      state.progressMap[k] = {
        mastery_level: 0,
        review_count: (prev ? prev.review_count : 0) + 1,
        correct_count: prev ? prev.correct_count : 0,
        next_review_ms: nowMs - 1000,
        last_studied_ms: nowMs,
      };
    });
    writeJson(STORAGE_KEYS.PROGRESS, state.progressMap);
  }

  function saveDictWordToVault(koText, viText, pronText, btnEl) {
    const ko = (koText || "").trim();
    const vi = (viText || "").trim();
    if (!ko || !vi) return;
    const existing = getAllItems().find(
      (it) => (it.ko || "").trim().toLowerCase() === ko.toLowerCase() && (it.vi || "").trim().toLowerCase() === vi.toLowerCase()
    );
    let targetId = "";
    if (existing) {
      targetId = existing.id;
    } else {
      const newItem = {
        id: `custom_${Date.now().toString(36)}`,
        level: state.level || "adult",
        category_ko: "사전 복습",
        category_vi: "Ôn tập từ điển",
        emoji: "🔍",
        ko,
        ko_rom: isKoUi() ? "" : (pronText || ""),
        ko_example: "",
        vi,
        vi_pron_ko: isKoUi() ? (pronText || "") : "",
        vi_example: "",
        tip_ko: "한·베 무제한 사전에서 복습장에 저장한 단어예요.",
        tip_vi: "Từ vựng lưu vào mục Ôn tập từ Từ điển Hàn-Việt.",
        is_custom: true,
      };
      state.customItems.unshift(newItem);
      writeJson(STORAGE_KEYS.CUSTOM, state.customItems);
      targetId = newItem.id;
    }

    // Add straight into 🔁 복습장 (due queue) & ⭐ 즐겨찾기 in BOTH directions!
    addItemToReviewQueue(targetId);
    state.starsMap[targetId] = true;
    writeJson(STORAGE_KEYS.STARS, state.starsMap);
    recordDailyActivity(1);

    refreshLevelItems();
    renderAll();
    if (btnEl) {
      btnEl.textContent = isKoUi() ? "✅ 복습·단어장 저장됨!" : "✅ Đã lưu vào Ôn tập!";
      btnEl.disabled = true;
    }
  }

  // ==================== v10.6 Alien-Script / Mojibake / Hallucination Guard ====================
  const ALIEN_SCRIPT_RE = /[\u0370-\u03FF\u0400-\u052F\u0530-\u058F\u0590-\u05FF\u0600-\u06FF\u0700-\u074F\u0900-\u0DFF\u0E00-\u109F\u10A0-\u10FF\u1200-\u137F\u1780-\u17FF\u1800-\u18AF\u3040-\u30FF\u4E00-\u9FFF\uFFFD]/g;

  function decodeHtmlEntitiesClean(raw) {
    let s = String(raw || "");
    if (!s) return "";
    s = s
      .replace(/&#(\d+);/g, (_m, n) => {
        const cp = Number(n);
        return cp >= 32 && cp <= 0x10ffff ? String.fromCodePoint(cp) : "";
      })
      .replace(/&#x([0-9a-fA-F]+);/g, (_m, h) => {
        const cp = parseInt(h, 16);
        return cp >= 32 && cp <= 0x10ffff ? String.fromCodePoint(cp) : "";
      })
      .replace(/&quot;/gi, '"')
      .replace(/&apos;|&#39;/gi, "'")
      .replace(/&lt;/gi, "<")
      .replace(/&gt;/gi, ">")
      .replace(/&amp;/gi, "&")
      .replace(/&nbsp;/gi, " ")
      .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F\u200B-\u200D\uFEFF]/g, "")
      .replace(/[♪♫♬♩]+/g, " ")
      .replace(/\s+/g, " ")
      .trim();
    return s;
  }

  function sanitizeTranslationOutput(raw, targetLang) {
    const s = decodeHtmlEntitiesClean(raw);
    if (!s) return "";
    if (/MYMEMORY WARNING|QUERY LENGTH LIMIT|PLEASE SELECT TWO DISTINCT|INVALID LANGUAGE PAIR|YOU USED ALL AVAILABLE/i.test(s)) {
      return "";
    }
    const alienMatches = s.match(ALIEN_SCRIPT_RE) || [];
    const totalNonSpace = s.replace(/\s+/g, "").length;
    if (totalNonSpace > 0 && (alienMatches.length >= 2 || alienMatches.length / totalNonSpace >= 0.15)) {
      const stripped = s.replace(ALIEN_SCRIPT_RE, "").replace(/\s+/g, " ").trim();
      if (stripped.length < 2) return "";
      if (targetLang === "ko" && !/[가-힣]/.test(stripped)) return "";
      if (targetLang === "vi" && !/[A-Za-zÀ-ỹ]/.test(stripped)) return "";
      return stripped;
    }
    if (targetLang === "ko" && /[ÃÂâ]{2,}/.test(s) && !/[가-힣]/.test(s)) {
      return "";
    }
    return s;
  }

  function sanitizeWhisperTranscript(raw, expectedLang, speechDetected) {
    const s = decodeHtmlEntitiesClean(raw);
    if (!s) return "";
    const hallucinationPatterns = [
      /^(mbc|sbs|kbs|ytn|jtbc)(\s*뉴스.*)?$/i,
      /시청해\s*주셔서\s*감사합니다/i,
      /구독과\s*좋아요/i,
      /자막\s*(제공|제작|번역)/i,
      /hãy\s+subscribe|ghiền\s+mì\s+gõ|đăng\s+ký\s+kênh|cảm\s+ơn\s+các\s+bạn\s+đã\s+(theo\s+dõi|xem)/i,
      /thank\s+you\s+for\s+watching|thanks\s+for\s+watching|subtitles\s+by|amara\.org/i,
    ];
    if (hallucinationPatterns.some((re) => re.test(s))) return "";
    if (!speechDetected && /^(감사합니다\.?|고맙습니다\.?|안녕하세요\.?|cảm ơn\.?|xin chào\.?|thank you\.?)$/i.test(s)) {
      return "";
    }
    const alienMatches = s.match(ALIEN_SCRIPT_RE) || [];
    const nonSpace = s.replace(/\s+/g, "").length;
    if (nonSpace > 0 && (alienMatches.length >= 2 || alienMatches.length / nonSpace >= 0.15)) {
      return "";
    }
    if (/(\S{1,12})(\s+\1){4,}/i.test(s)) return "";
    if (expectedLang === "ko" && !/[가-힣0-9A-Za-z]/.test(s)) return "";
    if (expectedLang === "vi" && !/[A-Za-zÀ-ỹ0-9]/.test(s)) return "";
    return s;
  }

  async function fetchOnlineDictionary(query, sl, tl) {
    const qEnc = encodeURIComponent(query);
    const gUrl = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=${sl}&tl=${tl}&dt=t&dt=bd&dt=at&dt=rm&q=${qEnc}`;
    const gLiteUrl = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=${sl}&tl=${tl}&dt=t&q=${qEnc}`;
    const mmUrl = `https://api.mymemory.translated.net/get?q=${qEnc}&langpair=${sl}|${tl}`;

    const withTimeout = (url, ms) => {
      const ctrl = typeof AbortController !== "undefined" ? new AbortController() : null;
      const tid = ctrl ? setTimeout(() => ctrl.abort(), ms) : null;
      return fetch(url, ctrl ? { signal: ctrl.signal } : {})
        .then((r) => (r.ok ? r.json() : null))
        .catch(() => null)
        .finally(() => { if (tid) clearTimeout(tid); });
    };

    const [gData, mmData] = await Promise.all([withTimeout(gUrl, 8000), withTimeout(mmUrl, 8000)]);

    let mainTrans = "";
    let roman = "";
    const alts = [];
    const posGroups = [];

    const parseGoogleMain = (arr) => {
      if (!Array.isArray(arr) || !Array.isArray(arr[0])) return "";
      const joined = arr[0]
        .map((seg) => (Array.isArray(seg) && typeof seg[0] === "string" ? seg[0] : ""))
        .join("")
        .trim();
      return sanitizeTranslationOutput(joined, tl);
    };

    if (Array.isArray(gData)) {
      mainTrans = parseGoogleMain(gData);
      if (Array.isArray(gData[0])) {
        const metaRow = gData[0].find((seg) => Array.isArray(seg) && seg[0] === null && seg[1] === null);
        if (metaRow) {
          const candRom = typeof metaRow[2] === "string" && metaRow[2].trim() ? metaRow[2].trim() : "";
          roman = sanitizeTranslationOutput(candRom, "vi");
        }
      }
      if (Array.isArray(gData[1])) {
        gData[1].forEach((grp) => {
          if (Array.isArray(grp) && grp[0] && Array.isArray(grp[1])) {
            const cleanTerms = grp[1].map((t) => sanitizeTranslationOutput(t, tl)).filter(Boolean).slice(0, 6);
            if (cleanTerms.length) posGroups.push({ pos: grp[0], terms: cleanTerms });
          }
        });
      }
      if (Array.isArray(gData[5]) && Array.isArray(gData[5][0]) && Array.isArray(gData[5][0][2])) {
        gData[5][0][2].forEach((cand) => {
          const cleanAlt = Array.isArray(cand) && cand[0] ? sanitizeTranslationOutput(cand[0], tl) : "";
          if (cleanAlt && cleanAlt.toLowerCase() !== mainTrans.toLowerCase()) {
            if (!alts.includes(cleanAlt)) alts.push(cleanAlt);
          }
        });
      }
    }

    if (!mainTrans) {
      const gLite = await withTimeout(gLiteUrl, 6000);
      mainTrans = parseGoogleMain(gLite);
    }

    const phrases = [];
    if (mmData && mmData.responseData) {
      if (!mainTrans && mmData.responseData.translatedText) {
        mainTrans = sanitizeTranslationOutput(mmData.responseData.translatedText, tl);
      }
      const seen = new Set();
      (mmData.matches || []).forEach((m) => {
        const seg = sanitizeTranslationOutput(m.segment || "", sl);
        const tr = sanitizeTranslationOutput(m.translation || "", tl);
        if (!seg || !tr) return;
        const key = `${seg.toLowerCase()}||${tr.toLowerCase()}`;
        if (seen.has(key)) return;
        if (seg.toLowerCase() === query.toLowerCase() && tr.toLowerCase() === mainTrans.toLowerCase()) return;
        if (seg.length > 90 || tr.length > 90) return;
        seen.add(key);
        phrases.push({ src: seg, dst: tr });
      });
    }

    if (!mainTrans) return null;
    return { mainTrans, roman, alts: alts.slice(0, 5), posGroups, phrases: phrases.slice(0, 4) };
  }

  function renderLocalMatches(matches) {
    const box = $("dictLocalBox");
    if (!box) return;
    if (!matches.length) {
      box.classList.add("hidden");
      box.innerHTML = "";
      return;
    }
    const ko = isKoUi();
    box.classList.remove("hidden");
    box.innerHTML = `<div class="dict-section-title">${ko ? `📚 앱 내장 단어장 일치 (${matches.length}개 · 오프라인 즉시 재생)` : `📚 Khớp trong sổ từ (${matches.length} mục)`}</div>`;
    matches.forEach((it) => {
      const row = document.createElement("div");
      row.className = "dict-match-item";
      const primary = ko ? it.vi : it.ko;
      const secondary = ko ? it.ko : it.vi;
      const pron = ko ? (it.vi_pron_ko || "") : (it.ko_rom || "");
      const lang = ko ? "vi" : "ko";
      row.innerHTML = `
        <div class="dict-match-texts">
          <div class="dict-match-primary">${escapeHtmlDict(it.emoji || "📘")} ${escapeHtmlDict(primary)}</div>
          <div class="dict-match-secondary">${escapeHtmlDict(secondary)}</div>
          ${pron ? `<div class="dict-match-pron">[${escapeHtmlDict(pron)}]</div>` : ""}
        </div>
        <div class="dict-match-btns">
          <button type="button" class="btn btn-soft btn-mini dict-play-loc" aria-label="발음 듣기">🔊</button>
          <button type="button" class="btn btn-soft btn-mini dict-slow-loc" aria-label="천천히 듣기">🐢</button>
          <button type="button" class="btn btn-soft btn-mini dict-review-loc" title="${ko ? "복습장에 저장" : "Lưu vào ôn tập"}">🔁</button>
        </div>
      `;
      row.querySelector(".dict-play-loc").addEventListener("click", () => playItemAudio(it, lang, false));
      row.querySelector(".dict-slow-loc").addEventListener("click", () => playItemAudio(it, lang, true));
      row.querySelector(".dict-review-loc").addEventListener("click", (e) => {
        addItemToReviewQueue(it.id);
        state.starsMap[it.id] = true;
        writeJson(STORAGE_KEYS.STARS, state.starsMap);
        renderAll();
        e.currentTarget.textContent = "✅";
        e.currentTarget.disabled = true;
      });
      box.appendChild(row);
    });
  }

  function renderOnlineResult(query, sl, tl, data) {
    const box = $("dictOnlineBox");
    if (!box) return;
    const ko = isKoUi();
    box.classList.remove("hidden");

    if (!data) {
      box.innerHTML = `<div class="dict-empty-hint">${ko ? "⚠️ 인터넷 연결이 약하거나 오프라인 상태입니다. 아래 내장 2,000단어 검색 결과만 표시됩니다." : "⚠️ Không có mạng — chỉ hiển thị kết quả từ sổ từ sẵn có."}</div>`;
      return;
    }

    const koText = sl === "ko" ? query : data.mainTrans;
    const viText = sl === "vi" ? query : data.mainTrans;
    const dirTag = sl === "ko" ? "🇰🇷 한국어 → 🇻🇳 베트남어" : "🇻🇳 베트남어 → 🇰🇷 한국어";
    const naverUrl = `https://dict.naver.com/vikodict/#/search?query=${encodeURIComponent(query)}`;

    let altsHtml = "";
    if (data.alts && data.alts.length) {
      altsHtml = `<div class="dict-alts-row">${data.alts.map((a) => `<span class="dict-alt-pill" data-alt="${escapeHtmlDict(a)}">${escapeHtmlDict(a)}</span>`).join("")}</div>`;
    }
    let posHtml = "";
    if (data.posGroups && data.posGroups.length) {
      posHtml = data.posGroups
        .map((g) => `<div class="dict-rom-text"><b>[${escapeHtmlDict(g.pos)}]</b> ${g.terms.map(escapeHtmlDict).join(", ")}</div>`)
        .join("");
    }

    let phrasesHtml = "";
    if (data.phrases && data.phrases.length) {
      phrasesHtml = `
        <div style="margin-top:6px;">
          <div class="dict-section-title">${ko ? "💬 관련 표현 · 예문" : "💬 Cụm từ & ví dụ liên quan"}</div>
          ${data.phrases
            .map(
              (p, idx) => `
            <div class="dict-match-item">
              <div class="dict-match-texts">
                <div class="dict-match-primary">${escapeHtmlDict(p.dst)}</div>
                <div class="dict-match-secondary">${escapeHtmlDict(p.src)}</div>
              </div>
              <div class="dict-match-btns">
                <button type="button" class="btn btn-soft btn-mini dict-phrase-play" data-pidx="${idx}">🔊</button>
                <button type="button" class="btn btn-soft btn-mini dict-phrase-save" data-pidx="${idx}" title="${ko ? "복습장에 저장" : "Lưu ôn tập"}">🔁</button>
              </div>
            </div>`
            )
            .join("")}
        </div>`;
    }

    box.innerHTML = `
      <div class="dict-card">
        <span class="dict-card-badge">🌐 ${dirTag} · ${ko ? "실시간 무제한 사전" : "Từ điển trực tuyến"}</span>
        <div class="dict-main-pair">
          <div class="dict-src-text">${escapeHtmlDict(query)}</div>
          <div class="dict-dst-text">${escapeHtmlDict(data.mainTrans)}</div>
          ${data.roman ? `<div class="dict-rom-text">[${escapeHtmlDict(data.roman)}]</div>` : ""}
        </div>
        ${altsHtml}
        ${posHtml}
        <div class="dict-actions">
          <button type="button" class="btn btn-primary" id="btnDictPlayTarget">🔊 ${tl === "vi" ? (ko ? "베트남어 듣기" : "Nghe tiếng Việt") : (ko ? "한국어 듣기" : "Nghe tiếng Hàn")}</button>
          <button type="button" class="btn btn-soft" id="btnDictPlaySlow">🐢 ${ko ? "천천히" : "Chậm"}</button>
          <button type="button" class="btn btn-success" id="btnDictSaveWord">🔁 ${ko ? "복습·단어장 저장" : "Lưu vào Ôn tập"}</button>
          <a class="dict-naver-link" href="${naverUrl}" target="_blank" rel="noopener noreferrer">📖 ${ko ? "네이버 사전" : "Naver Dict"}</a>
        </div>
        ${phrasesHtml}
      </div>
    `;

    $("btnDictPlayTarget").addEventListener("click", () => {
      speakViaBrowserTTS(data.mainTrans, tl, false);
    });
    $("btnDictPlaySlow").addEventListener("click", () => {
      speakViaBrowserTTS(data.mainTrans, tl, true);
    });
    $("btnDictSaveWord").addEventListener("click", (e) => {
      saveDictWordToVault(koText, viText, data.roman || "", e.currentTarget);
    });
    box.querySelectorAll(".dict-alt-pill").forEach((pill) => {
      pill.addEventListener("click", () => {
        speakViaBrowserTTS(pill.getAttribute("data-alt") || "", tl, false);
      });
    });
    box.querySelectorAll(".dict-phrase-play").forEach((btn) => {
      btn.addEventListener("click", () => {
        const p = data.phrases[Number(btn.getAttribute("data-pidx"))];
        if (p) speakViaBrowserTTS(p.dst, tl, false);
      });
    });
    box.querySelectorAll(".dict-phrase-save").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        const p = data.phrases[Number(btn.getAttribute("data-pidx"))];
        if (!p) return;
        const pKo = sl === "ko" ? p.src : p.dst;
        const pVi = sl === "vi" ? p.src : p.dst;
        saveDictWordToVault(pKo, pVi, "", e.currentTarget);
        e.currentTarget.textContent = "✅";
      });
    });
  }

  async function runDictLookup(rawQuery) {
    const query = (rawQuery || "").trim();
    const emptyHint = $("dictEmptyHint");
    const onlineBox = $("dictOnlineBox");
    const localBox = $("dictLocalBox");
    if (!query) {
      if (emptyHint) emptyHint.classList.remove("hidden");
      if (onlineBox) { onlineBox.classList.add("hidden"); onlineBox.innerHTML = ""; }
      if (localBox) { localBox.classList.add("hidden"); localBox.innerHTML = ""; }
      return;
    }

    const seq = ++dictSearchSeq;
    if (emptyHint) emptyHint.classList.add("hidden");
    pushDictHistory(query);

    // 1. Instant 0.01s local 2,000-word + custom wordbook lookup (works offline!)
    const localMatches = searchLocalDictionary(query);
    renderLocalMatches(localMatches);

    // 2. Unlimited real-time online lookup (0 KRW, 0 MB, user's own data/Wi-Fi)
    const { sl, tl } = detectDictLangPair(query);
    if (onlineBox) {
      onlineBox.classList.remove("hidden");
      onlineBox.innerHTML = `<div class="dict-loading">🔍 ${isKoUi() ? "실시간 한·베 사전 검색 중..." : "Đang tra từ điển..."}</div>`;
    }
    const online = await fetchOnlineDictionary(query, sl, tl);
    if (seq !== dictSearchSeq) return;
    renderOnlineResult(query, sl, tl, online);
  }

  function openDictModal(prefill = "") {
    const bd = $("dictBackdrop");
    if (!bd) return;
    applyDictLabels();
    renderDictHistory();
    bd.classList.remove("hidden");
    document.body.style.overflow = "hidden";
    const inp = $("dictQueryInput");
    if (inp) {
      if (prefill) {
        inp.value = prefill;
        runDictLookup(prefill);
      }
      setTimeout(() => inp.focus(), 60);
    }
  }

  function closeDictModal() {
    const bd = $("dictBackdrop");
    if (!bd) return;
    bd.classList.add("hidden");
    document.body.style.overflow = "";
  }

  function bindDictEvents() {
    if ($("btnOpenDictMobile")) $("btnOpenDictMobile").addEventListener("click", () => switchMode("translate"));
    if ($("btnOpenDictDesktop")) $("btnOpenDictDesktop").addEventListener("click", () => openDictModal());
    if ($("btnDictQuickBanner")) $("btnDictQuickBanner").addEventListener("click", () => openDictModal());
    if ($("btnCloseDict")) $("btnCloseDict").addEventListener("click", closeDictModal);
    if ($("dictBackdrop")) {
      $("dictBackdrop").addEventListener("click", (e) => {
        if (e.target === $("dictBackdrop")) closeDictModal();
      });
    }
    if ($("dictSearchForm")) {
      $("dictSearchForm").addEventListener("submit", (e) => {
        e.preventDefault();
        runDictLookup($("dictQueryInput").value);
      });
    }
    if ($("dictQueryInput")) {
      // Instant local preview while typing!
      $("dictQueryInput").addEventListener("input", () => {
        const q = $("dictQueryInput").value.trim();
        if (!q) {
          if ($("dictEmptyHint")) $("dictEmptyHint").classList.remove("hidden");
          if ($("dictLocalBox")) $("dictLocalBox").classList.add("hidden");
          return;
        }
        const m = searchLocalDictionary(q);
        if (m.length) {
          if ($("dictEmptyHint")) $("dictEmptyHint").classList.add("hidden");
          renderLocalMatches(m);
        }
      });
    }
    document.querySelectorAll(".dict-dir-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        dictDirMode = btn.getAttribute("data-ddir") || "auto";
        document.querySelectorAll(".dict-dir-btn").forEach((b) => {
          b.classList.toggle("active", b.getAttribute("data-ddir") === dictDirMode);
        });
        const q = $("dictQueryInput") ? $("dictQueryInput").value.trim() : "";
        if (q) runDictLookup(q);
      });
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && $("dictBackdrop") && !$("dictBackdrop").classList.contains("hidden")) {
        closeDictModal();
      }
    });
  }

  /* ==================== v9.5 Daily Streak + Commute Auto-Listen + 1-Click Backup ==================== */
  function getLocalDateKey(dateObj = new Date()) {
    const y = dateObj.getFullYear();
    const m = String(dateObj.getMonth() + 1).padStart(2, "0");
    const d = String(dateObj.getDate()).padStart(2, "0");
    return `${y}-${m}-${d}`;
  }

  function getYesterdayDateKey() {
    const d = new Date();
    d.setDate(d.getDate() - 1);
    return getLocalDateKey(d);
  }

  function saveStreakState() {
    writeJson(STORAGE_KEYS.STREAK, {
      dailyGoal: state.streak.dailyGoal,
      streakDays: state.streak.streakDays,
      lastDate: state.streak.lastDate,
      todayDate: state.streak.todayDate,
      todayCount: state.streak.todayCount,
    });
  }

  function loadStreakState() {
    const today = getLocalDateKey();
    const yesterday = getYesterdayDateKey();
    const saved = readJson(STORAGE_KEYS.STREAK, null) || {};
    const validGoals = [5, 10, 20];
    const goal = validGoals.includes(Number(saved.dailyGoal)) ? Number(saved.dailyGoal) : 10;
    let streakDays = Number(saved.streakDays) || 0;
    const lastDate = typeof saved.lastDate === "string" ? saved.lastDate : "";
    let todayCount = saved.todayDate === today ? (Number(saved.todayCount) || 0) : 0;

    if (lastDate && lastDate !== today && lastDate !== yesterday) {
      streakDays = 0;
    }

    state.streak = {
      dailyGoal: goal,
      streakDays,
      lastDate,
      todayDate: today,
      todayCount,
    };
    saveStreakState();
  }

  function recordDailyActivity(delta = 1) {
    const today = getLocalDateKey();
    const yesterday = getYesterdayDateKey();
    if (state.streak.todayDate !== today) {
      state.streak.todayDate = today;
      state.streak.todayCount = 0;
    }
    state.streak.todayCount += Math.max(1, Number(delta) || 1);

    if (state.streak.lastDate !== today) {
      if (state.streak.lastDate === yesterday) {
        state.streak.streakDays = (state.streak.streakDays || 0) + 1;
      } else {
        state.streak.streakDays = 1;
      }
      state.streak.lastDate = today;
    }
    saveStreakState();
    renderDailyGoalStrip();
  }

  function cycleDailyGoal() {
    const order = [5, 10, 20];
    const idx = order.indexOf(state.streak.dailyGoal);
    state.streak.dailyGoal = order[(idx + 1) % order.length];
    saveStreakState();
    renderDailyGoalStrip();
  }

  function renderDailyGoalStrip() {
    const strip = $("dailyGoalStrip");
    if (!strip) return;
    const ko = isKoUi();
    const { dailyGoal, streakDays, todayCount } = state.streak;
    const pct = Math.min(100, Math.round((todayCount / Math.max(1, dailyGoal)) * 100));
    const achieved = todayCount >= dailyGoal;

    strip.classList.toggle("goal-done", achieved);
    if ($("dgsStreakPill")) {
      $("dgsStreakPill").textContent = ko
        ? `🔥 ${streakDays}일 연속`
        : `🔥 ${streakDays} ngày liên tiếp`;
    }
    if ($("dgsTodayText")) {
      if (achieved) {
        $("dgsTodayText").innerHTML = ko
          ? `🎉 오늘 목표 달성! (<strong>${todayCount}</strong> / ${dailyGoal})`
          : `🎉 Đạt mục tiêu hôm nay! (<strong>${todayCount}</strong> / ${dailyGoal})`;
      } else {
        $("dgsTodayText").innerHTML = ko
          ? `오늘 학습 <strong>${todayCount}</strong> / ${dailyGoal}`
          : `Hôm nay <strong>${todayCount}</strong> / ${dailyGoal}`;
      }
    }
    if ($("btnCycleDailyGoal")) {
      $("btnCycleDailyGoal").textContent = ko
        ? `🎯 목표 ${dailyGoal} ▾`
        : `🎯 Mục tiêu ${dailyGoal} ▾`;
    }
    if ($("dgsBarFill")) {
      $("dgsBarFill").style.width = `${pct}%`;
    }
  }

  async function requestCommuteWakeLock() {
    try {
      if (navigator.wakeLock && typeof navigator.wakeLock.request === "function") {
        if (state.commute.wakeLock) return;
        state.commute.wakeLock = await navigator.wakeLock.request("screen");
        state.commute.wakeLock.addEventListener("release", () => {
          state.commute.wakeLock = null;
        });
      }
    } catch (_e) {
      // Safe fallback if browser restricts wakeLock
    }
  }

  function releaseCommuteWakeLock() {
    if (state.commute && state.commute.wakeLock) {
      try {
        state.commute.wakeLock.release();
      } catch (_e) { /* ignore */ }
      state.commute.wakeLock = null;
    }
  }

  function setCommuteStatusText(msg) {
    const el = $("commuteStatus");
    if (!el) return;
    if (!msg) {
      el.classList.add("hidden");
      el.textContent = "";
      return;
    }
    el.textContent = msg;
    el.classList.remove("hidden");
  }

  function renderCommuteCardPreview(item, posIdx, totalLen) {
    const inLevelIdx = state.items.findIndex((it) => it.id === item.id);
    if (inLevelIdx >= 0) {
      state.currentIndex = inLevelIdx;
      renderCurrentCard();
      return;
    }
    // Cross-level item (e.g. from 복습장 or 즐겨찾기): preview directly on Learn card
    const f = getFields(item);
    const V = window.KR_VN_VISUALS;
    const counterStr = `${posIdx + 1} / ${totalLen}`;
    if ($("learnCategory")) $("learnCategory").textContent = f.category;
    if ($("learnCounter")) $("learnCounter").textContent = counterStr;
    updateLearnStarBtn(item.id);
    if (V && $("learnVisual")) {
      V.renderVisualBanner($("learnVisual"), {
        item,
        emoji: item.emoji || "🎧",
        badgeLeft: f.category,
        badgeRight: counterStr,
        subtitle: t("tapToListen"),
        onClick: () => playItemAudio(item, getTargetLang(), false),
      });
    }
    if ($("learnSource")) $("learnSource").textContent = f.source;
    if ($("learnTarget")) $("learnTarget").textContent = f.target;
    if ($("learnPron")) {
      $("learnPron").textContent = f.pron ? `${t("pronPrefix")}${f.pron}` : "";
      $("learnPron").classList.toggle("hidden", !f.pron);
    }
    if ($("exampleBox")) $("exampleBox").classList.toggle("hidden", !f.exampleTarget);
    if ($("learnExampleTarget")) $("learnExampleTarget").textContent = f.exampleTarget || "";
    if ($("learnExampleSource")) $("learnExampleSource").textContent = f.exampleSource || "";
    if ($("learnTipBox")) $("learnTipBox").classList.toggle("hidden", !f.tip);
    if ($("learnTip")) $("learnTip").textContent = f.tip || "";
  }

  function getCommutePlaylist() {
    const scope = ($("commuteScopeSelect") && $("commuteScopeSelect").value) || state.commute.scope || "level";
    state.commute.scope = scope;
    const ko = isKoUi();

    if (scope === "due") {
      const due = computeStats().dueItems;
      if (due.length) return { list: due, startIdx: 0, note: "" };
      return {
        list: state.items.slice(),
        startIdx: state.currentIndex || 0,
        note: ko ? "복습장이 비어 있어 현재 단계로 재생해요" : "Ôn tập trống, phát theo cấp độ hiện tại",
      };
    }
    if (scope === "star") {
      const starred = getAllItems().filter((it) => Boolean(state.starsMap[it.id]));
      if (starred.length) return { list: starred, startIdx: 0, note: "" };
      return {
        list: state.items.slice(),
        startIdx: state.currentIndex || 0,
        note: ko ? "즐겨찾기가 비어 있어 현재 단계로 재생해요" : "Chưa có từ yêu thích, phát theo cấp độ hiện tại",
      };
    }
    return {
      list: state.items.slice(),
      startIdx: state.currentIndex || 0,
      note: "",
    };
  }

  function waitAbortable(ms, mySeq) {
    return new Promise((resolve) => {
      const tid = setTimeout(() => resolve(mySeq === activeSeqToken && !state.sequenceAbort), ms);
      if (mySeq !== activeSeqToken || state.sequenceAbort) {
        clearTimeout(tid);
        resolve(false);
      }
    });
  }

  async function startCommuteLoop() {
    const { list, startIdx, note } = getCommutePlaylist();
    if (!list.length) return;

    stopSequence();
    state.sequenceAbort = false;
    state.commute.playing = true;
    const mySeq = ++activeSeqToken;

    if ($("btnCommuteStart")) $("btnCommuteStart").classList.add("hidden");
    if ($("btnCommuteStop")) $("btnCommuteStop").classList.remove("hidden");
    setAudioStopUi(true);
    requestCommuteWakeLock();

    const ko = isKoUi();
    const srcLang = state.direction === "ko_to_vi" ? "ko" : "vi";
    const tgtLang = getTargetLang();
    let idx = startIdx % list.length;

    while (mySeq === activeSeqToken && !state.sequenceAbort && state.commute.playing) {
      const item = list[idx];
      if (!item) break;
      renderCommuteCardPreview(item, idx, list.length);

      const spdLbl = `${getActiveSpeedRate()}x`;
      const prefix = note ? `${note} · ` : "";
      setCommuteStatusText(
        ko
          ? `🎧 ${prefix}[${idx + 1}/${list.length}] ① 뜻 듣기 (${spdLbl} 고정)`
          : `🎧 ${prefix}[${idx + 1}/${list.length}] ① Nghe nghĩa (${spdLbl})`
      );
      await playItemAudio(item, srcLang, false, true);
      if (!(await waitAbortable(450, mySeq))) break;

      setCommuteStatusText(
        ko
          ? `🎧 [${idx + 1}/${list.length}] ② 원어민 발음 1회 (${spdLbl})`
          : `🎧 [${idx + 1}/${list.length}] ② Nghe phát âm lần 1 (${spdLbl})`
      );
      await playItemAudio(item, tgtLang, false, true);
      if (!(await waitAbortable(450, mySeq))) break;

      setCommuteStatusText(
        ko
          ? `🔁 [${idx + 1}/${list.length}] ③ 한 번 더 따라 듣기 (${spdLbl})`
          : `🔁 [${idx + 1}/${list.length}] ③ Nghe lại lần 2 (${spdLbl})`
      );
      await playItemAudio(item, tgtLang, false, true);
      if (mySeq !== activeSeqToken || state.sequenceAbort) break;

      recordDailyActivity(1);
      if (!(await waitAbortable(750, mySeq))) break;
      idx = (idx + 1) % list.length;
    }

    if (mySeq === activeSeqToken) {
      state.commute.playing = false;
      releaseCommuteWakeLock();
      setAudioStopUi(false);
      if ($("btnCommuteStop")) $("btnCommuteStop").classList.add("hidden");
      if ($("btnCommuteStart")) $("btnCommuteStart").classList.remove("hidden");
      setCommuteStatusText("");
    }
  }

  function setBackupFeedback(msg, isErr = false) {
    const el = $("backupFeedback");
    if (!el) return;
    el.textContent = msg || "";
    el.classList.toggle("is-error", Boolean(isErr));
  }

  function buildBackupPayload() {
    return {
      app: "kr-vn-tutor",
      version: "9.5",
      exported_at: new Date().toISOString(),
      data: {
        progress: readJson(STORAGE_KEYS.PROGRESS, {}),
        custom: readJson(STORAGE_KEYS.CUSTOM, []),
        stars: readJson(STORAGE_KEYS.STARS, {}),
        prefs: readJson(STORAGE_KEYS.PREFS, {}),
        streak: readJson(STORAGE_KEYS.STREAK, state.streak),
        dict_history: readJson(DICT_HISTORY_KEY, []),
      },
    };
  }

  function exportBackupJson() {
    try {
      const payload = buildBackupPayload();
      const jsonStr = JSON.stringify(payload, null, 2);
      const blob = new Blob([jsonStr], { type: "application/json;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const dateStamp = getLocalDateKey().replace(/-/g, "");
      const a = document.createElement("a");
      a.href = url;
      a.download = `kr_vn_tutor_backup_${dateStamp}.json`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      setTimeout(() => URL.revokeObjectURL(url), 1500);

      const pCnt = Object.keys(payload.data.progress || {}).length;
      const cCnt = (payload.data.custom || []).length;
      const sCnt = Object.values(payload.data.stars || {}).filter(Boolean).length;
      setBackupFeedback(
        isKoUi()
          ? `✅ 백업 저장 완료! (학습 ${pCnt}개 · 내 단어 ${cCnt}개 · 즐겨찾기 ${sCnt}개)`
          : `✅ Đã lưu file sao lưu! (${pCnt} mục học · ${cCnt} từ riêng · ${sCnt} yêu thích)`,
        false
      );
    } catch (_e) {
      setBackupFeedback(
        isKoUi() ? "⚠️ 백업 파일 생성 중 오류가 발생했어요." : "⚠️ Lỗi khi tạo file sao lưu.",
        true
      );
    }
  }

  function importBackupJsonText(rawText) {
    try {
      const parsed = JSON.parse(rawText);
      const d = parsed && parsed.data && typeof parsed.data === "object" ? parsed.data : null;
      if (!d || parsed.app !== "kr-vn-tutor") {
        setBackupFeedback(
          isKoUi()
            ? "⚠️ 올바른 한·베 학습실 백업(.json) 파일이 아니에요."
            : "⚠️ File không đúng định dạng sao lưu của ứng dụng.",
          true
        );
        return false;
      }

      if (d.progress && typeof d.progress === "object") writeJson(STORAGE_KEYS.PROGRESS, d.progress);
      if (Array.isArray(d.custom)) writeJson(STORAGE_KEYS.CUSTOM, d.custom);
      if (d.stars && typeof d.stars === "object") writeJson(STORAGE_KEYS.STARS, d.stars);
      if (d.prefs && typeof d.prefs === "object") writeJson(STORAGE_KEYS.PREFS, d.prefs);
      if (d.streak && typeof d.streak === "object") writeJson(STORAGE_KEYS.STREAK, d.streak);
      if (Array.isArray(d.dict_history)) writeJson(DICT_HISTORY_KEY, d.dict_history);

      stopSequence();
      loadLocalStorage();
      loadStreakState();
      applyStaticLabels();
      refreshLevelItems();
      renderAll();
      renderDictHistory();

      const pCnt = Object.keys(state.progressMap || {}).length;
      const cCnt = (state.customItems || []).length;
      const sCnt = Object.values(state.starsMap || {}).filter(Boolean).length;
      setBackupFeedback(
        isKoUi()
          ? `🎉 복원 완료! (학습 ${pCnt}개 · 내 단어 ${cCnt}개 · 즐겨찾기 ${sCnt}개)`
          : `🎉 Khôi phục thành công! (${pCnt} mục học · ${cCnt} từ riêng · ${sCnt} yêu thích)`,
        false
      );
      return true;
    } catch (_e) {
      setBackupFeedback(
        isKoUi()
          ? "⚠️ 파일을 읽을 수 없어요. JSON 형식을 확인해 주세요."
          : "⚠️ Không thể đọc file JSON. Vui lòng kiểm tra lại.",
        true
      );
      return false;
    }
  }

  function applyV95Labels() {
    const ko = isKoUi();
    if ($("btnCommuteStart")) {
      $("btnCommuteStart").textContent = ko ? "🎧 이어폰 자동 듣기" : "🎧 Tự động nghe (Tai nghe)";
    }
    if ($("btnCommuteStop")) {
      $("btnCommuteStop").textContent = ko ? "⏹ 자동 듣기 멈춤" : "⏹ Dừng nghe tự động";
    }
    if ($("commuteScopeSelect")) {
      const opts = $("commuteScopeSelect").options;
      if (opts[0]) opts[0].textContent = ko ? "현재 단계" : "Cấp độ này";
      if (opts[1]) opts[1].textContent = ko ? "🔁 복습장" : "🔁 Ôn tập";
      if (opts[2]) opts[2].textContent = ko ? "⭐ 즐겨찾기" : "⭐ Yêu thích";
    }
    if ($("labelBackupTitle")) {
      $("labelBackupTitle").textContent = ko ? "💾 학습기록·단어장 백업/복원" : "💾 Sao lưu & Khôi phục dữ liệu";
    }
    if ($("labelBackupMeta")) {
      $("labelBackupMeta").textContent = ko ? "로그인 없이 1클릭 JSON" : "1 chạm JSON · Không cần đăng nhập";
    }
    if ($("btnExportBackup")) {
      $("btnExportBackup").textContent = ko ? "⬇ 백업 저장 (.json)" : "⬇ Lưu sao lưu (.json)";
    }
    if ($("btnImportBackup")) {
      $("btnImportBackup").textContent = ko ? "⬆ 백업 불러오기" : "⬆ Khôi phục file";
    }
    if ($("footerFree")) {
      $("footerFree").textContent = ko
        ? "💰 100% 무료 순수 웹앱 v10.0 (파파고급 한·베 통번역 · 하노이 북부 100% · 이어폰 자동듣기 · 보안 CSP)"
        : "💰 Ứng dụng miễn phí 100% v10.0 (Dịch Hàn-Việt Papago · Chuẩn Hà Nội 100% · Tự động nghe · Bảo mật CSP)";
    }
    renderDailyGoalStrip();
  }

  // ==================== v10.0 Papago / Google Translate-Grade Studio & Clean Dashboard ====================
  const TR_HISTORY_KEY = "kr_vn_translate_history_v10";
  const trState = {
    sl: "ko",
    tl: "vi",
    autoDetect: true,
    seq: 0,
    debounceTimer: null,
    lastSrc: "",
    lastDst: "",
    lastPron: "",
    lastSl: "ko",
    lastTl: "vi",
    rec: null,
    mediaRec: null,
    mediaStream: null,
    vadTimer: null,
    audioCtx: null,
    listeningLang: "",
    iosAutoSpeakPending: false,
    manualStopRequested: false,
  };

  const CLOUDFLARE_STT_URL = "https://proud-brook-b962.freepark707.workers.dev/stt";

  const TR_PRESETS = [
    { icon: "👋", ko: "처음 뵙겠습니다. 잘 부탁드립니다.", vi: "Rất vui được gặp anh chị. Mong được giúp đỡ ạ." },
    { icon: "🍜", ko: "고수는 빼주시고 덜 맵게 해주세요.", vi: "Đừng cho rau mùi và làm ít cay giúp tôi nhé." },
    { icon: "💰", ko: "이거 전부 합해서 얼마예요?", vi: "Tất cả chỗ này hết bao nhiêu tiền ạ?" },
    { icon: "🏭", ko: "오늘 오후 3시에 품질 점검 회의가 있어요.", vi: "Hôm nay lúc 3 giờ chiều có cuộc họp kiểm tra chất lượng." },
    { icon: "🚕", ko: "여기서 천천히 직진하다가 오른쪽으로 돌아주세요.", vi: "Từ đây đi thẳng chậm rồi rẽ phải giúp tôi nhé." },
    { icon: "🏥", ko: "열이 나고 목이 아파요. 약 좀 주세요.", vi: "Tôi bị sốt và đau họng. Cho tôi xin thuốc nhé." },
  ];

  function loadTrHistory() {
    try {
      const arr = JSON.parse(localStorage.getItem(TR_HISTORY_KEY) || "[]");
      return Array.isArray(arr) ? arr.slice(0, 15) : [];
    } catch (_) {
      return [];
    }
  }

  function pushTrHistory(src, dst, sl, tl, pron) {
    const s = (src || "").trim();
    const d = (dst || "").trim();
    if (!s || !d) return;
    const prev = loadTrHistory().filter((x) => !(x.src === s && x.sl === sl));
    prev.unshift({ src: s, dst: d, sl, tl, pron: pron || "", ts: Date.now() });
    try {
      localStorage.setItem(TR_HISTORY_KEY, JSON.stringify(prev.slice(0, 15)));
    } catch (_) {}
    renderTrHistory();
  }

  function updateTrLangUi() {
    const ko = isKoUi();
    const slName = trState.sl === "ko" ? (ko ? "🇰🇷 한국어" : "🇰🇷 Tiếng Hàn") : (ko ? "🇻🇳 베트남어" : "🇻🇳 Tiếng Việt");
    const tlName = trState.tl === "vi" ? (ko ? "🇻🇳 베트남어 (하노이)" : "🇻🇳 Tiếng Việt (Hà Nội)") : (ko ? "🇰🇷 한국어 (서울)" : "🇰🇷 Tiếng Hàn (Seoul)");
    if ($("trSrcLangBtn")) $("trSrcLangBtn").textContent = slName;
    if ($("trDstLangBtn")) $("trDstLangBtn").textContent = tlName;
    if ($("trSrcBadge")) $("trSrcBadge").textContent = ko ? `입력 · ${trState.sl === "ko" ? "한국어" : "베트남어"}` : `Nhập · ${trState.sl === "ko" ? "Tiếng Hàn" : "Tiếng Việt"}`;
    if ($("trDstBadge")) $("trDstBadge").textContent = ko ? `번역 결과 · ${trState.tl === "vi" ? "베트남어" : "한국어"}` : `Kết quả · ${trState.tl === "vi" ? "Tiếng Việt" : "Tiếng Hàn"}`;
    if ($("btnTrAutoDetect")) {
      $("btnTrAutoDetect").classList.toggle("active", trState.autoDetect);
      $("btnTrAutoDetect").textContent = trState.autoDetect
        ? (ko ? "✨ 자동감지 ON" : "✨ Tự động ON")
        : (ko ? "🔒 언어고정" : "🔒 Cố định");
    }
  }

  function renderTrQuickChips() {
    const wrap = $("trQuickChips");
    if (!wrap) return;
    const ko = isKoUi();
    wrap.innerHTML = "";
    TR_PRESETS.forEach((p) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "tr-preset-chip";
      const txt = ko ? p.ko : p.vi;
      btn.textContent = `${p.icon} ${txt.length > 22 ? txt.slice(0, 22) + "…" : txt}`;
      btn.addEventListener("click", () => {
        if ($("trInput")) {
          $("trInput").value = txt;
          updateTrCharCount();
        }
        trState.sl = ko ? "ko" : "vi";
        trState.tl = ko ? "vi" : "ko";
        updateTrLangUi();
        runFullTranslate(txt, false);
      });
      wrap.appendChild(btn);
    });
  }

  function renderTrHistory() {
    const wrap = $("trHistoryWrap");
    const list = $("trHistoryList");
    if (!wrap || !list) return;
    const items = loadTrHistory();
    if (!items.length) {
      wrap.classList.add("hidden");
      list.innerHTML = "";
      return;
    }
    wrap.classList.remove("hidden");
    list.innerHTML = "";
    items.forEach((it) => {
      const row = document.createElement("div");
      row.className = "tr-hist-item";
      const flag = it.sl === "ko" ? "🇰🇷→🇻🇳" : "🇻🇳→🇰🇷";
      row.innerHTML = `
        <div class="tr-hist-texts">
          <div class="tr-hist-src"><span class="tr-hist-flag">${flag}</span> ${escapeHtmlDict(it.src)}</div>
          <div class="tr-hist-dst">${escapeHtmlDict(it.dst)}</div>
        </div>
        <div class="tr-hist-btns">
          <button type="button" class="btn btn-soft btn-mini tr-hist-play" title="듣기">🔊</button>
          <button type="button" class="btn btn-soft btn-mini tr-hist-use" title="불러오기">↗</button>
        </div>
      `;
      row.querySelector(".tr-hist-play").addEventListener("click", () => speakViaBrowserTTS(it.dst, it.tl, false));
      row.querySelector(".tr-hist-use").addEventListener("click", () => {
        trState.sl = it.sl;
        trState.tl = it.tl;
        updateTrLangUi();
        if ($("trInput")) {
          $("trInput").value = it.src;
          updateTrCharCount();
        }
        runFullTranslate(it.src, false);
      });
      list.appendChild(row);
    });
  }

  function updateTrCharCount() {
    const inp = $("trInput");
    const cnt = $("trCharCount");
    if (inp && cnt) cnt.textContent = `${inp.value.length} / 500`;
  }

  function setTrOutputReady(ready) {
    ["btnTrSpeakDst", "btnTrSpeakSlow", "btnTrCopy", "btnTrSaveVault"].forEach((id) => {
      if ($(id)) $(id).disabled = !ready;
    });
    if ($("trNaverLink")) $("trNaverLink").classList.toggle("hidden", !ready);
  }

  function renderTrExtras(query, sl, tl, online, localMatches) {
    const box = $("trExtrasBox");
    if (!box) return;
    const ko = isKoUi();
    const parts = [];

    if (online && online.alts && online.alts.length) {
      parts.push(`
        <div class="tr-extra-card">
          <div class="tr-extra-title">${ko ? "✨ 다른 표현 (눌러서 발음 듣기)" : "✨ Cách diễn đạt khác (bấm để nghe)"}</div>
          <div class="dict-alts-row">${online.alts.map((a) => `<span class="dict-alt-pill tr-alt-pill" data-alt="${escapeHtmlDict(a)}">${escapeHtmlDict(a)}</span>`).join("")}</div>
        </div>
      `);
    }

    if (online && online.phrases && online.phrases.length) {
      parts.push(`
        <div class="tr-extra-card">
          <div class="tr-extra-title">${ko ? "💬 관련 실전 예문" : "💬 Ví dụ thực tế liên quan"}</div>
          ${online.phrases.map((p, idx) => `
            <div class="dict-match-item">
              <div class="dict-match-texts">
                <div class="dict-match-primary">${escapeHtmlDict(p.dst)}</div>
                <div class="dict-match-secondary">${escapeHtmlDict(p.src)}</div>
              </div>
              <div class="dict-match-btns">
                <button type="button" class="btn btn-soft btn-mini tr-ex-play" data-idx="${idx}">🔊</button>
                <button type="button" class="btn btn-soft btn-mini tr-ex-save" data-idx="${idx}">🔁</button>
              </div>
            </div>
          `).join("")}
        </div>
      `);
    }

    if (localMatches && localMatches.length) {
      parts.push(`
        <div class="tr-extra-card">
          <div class="tr-extra-title">${ko ? `📚 앱 내장 학습 표현 일치 (${localMatches.length}개 · 오프라인 원어민 음성)` : `📚 Khớp bài học sẵn có (${localMatches.length} câu)`}</div>
          ${localMatches.slice(0, 4).map((it, idx) => {
            const prim = tl === "vi" ? it.vi : it.ko;
            const sec = tl === "vi" ? it.ko : it.vi;
            const pr = tl === "vi" ? (it.vi_pron_ko || "") : (it.ko_rom || "");
            return `
              <div class="dict-match-item">
                <div class="dict-match-texts">
                  <div class="dict-match-primary">${escapeHtmlDict(it.emoji || "📘")} ${escapeHtmlDict(prim)}</div>
                  <div class="dict-match-secondary">${escapeHtmlDict(sec)}</div>
                  ${pr ? `<div class="dict-match-pron">[${escapeHtmlDict(pr)}]</div>` : ""}
                </div>
                <div class="dict-match-btns">
                  <button type="button" class="btn btn-soft btn-mini tr-loc-play" data-lidx="${idx}">🔊</button>
                  <button type="button" class="btn btn-soft btn-mini tr-loc-slow" data-lidx="${idx}">🐢</button>
                </div>
              </div>
            `;
          }).join("")}
        </div>
      `);
    }

    if (!parts.length) {
      box.classList.add("hidden");
      box.innerHTML = "";
      return;
    }

    box.classList.remove("hidden");
    box.innerHTML = parts.join("");

    box.querySelectorAll(".tr-alt-pill").forEach((el) => {
      el.addEventListener("click", () => speakViaBrowserTTS(el.getAttribute("data-alt") || "", tl, false));
    });
    box.querySelectorAll(".tr-ex-play").forEach((btn) => {
      btn.addEventListener("click", () => {
        const p = online && online.phrases && online.phrases[Number(btn.getAttribute("data-idx"))];
        if (p) speakViaBrowserTTS(p.dst, tl, false);
      });
    });
    box.querySelectorAll(".tr-ex-save").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        const p = online && online.phrases && online.phrases[Number(btn.getAttribute("data-idx"))];
        if (!p) return;
        saveDictWordToVault(sl === "ko" ? p.src : p.dst, sl === "vi" ? p.src : p.dst, "", e.currentTarget);
        e.currentTarget.textContent = "✅";
      });
    });
    box.querySelectorAll(".tr-loc-play").forEach((btn) => {
      btn.addEventListener("click", () => {
        const it = localMatches[Number(btn.getAttribute("data-lidx"))];
        if (it) playItemAudio(it, tl, false);
      });
    });
    box.querySelectorAll(".tr-loc-slow").forEach((btn) => {
      btn.addEventListener("click", () => {
        const it = localMatches[Number(btn.getAttribute("data-lidx"))];
        if (it) playItemAudio(it, tl, true);
      });
    });
  }

  async function runFullTranslate(rawText, autoSpeakResult = false) {
    const text = (rawText || "").trim();
    const outEl = $("trOutputText");
    const pronEl = $("trOutputPron");
    const extrasBox = $("trExtrasBox");
    const ko = isKoUi();

    if (!text) {
      trState.lastSrc = "";
      trState.lastDst = "";
      trState.lastPron = "";
      if (outEl) {
        outEl.textContent = ko ? "여기에 번역 결과가 실시간으로 표시됩니다." : "Kết quả dịch trực tiếp sẽ hiển thị tại đây.";
        outEl.classList.add("is-placeholder");
      }
      if (pronEl) pronEl.classList.add("hidden");
      if (extrasBox) { extrasBox.classList.add("hidden"); extrasBox.innerHTML = ""; }
      setTrOutputReady(false);
      return;
    }

    if (trState.autoDetect) {
      const hasHangul = /[가-힣ㄱ-ㅎㅏ-ㅣ]/.test(text);
      trState.sl = hasHangul ? "ko" : "vi";
      trState.tl = hasHangul ? "vi" : "ko";
      updateTrLangUi();
    }

    const mySeq = ++trState.seq;
    const sl = trState.sl;
    const tl = trState.tl;

    if (outEl) {
      outEl.textContent = ko ? "🌐 실시간 번역 중..." : "🌐 Đang dịch...";
      outEl.classList.add("is-placeholder");
    }
    if (pronEl) pronEl.classList.add("hidden");
    if ($("btnTrSaveVault")) {
      $("btnTrSaveVault").textContent = ko ? "🔁 복습장 저장" : "🔁 Lưu ôn tập";
      $("btnTrSaveVault").disabled = true;
    }

    const localMatches = searchLocalDictionary(text);
    const online = await fetchOnlineDictionary(text, sl, tl);
    if (mySeq !== trState.seq) return;

    let translated = online ? online.mainTrans : "";
    let pron = online ? (online.roman || "") : "";
    let engineLabel = ko ? "🌐 Google·MyMemory · 0원" : "🌐 Google·MyMemory · 0đ";

    // Offline fallback to exact local 2,000-phrase match if offline!
    if (!translated && localMatches.length) {
      const top = localMatches[0];
      translated = tl === "vi" ? top.vi : top.ko;
      pron = tl === "vi" ? (top.vi_pron_ko || "") : (top.ko_rom || "");
      engineLabel = ko ? "📚 오프라인 내장 사전" : "📚 Từ điển ngoại tuyến";
    } else if (!pron && localMatches.length) {
      const exact = localMatches.find(
        (it) => (it.ko || "").trim().toLowerCase() === text.toLowerCase() || (it.vi || "").trim().toLowerCase() === text.toLowerCase()
      );
      if (exact) pron = tl === "vi" ? (exact.vi_pron_ko || "") : (exact.ko_rom || "");
    }

    if (!translated) {
      if (outEl) {
        outEl.textContent = ko
          ? "⚠️ 인터넷 연결이 약해 온라인 번역을 불러오지 못했습니다. 잠시 후 다시 눌러주세요."
          : "⚠️ Mạng yếu — không thể dịch trực tuyến. Vui lòng thử lại.";
        outEl.classList.add("is-placeholder");
      }
      setTrOutputReady(false);
      renderTrExtras(text, sl, tl, null, localMatches);
      return;
    }

    trState.lastSrc = text;
    trState.lastDst = translated;
    trState.lastPron = pron;
    trState.lastSl = sl;
    trState.lastTl = tl;

    if (outEl) {
      outEl.textContent = translated;
      outEl.classList.remove("is-placeholder");
    }
    if (pronEl) {
      if (pron) {
        pronEl.textContent = `[${pron}]`;
        pronEl.classList.remove("hidden");
      } else {
        pronEl.classList.add("hidden");
      }
    }
    if ($("trEngineTag")) $("trEngineTag").textContent = engineLabel;
    if ($("trNaverLink")) {
      $("trNaverLink").href = `https://dict.naver.com/vikodict/#/search?query=${encodeURIComponent(text)}`;
    }
    setTrOutputReady(true);
    pushTrHistory(text, translated, sl, tl, pron);
    renderTrExtras(text, sl, tl, online, localMatches);

    if (autoSpeakResult) {
      speakViaBrowserTTS(translated, tl, false);
    }
  }

  function isIosDevice() {
    const ua = navigator.userAgent || "";
    return /iPad|iPhone|iPod/.test(ua) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  }

  function isIosStandalonePwa() {
    return isIosDevice() && (window.navigator.standalone === true || (window.matchMedia && window.matchMedia("(display-mode: standalone)").matches));
  }

  function unlockIosTranslateAudio() {
    try {
      if ("speechSynthesis" in window) {
        const u = new SpeechSynthesisUtterance(" ");
        u.volume = 0;
        u.rate = 2;
        window.speechSynthesis.speak(u);
      }
    } catch (_) {}
    try {
      if (audioPlayer && !audioPlayer.src) {
        audioPlayer.muted = true;
        audioPlayer.play().catch(() => {});
        audioPlayer.pause();
        audioPlayer.muted = false;
      }
    } catch (_) {}
  }

  function enterIosDictationTranslateMode(langCode, autoSpeakOut = true) {
    const ko = isKoUi();
    stopTranslateVoice(true);
    trState.sl = langCode === "vi" ? "vi" : "ko";
    trState.tl = langCode === "vi" ? "ko" : "vi";
    trState.autoDetect = false;
    trState.iosAutoSpeakPending = Boolean(autoSpeakOut);
    updateTrLangUi();

    const inp = $("trInput");
    if (inp) {
      inp.value = "";
      updateTrCharCount();
      inp.focus();
      try { inp.scrollIntoView({ behavior: "smooth", block: "center" }); } catch (_) {}
    }
    const statusEl = $("trVoiceStatus");
    if (statusEl) {
      const targetName = langCode === "vi"
        ? (ko ? "베트남어" : "tiếng Việt")
        : (ko ? "한국어" : "tiếng Hàn");
      statusEl.textContent = ko
        ? `📱 아이폰 통역 대기 (${targetName}) — 키보드 오른쪽 아래 🎤 눌러 말씀하시면 자동 번역·재생!`
        : `📱 Chế độ iPhone (${targetName}) — Bấm 🎤 trên bàn phím để nói, tự động dịch & đọc!`;
    }
  }

  function stopTranslateVoice(forceAbort = true) {
    if (trState.vadTimer) {
      clearInterval(trState.vadTimer);
      trState.vadTimer = null;
    }
    if (trState.audioCtx) {
      try { trState.audioCtx.close(); } catch (_) {}
      trState.audioCtx = null;
    }
    if (trState.mediaRec) {
      const mr = trState.mediaRec;
      if (forceAbort) {
        try { mr.onstop = null; } catch (_) {}
      }
      try {
        if (mr.state === "recording") mr.stop();
      } catch (_) {}
      if (forceAbort) trState.mediaRec = null;
    }
    if (forceAbort && trState.mediaStream) {
      try { trState.mediaStream.getTracks().forEach((tr) => tr.stop()); } catch (_) {}
      trState.mediaStream = null;
    }
    if (trState.rec) {
      try {
        if (forceAbort) trState.rec.abort();
        else trState.rec.stop();
      } catch (_) {}
      if (forceAbort) trState.rec = null;
    }
    if (forceAbort) {
      trState.listeningLang = "";
      trState.manualStopRequested = false;
      ["btnTrMicSrc", "btnTrVoiceKo", "btnTrVoiceVi"].forEach((id) => {
        if ($(id)) $(id).classList.remove("is-listening");
      });
    }
  }

  function pickRecorderMime() {
    if (typeof MediaRecorder === "undefined" || !MediaRecorder.isTypeSupported) return { mime: "", ext: "mp4" };
    const candidates = [
      { mime: "audio/mp4", ext: "mp4" },
      { mime: "audio/webm;codecs=opus", ext: "webm" },
      { mime: "audio/webm", ext: "webm" },
      { mime: "audio/ogg;codecs=opus", ext: "ogg" },
    ];
    for (const c of candidates) {
      try {
        if (MediaRecorder.isTypeSupported(c.mime)) return c;
      } catch (_) {}
    }
    return { mime: "", ext: "mp4" };
  }

  async function transcribeViaCloudflareWhisper(blob, ext, langCode) {
    const fd = new FormData();
    fd.append("file", blob, `voice.${ext}`);
    fd.append("language", langCode === "vi" ? "vi" : "ko");
    const ctrl = typeof AbortController !== "undefined" ? new AbortController() : null;
    const tid = ctrl ? setTimeout(() => ctrl.abort(), 16000) : null;
    try {
      const r = await fetch(CLOUDFLARE_STT_URL, {
        method: "POST",
        body: fd,
        signal: ctrl ? ctrl.signal : undefined,
      });
      if (!r.ok) throw new Error(`STT HTTP ${r.status}`);
      const j = await r.json();
      return String(j.text || "").trim();
    } finally {
      if (tid) clearTimeout(tid);
    }
  }

  async function startWhisperVoiceInterpret(langCode, autoSpeakOut = true) {
    const ko = isKoUi();
    const statusEl = $("trVoiceStatus");
    const stream = await navigator.mediaDevices.getUserMedia({
      audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true },
    });
    trState.mediaStream = stream;

    const chosen = pickRecorderMime();
    const opts = chosen.mime ? { mimeType: chosen.mime } : {};
    const mr = new MediaRecorder(stream, opts);
    trState.mediaRec = mr;
    trState.listeningLang = langCode;

    const activeBtn = langCode === "vi" ? $("btnTrVoiceVi") : $("btnTrVoiceKo");
    if (activeBtn) activeBtn.classList.add("is-listening");
    if ($("btnTrMicSrc")) $("btnTrMicSrc").classList.add("is-listening");
    if (statusEl) {
      statusEl.textContent = langCode === "vi"
        ? (ko ? "🎙️ 베트남어로 편하게 말씀하세요... (버튼 다시 누르거나 2.6초 쉬면 통역)" : "🎙️ Hãy nói tiếng Việt... (Bấm lại nút hoặc dừng 2.6 giây để dịch)")
        : (ko ? "🎙️ 한국어로 편하게 말씀하세요... (버튼 다시 누르거나 2.6초 쉬면 통역)" : "🎙️ Hãy nói tiếng Hàn... (Bấm lại nút hoặc dừng 2.6 giây để dịch)");
    }

    const chunks = [];
    let speechDetected = false;
    let lastLoudAt = Date.now();
    const startedAt = Date.now();
    let peakRms = 0;

    mr.ondataavailable = (ev) => {
      if (ev.data && ev.data.size > 0) chunks.push(ev.data);
    };

    // v10.6 Relaxed Auto-Silence VAD (2.6s post-speech silence / 10s initial wait / 35s max — never cuts mid-sentence!)
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) {
        const ctx = new AC();
        if (ctx.state === "suspended" && typeof ctx.resume === "function") {
          ctx.resume().catch(() => {});
        }
        trState.audioCtx = ctx;
        const srcNode = ctx.createMediaStreamSource(stream);
        const analyser = ctx.createAnalyser();
        analyser.fftSize = 1024;
        srcNode.connect(analyser);
        const buf = new Uint8Array(analyser.frequencyBinCount);
        let noiseSamples = [];
        let noiseFloor = 0.010;

        trState.vadTimer = setInterval(() => {
          if (!trState.mediaRec || trState.mediaRec.state !== "recording") return;
          analyser.getByteTimeDomainData(buf);
          let sumSq = 0;
          for (let i = 0; i < buf.length; i += 1) {
            const v = (buf[i] - 128) / 128;
            sumSq += v * v;
          }
          const rms = Math.sqrt(sumSq / buf.length);
          if (rms > peakRms) peakRms = rms;
          const now = Date.now();
          const elapsed = now - startedAt;

          if (elapsed < 320) {
            noiseSamples.push(rms);
            if (noiseSamples.length) {
              noiseFloor = Math.min(0.022, (noiseSamples.reduce((a, b) => a + b, 0) / noiseSamples.length) * 1.25);
            }
            return;
          }

          const thresh = Math.max(0.013, noiseFloor * 1.65);
          if (rms > thresh) {
            speechDetected = true;
            lastLoudAt = now;
          }

          // Auto-stop ONLY after 2.6s clear silence post-speech, OR 10s initial silence, OR 35s max turn
          if ((speechDetected && now - lastLoudAt >= 2600 && elapsed >= 1800) || (!speechDetected && elapsed >= 10000) || elapsed >= 35000) {
            stopTranslateVoice(false);
          }
        }, 80);
      }
    } catch (_) {
      trState.vadTimer = setTimeout(() => stopTranslateVoice(false), 18000);
    }

    mr.onstop = async () => {
      const wasManual = trState.manualStopRequested;
      if (trState.vadTimer) { clearInterval(trState.vadTimer); clearTimeout(trState.vadTimer); trState.vadTimer = null; }
      if (trState.audioCtx) { try { trState.audioCtx.close(); } catch (_) {} trState.audioCtx = null; }
      if (trState.mediaStream) { try { trState.mediaStream.getTracks().forEach((tr) => tr.stop()); } catch (_) {} trState.mediaStream = null; }
      trState.mediaRec = null;
      trState.listeningLang = "";
      trState.manualStopRequested = false;
      ["btnTrMicSrc", "btnTrVoiceKo", "btnTrVoiceVi"].forEach((id) => {
        if ($(id)) $(id).classList.remove("is-listening");
      });

      const blob = new Blob(chunks, { type: mr.mimeType || chosen.mime || "audio/mp4" });
      if (blob.size < 900 || (!speechDetected && !wasManual && peakRms < 0.010)) {
        if (statusEl) statusEl.textContent = ko ? "🔇 목소리가 들리지 않았어요. 버튼을 누르고 말씀해 주세요!" : "🔇 Chưa nghe thấy giọng nói. Bấm nút và nói lại nhé!";
        return;
      }

      if (statusEl) statusEl.textContent = ko ? "⚡ 초고속 음성 인식 & 통역 중..." : "⚡ Đang nhận diện giọng nói & dịch...";
      try {
        const rawHeard = await transcribeViaCloudflareWhisper(blob, chosen.ext, langCode);
        const heard = sanitizeWhisperTranscript(rawHeard, langCode, speechDetected || wasManual);
        if (!heard) {
          if (statusEl) {
            statusEl.textContent = ko
              ? "⚠️ 주변 소음으로 음성이 흐려졌어요. 마이크에 가까이 대고 다시 말씀해 주세요!"
              : "⚠️ Âm thanh bị nhiễu — hãy nói gần micro hơn và thử lại nhé!";
          }
          return;
        }
        if ($("trInput")) {
          $("trInput").value = heard;
          updateTrCharCount();
        }
        if (statusEl) statusEl.textContent = ko ? "✅ 통역 완료! 원어민 발음으로 읽어드립니다." : "✅ Đã dịch xong! Đang phát âm chuẩn...";
        await runFullTranslate(heard, autoSpeakOut);
      } catch (_) {
        if (statusEl) statusEl.textContent = ko ? "⚠️ 일시적 통신 오류 — 다시 한 번 눌러주세요!" : "⚠️ Lỗi mạng tạm thời — vui lòng bấm lại!";
      }
    };

    mr.start(250);
  }

  function startTranslateVoice(langCode, autoSpeakOut = true) {
    const ko = isKoUi();
    const statusEl = $("trVoiceStatus");
    unlockIosTranslateAudio();

    // Tapping the same active mic button immediately finishes & translates!
    if (trState.listeningLang === langCode && (trState.mediaRec || trState.rec)) {
      trState.manualStopRequested = true;
      if (statusEl) statusEl.textContent = ko ? "⚡ 인식 마무리 중... 바로 통역합니다!" : "⚡ Đang hoàn tất & dịch ngay...";
      stopTranslateVoice(false);
      return;
    }

    stopSequence();
    stopTranslateVoice(true);
    trState.iosAutoSpeakPending = false;
    trState.manualStopRequested = false;

    trState.sl = langCode === "vi" ? "vi" : "ko";
    trState.tl = langCode === "vi" ? "ko" : "vi";
    trState.autoDetect = false;
    updateTrLangUi();

    if ($("trInput")) {
      $("trInput").value = "";
      updateTrCharCount();
    }

    // 1) PRIMARY UNIVERSAL ENGINE (iPhone Safari · iPhone PWA · iPhone Chrome · Android · PC):
    //    1-Tap MediaRecorder + Auto-Silence VAD + 0.4s Cloudflare Groq Whisper Large v3 Turbo!
    if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia && typeof MediaRecorder !== "undefined") {
      startWhisperVoiceInterpret(langCode, autoSpeakOut).catch((err) => {
        stopTranslateVoice(true);
        const msg = String((err && err.name) || "");
        if (msg === "NotAllowedError" || msg === "PermissionDeniedError") {
          if (statusEl) {
            statusEl.textContent = ko
              ? "🔒 마이크 권한을 허용해 주세요! (설정 → Safari → 마이크 허용)"
              : "🔒 Vui lòng cho phép quyền Micro trong trình duyệt!";
          }
          return;
        }
        // Fallback to Web Speech API if microphone capture failed on desktop/older browser
        startLegacyWebSpeechVoice(langCode, autoSpeakOut);
      });
      return;
    }

    startLegacyWebSpeechVoice(langCode, autoSpeakOut);
  }

  function startLegacyWebSpeechVoice(langCode, autoSpeakOut = true) {
    const ko = isKoUi();
    const statusEl = $("trVoiceStatus");
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) {
      if (isIosDevice()) {
        enterIosDictationTranslateMode(langCode, autoSpeakOut);
        return;
      }
      if (statusEl) {
        statusEl.textContent = ko
          ? "⚠️ 이 브라우저는 마이크 음성인식을 지원하지 않습니다."
          : "⚠️ Trình duyệt này không hỗ trợ nhận diện giọng nói.";
      }
      return;
    }

    const rec = new SR();
    rec.lang = langCode === "vi" ? "vi-VN" : "ko-KR";
    rec.continuous = false;
    rec.interimResults = true;
    rec.maxAlternatives = 1;
    trState.rec = rec;
    trState.listeningLang = langCode;

    const activeBtn = langCode === "vi" ? $("btnTrVoiceVi") : $("btnTrVoiceKo");
    if (activeBtn) activeBtn.classList.add("is-listening");
    if ($("btnTrMicSrc")) $("btnTrMicSrc").classList.add("is-listening");
    if (statusEl) {
      statusEl.textContent = langCode === "vi"
        ? (ko ? "🎙️ 베트남어로 말씀하세요..." : "🎙️ Hãy nói tiếng Việt...")
        : (ko ? "🎙️ 한국어로 말씀하세요..." : "🎙️ Hãy nói tiếng Hàn...");
    }

    let finalStr = "";
    let latestShown = "";
    rec.onresult = (ev) => {
      let interim = "";
      for (let i = ev.resultIndex; i < ev.results.length; i += 1) {
        const piece = ev.results[i][0] ? ev.results[i][0].transcript : "";
        if (ev.results[i].isFinal) finalStr += piece;
        else interim += piece;
      }
      const shown = (finalStr + interim).trim();
      if (shown) {
        latestShown = shown;
        if ($("trInput")) {
          $("trInput").value = shown;
          updateTrCharCount();
        }
      }
    };
    rec.onerror = () => {
      stopTranslateVoice(true);
      if (statusEl) statusEl.textContent = ko ? "⚠️ 음성이 인식되지 않았습니다. 다시 눌러주세요." : "⚠️ Không nhận được giọng nói.";
    };
    rec.onend = () => {
      const spoken = (latestShown || ($("trInput") ? $("trInput").value : "") || finalStr).trim();
      stopTranslateVoice(true);
      if (spoken) {
        if (statusEl) statusEl.textContent = ko ? "✅ 통역 완료! 바로 읽어드립니다." : "✅ Đã dịch xong! Đang phát âm...";
        runFullTranslate(spoken, autoSpeakOut);
      } else if (statusEl) {
        statusEl.textContent = "";
      }
    };
    try { rec.start(); } catch (_) { stopTranslateVoice(true); }
  }

  function applyV10Labels() {
    const ko = isKoUi();
    if ($("btnOpenDictMobile")) $("btnOpenDictMobile").textContent = ko ? "🌐 번역" : "🌐 Dịch";
    if ($("btnToggleBackup")) {
      $("btnToggleBackup").textContent = ko ? "💾 백업" : "💾 Sao lưu";
      $("btnToggleBackup").title = ko ? "데이터 백업/복원" : "Sao lưu & Khôi phục dữ liệu";
    }
    if ($("btnTrSwap")) $("btnTrSwap").title = ko ? "언어 맞바꾸기 (⇄)" : "Đổi chiều ngôn ngữ (⇄)";
    if ($("btnTrPaste")) $("btnTrPaste").title = ko ? "붙여넣기" : "Dán";
    if ($("btnTrClear")) $("btnTrClear").title = ko ? "지우기" : "Xóa";
    if ($("trEngineTag") && !trState.lastDst) $("trEngineTag").textContent = ko ? "💰 0원 실시간" : "💰 0đ · Trực tiếp";
    if ($("trNaverLink")) $("trNaverLink").textContent = ko ? "📖 네이버" : "📖 Từ điển Naver";
    if ($("btnTrVoiceKo")) {
      const st = $("btnTrVoiceKo").querySelector("strong");
      const sm = $("btnTrVoiceKo").querySelector("small");
      if (st) st.textContent = ko ? "🇰🇷 한국어로 말하기" : "🇰🇷 Nói tiếng Hàn";
      if (sm) sm.textContent = ko ? "→ 🇻🇳 베트남어 통역·재생" : "→ 🇻🇳 Dịch & đọc tiếng Việt";
    }
    if ($("btnTrVoiceVi")) {
      const st = $("btnTrVoiceVi").querySelector("strong");
      const sm = $("btnTrVoiceVi").querySelector("small");
      if (st) st.textContent = ko ? "🇻🇳 베트남어로 말하기" : "🇻🇳 Nói tiếng Việt";
      if (sm) sm.textContent = ko ? "→ 🇰🇷 한국어 통역·재생" : "→ 🇰🇷 Dịch & đọc tiếng Hàn";
    }
    if (!trState.lastSrc) {
      trState.sl = ko ? "ko" : "vi";
      trState.tl = ko ? "vi" : "ko";
    }
    if ($("btnTrOpenDict")) $("btnTrOpenDict").textContent = ko ? "🔍 사전 모달" : "🔍 Từ điển";
    if ($("trInput")) {
      $("trInput").placeholder = ko
        ? "번역할 한국어나 베트남어를 입력하세요... (입력하면 자동 번역!)"
        : "Nhập tiếng Việt hoặc tiếng Hàn để dịch ngay lập tức...";
    }
    if ($("btnTrMicSrc")) $("btnTrMicSrc").textContent = ko ? "🎤 음성입력" : "🎤 Nói";
    if ($("btnTrSpeakSrc")) $("btnTrSpeakSrc").textContent = ko ? "🔊 원문" : "🔊 Gốc";
    if ($("btnTrRun")) $("btnTrRun").textContent = ko ? "🌐 번역하기" : "🌐 Dịch ngay";
    if ($("btnTrSpeakDst")) $("btnTrSpeakDst").textContent = ko ? "🔊 듣기" : "🔊 Nghe";
    if ($("btnTrSpeakSlow")) $("btnTrSpeakSlow").textContent = ko ? "🐢 천천히" : "🐢 Chậm";
    if ($("btnTrCopy")) $("btnTrCopy").textContent = ko ? "📋 복사" : "📋 Chép";
    if ($("btnTrSaveVault") && !String($("btnTrSaveVault").textContent || "").includes("✅")) {
      $("btnTrSaveVault").textContent = ko ? "🔁 복습장 저장" : "🔁 Lưu ôn tập";
    }
    if ($("trConvoTitle")) {
      $("trConvoTitle").textContent = ko
        ? "🎙️ 원터치 실시간 음성 통역 (말하면 번역 후 바로 읽어줌!)"
        : "🎙️ Phiên dịch giọng nói trực tiếp (Nói là dịch & đọc ngay!)";
    }
    if ($("trPresetsLabel")) $("trPresetsLabel").textContent = ko ? "⚡ 빠른 테스트 · 실전 문장" : "⚡ Câu thực tế thử nhanh";
    if ($("trHistoryTitle")) $("trHistoryTitle").textContent = ko ? "🕘 최근 번역 기록" : "🕘 Lịch sử dịch gần đây";
    if ($("btnTrClearHistory")) $("btnTrClearHistory").textContent = ko ? "기록 지우기" : "Xóa lịch sử";
    if (!trState.lastDst && $("trOutputText")) {
      $("trOutputText").textContent = ko ? "여기에 번역 결과가 실시간으로 표시됩니다." : "Kết quả dịch trực tiếp sẽ hiển thị tại đây.";
    }
    updateTrLangUi();
    renderTrQuickChips();
    renderTrHistory();
  }

  function bindV10TranslateEvents() {
    // Collapsible Backup Bar for ultra-clean desktop dashboard
    if ($("btnToggleBackup") && $("backupBarWrap")) {
      $("btnToggleBackup").addEventListener("click", () => {
        const wrap = $("backupBarWrap");
        const isCollapsed = wrap.classList.toggle("collapsed-v10");
        $("btnToggleBackup").setAttribute("aria-expanded", String(!isCollapsed));
        $("btnToggleBackup").classList.toggle("active", !isCollapsed);
      });
    }

    if ($("btnTrOpenDict")) {
      $("btnTrOpenDict").addEventListener("click", () => openDictModal($("trInput") ? $("trInput").value.trim() : ""));
    }

    if ($("btnTrAutoDetect")) {
      $("btnTrAutoDetect").addEventListener("click", () => {
        trState.autoDetect = !trState.autoDetect;
        updateTrLangUi();
      });
    }

    const swapLangs = () => {
      const prevSl = trState.sl;
      trState.sl = trState.tl;
      trState.tl = prevSl;
      trState.autoDetect = false;
      updateTrLangUi();
      if (trState.lastDst && $("trInput")) {
        $("trInput").value = trState.lastDst;
        updateTrCharCount();
        runFullTranslate(trState.lastDst, false);
      }
    };
    if ($("btnTrSwap")) $("btnTrSwap").addEventListener("click", swapLangs);
    if ($("trSrcLangBtn")) $("trSrcLangBtn").addEventListener("click", swapLangs);
    if ($("trDstLangBtn")) $("trDstLangBtn").addEventListener("click", swapLangs);

    if ($("trInput")) {
      $("trInput").addEventListener("input", () => {
        updateTrCharCount();
        clearTimeout(trState.debounceTimer);
        const val = $("trInput").value;
        if (!val.trim()) {
          runFullTranslate("", false);
          return;
        }
        const autoSpeak = Boolean(trState.iosAutoSpeakPending);
        const waitMs = autoSpeak ? 950 : 480;
        trState.debounceTimer = setTimeout(() => {
          if (autoSpeak) {
            trState.iosAutoSpeakPending = false;
            if ($("trVoiceStatus")) $("trVoiceStatus").textContent = isKoUi() ? "✅ 아이폰 받아쓰기 완료! 번역 후 바로 읽어드립니다." : "✅ Đã nhận giọng nói iPhone! Đang dịch & phát âm...";
          }
          runFullTranslate(val, autoSpeak);
        }, waitMs);
      });
      $("trInput").addEventListener("keydown", (e) => {
        if ((e.ctrlKey || e.metaKey) && e.key === "Enter") {
          e.preventDefault();
          clearTimeout(trState.debounceTimer);
          runFullTranslate($("trInput").value, false);
        }
      });
    }

    if ($("btnTrRun")) {
      $("btnTrRun").addEventListener("click", () => {
        clearTimeout(trState.debounceTimer);
        runFullTranslate($("trInput") ? $("trInput").value : "", false);
      });
    }

    if ($("btnTrClear")) {
      $("btnTrClear").addEventListener("click", () => {
        clearTimeout(trState.debounceTimer);
        if ($("trInput")) {
          $("trInput").value = "";
          $("trInput").focus();
        }
        updateTrCharCount();
        runFullTranslate("", false);
      });
    }

    if ($("btnTrPaste")) {
      $("btnTrPaste").addEventListener("click", async () => {
        try {
          const clip = await navigator.clipboard.readText();
          if (clip && $("trInput")) {
            $("trInput").value = clip.slice(0, 500);
            updateTrCharCount();
            runFullTranslate($("trInput").value, false);
          }
        } catch (_) {
          if ($("trInput")) $("trInput").focus();
        }
      });
    }

    if ($("btnTrMicSrc")) $("btnTrMicSrc").addEventListener("click", () => startTranslateVoice(trState.sl, false));
    if ($("btnTrVoiceKo")) $("btnTrVoiceKo").addEventListener("click", () => startTranslateVoice("ko", true));
    if ($("btnTrVoiceVi")) $("btnTrVoiceVi").addEventListener("click", () => startTranslateVoice("vi", true));

    if ($("btnTrSpeakSrc")) {
      $("btnTrSpeakSrc").addEventListener("click", () => {
        const txt = $("trInput") ? $("trInput").value.trim() : "";
        if (txt) speakViaBrowserTTS(txt, trState.sl, false);
      });
    }
    if ($("btnTrSpeakDst")) {
      $("btnTrSpeakDst").addEventListener("click", () => {
        if (trState.lastDst) speakViaBrowserTTS(trState.lastDst, trState.lastTl, false);
      });
    }
    if ($("btnTrSpeakSlow")) {
      $("btnTrSpeakSlow").addEventListener("click", () => {
        if (trState.lastDst) speakViaBrowserTTS(trState.lastDst, trState.lastTl, true);
      });
    }
    if ($("btnTrCopy")) {
      $("btnTrCopy").addEventListener("click", async () => {
        if (!trState.lastDst) return;
        try {
          await navigator.clipboard.writeText(trState.lastDst);
          const btn = $("btnTrCopy");
          const prev = btn.textContent;
          btn.textContent = isKoUi() ? "✅ 복사됨!" : "✅ Đã chép!";
          setTimeout(() => { btn.textContent = prev; }, 1600);
        } catch (_) {}
      });
    }
    if ($("btnTrSaveVault")) {
      $("btnTrSaveVault").addEventListener("click", (e) => {
        if (!trState.lastSrc || !trState.lastDst) return;
        const koTxt = trState.lastSl === "ko" ? trState.lastSrc : trState.lastDst;
        const viTxt = trState.lastSl === "vi" ? trState.lastSrc : trState.lastDst;
        saveDictWordToVault(koTxt, viTxt, trState.lastPron, e.currentTarget);
      });
    }
    if ($("btnTrClearHistory")) {
      $("btnTrClearHistory").addEventListener("click", () => {
        try { localStorage.removeItem(TR_HISTORY_KEY); } catch (_) {}
        renderTrHistory();
      });
    }

    applyV10Labels();
  }

  function bindV95Events() {
    if ($("btnCycleDailyGoal")) {
      $("btnCycleDailyGoal").addEventListener("click", cycleDailyGoal);
    }
    if ($("btnCommuteStart")) {
      $("btnCommuteStart").addEventListener("click", startCommuteLoop);
    }
    if ($("btnCommuteStop")) {
      $("btnCommuteStop").addEventListener("click", stopSequence);
    }
    if ($("btnExportBackup")) {
      $("btnExportBackup").addEventListener("click", exportBackupJson);
    }
    if ($("btnImportBackup") && $("backupFileInput")) {
      $("btnImportBackup").addEventListener("click", () => {
        $("backupFileInput").value = "";
        $("backupFileInput").click();
      });
      $("backupFileInput").addEventListener("change", (e) => {
        const file = e.target.files && e.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = () => importBackupJsonText(String(reader.result || ""));
        reader.onerror = () => setBackupFeedback(
          isKoUi() ? "⚠️ 파일을 불러오지 못했어요." : "⚠️ Không thể mở file.",
          true
        );
        reader.readAsText(file, "utf-8");
      });
    }
  }

  function init() {
    loadLocalStorage();
    loadStreakState();
    applyStaticLabels();
    bindEvents();
    bindDictEvents();
    bindV95Events();
    bindV10TranslateEvents();
    refreshLevelItems();
    renderAll();
  }

  // v10.6 Mobile stability guards: prevent silent crashes & release mic cleanly on app switch
  window.addEventListener("unhandledrejection", (ev) => {
    try { ev.preventDefault(); } catch (_) {}
  });
  document.addEventListener("visibilitychange", () => {
    if (document.hidden && trState.mediaRec && trState.mediaRec.state === "recording") {
      stopTranslateVoice(true);
    }
  });

  document.addEventListener("DOMContentLoaded", init);

  // ============================================================================
  // v11.0: WORD-BY-WORD BREAKDOWN + 6-TONE COLOR ANALYZER + SUBJECT SWAPPER
  //        + HANOI HANGUL PRONUNCIATION ENGINE + A<->B MINI STORY LINKER
  // ============================================================================
  const VI_TONE_META = {
    ngang: { id: "ngang", labelKo: "평",     labelVi: "ngang", mark: "—",  cls: "t-ngang" },
    huyen: { id: "huyen", labelKo: "↘하강",  labelVi: "huyền", mark: "↘",  cls: "t-huyen" },
    sac:   { id: "sac",   labelKo: "↗상승",  labelVi: "sắc",   mark: "↗",  cls: "t-sac" },
    hoi:   { id: "hoi",   labelKo: "↘↗물음", labelVi: "hỏi",   mark: "↘↗", cls: "t-hoi" },
    nga:   { id: "nga",   labelKo: "~↗물결", labelVi: "ngã",   mark: "~↗", cls: "t-nga" },
    nang:  { id: "nang",  labelKo: "↓점",    labelVi: "nặng",  mark: "↓.", cls: "t-nang" },
  };

  function detectViTone(word) {
    const nfd = String(word || "").normalize("NFD");
    if (/\u0300/.test(nfd)) return VI_TONE_META.huyen;
    if (/\u0301/.test(nfd)) return VI_TONE_META.sac;
    if (/\u0309/.test(nfd)) return VI_TONE_META.hoi;
    if (/\u0303/.test(nfd)) return VI_TONE_META.nga;
    if (/\u0323/.test(nfd)) return VI_TONE_META.nang;
    return VI_TONE_META.ngang;
  }

  function stripToneOnly(word) {
    return String(word || "")
      .normalize("NFD")
      .replace(/[\u0300\u0301\u0309\u0303\u0323]/g, "")
      .normalize("NFC")
      .toLowerCase();
  }

  // Authentic Northern Hanoi Syllable -> Hangul Pronunciation Engine (Fixes trên -> 첸!)
  const HANOI_EXACT_SYL = {
    "trên": "첸", "tren": "첸", "dưới": "즈어이", "duoi": "즈어이", "ở": "어",
    "bạn": "반", "thật": "텃", "thông": "통", "minh": "밍", "tôi": "또이", "mình": "밍",
    "anh": "아잉", "chị": "찌", "em": "엠", "con": "꼰", "bé": "베", "bố": "보", "mẹ": "메",
    "chúng": "쭝", "xin": "신", "chào": "짜오", "cảm": "깜", "ơn": "언", "lỗi": "로이",
    "không": "콩", "có": "꼬", "là": "라", "và": "바", "của": "꾸어", "cho": "쪼",
    "rất": "젓", "quá": "꽈", "lắm": "람", "vui": "부이", "đẹp": "뎁", "ngon": "응온",
    "tốt": "똣", "bụng": "붕", "giỏi": "조이", "thích": "틱", "muốn": "무온", "ăn": "안",
    "uống": "우옹", "đi": "디", "về": "베", "đến": "덴", "lên": "렌", "xuống": "쑤옹",
    "trong": "쫑", "ngoài": "응오아이", "trước": "츠억", "sau": "싸우", "trái": "짜이", "phải": "파이",
    "giữa": "즈어", "cạnh": "까잉", "bên": "벤", "bàn": "반", "ghế": "게", "nhà": "냐",
    "hôm": "홈", "nay": "나이", "mai": "마이", "qua": "꽈", "đây": "더이", "kia": "끼어",
    "đâu": "더우", "gì": "지", "nào": "나오", "mấy": "머이", "bao": "바오", "nhiêu": "니에우",
    "tiền": "띠엔", "vâng": "벙", "ạ": "아", "nhé": "녜", "được": "드억", "rồi": "조이",
    "này": "나이", "đó": "도", "ấy": "어이", "cũng": "꿍", "đang": "당", "đã": "다", "sẽ": "세",
    "người": "응으어이", "việt": "비엣", "nam": "남", "hàn": "한", "quốc": "꾸옥", "hà": "하", "nội": "노이",
    "tên": "뗀", "tuổi": "뚜오이", "nước": "느억", "quả": "꽈", "bóng": "봉", "cốc": "꼭", "bát": "밧",
    "phở": "퍼", "bò": "보", "cà": "까", "phê": "페", "trà": "짜", "đá": "다", "sữa": "쓰어",
    "làm": "람", "học": "혹", "việc": "비엑", "chơi": "쩌이", "ngủ": "응우", "xem": "셈", "nghe": "응에", "nói": "노이",
  };

  function viSyllableToHanoiHangul(rawSyl) {
    const clean = String(rawSyl || "").replace(/[.,!?;:"'()\[\]]/g, "").trim();
    if (!clean) return "";
    const low = clean.toLowerCase();
    if (HANOI_EXACT_SYL[low]) return HANOI_EXACT_SYL[low];
    const base = stripToneOnly(low);
    if (HANOI_EXACT_SYL[base]) return HANOI_EXACT_SYL[base];

    // Rule-based Northern Hanoi approximation for unknown syllables
    let s = base;
    let onset = "";
    const onsetRules = [
      ["ngh", "응"], ["ng", "응"], ["nh", "냐_"], ["tr", "ㅊ"], ["ch", "ㅉ"],
      ["th", "ㅌ"], ["ph", "ㅍ"], ["kh", "ㅋ"], ["gh", "ㄱ"], ["gi", "ㅈ"],
      ["qu", "꾸"], ["đ", "ㄷ"], ["d", "ㅈ"], ["r", "ㅈ"], ["v", "ㅂ"],
      ["s", "ㅅ"], ["x", "ㅅ"], ["b", "ㅂ"], ["c", "ㄲ"], ["k", "ㄲ"],
      ["g", "ㄱ"], ["h", "ㅎ"], ["l", "ㄹ"], ["m", "ㅁ"], ["n", "ㄴ"],
      ["p", "ㅃ"], ["t", "ㄸ"],
    ];
    for (const [pat, rep] of onsetRules) {
      if (s.startsWith(pat)) {
        onset = rep;
        s = s.slice(pat.length);
        break;
      }
    }
    const rimeMap = {
      "ên": "엔", "êm": "엠", "ết": "엣", "ếp": "엡", "ênh": "에잉", "êch": "엑", "êu": "에우", "ê": "에",
      "en": "엔", "em": "엠", "et": "엣", "ep": "엡", "eo": "에오", "e": "에",
      "ân": "언", "âm": "엄", "ât": "엇", "âp": "업", "âng": "응", "ây": "어이", "âu": "어우", "â": "어",
      "ăn": "안", "ăm": "암", "ăt": "앗", "ăp": "압", "ăng": "앙", "ăc": "악",
      "an": "안", "am": "암", "at": "앗", "ap": "압", "ang": "앙", "ac": "악", "anh": "아잉", "ach": "아익", "ai": "아이", "ay": "아이", "ao": "아오", "au": "아우", "a": "아",
      "ôn": "온", "ôm": "옴", "ôt": "옷", "ôp": "옵", "ông": "옹", "ôc": "옥", "ôi": "오이", "ô": "오",
      "ơn": "언", "ơm": "엄", "ơt": "엇", "ơp": "업", "ơi": "어이", "ơ": "어",
      "on": "온", "om": "옴", "ot": "옷", "op": "옵", "ong": "옹", "oc": "옥", "oi": "오이", "o": "오",
      "ương": "으엉", "ươc": "으억", "ươn": "으언", "ươm": "으엄", "ươt": "으엇", "ươi": "으어이", "ươu": "으어우", "ưa": "으어",
      "ưng": "응", "ưc": "윽", "ưn": "은", "ưt": "읏", "ưi": "으이", "ưu": "으우", "ư": "으",
      "uông": "우옹", "uôc": "우옥", "uôn": "우온", "uôt": "우옷", "uôi": "우오이", "ua": "우어",
      "ung": "웅", "uc": "욱", "un": "운", "um": "움", "ut": "웃", "up": "웁", "ui": "우이", "uy": "위", "u": "우",
      "iên": "이엔", "iêm": "이엠", "iêt": "이엣", "iêp": "이엡", "iêng": "이엥", "iêc": "이엑", "iêu": "이에우", "ia": "이어",
      "inh": "잉", "ich": "익", "in": "인", "im": "임", "it": "잇", "ip": "입", "iu": "이우", "i": "이", "y": "이",
      "oa": "오아", "oan": "오안", "oat": "오앗", "oai": "오아이", "oang": "오앙", "oe": "오에", "uyên": "우옌", "uyêt": "우옛",
    };
    const rime = rimeMap[s];
    if (!rime) return clean;
    if (!onset) return rime;
    if (onset === "응" || onset === "꾸") return onset + rime;
    if (onset === "냐_") return "니" + rime;

    // Combine single Korean Jamo initial + first Hangul syllable of rime when vowel starts with ㅇ
    const CHO = ["ㄱ","ㄲ","ㄴ","ㄷ","ㄸ","ㄹ","ㅁ","ㅂ","ㅃ","ㅅ","ㅆ","ㅇ","ㅈ","ㅉ","ㅊ","ㅋ","ㅌ","ㅍ","ㅎ"];
    const ci = CHO.indexOf(onset);
    const firstCode = rime.charCodeAt(0);
    if (ci !== -1 && firstCode >= 0xAC00 && firstCode <= 0xD7A3) {
      const sylIdx = firstCode - 0xAC00;
      const origCho = Math.floor(sylIdx / 588);
      if (origCho === 11) { // 'ㅇ'
        const merged = String.fromCharCode(0xAC00 + ci * 588 + (sylIdx % 588));
        return merged + rime.slice(1);
      }
    }
    return onset + rime;
  }

  function viPhraseToHanoiHangul(phrase) {
    return String(phrase || "")
      .split(/\s+/)
      .map((w) => viSyllableToHanoiHangul(w))
      .filter(Boolean)
      .join(" ");
  }

  // Comprehensive Built-in Core Vietnamese -> Korean Word & Phrase Glossary
  const VI_CORE_GLOSSARY = {
    // Pronouns / Subjects
    "tôi": "저 / 나", "mình": "나 / 우리", "em": "저 / 동생", "anh": "오빠 / 형 / 당신(남)",
    "chị": "언니 / 누나 / 당신(여)", "bạn": "당신 / 너 / 친구", "con": "아이 / 저(부모께)",
    "bé": "아기 / 아이", "chúng tôi": "저희(듣는이 제외)", "chúng ta": "우리(모두)", "chúng mình": "우리들",
    "bố": "아빠", "mẹ": "엄마", "ông": "할아버지", "bà": "할머니", "cô": "선생님(여)/고모", "thầy": "선생님(남)",
    "gia đình": "가족", "bạn bè": "친구들", "đồng nghiệp": "동료", "bác sĩ": "의사", "khách": "손님", "nhân viên": "직원",
    // Greetings & Politeness
    "xin chào": "안녕하세요", "chào": "안녕(인사)", "cảm ơn": "감사합니다", "xin lỗi": "죄송합니다",
    "tạm biệt": "안녕히 가세요", "không có gì": "천만에요", "vâng": "네(정중)", "vâng ạ": "네(공손)",
    "ạ": "(존댓말 어미)", "nhé": "~해요(부드럽게)", "ơi": "~야 / 저기요", "rất vui": "매우 기쁘다",
    "được gặp": "만나게 되어", "gặp": "만나다", "gặp lại": "다시 만나다",
    // Modifiers & Adjectives (including 형님's exact example!)
    "thật": "정말 / 진짜", "rất": "매우 / 아주", "quá": "너무 / 정말", "lắm": "매우 / 많이",
    "thông minh": "똑똑하다", "giỏi": "잘하다 / 훌륭하다", "tốt bụng": "친절하다 / 착하다",
    "tốt": "좋다", "đẹp": "예쁘다 / 아름답다", "xinh": "귀엽다 / 예쁘다", "ngon": "맛있다",
    "vui": "기쁘다 / 즐겁다", "buồn": "슬프다", "mệt": "피곤하다", "khỏe": "건강하다",
    "nóng": "덥다 / 뜨겁다", "lạnh": "춥다 / 차갑다", "ấm": "따뜻하다", "mát": "시원하다",
    "ngọt": "달콤하다", "cay": "맵다", "mặn": "짜다", "chua": "시다",
    "lớn": "크다", "to": "크다", "nhỏ": "작다", "nhanh": "빠르다", "chậm": "느리다",
    "mới": "새롭다", "cũ": "오래되다", "sạch": "깨끗하다", "bẩn": "더럽다",
    "nặng": "무겁다", "nhẹ": "가볍다", "đúng": "맞다 / 정확하다", "sai": "틀리다",
    "dễ": "쉽다", "khó": "어렵다", "rẻ": "싸다", "đắt": "비싸다", "tuyệt vời": "최고다 / 훌륭하다",
    "hạnh phúc": "행복하다", "an toàn": "안전하다", "quan trọng": "중요하다", "cẩn thận": "조심하다",
    "kỹ": "꼼꼼하다", "rõ ràng": "분명하다", "nổi tiếng": "유명하다", "thoải mái": "편안하다",
    // Position & Direction (including 형님's exact 'ở trên' example!)
    "ở": "~에 (있다)", "trên": "위", "dưới": "아래", "ở trên": "위에", "ở dưới": "아래에",
    "trong": "안 / 속", "ngoài": "밖", "bên trong": "안쪽", "bên ngoài": "바깥쪽",
    "trước": "앞 / 전", "sau": "뒤 / 후", "phía trước": "앞쪽", "phía sau": "뒤쪽",
    "trái": "왼쪽", "phải": "오른쪽", "bên trái": "왼쪽", "bên phải": "오른쪽",
    "giữa": "가운데", "ở giữa": "가운데에", "cạnh": "옆", "bên cạnh": "옆에",
    "đây": "여기", "kia": "저기", "đó": "거기", "đâu": "어디", "ở đây": "여기에", "ở đâu": "어디에",
    // Verbs
    "là": "~이다", "có": "있다 / 가지다", "không": "아니다 / 안 / ~나요?", "không có": "없다",
    "muốn": "원하다 / ~하고 싶다", "thích": "좋아하다", "yêu": "사랑하다", "cần": "필요하다",
    "biết": "알다", "hiểu": "이해하다", "nhớ": "기억하다 / 그립다", "quên": "잊다",
    "ăn": "먹다", "uống": "마시다", "ngủ": "자다", "dậy": "일어나다",
    "đi": "가다", "đến": "오다 / 도착하다", "về": "돌아가다", "lên": "올라가다", "xuống": "내려가다",
    "làm": "하다 / 일하다", "học": "배우다 / 공부하다", "chơi": "놀다", "đọc": "읽다", "viết": "쓰다",
    "nói": "말하다", "nghe": "듣다", "xem": "보다", "nhìn": "바라보다", "thấy": "보이다 / 느끼다",
    "mua": "사다", "bán": "팔다", "gọi": "부르다 / 주문하다", "đặt": "주문하다 / 놓다",
    "cho": "주다 / ~을 위해", "giúp": "돕다", "mời": "권하다 / 초대하다", "hỏi": "묻다", "trả lời": "대답하다",
    "chờ": "기다리다", "đợi": "기다리다", "tìm": "찾다", "mang": "가져오다 / 챙기다", "dùng": "사용하다",
    "kiểm tra": "확인/검사하다", "sửa": "고치다 / 수정하다", "gửi": "보내다", "nhận": "받다",
    "báo cáo": "보고하다", "chuẩn bị": "준비하다", "thanh toán": "결제하다", "rửa": "씻다",
    "ngồi": "앉다", "đứng": "서다", "chạy": "달리다", "nhảy": "점프하다", "cười": "웃다", "khóc": "울다",
    // Grammar & Connectors & Tense
    "và": "그리고 / ~와", "nhưng": "하지만", "vì": "왜냐하면", "nên": "그래서", "nếu": "만약",
    "cũng": "~도 / 역시", "vẫn": "여전히", "đang": "~하는 중(진행)", "đã": "이미(과거)", "sẽ": "~할 것이다(미래)",
    "rồi": "이미 / ~했다", "chưa": "아직(안 함)", "được": "~할 수 있다 / 되다", "phải": "~해야 한다",
    "của": "~의", "với": "~와 함께", "cho tôi": "저에게 주세요", "bằng": "~으로(수단)",
    "từ": "~부터", "một": "하나(1)", "hai": "둘(2)", "ba": "셋(3)", "bốn": "넷(4)", "năm": "다섯(5)/년",
    "nhiều": "많다", "ít": "적다", "một chút": "조금", "cùng": "함께", "ngay": "바로 / 즉시",
    "gì": "무엇", "nào": "어느 / 어떤", "ai": "누구", "mấy": "몇", "bao nhiêu": "얼마 / 몇", "tại sao": "왜", "thế nào": "어떻게",
    // Time & Everyday Nouns
    "hôm nay": "오늘", "hôm qua": "어제", "ngày mai": "내일", "bây giờ": "지금",
    "buổi sáng": "아침/오전", "buổi trưa": "점심", "buổi chiều": "오후", "buổi tối": "저녁/밤",
    "ngày": "날 / 일", "tuần": "주", "tháng": "달 / 월", "giờ": "시 / 시간", "phút": "분",
    "tên": "이름", "tuổi": "나이", "nhà": "집", "trường": "학교", "công ty": "회사", "bệnh viện": "병원",
    "bàn": "책상 / 테이블", "ghế": "의자", "cửa": "문", "phòng": "방", "giường": "침대",
    "sách": "책", "vở": "공책", "bút": "펜", "cặp": "가방", "điện thoại": "전화기", "máy tính": "컴퓨터",
    "quả bóng": "공", "quả": "과일(분류사)", "táo": "사과", "xoài": "망고", "dâu tây": "딸기",
    "cơm": "밥", "phở": "쌀국수", "bò": "소고기", "gà": "닭고기", "cá": "생선", "bánh": "빵/과자",
    "nước": "물 / 나라", "cà phê": "커피", "trà": "차", "đá": "얼음", "sữa": "우유", "kem": "아이스크림",
    "tiền": "돈", "cốc": "컵 / 잔", "bát": "그릇", "món": "요리 / 메뉴", "bữa ăn": "식사",
    "thời tiết": "날씨", "trời": "하늘 / 날씨", "nắng": "맑음/햇볕", "mưa": "비", "ô": "우산",
    "thuốc": "약", "sốt": "열(발열)", "ho": "기침", "đau": "아프다", "đau bụng": "배가 아프다",
    "tài liệu": "자료", "họp": "회의", "hàng": "상품/물건", "lỗi": "오류/불량", "địa chỉ": "주소",
    "hà nội": "하노이", "việt nam": "베트남", "hàn quốc": "한국", "tiếng việt": "베트남어", "tiếng hàn": "한국어",
  };

  let autoViGlossaryBuilt = false;
  const AUTO_VI_GLOSSARY = Object.assign({}, VI_CORE_GLOSSARY);
  const LIVE_WORD_MEANING_CACHE = {};

  function buildAutoViGlossary() {
    if (autoViGlossaryBuilt) return;
    autoViGlossaryBuilt = true;
    const all = (window.KR_VN_DATA && window.KR_VN_DATA.items) || [];
    all.forEach((it) => {
      if (!it || !it.vi || !it.ko) return;
      const viClean = it.vi.split("/")[0].replace(/[.,!?;:()]/g, "").trim().toLowerCase();
      const words = viClean.split(/\s+/).filter(Boolean);
      if (words.length >= 1 && words.length <= 2 && !AUTO_VI_GLOSSARY[viClean]) {
        const koClean = it.ko.split("/")[0].replace(/[.,!?]/g, "").trim();
        if (koClean.length <= 16) AUTO_VI_GLOSSARY[viClean] = koClean;
      }
    });
  }

  function tokenizeViWithMeanings(viText) {
    buildAutoViGlossary();
    const cleaned = String(viText || "").replace(/\s*\/\s*/g, " / ").trim();
    const rawTokens = cleaned.split(/\s+/).filter(Boolean);
    const out = [];
    let i = 0;

    while (i < rawTokens.length) {
      const tok = rawTokens[i];
      if (tok === "/" || tok === "—" || tok === "-") {
        i += 1;
        continue;
      }
      const clean1 = tok.replace(/^[.,!?;:"'()\[\]]+|[.,!?;:"'()\[\]]+$/g, "");
      if (!clean1) { i += 1; continue; }

      // Try 2-word compound match first (e.g., "thông minh", "ở trên", "xin chào", "cảm ơn")
      let matched = null;
      if (i + 1 < rawTokens.length) {
        const clean2 = rawTokens[i + 1].replace(/^[.,!?;:"'()\[\]]+|[.,!?;:"'()\[\]]+$/g, "");
        if (clean2) {
          const biKey = `${clean1} ${clean2}`.toLowerCase();
          if (AUTO_VI_GLOSSARY[biKey]) {
            matched = {
              vi: `${clean1} ${clean2}`,
              meaning: AUTO_VI_GLOSSARY[biKey],
              tone: detectViTone(clean2),
              tones: [detectViTone(clean1), detectViTone(clean2)],
              pron: `${viSyllableToHanoiHangul(clean1)} ${viSyllableToHanoiHangul(clean2)}`,
            };
            i += 2;
          }
        }
      }

      if (!matched) {
        const key1 = clean1.toLowerCase();
        const mean1 = AUTO_VI_GLOSSARY[key1] || LIVE_WORD_MEANING_CACHE[key1] || "";
        matched = {
          vi: clean1,
          meaning: mean1,
          tone: detectViTone(clean1),
          tones: [detectViTone(clean1)],
          pron: viSyllableToHanoiHangul(clean1),
        };
        i += 1;
      }
      out.push(matched);
    }
    return out;
  }

  async function lookupSingleViWordMeaning(word) {
    const key = String(word || "").trim().toLowerCase();
    if (!key) return "";
    if (AUTO_VI_GLOSSARY[key]) return AUTO_VI_GLOSSARY[key];
    if (LIVE_WORD_MEANING_CACHE[key]) return LIVE_WORD_MEANING_CACHE[key];
    try {
      const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=vi&tl=ko&dt=t&q=${encodeURIComponent(word)}`;
      const resp = await fetch(url);
      if (resp.ok) {
        const data = await resp.json();
        const tr = Array.isArray(data) && Array.isArray(data[0]) ? data[0].map((x) => x[0]).join("").trim() : "";
        if (tr) {
          LIVE_WORD_MEANING_CACHE[key] = tr;
          return tr;
        }
      }
    } catch (_e) { /* ignore offline */ }
    return "";
  }

  function renderWordBreakdownInto(viText, containerEl) {
    if (!containerEl) return;
    containerEl.innerHTML = "";
    const tokens = tokenizeViWithMeanings(viText);
    if (!tokens.length) return;

    tokens.forEach((tok) => {
      const chip = document.createElement("button");
      chip.type = "button";
      chip.className = `wb-chip ${tok.tone.cls}`;
      const toneBadges = tok.tones
        .map((tm) => `<span class="wb-tone-pill ${tm.cls}">${tm.labelKo}</span>`)
        .join("");
      chip.innerHTML = `
        <span class="wb-vi">${escapeHtmlDict(tok.vi)}</span>
        <span class="wb-tones-row">${toneBadges}</span>
        <span class="wb-pron">[${escapeHtmlDict(tok.pron)}]</span>
        <span class="wb-mean">${escapeHtmlDict(tok.meaning || "톡! 뜻 보기")}</span>
      `;
      chip.addEventListener("click", async () => {
        chip.classList.add("playing");
        setTimeout(() => chip.classList.remove("playing"), 650);
        speakViaBrowserTTS(tok.vi, "vi", false);
        if (!tok.meaning) {
          const meanEl = chip.querySelector(".wb-mean");
          if (meanEl) meanEl.textContent = "뜻 찾는 중...";
          const fetched = await lookupSingleViWordMeaning(tok.vi);
          tok.meaning = fetched || "단어";
          if (meanEl) meanEl.textContent = tok.meaning;
        }
      });
      containerEl.appendChild(chip);
    });
  }

  // ---- Smart Context-Aware Subject & Greeting Swapper Engine (v11.1) ----
  // 1) Greeting / Politeness items -> Natural Vietnamese addressee swaps (Chào anh / Chào chị / Em chào anh ạ!)
  // 2) Real Subject sentences -> Clean pronoun swaps with natural Korean meanings
  // 3) Plain nouns/positions/exclamations without a subject (e.g. "Ở trên", "Quả táo") -> cleanly hidden!
  const GREETING_SWAP_PRESETS = [
    {
      test: /^(xin\s+chào|chào\s+bạn|chào\b)/i,
      title: "🔄 상대방 호칭에 맞춰 인사해 봐요!",
      hint: "베트남어는 상대 나이에 따라 인사 호칭이 달라져요",
      options: [
        { id: "orig",     label: "원래 표현",      vi: "",                 ko: "" },
        { id: "g_anh",    label: "Chào anh(남·위)", vi: "Chào anh!",        ko: "안녕하세요! (오빠·형·남성 선배께)" },
        { id: "g_chi",    label: "Chào chị(여·위)", vi: "Chào chị!",        ko: "안녕하세요! (언니·누나·여성 선배께)" },
        { id: "g_em",     label: "Chào em(아래)",   vi: "Chào em!",         ko: "안녕! (동생·후배·직원에게)" },
        { id: "g_ban",    label: "Chào bạn(친구)",  vi: "Chào bạn!",        ko: "안녕! (동갑·친구에게)" },
        { id: "g_polite", label: "Em chào anh ạ",  vi: "Em chào anh ạ!",   ko: "안녕하십니까! (직장 상사·선배께 정중히)" },
        { id: "g_kid",    label: "Con chào bố mẹ", vi: "Con chào bố mẹ ạ!",ko: "엄마 아빠, 안녕하세요! (아이가 부모께)" },
      ],
    },
    {
      test: /^(cảm\s+ơn|con\s+cảm\s+ơn|em\s+cảm\s+ơn)/i,
      title: "🔄 상대방 호칭에 맞춰 감사해 봐요!",
      hint: "누구에게 고마워하는지에 따라 뒤에 호칭을 붙여요",
      options: [
        { id: "orig",     label: "원래 표현",        vi: "",                 ko: "" },
        { id: "t_anh",    label: "Cảm ơn anh",      vi: "Cảm ơn anh!",      ko: "감사합니다! (오빠·형·남성께)" },
        { id: "t_chi",    label: "Cảm ơn chị",      vi: "Cảm ơn chị!",      ko: "감사합니다! (언니·누나·여성께)" },
        { id: "t_em",     label: "Cảm ơn em",       vi: "Cảm ơn em!",       ko: "고마워요! (동생·직원에게)" },
        { id: "t_ban",    label: "Cảm ơn bạn",      vi: "Cảm ơn bạn!",      ko: "고마워! (친구에게)" },
        { id: "t_polite", label: "Em cảm ơn anh ạ", vi: "Em cảm ơn anh ạ!", ko: "정말 감사합니다! (상사께 정중히)" },
        { id: "t_kid",    label: "Con cảm ơn ạ",    vi: "Con cảm ơn ạ!",    ko: "감사합니다! (아이가 어른께)" },
      ],
    },
    {
      test: /^(xin\s+lỗi|em\s+xin\s+lỗi)/i,
      title: "🔄 상대방 호칭에 맞춰 사과해 봐요!",
      hint: "호칭을 붙이면 훨씬 공손하고 자연스러워요",
      options: [
        { id: "orig",     label: "원래 표현",         vi: "",                  ko: "" },
        { id: "s_anh",    label: "Xin lỗi anh",      vi: "Xin lỗi anh!",      ko: "죄송해요! (오빠·형·남성께)" },
        { id: "s_chi",    label: "Xin lỗi chị",      vi: "Xin lỗi chị!",      ko: "죄송해요! (언니·누나·여성께)" },
        { id: "s_em",     label: "Xin lỗi em",       vi: "Xin lỗi em!",       ko: "미안해요! (동생·직원에게)" },
        { id: "s_ban",    label: "Xin lỗi bạn",      vi: "Xin lỗi bạn!",      ko: "미안해! (친구에게)" },
        { id: "s_polite", label: "Em xin lỗi anh ạ", vi: "Em xin lỗi anh ạ!", ko: "정말 죄송합니다! (상사께 정중히)" },
      ],
    },
    {
      test: /^(tạm\s+biệt)/i,
      title: "🔄 상대방 호칭에 맞춰 작별 인사해 봐요!",
      hint: "헤어질 때도 상대 호칭을 붙여 말해요",
      options: [
        { id: "orig",   label: "원래 표현",     vi: "",               ko: "" },
        { id: "b_anh",  label: "Tạm biệt anh", vi: "Tạm biệt anh!",  ko: "안녕히 가세요! (형님·오빠께)" },
        { id: "b_chi",  label: "Tạm biệt chị", vi: "Tạm biệt chị!",  ko: "안녕히 가세요! (언니·누나께)" },
        { id: "b_em",   label: "Tạm biệt em",  vi: "Tạm biệt em!",   ko: "잘 가! (동생·직원에게)" },
        { id: "b_ban",  label: "Tạm biệt bạn", vi: "Tạm biệt bạn!",  ko: "잘 가! (친구에게)" },
      ],
    },
  ];

  const SUBJECT_SWAPS = [
    { id: "orig",     vi: "",          koSubj: "",       koShort: "원래 문장" },
    { id: "toi",      vi: "Tôi",       koSubj: "저는",   koShort: "Tôi(저/나)" },
    { id: "em",       vi: "Em",        koSubj: "동생은", koShort: "Em(동생/저)" },
    { id: "anh",      vi: "Anh",       koSubj: "오빠는", koShort: "Anh(오빠/형)" },
    { id: "chi",      vi: "Chị",       koSubj: "언니는", koShort: "Chị(언니/누나)" },
    { id: "ban",      vi: "Bạn",       koSubj: "당신은", koShort: "Bạn(당신/너)" },
    { id: "con",      vi: "Con",       koSubj: "아이는", koShort: "Con(아이)" },
    { id: "chungtoi", vi: "Chúng tôi", koSubj: "우리는", koShort: "Chúng tôi(우리)" },
  ];

  const VI_SUBJ_REGEX = /(^|[\s,?!])(Chúng tôi|Chúng ta|Chúng mình|Tôi|Mình|Em|Anh chị|Anh|Chị|Bạn|Con|Bé|Bố|Mẹ|chúng tôi|chúng ta|chúng mình|tôi|mình|em|anh chị|anh|chị|bạn|con|bé|bố|mẹ)(?=$|[\s,?!.])/;
  const KO_SUBJ_REGEX = /^(저는|나는|내가|제가|당신은|너는|네가|오빠는|형은|언니는|누나는|동생은|아이는|아기가|우리 아이가|우리는|저희는|엄마는|아빠는)\s+/;

  function findGreetingPreset(viText) {
    const clean = String(viText || "").split("/")[0].trim();
    for (const preset of GREETING_SWAP_PRESETS) {
      if (preset.test.test(clean)) return preset;
    }
    return null;
  }

  function buildSwappedSentence(item, swapDef, greetingPreset = null) {
    if (!swapDef || swapDef.id === "orig") return null;
    const isKoToVi = state.direction === "ko_to_vi";

    if (greetingPreset) {
      const newVi = swapDef.vi;
      const newKo = swapDef.ko;
      const newViPron = viPhraseToHanoiHangul(newVi);
      return {
        swapId: swapDef.id,
        vi: newVi,
        ko: newKo,
        viPron: newViPron,
        sourceText: isKoToVi ? newKo : newVi,
        targetText: isKoToVi ? newVi : newKo,
        pronText: isKoToVi ? newViPron : "",
      };
    }

    const origVi = String(item.vi || "").split("/")[0].trim();
    const origKo = String(item.ko || "").split("/")[0].trim();
    if (!VI_SUBJ_REGEX.test(origVi)) return null;

    const newVi = origVi.replace(VI_SUBJ_REGEX, (m, lead, _subj, offset) => {
      const rep = (offset === 0 && !lead) ? swapDef.vi : swapDef.vi.toLowerCase();
      return (lead || "") + rep;
    });

    // Preserve natural Korean phrasing (avoid awkward "저는 ..." when original Korean already has a subject or is 1st/2nd person)
    let newKo = "";
    if (KO_SUBJ_REGEX.test(origKo)) {
      newKo = origKo.replace(KO_SUBJ_REGEX, `${swapDef.koSubj} `);
    } else {
      newKo = `${swapDef.koSubj} ${origKo}`;
    }

    const newViPron = viPhraseToHanoiHangul(newVi);
    return {
      swapId: swapDef.id,
      vi: newVi,
      ko: newKo,
      viPron: newViPron,
      sourceText: isKoToVi ? newKo : newVi,
      targetText: isKoToVi ? newVi : newKo,
      pronText: isKoToVi ? newViPron : "",
    };
  }

  function renderSubjectSwapper(item) {
    const box = $("subjectSwapBox");
    const chips = $("subjectSwapChips");
    const titleEl = $("labelSubjectSwap");
    const hintEl = $("subjectSwapHint");
    if (!box || !chips || !item) return;

    const origVi = String(item.vi || "").split("/")[0].trim();
    const greetingPreset = findGreetingPreset(origVi);
    const hasRealSubject = !greetingPreset && VI_SUBJ_REGEX.test(origVi) && origVi.split(/\s+/).length >= 2;

    if (!greetingPreset && !hasRealSubject) {
      box.classList.add("hidden");
      return;
    }

    box.classList.remove("hidden");
    chips.innerHTML = "";
    const activeId = state.activeSwap ? state.activeSwap.swapId : "orig";

    if (greetingPreset) {
      if (titleEl) titleEl.textContent = greetingPreset.title;
      if (hintEl) hintEl.textContent = greetingPreset.hint;
      greetingPreset.options.forEach((opt) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = `ss-chip ${activeId === opt.id ? "active" : ""}`;
        btn.textContent = opt.label;
        btn.addEventListener("click", () => {
          if (opt.id === "orig") {
            state.activeSwap = null;
            const f = getFields(item);
            $("learnSource").textContent = f.source;
            $("learnTarget").textContent = f.target;
            $("learnPron").textContent = f.pron ? `${t("pronPrefix")}${f.pron}` : "";
            renderWordBreakdownInto(item.vi, $("wordBreakdownChips"));
            renderSubjectSwapper(item);
            playItemAudio(item, getTargetLang(), false);
          } else {
            const swapped = buildSwappedSentence(item, opt, greetingPreset);
            state.activeSwap = swapped;
            $("learnSource").textContent = swapped.sourceText;
            $("learnTarget").textContent = swapped.targetText;
            $("learnPron").textContent = swapped.pronText ? `${t("pronPrefix")}${swapped.pronText}` : "";
            $("learnPron").classList.toggle("hidden", !swapped.pronText);
            renderWordBreakdownInto(swapped.vi, $("wordBreakdownChips"));
            renderSubjectSwapper(item);
            speakViaBrowserTTS(swapped.targetText, getTargetLang(), false);
          }
        });
        chips.appendChild(btn);
      });
      return;
    }

    if (titleEl) titleEl.textContent = "🔄 주어 바꿔서 말해봐요!";
    if (hintEl) hintEl.textContent = "문장 속 주어를 눌러 바로 바꿔 연습해 보세요";
    SUBJECT_SWAPS.forEach((sw) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `ss-chip ${activeId === sw.id ? "active" : ""}`;
      btn.textContent = sw.koShort;
      btn.addEventListener("click", () => {
        if (sw.id === "orig") {
          state.activeSwap = null;
          const f = getFields(item);
          $("learnSource").textContent = f.source;
          $("learnTarget").textContent = f.target;
          $("learnPron").textContent = f.pron ? `${t("pronPrefix")}${f.pron}` : "";
          renderWordBreakdownInto(item.vi, $("wordBreakdownChips"));
          renderSubjectSwapper(item);
          playItemAudio(item, getTargetLang(), false);
        } else {
          const swapped = buildSwappedSentence(item, sw, null);
          if (!swapped) return;
          state.activeSwap = swapped;
          $("learnSource").textContent = swapped.sourceText;
          $("learnTarget").textContent = swapped.targetText;
          $("learnPron").textContent = swapped.pronText ? `${t("pronPrefix")}${swapped.pronText}` : "";
          $("learnPron").classList.toggle("hidden", !swapped.pronText);
          renderWordBreakdownInto(swapped.vi, $("wordBreakdownChips"));
          renderSubjectSwapper(item);
          speakViaBrowserTTS(swapped.targetText, getTargetLang(), false);
        }
      });
      chips.appendChild(btn);
    });
  }

  // ---- Mini A<->B Story Linker inside Learn Card ----
  function findRelatedDialogue(item) {
    const dlgs = state.dialogues || [];
    if (!dlgs.length || !item) return null;
    const viLow = String(item.vi || "").toLowerCase();
    // Keyword priority matches (e.g., thông minh -> dlg_33, ở trên -> dlg_34)
    if (/thông minh|giỏi|tốt bụng/.test(viLow)) {
      const d = dlgs.find((x) => x.id === "dlg_33");
      if (d) return d;
    }
    if (/ở trên|ở dưới|bên cạnh|bên trong/.test(viLow)) {
      const d = dlgs.find((x) => x.id === "dlg_34");
      if (d) return d;
    }
    const sameLevel = dlgs.filter((d) => d.level === item.level);
    const pool = sameLevel.length ? sameLevel : dlgs;
    return pool[state.currentIndex % pool.length];
  }

  function renderMiniStoryCard(item) {
    const box = $("miniStoryBox");
    const titleEl = $("miniStoryTitle");
    const previewEl = $("miniStoryPreview");
    const openBtn = $("btnOpenMiniStory");
    if (!box || !titleEl || !previewEl || !openBtn) return;

    const dlg = findRelatedDialogue(item);
    if (!dlg || !dlg.lines || dlg.lines.length < 2) {
      box.classList.add("hidden");
      return;
    }
    box.classList.remove("hidden");
    const dTitle = state.direction === "ko_to_vi" ? dlg.title_ko : dlg.title_vi;
    titleEl.textContent = `💬 A↔B 대화 스토리: ${dlg.emoji} ${dTitle}`;

    previewEl.innerHTML = "";
    const targetLang = getTargetLang();
    dlg.lines.slice(0, 2).forEach((ln) => {
      const row = document.createElement("button");
      row.type = "button";
      row.className = `ms-line ms-${ln.speaker.toLowerCase()}`;
      const spk = ln.speaker === "A" ? `👩 A (${ln.name_ko})` : `👨 B (${ln.name_ko})`;
      const tTxt = state.direction === "ko_to_vi" ? ln.vi : ln.ko;
      const sTxt = state.direction === "ko_to_vi" ? ln.ko : ln.vi;
      row.innerHTML = `
        <span class="ms-spk">${escapeHtmlDict(spk)}</span>
        <span class="ms-txt"><strong>${escapeHtmlDict(tTxt)}</strong> <small>${escapeHtmlDict(sTxt)}</small></span>
        <span class="ms-play">🔊</span>
      `;
      row.addEventListener("click", () => {
        playMp3ById(ln.id, targetLang, tTxt, false);
      });
      previewEl.appendChild(row);
    });

    openBtn.onclick = () => {
      state.dialogueFilterLevel = "all";
      state.activeDialogueId = dlg.id;
      const tab = $("tabDialogue");
      if (tab) tab.click();
      renderDialogues();
    };
  }

  function renderLearnV11Enhancements(item) {
    if (!item) return;
    renderWordBreakdownInto(item.vi, $("wordBreakdownChips"));
    renderSubjectSwapper(item);
    renderMiniStoryCard(item);
  }

  // v11.3b: Detect KakaoTalk / Zalo / Facebook / Instagram In-App Browser (where audio/mic is often muted!)
  (function initInAppAudioBanner() {
    const ua = navigator.userAgent || "";
    const isInApp = /KAKAOTALK|Zalo|FBAN|FBAV|Instagram|Line\/|NAVER/i.test(ua);
    if (!isInApp || document.getElementById("inAppAudioBanner")) return;
    const isAndroid = /Android/i.test(ua);
    const bar = document.createElement("div");
    bar.id = "inAppAudioBanner";
    bar.style.cssText = "position:sticky;top:0;z-index:9990;background:linear-gradient(90deg,#dc2626,#ea580c);color:#fff;padding:9px 12px;font-size:12.5px;font-weight:800;display:flex;align-items:center;justify-content:space-between;gap:8px;box-shadow:0 4px 12px rgba(0,0,0,0.2);";
    const openUrl = location.href.replace(/^https?:\/\//, "");
    const intentHref = `intent://${openUrl}#Intent;scheme=https;package=com.android.chrome;end`;
    bar.innerHTML = isAndroid
      ? `<span>🔊 카톡/인앱에서는 소리가 안 나올 수 있어요!</span><a href="${intentHref}" style="background:#fff;color:#b91c1c;padding:5px 10px;border-radius:999px;text-decoration:none;font-weight:900;white-space:nowrap;">크롬으로 열기</a>`
      : `<span>🔊 소리가 안 나오면 우측 하단 [⋯] → 'Safari로 열기'를 눌러주세요!</span><button type="button" onclick="this.parentElement.remove()" style="background:rgba(255,255,255,0.22);border:none;color:#fff;padding:4px 8px;border-radius:8px;font-weight:900;cursor:pointer;">닫기</button>`;
    document.body.insertBefore(bar, document.body.firstChild);
  })();

})();
