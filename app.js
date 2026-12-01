(() => {
  "use strict";

  // Cloudflare Workers 무료 공용 중계 서버 주소 (배포 후 주소 입력 시 지인 누구나 무설정 즉시 사용)
  const DEFAULT_AI_PROXY_URL = "";

  const STORAGE_KEYS = {
    PROGRESS: "kr_vn_free_progress_v1",
    CUSTOM: "kr_vn_free_custom_v1",
    PREFS: "kr_vn_free_prefs_v1",
    AI_CONFIG: "kr_vn_free_ai_cfg_v1",
  };

  const AI_SCENARIOS = [
    {
      id: "free",
      ko: "💬 자유 주제 대화",
      vi: "💬 Trò chuyện tự do",
      prompt: "Friendly everyday free conversation with a Hanoi friend",
      opener: {
        ko_to_vi: {
          reply_target: "Chào anh! Hôm nay ở Hà Nội thời tiết đẹp quá, anh đã ăn cơm chưa ạ?",
          reply_pron: "짜오 안! 홈 나이 어 하노이 터이 띠엣 뎁 꽈, 안 다 안 껌 쯔어 아?",
          reply_translation: "안녕하세요! 오늘 하노이 날씨가 정말 좋은데, 식사하셨어요?",
          suggestions: [
            { target: "Tôi ăn rồi, còn bạn?", pron: "또이 안 조이, 꼰 반?", meaning: "먹었어요, 당신은요?" },
            { target: "Chưa, tôi hơi đói.", pron: "쯔어, 또이 허이 도이.", meaning: "아직요, 좀 배고파요." },
            { target: "Hôm nay tôi hơi bận nhưng vẫn vui.", pron: "홈 나이 또이 허이 번 능 번 부이.", meaning: "오늘 좀 바쁘지만 즐거워요." },
          ],
        },
        vi_to_ko: {
          reply_target: "안녕하세요! 오늘 하루 잘 보내고 계세요? 식사는 하셨어요?",
          reply_pron: "Annyeonghaseyo! Oneul haru jal bonaego gyeseyo? Siksaneun hasyeosseoyo?",
          reply_translation: "Xin chào! Hôm nay bạn có khỏe không? Bạn đã ăn cơm chưa?",
          suggestions: [
            { target: "네, 방금 점심 먹었어요!", pron: "Ne, banggeum jeomsim meogeosseoyo!", meaning: "Vâng, mình vừa ăn trưa rồi!" },
            { target: "아직 안 먹어서 좀 배고파요.", pron: "Ajik an meogeoseo jom baegopayo.", meaning: "Mình chưa ăn nên hơi đói." },
            { target: "오늘 날씨가 좋아서 기분이 좋아요.", pron: "Oneul nalssiga joaseo gibuni joayo.", meaning: "Hôm nay trời đẹp nên tâm trạng rất tốt." },
          ],
        },
      },
    },
    {
      id: "cafe",
      ko: "☕ 카페에서 대화",
      vi: "☕ Quán cà phê",
      prompt: "Barista taking a drink order at a Hanoi cafe",
      opener: {
        ko_to_vi: {
          reply_target: "Em chào anh ạ! Hôm nay anh muốn uống gì ạ? Quán có cà phê sữa đá và cà phê trứng ngon lắm ạ!",
          reply_pron: "엠 짜오 안 아! 홈 나이 안 무온 우옹 지 아? 꽌 꼬 까페 스어 다 바 까페 쯩 응온 람 아!",
          reply_translation: "어서 오세요! 오늘 뭐 드시겠어요? 연유 아이스커피랑 에그커피가 아주 맛있어요!",
          suggestions: [
            { target: "Cho tôi một cốc cà phê sữa đá ít ngọt.", pron: "쪼 또이 못 꼭 까페 스어 다 잇 응옷.", meaning: "연유 아이스커피 덜 달게 한 잔 주세요." },
            { target: "Cho tôi một cốc cà phê trứng nóng nhé.", pron: "쪼 또이 못 꼭 까페 쯩 농 녜.", meaning: "따뜻한 에그커피 한 잔 주세요." },
            { target: "Ở đây có trà đào không em?", pron: "어 더이 꼬 짜 다오 콩 엠?", meaning: "여기 복숭아 아이스티 있어요?" },
          ],
        },
        vi_to_ko: {
          reply_target: "어서 오세요! 어떤 음료로 주문하시겠어요? 매장에서 드시고 가시나요?",
          reply_pron: "Eoseo oseyo! Eotteon eumnyoro jumunhasigesseoyo? Maejangeseo deusigo gasinayo?",
          reply_translation: "Xin chào quý khách! Bạn muốn gọi đồ uống gì ạ? Bạn dùng tại quán hay mang đi ạ?",
          suggestions: [
            { target: "아이스 아메리카노 한 잔 주세요.", pron: "Aiseu amerikano han jan juseyo.", meaning: "Cho tôi một cốc Americano đá." },
            { target: "따뜻한 카페라떼 포장해 주세요.", pron: "Ttatteutan kaperatte pojanghae juseyo.", meaning: "Cho tôi một cốc latte nóng mang đi." },
            { target: "안 달고 시원한 음료 추천해 주세요.", pron: "An dalgo siwonhan eumnyo chucheonhae juseyo.", meaning: "Hãy gợi ý đồ uống mát và không ngọt." },
          ],
        },
      },
    },
    {
      id: "restaurant",
      ko: "🍜 하노이 식당 주문",
      vi: "🍜 Gọi món nhà hàng",
      prompt: "Friendly server at a Hanoi pho and bun cha restaurant",
      opener: {
        ko_to_vi: {
          reply_target: "Em chào anh! Quán hôm nay có phở bò tái chín và bún chả Hà Nội. Anh dùng món gì ạ?",
          reply_pron: "엠 짜오 안! 꽌 홈 나이 꼬 퍼 보 따이 찐 바 분짜 하노이. 안 중 몬 지 아?",
          reply_translation: "어서 오세요! 오늘 소고기 쌀국수랑 하노이 분짜 있어요. 어떤 메뉴로 하시겠어요?",
          suggestions: [
            { target: "Cho tôi một bát phở bò tái chín nhé.", pron: "쪼 또이 못 밧 퍼 보 따이 찐 녜.", meaning: "소고기 쌀국수 한 그릇 주세요." },
            { target: "Cho tôi một suất bún chả, đừng cho rau mùi.", pron: "쪼 또이 못 쑤엇 분짜, 등 쪼 자우 무이.", meaning: "분짜 1인분 주시고 고수는 빼주세요." },
            { target: "Món nào ngon nhất ở đây ạ?", pron: "몬 나오 응온 녓 어 더이 아?", meaning: "여기 제일 맛있는 메뉴가 뭐예요?" },
          ],
        },
        vi_to_ko: {
          reply_target: "어서 오세요, 몇 분이세요? 오늘 삼겹살이랑 김치찌개가 아주 잘 나가요!",
          reply_pron: "Eoseo oseyo, myeot buniseyo? Oneul samgyeopsarirang gimchijjigaega aju jal nagayo!",
          reply_translation: "Xin chào, đoàn mình đi mấy người ạ? Hôm nay thịt ba chỉ nướng và canh kim chi rất ngon!",
          suggestions: [
            { target: "두 명이에요. 김치찌개 하나 주세요.", pron: "Du myeongieyo. Gimchijjigae hana juseyo.", meaning: "Hai người ạ. Cho tôi một canh kim chi." },
            { target: "덜 맵게 해 주실 수 있어요?", pron: "Deol maepge hae jusil su isseoyo?", meaning: "Có thể làm ít cay được không ạ?" },
            { target: "물 좀 더 주세요.", pron: "Mul jom deo juseyo.", meaning: "Cho tôi thêm chút nước ạ." },
          ],
        },
      },
    },
    {
      id: "factory",
      ko: "🏭 공장 품질·납기 회의",
      vi: "🏭 Họp nhà máy & tiến độ",
      prompt: "Vietnamese factory production manager reporting quality and delivery schedule",
      opener: {
        ko_to_vi: {
          reply_target: "Chào anh! Chuyền sản xuất hôm nay chạy ổn, nhưng có một lô hàng cần kiểm tra lại chất lượng ạ.",
          reply_pron: "짜오 안! 쭈옌 산 쑤엇 홈 나이 짜이 온, 능 꼬 못 로 항 껀 끼엠 짜 라이 쩟 르엉 아.",
          reply_translation: "안녕하세요! 오늘 생산 라인은 잘 돌아가는데, 품질 재검사가 필요한 로트가 하나 있습니다.",
          suggestions: [
            { target: "Tỷ lệ lỗi hôm nay là bao nhiêu phần trăm?", pron: "띠 레 로이 홈 나이 라 바오 니에우 펀 짬?", meaning: "오늘 불량률이 몇 퍼센트예요?" },
            { target: "Tiến độ giao hàng tuần này có kịp không?", pron: "띠엔 도 자오 항 뚜언 나이 꼬 낍 콩?", meaning: "이번 주 납기 일정 맞출 수 있나요?" },
            { target: "Hãy tìm nguyên nhân và báo cáo trước 4 giờ nhé.", pron: "하이 띰 응우옌 년 바 바오 까오 쯔억 본 저 녜.", meaning: "원인을 찾아서 4시 전에 보고해 주세요." },
          ],
        },
        vi_to_ko: {
          reply_target: "안녕하세요, 팀장님! 오늘 생산 목표 달성 현황이랑 불량 건 보고드리려고 합니다.",
          reply_pron: "Annyeonghaseyo, timjangnim! Oneul saengsan mokpyo dalseong hyeonhwangirang bullyang geon bogodeuriryeogo hamnida.",
          reply_translation: "Chào trưởng nhóm! Tôi xin báo cáo tiến độ sản xuất hôm nay và vấn đề hàng lỗi ạ.",
          suggestions: [
            { target: "불량 원인이 정확히 무엇인가요?", pron: "Bullyang wonini jeonghwakhi mueosingayo?", meaning: "Nguyên nhân lỗi chính xác là gì vậy?" },
            { target: "이번 주 납기일에 문제없이 출하 가능한가요?", pron: "Ibeon ju napgiire munjeeopsi chulha ganeunghangayo?", meaning: "Tuần này có xuất hàng đúng hạn được không?" },
            { target: "안전 수칙을 철저히 지켜 주세요.", pron: "Anjeon suchigeul cheoljeohi jikyeo juseyo.", meaning: "Hãy tuân thủ nghiêm quy định an toàn." },
          ],
        },
      },
    },
    {
      id: "hospital",
      ko: "🏥 병원·약국 상담",
      vi: "🏥 Bệnh viện & nhà thuốc",
      prompt: "Kind doctor or pharmacist in Hanoi asking about symptoms",
      opener: {
        ko_to_vi: {
          reply_target: "Chào anh ạ! Hôm nay anh cảm thấy trong người thế nào? Bị đau ở đâu ạ?",
          reply_pron: "짜오 안 아! 홈 나이 안 깜 터이 쫑 응으어이 테 나오? 비 다우 어 더우 아?",
          reply_translation: "안녕하세요! 오늘 몸이 어디가 불편하세요? 어디가 아프신가요?",
          suggestions: [
            { target: "Tôi bị đau đầu và hơi sốt từ hôm qua.", pron: "또이 비 다우 더우 바 허이 솟 뜨 홈 꽈.", meaning: "어제부터 머리가 아프고 미열이 있어요." },
            { target: "Tôi bị đau bụng, cho tôi thuốc đau bụng nhé.", pron: "또이 비 다우 붕, 쪼 또이 투옥 다우 붕 녜.", meaning: "배가 아파요, 배탈약 주세요." },
            { target: "Thuốc này uống sau khi ăn đúng không ạ?", pron: "투옥 나이 우옹 사우 키 안 둥 콩 아?", meaning: "이 약은 식후에 먹는 게 맞죠?" },
          ],
        },
        vi_to_ko: {
          reply_target: "안녕하세요! 어디가 불편해서 오셨어요? 언제부터 증상이 시작됐나요?",
          reply_pron: "Annyeonghaseyo! Eodiga bulpyeonhaeseo osyeosseoyo? Eonjebuteo jeungsangi sijakdwaennayo?",
          reply_translation: "Xin chào! Bạn thấy khó chịu ở đâu? Triệu chứng bắt đầu từ khi nào?",
          suggestions: [
            { target: "어제부터 목이 아프고 기침이 나요.", pron: "Eojebuteo mogi apeugo gichimi nayo.", meaning: "Từ hôm qua tôi bị đau họng và ho." },
            { target: "열이 좀 있어서 해열제 주세요.", pron: "Yeori jom isseoseo haeyeolje juseyo.", meaning: "Tôi hơi sốt nên cho tôi thuốc hạ sốt." },
            { target: "하루에 몇 번 먹어야 하나요?", pron: "Harue myeot beon meogeoya hanayo?", meaning: "Một ngày phải uống mấy lần ạ?" },
          ],
        },
      },
    },
    {
      id: "taxi",
      ko: "🚕 택시·길 묻기",
      vi: "🚕 Đi taxi & hỏi đường",
      prompt: "Friendly Hanoi taxi driver asking destination",
      opener: {
        ko_to_vi: {
          reply_target: "Chào anh! Mời anh lên xe, anh muốn đi đến đâu ạ?",
          reply_pron: "짜오 안! 머이 안 렌 쎄, 안 무온 디 덴 더우 아?",
          reply_translation: "안녕하세요! 타세요, 어디로 가실 건가요?",
          suggestions: [
            { target: "Cho tôi đến Hồ Hoàn Kiếm nhé.", pron: "쪼 또이 덴 호 호안 끼엠 녜.", meaning: "호안끼엠 호수로 가 주세요." },
            { target: "Từ đây đến sân bay mất bao lâu ạ?", pron: "뜨 더이 덴 선 바이 멋 바오 러우 아?", meaning: "여기서 공항까지 얼마나 걸려요?" },
            { target: "Bật điều hòa mát hơn một chút giúp tôi nhé.", pron: "벗 디에우 호아 맛 헌 못 쭛 줍 또이 녜.", meaning: "에어컨 좀 더 시원하게 틀어 주세요." },
          ],
        },
        vi_to_ko: {
          reply_target: "어서 타세요! 목적지가 어디세요?",
          reply_pron: "Eoseo taseyo! Mokjeokjiga eodiseyo?",
          reply_translation: "Mời lên xe! Điểm đến của bạn ở đâu ạ?",
          suggestions: [
            { target: "명동역으로 가 주세요.", pron: "Myeongdongyeogeuro ga juseyo.", meaning: "Cho tôi đến ga Myeongdong." },
            { target: "여기서 얼마나 걸려요?", pron: "Yeogiseo eolmana geollyeoyo?", meaning: "Từ đây mất bao lâu ạ?" },
            { target: "여기서 내려 주세요. 카드 결제 되나요?", pron: "Yeogiseo naeryeo juseyo. Kadeu gyeolje doenayo?", meaning: "Cho tôi xuống đây. Có thanh toán thẻ được không?" },
          ],
        },
      },
    },
    {
      id: "shopping",
      ko: "🛍️ 쇼핑·흥정",
      vi: "🛍️ Mua sắm",
      prompt: "Friendly shopkeeper at a Hanoi boutique or market",
      opener: {
        ko_to_vi: {
          reply_target: "Em chào anh ạ! Anh đang tìm mua gì ạ? Cứ xem thoải mái nhé!",
          reply_pron: "엠 짜오 안 아! 안 당 띰 무어 지 아? 끄 쎔 토아이 마이 녜!",
          reply_translation: "어서 오세요! 뭐 찾으시는 거 있으세요? 편하게 구경하세요!",
          suggestions: [
            { target: "Cái này bao nhiêu tiền ạ?", pron: "까이 나이 바오 니에우 띠엔 아?", meaning: "이거 얼마예요?" },
            { target: "Có màu khác hay cỡ lớn hơn không em?", pron: "꼬 마우 칵 하이 꺼 런 헌 콩 엠?", meaning: "다른 색이나 더 큰 사이즈 있어요?" },
            { target: "Bớt cho tôi một chút được không?", pron: "벗 쪼 또이 못 쭛 드억 콩?", meaning: "조금만 깎아 주실 수 있어요?" },
          ],
        },
        vi_to_ko: {
          reply_target: "어서 오세요! 찾으시는 물건 있으시면 편하게 말씀해 주세요.",
          reply_pron: "Eoseo oseyo! Chajeusineun mulgeon isseusimyeon pyeonhage malsseumhae juseyo.",
          reply_translation: "Xin chào! Nếu bạn tìm món đồ nào cứ thoải mái nói nhé.",
          suggestions: [
            { target: "이거 얼마예요?", pron: "Igeo eolmayeyo?", meaning: "Cái này bao nhiêu tiền ạ?" },
            { target: "한 번 입어 봐도 될까요?", pron: "Han beon ibeo bwado doelkkayo?", meaning: "Tôi mặc thử một chút được không?" },
            { target: "이걸로 포장해 주세요.", pron: "Igeollo pojanghae juseyo.", meaning: "Gói cho tôi cái này nhé." },
          ],
        },
      },
    },
    {
      id: "kids",
      ko: "🐣 어린이 쉬운 인사·놀이",
      vi: "🐣 Bé tập chào hỏi",
      prompt: "Cheerful kindergarten teacher talking simply about animals and fruits",
      opener: {
        ko_to_vi: {
          reply_target: "Chào bạn nhỏ! Hôm nay bạn thích ăn quả gì nào?",
          reply_pron: "짜오 반 뇨! 홈 나이 반 틱 안 꽈 지 나오?",
          reply_translation: "안녕 꼬마 친구! 오늘 무슨 과일이 먹고 싶니?",
          suggestions: [
            { target: "Con thích ăn quả táo!", pron: "꼰 틱 안 꽈 따오!", meaning: "사과 먹는 거 좋아해요!" },
            { target: "Con thích quả dứa và quả chuối!", pron: "꼰 틱 꽈 즈어 바 꽈 쭈오이!", meaning: "파인애플이랑 바나나 좋아해요!" },
            { target: "Con thích con mèo dễ thương!", pron: "꼰 틱 꼰 메오 제 트엉!", meaning: "귀여운 고양이가 좋아요!" },
          ],
        },
        vi_to_ko: {
          reply_target: "안녕 친구야! 오늘 어떤 동물이랑 과일이 제일 좋아?",
          reply_pron: "Annyeong chinguya! Oneul eotteon dongmurirang gwairi jeil joa?",
          reply_translation: "Chào bạn nhỏ! Hôm nay con thích con vật và quả nào nhất nào?",
          suggestions: [
            { target: "강아지가 제일 좋아요!", pron: "Gangajiga jeil joayo!", meaning: "Con thích cún con nhất!" },
            { target: "달콤한 딸기 먹고 싶어요!", pron: "Dalkomhan ttalgi meokgo sipeoyo!", meaning: "Con muốn ăn dâu tây ngọt!" },
            { target: "같이 놀아요!", pron: "Gachi norayo!", meaning: "Cùng chơi nào!" },
          ],
        },
      },
    },
  ];

  const SCENARIO_MISSIONS = {
    free: {
      ko_to_vi: ["인사하고 안부 묻기", "오늘 기분이나 일정 말하기", "자연스럽게 대화 이어가기"],
      vi_to_ko: ["Chào hỏi và hỏi thăm sức khỏe", "Nói về tâm trạng hoặc kế hoạch hôm nay", "Duy trì cuộc trò chuyện tự nhiên"],
    },
    cafe: {
      ko_to_vi: ["커피나 음료 주문하기", "당도/얼음 등 요청 말하기", "가격 묻고 감사 인사하기"],
      vi_to_ko: ["Gọi cà phê hoặc đồ uống", "Yêu cầu ít ngọt / đá / mang đi", "Hỏi giá và cảm ơn"],
    },
    restaurant: {
      ko_to_vi: ["쌀국수나 분짜 주문하기", "빼거나 추가할 재료 말하기", "맛 표현하고 계산 요청하기"],
      vi_to_ko: ["Gọi món ăn chính", "Yêu cầu ít cay hoặc thêm nước", "Khen ngon và yêu cầu tính tiền"],
    },
    factory: {
      ko_to_vi: ["불량률·품질 현황 묻기", "납기 일정 확인하기", "원인 분석 및 보고 지시하기"],
      vi_to_ko: ["Hỏi nguyên nhân hàng lỗi", "Xác nhận tiến độ giao hàng", "Nhắc nhở quy định an toàn / báo cáo"],
    },
    hospital: {
      ko_to_vi: ["아픈 부위·증상 설명하기", "증상 시작 시기 말하기", "약 복용법 물어보기"],
      vi_to_ko: ["Mô tả triệu chứng bị đau", "Nói rõ thời gian bắt đầu đau", "Hỏi cách uống thuốc"],
    },
    taxi: {
      ko_to_vi: ["목적지 또렷하게 말하기", "소요 시간이나 요금 묻기", "에어컨·하차 위치 요청하기"],
      vi_to_ko: ["Nói rõ điểm đến", "Hỏi thời gian hoặc giá cước", "Yêu cầu dừng xe và thanh toán"],
    },
    shopping: {
      ko_to_vi: ["물건 가격 물어보기", "다른 색이나 사이즈 묻기", "조금 깎아달라고 흥정하기"],
      vi_to_ko: ["Hỏi giá món đồ", "Hỏi màu sắc hoặc cỡ khác", "Thử đồ hoặc nhờ gói hàng"],
    },
    kids: {
      ko_to_vi: ["반갑게 인사하기", "좋아하는 과일 말하기", "좋아하는 동물 말하기"],
      vi_to_ko: ["Chào hỏi thật vui vẻ", "Nói tên loại quả bé thích", "Nói tên con vật bé thích"],
    },
  };

  const SRS_DAYS = { 0: 0, 1: 1, 2: 3, 3: 7, 4: 14, 5: 30 };

  const UI_TEXT = {
    ko_to_vi: {
      appTitle: "한·베 무료 양방향 학습실",
      appSubtitle: "1,000개 표현 · 하노이 북부 신경망 음성 · 32개 역할극 · AI 자유회화 · 평생 무료",
      labelStudied: "학습 완료",
      labelMastered: "완전 익힘",
      labelDue: "복습 필요",
      labelAudioSpeed: "🔊 속도",
      badgeFree: "💰 0원 · v6.2 초보 느린 하노이 · 1,000개",
      tabLearn: "📖 배우기",
      tabBasics: "🔤 한글·성조",
      tabDialogue: "🎭 실전 역할극",
      tabAiChat: "📹 AI 영상통화",
      tabSpeak: "🎤 따라 말하기",
      tabQuiz: "🎯 퀴즈",
      tabReview: "⭐ 복습·추가",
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
      footerFree: "💰 100% 무료 순수 웹앱 v4.0 (1,000개 + 32개 역할극 + AI 회화 · 하노이 북부 신경망 음성)",
      footerIosTip: "📱 아이폰: Safari 공유 → '홈 화면에 추가'로 앱처럼 사용!",
      speakGreat: "🌟 완벽에 가까워요! 원어민처럼 자연스러워요.",
      speakGood: "👍 아주 좋아요! 한 번 더 듣고 말하면 더 정확해져요.",
      speakTry: "💪 좋아요! '천천히'로 다시 듣고 따라 해볼까요?",
      deleteLabel: "삭제",
      allCategory: "전체",
      searchPlaceholder: "🔍 1,000개 표현 검색 (예: 병원, 품질, 커피, xin chào)",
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
      appSubtitle: "1.000 câu · Giọng bản xứ chuẩn Hà Nội & Seoul · 32 nhập vai · AI tự do · 0đ",
      labelStudied: "Đã học",
      labelMastered: "Đã thuộc",
      labelDue: "Cần ôn tập",
      labelAudioSpeed: "🔊 Tốc độ",
      badgeFree: "💰 0đ · v6.2 Giọng Hà Nội Chậm · 1.000 câu",
      tabLearn: "📖 Học bài",
      tabBasics: "🔤 Hangul & Thanh",
      tabDialogue: "🎭 Nhập vai",
      tabAiChat: "📹 Gọi Video AI",
      tabSpeak: "🎤 Luyện nói",
      tabQuiz: "🎯 Trắc nghiệm",
      tabReview: "⭐ Ôn tập & Thêm",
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
      footerFree: "💰 Web App miễn phí v4.0 (1.000 câu + 32 nhập vai + AI · Giọng bản xứ Hà Nội & Seoul)",
      footerIosTip: "📱 iPhone: Bấm Chia sẻ trên Safari → 'Thêm vào MH chính'!",
      speakGreat: "🌟 Phát âm rất chuẩn! Tự nhiên như người bản xứ.",
      speakGood: "👍 Khá tốt rồi! Nghe lại và đọc thêm một lần nữa nhé.",
      speakTry: "💪 Cố lên! Hãy bấm 'Nghe chậm' rồi thử đọc lại nhé.",
      deleteLabel: "Xóa",
      allCategory: "Tất cả",
      searchPlaceholder: "🔍 Tìm trong 1.000 câu (VD: bệnh viện, cà phê, 안녕)",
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
    ai: {
      proxyUrl: DEFAULT_AI_PROXY_URL,
      directKey: "",
      scenarioId: "free",
      micLang: "vi",
      viewMode: "video", // "video" (Praktika) | "chat"
      showSub: true,
      showHint: false,
      showMissions: false,
      missionsDone: [],
      callStartMs: Date.now(),
      callTimerId: null,
      vcState: "idle", // "idle" | "speaking" | "listening" | "thinking"
      history: [],
      busy: false,
      recording: false,
      transcribing: false,
      recorder: null,
      mediaStream: null,
      chunks: [],
      recTimerId: null,
      recStartMs: 0,
      speechRec: null,
      liveText: "",
      silenceTimerId: null,
      voiceCancelled: false,
    },
    sequenceAbort: false,
    playbackRateVi: 0.75,
    playbackRateKo: 1.0,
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
      // Ignore private-mode storage errors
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
    if (typeof prefs.playbackRateVi === "number" && prefs.playbackRateVi >= 0.45 && prefs.playbackRateVi <= 1.2) {
      state.playbackRateVi = prefs.playbackRateVi;
    } else if (typeof prefs.playbackRate === "number" && prefs.playbackRate >= 0.45 && prefs.playbackRate <= 1.2) {
      state.playbackRateVi = prefs.playbackRate;
    }
    if (typeof prefs.playbackRateKo === "number" && prefs.playbackRateKo >= 0.85 && prefs.playbackRateKo <= 1.2) {
      state.playbackRateKo = prefs.playbackRateKo;
    }
    const aiCfg = readJson(STORAGE_KEYS.AI_CONFIG, {});
    if (typeof aiCfg.proxyUrl === "string" && aiCfg.proxyUrl.trim()) {
      state.ai.proxyUrl = aiCfg.proxyUrl.trim().replace(/\/+$/, "");
    }
    if (typeof aiCfg.directKey === "string") {
      state.ai.directKey = aiCfg.directKey.trim();
    }
    state.basicsSubtab = state.direction === "ko_to_vi" ? "vi" : "ko";
    state.ai.micLang = state.direction === "ko_to_vi" ? "vi" : "ko";
  }

  function savePrefs() {
    writeJson(STORAGE_KEYS.PREFS, {
      direction: state.direction,
      level: state.level,
      playbackRateVi: state.playbackRateVi,
      playbackRateKo: state.playbackRateKo,
    });
  }

  const IS_IOS = /iPad|iPhone|iPod/.test(navigator.userAgent) ||
    (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);

  const SPEED_PRESETS = {
    vi: [0.5, 0.65, 0.75, 0.9, 1.0],
    // Korean slurs/muffles below 0.85x, so keep Korean crisp & natural!
    ko: [0.85, 0.92, 1.0, 1.1],
  };

  function getActiveSpeedRate(lang) {
    const l = lang || getTargetLang();
    return l === "ko" ? (state.playbackRateKo || 1.0) : (state.playbackRateVi || 0.75);
  }

  function getEffectiveRate(slow = false, lang = null) {
    const l = lang || getTargetLang();
    const base = getActiveSpeedRate(l);
    if (l === "ko") {
      // Never stretch/drag Korean syllables below 0.85x so pronunciation stays crisp!
      return slow ? Math.max(0.85, Number((base * 0.88).toFixed(2))) : Math.max(0.85, base);
    }
    return slow ? Math.max(0.45, Number((base * 0.78).toFixed(2))) : base;
  }

  function getTtsRate(slow = false, lang = null) {
    const l = lang || getTargetLang();
    const base = getEffectiveRate(slow, l);
    if (l === "ko") {
      return IS_IOS ? Math.max(0.8, Number((base * 0.9).toFixed(2))) : base;
    }
    return IS_IOS ? Math.max(0.32, Number((base * 0.72).toFixed(2))) : base;
  }

  function renderAiMicLangButtons() {
    document.querySelectorAll(".ai-voice-lang-btns button").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.micLang === state.ai.micLang);
    });
  }

  function renderSpeedButtons() {
    const wrap = $("speedBtns");
    if (!wrap) return;
    const lang = getTargetLang();
    const presets = SPEED_PRESETS[lang] || SPEED_PRESETS.vi;
    const current = getActiveSpeedRate(lang);
    wrap.innerHTML = "";
    presets.forEach((rate) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `speed-btn ${Math.abs(rate - current) < 0.01 ? "active" : ""}`;
      btn.dataset.rate = String(rate);
      btn.textContent = `${rate}x`;
      btn.addEventListener("click", () => {
        if (lang === "ko") {
          state.playbackRateKo = rate;
        } else {
          state.playbackRateVi = rate;
        }
        savePrefs();
        renderSpeedButtons();
        if (!audioPlayer.paused) {
          audioPlayer.playbackRate = rate;
        }
      });
      wrap.appendChild(btn);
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

  function unlockSpeechSynthesis() {
    if (!ttsUnlocked) {
      ttsUnlocked = true;
      try {
        if (audioPlayer && audioPlayer.paused) {
          audioPlayer.src = SILENT_WAV_URI;
          const p = audioPlayer.play();
          if (p && typeof p.catch === "function") p.catch(() => {});
        }
      } catch (_e) { /* ignore */ }
      if ("speechSynthesis" in window) {
        try {
          const silent = new SpeechSynthesisUtterance("");
          silent.volume = 0;
          window.speechSynthesis.speak(silent);
        } catch (_e) { /* ignore */ }
      }
    }
  }

  function pickBestVoice(lang) {
    if (!("speechSynthesis" in window)) return null;
    const voices = window.speechSynthesis.getVoices() || [];
    const prefix = lang === "vi" ? "vi" : "ko";
    const preferred = lang === "vi"
      ? ["hoaimy", "namminh", "linh", "google", "an"]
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

  function playUrlWithSpeed(url, rate) {
    return new Promise((resolve) => {
      let settled = false;
      const done = (ok) => {
        if (settled) return;
        settled = true;
        clearTimeout(timer);
        resolve(ok);
      };
      const timer = setTimeout(() => done(false), 15000);
      const enforceRate = () => {
        try {
          audioPlayer.defaultPlaybackRate = rate;
          audioPlayer.playbackRate = rate;
        } catch (_e) { /* ignore */ }
      };
      try {
        audioPlayer.pause();
        audioPlayer.preservesPitch = true;
        audioPlayer.webkitPreservesPitch = true;
        enforceRate();
        audioPlayer.onloadedmetadata = enforceRate;
        audioPlayer.oncanplay = enforceRate;
        audioPlayer.onplay = enforceRate;
        audioPlayer.onplaying = () => {
          enforceRate();
          setTimeout(() => { if (!audioPlayer.paused) enforceRate(); }, 60);
        };
        audioPlayer.onended = () => done(true);
        audioPlayer.onerror = () => done(false);
        audioPlayer.src = url;
        enforceRate();
        const p = audioPlayer.play();
        if (p && typeof p.catch === "function") {
          p.catch(() => done(false));
        }
      } catch (_e) {
        done(false);
      }
    });
  }

  function speakNativeSpeechSynth(text, lang, slow = false) {
    return new Promise((resolve) => {
      if (!text || !("speechSynthesis" in window)) {
        resolve(false);
        return;
      }
      let settled = false;
      const done = () => {
        if (settled) return;
        settled = true;
        clearTimeout(timer);
        resolve(true);
      };
      const timer = setTimeout(done, 12000);
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(text);
      utter.lang = lang === "vi" ? "vi-VN" : "ko-KR";
      const best = pickBestVoice(lang);
      if (best) utter.voice = best;
      utter.rate = getTtsRate(slow, lang);
      utter.onend = done;
      utter.onerror = done;
      window.speechSynthesis.speak(utter);
    });
  }

  async function speakViaBrowserTTS(text, lang, slow = false) {
    if (!text) return;
    // For Vietnamese (AI Video Call / Chat / Examples / Slow mode), use Google Hanoi Northern TTS via <audio>
    // with native server-side slow speed (ttsspeed=0.24) when speed <= 0.8x so iPhone Safari ALWAYS speaks slowly & clearly!
    if (lang === "vi") {
      const token = ++dynamicSpeakToken;
      const chunks = splitTtsChunks(text, 150);
      const userRate = getActiveSpeedRate("vi");
      const useServerSlow = slow || userRate <= 0.8;
      const ttsSpeedParam = useServerSlow ? "0.24" : "1";
      // Since ttsspeed=0.24 is already ~0.75x natural speed, scale client playbackRate gently around it
      let clientRate = 1.0;
      if (useServerSlow) {
        if (slow) clientRate = userRate <= 0.65 ? 0.78 : 0.85;
        else if (userRate <= 0.55) clientRate = 0.78;
        else if (userRate <= 0.7) clientRate = 0.88;
        else clientRate = 0.96;
      } else {
        clientRate = userRate;
      }

      for (const chunk of chunks) {
        if (token !== dynamicSpeakToken) return false;
        const url = `https://translate.google.com/translate_tts?ie=UTF-8&client=tw-ob&tl=vi&ttsspeed=${ttsSpeedParam}&q=${encodeURIComponent(chunk)}`;
        const ok = await playUrlWithSpeed(url, clientRate);
        if (token !== dynamicSpeakToken) return false;
        if (!ok) {
          if (!IS_IOS) await speakNativeSpeechSynth(text, lang, slow);
          return false;
        }
      }
      return true;
    }
    return await speakNativeSpeechSynth(text, lang, slow);
  }

  function stopSequence() {
    state.sequenceAbort = true;
    state.rp.running = false;
    audioPlayer.pause();
    $("btnDlgStop").classList.add("hidden");
    $("btnDlgPlayAll").classList.remove("hidden");
    document.querySelectorAll(".chat-bubble.speaking").forEach((el) => el.classList.remove("speaking"));
    document.querySelectorAll(".tone-card.playing").forEach((el) => el.classList.remove("playing"));
  }

  async function playMp3ById(audioId, lang, fallbackText, slow = false) {
    // When learning Vietnamese at beginner slow speeds (0.5x/0.65x/0.75x or Slow button),
    // prefer Google's real server-synthesized slow Hanoi voice (ttsspeed=0.24) for crisp beginner articulation!
    if (lang === "vi" && fallbackText && (slow || getActiveSpeedRate("vi") <= 0.8)) {
      const ok = await speakViaBrowserTTS(fallbackText, "vi", slow);
      if (ok) return true;
    }
    const mp3Url = `./audio/${lang}/${audioId}.mp3?v=5.0`;
    return new Promise((resolve) => {
      let settled = false;
      const done = (ok) => {
        if (settled) return;
        settled = true;
        clearTimeout(safetyTimer);
        resolve(ok);
      };
      const safetyTimer = setTimeout(() => done(false), 12000);
      try {
        const rate = getEffectiveRate(slow, lang);
        const enforceRate = () => {
          try {
            audioPlayer.defaultPlaybackRate = rate;
            audioPlayer.playbackRate = rate;
          } catch (_e) { /* ignore */ }
        };
        audioPlayer.pause();
        audioPlayer.preservesPitch = true;
        audioPlayer.webkitPreservesPitch = true;
        enforceRate();
        audioPlayer.onloadedmetadata = enforceRate;
        audioPlayer.oncanplay = enforceRate;
        audioPlayer.onplay = enforceRate;
        audioPlayer.onplaying = () => {
          enforceRate();
          setTimeout(() => { if (!audioPlayer.paused) enforceRate(); }, 60);
        };
        audioPlayer.onended = () => done(true);
        audioPlayer.onerror = () => {
          speakViaBrowserTTS(fallbackText, lang, slow);
          done(false);
        };
        audioPlayer.src = mp3Url;
        enforceRate();
        const p = audioPlayer.play();
        if (p && typeof p.catch === "function") {
          p.catch(() => {
            speakViaBrowserTTS(fallbackText, lang, slow);
            done(false);
          });
        }
      } catch (_e) {
        speakViaBrowserTTS(fallbackText, lang, slow);
        done(false);
      }
    });
  }

  function playItemAudio(item, lang, slow = false) {
    if (!item) return;
    const text = lang === "vi" ? item.vi : item.ko;
    if (!item.is_custom) {
      playMp3ById(item.id, lang, text, slow);
      return;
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
    if (showFeedback) {
      $("learnFeedback").textContent = known ? t("msgKnown") : t("msgReview");
    }
    renderAll();
  }

  function applyStaticLabels() {
    document.documentElement.lang = state.direction === "ko_to_vi" ? "ko" : "vi";
    const idMap = [
      "appTitle", "appSubtitle", "labelStudied", "labelMastered", "labelDue", "labelAudioSpeed", "badgeFree",
      "tabLearn", "tabBasics", "tabDialogue", "tabAiChat", "tabSpeak", "tabQuiz", "tabReview",
      "btnPlayNormal", "btnPlaySlow", "labelExample", "btnPlayExample", "btnNeedReview",
      "btnKnown", "labelQuickList", "btnBasicsVi", "btnBasicsKo", "labelViTonesTitle",
      "labelViTonesDesc", "btnPlayAllTones", "labelViSpecialTitle", "labelKoConsTitle",
      "labelKoVowelTitle", "labelKoDoubleTitle", "btnDlgPlayAll", "btnDlgStop",
      "btnSpeakListen", "btnSpeakSlow", "btnSelfSpeakDone", "labelYouSaid",
      "btnRestartQuiz", "btnQuizAudio", "btnQuizNext", "labelDueList", "labelAddCustom",
      "labelFormLevel", "labelFormKo", "labelFormVi", "labelFormPron", "btnAddCustom",
      "footerFree", "footerIosTip",
      "btnDlgModeStudy", "btnDlgModeRoleplay", "btnRpStart", "rpTurnLabel",
      "rpMicText", "btnRpHintAudio", "btnRpSelfPass", "rpDoneTitle",
      "btnRpSwapRetry", "btnRpReplay",
      "labelAiTitle", "labelAiAutoSpeak", "btnAiReset", "btnAiToggleSettings",
      "labelAiSettingsDesc", "labelAiProxyUrl", "labelAiDirectKey",
      "btnAiSaveSettings", "btnAiTestConn", "btnAiHideSettings", "btnAiSend", "labelAiSuggestions", "labelAiMicLang",
      "btnAiViewVideo", "btnAiViewChat", "labelVcHandsFree", "lblVcSub", "lblVcHint", "lblVcReplay", "lblVcEnd",
      "vcReportTitle", "btnVcCallAgain", "btnVcOpenChatLog",
    ];
    idMap.forEach((id) => {
      if ($(id)) $(id).textContent = t(id);
    });
    $("aiUserInput").placeholder = t("aiPlaceholder");
    if ($("btnAiVoiceCancel")) $("btnAiVoiceCancel").textContent = t("aiVoiceCancel");
    if ($("aiVoiceHeroText") && !state.ai.recording && !state.ai.transcribing) {
      $("aiVoiceHeroText").textContent = t("aiVoiceIdle");
    }
    $("btnRpHideCue").textContent = state.rp.hideCue ? t("btnRpShowCue") : t("btnRpHideCue");
    $("btnPrevCard").textContent = t("btnPrev");
    $("btnNextCard").textContent = t("btnNext");
    $("btnSpeakPrev").textContent = t("btnPrev");
    $("btnSpeakNext").textContent = t("btnNext");
    $("micBtnText").textContent = state.isListening ? t("micListening") : t("micBtnText");
    $("btnDlgToggleTrans").textContent = state.hideDlgTrans ? t("btnDlgShowTrans") : t("btnDlgHideTrans");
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

  // ==================== Basics Soundboard (6 Tones & Hangul) ====================
  function renderBasics() {
    const isViTab = state.basicsSubtab === "vi";
    $("btnBasicsVi").classList.toggle("active", isViTab);
    $("btnBasicsKo").classList.toggle("active", !isViTab);
    $("basicsViWrap").classList.toggle("hidden", !isViTab);
    $("basicsKoWrap").classList.toggle("hidden", isViTab);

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
    state.sequenceAbort = false;
    const tones = state.basics.vi_tones || [];
    for (const tone of tones) {
      if (state.sequenceAbort) break;
      const card = document.querySelector(`.tone-card[data-tone-id="${tone.id}"]`);
      if (card) card.classList.add("playing");
      await playMp3ById(tone.pair_ma.audio_id, "vi", tone.pair_ma.word, false);
      await new Promise((r) => setTimeout(r, 450));
      if (card) card.classList.remove("playing");
    }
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

      row.innerHTML = `
        <div class="chat-speaker">${speakerName}</div>
        <div class="chat-bubble" data-line-id="${line.id}">
          <div class="chat-target">${targetText}</div>
          <div class="chat-pron">${pronText}</div>
          <div class="chat-source ${state.hideDlgTrans ? "hidden" : ""}">${sourceText}</div>
          <div class="chat-actions">
            <button type="button" class="btn btn-mini btn-play-line">${t("dlgPlayLine")}</button>
            <button type="button" class="btn btn-mini btn-slow-line">${t("dlgSlowLine")}</button>
          </div>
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
    $("rpTurnBox").classList.add("hidden");
    state.rp.stepIndex += 1;
    // Call synchronously inside user tap so iPhone Safari allows partner MP3 playback!
    advanceRoleplayStep();
  }

  function runRoleplayMic() {
    const activeDlg = state.dialogues.find((d) => d.id === state.activeDialogueId);
    if (!activeDlg || !state.rp.running) return;
    const line = activeDlg.lines[state.rp.stepIndex];
    if (!line) return;

    const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRec) {
      $("rpTurnFeedback").textContent = t("micUnsupported");
      return;
    }

    const targetText = state.direction === "ko_to_vi" ? line.vi : line.ko;
    const rec = new SpeechRec();
    rec.lang = getTargetLang() === "vi" ? "vi-VN" : "ko-KR";
    rec.interimResults = false;
    rec.maxAlternatives = 1;

    $("btnRpMic").classList.add("listening");
    $("rpMicText").textContent = t("micListening");
    $("rpTurnFeedback").textContent = "";

    rec.onresult = (event) => {
      const spoken = event.results[0][0].transcript;
      const score = similarityScore(spoken, targetText);
      $("rpTurnFeedback").textContent = `${t("rpScoreMsg")}${score}% ("${spoken}")`;
      if (score >= 45) {
        completeUserRoleplayTurn(score);
      }
    };

    rec.onerror = () => {
      $("rpTurnFeedback").textContent = t("micUnsupported");
    };

    rec.onend = () => {
      $("btnRpMic").classList.remove("listening");
      $("rpMicText").textContent = t("rpMicText");
    };

    try {
      rec.start();
    } catch (_e) {
      $("btnRpMic").classList.remove("listening");
      $("rpMicText").textContent = t("rpMicText");
      $("rpTurnFeedback").textContent = t("micUnsupported");
    }
  }

  async function playActiveDialogueAll() {
    const activeDlg = state.dialogues.find((d) => d.id === state.activeDialogueId);
    if (!activeDlg) return;
    stopSequence();
    state.sequenceAbort = false;
    $("btnDlgPlayAll").classList.add("hidden");
    $("btnDlgStop").classList.remove("hidden");

    const targetLang = getTargetLang();
    for (const line of activeDlg.lines) {
      if (state.sequenceAbort) break;
      const bubble = document.querySelector(`.chat-bubble[data-line-id="${line.id}"]`);
      if (bubble) {
        bubble.classList.add("speaking");
        bubble.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }
      const targetText = state.direction === "ko_to_vi" ? line.vi : line.ko;
      await playMp3ById(line.id, targetLang, targetText, false);
      if (state.sequenceAbort) break;
      await new Promise((r) => setTimeout(r, 500));
      if (bubble) bubble.classList.remove("speaking");
    }

    $("btnDlgStop").classList.add("hidden");
    $("btnDlgPlayAll").classList.remove("hidden");
  }

  // ==================== v6.0 Praktika Video-Call AI Tutor (0-Key Free + Optional Groq Turbo) ====================
  function updateAiConnStatus() {
    const pill = $("aiConnStatus");
    const gearBtn = $("btnAiToggleSettings");
    const proxy = (state.ai.proxyUrl || "").trim();
    const key = (state.ai.directKey || "").trim();
    const hint = state.direction === "ko_to_vi"
      ? "클릭하면 고속 키(Groq/Cloudflare) 설정을 열거나 숨길 수 있어요"
      : "Bấm để mở/ẩn cài đặt key tăng tốc";
    pill.title = hint;
    pill.classList.add("connected");
    // Always hidden by default since 0-key free AI works right out of the box!
    gearBtn.classList.add("hidden");
    if (proxy) {
      pill.textContent = t("aiStatusProxy");
    } else if (key.startsWith("gsk_")) {
      pill.textContent = t("aiStatusDirectGroq");
    } else if (key.startsWith("AIza")) {
      pill.textContent = t("aiStatusDirectGemini");
    } else {
      pill.textContent = t("aiStatusUnset");
    }
  }

  function getActiveAiScenario() {
    return AI_SCENARIOS.find((s) => s.id === state.ai.scenarioId) || AI_SCENARIOS[0];
  }

  function getActiveScenarioMissions() {
    const entry = SCENARIO_MISSIONS[state.ai.scenarioId] || SCENARIO_MISSIONS.free;
    return entry[state.direction] || entry.ko_to_vi;
  }

  function setVcVisualState(vcState, customStatusText = "") {
    state.ai.vcState = vcState;
    const stage = $("vcStage");
    if (!stage) return;
    stage.classList.remove("state-idle", "state-speaking", "state-listening", "state-thinking");
    stage.classList.add(`state-${vcState}`);
    const badge = $("vcStatusBadge");
    if (badge) {
      if (customStatusText) {
        badge.textContent = customStatusText;
      } else if (vcState === "speaking") {
        badge.textContent = state.direction === "ko_to_vi" ? "🗣️ 선생님이 말하고 있어요..." : "🗣️ Gia sư đang nói...";
      } else if (vcState === "listening") {
        badge.textContent = state.direction === "ko_to_vi" ? "🔴 듣고 있어요! 말씀하세요..." : "🔴 Đang nghe! Hãy nói nhé...";
      } else if (vcState === "thinking") {
        badge.textContent = state.direction === "ko_to_vi" ? "💭 선생님이 답변을 생각 중..." : "💭 Gia sư đang suy nghĩ...";
      } else {
        badge.textContent = state.direction === "ko_to_vi" ? "💬 🎙️ 버튼을 눌러 대답해 보세요!" : "💬 Bấm 🎙️ để trả lời ngay!";
      }
    }
  }

  function startVcCallTimer() {
    if (state.ai.callTimerId) clearInterval(state.ai.callTimerId);
    state.ai.callStartMs = Date.now();
    const tick = () => {
      const el = $("vcCallTimer");
      if (!el) return;
      const secs = Math.max(0, Math.floor((Date.now() - state.ai.callStartMs) / 1000));
      const mm = String(Math.floor(secs / 60)).padStart(2, "0");
      const ss = String(secs % 60).padStart(2, "0");
      el.textContent = `${mm}:${ss}`;
    };
    tick();
    state.ai.callTimerId = setInterval(tick, 1000);
  }

  async function speakTutorInCall(text, lang, slow = false, allowHandsFreeNext = false) {
    if (!text) return;
    setVcVisualState("speaking");
    await speakViaBrowserTTS(text, lang, slow);
    if (!state.ai.recording && !state.ai.busy) {
      setVcVisualState("idle");
    }
    // Hands-free Praktika continuous loop: auto-start mic after tutor finishes speaking!
    const handsFreeOn = $("chkVcHandsFree") && $("chkVcHandsFree").checked;
    if (
      allowHandsFreeNext &&
      handsFreeOn &&
      state.mode === "aichat" &&
      state.ai.viewMode === "video" &&
      !state.ai.recording &&
      !state.ai.busy &&
      !state.ai.transcribing
    ) {
      setTimeout(() => {
        if (state.mode === "aichat" && state.ai.viewMode === "video" && !state.ai.recording && !state.ai.busy) {
          handleAiVoiceHeroTap(true);
        }
      }, 350);
    }
  }

  function setAiViewMode(mode) {
    state.ai.viewMode = mode === "chat" ? "chat" : "video";
    if ($("btnAiViewVideo")) $("btnAiViewVideo").classList.toggle("active", state.ai.viewMode === "video");
    if ($("btnAiViewChat")) $("btnAiViewChat").classList.toggle("active", state.ai.viewMode === "chat");
    if ($("vcStage")) $("vcStage").classList.toggle("hidden", state.ai.viewMode !== "video");
    if ($("aiChatViewWrap")) $("aiChatViewWrap").classList.toggle("hidden", state.ai.viewMode !== "chat");
    if (state.ai.viewMode === "video") {
      renderVideoCallStage();
    } else {
      renderAiChatMessages();
    }
  }

  function ensureAiScenarioOpener(speakOpener = false) {
    if (state.ai.history.length) return;
    const sc = getActiveAiScenario();
    const opener = sc.opener && sc.opener[state.direction];
    if (!opener) return;
    state.ai.missionsDone = [];
    state.ai.history = [
      {
        role: "assistant",
        content: opener.reply_target,
        parsed: opener,
        isOpener: true,
      },
    ];
    if (speakOpener && $("chkAiAutoSpeak") && $("chkAiAutoSpeak").checked) {
      speakTutorInCall(opener.reply_target, getTargetLang(), false, false);
    }
  }

  function renderVideoCallStage() {
    const stage = $("vcStage");
    if (!stage) return;

    // Tutor persona & outfit tint by direction
    const isViTutor = state.direction === "ko_to_vi";
    $("vcTutorName").textContent = isViTutor ? "🇻🇳 하노이 란(Lan) 선생님" : "🇰🇷 서울 지수 선생님";
    $("vcSubSpeaker").textContent = isViTutor ? "👩‍🏫 란 선생님 (하노이)" : "👩‍🏫 Cô Jisu (Seoul)";
    if ($("vcShirtStop1")) $("vcShirtStop1").setAttribute("stop-color", isViTutor ? "#f43f5e" : "#3b82f6");
    if ($("vcShirtStop2")) $("vcShirtStop2").setAttribute("stop-color", isViTutor ? "#be123c" : "#1d4ed8");

    // 3-step missions checklist
    const missions = getActiveScenarioMissions();
    const doneSet = new Set(state.ai.missionsDone || []);
    $("vcMissionCount").textContent = `${doneSet.size}/${missions.length}`;
    $("vcMissionDrawer").classList.toggle("hidden", !state.ai.showMissions);
    const mList = $("vcMissionList");
    mList.innerHTML = "";
    missions.forEach((mText, idx) => {
      const done = doneSet.has(idx + 1);
      const row = document.createElement("div");
      row.className = `vc-mission-item ${done ? "done" : ""}`;
      row.textContent = `${done ? "✅" : `${idx + 1}️⃣`} ${mText}`;
      mList.appendChild(row);
    });

    // Latest AI message on subtitle glass card
    const lastAi = [...state.ai.history].reverse().find((m) => m.role === "assistant");
    const subCard = $("vcSubtitleCard");
    subCard.classList.toggle("hidden", !state.ai.showSub);
    $("btnVcToggleSub").classList.toggle("active", state.ai.showSub);
    $("btnVcToggleHint").classList.toggle("active", state.ai.showHint);

    if (lastAi) {
      const parsed = lastAi.parsed || { reply_target: lastAi.content };
      $("vcSubTarget").textContent = parsed.reply_target || lastAi.content || "";
      $("vcSubPron").textContent = parsed.reply_pron || "";
      $("vcSubTrans").textContent = parsed.reply_translation || "";
      $("vcSubSpeed").textContent = lastAi.latencySec ? `⚡ ${lastAi.latencySec}s` : "";

      const corrBox = $("vcSubCorrection");
      if (parsed.better_way && parsed.better_way.trim()) {
        corrBox.classList.remove("hidden");
        $("vcSubCorrText").textContent = `✏️ ${parsed.better_way}${parsed.better_pron ? ` (${parsed.better_pron})` : ""}`;
        $("vcSubCorrTip").textContent = parsed.feedback ? `💡 ${parsed.feedback}` : "";
      } else if (parsed.feedback && parsed.feedback.trim()) {
        corrBox.classList.remove("hidden");
        $("vcSubCorrText").textContent = `💡 ${parsed.feedback}`;
        $("vcSubCorrTip").textContent = "";
      } else {
        corrBox.classList.add("hidden");
      }
    }

    // Hint drawer (2-3 quick replies inside video call)
    const hintDrawer = $("vcHintDrawer");
    const hintList = $("vcHintList");
    const sugs = lastAi && lastAi.parsed && Array.isArray(lastAi.parsed.suggestions) ? lastAi.parsed.suggestions : [];
    if (state.ai.showHint && sugs.length && !state.ai.busy) {
      hintDrawer.classList.remove("hidden");
      hintList.innerHTML = "";
      const targetLang = getTargetLang();
      sugs.slice(0, 3).forEach((sug) => {
        const target = typeof sug === "string" ? sug : (sug.target || "");
        const pron = typeof sug === "object" ? (sug.pron || "") : "";
        const meaning = typeof sug === "object" ? (sug.meaning || "") : "";
        if (!target) return;
        const row = document.createElement("div");
        row.className = "vc-hint-row";
        const chip = document.createElement("button");
        chip.type = "button";
        chip.className = "vc-hint-chip";
        const meta = [pron, meaning].filter(Boolean).join(" · ");
        chip.innerHTML = `<span class="vc-hint-target"></span>${meta ? '<span class="vc-hint-meta"></span>' : ""}`;
        chip.querySelector(".vc-hint-target").textContent = target;
        if (meta) chip.querySelector(".vc-hint-meta").textContent = meta;
        chip.addEventListener("click", () => {
          unlockSpeechSynthesis();
          state.ai.showHint = false;
          sendAiMessage(target);
        });

        const spk = document.createElement("button");
        spk.type = "button";
        spk.className = "vc-hint-spk";
        spk.textContent = "🔊";
        spk.addEventListener("click", (e) => {
          e.stopPropagation();
          unlockSpeechSynthesis();
          speakViaBrowserTTS(target, targetLang, false);
        });

        row.appendChild(chip);
        row.appendChild(spk);
        hintList.appendChild(row);
      });
    } else {
      hintDrawer.classList.add("hidden");
      hintList.innerHTML = "";
    }
  }

  function saveCorrectionToReview(betterTarget, betterPron, userOriginal) {
    const isKoToVi = state.direction === "ko_to_vi";
    const newItem = {
      id: `vc_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 5)}`,
      level: state.level,
      category_ko: "📹 영상통화 교정",
      category_vi: "📹 Sửa lỗi gọi video",
      emoji: "📹",
      ko: isKoToVi ? (userOriginal || betterTarget) : betterTarget,
      ko_rom: isKoToVi ? "" : (betterPron || ""),
      ko_example: "",
      vi: isKoToVi ? betterTarget : (userOriginal || betterTarget),
      vi_pron_ko: isKoToVi ? (betterPron || "") : "",
      vi_example: "",
      tip_ko: "AI 영상통화에서 선생님이 교정해 준 원어민 표현이에요!",
      tip_vi: "Câu chuẩn bản xứ do gia sư AI sửa trong cuộc gọi video.",
      is_custom: true,
    };
    state.customItems.unshift(newItem);
    writeJson(STORAGE_KEYS.CUSTOM, state.customItems);
    refreshLevelItems();
    renderAll();
  }

  function openVcReportCard() {
    cancelAiVoice();
    if ("speechSynthesis" in window) window.speechSynthesis.cancel();
    audioPlayer.pause();
    setVcVisualState("idle");

    const userTurns = state.ai.history.filter((m) => m.role === "user");
    const missions = getActiveScenarioMissions();
    const cleared = (state.ai.missionsDone || []).length;
    const secs = Math.max(1, Math.floor((Date.now() - state.ai.callStartMs) / 1000));
    const mm = String(Math.floor(secs / 60)).padStart(2, "0");
    const ss = String(secs % 60).padStart(2, "0");

    const score = Math.min(100, 68 + Math.min(20, userTurns.length * 6) + Math.min(12, cleared * 4));
    $("vcReportScore").textContent = `${score}${state.direction === "ko_to_vi" ? "점" : "đ"}`;
    $("vcReportSummary").textContent = state.direction === "ko_to_vi"
      ? `⏱️ 통화 ${mm}:${ss} · 🗣️ 내가 말한 턴 ${userTurns.length}회 · 🎯 미션 ${cleared}/${missions.length}`
      : `⏱️ Thời lượng ${mm}:${ss} · 🗣️ ${userTurns.length} lượt nói · 🎯 Nhiệm vụ ${cleared}/${missions.length}`;
    $("vcReportComment").textContent = userTurns.length >= 3
      ? (state.direction === "ko_to_vi" ? "🌟 훌륭해요! 원어민과 자연스럽게 대화를 이어갔어요!" : "🌟 Tuyệt vời! Bạn đã trò chuyện rất tự tin!")
      : (state.direction === "ko_to_vi" ? "👍 좋은 시작이에요! 다음 통화에서 3턴 이상 도전해 보세요!" : "👍 Khởi đầu rất tốt! Lần tới thử nói trên 3 lượt nhé!");

    const corrList = $("vcReportCorrections");
    corrList.innerHTML = "";
    const pairs = [];
    for (let i = 0; i < state.ai.history.length; i++) {
      const m = state.ai.history[i];
      if (m.role === "assistant" && m.parsed && m.parsed.better_way && m.parsed.better_way.trim()) {
        const prevUser = i > 0 && state.ai.history[i - 1].role === "user" ? state.ai.history[i - 1].content : "";
        pairs.push({
          userText: prevUser,
          better: m.parsed.better_way.trim(),
          pron: (m.parsed.better_pron || "").trim(),
          tip: (m.parsed.feedback || "").trim(),
        });
      }
    }

    const targetLang = getTargetLang();
    if (!pairs.length) {
      corrList.innerHTML = `<p class="subtitle" style="margin:4px 0;">${
        state.direction === "ko_to_vi"
          ? "🎉 큰 교정 사항 없이 아주 잘 대화하셨어요!"
          : "🎉 Không có lỗi đáng kể nào — bạn nói rất tự nhiên!"
      }</p>`;
    } else {
      pairs.forEach((p) => {
        const itemEl = document.createElement("div");
        itemEl.className = "vc-rep-item";
        itemEl.innerHTML = `
          ${p.userText ? '<div class="vc-rep-user"></div>' : ""}
          <div class="vc-rep-better"></div>
          ${p.pron ? '<div class="vc-rep-pron"></div>' : ""}
          <div class="vc-rep-actions">
            <button type="button" class="btn btn-mini btn-rep-play">🔊 ${state.direction === "ko_to_vi" ? "듣기" : "Nghe"}</button>
            <button type="button" class="btn btn-mini btn-rep-save">⭐ ${state.direction === "ko_to_vi" ? "복습장 저장" : "Lưu ôn tập"}</button>
          </div>
        `;
        if (p.userText) itemEl.querySelector(".vc-rep-user").textContent = `🙋 ${p.userText}`;
        itemEl.querySelector(".vc-rep-better").textContent = `✏️ ${p.better}`;
        if (p.pron) itemEl.querySelector(".vc-rep-pron").textContent = p.pron;
        itemEl.querySelector(".btn-rep-play").addEventListener("click", () => {
          unlockSpeechSynthesis();
          speakViaBrowserTTS(p.better, targetLang, false);
        });
        const saveBtn = itemEl.querySelector(".btn-rep-save");
        saveBtn.addEventListener("click", () => {
          saveCorrectionToReview(p.better, p.pron, p.userText);
          saveBtn.textContent = "✅ 저장됨";
          saveBtn.disabled = true;
        });
        corrList.appendChild(itemEl);
      });
    }

    $("vcReportOverlay").classList.remove("hidden");
  }

  function renderAiChatPanel() {
    updateAiConnStatus();
    $("inputAiProxyUrl").value = state.ai.proxyUrl || "";
    $("inputAiDirectKey").value = state.ai.directKey || "";

    const chips = $("aiScenarioChips");
    chips.innerHTML = "";
    AI_SCENARIOS.forEach((sc) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `cat-chip ${state.ai.scenarioId === sc.id ? "active" : ""}`;
      btn.textContent = state.direction === "ko_to_vi" ? sc.ko : sc.vi;
      btn.addEventListener("click", () => {
        unlockSpeechSynthesis();
        cancelAiVoice();
        if ($("vcReportOverlay")) $("vcReportOverlay").classList.add("hidden");
        state.ai.scenarioId = sc.id;
        state.ai.history = [];
        state.ai.missionsDone = [];
        startVcCallTimer();
        ensureAiScenarioOpener(true);
        renderAiChatPanel();
      });
      chips.appendChild(btn);
    });

    ensureAiScenarioOpener(false);
    setAiViewMode(state.ai.viewMode);
    renderAiChatMessages();
    renderVideoCallStage();
    updateAiVoiceButtonUI();
  }

  function renderAiSuggestions() {
    const wrap = $("aiSuggestionsWrap");
    const bar = $("aiSuggestionsBar");
    if (!wrap || !bar) return;

    const lastAi = [...state.ai.history].reverse().find((m) => m.role === "assistant" && m.parsed && Array.isArray(m.parsed.suggestions) && m.parsed.suggestions.length);
    if (!lastAi || state.ai.busy) {
      wrap.classList.add("hidden");
      bar.innerHTML = "";
      return;
    }

    const targetLang = getTargetLang();
    wrap.classList.remove("hidden");
    bar.innerHTML = "";
    lastAi.parsed.suggestions.slice(0, 3).forEach((sug) => {
      const target = typeof sug === "string" ? sug : (sug.target || "");
      const pron = typeof sug === "object" ? (sug.pron || "") : "";
      const meaning = typeof sug === "object" ? (sug.meaning || "") : "";
      if (!target) return;

      const row = document.createElement("div");
      row.className = "ai-sug-row";

      const chip = document.createElement("button");
      chip.type = "button";
      chip.className = "ai-sug-chip";
      const metaParts = [pron, meaning].filter(Boolean).join(" · ");
      chip.innerHTML = `<span class="ai-sug-target"></span>${metaParts ? '<span class="ai-sug-meta"></span>' : ""}`;
      chip.querySelector(".ai-sug-target").textContent = target;
      if (metaParts) chip.querySelector(".ai-sug-meta").textContent = metaParts;
      chip.addEventListener("click", () => {
        unlockSpeechSynthesis();
        sendAiMessage(target);
      });

      const spk = document.createElement("button");
      spk.type = "button";
      spk.className = "ai-sug-speak";
      spk.textContent = "🔊";
      spk.title = t("dlgPlayLine");
      spk.addEventListener("click", (e) => {
        e.stopPropagation();
        unlockSpeechSynthesis();
        speakViaBrowserTTS(target, targetLang, false);
      });

      row.appendChild(chip);
      row.appendChild(spk);
      bar.appendChild(row);
    });
  }

  function renderAiChatMessages() {
    const stream = $("aiChatStream");
    stream.innerHTML = "";

    const targetLang = getTargetLang();
    state.ai.history.forEach((msg) => {
      const row = document.createElement("div");
      if (msg.role === "user") {
        row.className = "chat-row speaker-b";
        row.innerHTML = `
          <div class="chat-speaker">🙋</div>
          <div class="chat-bubble"><div class="chat-target"></div></div>
        `;
        row.querySelector(".chat-target").textContent = msg.content;
      } else {
        row.className = "chat-row speaker-a";
        const parsed = msg.parsed || { reply_target: msg.content, reply_pron: "", reply_translation: "", better_way: "", better_pron: "", feedback: "" };
        const speedHtml = msg.latencySec ? `<span class="ai-speed-badge">⚡ ${msg.latencySec}s</span>` : "";
        const hasCorr = Boolean(parsed.better_way && parsed.better_way.trim());
        row.innerHTML = `
          <div class="chat-speaker">🤖 AI ${speedHtml}</div>
          <div class="chat-bubble">
            <div class="chat-target"></div>
            ${parsed.reply_pron ? '<div class="chat-pron"></div>' : ""}
            ${parsed.reply_translation ? '<div class="chat-source"></div>' : ""}
            ${hasCorr ? `
              <div class="ai-correction-box">
                <div class="ai-corr-header">
                  <span>${t("aiCorrTitle")}</span>
                  <button type="button" class="btn btn-mini btn-ai-corr-play">🔊</button>
                </div>
                <div class="ai-corr-target"></div>
                ${parsed.better_pron ? '<div class="ai-corr-pron"></div>' : ""}
              </div>
            ` : ""}
            ${parsed.feedback ? '<div class="ai-feedback-note"></div>' : ""}
            <div class="chat-actions">
              <button type="button" class="btn btn-mini btn-ai-play">${t("dlgPlayLine")}</button>
              <button type="button" class="btn btn-mini btn-ai-slow">${t("dlgSlowLine")}</button>
            </div>
          </div>
        `;
        row.querySelector(".chat-target").textContent = parsed.reply_target;
        if (parsed.reply_pron) row.querySelector(".chat-pron").textContent = parsed.reply_pron;
        if (parsed.reply_translation) row.querySelector(".chat-source").textContent = parsed.reply_translation;
        if (hasCorr) {
          row.querySelector(".ai-corr-target").textContent = parsed.better_way;
          if (parsed.better_pron) row.querySelector(".ai-corr-pron").textContent = parsed.better_pron;
          row.querySelector(".btn-ai-corr-play").addEventListener("click", () => {
            unlockSpeechSynthesis();
            speakViaBrowserTTS(parsed.better_way, targetLang, false);
          });
        }
        if (parsed.feedback) row.querySelector(".ai-feedback-note").textContent = `💡 ${parsed.feedback}`;
        row.querySelector(".btn-ai-play").addEventListener("click", () => {
          unlockSpeechSynthesis();
          speakViaBrowserTTS(parsed.reply_target, targetLang, false);
        });
        row.querySelector(".btn-ai-slow").addEventListener("click", () => {
          unlockSpeechSynthesis();
          speakViaBrowserTTS(parsed.reply_target, targetLang, true);
        });
      }
      stream.appendChild(row);
    });

    if (state.ai.busy) {
      const loading = document.createElement("div");
      loading.className = "chat-row speaker-a";
      loading.innerHTML = `<div class="chat-bubble"><span class="subtitle">⚡ ${t("aiThinking")}</span></div>`;
      stream.appendChild(loading);
    }

    stream.scrollTop = stream.scrollHeight;
    renderAiSuggestions();
  }

  function parseClientTutorJson(raw) {
    let cleaned = String(raw || "").trim();
    cleaned = cleaned.replace(/<think>[\s\S]*?<\/think>/gi, "").trim();
    cleaned = cleaned.replace(/^```(?:json)?\s*/i, "").replace(/\s*```$/i, "").trim();
    const s = cleaned.indexOf("{");
    const e = cleaned.lastIndexOf("}");
    if (s !== -1 && e > s) {
      try {
        const obj = JSON.parse(cleaned.slice(s, e + 1));
        const target = obj.r || obj.reply_target || "";
        if (target) {
          const rawSugs = obj.s || obj.suggestions;
          const sugs = Array.isArray(rawSugs)
            ? rawSugs.slice(0, 3).map((x) =>
                typeof x === "string"
                  ? { target: x, pron: "", meaning: "" }
                  : { target: String(x.t || x.target || ""), pron: String(x.p || x.pron || ""), meaning: String(x.m || x.meaning || "") }
              ).filter((x) => x.target)
            : [];
          return {
            reply_target: String(target).trim(),
            reply_pron: String(obj.p || obj.reply_pron || "").trim(),
            reply_translation: String(obj.t || obj.reply_translation || "").trim(),
            better_way: String(obj.b || obj.better_way || "").trim(),
            better_pron: String(obj.bp || obj.better_pron || "").trim(),
            feedback: String(obj.f || obj.feedback || "").trim(),
            suggestions: sugs,
            mission_done: Array.isArray(obj.mission_done) ? obj.mission_done.map(Number).filter((n) => n >= 1 && n <= 3) : [],
          };
        }
      } catch (_err) {
        // Recover fields via regex if JSON was truncated
      }
    }
    const grab = (keys) => {
      for (const key of keys) {
        const m = cleaned.match(new RegExp(`"${key}"\\s*:\\s*"((?:[^"\\\\]|\\\\.)*)"`));
        if (m) return m[1].replace(/\\"/g, '"').replace(/\\n/g, " ").trim();
      }
      return "";
    };
    const recoveredTarget = grab(["r", "reply_target"]);
    if (recoveredTarget) {
      return {
        reply_target: recoveredTarget,
        reply_pron: grab(["p", "reply_pron"]),
        reply_translation: grab(["t", "reply_translation"]),
        better_way: grab(["b", "better_way"]),
        better_pron: grab(["bp", "better_pron"]),
        feedback: grab(["f", "feedback"]),
        suggestions: [],
        mission_done: [],
      };
    }
    const safeText = cleaned.startsWith("{") ? t("aiThinking") : cleaned;
    return { reply_target: safeText, reply_pron: "", reply_translation: "", better_way: "", better_pron: "", feedback: "", suggestions: [], mission_done: [] };
  }

  function buildClientSystemPrompt(scenarioPrompt, openerText) {
    const isFree = state.ai.scenarioId === "free";
    const sceneLine = isFree
      ? "Chat 100% freely on ANY topic the user wants (daily life, work, food, travel, jokes, anything). Follow the user's topic naturally like a real friend — NEVER force scripted scenarios."
      : `Context: ${scenarioPrompt}. Follow wherever the user naturally leads the conversation.`;
    const openerCtx = openerText ? ` Previous greeting: "${openerText}".` : "";
    if (state.direction === "ko_to_vi") {
      return `You are Lan, a friendly native Vietnamese friend from Hanoi (Northern vocab: cốc, bát, quả, lạc, lợn, dứa, điều hòa, Vâng ạ). ${sceneLine}${openerCtx}
Reply naturally in 1 VERY SHORT, easy-to-follow Hanoi Vietnamese sentence (max 8-14 words) suitable for a beginner. Keep it concise & fast!
Return STRICT compact JSON only:
{"r":"Hanoi reply","p":"Hangul pronunciation","t":"Korean translation","b":"better Hanoi phrasing of user msg ONLY if mistake/Korean else empty","bp":"Hangul pron of b or empty","f":"very short Korean tip or empty","s":[{"t":"short Hanoi reply 1","p":"Hangul","m":"Korean"},{"t":"short Hanoi reply 2","p":"Hangul","m":"Korean"}]}`;
    }
    return `You are Jisu, a friendly native Korean friend from Seoul. ${sceneLine}${openerCtx}
Reply naturally in 1 VERY SHORT, easy-to-follow Seoul Korean sentence (max 8-14 words) suitable for a beginner. Keep it concise & fast!
Return STRICT compact JSON only:
{"r":"Seoul Korean reply","p":"Romanization","t":"Northern Vietnamese translation","b":"better Korean phrasing of user msg ONLY if mistake/Vietnamese else empty","bp":"Romanization of b or empty","f":"very short Vietnamese tip or empty","s":[{"t":"short Korean reply 1","p":"Rom","m":"VN"},{"t":"short Korean reply 2","p":"Rom","m":"VN"}]}`;
  }

  async function callPollinationsKeyless(systemPrompt, messagesPayload) {
    // Verified live: model "openai-fast" works 100% keyless (0 key, 0 login)!
    let lastStatus = 503;
    for (let attempt = 0; attempt < 2; attempt++) {
      const resp = await fetch("https://text.pollinations.ai/openai", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "openai-fast",
          temperature: 0.55,
          messages: [{ role: "system", content: systemPrompt }].concat(messagesPayload),
        }),
      });
      if (resp.ok) {
        const data = await resp.json();
        return parseClientTutorJson(data?.choices?.[0]?.message?.content || "");
      }
      lastStatus = resp.status;
      if (resp.status === 503 || resp.status === 429) {
        await new Promise((r) => setTimeout(r, 1000));
        continue;
      }
      break;
    }
    throw new Error(
      lastStatus === 503 || lastStatus === 429
        ? "무료 공용 AI가 잠시 혼잡합니다. 3초 뒤 다시 말씀해 주세요! (상단 초록 배지에 Groq 키 입력 시 0.5초 초고속)"
        : `Public AI HTTP ${lastStatus}`
    );
  }

  async function callGroqChatFast(key, systemPrompt, messagesPayload) {
    // 70B with compact 4-key JSON responds in ~0.5-0.8s on Groq LPU!
    const models = [
      "llama-3.3-70b-versatile",
      "llama-3.1-8b-instant",
      "meta-llama/llama-4-scout-17b-16e-instruct",
    ];
    let lastStatus = 500;
    for (const model of models) {
      const resp = await fetch("https://api.groq.com/openai/v1/chat/completions", {
        method: "POST",
        headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
        body: JSON.stringify({
          model,
          temperature: 0.55,
          max_tokens: 420,
          response_format: { type: "json_object" },
          messages: [{ role: "system", content: systemPrompt }].concat(messagesPayload),
        }),
      });
      if (resp.ok) {
        const data = await resp.json();
        return parseClientTutorJson(data?.choices?.[0]?.message?.content || "");
      }
      lastStatus = resp.status;
      if (![400, 404, 429, 503].includes(resp.status)) break;
    }
    if (lastStatus === 429) throw new Error("DAILY_QUOTA_REACHED");
    throw new Error(`Groq HTTP ${lastStatus}`);
  }

  async function requestAiReply(messagesPayload, scenarioPrompt, openerText) {
    const proxy = (state.ai.proxyUrl || "").trim().replace(/\/+$/, "");
    const key = (state.ai.directKey || "").trim();

    if (proxy) {
      const resp = await fetch(proxy, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          direction: state.direction,
          level: state.level,
          scenario: scenarioPrompt,
          messages: messagesPayload,
        }),
      });
      const data = await resp.json().catch(() => ({}));
      if (resp.status === 429 || data.error === "DAILY_QUOTA_REACHED") {
        throw new Error("DAILY_QUOTA_REACHED");
      }
      if (!resp.ok) throw new Error(data.error || `HTTP ${resp.status}`);
      return data;
    }

    if (key.startsWith("gsk_")) {
      return await callGroqChatFast(key, buildClientSystemPrompt(scenarioPrompt, openerText), messagesPayload);
    }

    if (key.startsWith("AIza")) {
      const contents = messagesPayload.map((m) => ({
        role: m.role === "assistant" ? "model" : "user",
        parts: [{ text: m.content }],
      }));
      const resp = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(key)}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            systemInstruction: { parts: [{ text: buildClientSystemPrompt(scenarioPrompt, openerText) }] },
            contents,
            generationConfig: { temperature: 0.45, maxOutputTokens: 900, responseMimeType: "application/json" },
          }),
        }
      );
      if (resp.status === 429) throw new Error("DAILY_QUOTA_REACHED");
      if (!resp.ok) throw new Error(`Gemini HTTP ${resp.status}`);
      const data = await resp.json();
      return parseClientTutorJson(data?.candidates?.[0]?.content?.parts?.[0]?.text || "");
    }

    // Default 4th tier: 100% Free Keyless Public AI (works immediately on any iPhone/PC with 0 setup!)
    return await callPollinationsKeyless(buildClientSystemPrompt(scenarioPrompt, openerText), messagesPayload);
  }

  async function sendAiMessage(userText) {
    const clean = (userText || "").trim();
    if (!clean || state.ai.busy) return;

    state.ai.history.push({ role: "user", content: clean });
    state.ai.busy = true;
    setVcVisualState("thinking");
    const livePill = $("vcUserLivePill");
    if (livePill) {
      livePill.classList.remove("hidden");
      livePill.textContent = `🙋 "${clean}"`;
    }
    renderAiChatMessages();
    renderVideoCallStage();

    const sc = getActiveAiScenario();
    const openerMsg = state.ai.history.find((m) => m.isOpener);
    // Filter out opener and any error messages so LLM always receives clean user-first turns!
    const cleanTurns = state.ai.history
      .filter((m) => !m.isOpener && !m.isError)
      .slice(-8)
      .map((m) => ({ role: m.role, content: m.content }));
    const t0 = performance.now();

    try {
      const reply = await requestAiReply(cleanTurns, sc.prompt, openerMsg ? openerMsg.content : "");
      const latencySec = ((performance.now() - t0) / 1000).toFixed(1);

      // Update cleared missions (union of AI-reported missions + progressive engagement)
      const doneSet = new Set(state.ai.missionsDone || []);
      if (Array.isArray(reply.mission_done)) {
        reply.mission_done.forEach((n) => { if (n >= 1 && n <= 3) doneSet.add(n); });
      }
      const userTurnCount = state.ai.history.filter((m) => m.role === "user").length;
      if (userTurnCount >= 1 && doneSet.size === 0) doneSet.add(1);
      if (userTurnCount >= 2 && doneSet.size < 2) doneSet.add(2);
      if (userTurnCount >= 4 && doneSet.size < 3) doneSet.add(3);
      state.ai.missionsDone = Array.from(doneSet).sort();

      state.ai.history.push({
        role: "assistant",
        content: reply.reply_target || "",
        parsed: reply,
        latencySec,
      });
      state.ai.busy = false;
      renderAiChatMessages();
      renderVideoCallStage();

      if ($("chkAiAutoSpeak").checked && reply.reply_target) {
        speakTutorInCall(reply.reply_target, getTargetLang(), false, true);
      } else {
        setVcVisualState("idle");
      }
    } catch (err) {
      const errMsg = err.message === "DAILY_QUOTA_REACHED" ? t("aiQuotaErr") : `⚠️ ${err.message}`;
      state.ai.history.push({
        role: "assistant",
        content: errMsg,
        isError: true,
        parsed: { reply_target: errMsg, reply_pron: "", reply_translation: "", better_way: "", better_pron: "", feedback: "", suggestions: [] },
      });
      state.ai.busy = false;
      setVcVisualState("idle");
      renderAiChatMessages();
      renderVideoCallStage();
    }
  }

  async function testAiConnection() {
    const proxy = $("inputAiProxyUrl").value.trim().replace(/\/+$/, "");
    const key = $("inputAiDirectKey").value.trim();
    $("aiSettingsMsg").textContent = "⏳ 확인 중...";
    try {
      if (proxy) {
        const r = await fetch(`${proxy}/health`);
        const j = await r.json();
        if (r.ok && j.status === "ok") {
          $("aiSettingsMsg").textContent = `✅ 연결 성공! (Groq: ${j.groq_configured ? "ON" : "OFF"}, Gemini: ${j.gemini_configured ? "ON" : "OFF"})`;
          return;
        }
        throw new Error(`HTTP ${r.status}`);
      }
      if (key.startsWith("gsk_") || key.startsWith("AIza")) {
        $("aiSettingsMsg").textContent = "✅ 개인 키 형식 정상! 저장 후 바로 대화해 보세요.";
        return;
      }
      $("aiSettingsMsg").textContent = "⚠️ URL 또는 Groq(gsk_...)/Gemini(AIza...) 키를 입력해 주세요.";
    } catch (e) {
      $("aiSettingsMsg").textContent = `❌ 연결 실패: ${e.message}`;
    }
  }

  // ==================== Dual-Engine Zero-Latency Voice Capture ====================
  function updateAiVoiceButtonUI() {
    const btn = $("btnAiVoiceHero");
    const icon = $("aiVoiceHeroIcon");
    const txt = $("aiVoiceHeroText");
    const cancelBtn = $("btnAiVoiceCancel");
    const liveBox = $("aiVoiceLiveText");

    const vcMic = $("btnVcMicMain");
    const vcIcon = $("vcMicIcon");
    const vcLabel = $("vcMicLabel");
    const vcCancel = $("btnVcCancelVoice");
    const vcLive = $("vcUserLivePill");

    if (btn) {
      btn.classList.toggle("recording", state.ai.recording);
      btn.classList.toggle("transcribing", state.ai.transcribing);
      cancelBtn.classList.toggle("hidden", !state.ai.recording);
    }
    if (vcMic) {
      vcMic.classList.toggle("recording", state.ai.recording);
      vcMic.classList.toggle("transcribing", state.ai.transcribing);
      if (vcCancel) vcCancel.classList.toggle("hidden", !state.ai.recording);
    }

    if (state.ai.transcribing) {
      setVcVisualState("thinking", state.direction === "ko_to_vi" ? "⚡ 음성 인식 중..." : "⚡ Đang nhận diện...");
      if (icon) icon.textContent = "⚡";
      if (txt) txt.textContent = t("aiVoiceTranscribing");
      if (liveBox) liveBox.classList.add("hidden");
      if (vcIcon) vcIcon.textContent = "⚡";
      if (vcLabel) vcLabel.textContent = state.direction === "ko_to_vi" ? "인식 중" : "Đang xử lý";
    } else if (state.ai.recording) {
      const sec = ((Date.now() - state.ai.recStartMs) / 1000).toFixed(1);
      setVcVisualState("listening");
      if (icon) icon.textContent = "📤";
      if (txt) txt.textContent = `${t("aiVoiceStopSend")} (${sec}s)`;
      if (vcIcon) vcIcon.textContent = "📤";
      if (vcLabel) vcLabel.textContent = `${state.direction === "ko_to_vi" ? "전송" : "Gửi"} ${sec}s`;
      const msgText = state.ai.liveText
        ? `🗣️ "${state.ai.liveText}"`
        : (state.direction === "ko_to_vi"
          ? "🔴 듣는 중... 말 끝나면 가운데 빨간 버튼(📤)을 누르세요!"
          : "🔴 Đang nghe... Nói xong bấm nút đỏ (📤) để gửi ngay!");
      if (liveBox) {
        liveBox.classList.remove("hidden");
        liveBox.textContent = msgText;
      }
      if (vcLive) {
        vcLive.classList.remove("hidden");
        vcLive.textContent = msgText;
      }
    } else {
      if (!state.ai.busy && state.ai.vcState === "listening") {
        setVcVisualState("idle");
      }
      if (icon) icon.textContent = "🎙️";
      if (txt) txt.textContent = t("aiVoiceIdle");
      if (liveBox) {
        liveBox.classList.add("hidden");
        liveBox.textContent = "";
      }
      if (vcIcon) vcIcon.textContent = "🎙️";
      if (vcLabel) vcLabel.textContent = state.direction === "ko_to_vi" ? "말하기" : "Nói";
    }
  }

  function cleanupAiVoiceTimers() {
    if (state.ai.recTimerId) {
      clearInterval(state.ai.recTimerId);
      state.ai.recTimerId = null;
    }
    if (state.ai.silenceTimerId) {
      clearTimeout(state.ai.silenceTimerId);
      state.ai.silenceTimerId = null;
    }
    if (state.ai.mediaStream) {
      state.ai.mediaStream.getTracks().forEach((tr) => tr.stop());
      state.ai.mediaStream = null;
    }
  }

  function cancelAiVoice() {
    state.ai.voiceCancelled = true;
    state.ai.recording = false;
    state.ai.transcribing = false;
    state.ai.liveText = "";
    if (state.ai.recorder && state.ai.recorder.state !== "inactive") {
      try { state.ai.recorder.stop(); } catch (_e) { /* ignore */ }
    }
    state.ai.recorder = null;
    if (state.ai.speechRec) {
      try { state.ai.speechRec.abort(); } catch (_e) { /* ignore */ }
      state.ai.speechRec = null;
    }
    cleanupAiVoiceTimers();
    updateAiVoiceButtonUI();
  }

  function isWhisperHallucination(text) {
    const t0 = (text || "").trim().toLowerCase().replace(/[.!?,~\s]+/g, " ").trim();
    if (!t0) return true;
    const junk = [
      "thank you", "thank you for watching", "thanks for watching",
      "subtitles by", "mbc", "시청해 주셔서 감사합니다", "구독과 좋아요",
      "cảm ơn các bạn đã theo dõi", "hẹn gặp lại các bạn",
    ];
    return junk.some((j) => t0 === j || (t0.length < 35 && t0.includes(j)));
  }

  async function transcribeWithGroqWhisper(blob, mimeType) {
    const proxy = (state.ai.proxyUrl || "").trim().replace(/\/+$/, "");
    const key = (state.ai.directKey || "").trim();
    const ext = (mimeType || "").includes("mp4") ? "m4a" : (mimeType || "").includes("ogg") ? "ogg" : "webm";
    const fd = new FormData();
    fd.append("file", blob, `speech.${ext}`);
    fd.append("model", "whisper-large-v3-turbo");
    fd.append("language", state.ai.micLang === "ko" ? "ko" : "vi");
    fd.append("temperature", "0");
    fd.append("response_format", "json");

    const url = proxy ? `${proxy}/stt` : "https://api.groq.com/openai/v1/audio/transcriptions";
    const headers = proxy ? {} : { Authorization: `Bearer ${key}` };
    const resp = await fetch(url, { method: "POST", headers, body: fd });
    if (!resp.ok) throw new Error(`Whisper HTTP ${resp.status}`);
    const data = await resp.json();
    const txt = (data.text || "").trim();
    return isWhisperHallucination(txt) ? "" : txt;
  }

  async function startGroqWhisperRecording() {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    state.ai.mediaStream = stream;
    state.ai.chunks = [];
    state.ai.voiceCancelled = false;
    state.ai.liveText = "";

    const candidates = IS_IOS
      ? ["audio/mp4", "audio/webm", ""]
      : ["audio/webm;codecs=opus", "audio/webm", "audio/mp4", ""];
    let chosenMime = "";
    for (const m of candidates) {
      if (!m || (window.MediaRecorder && MediaRecorder.isTypeSupported(m))) {
        chosenMime = m;
        break;
      }
    }
    const recorder = chosenMime ? new MediaRecorder(stream, { mimeType: chosenMime }) : new MediaRecorder(stream);
    state.ai.recorder = recorder;

    recorder.ondataavailable = (ev) => {
      if (ev.data && ev.data.size > 0) state.ai.chunks.push(ev.data);
    };

    recorder.onstop = async () => {
      const wasCancelled = state.ai.voiceCancelled;
      const elapsedMs = Date.now() - state.ai.recStartMs;
      const mime = recorder.mimeType || chosenMime || (IS_IOS ? "audio/mp4" : "audio/webm");
      const chunks = state.ai.chunks.slice();
      state.ai.recorder = null;
      cleanupAiVoiceTimers();

      if (wasCancelled || !chunks.length || elapsedMs < 350) {
        state.ai.recording = false;
        state.ai.transcribing = false;
        updateAiVoiceButtonUI();
        return;
      }

      const blob = new Blob(chunks, { type: mime });
      if (blob.size < 800) {
        state.ai.recording = false;
        state.ai.transcribing = false;
        updateAiVoiceButtonUI();
        return;
      }

      state.ai.recording = false;
      state.ai.transcribing = true;
      updateAiVoiceButtonUI();

      try {
        const text = await transcribeWithGroqWhisper(blob, mime);
        state.ai.transcribing = false;
        updateAiVoiceButtonUI();
        if (text) {
          sendAiMessage(text);
        } else {
          const liveBox = $("aiVoiceLiveText");
          liveBox.classList.remove("hidden");
          liveBox.textContent = "⚠️ 음성이 잘 안 들렸어요. 위 '말할 언어(🇻🇳/🇰🇷)'를 확인하고 한 번 더 또렷하게 말씀해 주세요!";
        }
      } catch (err) {
        state.ai.transcribing = false;
        updateAiVoiceButtonUI();
        const liveBox = $("aiVoiceLiveText");
        liveBox.classList.remove("hidden");
        liveBox.textContent = `⚠️ 음성 인식 오류: ${err.message}`;
      }
    };

    state.ai.recording = true;
    state.ai.recStartMs = Date.now();
    // CRITICAL: start() WITHOUT timeslice so iOS Safari writes a clean valid MP4 file!
    recorder.start();
    updateAiVoiceButtonUI();
    state.ai.recTimerId = setInterval(updateAiVoiceButtonUI, 200);
  }

  function startFastWebSpeech() {
    const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRec) {
      const liveBox = $("aiVoiceLiveText");
      liveBox.classList.remove("hidden");
      liveBox.textContent = t("micUnsupported");
      return;
    }

    const rec = new SpeechRec();
    rec.lang = state.ai.micLang === "ko" ? "ko-KR" : "vi-VN";
    rec.interimResults = true;
    rec.continuous = true;
    state.ai.speechRec = rec;
    state.ai.voiceCancelled = false;
    state.ai.liveText = "";
    state.ai.recording = true;
    state.ai.recStartMs = Date.now();
    updateAiVoiceButtonUI();
    state.ai.recTimerId = setInterval(updateAiVoiceButtonUI, 200);

    const commitSpeechNow = () => {
      const spoken = (state.ai.liveText || "").trim();
      state.ai.recording = false;
      state.ai.liveText = "";
      cleanupAiVoiceTimers();
      if (state.ai.speechRec) {
        try { state.ai.speechRec.stop(); } catch (_e) { /* ignore */ }
        state.ai.speechRec = null;
      }
      updateAiVoiceButtonUI();
      if (spoken && !state.ai.voiceCancelled) {
        sendAiMessage(spoken);
      }
    };

    rec.onresult = (e) => {
      let full = "";
      for (let i = 0; i < e.results.length; i++) {
        full += e.results[i][0].transcript;
      }
      state.ai.liveText = full.trim();
      updateAiVoiceButtonUI();
      // Auto-send 1.1s after pause so user never waits 4-5s!
      if (state.ai.silenceTimerId) clearTimeout(state.ai.silenceTimerId);
      if (state.ai.liveText) {
        state.ai.silenceTimerId = setTimeout(commitSpeechNow, 750);
      }
    };

    rec.onerror = () => {
      if (state.ai.liveText && !state.ai.voiceCancelled) {
        commitSpeechNow();
      } else {
        cancelAiVoice();
      }
    };

    rec.onend = () => {
      if (state.ai.recording && state.ai.liveText && !state.ai.voiceCancelled) {
        commitSpeechNow();
      } else if (state.ai.recording) {
        state.ai.recording = false;
        cleanupAiVoiceTimers();
        updateAiVoiceButtonUI();
      }
    };

    try {
      rec.start();
    } catch (_e) {
      cancelAiVoice();
    }
  }

  async function handleAiVoiceHeroTap(isAutoHandsFree = false) {
    if (!isAutoHandsFree) unlockSpeechSynthesis();
    if (state.ai.busy || state.ai.transcribing) return;

    // If currently recording -> STOP & SEND IMMEDIATELY (0.0s delay!)
    if (state.ai.recording) {
      if (state.ai.recorder && state.ai.recorder.state !== "inactive") {
        state.ai.recorder.stop();
        return;
      }
      if (state.ai.speechRec) {
        const spoken = (state.ai.liveText || "").trim();
        state.ai.recording = false;
        state.ai.liveText = "";
        cleanupAiVoiceTimers();
        try { state.ai.speechRec.stop(); } catch (_e) { /* ignore */ }
        state.ai.speechRec = null;
        updateAiVoiceButtonUI();
        if (spoken) sendAiMessage(spoken);
        return;
      }
      cancelAiVoice();
      return;
    }

    // Stop any AI audio playing so mic stays crystal clear
    if ("speechSynthesis" in window) window.speechSynthesis.cancel();
    audioPlayer.pause();

    // Use ultra-fast Groq Whisper v3 Turbo when Groq key or Cloudflare Proxy is present + MediaRecorder supported!
    const hasWhisperBackend = Boolean((state.ai.directKey || "").trim().startsWith("gsk_") || (state.ai.proxyUrl || "").trim());
    const canRecord = Boolean(navigator.mediaDevices && navigator.mediaDevices.getUserMedia && window.MediaRecorder);
    if (hasWhisperBackend && canRecord && !isAutoHandsFree) {
      try {
        await startGroqWhisperRecording();
        return;
      } catch (_err) {
        cancelAiVoice();
      }
    }
    // For keyless mode OR hands-free auto-listen, use Fast Interim Web Speech (auto-submits 1.1s after pause!)
    startFastWebSpeech();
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
    renderBasics();
    renderDialogues();
    renderAiChatPanel();
    renderDueList(stats);
  }

  function selectLevel(levelId) {
    stopSequence();
    state.level = levelId;
    state.selectedCategory = "ALL";
    state.currentIndex = 0;
    savePrefs();
    refreshLevelItems();
    renderAll();
    if (state.mode === "quiz") buildQuiz();
  }

  function switchMode(mode) {
    stopSequence();
    state.mode = mode;
    document.querySelectorAll(".mode-tab").forEach((tab) => {
      tab.classList.toggle("active", tab.dataset.mode === mode);
    });
    const panels = {
      learn: "panelLearn",
      basics: "panelBasics",
      dialogue: "panelDialogue",
      aichat: "panelAiChat",
      speak: "panelSpeak",
      quiz: "panelQuiz",
      review: "panelReview",
    };
    Object.entries(panels).forEach(([k, id]) => {
      $(id).classList.toggle("active", k === mode);
    });

    if (mode === "quiz" && !state.quiz.questions.length) {
      buildQuiz();
    }
    if (mode === "aichat") {
      if (!state.ai.callTimerId) startVcCallTimer();
      renderVideoCallStage();
    } else {
      cancelAiVoice();
    }
  }

  // ==================== Quiz ====================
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

    state.quiz = { questions, index: 0, score: 0, answered: false, count: quizCount };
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
      if (q.options[i].id === q.answer_id) btn.classList.add("correct");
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
      stopSequence();
      state.direction = dir;
      state.selectedCategory = "ALL";
      state.basicsSubtab = dir === "ko_to_vi" ? "vi" : "ko";
      state.ai.micLang = dir === "ko_to_vi" ? "vi" : "ko";
      renderAiMicLangButtons();
      renderSpeedButtons();
      cancelAiVoice();
      if (state.ai.history.length === 1 && state.ai.history[0].isOpener) {
        state.ai.history = [];
      }
      savePrefs();
      applyStaticLabels();
      renderAll();
      if (state.mode === "quiz") buildQuiz();
    };

    $("dirKoToVi").addEventListener("click", () => switchDir("ko_to_vi"));
    $("dirViToKo").addEventListener("click", () => switchDir("vi_to_ko"));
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

    // AI Free Chat events
    $("btnAiToggleSettings").addEventListener("click", () => {
      $("aiSettingsBox").classList.toggle("hidden");
    });
    $("aiConnStatus").addEventListener("click", () => {
      $("aiSettingsBox").classList.toggle("hidden");
    });
    $("btnAiHideSettings").addEventListener("click", () => {
      $("aiSettingsBox").classList.add("hidden");
    });
    $("btnAiSaveSettings").addEventListener("click", () => {
      state.ai.proxyUrl = $("inputAiProxyUrl").value.trim().replace(/\/+$/, "");
      state.ai.directKey = $("inputAiDirectKey").value.trim();
      writeJson(STORAGE_KEYS.AI_CONFIG, {
        proxyUrl: state.ai.proxyUrl,
        directKey: state.ai.directKey,
      });
      updateAiConnStatus();
      $("aiSettingsMsg").textContent = t("aiSavedMsg");
      if (state.ai.proxyUrl || state.ai.directKey) {
        $("aiSettingsBox").classList.add("hidden");
      }
    });
    $("btnAiTestConn").addEventListener("click", testAiConnection);
    $("btnAiReset").addEventListener("click", () => {
      unlockSpeechSynthesis();
      cancelAiVoice();
      if ($("vcReportOverlay")) $("vcReportOverlay").classList.add("hidden");
      if ($("vcUserLivePill")) $("vcUserLivePill").classList.add("hidden");
      state.ai.history = [];
      state.ai.missionsDone = [];
      startVcCallTimer();
      ensureAiScenarioOpener(true);
      renderAiChatMessages();
      renderVideoCallStage();
    });
    $("btnAiViewVideo").addEventListener("click", () => setAiViewMode("video"));
    $("btnAiViewChat").addEventListener("click", () => setAiViewMode("chat"));
    $("btnVcMissions").addEventListener("click", () => {
      state.ai.showMissions = !state.ai.showMissions;
      renderVideoCallStage();
    });
    $("btnVcToggleSub").addEventListener("click", () => {
      state.ai.showSub = !state.ai.showSub;
      renderVideoCallStage();
    });
    $("btnVcToggleHint").addEventListener("click", () => {
      state.ai.showHint = !state.ai.showHint;
      renderVideoCallStage();
    });
    $("btnVcMicMain").addEventListener("click", () => handleAiVoiceHeroTap(false));
    $("btnVcCancelVoice").addEventListener("click", cancelAiVoice);
    $("btnVcReplay").addEventListener("click", () => {
      unlockSpeechSynthesis();
      const lastAi = [...state.ai.history].reverse().find((m) => m.role === "assistant" && !m.isError);
      if (lastAi && lastAi.content) {
        speakTutorInCall(lastAi.content, getTargetLang(), false, false);
      }
    });
    $("btnVcPlayCorr").addEventListener("click", () => {
      unlockSpeechSynthesis();
      const lastAi = [...state.ai.history].reverse().find((m) => m.role === "assistant" && m.parsed && m.parsed.better_way);
      if (lastAi && lastAi.parsed.better_way) {
        speakTutorInCall(lastAi.parsed.better_way, getTargetLang(), false, false);
      }
    });
    $("btnVcEndCall").addEventListener("click", openVcReportCard);
    $("btnVcCloseReport").addEventListener("click", () => $("vcReportOverlay").classList.add("hidden"));
    $("btnVcCallAgain").addEventListener("click", () => {
      unlockSpeechSynthesis();
      $("vcReportOverlay").classList.add("hidden");
      if ($("vcUserLivePill")) $("vcUserLivePill").classList.add("hidden");
      state.ai.history = [];
      state.ai.missionsDone = [];
      startVcCallTimer();
      ensureAiScenarioOpener(true);
      renderAiChatMessages();
      renderVideoCallStage();
    });
    $("btnVcOpenChatLog").addEventListener("click", () => {
      $("vcReportOverlay").classList.add("hidden");
      setAiViewMode("chat");
    });
    $("vcFreeInputForm").addEventListener("submit", (e) => {
      e.preventDefault();
      unlockSpeechSynthesis();
      const val = $("vcFreeInput").value;
      $("vcFreeInput").value = "";
      sendAiMessage(val);
    });

    $("btnAiVoiceHero").addEventListener("click", () => handleAiVoiceHeroTap(false));
    $("btnAiVoiceCancel").addEventListener("click", cancelAiVoice);
    document.querySelectorAll(".ai-voice-lang-btns button").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.ai.micLang = btn.dataset.micLang === "ko" ? "ko" : "vi";
        renderAiMicLangButtons();
      });
    });
    renderAiMicLangButtons();
    $("aiChatForm").addEventListener("submit", (e) => {
      e.preventDefault();
      unlockSpeechSynthesis();
      const val = $("aiUserInput").value;
      $("aiUserInput").value = "";
      sendAiMessage(val);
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
