/* ==========================================================================
   STAGE 05 — 수술실 (Operating Room · OR 7: 멸균의 경계와 타임아웃)
   Evidence-Based Care Bundles Applied:
     1) IPSG 4 / WHO Surgical Safety Checklist (Site Marking, Hard-Stop Time
        Out for Wrong-Site Prevention · Sign In / Time Out / Sign Out &
        Speak-up [Nurse] · S. aureus Decolonization & Alcohol-Prep Bovie Fire
        Prevention [Doctor])
     2) SHEA/IDSA/APIC 2023 & WHO 2018 SSI Prevention Bundle (Cefazolin ≤60m
        pre-incision, Clippers only—NO Razor, Alcohol skin prep complete dry ·
        Active Warming ≥36.0°C & Positive-Pressure OR Door Control [Nurse] ·
        Perioperative Glucose 110–150 mg/dL, Redosing & Stop SAP ≤24h [Doctor])
     3) Sterile Field Integrity & Surgical Hand Preparation (WHO Moment 2
        Surgical Hand Rub/Scrub, Moisture Strike-Through Contamination ·
        Sterile Boundary/Indicators/Front-to-Front Movement [Nurse] ·
        Double-Gloving Perforation Protocol & Surgical ABHR vs Scrub [Doctor])
     4) Retained Surgical Item (RSI) Prevention & Sign Out (Missing Radiopaque
        Sponge: Immediate Halt, Re-search & Intraoperative X-ray Before Closure ·
        2-Person Audible Counts ×3 & Specimen Labeling [Nurse] · Sign Out X-ray
        Documentation, PACU/Ward Handoff & Post-op SAP/DVT Plan [Doctor])
   Door Clearance Code: 4623
   ========================================================================== */

(function () {
  "use strict";

  window.SafeWardStages = window.SafeWardStages || {};

  const CLEARANCE_CODE = "4623";

  const stage5 = {
    id: "stage5-or",
    code: "STAGE 05",
    title: "수술실 · Operating Room 7",
    briefingHeader: "본관 중앙수술실 7번 방 · 최종 수술 안전 감사 브리핑",
    startButtonLabel: "수술실 감사 시작",
    introTitle: "중앙수술실 OR 7 — WHO 수술안전 체크리스트 · SSI 번들 · 멸균 · 계수 감사",
    introHtml: `
      <p style="margin-top:0;"><strong>09:10, 본관 중앙수술실 7번 방 (OR 7).</strong> 정형외과 정규 수술의 마취 유도가 막 완료되고 피부 절개 5분 전 시점, 원내 환자안전·감염관리 최종 감사가 가동되며 <strong>CODE: SAFE WARD (STAGE 05 · FINAL)</strong>가 발령되었습니다.</p>
      <p><strong>정민호 환자(M/58, #26-092411, 78kg, 당뇨병)</strong>는 <strong>우측 슬관절 전치환술(Right TKA)</strong>을 앞두고 있습니다. 지금 수술실 내부에는 자칫하면 치명적 적신호사건이나 인공관절 감염으로 이어질 <strong>4가지 수술 안전·감염관리 위험요인</strong>이 동시에 포착되고 있습니다.</p>
      <ul style="margin:10px 0 0; padding-left:18px;">
        <li>화면에는 위험 표식이 제공되지 않습니다. 수술대 환자 방포, 피부준비 트레이, 마취기·가온기, 멸균 기구 테이블, 거즈 카운터 백, 수술실 EMR 보드, 손소독 스테이션을 직접 클릭해 조사하십시오.</li>
        <li>멸균 기구 테이블(Back Table) 접근 전 <strong>외과적 손소독(WHO Moment 2)</strong> 준수 여부가 실시간 감시됩니다.</li>
        <li>4가지 수술 안전·SSI 번들 위험요인을 모두 해결하고, 도출된 <strong>4자리 임상 승인 코드</strong>를 출입문 단말기에 입력하면 최종 통과합니다.</li>
      </ul>
    `,
    initialObservation: "중앙수술실 OR 7에 진입했습니다. 벽면 수술실 EMR 보드, 마취기 모니터, 수술대 환자 방포 부위, 피부준비 트레이, 멸균 기구 테이블, 거즈 카운터 백, 손소독 스테이션을 직접 확인하십시오.",
    codeSlotLabels: ["IPSG", "SSI", "멸균", "계수"],
    initialFlags: {
      surgicalScrubDone: false,
      emrChecked: false,
      anesthesiaChecked: false,
      timeoutStep1Done: false,
      ssiStep1Done: false,
      sterileStep1Done: false,
      countStep1Done: false
    },

    missions: [
      {
        id: "m-timeout",
        title: "IPSG 4 수술부위 확인 & WHO 타임아웃",
        pendingSummary: "수술대 환자 방포 부위와 EMR 수술 스케줄·동의서를 대조해 부위 표식 및 타임아웃을 점검하십시오.",
        solvedSummary: "좌우 오방포 즉시 중단(Hard Stop)·부위 표식 재확인·WHO 3단계 체크리스트 완료 (코드: 4)"
      },
      {
        id: "m-ssi",
        title: "SHEA 2023 수술부위감염(SSI) 예방 번들",
        pendingSummary: "피부준비 트레이, 예방적 항생제 수액, 마취기 체온·혈당 기록을 종합 점검하십시오.",
        solvedSummary: "절개 전 60분 내 Cefazolin·클리퍼 제모·알코올 건조·≥36.0°C 가온·혈당 110–150 확인 (코드: 6)"
      },
      {
        id: "m-sterile",
        title: "멸균영역 유지 & 외과적 무균술",
        pendingSummary: "외과적 손소독 후 멸균 기구 테이블(Back Table) 방포 상태와 멸균 원칙을 점검하십시오.",
        solvedSummary: "외과적 손소독·습윤 침투(Strike-through) 전체 오염 재구성·멸균 경계/이중장갑 완료 (코드: 2)"
      },
      {
        id: "m-count",
        title: "거즈·기구 계수 & Sign Out 안전",
        pendingSummary: "거즈 카운터 백과 수술 계수 현황을 점검해 체내 이물질 잔류 위험을 차단하십시오.",
        solvedSummary: "거즈 1장 불일치 봉합 중단·재탐색·폐쇄 전 X-ray·3회 2인 계수 및 Sign Out 완료 (코드: 3)"
      }
    ],

    debriefSubtitle: "중앙수술실 OR 7에서 IPSG 4 WHO 수술안전 체크리스트, SHEA 2023 SSI 예방 번들, 멸균영역 무균술, 거즈 계수 불일치 대응까지 최종 감사를 완수했습니다.",

    debriefCards: [
      {
        tag: "PATIENT SAFETY · JCI IPSG 4 · WHO 수술안전 체크리스트",
        title: "좌우 부위 표식(Site Marking) · Hard-Stop 타임아웃 · 3단계 체크리스트",
        body: "잘못된 부위 수술(Wrong-site Surgery)은 예방 가능한 대표적 적신호사건입니다. 양측성 장기·사지 수술은 반드시 수술 전 집도의가 환자가 깨어 있는 상태에서 지워지지 않는 펜으로 직접 표식(Site Marking)해야 하며, 피부 절개 직전 전 수술팀이 하던 일을 멈추고(Hard Stop) Time Out으로 환자 2지표·동의서·영상·수술 부위를 소리 내어 대조해야 합니다.",
        bundleItems: [
          "WHO 3단계 의무 수행: Sign In(마취 전) → Time Out(피부 절개 직전 전원 멈춤) → Sign Out(수술실 퇴실 전)",
          "좌우 혼동·표식 누락 발견 시 누구든(간호사·전공의 포함) 즉시 Speak-up하여 절개를 중단하고 원점 재확인",
          "정형외과 인공관절·심장수술 고위험군: 수술 전 S. aureus 비강 선별 및 Mupirocin·CHG 제균 적용",
          "수술실 화재 예방(Fire Triangle): 알코올 기반 소독제는 털·방포 틈새 고임 방지 및 완전 증발 건조 후 전기소작기 사용"
        ],
        reference: "WHO Surgical Safety Checklist · JCI IPSG 4 · 의료기관평가인증원 4주기 인증기준 1.3"
      },
      {
        tag: "HAI BUNDLE · SHEA/IDSA/APIC 2023 · WHO 2018 SSI 예방 번들",
        title: "절개 전 60분 항생제 · 클리퍼 제모 · 중심체온 ≥36.0°C · 혈당 110–150 mg/dL",
        body: "수술부위감염(SSI) 예방은 수술 전·중·후 모든 생리·감염 요소를 All-or-None으로 지켜야 합니다. 예방적 항생제(Cefazolin 등)는 절개 전 60분 이내 투여하여 절개 시점에 조직 내 유효 농도를 확보하고, 일상적 제모는 피하되 불가피 시 클리퍼만 사용(면도날 금지)합니다. 또한 중심체온 36.0°C 이상 유지와 혈당 110–150 mg/dL 조절, 수술 종료 후 불필요한 예방적 항생제 중단이 핵심입니다.",
        bundleItems: [
          "예방적 항생제(SAP): 절개 전 60분 이내 정주(Vancomycin·Fluoroquinolone은 120분), 장시간/대량출혈 시 재투여, 종료 후 연장 금지(≤24h)",
          "제모 원칙: 일상적 제모 금지, 불가피 시 수술 직전 전기 클리퍼(Clipper)만 사용 — 면도날(Razor) 미세 상처 유발로 절대 금지",
          "정상체온 유지: 능동 강제공기 가온(Forced-air warming)·가온 수액으로 중심체온 ≥36.0°C 유지(저체온 시 혈관수축·면역 저하)",
          "주술기 혈당 110~150 mg/dL 목표 조절(당뇨 여부 무관 고혈당 교정) 및 양압 수술실 출입문 개폐·인원 이동 최소화"
        ],
        reference: "SHEA/IDSA/APIC Compendium: Strategies to Prevent SSI (2023 Update) · WHO Global SSI Guidelines (2018)"
      },
      {
        tag: "ASEPSIS · 멸균영역(Sterile Field) 유지 & 외과적 무균술",
        title: "습윤 침투(Strike-through) 오염 판정 · 멸균 경계 · 이중 장갑(Double-Gloving)",
        body: "멸균 방포가 액체에 젖으면 모세관 현상(wicking)으로 하부 비멸균 표면의 미생물이 즉시 상부로 이동하는 '습윤 침투(Strike-through)'가 발생합니다. 젖은 부위만 덮어 쓰는 것은 무효이며 오염으로 간주해 재구성해야 합니다. 또한 멸균 인원은 허리~가슴 전면과 팔꿈치 위 2인치까지만 멸균으로 인정하고, 정형외과 등 천공 고위험 수술에서는 이중 장갑 착용을 표준으로 합니다.",
        bundleItems: [
          "외과적 손소독(WHO): 외과용 알코올 손소독제(ABHR) 우선 권장(피부 손상 적고 지속 효과 우수), 솔 문지르기 금지",
          "습윤 침투(Strike-through) 발생 시 즉시 오염으로 간주 — 멸균 방포 덧대기 금지, 오염 기구 분리 및 멸균 영역 재구성",
          "멸균 경계: 테이블 상단 표면만 멸균(가장자리 1인치·늘어진 면 비멸균), 멸균 인원 간 정면 대 정면 또는 등 대 등 이동",
          "이중 장갑(Double-gloving) 착용 및 장갑 천공·파손 의심 시 즉시 외과적 교체로 환자 감염·의료진 혈액노출 이중 차단"
        ],
        reference: "AORN Guidelines for Perioperative Practice (Sterile Technique) · WHO Hand Hygiene in Health Care · KDCA"
      },
      {
        tag: "PATIENT SAFETY · 거즈·바늘·기구 계수(Surgical Count) & Sign Out",
        title: "계수 불일치 시 즉시 중단 · 재탐색 · 폐쇄 전 이동식 X-ray · 2인 3회 계수",
        body: "체내 이물질 잔류(Retained Surgical Item, RSI)는 재수술·패혈증·장천공을 부르는 중대 적신호사건입니다. 소독간호사와 순환간호사 2인이 수술 전·체강/근막 폐쇄 전·피부 봉합 후 최소 3회 소리 내어 계수해야 하며, 1장이라도 불일치하면 봉합을 즉시 멈추고 전 구역 재탐색 후 폐쇄 전 수술실 내 이동식 X-ray 촬영으로 잔류 여부를 반드시 배제해야 합니다.",
        bundleItems: [
          "최소 3회 2인(소독+순환) 동시·구두 계수: 수술 시작 전(초기) → 체강/근막 폐쇄 전 → 피부 봉합 완료 후(최종)",
          "계수 불일치 시 절차: 즉시 집도의 보고 → 봉합 중단 → 창상·드레이프·바닥·쓰레기통 재탐색 → 미발견 시 폐쇄 전 X-ray 촬영",
          "수술 거즈는 반드시 방사선 비투과성 실(Radiopaque thread) 부착 제품 사용 및 투명 포켓 카운터 백으로 시각화 관리",
          "Sign Out: 최종 계수 일치·X-ray 판독 확인, 병리 검체 2지표 라벨링 검증, 마취회복실(PACU) 구조화 인수인계 완료"
        ],
        reference: "AORN Prevention of Unintentionally Retained Surgical Items · WHO Surgical Safety Checklist · KOIHA 4주기"
      }
    ],

    getStatusPills(api) {
      const scrub = api.getFlag("surgicalScrubDone");
      const pills = [
        {
          label: scrub ? "✓ 외과적 손소독 완료" : "○ 외과적 손소독 미수행",
          variant: scrub ? "active-safe" : ""
        }
      ];
      if (api.isMissionDone("m-timeout")) {
        pills.push({ label: "✓ Time Out · 우측 표식", variant: "active-safe" });
      }
      if (api.isMissionDone("m-count")) {
        pills.push({ label: "✓ 계수·X-ray 확인", variant: "active-safe" });
      }
      return pills;
    },

    getHint(api) {
      if (!api.getFlag("emrChecked")) {
        return "먼저 오른쪽 벽면의 <strong>수술실 EMR 스케줄·동의서 보드</strong>와 왼쪽 <strong>마취기 생체징후 모니터</strong>를 클릭해 예정 수술 부위(우측 TKA), 항생제 투여 여부, 체온·혈당 상태를 확인하십시오.";
      }
      if (!api.isMissionDone("m-timeout")) {
        return "중앙 <strong>수술대 환자 방포 부위</strong>를 유심히 살펴보십시오. EMR의 우측(Right) TKA 예정 부위와 실제 방포된 다리가 일치하는지 클릭해 확인하고 Time Out을 수행하십시오.";
      }
      if (!api.isMissionDone("m-ssi")) {
        return "수술대 오른쪽 옆 <strong>피부준비·항생제 트레이</strong> 또는 <strong>마취기 모니터</strong>를 클릭해 예방적 항생제 투여 시점, 제모 도구(면도날), 알코올 건조, 체온·혈당 SSI 번들을 해결하십시오.";
      }
      if (!api.getFlag("surgicalScrubDone")) {
        return "멸균 기구 테이블(Back Table)을 점검하기 전에, 왼쪽 벽면의 <strong>외과적 손소독 스테이션(Surgical Hand Rub)</strong>을 먼저 클릭해 손소독을 완료하십시오.";
      }
      if (!api.isMissionDone("m-sterile")) {
        return "외과적 손소독이 완료되었습니다. 전경 왼쪽의 <strong>멸균 기구 테이블(Back Table)</strong>을 클릭해 방포 습윤 침투(Strike-through)와 멸균 무균술을 해결하십시오.";
      }
      if (!api.isMissionDone("m-count")) {
        return "오른쪽 전경의 <strong>투명 거즈 카운터 백 &amp; 계수 보드</strong>를 클릭해 방사선 비투과성 거즈 1장 불일치 대응과 Sign Out 절차를 완료하십시오.";
      }
      return "4가지 수술실 안전 감사를 모두 통과했습니다! 왼쪽 양압 출입문 옆 <strong>전자 보안 단말기</strong>를 클릭하고 임상 수첩의 4자리 코드(<code>4623</code>)를 입력하십시오.";
    },

    renderSceneSvg() {
      const hoverBox = (x, y, w, h, rx = 6) => `
        <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="transparent"/>
        <rect class="hs-hover-outline" x="${x + 3}" y="${y + 3}" width="${w - 6}" height="${h - 6}" rx="${rx}" fill="rgba(226, 232, 240, 0.06)" stroke="rgba(226, 232, 240, 0.78)" stroke-width="1.5" stroke-dasharray="7 5"/>
      `;

      return `
        <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid meet" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="본관 중앙수술실 7번 방(OR 7) 인터랙티브 임상 씬">
          <defs>
            <linearGradient id="s5-wall-grad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#1b2636"/>
              <stop offset="55%" stop-color="#223142"/>
              <stop offset="100%" stop-color="#151f2d"/>
            </linearGradient>
            <linearGradient id="s5-floor-grad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#1d2b38"/>
              <stop offset="100%" stop-color="#0f1722"/>
            </linearGradient>
            <radialGradient id="s5-lamp-glow" cx="50%" cy="22%" r="48%">
              <stop offset="0%" stop-color="rgba(224, 244, 255, 0.42)"/>
              <stop offset="45%" stop-color="rgba(125, 211, 252, 0.12)"/>
              <stop offset="100%" stop-color="rgba(15, 23, 42, 0)"/>
            </radialGradient>
            <linearGradient id="s5-steel" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stop-color="#cbd5e1"/>
              <stop offset="45%" stop-color="#94a3b8"/>
              <stop offset="100%" stop-color="#475569"/>
            </linearGradient>
            <linearGradient id="s5-steel-dark" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#64748b"/>
              <stop offset="100%" stop-color="#334155"/>
            </linearGradient>
            <linearGradient id="s5-drape" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#256f9e"/>
              <stop offset="55%" stop-color="#1c567d"/>
              <stop offset="100%" stop-color="#123a56"/>
            </linearGradient>
            <linearGradient id="s5-drape-light" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stop-color="#3b8fc2"/>
              <stop offset="100%" stop-color="#1e5e87"/>
            </linearGradient>
            <linearGradient id="s5-glass-door" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stop-color="rgba(148, 197, 230, 0.16)"/>
              <stop offset="50%" stop-color="rgba(30, 58, 84, 0.34)"/>
              <stop offset="100%" stop-color="rgba(15, 23, 42, 0.56)"/>
            </linearGradient>
            <linearGradient id="s5-vignette" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="rgba(4,9,18,0.34)"/>
              <stop offset="18%" stop-color="rgba(4,9,18,0)"/>
              <stop offset="82%" stop-color="rgba(4,9,18,0)"/>
              <stop offset="100%" stop-color="rgba(4,9,18,0.45)"/>
            </linearGradient>
            <filter id="s5-soft-shadow" x="-10%" y="-10%" width="120%" height="125%">
              <feDropShadow dx="0" dy="8" stdDeviation="10" flood-color="#020617" flood-opacity="0.58"/>
            </filter>
          </defs>

          <!-- ARCHITECTURAL OPERATING ROOM 7 BACKGROUND (Zero Visual Spoilers) -->
          <rect id="s5-bg-room-hit" x="0" y="0" width="1600" height="900" fill="url(#s5-wall-grad)"/>

          <!-- Wall Panel Seams & Laminar Airflow Ceiling Diffuser -->
          <g stroke="rgba(148,163,184,0.12)" stroke-width="1.5" pointer-events="none">
            <line x1="320" y1="0" x2="320" y2="565"/>
            <line x1="640" y1="0" x2="640" y2="565"/>
            <line x1="960" y1="0" x2="960" y2="565"/>
            <line x1="1280" y1="0" x2="1280" y2="565"/>
          </g>
          <!-- Ceiling HEPA Laminar Plenum -->
          <g pointer-events="none">
            <rect x="460" y="0" width="680" height="44" fill="#111b28" stroke="#334155" stroke-width="1.5"/>
            <rect x="490" y="8" width="620" height="24" rx="2" fill="#1e2d3f" stroke="rgba(148,163,184,0.25)"/>
            <line x1="505" y1="16" x2="1095" y2="16" stroke="rgba(148,163,184,0.18)" stroke-dasharray="14 6"/>
            <line x1="505" y1="24" x2="1095" y2="24" stroke="rgba(148,163,184,0.18)" stroke-dasharray="14 6"/>
          </g>

          <!-- Anti-Static Seamless Vinyl OR Floor -->
          <polygon points="0,565 1600,565 1600,900 0,900" fill="url(#s5-floor-grad)" pointer-events="none"/>
          <line x1="0" y1="565" x2="1600" y2="565" stroke="#334155" stroke-width="3" pointer-events="none"/>
          <!-- Subtle Floor Perspective Tile Lines -->
          <g stroke="rgba(148,163,184,0.06)" stroke-width="1" pointer-events="none">
            <line x1="0" y1="640" x2="1600" y2="640"/>
            <line x1="0" y1="735" x2="1600" y2="735"/>
            <line x1="0" y1="840" x2="1600" y2="840"/>
            <line x1="280" y1="565" x2="110" y2="900"/>
            <line x1="580" y1="565" x2="500" y2="900"/>
            <line x1="1020" y1="565" x2="1100" y2="900"/>
            <line x1="1320" y1="565" x2="1490" y2="900"/>
          </g>

          <!-- Overhead Dual Surgical LED Lamps + Soft Light Cone -->
          <ellipse cx="800" cy="480" rx="540" ry="340" fill="url(#s5-lamp-glow)" pointer-events="none"/>
          <g id="s5-hs-orlamp" class="hotspot" data-hotspot="orlamp">
            <!-- Ceiling Mount Arm -->
            <rect x="786" y="44" width="28" height="58" rx="4" fill="#475569"/>
            <path d="M800 92 L645 142 L645 178" fill="none" stroke="#94a3b8" stroke-width="14" stroke-linecap="round"/>
            <path d="M800 92 L960 132 L960 166" fill="none" stroke="#94a3b8" stroke-width="12" stroke-linecap="round"/>
            <!-- Main LED Head Left -->
            <ellipse cx="645" cy="186" rx="108" ry="30" fill="#cbd5e1" stroke="#475569" stroke-width="3" filter="url(#s5-soft-shadow)"/>
            <ellipse cx="645" cy="192" rx="90" ry="20" fill="#e0f2fe"/>
            <circle cx="605" cy="192" r="7" fill="#ffffff"/>
            <circle cx="630" cy="192" r="7" fill="#ffffff"/>
            <circle cx="660" cy="192" r="7" fill="#ffffff"/>
            <circle cx="685" cy="192" r="7" fill="#ffffff"/>
            <rect x="640" y="198" width="10" height="22" rx="4" fill="#14b8a6"/>
            <!-- Secondary LED Head Right -->
            <ellipse cx="960" cy="174" rx="90" ry="24" fill="#cbd5e1" stroke="#475569" stroke-width="3" filter="url(#s5-soft-shadow)"/>
            <ellipse cx="960" cy="179" rx="74" ry="16" fill="#e0f2fe"/>
            <rect x="956" y="184" width="8" height="19" rx="3" fill="#14b8a6"/>
            ${hoverBox(525, 138, 540, 92, 10)}
          </g>

          <!-- LEFT: AUTOMATIC SLIDING OR POSITIVE-PRESSURE GLASS DOOR -->
          <g pointer-events="none">
            <rect x="38" y="128" width="218" height="437" rx="4" fill="#0f172a" stroke="#64748b" stroke-width="6"/>
            <rect x="52" y="146" width="190" height="250" rx="2" fill="url(#s5-glass-door)" stroke="#475569" stroke-width="2"/>
            <!-- Subtle Corridor Glow Behind Glass -->
            <rect x="74" y="182" width="146" height="14" rx="3" fill="rgba(186,230,253,0.14)"/>
            <rect x="52" y="408" width="190" height="150" fill="#1e293b" stroke="#475569" stroke-width="1.5"/>
            <!-- Stainless Push Bar & Positive Pressure Gauge -->
            <rect x="216" y="346" width="12" height="86" rx="4" fill="url(#s5-steel)"/>
            <rect x="78" y="88" width="138" height="28" rx="4" fill="#0b1320" stroke="#334155"/>
            <text x="147" y="106" text-anchor="middle" fill="#94a3b8" font-size="11.5" font-family="monospace" font-weight="700">OR 7 · +15 Pa</text>
          </g>

          <!-- HOTSPOT 1: ELECTRONIC DOOR SECURITY TERMINAL -->
          <g id="s5-hs-door-lock" class="hotspot" data-hotspot="door">
            <rect x="266" y="346" width="46" height="80" rx="6" fill="#1e293b" stroke="#64748b" stroke-width="2" filter="url(#s5-soft-shadow)"/>
            <rect x="273" y="355" width="32" height="16" rx="2" fill="#0f172a"/>
            <circle id="s5-door-led" cx="289" cy="363" r="3" fill="#ef4444"/>
            <g fill="#475569">
              <rect x="275" y="378" width="7" height="6" rx="1"/><rect x="285" y="378" width="7" height="6" rx="1"/><rect x="295" y="378" width="7" height="6" rx="1"/>
              <rect x="275" y="388" width="7" height="6" rx="1"/><rect x="285" y="388" width="7" height="6" rx="1"/><rect x="295" y="388" width="7" height="6" rx="1"/>
              <rect x="275" y="398" width="7" height="6" rx="1"/><rect x="285" y="398" width="7" height="6" rx="1"/><rect x="295" y="398" width="7" height="6" rx="1"/>
              <rect x="275" y="408" width="27" height="7" rx="1" fill="#38bdf8" opacity="0.6"/>
            </g>
            ${hoverBox(258, 338, 62, 96, 8)}
          </g>

          <!-- HOTSPOT 2: WALL SURGICAL HAND RUB / SCRUB STATION (WHO MOMENT 2) -->
          <g id="s5-hs-scrub" class="hotspot" data-hotspot="scrub">
            <rect x="268" y="218" width="54" height="104" rx="8" fill="#e2e8f0" stroke="#64748b" stroke-width="2" filter="url(#s5-soft-shadow)"/>
            <rect x="278" y="232" width="34" height="44" rx="4" fill="#bae6fd" stroke="#0284c7" stroke-width="1.2"/>
            <rect x="286" y="284" width="18" height="24" rx="3" fill="#94a3b8"/>
            <rect x="272" y="314" width="46" height="8" rx="3" fill="#64748b"/>
            <circle cx="295" cy="254" r="7" fill="#0284c7" opacity="0.35"/>
            ${hoverBox(260, 210, 70, 120, 8)}
          </g>

          <!-- HOTSPOT 3: ANESTHESIA MACHINE, VENTILATOR & WARMING MONITOR -->
          <g id="s5-hs-anesthesia" class="hotspot" data-hotspot="anesthesia" filter="url(#s5-soft-shadow)">
            <!-- Anesthesia Workstation Body -->
            <rect x="350" y="274" width="178" height="310" rx="8" fill="#334155" stroke="#64748b" stroke-width="2"/>
            <rect x="362" y="420" width="154" height="148" rx="4" fill="#1e293b" stroke="#475569"/>
            <!-- Drawers & Vaporizers -->
            <rect x="372" y="432" width="134" height="28" rx="2" fill="#475569"/>
            <rect x="372" y="468" width="134" height="28" rx="2" fill="#475569"/>
            <rect x="372" y="504" width="134" height="32" rx="2" fill="#475569"/>
            <!-- Sevoflurane Yellow Vaporizer & O2 Flowmeters -->
            <rect x="366" y="352" width="38" height="58" rx="4" fill="#eab308" stroke="#a16207" stroke-width="1.5"/>
            <rect x="412" y="352" width="34" height="58" rx="4" fill="#38bdf8" stroke="#0369a1" stroke-width="1.5"/>
            <rect x="454" y="350" width="54" height="60" rx="3" fill="#0f172a" stroke="#475569"/>
            <line x1="468" y1="358" x2="468" y2="404" stroke="#22c55e" stroke-width="3"/>
            <line x1="482" y1="358" x2="482" y2="404" stroke="#38bdf8" stroke-width="3"/>
            <line x1="496" y1="358" x2="496" y2="404" stroke="#e2e8f0" stroke-width="3"/>
            <!-- Upper Multi-Parameter Monitor Screen -->
            <rect x="356" y="182" width="168" height="122" rx="6" fill="#060c16" stroke="#64748b" stroke-width="3"/>
            <!-- Live Waveforms (ECG Green, SpO2 Cyan, EtCO2 Amber, Temp 35.1°C) -->
            <polyline points="366,214 384,214 390,198 396,222 402,214 426,214 432,198 438,222 444,214 468,214" fill="none" stroke="#22c55e" stroke-width="2"/>
            <text x="480" y="216" fill="#22c55e" font-size="15" font-family="monospace" font-weight="700">72</text>
            <polyline points="366,242 382,235 398,244 414,235 430,244 446,235 466,243" fill="none" stroke="#38bdf8" stroke-width="2"/>
            <text x="478" y="246" fill="#38bdf8" font-size="14" font-family="monospace" font-weight="700">99%</text>
            <text x="368" y="272" fill="#e2e8f0" font-size="11" font-family="monospace">BP 126/74  EtCO2 36</text>
            <text x="368" y="292" fill="#60a5fa" font-size="11.5" font-family="monospace" font-weight="700">CORE T: 35.1°C · BAIR OFF</text>
            <!-- IV Pole with Uninfused Cefazolin Bag -->
            <line x1="548" y1="166" x2="548" y2="565" stroke="#94a3b8" stroke-width="5"/>
            <path d="M524 186 L572 186" stroke="#94a3b8" stroke-width="4" stroke-linecap="round"/>
            <rect x="524" y="196" width="34" height="58" rx="7" fill="rgba(224,242,254,0.75)" stroke="#94a3b8" stroke-width="1.5"/>
            <rect x="528" y="214" width="26" height="32" rx="3" fill="rgba(253,224,71,0.45)"/>
            <rect x="538" y="256" width="8" height="14" rx="2" fill="#ef4444"/>
            ${hoverBox(342, 174, 236, 418, 10)}
          </g>

          <!-- HOTSPOT 4: CENTRAL OPERATING TABLE — DRAPED PATIENT (WRONG-SITE / TIME OUT) -->
          <g id="s5-hs-patient-site" class="hotspot" data-hotspot="patient" filter="url(#s5-soft-shadow)">
            <!-- Operating Table Pedestal -->
            <rect x="752" y="556" width="96" height="118" rx="6" fill="url(#s5-steel-dark)"/>
            <rect x="706" y="664" width="188" height="24" rx="6" fill="#334155" stroke="#64748b" stroke-width="2"/>
            <!-- Operating Table Frame & Sterile Blue Drape Sheet -->
            <path d="M558 430 L1054 430 L1076 588 L536 588 Z" fill="url(#s5-drape)" stroke="#38bdf8" stroke-opacity="0.35" stroke-width="2"/>
            <!-- Anesthesia Ether Screen Bar & Head Drape -->
            <path d="M578 352 L578 430 L640 430" fill="none" stroke="#94a3b8" stroke-width="6"/>
            <path d="M564 366 Q618 354 666 376 L666 462 L560 462 Z" fill="url(#s5-drape-light)"/>
            <!-- Torso Contour Under Blue Sterile Drapes -->
            <path d="M640 410 Q738 386 842 406 L842 486 L640 486 Z" fill="#1f618d"/>
            <!-- Two Draped Lower Extremities: Right Leg (Upper/Far side, Covered) vs Left Leg (Lower/Near side, Prepped Window!) -->
            <!-- Right Leg (Covered in blue drape, unmarked) -->
            <rect x="838" y="404" width="204" height="40" rx="16" fill="#194e73" stroke="#0f344f" stroke-width="1.5"/>
            <!-- Left Leg (Fenestrated Prep Window Exposed — Wrong Side!) -->
            <rect x="836" y="454" width="212" height="46" rx="18" fill="#236b99" stroke="#38bdf8" stroke-opacity="0.4" stroke-width="1.5"/>
            <!-- Exposed Knee Skin Fenestration on Left Leg -->
            <ellipse cx="940" cy="477" rx="46" ry="18" fill="#dfb598" stroke="#0c4a6e" stroke-width="3"/>
            <!-- Orange-tinted CHG-Alcohol Prep Sheen Still Wet -->
            <ellipse cx="940" cy="477" rx="34" ry="12" fill="rgba(234, 88, 12, 0.28)"/>
            <ellipse cx="932" cy="473" rx="16" ry="4" fill="rgba(255, 255, 255, 0.32)"/>
            <!-- Subtle Foot-end Orientation Indicator (L / R on drape edge, realistic surgical drape hem) -->
            <text x="1032" y="429" fill="rgba(226,232,240,0.65)" font-size="11" font-family="monospace" font-weight="700">R</text>
            <text x="1032" y="481" fill="rgba(226,232,240,0.85)" font-size="11" font-family="monospace" font-weight="700">L</text>
            <!-- Subtle Green Time-Out Verification Badge (Appears only AFTER solving m-timeout) -->
            <g id="s5-timeout-cleared-mark" opacity="0" pointer-events="none">
              <rect x="876" y="408" width="118" height="28" rx="6" fill="rgba(16, 185, 129, 0.92)" stroke="#ecfdf5" stroke-width="1.5"/>
              <text x="935" y="426" text-anchor="middle" fill="#022c22" font-size="11.5" font-weight="800">✓ RIGHT SITE OK</text>
            </g>
            ${hoverBox(548, 362, 524, 232, 12)}
          </g>

          <!-- HOTSPOT 5: SKIN PREP & SAP TRAY (RAZOR + PREP SWABS + PURPLE MARKER) -->
          <g id="s5-hs-preptray" class="hotspot" data-hotspot="preptray" filter="url(#s5-soft-shadow)">
            <!-- Stainless Steel Rolling Prep Stand -->
            <rect x="1086" y="476" width="168" height="24" rx="5" fill="url(#s5-steel)" stroke="#475569" stroke-width="1.5"/>
            <line x1="1102" y1="500" x2="1102" y2="664" stroke="#64748b" stroke-width="6"/>
            <line x1="1238" y1="500" x2="1238" y2="664" stroke="#64748b" stroke-width="6"/>
            <rect x="1096" y="576" width="148" height="10" rx="3" fill="#475569"/>
            <!-- Stainless Tray Rim -->
            <polygon points="1094,476 1246,476 1236,448 1104,448" fill="#cbd5e1" stroke="#64748b" stroke-width="1.5"/>
            <!-- Disposable Manual Razor Silhouette -->
            <rect x="1118" y="458" width="44" height="6" rx="2" fill="#38bdf8"/>
            <rect x="1158" y="453" width="10" height="16" rx="2" fill="#e2e8f0" stroke="#475569"/>
            <!-- Orange Antiseptic Prep Sponge Sticks -->
            <line x1="1182" y1="468" x2="1212" y2="454" stroke="#f8fafc" stroke-width="4" stroke-linecap="round"/>
            <circle cx="1215" cy="453" r="6" fill="#ea580c"/>
            <line x1="1194" y1="471" x2="1224" y2="458" stroke="#f8fafc" stroke-width="4" stroke-linecap="round"/>
            <circle cx="1227" cy="457" r="6" fill="#ea580c"/>
            <!-- Purple Surgical Skin Marker -->
            <rect x="1126" y="468" width="42" height="5" rx="2" fill="#7c3aed"/>
            ${hoverBox(1078, 434, 186, 170, 8)}
          </g>

          <!-- HOTSPOT 6: STERILE BACK TABLE (FOREGROUND LEFT — STRIKE-THROUGH) -->
          <g id="s5-hs-sterile" class="hotspot" data-hotspot="sterile" filter="url(#s5-soft-shadow)">
            <!-- Blue Sterile Draped Back Table -->
            <polygon points="116,652 574,652 608,876 82,876" fill="url(#s5-drape)" stroke="#38bdf8" stroke-opacity="0.32" stroke-width="2"/>
            <polygon points="116,652 574,652 554,606 144,606" fill="url(#s5-drape-light)" stroke="#7dd3fc" stroke-opacity="0.4" stroke-width="1.5"/>
            <!-- Stainless Surgical Instruments Row -->
            <g stroke="#e2e8f0" stroke-width="3.5" stroke-linecap="round">
              <line x1="176" y1="622" x2="256" y2="638"/>
              <line x1="208" y1="618" x2="288" y2="636"/>
              <line x1="244" y1="616" x2="320" y2="634"/>
            </g>
            <!-- Kidney Basin & Darkened Moisture Strike-Through Patch on Drape -->
            <ellipse cx="452" cy="628" rx="48" ry="16" fill="url(#s5-steel)" stroke="#475569" stroke-width="2"/>
            <ellipse cx="452" cy="626" rx="36" ry="10" fill="#64748b"/>
            <ellipse id="s5-wet-patch" cx="378" cy="638" rx="44" ry="12" fill="rgba(7, 26, 46, 0.62)"/>
            <ellipse cx="372" cy="637" rx="24" ry="5" fill="rgba(186, 230, 253, 0.2)"/>
            ${hoverBox(104, 594, 496, 276, 10)}
          </g>

          <!-- HOTSPOT 7: SURGICAL SPONGE COUNTER BAG STAND (FOREGROUND RIGHT — 9 OF 10) -->
          <g id="s5-hs-count" class="hotspot" data-hotspot="count" filter="url(#s5-soft-shadow)">
            <!-- Stainless IV Counter Stand -->
            <line x1="1420" y1="454" x2="1420" y2="858" stroke="#94a3b8" stroke-width="8"/>
            <line x1="1334" y1="484" x2="1506" y2="484" stroke="#cbd5e1" stroke-width="6" stroke-linecap="round"/>
            <line x1="1364" y1="858" x2="1476" y2="858" stroke="#64748b" stroke-width="8" stroke-linecap="round"/>
            <!-- Clear 10-Pocket Hanging Sponge Counter Bag -->
            <rect x="1312" y="492" width="216" height="176" rx="6" fill="rgba(226, 232, 240, 0.14)" stroke="rgba(226, 232, 240, 0.55)" stroke-width="2"/>
            <!-- Pocket Grid Lines -->
            <g stroke="rgba(226,232,240,0.3)" stroke-width="1.2">
              <line x1="1312" y1="580" x2="1528" y2="580"/>
              <line x1="1355" y1="492" x2="1355" y2="668"/>
              <line x1="1398" y1="492" x2="1398" y2="668"/>
              <line x1="1441" y1="492" x2="1441" y2="668"/>
              <line x1="1484" y1="492" x2="1484" y2="668"/>
            </g>
            <!-- Top Row: 5 Radiopaque Gauze Sponges (white + blue thread) -->
            <g>
              <rect x="1319" y="504" width="30" height="64" rx="4" fill="#f1f5f9"/><line x1="1321" y1="536" x2="1347" y2="536" stroke="#2563eb" stroke-width="2"/>
              <rect x="1362" y="504" width="30" height="64" rx="4" fill="#f1f5f9"/><line x1="1364" y1="536" x2="1390" y2="536" stroke="#2563eb" stroke-width="2"/>
              <rect x="1405" y="504" width="30" height="64" rx="4" fill="#f1f5f9"/><line x1="1407" y1="536" x2="1433" y2="536" stroke="#2563eb" stroke-width="2"/>
              <rect x="1448" y="504" width="30" height="64" rx="4" fill="#f1f5f9"/><line x1="1450" y1="536" x2="1476" y2="536" stroke="#2563eb" stroke-width="2"/>
              <rect x="1491" y="504" width="30" height="64" rx="4" fill="#f1f5f9"/><line x1="1493" y1="536" x2="1519" y2="536" stroke="#2563eb" stroke-width="2"/>
            </g>
            <!-- Bottom Row: 4 Sponges + 10th Pocket Empty! -->
            <g>
              <rect x="1319" y="592" width="30" height="64" rx="4" fill="#f1f5f9"/><line x1="1321" y1="624" x2="1347" y2="624" stroke="#2563eb" stroke-width="2"/>
              <rect x="1362" y="592" width="30" height="64" rx="4" fill="#f1f5f9"/><line x1="1364" y1="624" x2="1390" y2="624" stroke="#2563eb" stroke-width="2"/>
              <rect x="1405" y="592" width="30" height="64" rx="4" fill="#f1f5f9"/><line x1="1407" y1="624" x2="1433" y2="624" stroke="#2563eb" stroke-width="2"/>
              <rect x="1448" y="592" width="30" height="64" rx="4" fill="#f1f5f9"/><line x1="1450" y1="624" x2="1476" y2="624" stroke="#2563eb" stroke-width="2"/>
              <!-- 10th Pocket Filled Automatically After Solving m-count -->
              <g id="s5-tenth-sponge" opacity="0">
                <rect x="1491" y="592" width="30" height="64" rx="4" fill="#dcfce7"/><line x1="1493" y1="624" x2="1519" y2="624" stroke="#16a34a" stroke-width="2"/>
              </g>
            </g>
            <!-- Stainless Kick Bucket Beside Stand -->
            <polygon points="1264,774 1344,774 1334,844 1274,844" fill="url(#s5-steel)" stroke="#475569" stroke-width="2"/>
            ${hoverBox(1296, 474, 248, 224, 10)}
          </g>

          <!-- HOTSPOT 8: WALL-MOUNTED OR EMR SCHEDULE, X-RAY & COUNT WHITEBOARD -->
          <g id="s5-hs-emr" class="hotspot" data-hotspot="emr" filter="url(#s5-soft-shadow)">
            <!-- Dual Wall Display Frame -->
            <rect x="1156" y="138" width="386" height="232" rx="8" fill="#0b1320" stroke="#64748b" stroke-width="3"/>
            <!-- Left Panel: OR Schedule & Patient Consent -->
            <rect x="1168" y="150" width="212" height="208" rx="4" fill="#0f1c2e" stroke="#1e3a5f"/>
            <text x="1180" y="172" fill="#38bdf8" font-size="12" font-family="monospace" font-weight="700">OR 7 · SURGICAL EMR</text>
            <line x1="1180" y1="180" x2="1368" y2="180" stroke="#1e3a5f"/>
            <text x="1180" y="200" fill="#e2e8f0" font-size="12" font-family="sans-serif" font-weight="700">정민호 (M/58) #26-092411</text>
            <text x="1180" y="220" fill="#7dd3fc" font-size="11.5" font-family="monospace" font-weight="700">OP: RIGHT TKA (우측)</text>
            <text x="1180" y="242" fill="#cbd5e1" font-size="10.5" font-family="monospace">SAP: Cefazolin 2g (대기)</text>
            <text x="1180" y="262" fill="#cbd5e1" font-size="10.5" font-family="monospace">BST: 198 mg/dL (DM)</text>
            <text x="1180" y="282" fill="#cbd5e1" font-size="10.5" font-family="monospace">GAUZE: 20+10 = 30</text>
            <text x="1180" y="302" fill="#94a3b8" font-size="10.5" font-family="monospace">COUNT: 29 / 30</text>
            <rect x="1180" y="318" width="184" height="26" rx="4" fill="#1e293b"/>
            <text x="1192" y="335" fill="#94a3b8" font-size="10.5" font-family="monospace">TIME OUT: PENDING</text>
            <!-- Right Panel: Knee Radiograph (Right OA) -->
            <rect x="1390" y="150" width="140" height="208" rx="4" fill="#05080f" stroke="#334155"/>
            <text x="1400" y="168" fill="#cbd5e1" font-size="11" font-family="monospace" font-weight="700">R-KNEE AP</text>
            <!-- Stylized Radiograph Bone Silhouettes -->
            <path d="M1448 182 L1472 182 L1478 242 Q1460 250 1442 242 Z" fill="rgba(226,232,240,0.45)"/>
            <path d="M1440 256 Q1460 250 1480 256 L1472 332 L1448 332 Z" fill="rgba(226,232,240,0.42)"/>
            <ellipse cx="1460" cy="249" rx="18" ry="6" fill="rgba(148,163,184,0.22)"/>
            ${hoverBox(1148, 130, 402, 248, 10)}
          </g>

          <!-- Vignette Frame -->
          <rect x="0" y="0" width="1600" height="900" fill="url(#s5-vignette)" pointer-events="none"/>

          <!-- Subtle Top-Left Diegetic OR Telemetry Stamp -->
          <g pointer-events="none" opacity="0.86">
            <rect x="20" y="18" width="290" height="32" rx="6" fill="rgba(7, 13, 22, 0.72)" stroke="rgba(148, 163, 184, 0.25)" stroke-width="1"/>
            <circle cx="36" cy="34" r="4.5" fill="#14b8a6"/>
            <text x="49" y="39" fill="#e2e8f0" font-size="12.5" font-family="monospace" font-weight="700">OR 7 · 09:10 · PRE-INCISION</text>
          </g>
        </svg>
      `;
    },

    syncSceneVisuals(api) {
      if (api.getFlag("surgicalScrubDone")) {
        document.getElementById("s5-hs-scrub")?.classList.add("resolved");
      }
      if (api.getFlag("emrChecked")) {
        document.getElementById("s5-hs-emr")?.classList.add("resolved");
      }
      if (api.getFlag("anesthesiaChecked")) {
        document.getElementById("s5-hs-anesthesia")?.classList.add("resolved");
      }
      if (api.isMissionDone("m-timeout")) {
        document.getElementById("s5-timeout-cleared-mark")?.setAttribute("opacity", "1");
        document.getElementById("s5-hs-patient-site")?.classList.add("resolved");
      }
      if (api.isMissionDone("m-ssi")) {
        document.getElementById("s5-hs-preptray")?.classList.add("resolved");
      }
      if (api.isMissionDone("m-sterile")) {
        document.getElementById("s5-wet-patch")?.setAttribute("opacity", "0");
        document.getElementById("s5-hs-sterile")?.classList.add("resolved");
      }
      if (api.isMissionDone("m-count")) {
        document.getElementById("s5-tenth-sponge")?.setAttribute("opacity", "1");
        document.getElementById("s5-hs-count")?.classList.add("resolved");
      }
      if (api.allMissionsDone()) {
        document.getElementById("s5-door-led")?.setAttribute("fill", "#22c55e");
      }
    },

    bindHotspots(svgRoot, api) {
      const bind = (id, fn) => {
        const el = svgRoot.querySelector(`#${id}`);
        if (el) el.addEventListener("click", fn);
      };

      const bg = svgRoot.querySelector("#s5-bg-room-hit");
      if (bg) {
        bg.addEventListener("click", () => {
          api.setObservation("중앙수술실 OR 7의 양압 벽면입니다. 수술실 EMR 보드, 마취기 모니터, 수술대 방포 부위, 피부준비 트레이, 멸균 기구 테이블, 거즈 카운터 백, 손소독 스테이션을 클릭해 조사하십시오.");
        });
      }

      // Normal contextual object: Overhead Surgical LED Lamp
      bind("s5-hs-orlamp", () => {
        api.setObservation("천장 무영등(LED 수술등)을 점검했습니다. 조도와 멸균 손잡이(Sterile handle) 커버 장착 상태는 정상이며, 수술대 중앙에 초점이 맞춰져 있습니다.");
        api.openModal("OR ENVIRONMENT", "천장 무영등(Surgical LED Lamp) 점검", (body) => {
          body.innerHTML = `
            <div class="feedback-box safe">
              <strong>✓ 무영등 정상 상태 확인</strong><br/>
              • 양압 층류(Laminar Airflow, +15 Pa) 환기 정상 작동 중이며 무영등 멸균 손잡이 커버가 올바르게 장착되어 있습니다.<br/>
              • 이 장비는 정상입니다. 수술대 방포 부위, 피부준비 트레이, 마취기, 멸균 테이블, 거즈 카운터 백을 우선 조사하십시오.
            </div>
          `;
        });
      });

      bind("s5-hs-scrub", () => openSurgicalScrubModal(api));
      bind("s5-hs-emr", () => openEmrModal(api));
      bind("s5-hs-anesthesia", () => openAnesthesiaModal(api));
      bind("s5-hs-patient-site", () => openTimeoutModal(api, svgRoot));
      bind("s5-hs-preptray", () => openSsiBundleModal(api));
      bind("s5-hs-sterile", () => openSterileFieldModal(api, svgRoot));
      bind("s5-hs-count", () => openSurgicalCountModal(api, svgRoot));
      bind("s5-hs-door-lock", () => openDoorLockModal(api));

      // Sync visual states if re-rendered
      if (api.isMissionDone("m-timeout")) {
        const mark = svgRoot.querySelector("#s5-timeout-cleared-mark");
        if (mark) mark.setAttribute("opacity", "1");
      }
      if (api.isMissionDone("m-sterile")) {
        const wet = svgRoot.querySelector("#s5-wet-patch");
        if (wet) wet.setAttribute("opacity", "0");
      }
      if (api.isMissionDone("m-count")) {
        const tenth = svgRoot.querySelector("#s5-tenth-sponge");
        if (tenth) tenth.setAttribute("opacity", "1");
      }
      if (api.allMissionsDone()) {
        const led = svgRoot.querySelector("#s5-door-led");
        if (led) led.setAttribute("fill", "#22c55e");
      }
    }
  };

  /* -------------------- HOTSPOT HANDLERS -------------------- */

  function openSurgicalScrubModal(api) {
    api.setObservation("외과적 손소독 스테이션(Surgical Hand Rub)을 점검합니다. 멸균 영역 접근 전 외과적 손소독이 필수입니다.");
    api.openModal("WHO SURGICAL HAND PREPARATION", "외과적 손소독 스테이션 (Surgical ABHR)", (body) => {
      const done = api.getFlag("surgicalScrubDone");
      body.innerHTML = `
        <div class="feedback-box ${done ? "safe" : "info"}">
          <strong>${done ? "✓ 외과적 손소독 완료 상태" : "외과적 손소독(Surgical Hand Preparation) 대기 중"}</strong><br/>
          멸균 가운·장갑 착용 및 멸균 기구 테이블(Back Table) 접근 전에는 반드시 외과용 알코올 손소독제(ABHR) 또는 항균 비누로 손과 전완부까지 충분히 소독하고 완전 건조해야 합니다. (솔을 이용한 과도한 문지르기는 피부 미세 손상을 유발하므로 비권장)
        </div>
        <div class="action-section" style="margin-top:14px;">
          <h4>외과적 손소독 수행</h4>
          <p>멸균 기구 테이블 점검 전, 지금 외과적 알코올 손소독(Surgical Hand Rub)을 수행하시겠습니까?</p>
          <button id="s5-do-scrub-btn" class="primary-btn">${done ? "외과적 손소독 재수행" : "외과적 손소독 수행하기 (WHO Moment 2)"}</button>
        </div>
      `;
      body.querySelector("#s5-do-scrub-btn").addEventListener("click", () => {
        api.setFlag("surgicalScrubDone", true);
        api.playSfx("abhr");
        api.showToast("✓ 외과적 손소독 완료 — 이제 멸균 기구 테이블(Back Table)을 안전하게 점검할 수 있습니다.", "safe");
        api.setObservation("외과적 손소독을 완료했습니다. 전경 왼쪽의 멸균 기구 테이블(Back Table)을 점검하십시오.");
        api.closeModal();
      });
    });
  }

  function openEmrModal(api) {
    api.setFlag("emrChecked", true);
    api.addClue(
      "s5-emr",
      "수술실 EMR 스케줄 · 동의서 · 영상",
      "정민호(M/58, #26-092411), 예정 수술: 우측 슬관절 전치환술(Right TKA). 당뇨(수술 직전 혈당 198 mg/dL), Cefazolin 2g 미투여, 거즈 총 30장 중 29장 확인."
    );
    api.setObservation("수술실 EMR 보드를 확인했습니다. 예정 수술은 '우측(Right) TKA'이며, 예방적 항생제 미투여, 혈당 198 mg/dL, 거즈 계수 29/30 불일치 기록이 포착되었습니다.");

    api.openModal("SURGICAL EMR & CONSENT", "OR 7 수술 스케줄 · 동의서 · 영상 판독", (body) => {
      body.innerHTML = `
        <div class="clinical-doc">
          <div class="clinical-doc-header">
            <h4>정민호 (M / 58세 · 78kg) — OR 7 정규 수술</h4>
            <span class="critical-stamp" style="background:#0f766e;">PRE-INCISION AUDIT</span>
          </div>
          <div class="doc-grid">
            <div class="doc-field"><label>등록번호 (MRN)</label><strong>26-092411 · 제2형 당뇨(HbA1c 7.4%)</strong></div>
            <div class="doc-field"><label>진단명 · X-ray 영상</label><strong>우측 슬관절 중증 골관절염 (Right Knee Severe OA)</strong></div>
            <div class="doc-field"><label>동의서 · 예정 수술명</label><strong style="color:#0369a1;">우측 슬관절 전치환술 (Right Total Knee Arthroplasty)</strong></div>
            <div class="doc-field"><label>절개 예정 / Time Out</label><strong style="color:#b45309;">09:15 (5분 후) · Time Out 미시행</strong></div>
            <div class="doc-field"><label>예방적 항생제 (SAP)</label><strong style="color:#dc2626;">Cefazolin 2g IV 처방 — 현재 미투여 (수액걸이 잠김)</strong></div>
            <div class="doc-field"><label>수술 직전 혈당 / 거즈</label><strong style="color:#dc2626;">BST 198 mg/dL · 거즈 총 30장(20+10) 중 29장 확인</strong></div>
          </div>
        </div>
        <div class="feedback-box info" style="margin-top:12px;">
          <strong>핵심 교차 단서:</strong> 동의서와 X-ray는 모두 <strong>우측(Right) 무릎</strong>을 가리키고 있습니다. 지금 수술대에 누워 있는 환자의 어느 쪽 다리가 소독·방포되어 있는지 즉시 대조하십시오.
        </div>
      `;
    });
  }

  function openAnesthesiaModal(api) {
    api.setFlag("anesthesiaChecked", true);
    api.addClue(
      "s5-anesthesia",
      "마취기 모니터 · 체온 & 항생제 수액",
      "중심체온 35.1°C(저체온, 능동 가온기 꺼짐), 절개 5분 전 Cefazolin 2g 수액 클램프 잠겨 미투여 상태, 혈당 198 mg/dL."
    );
    api.setObservation("마취기 모니터를 확인했습니다. SpO2 99%, HR 72 bpm으로 활력징후는 안정적이나, 중심체온 35.1°C 저체온(가온기 OFF)과 Cefazolin 2g 미투여 상태가 확인되었습니다.");

    api.openModal("ANESTHESIA WORKSTATION", "마취기 생체징후 · 중심체온 · 예방적 항생제 수액", (body) => {
      body.innerHTML = `
        <div class="clinical-doc">
          <div class="clinical-doc-header">
            <h4>ANESTHESIA &amp; PERIOPERATIVE TELEMETRY</h4>
            <span class="critical-stamp">HYPOTHERMIA · SAP PENDING</span>
          </div>
          <div class="doc-grid">
            <div class="doc-field"><label>활력징후 (HR / BP / SpO₂ / EtCO₂)</label><strong>72 bpm · 126/74 mmHg · 99% · 36 mmHg</strong></div>
            <div class="doc-field"><label>식도 중심체온 (Core Temp)</label><strong style="color:#dc2626;">35.1°C (저체온 — 능동 강제공기 가온기 OFF)</strong></div>
            <div class="doc-field"><label>예방적 항생제 (수액걸이)</label><strong style="color:#dc2626;">Cefazolin 2g IV — 클램프 잠김 (미주입)</strong></div>
            <div class="doc-field"><label>동맥혈 혈당 / 수술실 양압</label><strong style="color:#b45309;">BST 198 mg/dL (목표 110~150 초과) · 양압 +15 Pa</strong></div>
          </div>
        </div>
        <div class="action-section" style="margin-top:14px;">
          <h4>SSI 예방 번들 즉시 조치</h4>
          <p>체온 35.1°C, 예방적 항생제 미투여, 피부준비 트레이의 면도날 문제를 <strong>SSI 예방 번들</strong>에서 통합 해결할 수 있습니다.</p>
          <button id="s5-goto-ssi-btn" class="primary-btn">SSI 예방 번들 점검 바로 열기</button>
        </div>
      `;
      body.querySelector("#s5-goto-ssi-btn").addEventListener("click", () => {
        openSsiBundleModal(api);
      });
    });
  }

  /* ---------- MISSION 1: IPSG 4 WRONG-SITE & WHO TIME OUT (CODE: 4) ---------- */
  function openTimeoutModal(api, svgRoot) {
    const isDoc = api.isDoctorTrack();
    api.addClue(
      "s5-site",
      "수술대 환자 방포 상태 (좌우 불일치)",
      "EMR·동의서·X-ray는 우측(Right) TKA이나, 현재 좌측(Left) 무릎이 노출·소독되어 있으며 우측 부위 표식(Site Marking)이 확인되지 않음."
    );
    api.setObservation("수술대 환자의 방포 부위를 확인했습니다! 예정 수술은 우측(Right) TKA인데 좌측(Left) 무릎이 노출되어 있고 우측 표식이 보이지 않습니다.");

    api.openModal("JCI IPSG 4 · WHO SURGICAL SAFETY", "수술대 환자 방포 & WHO 타임아웃(Time Out)", (body) => {
      if (api.isMissionDone("m-timeout")) {
        body.innerHTML = `
          <div class="feedback-box safe">
            <strong>✓ IPSG 4 수술부위 확인 및 WHO 타임아웃 완료</strong><br/>
            • 좌측 오방포 즉시 중단(Hard Stop) → 환자 2지표·동의서·영상·우측 부위 표식 재확인 및 우측 재방포 완료.<br/>
            • 도출된 승인 코드 1st 자리: <strong>[ 4 ]</strong> (IPSG 4)
          </div>
        `;
        return;
      }

      let step = api.getFlag("timeoutStep1Done") ? 2 : 1;

      function render() {
        const headerCard = `
          <div class="clinical-doc" style="margin-bottom:12px;">
            <div class="clinical-doc-header">
              <h4>수술 부위 대조 현황 — 정민호 (#26-092411)</h4>
              <span class="critical-stamp">SITE MISMATCH ALERT</span>
            </div>
            <div class="doc-grid">
              <div class="doc-field"><label>동의서 · X-ray 예정 부위</label><strong style="color:#0369a1;">우측 슬관절 (Right Knee TKA)</strong></div>
              <div class="doc-field"><label>현재 방포·소독된 부위</label><strong style="color:#dc2626;">좌측 슬관절 (Left Knee 노출 · 우측 표식 미확인)</strong></div>
              <div class="doc-field" style="grid-column: 1 / -1;"><label>현재 상황</label><strong>집도의가 메스를 들기 직전(절개 5분 전)이며, WHO Time Out은 아직 시행되지 않음</strong></div>
            </div>
          </div>
          ${api.isNovice() ? `<div class="novice-tip-box">💡 <strong>입문 가이드:</strong> 좌우가 다른 부위가 준비되었다면 절개 직전 <strong>전원 멈춤(Hard Stop)</strong> 후 환자 2지표·동의서·영상·수술부위 표식을 처음부터 다시 확인해야 합니다.</div>` : ""}
        `;

        if (step === 1) {
          body.innerHTML = `
            ${headerCard}
            <div class="action-section">
              <h4>Step 1/2 · 좌우 부위 불일치 발견 시 즉각 대응 (IPSG 4)</h4>
              <p>피부 절개 5분 전, 좌측 무릎이 방포되어 있고 우측 부위 표식이 보이지 않습니다. 가장 올바른 즉각 조치는?</p>
              <div class="choice-list" id="s5-to1-choices">
                <button class="choice-btn" data-ans="wrong1">1. 마취가 이미 유도되었으므로 좌측 관절염 소견을 먼저 절개해 확인한 뒤 필요 시 우측으로 전환한다.</button>
                <button class="choice-btn" data-ans="correct">2. 즉시 전원 작업을 멈추고 Time Out으로 환자 2지표·동의서·영상·표식을 재확인 후 우측을 재준비한다.</button>
                <button class="choice-btn" data-ans="wrong2">3. 집도의가 구두로 우측 수술이 맞다고 확인하면 좌측 방포를 걷어내지 않은 채 우측 무릎만 추가로 소독·절개한다.</button>
                <button class="choice-btn" data-ans="wrong3">4. 수술 일정 지연을 막기 위해 순환간호사가 임의로 좌측 무릎에 표식을 남긴 뒤 기존 방포대로 진행을 요청한다.</button>
              </div>
              <div id="s5-to1-fb" style="margin-top:10px;"></div>
            </div>
          `;
          body.querySelectorAll("#s5-to1-choices .choice-btn").forEach((btn) => {
            btn.addEventListener("click", () => {
              if (btn.dataset.ans === "correct") {
                api.setFlag("timeoutStep1Done", true);
                step = 2;
                render();
              } else {
                btn.classList.add("wrong");
                api.penalize(15, "IPSG 4 잘못된 부위 수술(Wrong-site) Hard-Stop 중단 원칙 위반");
                body.querySelector("#s5-to1-fb").innerHTML = `
                  <div class="feedback-box danger">
                    <strong>치명적 적신호사건 위험!</strong> 수술 부위 불일치나 표식 누락 시에는 즉시 전원 멈춤(Hard Stop) 후 동의서·영상·환자 2지표·우측 표식을 원점 재확인하고 올바른 부위를 새로 소독·방포해야 합니다.
                  </div>
                `;
              }
            });
          });
          return;
        }

        if (step === 2) {
          body.innerHTML = `
            ${headerCard}
            <div class="feedback-box safe">✓ Step 1/2 완료: Hard-Stop 중단 및 환자 2지표·동의서·영상·우측 표식 재확인 완료</div>
            <div class="action-section">
              <h4>Step 2/2 · ${isDoc ? "고위험 인공관절 제균 & 수술실 화재 예방" : "WHO 수술안전 체크리스트 3단계 & Speak-up 실무"} ${isDoc ? '<span class="md-track-badge">의사 심화 문항</span>' : ""}</h4>
              <p>${isDoc ? "우측 인공관절(TKA) 재소독 준비 중 고려해야 할 S. aureus 제균 및 알코올 소독제 화재 예방 원칙으로 가장 옳은 것은?" : "WHO 수술안전 체크리스트의 3단계 수행 시점과 수술팀 내 간호사의 안전 확인(Speak-up) 원칙으로 가장 옳은 것은?"}</p>
              <div class="choice-list" id="s5-to2-choices">
                ${isDoc ? `
                  <button class="choice-btn" data-ans="correct">1. 고위험 인공관절 수술은 술전 S. aureus 선별·제균을 고려하고, 알코올 소독액 완전 건조 후 소작기를 사용한다.</button>
                  <button class="choice-btn" data-ans="wrong1">2. 인공관절 수술은 비강 제균 대신 전신 Vancomycin 7일 예방 투여가 표준이며, 알코올이 젖은 상태로 방포를 덮는다.</button>
                  <button class="choice-btn" data-ans="wrong2">3. 수술 부위 화재를 막기 위해 알코올 소독액은 마르기 전 거즈로 닦아내고, 산소 농도를 100%로 높여 소작기를 쓴다.</button>
                ` : `
                  <button class="choice-btn" data-ans="wrong1">1. 체크리스트는 마취 후 한 번만 기록하면 되며, Time Out 중 의문이 생겨도 집도의 판단을 존중해 넘어간다.</button>
                  <button class="choice-btn" data-ans="wrong2">2. 부위 표식은 마취 완료 후 간호사가 대리 표시하며, Sign Out은 환자가 병동에 도착한 뒤 다음 날 최종 서명한다.</button>
                  <button class="choice-btn" data-ans="correct">3. 마취 전 Sign In·절개 전 Time Out·퇴실 전 Sign Out 3단계를 수행하고, 이상 시 즉시 Speak-up한다.</button>
                `}
              </div>
              <div id="s5-to2-fb" style="margin-top:10px;"></div>
            </div>
          `;
          body.querySelectorAll("#s5-to2-choices .choice-btn").forEach((btn) => {
            btn.addEventListener("click", () => {
              if (btn.dataset.ans === "correct") {
                btn.classList.add("correct");
                body.querySelectorAll("#s5-to2-choices .choice-btn").forEach((b) => (b.disabled = true));
                const mark = svgRoot.querySelector("#s5-timeout-cleared-mark");
                if (mark) mark.setAttribute("opacity", "1");
                body.querySelector("#s5-to2-fb").innerHTML = `
                  <div class="feedback-box safe">
                    <strong>완벽한 IPSG 4 &amp; WHO 수술안전 체크리스트 수행입니다!</strong><br/>
                    • <strong>Sign In → Time Out(Hard Stop) → Sign Out</strong> 3단계와 <strong>우측 부위 표식 재확인</strong>, 알코올 건조 화재 예방이 모두 충족되었습니다.<br/>
                    • 국제환자안전목표 정확한 수술 부위 확인 기준(<strong>IPSG 4</strong>)에서 첫 번째 승인 코드 숫자 <strong>[ 4 ]</strong>가 도출되었습니다!
                  </div>
                `;
                api.completeMission(
                  "m-timeout",
                  0,
                  "4",
                  "✓ 미션 완료 [IPSG 4 · WHO 타임아웃] — 승인 코드 1st 자리 '4' 확보!"
                );
                if (api.allMissionsDone()) {
                  const led = svgRoot.querySelector("#s5-door-led");
                  if (led) led.setAttribute("fill", "#22c55e");
                }
              } else {
                btn.classList.add("wrong");
                api.penalize(15, "WHO 수술안전 체크리스트 또는 수술실 화재·제균 예방 원칙 위반");
                body.querySelector("#s5-to2-fb").innerHTML = `
                  <div class="feedback-box danger">
                    <strong>수술 안전 원칙 위반!</strong> ${isDoc ? "고위험 인공관절 수술은 술전 S. aureus 비강 선별·제균(Mupirocin+CHG)을 고려하며, 알코올 소독액은 고임을 막고 완전히 건조된 뒤 전기소작기를 사용해야 수술실 화재를 막습니다." : "WHO 체크리스트는 마취 전(Sign In)·절개 전(Time Out)·퇴실 전(Sign Out) 3단계를 모두 수행하며, 부위 표식은 집도의가 마취 전 직접 시행하고 이상 시 누구든 즉시 Speak-up해야 합니다."}
                  </div>
                `;
              }
            });
          });
        }
      }

      render();
    });
  }

  /* ---------- MISSION 2: SHEA 2023 SSI PREVENTION BUNDLE (CODE: 6) ---------- */
  function openSsiBundleModal(api) {
    const isDoc = api.isDoctorTrack();
    api.addClue(
      "s5-ssi",
      "피부준비 트레이 & SSI 위험요인",
      "트레이에 일회용 면도날(Manual Razor) 배치, Cefazolin 2g 절개 5분 전 미투여, 중심체온 35.1°C 저체온, 혈당 198 mg/dL."
    );
    api.setObservation("피부준비 트레이를 조사했습니다. 일회용 면도날(Razor)이 놓여 있고, 예방적 항생제 미투여·저체온(35.1°C)·고혈당(198 mg/dL)이 겹쳐 있습니다.");

    api.openModal("SHEA 2023 · WHO 2018 SSI BUNDLE", "수술부위감염(SSI) 예방 번들 통합 점검", (body) => {
      if (api.isMissionDone("m-ssi")) {
        body.innerHTML = `
          <div class="feedback-box safe">
            <strong>✓ SHEA 2023 SSI 예방 번들 완료</strong><br/>
            • 절개 전 60분 이내 Cefazolin 2g 투여, 면도날 폐기·클리퍼 제모 원칙, 알코올 건조, 능동 가온 ≥36.0°C, 혈당 110–150 mg/dL 관리 완료.<br/>
            • 도출된 승인 코드 2nd 자리: <strong>[ 6 ]</strong> (절개 전 60분 / 정상체온 ≥36.0°C)
          </div>
        `;
        return;
      }

      let step = api.getFlag("ssiStep1Done") ? 2 : 1;

      function render() {
        const traySummaryHtml = `
          <div class="clinical-doc" style="margin-bottom:12px;">
            <div class="clinical-doc-header">
              <h4>피부준비 트레이 &amp; 주술기 SSI 위험요인 점검</h4>
              <span class="critical-stamp">SSI BUNDLE AUDIT</span>
            </div>
            <div class="doc-grid">
              <div class="doc-field"><label>피부준비 트레이 발견 품목</label><strong style="color:#dc2626;">일회용 수동 면도날(Manual Razor) + CHG-알코올 스왑</strong></div>
              <div class="doc-field"><label>예방적 항생제 (Cefazolin 2g)</label><strong style="color:#dc2626;">절개 5분 전 · 수액 클램프 잠김 (미투여)</strong></div>
              <div class="doc-field"><label>중심체온 / 능동 가온기</label><strong style="color:#dc2626;">35.1°C 저체온 · 강제공기 가온기 OFF</strong></div>
              <div class="doc-field"><label>동맥혈 혈당 / 수술실 양압</label><strong style="color:#b45309;">BST 198 mg/dL (DM) · 양압 +15 Pa</strong></div>
            </div>
          </div>
          ${api.isNovice() ? `<div class="novice-tip-box">💡 <strong>입문 가이드:</strong> 예방적 항생제(Cefazolin)는 <strong>절개 전 60분 이내</strong> 투여해야 하며, 제모 시 <strong>면도날(Razor)은 미세 상처로 감염을 유발해 금지</strong>되고 클리퍼만 허용됩니다.</div>` : ""}
        `;

        if (step === 1) {
          body.innerHTML = `
            ${traySummaryHtml}
            <div class="action-section">
              <h4>Step 1/2 · 예방적 항생제(SAP) 시점 · 제모 도구 · 피부 소독 원칙</h4>
              <p>절개 직전 항생제 미투여와 트레이의 일회용 면도날이 동시에 확인되었습니다. SHEA 2023 / WHO SSI 번들에 부합하는 조치는?</p>
              <div class="choice-list" id="s5-ssi1-choices">
                <button class="choice-btn" data-ans="wrong1">1. 수술 지연을 피하려 절개를 먼저 시작한 뒤 지혈 중에 Cefazolin을 정주하고, 면도날로 잔털을 깨끗이 밀어낸다.</button>
                <button class="choice-btn" data-ans="wrong2">2. 제모는 전날 밤 병실에서 면도날로 미리 완료하는 것이 원칙이며, Cefazolin은 봉합 직전 정주해 조직에 오래 남긴다.</button>
                <button class="choice-btn" data-ans="wrong3">3. Cefazolin 투여와 동시에 알코올 소독액을 바르자마자 젖은 상태로 즉시 절개해 소독 효과를 유지한다.</button>
                <button class="choice-btn" data-ans="correct">4. 절개를 멈추고 절개 전 60분 이내 Cefazolin 2g 주입을 완료하며, 제모는 클리퍼만 쓰고 소독액을 건조한다.</button>
              </div>
              <div id="s5-ssi1-fb" style="margin-top:10px;"></div>
            </div>
          `;
          body.querySelectorAll("#s5-ssi1-choices .choice-btn").forEach((btn) => {
            btn.addEventListener("click", () => {
              if (btn.dataset.ans === "correct") {
                api.setFlag("ssiStep1Done", true);
                step = 2;
                render();
              } else {
                btn.classList.add("wrong");
                api.penalize(15, "SSI 예방 번들(절개 전 60분 항생제 · 면도날 금지 · 소독액 건조) 위반");
                body.querySelector("#s5-ssi1-fb").innerHTML = `
                  <div class="feedback-box danger">
                    <strong>SSI 위험 증가!</strong> Cefazolin은 반드시 절개 전 60분 이내 투여(Vancomycin·Fluoroquinolone은 120분)해야 하며, 면도날(Razor)은 피부 미세 열상을 유발하므로 절대 금지(불가피 시 수술 직전 클리퍼만 사용)하고 알코올 소독액은 완전 건조해야 합니다.
                  </div>
                `;
              }
            });
          });
          return;
        }

        if (step === 2) {
          body.innerHTML = `
            ${traySummaryHtml}
            <div class="feedback-box safe">✓ Step 1/2 완료: 절개 전 60분 내 Cefazolin 투여 · 면도날 폐기(클리퍼 원칙) · 알코올 소독액 완전 건조 확인</div>
            <div class="action-section">
              <h4>Step 2/2 · ${isDoc ? "주술기 혈당 조절 · 항생제 재투여 & 종료 원칙" : "수술 중 정상체온 유지 & 양압 수술실 환경 관리"} ${isDoc ? '<span class="md-track-badge">의사 심화 문항</span>' : ""}</h4>
              <p>${isDoc ? "당뇨 환자(혈당 198 mg/dL)의 인공관절 수술에서 주술기 혈당 목표 및 예방적 항생제 재투여·중단 원칙으로 가장 옳은 것은?" : "현재 중심체온 35.1°C 저체온 상태에서 SSI 예방을 위한 수술 중 체온 유지 및 수술실 환경 관리 실무로 가장 옳은 것은?"}</p>
              <div class="choice-list" id="s5-ssi2-choices">
                ${isDoc ? `
                  <button class="choice-btn" data-ans="wrong1">1. 엄격한 혈당 조절을 위해 80 mg/dL 미만으로 유지하고, 인공관절 감염 예방을 위해 배액관 제거 시까지 5일간 항생제를 유지한다.</button>
                  <button class="choice-btn" data-ans="wrong2">2. 수술 중 스트레스 고혈당은 자연 현상이므로 250 mg/dL 이상일 때만 교정하며, 장시간 수술이라도 항생제 추가 투여는 생략한다.</button>
                  <button class="choice-btn" data-ans="correct">3. 혈당을 110~150 mg/dL로 조절하고 장시간·대량출혈 시 항생제를 재투여하되, 수술 종료 후 불필요한 예방 투여는 중단한다.</button>
                ` : `
                  <button class="choice-btn" data-ans="wrong1">1. 수술실 냉방으로 35°C대 저체온을 유지하면 대사가 줄어 유리하므로 가온기를 끄고, 물품 조달을 위해 출입문을 열어둔다.</button>
                  <button class="choice-btn" data-ans="correct">2. 능동 강제공기 가온·가온 수액으로 중심체온 36.0°C 이상을 유지하고, 양압 유지를 위해 출입문 개폐를 최소화한다.</button>
                  <button class="choice-btn" data-ans="wrong2">3. 체온은 수술 종료 후 회복실에서 천천히 올리면 충분하며, 수술 중에는 면 담요 1장만 덮고 출입문은 수시로 열어둔다.</button>
                `}
              </div>
              <div id="s5-ssi2-fb" style="margin-top:10px;"></div>
            </div>
          `;
          body.querySelectorAll("#s5-ssi2-choices .choice-btn").forEach((btn) => {
            btn.addEventListener("click", () => {
              if (btn.dataset.ans === "correct") {
                btn.classList.add("correct");
                body.querySelectorAll("#s5-ssi2-choices .choice-btn").forEach((b) => (b.disabled = true));
                body.querySelector("#s5-ssi2-fb").innerHTML = `
                  <div class="feedback-box safe">
                    <strong>완벽한 SHEA 2023 SSI 예방 번들 수행입니다!</strong><br/>
                    • <strong>절개 전 60분 항생제 · 클리퍼 제모 · 중심체온 ≥36.0°C 능동 가온 · 혈당 110–150 mg/dL · 종료 후 항생제 연장 금지</strong>가 모두 반영되었습니다.<br/>
                    • 예방적 항생제 투여 기준(<strong>6</strong>0분) 및 정상체온(≥3<strong>6</strong>.0°C)에서 두 번째 승인 코드 숫자 <strong>[ 6 ]</strong>이 도출되었습니다!
                  </div>
                `;
                api.completeMission(
                  "m-ssi",
                  1,
                  "6",
                  "✓ 미션 완료 [SHEA 2023 SSI 번들] — 승인 코드 2nd 자리 '6' 확보!"
                );
              } else {
                btn.classList.add("wrong");
                api.penalize(15, "SSI 예방 번들(정상체온·양압통제 또는 혈당 110-150·항생제 종료 원칙) 위반");
                body.querySelector("#s5-ssi2-fb").innerHTML = `
                  <div class="feedback-box danger">
                    <strong>SSI 관리 기준 위반!</strong> ${isDoc ? "SHEA 2023 지침은 저혈당 위험을 피해 주술기 혈당 110~150 mg/dL을 목표로 하고, 반감기 2배 경과 또는 대량출혈 시 재투여하며, 수술 종료 후 예방적 항생제 연장(배액관 유지 목적 포함)을 금지합니다." : "수술 중 저체온(<36.0°C)은 말초 혈관수축과 호중구 기능 저하로 SSI를 유의하게 높이므로 능동 가온으로 ≥36.0°C를 유지하고, 양압 붕괴를 막기 위해 출입문 개폐를 최소화해야 합니다."}
                  </div>
                `;
              }
            });
          });
        }
      }

      render();
    });
  }

  /* ---------- MISSION 3: STERILE FIELD & SURGICAL ASEPSIS (CODE: 2) ---------- */
  function openSterileFieldModal(api, svgRoot) {
    const isDoc = api.isDoctorTrack();
    api.addClue(
      "s5-sterile",
      "멸균 기구 테이블(Back Table) 습윤 침투",
      "멸균 기구 테이블 청색 방포에 생리식염수 누수로 광범위한 습윤 침투(Strike-through) 발생."
    );
    api.setObservation("멸균 기구 테이블(Back Table)을 근접 확인했습니다. 곡반 옆 청색 멸균 방포에 액체가 스며든 습윤 침투(Strike-through)가 뚜렷합니다.");

    api.openModal("STERILE FIELD INTEGRITY", "멸균 기구 테이블(Back Table) 무균술 점검", (body) => {
      if (api.isMissionDone("m-sterile")) {
        body.innerHTML = `
          <div class="feedback-box safe">
            <strong>✓ 멸균영역 유지 및 외과적 무균술 완료</strong><br/>
            • 외과적 손소독 수행, 습윤 침투(Strike-through) 오염 구역 전체 재구성, 멸균 경계 및 이중 장갑 원칙 확인 완료.<br/>
            • 도출된 승인 코드 3rd 자리: <strong>[ 2 ]</strong> (팔꿈치 위 2인치 / 이중 장갑 2겹)
          </div>
        `;
        return;
      }

      let step = !api.getFlag("surgicalScrubDone")
        ? 0
        : api.getFlag("sterileStep1Done")
        ? 2
        : 1;

      function render() {
        const photoHtml = `
          <div class="inspection-photo-wrap" style="margin-bottom:12px;">
            <img src="assets/images/stage5-sterile-closeup.jpg" alt="멸균 기구 테이블 방포 습윤 침투 근접 관찰" class="inspection-photo"/>
            <div class="inspection-photo-caption">
              <span><strong>멸균 기구 테이블(Back Table) 근접 관찰</strong> · 청색 부직포 방포 위 생리식염수 습윤 침투(Strike-through)</span>
            </div>
          </div>
          ${api.isNovice() ? `<div class="novice-tip-box">💡 <strong>입문 가이드:</strong> 멸균 방포가 젖으면 아래쪽 비멸균면의 균이 모세관 현상으로 올라오는 <strong>습윤 침투(Strike-through)</strong>가 발생해 즉시 오염으로 판정합니다.</div>` : ""}
        `;

        if (step === 0) {
          body.innerHTML = `
            ${photoHtml}
            <div class="action-section">
              <h4>멸균 기구 테이블 접근 전 외과적 손소독 확인</h4>
              <p>멸균 기구 테이블의 습윤 침투와 기구 상태를 점검하려 합니다. 지금 어떻게 진행하시겠습니까?</p>
              <div class="choice-list">
                <button class="choice-btn" id="s5-st-touch">1. 멸균 장갑을 바로 착용하면 손을 따로 소독하지 않아도 무균 상태가 유지되므로 즉시 테이블을 점검한다.</button>
                <button class="choice-btn" id="s5-st-scrub">2. 창을 닫고 왼쪽 벽면 외과적 손소독 스테이션에서 손소독(Moment 2)을 먼저 완료한 뒤 돌아와 점검한다.</button>
              </div>
              <div id="s5-st-fb0" style="margin-top:10px;"></div>
            </div>
          `;
          body.querySelector("#s5-st-touch").addEventListener("click", () => {
            api.penalize(10, "WHO 외과적 손소독(Moment 2 · 멸균 영역 접근 전) 미수행");
            body.querySelector("#s5-st-fb0").innerHTML = `
              <div class="feedback-box danger">
                <strong>외과적 손소독 원칙 위반!</strong> 장갑 미세 천공 가능성 때문에 멸균 장갑 착용 및 멸균 영역 접근 전에는 반드시 외과적 손소독을 선행해야 합니다.
              </div>
            `;
          });
          body.querySelector("#s5-st-scrub").addEventListener("click", () => {
            api.closeModal();
            api.setObservation("좋습니다! 왼쪽 벽면의 외과적 손소독 스테이션을 클릭해 손소독을 먼저 완료하십시오.");
          });
          return;
        }

        if (step === 1) {
          body.innerHTML = `
            ${photoHtml}
            <div class="action-section">
              <h4>Step 1/2 · 멸균 방포 습윤 침투(Strike-through) 발견 시 조치</h4>
              <p>멸균 곡반에서 멸균 생리식염수가 흘러 청색 방포가 테이블 하부까지 젖었습니다. 가장 올바른 무균술 조치는?</p>
              <div class="choice-list" id="s5-st1-choices">
                <button class="choice-btn" data-ans="correct">1. 모세관 현상으로 하부 비멸균면 균이 침투하므로 젖은 영역과 접촉 기구를 오염 판정해 새 멸균 세트로 재구성한다.</button>
                <button class="choice-btn" data-ans="wrong1">2. 쏟아진 액체가 멸균 생리식염수이므로 세균 오염 우려가 없어 마른 멸균 거즈로 물기만 닦아내고 그대로 사용한다.</button>
                <button class="choice-btn" data-ans="wrong2">3. 젖은 방포 위에 새 멸균 방포를 한 겹 덧대어 덮으면 차단막이 복구되므로 기구들을 옆으로 옮긴 뒤 계속 사용한다.</button>
                <button class="choice-btn" data-ans="wrong3">4. 테이블 가장자리에서 1인치 안쪽 구역만 젖었으므로 젖은 면과 맞닿은 겸자 끝부분만 알코올 거즈로 닦아 사용한다.</button>
              </div>
              <div id="s5-st1-fb" style="margin-top:10px;"></div>
            </div>
          `;
          body.querySelectorAll("#s5-st1-choices .choice-btn").forEach((btn) => {
            btn.addEventListener("click", () => {
              if (btn.dataset.ans === "correct") {
                api.setFlag("sterileStep1Done", true);
                step = 2;
                render();
              } else {
                btn.classList.add("wrong");
                api.penalize(15, "멸균영역 습윤 침투(Strike-through) 오염 판정 및 재구성 원칙 위반");
                body.querySelector("#s5-st1-fb").innerHTML = `
                  <div class="feedback-box danger">
                    <strong>멸균 붕괴(Strike-through) 위험!</strong> 쏟아진 액체가 멸균 식염수라도 방포를 적시면 하부 비멸균 표면의 미생물이 모세관 현상으로 올라옵니다. 덧대기나 닦아내기는 무효이며 오염 구역과 접촉 기구를 분리·재구성해야 합니다.
                  </div>
                `;
              }
            });
          });
          return;
        }

        if (step === 2) {
          body.innerHTML = `
            ${photoHtml}
            <div class="feedback-box safe">✓ Step 1/2 완료: 습윤 침투(Strike-through) 오염 판정 및 멸균 테이블 재구성 완료</div>
            <div class="action-section">
              <h4>Step 2/2 · ${isDoc ? "이중 장갑(Double-Gloving) & 외과적 손소독 원칙" : "멸균영역 경계 · 멸균 지시자 & 수술실 내 이동 원칙"} ${isDoc ? '<span class="md-track-badge">의사 심화 문항</span>' : ""}</h4>
              <p>${isDoc ? "정형외과 인공관절 수술 집도 시 장갑 천공 대응과 외과적 손소독(WHO/AORN) 원칙으로 가장 옳은 것은?" : "소독간호사 및 순환간호사가 멸균 물품을 개봉하고 멸균 영역 주위에서 이동할 때의 원칙으로 가장 옳은 것은?"}</p>
              <div class="choice-list" id="s5-st2-choices">
                ${isDoc ? `
                  <button class="choice-btn" data-ans="wrong1">1. 촉각을 높이기 위해 단일 장갑을 착용하며, 수술 중 작은 바늘 구멍이 나도 혈액이 안 보이면 종료 시까지 그대로 유지한다.</button>
                  <button class="choice-btn" data-ans="correct">2. 천공 고위험 수술은 이중 장갑으로 손상 시 즉시 교체하고, 손소독은 솔 없이 ABHR을 우선한다.</button>
                  <button class="choice-btn" data-ans="wrong2">3. 외과적 손소독 시 항균 비누와 거친 솔로 손등과 전완부를 10분간 강하게 문질러야만 피부 상재균을 완전히 제거한다.</button>
                ` : `
                  <button class="choice-btn" data-ans="wrong1">1. 멸균 가운의 등면과 허리 아래까지 모두 멸균 영역이며, 멸균 인원이 지나갈 때는 등을 멸균 테이블 쪽으로 향하며 이동한다.</button>
                  <button class="choice-btn" data-ans="correct">2. 허리~가슴 전면과 팔꿈치 위 2인치·테이블 상단만 멸균이며, 지시자 확인 후 정면 대 정면·등 대 등으로 이동한다.</button>
                  <button class="choice-btn" data-ans="wrong2">3. 멸균 포장의 외부가 약간 찢어졌더라도 유효기간이 남아 있고 내부 지시자가 변색되었다면 가장자리를 피해 꺼내 쓴다.</button>
                `}
              </div>
              <div id="s5-st2-fb" style="margin-top:10px;"></div>
            </div>
          `;
          body.querySelectorAll("#s5-st2-choices .choice-btn").forEach((btn) => {
            btn.addEventListener("click", () => {
              if (btn.dataset.ans === "correct") {
                btn.classList.add("correct");
                body.querySelectorAll("#s5-st2-choices .choice-btn").forEach((b) => (b.disabled = true));
                const wet = svgRoot.querySelector("#s5-wet-patch");
                if (wet) wet.setAttribute("opacity", "0");
                body.querySelector("#s5-st2-fb").innerHTML = `
                  <div class="feedback-box safe">
                    <strong>완벽한 멸균영역 유지 및 외과적 무균술 수행입니다!</strong><br/>
                    • <strong>습윤 침투 재구성 · 허리~가슴/팔꿈치 위 2인치 멸균 경계 · 정면 대 정면/등 대 등 이동 · 이중 장갑(2겹) · 외과적 ABHR</strong>이 확인되었습니다.<br/>
                    • 멸균 소매 경계(팔꿈치 위 <strong>2</strong>인치) 및 이중 장갑(<strong>2</strong>겹)에서 세 번째 승인 코드 숫자 <strong>[ 2 ]</strong>가 도출되었습니다!
                  </div>
                `;
                api.completeMission(
                  "m-sterile",
                  2,
                  "2",
                  "✓ 미션 완료 [멸균영역 & 외과적 무균술] — 승인 코드 3rd 자리 '2' 확보!"
                );
                if (api.allMissionsDone()) {
                  const led = svgRoot.querySelector("#s5-door-led");
                  if (led) led.setAttribute("fill", "#22c55e");
                }
              } else {
                btn.classList.add("wrong");
                api.penalize(15, "멸균영역 경계·지시자·이동 또는 이중장갑·외과적 손소독 원칙 위반");
                body.querySelector("#s5-st2-fb").innerHTML = `
                  <div class="feedback-box danger">
                    <strong>외과적 무균술 위반!</strong> ${isDoc ? "인공관절 등 천공 고위험 수술에서는 이중 장갑 착용과 손상 시 즉시 교체가 표준이며, 외과적 손소독은 피부 손상을 유발하는 솔 문지르기 대신 외과용 알코올 손소독(ABHR)이 우선 권장됩니다." : "멸균 영역은 허리~가슴 전면, 팔꿈치 위 2인치, 테이블 상단(가장자리 1인치 제외)뿐이며 포장 파손 시 무조건 오염 판정하고, 멸균 인원은 정면 대 정면 또는 등 대 등으로 이동해야 합니다."}
                  </div>
                `;
              }
            });
          });
        }
      }

      render();
    });
  }

  /* ---------- MISSION 4: SURGICAL COUNT & SIGN OUT (CODE: 3) ---------- */
  function openSurgicalCountModal(api, svgRoot) {
    const isDoc = api.isDoctorTrack();
    api.addClue(
      "s5-count",
      "거즈 카운터 백 불일치 (29 / 30)",
      "개봉 총 거즈 30장(초기 20 + 추가 10) 중 투명 10칸 카운터 백에 9장만 확인(마지막 10번째 칸 비어 있음) — 방사선 비투과성 거즈 1장 행방불명."
    );
    api.setObservation("투명 10칸 거즈 카운터 백을 근접 확인했습니다. 총 30장 중 29장만 확인되고 10번째 칸이 비어 있습니다(1장 불일치)!");

    api.openModal("RETENTION PREVENTION · SIGN OUT", "거즈·기구 계수(Surgical Count) & Sign Out", (body) => {
      if (api.isMissionDone("m-count")) {
        body.innerHTML = `
          <div class="feedback-box safe">
            <strong>✓ 거즈·기구 계수 불일치 해결 및 Sign Out 완료</strong><br/>
            • 봉합 중단 → 전 구역 재탐색 및 폐쇄 전 이동식 X-ray 확인 → 누락 거즈 1장 회수(30/30 일치) 및 Sign Out 인계 완료.<br/>
            • 도출된 승인 코드 4th 자리: <strong>[ 3 ]</strong> (최소 3회 계수 / WHO 3단계)
          </div>
        `;
        return;
      }

      let step = api.getFlag("countStep1Done") ? 2 : 1;

      function render() {
        const photoHtml = `
          <div class="inspection-photo-wrap" style="margin-bottom:12px;">
            <img src="assets/images/stage5-count-closeup.jpg" alt="수술실 투명 10칸 거즈 카운터 백 — 10번째 칸 비어 있음" class="inspection-photo"/>
            <div class="inspection-photo-caption">
              <span><strong>투명 10칸 거즈 카운터 백 근접 관찰</strong> · 파란 방사선 비투과성 실 거즈 9장 확인 / 마지막 1칸 공백 (총 29/30)</span>
            </div>
          </div>
          ${api.isNovice() ? `<div class="novice-tip-box">💡 <strong>입문 가이드:</strong> 거즈가 1장이라도 맞지 않으면 <strong>즉시 봉합을 멈추고 재탐색</strong>하며, 찾지 못하면 <strong>봉합 완료 전 수술실 내 이동식 X-ray</strong>로 잔류 여부를 반드시 확인해야 합니다.</div>` : ""}
        `;

        if (step === 1) {
          body.innerHTML = `
            ${photoHtml}
            <div class="action-section">
              <h4>Step 1/2 · 폐쇄 직전 방사선 비투과성 거즈 1장 불일치 대응</h4>
              <p>관절낭 폐쇄 직전 계수에서 총 30장 중 29장만 확인되었습니다. 체내 이물질 잔류(RSI)를 막기 위한 가장 올바른 절차는?</p>
              <div class="choice-list" id="s5-cnt1-choices">
                <button class="choice-btn" data-ans="wrong1">1. 1장 차이는 초기 개봉 오기일 가능성이 높으므로 그대로 봉합을 끝낸 뒤 회복실에서 추후 X-ray를 촬영한다.</button>
                <button class="choice-btn" data-ans="wrong2">2. 순환간호사 혼자 조용히 쓰레기통과 바닥만 다시 뒤져보고, 집도의 집중을 방해하지 않기 위해 폐쇄 완료 후 보고한다.</button>
                <button class="choice-btn" data-ans="correct">3. 즉시 집도의에게 알리고 봉합을 중단해 창상·실내를 재탐색하며, 미발견 시 폐쇄 전 이동식 X-ray를 촬영한다.</button>
                <button class="choice-btn" data-ans="wrong3">4. 집도의가 육안으로 관절강 안이 깨끗하다고 구두 확인하면 계수 불일치 사유만 차트에 기록하고 X-ray 없이 봉합을 마친다.</button>
              </div>
              <div id="s5-cnt1-fb" style="margin-top:10px;"></div>
            </div>
          `;
          body.querySelectorAll("#s5-cnt1-choices .choice-btn").forEach((btn) => {
            btn.addEventListener("click", () => {
              if (btn.dataset.ans === "correct") {
                api.setFlag("countStep1Done", true);
                step = 2;
                render();
              } else {
                btn.classList.add("wrong");
                api.penalize(15, "수술 계수 불일치 시 즉시 봉합 중단 · 재탐색 · 폐쇄 전 X-ray 원칙 위반");
                body.querySelector("#s5-cnt1-fb").innerHTML = `
                  <div class="feedback-box danger">
                    <strong>체내 이물질 잔류(RSI) 적신호사건 위험!</strong> 계수 불일치 시 즉시 집도의에게 알리고 봉합을 중단한 뒤 창상·방포·바닥·쓰레기통을 전면 재탐색해야 하며, 미발견 시 반드시 봉합 완료 전 수술실 내 이동식 X-ray를 촬영해야 합니다.
                  </div>
                `;
              }
            });
          });
          return;
        }

        if (step === 2) {
          body.innerHTML = `
            ${photoHtml}
            <div class="feedback-box safe">✓ Step 1/2 완료: 봉합 중단·재탐색 및 이동식 X-ray 프로토콜로 방포 접힘 틈새의 누락 거즈 1장 회수 (30/30 일치!)</div>
            <div class="action-section">
              <h4>Step 2/2 · ${isDoc ? "Sign Out 최종 판독 기록 & PACU/병동 인수인계" : "2인 동시 계수 3회 시점 & Sign Out 검체 라벨링"} ${isDoc ? '<span class="md-track-badge">의사 심화 문항</span>' : ""}</h4>
              <p>${isDoc ? "계수 불일치 해소 및 수술 종료(Sign Out) 단계에서 집도의가 완료해야 할 기록·회복실 인수인계 원칙으로 가장 옳은 것은?" : "수술 거즈·바늘·기구 계수의 표준 시점·방법과 Sign Out 시 병리 검체 관리 간호 실무로 가장 옳은 것은?"}</p>
              <div class="choice-list" id="s5-cnt2-choices">
                ${isDoc ? `
                  <button class="choice-btn" data-ans="wrong1">1. 누락 거즈를 결국 찾았으므로 의무기록이나 안전 보고 절차는 생략하고, 회복실 인계는 마취과에만 맡기고 수술실을 떠난다.</button>
                  <button class="choice-btn" data-ans="wrong2">2. 수술 후 예방적 항생제 Cefazolin을 72시간 추가 처방하고, 계수 경과·출혈량·DVT 예방 계획은 다음 날 회진 때 전달한다.</button>
                  <button class="choice-btn" data-ans="correct">3. Sign Out에서 계수·X-ray 결과를 최종 기록하고, PACU에 출혈량·항생제 종료·DVT·통증 계획을 구조화 인계한다.</button>
                ` : `
                  <button class="choice-btn" data-ans="correct">1. 수술 전·폐쇄 전·봉합 후 최소 3회 2인이 소리 내어 계수하고, Sign Out 시 검체 2지표 라벨을 교차 확인한다.</button>
                  <button class="choice-btn" data-ans="wrong1">2. 수술 전과 피부 봉합 완료 후 총 2회만 소독간호사 단독으로 속으로 세어 기록하고, 병리 검체는 수술 종료 후 일괄 라벨링한다.</button>
                  <button class="choice-btn" data-ans="wrong2">3. 추가 개봉한 거즈는 수술이 끝난 뒤 한꺼번에 합산하고, 방사선 비투과성 실이 없는 일반 거즈도 체강 내 지혈에 함께 사용한다.</button>
                `}
              </div>
              <div id="s5-cnt2-fb" style="margin-top:10px;"></div>
            </div>
          `;
          body.querySelectorAll("#s5-cnt2-choices .choice-btn").forEach((btn) => {
            btn.addEventListener("click", () => {
              if (btn.dataset.ans === "correct") {
                btn.classList.add("correct");
                body.querySelectorAll("#s5-cnt2-choices .choice-btn").forEach((b) => (b.disabled = true));
                const tenth = svgRoot.querySelector("#s5-tenth-sponge");
                if (tenth) tenth.setAttribute("opacity", "1");
                body.querySelector("#s5-cnt2-fb").innerHTML = `
                  <div class="feedback-box safe">
                    <strong>완벽한 수술 계수 &amp; Sign Out 안전 관리입니다!</strong><br/>
                    • <strong>최소 3회 2인 동시 구두 계수 · 불일치 시 봉합 중단/재탐색/X-ray · 검체 2지표 검증 · PACU 구조화 인계</strong>가 모두 완수되었습니다.<br/>
                    • 표준 계수 최소 시행 횟수(<strong>3</strong>회) 및 WHO 체크리스트 <strong>3</strong>단계에서 네 번째 승인 코드 숫자 <strong>[ 3 ]</strong>이 도출되었습니다!
                  </div>
                `;
                api.completeMission(
                  "m-count",
                  3,
                  "3",
                  "✓ 미션 완료 [수술 계수 & Sign Out] — 승인 코드 4th 자리 '3' 확보!"
                );
                if (api.allMissionsDone()) {
                  const led = svgRoot.querySelector("#s5-door-led");
                  if (led) led.setAttribute("fill", "#22c55e");
                }
              } else {
                btn.classList.add("wrong");
                api.penalize(15, "수술 계수 3회·2인 원칙 또는 Sign Out 검체/인수인계 기준 위반");
                body.querySelector("#s5-cnt2-fb").innerHTML = `
                  <div class="feedback-box danger">
                    <strong>Sign Out / 계수 기준 위반!</strong> ${isDoc ? "Sign Out에서 계수·X-ray 최종 확인과 기록을 마친 뒤, PACU·병동에 수술 중 출혈량·예방적 항생제 중단 시점·DVT 예방·통증 관리 계획을 구조화하여 인계해야 합니다." : "수술 계수는 소독·순환간호사 2인이 수술 전·폐쇄 전·봉합 후 최소 3회 소리 내어 수행하며, 체강 내에는 반드시 방사선 비투과성 거즈만 쓰고 Sign Out 시 검체 2지표 라벨을 소리 내어 교차 확인합니다."}
                  </div>
                `;
              }
            });
          });
        }
      }

      render();
    });
  }

  /* ---------- EXIT DOOR CLEARANCE TERMINAL (CODE: 4623) ---------- */
  function openDoorLockModal(api) {
    api.setObservation("OR 7 출입문 전자 보안 단말기에 접근했습니다. 4가지 수술실 임상 감사에서 도출된 4자리 승인 코드를 입력하십시오.");
    let entered = "";

    api.openModal("FINAL CLINICAL AUDIT TERMINAL", "출입문 전자 보안 단말기 — OPERATING ROOM 7", (body) => {
      function render() {
        const displayStr = entered.padEnd(4, "_").split("").join(" ");
        const allDone = api.allMissionsDone();
        const digits = api.getState().codeDigits;

        body.innerHTML = `
          <div class="keypad-wrap">
            <div>
              <div class="action-section" style="margin-bottom:12px;">
                <h4>최종 4자리 임상 승인 코드 단서 현황</h4>
                <p style="margin-bottom:8px;">수술실의 4가지 임상 위험요인을 해결하면 각 자리의 코드 단서가 이곳에 기록됩니다.</p>
                <ul style="margin:0; padding-left:18px; font-size:13px; color:#cbd5e1; line-height:1.8;">
                  <li><strong>1st</strong>: ${digits[0] ? `IPSG — 정확한 부위·시술·환자 확인 국제환자안전목표 번호 → <strong>${digits[0]}</strong>` : `<span style="color:#64748b;">미확인 위험요인 #1 해결 시 공개</span>`}</li>
                  <li><strong>2nd</strong>: ${digits[1] ? `SSI — 예방적 항생제 절개 전 60분 / 정상체온 ≥36.0°C → <strong>${digits[1]}</strong>` : `<span style="color:#64748b;">미확인 위험요인 #2 해결 시 공개</span>`}</li>
                  <li><strong>3rd</strong>: ${digits[2] ? `멸균 — 멸균 소매 경계(팔꿈치 위 2인치) / 이중 장갑 2겹 → <strong>${digits[2]}</strong>` : `<span style="color:#64748b;">미확인 위험요인 #3 해결 시 공개</span>`}</li>
                  <li><strong>4th</strong>: ${digits[3] ? `계수 — 수술 거즈·기구 최소 계수 횟수(3회) / WHO 3단계 → <strong>${digits[3]}</strong>` : `<span style="color:#64748b;">미확인 위험요인 #4 해결 시 공개</span>`}</li>
                </ul>
              </div>
              ${!allDone ? `
                <div class="feedback-box info">
                  아직 해결되지 않은 수술실 안전 위험요인이 남아 있습니다. 4가지 체크리스트를 모두 완료해야 최종 보안 잠금이 해제됩니다.
                </div>
              ` : `
                <div class="feedback-box safe">
                  ✓ 4가지 수술실 최종 안전 감사가 모두 통과되었습니다! 도출된 4자리 코드를 입력하고 <strong>해제</strong>를 누르십시오.
                </div>
              `}
              <div id="s5-door-feedback" style="margin-top:10px;"></div>
            </div>

            <div>
              <div class="keypad-display" id="s5-kp-display">${displayStr}</div>
              <div class="keypad-grid">
                ${["1","2","3","4","5","6","7","8","9"].map((n) => `<button class="key-btn" data-key="${n}">${n}</button>`).join("")}
                <button class="key-btn action-clear" data-key="CLR">지움</button>
                <button class="key-btn" data-key="0">0</button>
                <button class="key-btn action-enter" data-key="ENT">해제</button>
              </div>
            </div>
          </div>
        `;

        body.querySelectorAll(".key-btn").forEach((btn) => {
          btn.addEventListener("click", () => {
            api.playSfx("keypad");
            const k = btn.dataset.key;
            const fb = body.querySelector("#s5-door-feedback");
            if (k === "CLR") {
              entered = "";
              body.querySelector("#s5-kp-display").textContent = "____".split("").join(" ");
              fb.innerHTML = "";
              return;
            }
            if (k === "ENT") {
              if (!api.allMissionsDone()) {
                fb.innerHTML = `<div class="feedback-box danger">아직 4가지 수술실 임상 위험요인을 모두 해결하지 않았습니다. 현장 점검을 먼저 완료하십시오.</div>`;
                return;
              }
              if (entered === CLEARANCE_CODE) {
                api.triggerVictory();
              } else {
                api.penalize(5, `출입문 승인 코드 오입력 (${entered || "공백"})`);
                entered = "";
                body.querySelector("#s5-kp-display").textContent = "____".split("").join(" ");
                fb.innerHTML = `<div class="feedback-box danger">승인 코드가 일치하지 않습니다. 임상 수첩의 4자리 코드 단서를 다시 확인하십시오.</div>`;
              }
              return;
            }
            if (entered.length < 4) {
              entered += k;
              body.querySelector("#s5-kp-display").textContent = entered.padEnd(4, "_").split("").join(" ");
            }
          });
        });
      }

      render();
    });
  }

  window.SafeWardStages[stage5.id] = stage5;
})();
