(() => {
  "use strict";

  /**
   * Rich Illustrated SVG Scene Engine (v8.1)
   * Renders full-bleed, multi-layered vector scenery matched to every category/topic
   * across all 2,000 items. 100% local, 0ms instant load, crisp Retina vector, zero external calls.
   */

  const THEMES = {
    nature: {
      bg: ["#0ea5e9", "#38bdf8", "#86efac"],
      badgeBg: "rgba(15, 118, 110, 0.78)",
      ring: "rgba(255,255,255,0.92)",
      svg: `
        <defs>
          <linearGradient id="g-nat" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#38bdf8"/>
            <stop offset="62%" stop-color="#bae6fd"/>
            <stop offset="100%" stop-color="#86efac"/>
          </linearGradient>
        </defs>
        <rect width="400" height="150" fill="url(#g-nat)"/>
        <circle cx="340" cy="34" r="24" fill="#fde047" opacity="0.92"/>
        <circle cx="340" cy="34" r="36" fill="#fef08a" opacity="0.32"/>
        <g fill="#ffffff" opacity="0.82">
          <ellipse cx="78" cy="34" rx="28" ry="11"/><ellipse cx="96" cy="28" rx="18" ry="10"/>
          <ellipse cx="265" cy="42" rx="22" ry="8"/><ellipse cx="280" cy="38" rx="14" ry="7"/>
        </g>
        <path d="M0 112 Q90 72 195 104 T400 96 L400 150 L0 150 Z" fill="#4ade80"/>
        <path d="M0 126 Q130 92 260 122 T400 114 L400 150 L0 150 Z" fill="#22c55e"/>
        <polygon points="48,118 62,82 76,118" fill="#15803d" opacity="0.85"/>
        <polygon points="326,120 342,78 358,120" fill="#166534" opacity="0.8"/>
        <polygon points="354,124 366,92 378,124" fill="#15803d" opacity="0.9"/>
      `,
    },
    ocean: {
      bg: ["#0284c7", "#38bdf8", "#06b6d4"],
      badgeBg: "rgba(3, 105, 161, 0.8)",
      ring: "rgba(255,255,255,0.92)",
      svg: `
        <defs>
          <linearGradient id="g-ocn" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#0284c7"/>
            <stop offset="55%" stop-color="#7dd3fc"/>
            <stop offset="100%" stop-color="#06b6d4"/>
          </linearGradient>
        </defs>
        <rect width="400" height="150" fill="url(#g-ocn)"/>
        <circle cx="332" cy="36" r="22" fill="#fef08a" opacity="0.92"/>
        <path d="M0 98 Q50 86 100 98 T200 98 T300 98 T400 98 L400 150 L0 150 Z" fill="#0ea5e9" opacity="0.82"/>
        <path d="M0 116 Q60 104 120 116 T240 116 T360 116 T400 114 L400 150 L0 150 Z" fill="#0369a1" opacity="0.88"/>
        <path d="M62 84 L62 60 L82 80 Z" fill="#ffffff" opacity="0.9"/>
        <path d="M52 84 L86 84 L79 92 L58 92 Z" fill="#f97316"/>
        <path d="M295 52 Q302 46 308 52 Q314 46 320 52" fill="none" stroke="#ffffff" stroke-width="2" stroke-linecap="round"/>
      `,
    },
    food: {
      bg: ["#f97316", "#fb923c", "#fde68a"],
      badgeBg: "rgba(180, 83, 9, 0.82)",
      ring: "rgba(255,255,255,0.95)",
      svg: `
        <defs>
          <linearGradient id="g-food" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#fb923c"/>
            <stop offset="55%" stop-color="#fdba74"/>
            <stop offset="100%" stop-color="#fef08a"/>
          </linearGradient>
        </defs>
        <rect width="400" height="150" fill="url(#g-food)"/>
        <g opacity="0.22" fill="#ffffff">
          <rect x="0" y="0" width="40" height="32" rx="8"/><rect x="80" y="0" width="40" height="32" rx="8"/>
          <rect x="160" y="0" width="40" height="32" rx="8"/><rect x="240" y="0" width="40" height="32" rx="8"/>
          <rect x="320" y="0" width="40" height="32" rx="8"/>
        </g>
        <rect x="0" y="108" width="400" height="42" fill="#b45309" opacity="0.32"/>
        <path d="M72 95 Q64 78 74 64 Q82 52 72 40" fill="none" stroke="#ffffff" stroke-width="3" stroke-linecap="round" opacity="0.6"/>
        <path d="M328 96 Q320 80 330 66 Q338 54 328 42" fill="none" stroke="#ffffff" stroke-width="3" stroke-linecap="round" opacity="0.6"/>
        <circle cx="52" cy="118" r="16" fill="#ffffff" opacity="0.24"/>
        <circle cx="348" cy="114" r="22" fill="#ffffff" opacity="0.22"/>
      `,
    },
    travel: {
      bg: ["#2563eb", "#60a5fa", "#dbeafe"],
      badgeBg: "rgba(30, 64, 175, 0.82)",
      ring: "rgba(255,255,255,0.94)",
      svg: `
        <defs>
          <linearGradient id="g-trv" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#1d4ed8"/>
            <stop offset="55%" stop-color="#3b82f6"/>
            <stop offset="100%" stop-color="#93c5fd"/>
          </linearGradient>
        </defs>
        <rect width="400" height="150" fill="url(#g-trv)"/>
        <path d="M22 118 Q180 18 372 46" fill="none" stroke="#ffffff" stroke-width="2.5" stroke-dasharray="6 6" opacity="0.72"/>
        <g fill="#ffffff" opacity="0.28">
          <ellipse cx="64" cy="42" rx="34" ry="12"/><ellipse cx="86" cy="36" rx="22" ry="10"/>
          <ellipse cx="322" cy="106" rx="44" ry="14"/><ellipse cx="346" cy="98" rx="26" ry="12"/>
        </g>
        <g fill="#1e3a8a" opacity="0.25">
          <rect x="24" y="96" width="22" height="54"/><rect x="52" y="82" width="18" height="68"/>
          <rect x="330" y="90" width="20" height="60"/><rect x="356" y="76" width="24" height="74"/>
        </g>
      `,
    },
    factory: {
      bg: ["#1e293b", "#334155", "#0ea5e9"],
      badgeBg: "rgba(15, 23, 42, 0.82)",
      ring: "rgba(255,255,255,0.94)",
      svg: `
        <defs>
          <linearGradient id="g-fac" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#0f172a"/>
            <stop offset="58%" stop-color="#1e3a8a"/>
            <stop offset="100%" stop-color="#0284c7"/>
          </linearGradient>
        </defs>
        <rect width="400" height="150" fill="url(#g-fac)"/>
        <g stroke="#38bdf8" stroke-width="1" opacity="0.18">
          <line x1="0" y1="30" x2="400" y2="30"/><line x1="0" y1="60" x2="400" y2="60"/>
          <line x1="0" y1="90" x2="400" y2="90"/><line x1="0" y1="120" x2="400" y2="120"/>
          <line x1="80" y1="0" x2="80" y2="150"/><line x1="160" y1="0" x2="160" y2="150"/>
          <line x1="240" y1="0" x2="240" y2="150"/><line x1="320" y1="0" x2="320" y2="150"/>
        </g>
        <path d="M0 150 L0 102 L48 82 L48 102 L96 82 L96 102 L144 82 L144 150 Z" fill="#0f172a" opacity="0.45"/>
        <circle cx="340" cy="108" r="28" fill="none" stroke="#38bdf8" stroke-width="6" stroke-dasharray="10 6" opacity="0.38"/>
        <circle cx="340" cy="108" r="11" fill="#38bdf8" opacity="0.32"/>
      `,
    },
    business: {
      bg: ["#1e3a8a", "#4338ca", "#6366f1"],
      badgeBg: "rgba(30, 27, 75, 0.8)",
      ring: "rgba(255,255,255,0.94)",
      svg: `
        <defs>
          <linearGradient id="g-biz" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#1e1b4b"/>
            <stop offset="52%" stop-color="#3730a3"/>
            <stop offset="100%" stop-color="#4f46e5"/>
          </linearGradient>
        </defs>
        <rect width="400" height="150" fill="url(#g-biz)"/>
        <g fill="#ffffff" opacity="0.12">
          <rect x="20" y="76" width="26" height="74" rx="3"/><rect x="52" y="54" width="28" height="96" rx="3"/>
          <rect x="312" y="64" width="26" height="86" rx="3"/><rect x="344" y="44" width="32" height="106" rx="3"/>
        </g>
        <polyline points="24,122 92,98 152,108 238,68 310,74 374,34" fill="none" stroke="#34d399" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" opacity="0.72"/>
        <circle cx="374" cy="34" r="5" fill="#6ee7b7"/>
      `,
    },
    health: {
      bg: ["#0d9488", "#14b8a6", "#5eead4"],
      badgeBg: "rgba(15, 118, 110, 0.82)",
      ring: "rgba(255,255,255,0.95)",
      svg: `
        <defs>
          <linearGradient id="g-hlth" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#0f766e"/>
            <stop offset="55%" stop-color="#14b8a6"/>
            <stop offset="100%" stop-color="#5eead4"/>
          </linearGradient>
        </defs>
        <rect width="400" height="150" fill="url(#g-hlth)"/>
        <polyline points="0,92 64,92 80,62 96,114 114,84 134,92 266,92 284,60 302,116 318,86 336,92 400,92" fill="none" stroke="#ffffff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" opacity="0.42"/>
        <g fill="#ffffff" opacity="0.24">
          <rect x="44" y="34" width="24" height="8" rx="3"/><rect x="52" y="26" width="8" height="24" rx="3"/>
          <rect x="330" y="106" width="24" height="8" rx="3"/><rect x="338" y="98" width="8" height="24" rx="3"/>
        </g>
      `,
    },
    school: {
      bg: ["#166534", "#15803d", "#22c55e"],
      badgeBg: "rgba(20, 83, 45, 0.82)",
      ring: "rgba(255,255,255,0.94)",
      svg: `
        <defs>
          <linearGradient id="g-sch" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#14532d"/>
            <stop offset="55%" stop-color="#15803d"/>
            <stop offset="100%" stop-color="#0d9488"/>
          </linearGradient>
        </defs>
        <rect width="400" height="150" fill="url(#g-sch)"/>
        <rect x="12" y="12" width="376" height="126" rx="14" fill="none" stroke="#fde68a" stroke-width="2" stroke-dasharray="8 6" opacity="0.34"/>
        <g fill="#fef08a" opacity="0.52">
          <circle cx="56" cy="46" r="5"/><circle cx="78" cy="108" r="4"/>
          <circle cx="338" cy="42" r="6"/><circle cx="352" cy="104" r="4"/>
        </g>
        <text x="36" y="114" fill="#ffffff" opacity="0.16" font-size="28" font-weight="900">ABC</text>
        <text x="312" y="116" fill="#ffffff" opacity="0.16" font-size="26" font-weight="900">가나다</text>
      `,
    },
    home: {
      bg: ["#ea580c", "#f59e0b", "#fcd34d"],
      badgeBg: "rgba(154, 52, 18, 0.8)",
      ring: "rgba(255,255,255,0.95)",
      svg: `
        <defs>
          <linearGradient id="g-hom" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#f59e0b"/>
            <stop offset="55%" stop-color="#fb923c"/>
            <stop offset="100%" stop-color="#fda4af"/>
          </linearGradient>
        </defs>
        <rect width="400" height="150" fill="url(#g-hom)"/>
        <rect x="34" y="34" width="56" height="56" rx="8" fill="#fef3c7" opacity="0.35"/>
        <line x1="62" y1="34" x2="62" y2="90" stroke="#ffffff" stroke-width="2" opacity="0.45"/>
        <line x1="34" y1="62" x2="90" y2="62" stroke="#ffffff" stroke-width="2" opacity="0.45"/>
        <path d="M300 150 L300 94 L344 64 L388 94 L388 150 Z" fill="#ffffff" opacity="0.22"/>
        <rect x="0" y="122" width="400" height="28" fill="#9a3412" opacity="0.22"/>
      `,
    },
    shopping: {
      bg: ["#db2777", "#ec4899", "#f472b6"],
      badgeBg: "rgba(157, 23, 77, 0.82)",
      ring: "rgba(255,255,255,0.95)",
      svg: `
        <defs>
          <linearGradient id="g-shp" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#be185d"/>
            <stop offset="55%" stop-color="#ec4899"/>
            <stop offset="100%" stop-color="#a855f7"/>
          </linearGradient>
        </defs>
        <rect width="400" height="150" fill="url(#g-shp)"/>
        <circle cx="58" cy="44" r="34" fill="#ffffff" opacity="0.14"/>
        <circle cx="348" cy="108" r="46" fill="#ffffff" opacity="0.15"/>
        <g fill="#fef08a" opacity="0.65">
          <polygon points="82,92 86,100 94,104 86,108 82,116 78,108 70,104 78,100"/>
          <polygon points="326,34 330,42 338,46 330,50 326,58 322,50 314,46 322,42"/>
        </g>
      `,
    },
    play: {
      bg: ["#7c3aed", "#ec4899", "#fbbf24"],
      badgeBg: "rgba(109, 40, 217, 0.82)",
      ring: "rgba(255,255,255,0.95)",
      svg: `
        <defs>
          <linearGradient id="g-ply" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#8b5cf6"/>
            <stop offset="50%" stop-color="#ec4899"/>
            <stop offset="100%" stop-color="#f59e0b"/>
          </linearGradient>
        </defs>
        <rect width="400" height="150" fill="url(#g-ply)"/>
        <g opacity="0.45">
          <circle cx="48" cy="42" r="10" fill="#fde047"/><circle cx="94" cy="112" r="8" fill="#67e8f9"/>
          <rect x="318" y="32" width="16" height="16" rx="4" transform="rotate(24 326 40)" fill="#86efac"/>
          <circle cx="356" cy="104" r="14" fill="#fbcfe8"/><rect x="60" y="84" width="12" height="12" rx="3" transform="rotate(-18 66 90)" fill="#ffffff"/>
        </g>
      `,
    },
    hanoi: {
      bg: ["#b91c1c", "#dc2626", "#f59e0b"],
      badgeBg: "rgba(127, 29, 29, 0.82)",
      ring: "rgba(255,255,255,0.95)",
      svg: `
        <defs>
          <linearGradient id="g-han" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#991b1b"/>
            <stop offset="55%" stop-color="#dc2626"/>
            <stop offset="100%" stop-color="#f59e0b"/>
          </linearGradient>
        </defs>
        <rect width="400" height="150" fill="url(#g-han)"/>
        <circle cx="332" cy="42" r="24" fill="#fde047" opacity="0.88"/>
        <path d="M0 120 Q100 108 200 120 T400 116 L400 150 L0 150 Z" fill="#7f1d1d" opacity="0.45"/>
        <path d="M40 120 Q72 88 104 120" fill="none" stroke="#fef08a" stroke-width="3.5" opacity="0.72"/>
        <polygon points="326,118 344,86 362,118" fill="#fef08a" opacity="0.34"/>
        <polygon points="332,96 344,74 356,96" fill="#fef08a" opacity="0.45"/>
      `,
    },
    warm: {
      bg: ["#2563eb", "#4f46e5", "#06b6d4"],
      badgeBg: "rgba(30, 64, 175, 0.8)",
      ring: "rgba(255,255,255,0.95)",
      svg: `
        <defs>
          <linearGradient id="g-wrm" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#3b82f6"/>
            <stop offset="55%" stop-color="#6366f1"/>
            <stop offset="100%" stop-color="#38bdf8"/>
          </linearGradient>
        </defs>
        <rect width="400" height="150" fill="url(#g-wrm)"/>
        <circle cx="200" cy="75" r="88" fill="#ffffff" opacity="0.1"/>
        <circle cx="62" cy="36" r="26" fill="#ffffff" opacity="0.14"/>
        <circle cx="344" cy="116" r="38" fill="#ffffff" opacity="0.14"/>
        <path d="M0 126 Q110 98 220 124 T400 110 L400 150 L0 150 Z" fill="#ffffff" opacity="0.16"/>
      `,
    },
    listen: {
      bg: ["#0f172a", "#1d4ed8", "#7c3aed"],
      badgeBg: "rgba(30, 41, 59, 0.85)",
      ring: "rgba(255,255,255,0.95)",
      svg: `
        <defs>
          <linearGradient id="g-lst" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#0f172a"/>
            <stop offset="50%" stop-color="#1d4ed8"/>
            <stop offset="100%" stop-color="#7c3aed"/>
          </linearGradient>
        </defs>
        <rect width="400" height="150" fill="url(#g-lst)"/>
        <g stroke="#38bdf8" stroke-width="3" stroke-linecap="round" opacity="0.5">
          <line x1="48" y1="62" x2="48" y2="88"/><line x1="62" y1="48" x2="62" y2="102"/>
          <line x1="76" y1="36" x2="76" y2="114"/><line x1="90" y1="54" x2="90" y2="96"/>
          <line x1="104" y1="64" x2="104" y2="86"/>
          <line x1="296" y1="64" x2="296" y2="86"/><line x1="310" y1="52" x2="310" y2="98"/>
          <line x1="324" y1="36" x2="324" y2="114"/><line x1="338" y1="48" x2="338" y2="102"/>
          <line x1="352" y1="62" x2="352" y2="88"/>
        </g>
      `,
    },
  };

  function pickThemeKey(item, forceKey) {
    if (forceKey && THEMES[forceKey]) return forceKey;
    if (!item) return "warm";
    const text = `${item.category_ko || ""} ${item.category_vi || ""} ${item.ko || ""} ${item.vi || ""}`.toLowerCase();
    if (/바다|해변|수영|하롱|물고기|고래|상어|돌고래|biển|hạ long|cá/.test(text)) return "ocean";
    if (/동물|자연|계절|날씨|숲|환경|나무|꽃|곤충|공룡|động vật|thiên nhiên|môi trường/.test(text)) return "nature";
    if (/음식|과일|간식|요리|맛집|카페|식당|커피|쌀국수|đồ ăn|ẩm thực|cà phê|nấu ăn/.test(text)) return "food";
    if (/공항|여행|탈것|교통|호텔|비행|기차|sân bay|du lịch|phương tiện/.test(text)) return "travel";
    if (/공장|품질|설비|무역|물류|안전|디지털|nhà máy|chất lượng|xuất nhập khẩu|công nghệ/.test(text)) return "factory";
    if (/비즈니스|회의|협상|은행|세금|계약|재무|인사·노무|노무|리더십|직업|họp|ngân hàng|hợp đồng|nhân sự|nghề/.test(text)) return "business";
    if (/병원|약국|건강|스포츠|운동|신체|bệnh viện|sức khỏe|thể thao/.test(text)) return "health";
    if (/학교|수업|학업|진로|과목|문법|숫자|모양|색깔|trường học|học tập|mẫu câu/.test(text)) return "school";
    if (/집|가족|주거|생활|소지품|예절|동작|nhà|gia đình|đời sống|thói quen/.test(text)) return "home";
    if (/쇼핑|트렌드|시장|옷|가격|mua sắm|xu hướng/.test(text)) return "shopping";
    if (/놀이|예술|취미|문화|음악|악기|동화|đồ chơi|nghệ thuật|sở thích/.test(text)) return "play";
    if (/하노이|현지|명절|추석|설날|한복|아오자이|hà nội|văn hóa|tết/.test(text)) return "hanoi";
    return "warm";
  }

  let _svgUid = 0;

  function renderVisualBanner(container, opts) {
    if (!container) return;
    const {
      item = null,
      emoji = "⭐",
      badgeLeft = "",
      badgeRight = "",
      subtitle = "",
      forceTheme = null,
      compact = false,
      onClick = null,
    } = opts || {};

    const key = pickThemeKey(item, forceTheme);
    const theme = THEMES[key] || THEMES.warm;
    const uid = ++_svgUid;
    const uniqueSvg = theme.svg
      .replace(/id="g-([^"]+)"/g, `id="g-${uid}-$1"`)
      .replace(/url\(#g-([^)]+)\)/g, `url(#g-${uid}-$1)`);

    container.className = `visual-hero ${compact ? "visual-hero-compact" : ""} ${onClick ? "visual-hero-clickable" : ""}`;
    container.innerHTML = `
      <svg class="visual-hero-bg" viewBox="0 0 400 150" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        ${uniqueSvg}
      </svg>
      <div class="visual-hero-overlay">
        <div class="visual-hero-top">
          ${badgeLeft ? `<span class="vh-pill" style="background:${theme.badgeBg}">${badgeLeft}</span>` : `<span></span>`}
          ${badgeRight ? `<span class="vh-pill vh-pill-right">${badgeRight}</span>` : ``}
        </div>
        <div class="visual-hero-center">
          <div class="vh-medallion" style="border-color:${theme.ring}">
            <span class="vh-emoji">${emoji}</span>
          </div>
          ${subtitle && !compact ? `<div class="vh-sub">${subtitle}</div>` : ``}
        </div>
      </div>
    `;
    container.onclick = typeof onClick === "function" ? onClick : null;
  }

  window.KR_VN_VISUALS = {
    renderVisualBanner,
    pickThemeKey,
  };
})();
