/* ==========================================================================
   STAGE 04 — 중환자실 (Medical ICU · MICU Bed 4: 기구관련감염의 사슬)
   Evidence-Based Care Bundles Applied:
     1) SHEA/IDSA/APIC 2022 CLABSI Bundle (WHO Moment 2, Daily Line Necessity,
        7-day transparent dressing / immediate change if lifted/damp, Scrub the
        Hub, CHG dressing/bath [Nurse] · MSB, >0.5% CHG, Subclavian > Femoral,
        US guidance [Doctor])
     2) SHEA/IDSA/APIC 2022 VAP/VAE Bundle (HOB 30–45°, Daily Toothbrushing
        [Routine CHG oral rinse NOT recommended!], circuit change only if
        soiled/malfunctioning · SSD & Cuff 20–30 cmH2O [Nurse] · Light sedation
        + Daily SAT/SBT & Early Mobility [Doctor])
     3) SHEA/IDSA/APIC 2023 CAUTI Bundle (Closed drainage system, bag below
        bladder & off floor, no dependent loop, soap & water perineal care ·
        Nurse-Driven Early Removal & empty <2/3 [Nurse] · CA-ASB Antimicrobial
        Stewardship [Doctor])
     4) ICU Line Safety (ISO 80369-3 ENFit & Trace the Line), Alarm Fatigue
        (individualized limits, never disable) & CRAB Contact Precautions
        (High-alert pump double-check [Nurse] · CRAB colonization vs VAP
        de-escalation [Doctor])
   Door Clearance Code: 7328
   ========================================================================== */

(function () {
  "use strict";

  window.SafeWardStages = window.SafeWardStages || {};

  const CLEARANCE_CODE = "7328";

  const stage4 = {
    id: "stage4-icu",
    code: "STAGE 04",
    title: "중환자실 · MICU Bed 4",
    briefingHeader: "내과계 중환자실 야간 회진 및 시뮬레이션 브리핑",
    startButtonLabel: "중환자실 조사 시작",
    introTitle: "내과계 중환자실 MICU Bed 4 — 3대 기구관련감염 & 라인 안전 감사",
    introHtml: `
      <p style="margin-top:0;"><strong>04:30, 내과계 중환자실(MICU Bed 4).</strong> 중환자실 새벽 데일리 번들 회진을 시작하는 순간, 원내 감염관리·환자안전 감사 시스템이 출입문을 잠그며 <strong>CODE: SAFE WARD (STAGE 04)</strong>를 발령했습니다.</p>
      <p>입실 6일차인 <strong>최현우 환자(M/64, #26-073519)</strong>는 중심정맥관, 기관내관·인공호흡기, 유치도뇨관, 경장영양 튜브 및 다채널 수액 펌프가 모두 거치된 상태입니다. 현재 중환자실 안에는 <strong>3대 기구관련감염(CLABSI·VAP·CAUTI)과 치명적 라인·알람·다제내성균(CRAB) 위험요인 4가지</strong>가 얽혀 있습니다.</p>
      <ul style="margin:10px 0 0; padding-left:18px;">
        <li>화면에는 표식이 제공되지 않습니다. 중환자실 장비, 환자 흉부 라인, 바닥 도뇨관, 구강간호 트레이, 펌프·경장영양 테이블, EMR, 클립보드를 직접 클릭해 조사하십시오.</li>
        <li>중심정맥관(CVC) 접근 전 <strong>WHO 손위생(Moment 2)</strong> 원칙이 실시간 감시됩니다.</li>
        <li>4가지 복합 위험요인을 최신 번들 기준으로 모두 해결하고, 도출된 <strong>4자리 임상 승인 코드</strong>를 출입문 단말기에 입력하면 통과합니다.</li>
      </ul>
    `,
    initialObservation: "내과계 중환자실 MICU Bed 4에 진입했습니다. 인공호흡기, 구강간호 트레이, 환자 흉부 중심정맥관, 바닥 소변백, 펌프·경장영양 테이블, 모니터, EMR과 클립보드를 세밀히 살펴보십시오.",
    codeSlotLabels: ["CLABSI", "VAP", "CAUTI", "ENFit"],
    initialFlags: {
      handHygieneDone: false,
      emrChecked: false,
      monitorChecked: false,
      clipboardChecked: false,
      clabsiStep1Done: false,
      vapStep1Done: false,
      cautiStep1Done: false,
      linesStep1Done: false
    },

    missions: [
      {
        id: "m-clabsi",
        title: "SHEA 2022 중심정맥관(CLABSI) 예방 번들",
        pendingSummary: "손위생 후 환자 흉부의 중심정맥관 드레싱·허브 및 삽입·유지 번들을 점검하십시오.",
        solvedSummary: "들뜬 드레싱 즉시 교체(정기 7일)·Scrub the Hub·매일 필요성 검토·MSB/CHG 확인 (코드: 7)"
      },
      {
        id: "m-vap",
        title: "SHEA 2022 인공호흡기(VAP/VAE) 예방 번들",
        pendingSummary: "인공호흡기·구강간호 트레이·침상 각도 및 진정/호흡 관리 번들을 점검하십시오.",
        solvedSummary: "두부 거상 30~45°·매일 칫솔질(CHG 구강세척 비권장)·SSD/SAT·SBT 확인 (코드: 3)"
      },
      {
        id: "m-cauti",
        title: "SHEA 2023 유치도뇨관(CAUTI) 예방 번들",
        pendingSummary: "침상 아래 유치도뇨관 소변백 위치·배액 체계·조기 제거 원칙을 점검하십시오.",
        solvedSummary: "방광 아래·바닥 접촉 금지·폐쇄배액 유지·2/3 전 비우기·조기 제거/ASB 스튜어드십 (코드: 2)"
      },
      {
        id: "m-lines-crab",
        title: "ENFit 라인 안전 · 알람 피로 & CRAB 접촉주의",
        pendingSummary: "경장영양/IV 라인 테이블, 모니터 알람 및 CRAB 접촉주의 격리를 점검하십시오.",
        solvedSummary: "ISO 80369-3 ENFit·라인 추적·개별 알람 한계치·CRAB 접촉주의/이중확인 (코드: 8)"
      }
    ],

    debriefSubtitle: "내과계 중환자실 MICU Bed 4에서 최신 SHEA/IDSA/APIC 3대 기구관련감염 번들(CLABSI·VAP·CAUTI)과 ENFit 튜브 오연결 차단, 알람 피로 관리, CRAB 접촉주의를 모두 완수했습니다.",

    debriefCards: [
      {
        tag: "HAI BUNDLE · SHEA/IDSA/APIC 2022 CLABSI 예방 번들",
        title: "중심정맥관 삽입(MSB·쇄골하) & 유지(7일 드레싱·Scrub the Hub·매일 검토)",
        body: "중심정맥관 관련 혈류감염(CLABSI)은 삽입과 유지 번들을 모두 지켜야 차단됩니다. 삽입 시 최대 무균 장벽 주의(MSB), >0.5% CHG-알코올 건조, 성인 대퇴정맥 회피(쇄골하 선호)·초음파 유도를 적용하고, 유지 시 매일 필요성 검토(불필요 시 즉시 제거), 투명 드레싱 7일마다(습윤·들뜸·오염 시 즉시) 교체, CHG 함침 드레싱/침상 목욕 및 접근 전 Scrub the Hub를 이행합니다.",
        bundleItems: [
          "WHO Moment 2 손위생 후 들뜸·습윤·혈액 오염 드레싱 즉시 무균 교체 (투명 드레싱 정기 7일, 거즈 2일)",
          "매일 카테터 필요성 검토(Daily Line Necessity Review) 및 접근 전 Scrub the Hub / 소독 캡 적용",
          "삽입 번들: 최대 무균 장벽 주의(모자·마스크·멸균가운·멸균장갑·전신 대형 멸균방포) + >0.5% CHG-알코올 + 쇄골하 선호",
          "ICU 유지 강화: 생후 2개월 초과 ICU 환자 CHG 함침 드레싱 및 매일 2% CHG 침상 목욕 고려"
        ],
        reference: "SHEA/IDSA/APIC Compendium: Strategies to Prevent CLABSI (2022 Update) · KDCA"
      },
      {
        tag: "HAI BUNDLE · SHEA/IDSA/APIC 2022 VAP/VAE 최신 개정",
        title: "두부 거상 30~45° · 매일 칫솔질(CHG 구강세척 비권장) · SAT/SBT & SSD",
        body: "2022년 SHEA/IDSA/APIC VAP 지침의 가장 중요한 개정은 매일 '칫솔질(Toothbrushing)'을 통한 물리적 치태 제거를 권장하는 반면, 과거에 널리 쓰이던 '일상적 클로르헥시딘(CHG) 구강세척'은 사망률 증가 우려와 근거 불확실로 비권장(No longer recommended)한 점입니다. 또한 두부 거상 30~45°, 진정 최소화 및 매일 SAT/SBT 연계, 성문하 흡인(SSD)·커프 압력 20~30 cmH₂O, 오염 시에만 회로 교체가 핵심입니다.",
        bundleItems: [
          "침상 두부 거상 30~45° 유지(금기 없을 시) — 15~20° 저각도 방치 시 위 내용물 미세흡인 급증",
          "2022 최신 개정: 매일 칫솔질(Toothbrushing) 구강간호 시행 · 일상적 CHG 구강세척 비권장",
          "과진정(RASS -4) 회피 → 얕은 진정 및 매일 자발각성시도(SAT) + 자발호흡시도(SBT) 연계 조기 발관",
          "성문하 분비물 흡인(SSD), 커프 압력 20~30 cmH₂O 유지, 호흡기 회로는 오염·기능 이상 시에만 교체"
        ],
        reference: "SHEA/IDSA/APIC Compendium: Strategies to Prevent VAP/VAE (2022 Update)"
      },
      {
        tag: "HAI BUNDLE · SHEA/IDSA/APIC 2023 CAUTI 예방 번들",
        title: "폐쇄배액·방광 아래·바닥 접촉 금지 & 간호사 주도 조기 제거 · CA-ASB 스튜어드십",
        body: "유치도뇨관 소변백이 바닥에 닿거나 튜브가 U자형으로 처지면(dependent loop) 소변 정체와 상행성 감염이 발생합니다. 폐쇄형 배액 체계는 절대 분리하지 말고 검체는 소독된 전용 채취 포트에서 채취하며, 소변백은 2/3 차기 전 비웁니다. 명확한 적응증이 사라지면 간호사 주도 조기 제거 프로토콜로 즉시 제거하며, 무증상 세균뇨(CA-ASB)에는 불필요한 배양·항생제를 쓰지 않습니다.",
        bundleItems: [
          "소변백은 항상 방광보다 아래에 두고 바닥 접촉 금지 · 튜브 꼬임/U자형 처짐(dependent loop) 제거",
          "폐쇄형 배액 체계(Closed Drainage System) 분리 금지 · 검체는 소독된 전용 채취 포트 이용",
          "소변백 2/3 차기 전 비우기 · 대퇴/복부 고정 · 일상 회음부 위생은 물과 비누(항균연고/소독제 비권장)",
          "매일 적응증 검토·간호사 주도 조기 제거 프로토콜 적용 및 무증상 세균뇨(CA-ASB) 불필요 항생제 금지"
        ],
        reference: "SHEA/IDSA/APIC Compendium: Strategies to Prevent CAUTI (2023 Update) · IDSA ASB Guidelines"
      },
      {
        tag: "ICU SAFETY & MDRO · ENFit(ISO 80369-3) · 알람 피로 & CRAB 접촉주의",
        title: "튜브 오연결 물리적 차단, 개별 알람 적정화 & CRAB 접촉주의 격리",
        body: "경장영양액이 정맥(IV) 라인으로 잘못 주입되는 튜브 오연결은 치명적 적신호사건입니다. 정맥 Luer-lock과 물리적으로 결합되지 않는 ISO 80369-3 ENFit 전용 커넥터·주사기를 사용하고, 연결 전 반드시 시작점부터 끝점까지 라인을 추적(Trace the Line)해야 합니다. 또한 모니터 알람은 임의 음소거 대신 환자 맞춤형 알람 한계치를 설정하며, CRAB 검출 시 즉각 접촉주의 격리와 고빈도 환경 소독을 시행합니다.",
        bundleItems: [
          "튜브 오연결 차단: 경장영양에 ISO 80369-3 ENFit 전용 커넥터·주사기 사용 & 연결 전 라인 전 구간 추적",
          "알람 피로(Alarm Fatigue) 관리: 임의 음소거/비활성화 금지 · 환자 맞춤형 알람 한계치 설정 및 전극·센서 점검",
          "CRAB(카바페넴내성 아시네토박터 바우마니) 접촉주의: 1인실/코호트·가운·장갑·전용기구·고빈도 표면 소독",
          "ICU 다약제(승압제·인슐린·헤파린) 펌프 2인 독립적 이중확인 및 CRAB 집락 vs 감염 감별 스튜어드십"
        ],
        reference: "ISO 80369-3 (ENFit) · JCI NPSG.06.01.01 Clinical Alarm Safety · KDCA 다제내성균(CRAB) 관리지침"
      }
    ],

    getStatusPills(api) {
      const hh = api.getFlag("handHygieneDone");
      const pills = [
        {
          label: hh ? "✓ 손위생 완료" : "○ 손위생 미수행",
          variant: hh ? "active-safe" : ""
        }
      ];
      if (api.isMissionDone("m-lines-crab")) {
        pills.push({ label: "✓ CRAB 접촉주의 · 알람 복구", variant: "active-safe" });
      }
      return pills;
    },

    getHint(api) {
      if (!api.getFlag("emrChecked")) {
        return "먼저 오른쪽 <strong>ICU EMR 워크스테이션 모니터</strong>와 카운터의 <strong>데일리 번들 클립보드</strong>를 클릭해 거치 기구 6일차 현황과 CRAB 배양 결과를 확인하십시오.";
      }
      if (!api.getFlag("handHygieneDone")) {
        return "환자 흉부의 중심정맥관(CVC)을 점검하기 전에, 왼쪽 벽면의 <strong>알코올 손소독제(ABHR)</strong>를 먼저 클릭해 WHO Moment 2 손위생을 수행하십시오.";
      }
      if (!api.isMissionDone("m-clabsi")) {
        return "손위생이 완료되었습니다. 침상 중앙 <strong>환자 흉부(우측 쇄골하 중심정맥관)</strong>를 클릭해 들뜬 드레싱과 CLABSI 번들을 해결하십시오.";
      }
      if (!api.isMissionDone("m-vap")) {
        return "침상 왼쪽의 <strong>인공호흡기</strong> 또는 파란 세척액이 놓인 <strong>구강간호 트레이</strong>를 클릭해 두부 거상 각도와 2022 최신 구강간호(칫솔질 vs CHG) 번들을 점검하십시오.";
      }
      if (!api.isMissionDone("m-cauti")) {
        return "침상 아래쪽 바닥을 유심히 살펴보십시오. <strong>바닥에 닿아 있는 유치도뇨관 소변백</strong>을 클릭해 CAUTI 예방 번들을 해결하십시오.";
      }
      if (!api.isMissionDone("m-lines-crab")) {
        return "침상 오른쪽 <strong>경장영양/IV 펌프 및 주사기 테이블</strong>, 또는 <strong>유리문 격리 안내판·PPE 스테이션 / 생체징후 모니터</strong>를 클릭해 ENFit 라인 안전·알람 피로·CRAB 접촉주의를 완료하십시오.";
      }
      return "4가지 중환자실 임상 위험요인을 모두 해결했습니다! 왼쪽 유리 출입문 옆 <strong>전자 보안 단말기</strong>를 클릭하고 임상 수첩에 모인 4자리 코드(<code>7328</code>)를 입력하십시오.";
    },

    renderSceneSvg() {
      const hoverBox = (x, y, w, h, rx = 6) => `
        <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="transparent"/>
        <rect class="hs-hover-outline" x="${x + 3}" y="${y + 3}" width="${w - 6}" height="${h - 6}" rx="${rx}" fill="rgba(226, 232, 240, 0.05)" stroke="rgba(226, 232, 240, 0.72)" stroke-width="1.5" stroke-dasharray="7 5"/>
      `;

      return `
        <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid meet" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="내과계 중환자실 MICU Bed 4 실사 인터랙티브 씬">
          <defs>
            <linearGradient id="s4-vignette" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="rgba(4,9,18,0.28)"/>
              <stop offset="16%" stop-color="rgba(4,9,18,0)"/>
              <stop offset="86%" stop-color="rgba(4,9,18,0)"/>
              <stop offset="100%" stop-color="rgba(4,9,18,0.36)"/>
            </linearGradient>
            <linearGradient id="s4-acrylic-sheen" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stop-color="rgba(255,255,255,0.20)"/>
              <stop offset="44%" stop-color="rgba(255,255,255,0.02)"/>
              <stop offset="58%" stop-color="rgba(255,255,255,0.09)"/>
              <stop offset="100%" stop-color="rgba(0,0,0,0.22)"/>
            </linearGradient>
          </defs>

          <!-- Clean Photorealistic MICU Bed 4 Background (Zero visual spoilers) -->
          <image id="s4-bg-room-hit" href="assets/images/stage4-icu-bed4.jpg" x="0" y="0" width="1600" height="900" preserveAspectRatio="xMidYMid slice"/>
          <rect x="0" y="0" width="1600" height="900" fill="url(#s4-vignette)" pointer-events="none"/>

          <!-- Subtle Top-Left Diegetic Room Telemetry Stamp -->
          <g pointer-events="none" opacity="0.82">
            <rect x="20" y="18" width="276" height="32" rx="6" fill="rgba(7, 13, 22, 0.68)" stroke="rgba(148, 163, 184, 0.25)" stroke-width="1"/>
            <circle cx="36" cy="34" r="4.5" fill="#38bdf8"/>
            <text x="49" y="39" fill="#e2e8f0" font-size="12.5" font-family="monospace" font-weight="700">MICU BED 4 · 04:30 DAY 6</text>
          </g>

          <!-- NORMAL CONTEXTUAL OBJECT: HEADWALL MEDICAL GAS PANEL -->
          <g id="s4-hs-medgas" class="hotspot" data-hotspot="medgas">
            ${hoverBox(872, 286, 248, 88, 6)}
          </g>

          <!-- HOTSPOT 1: ELECTRONIC DOOR LOCK KEYPAD -->
          <g id="s4-hs-door-lock" class="hotspot" data-hotspot="door">
            ${hoverBox(382, 410, 52, 78, 6)}
            <circle id="s4-door-led" cx="403" cy="432" r="2.0" fill="#ef4444" opacity="0.80"/>
          </g>

          <!-- HOTSPOT 2: WALL ABHR HAND RUB DISPENSER -->
          <g id="s4-hs-abhr" class="hotspot" data-hotspot="abhr">
            ${hoverBox(394, 296, 64, 118, 8)}
          </g>

          <!-- HOTSPOT 3A: GLASS DOOR ISOLATION PLACARD HOLDER -->
          <g id="s4-hs-iso-sign" class="hotspot" data-hotspot="isolation">
            ${hoverBox(200, 254, 88, 98, 4)}
            <!-- Photorealistic Laminated Contact Precaution Sign tucked inside the ICU glass door acrylic holder -->
            <g id="s4-iso-placard" opacity="0" pointer-events="none" transform="matrix(1, 0.035, 0, 1, 0, -8)" style="filter: drop-shadow(0 2px 6px rgba(0,0,0,0.52));">
              <image href="assets/images/sign-contact.jpg" x="206" y="259" width="76" height="88" preserveAspectRatio="xMidYMid slice" style="filter: brightness(0.66) contrast(1.06) saturate(0.84);"/>
              <rect x="206" y="259" width="76" height="88" fill="url(#s4-acrylic-sheen)" stroke="rgba(255,255,255,0.22)" stroke-width="1"/>
            </g>
          </g>

          <!-- HOTSPOT 3B: WALL PPE GOWN & GLOVE CADDY -->
          <g id="s4-hs-ppe-rack" class="hotspot" data-hotspot="ppe">
            ${hoverBox(451, 243, 94, 148, 8)}
          </g>

          <!-- HOTSPOT 4A: BEDSIDE ORAL CARE TRAY (BLUE CHG RINSE, NO TOOTHBRUSH) -->
          <g id="s4-hs-oralcare" class="hotspot" data-hotspot="oralcare">
            ${hoverBox(432, 492, 150, 140, 8)}
          </g>

          <!-- HOTSPOT 4B: MECHANICAL VENTILATOR & BREATHING CIRCUIT -->
          <g id="s4-hs-ventilator" class="hotspot" data-hotspot="ventilator">
            ${hoverBox(572, 346, 144, 238, 8)}
          </g>

          <!-- HOTSPOT 5: ICU MULTI-PARAMETER MONITOR (ALARM SILENCED) -->
          <g id="s4-hs-monitor" class="hotspot" data-hotspot="monitor">
            ${hoverBox(750, 194, 112, 156, 8)}
          </g>

          <!-- HOTSPOT 6: PATIENT CHEST — RIGHT SUBCLAVIAN CVC (CLABSI) -->
          <g id="s4-hs-clabsi" class="hotspot" data-hotspot="clabsi">
            ${hoverBox(816, 390, 230, 164, 12)}
          </g>

          <!-- HOTSPOT 7: FLOOR-TOUCHING FOLEY URINARY DRAINAGE BAG (CAUTI) -->
          <g id="s4-hs-cauti" class="hotspot" data-hotspot="cauti">
            ${hoverBox(956, 682, 150, 162, 10)}
          </g>

          <!-- HOTSPOT 8A: IV & ENTERAL PUMP TOWER -->
          <g id="s4-hs-pumps" class="hotspot" data-hotspot="pumps">
            ${hoverBox(1120, 184, 142, 322, 8)}
          </g>

          <!-- HOTSPOT 8B: TANGLED ENTERAL & IV LINES TABLE (ENFit HAZARD) -->
          <g id="s4-hs-lines" class="hotspot" data-hotspot="lines">
            ${hoverBox(1106, 564, 214, 124, 8)}
          </g>

          <!-- HOTSPOT 9: ICU EMR WORKSTATION (COW) -->
          <g id="s4-hs-emr" class="hotspot" data-hotspot="emr">
            ${hoverBox(1268, 280, 228, 258, 8)}
          </g>

          <!-- HOTSPOT 10: ICU DAILY BUNDLE ROUNDING CLIPBOARD -->
          <g id="s4-hs-clipboard" class="hotspot" data-hotspot="clipboard">
            ${hoverBox(1432, 498, 162, 76, 6)}
          </g>
        </svg>
      `;
    },

    syncSceneVisuals(api) {
      if (api.getFlag("handHygieneDone")) {
        document.getElementById("s4-hs-abhr")?.classList.add("resolved");
      }
      if (api.getFlag("emrChecked")) {
        document.getElementById("s4-hs-emr")?.classList.add("resolved");
      }
      if (api.getFlag("monitorChecked")) {
        document.getElementById("s4-hs-monitor")?.classList.add("resolved");
      }
      if (api.getFlag("clipboardChecked")) {
        document.getElementById("s4-hs-clipboard")?.classList.add("resolved");
      }
      if (api.isMissionDone("m-clabsi")) {
        document.getElementById("s4-hs-clabsi")?.classList.add("resolved");
      }
      if (api.isMissionDone("m-vap")) {
        document.getElementById("s4-hs-ventilator")?.classList.add("resolved");
        document.getElementById("s4-hs-oralcare")?.classList.add("resolved");
      }
      if (api.isMissionDone("m-cauti")) {
        document.getElementById("s4-hs-cauti")?.classList.add("resolved");
      }
      if (api.isMissionDone("m-lines-crab")) {
        document.getElementById("s4-iso-placard")?.setAttribute("opacity", "1");
        document.getElementById("s4-hs-iso-sign")?.classList.add("resolved");
        document.getElementById("s4-hs-ppe-rack")?.classList.add("resolved");
        document.getElementById("s4-hs-pumps")?.classList.add("resolved");
        document.getElementById("s4-hs-lines")?.classList.add("resolved");
      }
      if (api.allMissionsDone()) {
        document.getElementById("s4-door-led")?.setAttribute("fill", "#10b981");
      }
    },

    bindHotspots(container, api) {
      const bind = (id, fn) => {
        const el = container.querySelector(`#${id}`);
        if (el) el.addEventListener("click", fn);
      };

      bind("s4-bg-room-hit", () => {
        api.setObservation("특별한 이상 징후는 보이지 않습니다. 중심정맥관, 인공호흡기·구강간호 트레이, 바닥 소변백, 펌프·경장영양 테이블, 모니터, EMR을 세밀히 살펴보십시오.");
      });
      bind("s4-hs-medgas", () => {
        api.setObservation("벽면 의료가스(O2·압축공기·벽면 흡인기) 패널은 정상 압력으로 작동 중입니다.");
      });
      bind("s4-hs-abhr", () => handleAbhr(api));
      bind("s4-hs-emr", () => openEmrModal(api));
      bind("s4-hs-clipboard", () => openClipboardModal(api));
      bind("s4-hs-monitor", () => openMonitorModal(api));
      bind("s4-hs-clabsi", () => openClabsiModal(api));
      bind("s4-hs-ventilator", () => openVapModal(api));
      bind("s4-hs-oralcare", () => openVapModal(api));
      bind("s4-hs-cauti", () => openCautiModal(api));
      bind("s4-hs-pumps", () => openLinesCrabModal(api));
      bind("s4-hs-lines", () => openLinesCrabModal(api));
      bind("s4-hs-iso-sign", () => openLinesCrabModal(api));
      bind("s4-hs-ppe-rack", () => openLinesCrabModal(api));
      bind("s4-hs-door-lock", () => openDoorLockModal(api));
    }
  };

  /* =================== INTERACTION HANDLERS =================== */

  function handleAbhr(api) {
    api.playSfx("abhr");
    api.setFlag("handHygieneDone", true);
    api.setObservation("알코올 기반 손소독제(ABHR)로 20~30초간 손위생(WHO Moment 2)을 완료했습니다. 이제 중심정맥관과 침습적 기구를 안전하게 점검할 수 있습니다.");
    api.showToast("✓ WHO 손위생 완료 (ABHR 20~30초) — 중심정맥관·무균 처치 준비 완료.", "safe");
  }

  function openEmrModal(api) {
    api.setFlag("emrChecked", true);
    api.setObservation("ICU EMR을 확인했습니다. 침습적 기구 3종 모두 거치 6일차이며, 객담 배양에서 CRAB(카바페넴내성 아시네토박터 바우마니) 양성이 보고되었습니다!");
    api.addClue(
      "s4-clue-emr",
      "ICU EMR: 기구 6일차 & CRAB 객담 양성",
      "최현우(M/64, #26-073519): CVC·ETT·Foley 모두 Day 6, RASS -4(과진정), 소변량 안정(이뇨제 중단), 객담 CRAB(+) — 접촉주의 미게시!"
    );

    let activeTab = "devices";

    api.openModal("ICU ELECTRONIC MEDICAL RECORD", "중환자실 EMR — MICU Bed 4 최현우 (#26-073519)", (body) => {
      function render() {
        const isDev = activeTab === "devices";
        body.innerHTML = `
          <div class="tab-bar">
            <button class="tab-btn ${isDev ? "active" : ""}" data-tab="devices">거치 기구 · 진정 · 배액 현황</button>
            <button class="tab-btn ${!isDev ? "active" : ""}" data-tab="micro">미생물 배양 · 항생제 현황</button>
          </div>
          ${isDev ? `
            <div class="clinical-doc">
              <div class="clinical-doc-header">
                <h4>최현우 (M / 64세) — MICU Bed 4 (입실 6일차)</h4>
                <span class="critical-stamp" style="background:#0f766e;">DEVICE DAY 6 AUDIT</span>
              </div>
              <div class="doc-grid">
                <div class="doc-field"><label>등록번호 (MRN)</label><strong>26-073519 · 패혈성 쇼크/ARDS 회복기</strong></div>
                <div class="doc-field"><label>중심정맥관 (CVC)</label><strong style="color:#dc2626;">우측 쇄골하 3-lumen (Day 6) · 승압제 24h 전 중단, 매일 필요성 검토 누락</strong></div>
                <div class="doc-field"><label>인공호흡기 &amp; 진정</label><strong style="color:#dc2626;">ETT Day 6 · FiO2 0.35 / PEEP 5 · RASS -4 (과진정) · 침상 두부 15~20°</strong></div>
                <div class="doc-field"><label>유치도뇨관 (Foley)</label><strong style="color:#dc2626;">Day 6 · 혈역학 안정 · 소변량 65 mL/hr 유지(이뇨제 중단 48h 경과)</strong></div>
              </div>
              <div class="allergy-banner" style="background:#fffbeb; border-color:#f59e0b; color:#92400e;">
                ⚠️ 경장영양(L-tube) 60 mL/hr 주입 중 · 정맥 수액 및 다약제 인퓨전 펌프(인슐린·헤파린) 병행
              </div>
            </div>
          ` : `
            <div class="clinical-doc">
              <div class="clinical-doc-header">
                <h4>MICROBIOLOGY &amp; ANTIMICROBIAL SUMMARY</h4>
                <span class="critical-stamp">MDRO · CRAB POSITIVE</span>
              </div>
              <div class="doc-grid">
                <div class="doc-field"><label>객담 감시 배양 (03:40 보고)</label><strong style="color:#dc2626;">Acinetobacter baumannii — CRAB (Meropenem R, Imipenem R)</strong></div>
                <div class="doc-field"><label>흉부 X선 / 발열 소견</label><strong>신규 폐침윤 없음 · 체온 36.8°C · WBC 7,800 (정상화 추세)</strong></div>
                <div class="doc-field"><label>소변 검사 (전일 Routine)</label><strong>무증상 · 세균뇨 소견 있으나 발열/측복통/패혈증 악화 없음</strong></div>
                <div class="doc-field"><label>현재 격리 상태</label><strong style="color:#dc2626;">유리문 격리 안내판 비어 있음 (접촉주의 미적용)</strong></div>
              </div>
            </div>
          `}
        `;
        body.querySelectorAll(".tab-btn").forEach((btn) => {
          btn.addEventListener("click", () => {
            activeTab = btn.dataset.tab;
            render();
          });
        });
      }
      render();
    });
  }

  function openClipboardModal(api) {
    api.setFlag("clipboardChecked", true);
    api.setObservation("카운터의 ICU 데일리 번들 회진 기록지를 확인했습니다. SAT/SBT 누락, CHG 구강세척액만 비치, 모니터 알람 임의 음소거 기록이 보입니다.");
    api.addClue(
      "s4-clue-round",
      "ICU 데일리 회진 메모: 번들 누락 4건",
      "두부 거상 미달(15~20°), 칫솔 없이 CHG 구강세척액만 비치, SAT/SBT 미시행, 전 근무조가 빈번한 오경보로 모니터 알람을 음소거(Silenced)해 둠."
    );

    api.openModal("ICU DAILY BUNDLE CHECKLIST", "중환자실 새벽 회진 인계 클립보드", (body) => {
      body.innerHTML = `
        <div class="clinical-doc">
          <div class="clinical-doc-header">
            <h4>MICU BED 4 — NIGHT SHIFT HANDOFF NOTES</h4>
            <span class="critical-stamp" style="background:#f59e0b; color:#1e293b;">BUNDLE GAPS DETECTED</span>
          </div>
          <ul style="margin:0; padding-left:18px; line-height:1.85; font-size:13.5px;">
            <li><strong>CVC (Day 6):</strong> 투명 드레싱 가장자리 들뜸·소량 삼출 있으나 바빠서 교체 미룸.</li>
            <li><strong>VAP 관리:</strong> 구강간호 트레이에 칫솔 없이 0.12% CHG 세척액만 놓여 있고, 환자가 뒤척여 진정제를 증량(RASS -4)해 SAT/SBT 생략.</li>
            <li><strong>도뇨관 (Day 6):</strong> 전일 소변 혼탁해 배액관 연결부를 잠깐 열어 소변 검체를 받으려다 보류함.</li>
            <li><strong>모니터 &amp; 라인:</strong> 심전도 리드 접촉 불량으로 알람이 자주 울려 모니터 알람을 <strong>임의 음소거(Silenced)</strong> 해두었으며, 경장영양 주사기가 IV 포트 옆에 섞여 있음.</li>
          </ul>
        </div>
      `;
    });
  }

  function openMonitorModal(api) {
    api.setFlag("monitorChecked", true);
    api.playSfx("patient");
    api.setObservation("생체징후 모니터의 알람이 '알람 피로(Alarm Fatigue)'로 인해 임의 음소거(ALARMS SILENCED)되어 있습니다! 즉각적인 알람 안전 점검이 필요합니다.");
    api.addClue(
      "s4-clue-alarm",
      "모니터 경고: ALARMS SILENCED (알람 피로 위험)",
      "HR 94 · BP 118/72 (MAP 87) · SpO2 96% · RR 16(Vent). 그러나 잦은 오경보로 알람이 임의 음소거 상태!"
    );

    api.openModal("ICU CLINICAL ALARM AUDIT", "중환자실 생체징후 모니터 — 알람 음소거 감지", (body) => {
      body.innerHTML = `
        <div class="clinical-doc" style="background:#071322; color:#e2e8f0; border-color:#1e293b;">
          <div class="clinical-doc-header" style="border-color:#334155;">
            <h4 style="color:#fbbf24;">MICU BED 4 · ⚠️ ALARMS SILENCED BY USER</h4>
            <span class="critical-stamp">ALARM FATIGUE HAZARD</span>
          </div>
          <div class="doc-grid">
            <div class="doc-field"><label style="color:#94a3b8;">심박수 (HR / ECG)</label><strong class="mono" style="font-size:20px; color:#34d399;">94 bpm (리드 노이즈 간헐 발생)</strong></div>
            <div class="doc-field"><label style="color:#94a3b8;">혈압 (ABP / MAP)</label><strong class="mono" style="font-size:20px; color:#fbbf24;">118 / 72 (MAP 87)</strong></div>
            <div class="doc-field"><label style="color:#94a3b8;">산소포화도 (SpO2)</label><strong class="mono" style="font-size:20px; color:#38bdf8;">96% (FiO2 0.35)</strong></div>
            <div class="doc-field"><label style="color:#94a3b8;">알람 상태</label><strong class="mono" style="font-size:18px; color:#f87171;">🔇 AUDIO PAUSED / DISABLED</strong></div>
          </div>
        </div>
        <div class="feedback-box ${api.isMissionDone("m-lines-crab") ? "safe" : "info"}">
          ${api.isMissionDone("m-lines-crab")
            ? "✓ 알람 한계치 개별 적정화, 전극 점검, ENFit 라인 안전 및 CRAB 접촉주의 조치가 모두 완료되었습니다."
            : "오경보 때문에 알람을 꺼두면 치명적 부정맥·저산소혈증을 놓치는 <strong>알람 피로(Alarm Fatigue)</strong> 적신호사건이 발생합니다. 펌프/경장영양 테이블 또는 격리 구역에서 라인·알람·CRAB 조치를 완료하십시오."}
        </div>
      `;
    });
  }

  function openClabsiModal(api) {
    api.setObservation("환자 우측 쇄골하 중심정맥관(CVC, Day 6) 삽입부와 3-lumen 허브를 확대 점검 중입니다.");
    api.openModal("SHEA 2022 · CLABSI PREVENTION BUNDLE", "중심정맥관(CVC) 삽입·유지 번들 점검", (body) => {
      if (api.isMissionDone("m-clabsi")) {
        body.innerHTML = `
          <div class="feedback-box safe">
            <strong>✓ SHEA 2022 CLABSI 예방 번들 완료 (승인 코드 1st 자리: 7)</strong><br/>
            WHO Moment 2 손위생 → 들뜬 드레싱 즉시 교체(정기 <strong>7일</strong>)·매일 필요성 검토·Scrub the Hub 및 직종별 삽입/유지 핵심 번들을 확인했습니다.
          </div>
        `;
        return;
      }

      const hhDone = api.getFlag("handHygieneDone");
      const isDoc = api.isDoctorTrack();
      let step = !hhDone ? 0 : api.getFlag("clabsiStep1Done") ? 2 : 1;

      function render() {
        const photoHtml = `
          <div class="clinical-photo-card">
            <img src="assets/images/stage4-clabsi-closeup.jpg" alt="들뜨고 습윤된 중심정맥관 투명 드레싱과 노출된 3-lumen 허브" />
            <div class="clinical-photo-caption">
              <div>
                <strong>현장 소견:</strong> 우측 쇄골하 3-lumen CVC (Day 6) · 투명 드레싱 <strong>가장자리 들뜸·습윤·소량 혈액 삼출</strong> · 허브 3개 소독캡 미부착
              </div>
              <div style="font-weight:800; color:${hhDone ? "#6ee7b7" : "#fca5a5"};">
                ${hhDone ? "✓ ABHR 손위생 완료" : "⚠️ 손위생 미수행 (WHO Moment 2)"}
              </div>
            </div>
          </div>
          ${api.isNovice() ? `<div class="novice-tip-box">💡 <strong>입문 가이드:</strong> 중심정맥관 투명 드레싱은 정기 7일(거즈 2일)마다 교체하되, 들뜨거나 젖으면 즉시 교체해야 합니다.</div>` : ""}
        `;

        if (step === 0) {
          body.innerHTML = `
            ${photoHtml}
            <div class="action-section">
              <h4>중심정맥관(CVC) 무균 조작 전 확인</h4>
              <p>들뜬 중심정맥관 드레싱과 노출된 허브를 점검하려 합니다. 지금 어떻게 진행하시겠습니까?</p>
              <div class="choice-list">
                <button class="choice-btn" id="s4-cvc-touch">1. 비멸균 니트릴 장갑을 이중 착용하면 오염을 막을 수 있으므로 바로 드레싱과 허브를 점검한다.</button>
                <button class="choice-btn" id="s4-cvc-abhr">2. 창을 닫고 왼쪽 벽면 알코올 손소독제로 손위생을 먼저 완료한 뒤 돌아와 점검한다.</button>
              </div>
              <div id="s4-cvc-fb0" style="margin-top:10px;"></div>
            </div>
          `;
          body.querySelector("#s4-cvc-touch").addEventListener("click", () => {
            api.penalize(10, "WHO 손위생 Moment 2 (중심정맥관 접근 전) 미수행");
            body.querySelector("#s4-cvc-fb0").innerHTML = `
              <div class="feedback-box danger">
                <strong>WHO 손위생 Moment 2 위반!</strong> 중심정맥관 드레싱·허브 접근 전에는 장갑 착용 여부와 무관하게 반드시 알코올 손소독제(ABHR)로 손위생을 먼저 수행해야 합니다.
              </div>
            `;
          });
          body.querySelector("#s4-cvc-abhr").addEventListener("click", () => {
            api.closeModal();
            api.setObservation("좋습니다! 왼쪽 벽면의 알코올 손소독제(ABHR)를 클릭해 손위생을 먼저 수행하십시오.");
          });
          return;
        }

        if (step === 1) {
          body.innerHTML = `
            ${photoHtml}
            <div class="action-section">
              <h4>Step 1/2 · 중심정맥관 드레싱 손상 &amp; 매일 필요성 검토 (CLABSI 유지 번들)</h4>
              <p>승압제는 24시간 전 중단되었고, 6일차 중심정맥관의 투명 드레싱이 들뜨고 습윤되어 있습니다. 가장 올바른 조치는?</p>
              <div class="choice-list" id="s4-cvc1-choices">
                <button class="choice-btn" data-ans="wrong1">1. 투명 드레싱 정기 교체 주기인 7일이 아직 하루 남았으므로 들뜬 가장자리만 반창고로 덧대어 내일 교체한다.</button>
                <button class="choice-btn" data-ans="wrong2">2. 혈류감염을 예방하기 위해 증상 여부와 무관하게 7일마다 가이드와이어를 이용해 같은 자리에 카테터를 정기 교체한다.</button>
                <button class="choice-btn" data-ans="correct">3. 매일 필요성을 검토해 불필요 시 즉시 제거하고, 유지 시 들뜬 드레싱을 즉시 교체(정기 7일)·허브 소독한다.</button>
                <button class="choice-btn" data-ans="wrong3">4. 드레싱 아래 습윤 소견이 있으나 발열이 없으므로 거즈만 위에 덧붙여 고정하고 허브는 생리식염수로 닦아둔다.</button>
              </div>
              <div id="s4-cvc1-fb" style="margin-top:10px;"></div>
            </div>
          `;
          body.querySelectorAll("#s4-cvc1-choices .choice-btn").forEach((btn) => {
            btn.addEventListener("click", () => {
              if (btn.dataset.ans === "correct") {
                api.setFlag("clabsiStep1Done", true);
                step = 2;
                render();
              } else {
                btn.classList.add("wrong");
                api.penalize(15, "CLABSI 유지 번들(들뜬 드레싱 즉시 교체 · 매일 필요성 검토) 위반");
                body.querySelector("#s4-cvc1-fb").innerHTML = `
                  <div class="feedback-box danger">
                    <strong>CLABSI 위험!</strong> 투명 드레싱은 7일마다 교체하되 젖거나 들뜨면 즉시 교체해야 하며, 가이드와이어 정기 교체는 감염을 줄이지 못해 금지됩니다. 불필요한 라인은 즉시 제거가 최선입니다.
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
            <div class="feedback-box safe">✓ Step 1/2 완료: 매일 필요성 검토 · 들뜬 드레싱 즉시 무균 교체(정기 7일) · Scrub the Hub 확인</div>
            <div class="action-section">
              <h4>Step 2/2 · ${isDoc ? "중심정맥관 신규 삽입 번들 (MSB · 최적 삽입 부위)" : "ICU 중심정맥관 유지 감염관리 간호 실무"} ${isDoc ? '<span class="md-track-badge">의사 심화 문항</span>' : ""}</h4>
              <p>${isDoc ? "성인 중환자실 환자에게 새 중심정맥관을 삽입해야 할 때, SHEA/IDSA/APIC 2022 CLABSI 삽입 번들 원칙으로 가장 옳은 것은?" : "중환자실에서 중심정맥관을 유지하는 동안 CLABSI를 예방하기 위한 핵심 간호 유지 번들로 가장 옳은 것은?"}</p>
              <div class="choice-list" id="s4-cvc2-choices">
                ${isDoc ? `
                  <button class="choice-btn" data-ans="wrong1">1. 응급 시술 속도를 위해 시술자는 마스크·멸균장갑만 착용하고, 접근이 쉬운 성인 대퇴정맥을 1차 부위로 선택한다.</button>
                  <button class="choice-btn" data-ans="correct">2. 최대 무균 장벽(모자·마스크·멸균가운·장갑·전신 방포)과 CHG-알코올 건조 후 대퇴정맥을 피해 쇄골하를 선호한다.</button>
                  <button class="choice-btn" data-ans="wrong2">3. 10% 포비돈요오드로 소독한 뒤 국소 소형 방포만 덮고, 삽입 후 감염 예방을 위해 예방적 전신 항생제를 3일간 투여한다.</button>
                ` : `
                  <button class="choice-btn" data-ans="correct">1. CHG 함침 투명 드레싱·매일 2% CHG 침상 목욕을 적용하고, 약물 주입 전 매번 허브를 마찰 소독(Scrub the Hub)한다.</button>
                  <button class="choice-btn" data-ans="wrong1">2. 중심정맥관 삽입부 감염 예방을 위해 드레싱 교체 시마다 항생제 연고를 두껍게 도포하고 수액 세트는 매일 전부 폐기한다.</button>
                  <button class="choice-btn" data-ans="wrong2">3. 소독제 함침 캡이 없는 허브는 겉보기 오염이 없으면 바로 주사기를 연결하고, 거즈 드레싱은 투명 드레싱과 동일하게 7일 유지한다.</button>
                `}
              </div>
              <div id="s4-cvc2-fb" style="margin-top:10px;"></div>
            </div>
          `;
          body.querySelectorAll("#s4-cvc2-choices .choice-btn").forEach((btn) => {
            btn.addEventListener("click", () => {
              if (btn.dataset.ans === "correct") {
                btn.classList.add("correct");
                body.querySelectorAll("#s4-cvc2-choices .choice-btn").forEach((b) => (b.disabled = true));
                body.querySelector("#s4-cvc2-fb").innerHTML = `
                  <div class="feedback-box safe">
                    <strong>완벽한 SHEA 2022 CLABSI 번들 수행입니다!</strong><br/>
                    • <strong>최대 무균 장벽 주의(MSB) · >0.5% CHG-알코올 · 성인 대퇴정맥 회피(쇄골하 선호) · CHG 드레싱/침상 목욕 · Scrub the Hub · 매일 필요성 검토</strong>가 핵심입니다.<br/>
                    • 중심정맥관 투명 드레싱 정기 교체 주기(<strong>7</strong>일)에서 첫 번째 승인 코드 숫자 <strong>[ 7 ]</strong>이 도출되었습니다!
                  </div>
                `;
                api.completeMission(
                  "m-clabsi",
                  0,
                  "7",
                  "✓ 미션 완료 [SHEA 2022 CLABSI 번들] — 승인 코드 1st 자리 '7' 확보!"
                );
              } else {
                btn.classList.add("wrong");
                api.penalize(15, "CLABSI 삽입(MSB·부위 선택) 또는 유지(CHG·Scrub the Hub) 번들 위반");
                body.querySelector("#s4-cvc2-fb").innerHTML = `
                  <div class="feedback-box danger">
                    예방적 전신 항생제나 삽입부 항생제 연고 도포, 성인 대퇴정맥 1차 선택, 거즈 7일 유지(거즈는 2일), 허브 소독 생략은 모두 CLABSI 예방 지침에 위배됩니다.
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

  function openVapModal(api) {
    api.setObservation("인공호흡기와 구강간호 트레이(칫솔 없이 파란 0.12% CHG 세척액만 놓임), 낮게 눕혀진 침상 두부(15~20°)를 점검 중입니다.");
    api.openModal("SHEA 2022 · VAP / VAE PREVENTION BUNDLE", "인공호흡기 · 구강간호 · 침상 각도 번들 점검", (body) => {
      if (api.isMissionDone("m-vap")) {
        body.innerHTML = `
          <div class="feedback-box safe">
            <strong>✓ SHEA 2022 VAP/VAE 예방 번들 완료 (승인 코드 2nd 자리: 3)</strong><br/>
            침상 두부 거상 <strong>30~45°</strong>, <strong>매일 칫솔질 구강간호(일상적 CHG 구강세척 비권장)</strong>, 오염 시에만 회로 교체 및 SAT·SBT/SSD 관리 원칙을 확인했습니다.
          </div>
        `;
        return;
      }

      const isDoc = api.isDoctorTrack();
      let step = api.getFlag("vapStep1Done") ? 2 : 1;

      function render() {
        const vapDoc = `
          <div class="clinical-doc">
            <div class="clinical-doc-header">
              <h4>인공호흡기 &amp; 구강간호 현장 상태 (MICU Bed 4 · ETT Day 6)</h4>
              <span class="critical-stamp" style="background:#f59e0b; color:#1e293b;">VAP BUNDLE AUDIT</span>
            </div>
            <div class="doc-grid">
              <div class="doc-field"><label>침상 두부 거상 각도 (HOB)</label><strong style="color:#dc2626;">약 15~20° (저각도)</strong></div>
              <div class="doc-field"><label>구강간호 트레이</label><strong style="color:#dc2626;">0.12% CHG 구강세척액만 비치 (칫솔 없음)</strong></div>
              <div class="doc-field"><label>진정 수준 &amp; 자발호흡 평가</label><strong style="color:#dc2626;">RASS -4 (깊은 진정) · SAT/SBT 미시행</strong></div>
              <div class="doc-field"><label>인공호흡기 회로</label><strong>육안상 깨끗함 · 기능 정상 (거치 6일차)</strong></div>
            </div>
          </div>
          ${api.isNovice() ? `<div class="novice-tip-box">💡 <strong>입문 가이드 (2022 최신 개정):</strong> VAP 예방은 두부 거상 30~45°와 매일 칫솔질(Toothbrushing)이 핵심이며, 2022년 지침부터 일상적 CHG 구강세척은 비권장됩니다.</div>` : ""}
        `;

        if (step === 1) {
          body.innerHTML = `
            ${vapDoc}
            <div class="action-section">
              <h4>Step 1/2 · 두부 거상, 구강간호(2022 최신 개정) &amp; 호흡기 회로 관리</h4>
              <p>SHEA/IDSA/APIC 2022 VAP/VAE 최신 지침에 따라 침상 각도, 구강간호 방법, 인공호흡기 회로 교체를 가장 올바르게 적용한 것은?</p>
              <div class="choice-list" id="s4-vap1-choices">
                <button class="choice-btn" data-ans="wrong1">1. 침상 머리를 15~20°로 유지하고, 매일 0.12% CHG 구강세척을 시행하며, 인공호흡기 회로는 감염 예방을 위해 48시간마다 정기 교체한다.</button>
                <button class="choice-btn" data-ans="correct">2. 침상 머리를 30~45° 거상하고 매일 칫솔질로 구강간호(일상 CHG 세척 비권장)하며, 회로는 오염·기능 이상 시에만 교체한다.</button>
                <button class="choice-btn" data-ans="wrong2">3. 침상 머리를 30~45° 거상하되 칫솔질은 출혈 위험으로 금지하고 CHG 세척만 유지하며, 회로는 주 2회 일괄 교체한다.</button>
              </div>
              <div id="s4-vap1-fb" style="margin-top:10px;"></div>
            </div>
          `;
          body.querySelectorAll("#s4-vap1-choices .choice-btn").forEach((btn) => {
            btn.addEventListener("click", () => {
              if (btn.dataset.ans === "correct") {
                api.setFlag("vapStep1Done", true);
                step = 2;
                render();
              } else {
                btn.classList.add("wrong");
                api.penalize(15, "SHEA 2022 VAP 번들(두부 30~45° · 칫솔질[CHG 비권장] · 회로 비정기 교체) 위반");
                body.querySelector("#s4-vap1-fb").innerHTML = `
                  <div class="feedback-box danger">
                    <strong>2022 최신 개정 주의!</strong> 일상적 CHG 구강세척은 사망률 증가 우려로 비권장되며 <strong>매일 칫솔질(Toothbrushing)</strong>이 권장됩니다. 또한 호흡기 회로는 정기 교체 시 오히려 오염 위험이 커져 오염·기능 이상 시에만 교체합니다.
                  </div>
                `;
              }
            });
          });
          return;
        }

        if (step === 2) {
          body.innerHTML = `
            ${vapDoc}
            <div class="feedback-box safe">✓ Step 1/2 완료: 두부 거상 30~45° · 매일 칫솔질(CHG 구강세척 비권장) · 회로 오염 시 교체 확인</div>
            <div class="action-section">
              <h4>Step 2/2 · ${isDoc ? "진정 최소화 · 매일 SAT/SBT 연계 및 조기 발관 처방" : "성문하 흡인(SSD) · 기관내관 커프 압력 & 회로 응축수 간호"} ${isDoc ? '<span class="md-track-badge">의사 심화 문항</span>' : ""}</h4>
              <p>${isDoc ? "환자는 FiO2 0.35·PEEP 5로 호흡이 안정되었으나 깊은 진정(RASS -4) 상태가 유지되고 있습니다. VAP·VAE 감소를 위한 의사 처방 전략은?" : "48시간 이상 삽관된 환자의 VAP 예방을 위해 간호사가 기관내관 커프와 호흡기 회로를 관리하는 가장 올바른 실무는?"}</p>
              <div class="choice-list" id="s4-vap2-choices">
                ${isDoc ? `
                  <button class="choice-btn" data-ans="wrong1">1. 자가 발관 사고를 완전히 차단하기 위해 발관 직전까지 벤조디아제핀 지속 주입으로 RASS -4 깊은 진정을 유지한다.</button>
                  <button class="choice-btn" data-ans="wrong2">2. 자발호흡시도(SBT)는 삽관 10일 이후부터 주 1회 평가하고, 침상 안정 기간 동안 조기 이상(Early Mobility)은 전면 보류한다.</button>
                  <button class="choice-btn" data-ans="correct">3. 얕은 진정으로 감량해 매일 자발각성시도(SAT)와 자발호흡시도(SBT)를 연계 평가하고, 금기가 없으면 조기 이상을 시행한다.</button>
                ` : `
                  <button class="choice-btn" data-ans="correct">1. 커프 압력을 20~30 cmH2O로 유지하고 성문하 분비물 흡인(SSD)을 수행하며, 회로 응축수가 환자에게 역류하지 않게 배출한다.</button>
                  <button class="choice-btn" data-ans="wrong1">2. 흡인을 완벽히 막기 위해 기관내관 커프 압력을 50 cmH2O 이상으로 높게 유지하고, 회로 응축수는 기관내관 쪽으로 흘려보낸다.</button>
                  <button class="choice-btn" data-ans="wrong2">3. 기관내관 커프 압력은 삽관 당일 1회만 확인하면 충분하며, 성문하 분비물은 기침을 유발하므로 흡인하지 않고 둔다.</button>
                `}
              </div>
              <div id="s4-vap2-fb" style="margin-top:10px;"></div>
            </div>
          `;
          body.querySelectorAll("#s4-vap2-choices .choice-btn").forEach((btn) => {
            btn.addEventListener("click", () => {
              if (btn.dataset.ans === "correct") {
                btn.classList.add("correct");
                body.querySelectorAll("#s4-vap2-choices .choice-btn").forEach((b) => (b.disabled = true));
                body.querySelector("#s4-vap2-fb").innerHTML = `
                  <div class="feedback-box safe">
                    <strong>완벽한 SHEA 2022 VAP/VAE 번들 수행입니다!</strong><br/>
                    • <strong>두부 거상 30~45° · 매일 칫솔질 · 얕은 진정 &amp; 매일 SAT/SBT · SSD &amp; 커프 압력 20~30 cmH₂O · 응축수 역류 차단</strong>이 인공호흡기 관련 폐렴을 막는 핵심입니다.<br/>
                    • 두부 거상 기준(<strong>3</strong>0~45°)의 첫 자리에서 두 번째 승인 코드 숫자 <strong>[ 3 ]</strong>이 도출되었습니다!
                  </div>
                `;
                api.completeMission(
                  "m-vap",
                  1,
                  "3",
                  "✓ 미션 완료 [SHEA 2022 VAP 번들] — 승인 코드 2nd 자리 '3' 확보!"
                );
              } else {
                btn.classList.add("wrong");
                api.penalize(15, "VAP 예방 번들(SAT/SBT 진정 최소화 또는 커프 압력·SSD 관리) 위반");
                body.querySelector("#s4-vap2-fb").innerHTML = `
                  <div class="feedback-box danger">
                    과도한 깊은 진정은 삽관 기간과 VAP·섬망 위험을 크게 높이며, 커프 과압(>30 cmH₂O)은 기관 점막 괴사를, 응축수 역류는 오염수 흡인을 유발합니다.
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

  function openCautiModal(api) {
    api.setObservation("침상 아래 바닥에 닿아 있는 유치도뇨관 소변백과 U자형으로 처진 배액 튜브를 확대 점검 중입니다.");
    api.openModal("SHEA 2023 · CAUTI PREVENTION BUNDLE", "유치도뇨관(Foley) 배액 및 조기 제거 번들", (body) => {
      if (api.isMissionDone("m-cauti")) {
        body.innerHTML = `
          <div class="feedback-box safe">
            <strong>✓ SHEA 2023 CAUTI 예방 번들 완료 (승인 코드 3rd 자리: 2)</strong><br/>
            소변백 방광 아래·바닥 접촉 금지·폐쇄배액 유지·물과 비누 회음부 위생·<strong>2/3</strong> 전 비우기 및 조기 제거/CA-ASB 스튜어드십을 확인했습니다.
          </div>
        `;
        return;
      }

      const isDoc = api.isDoctorTrack();
      let step = api.getFlag("cautiStep1Done") ? 2 : 1;

      function render() {
        const photoHtml = `
          <div class="clinical-photo-card">
            <img src="assets/images/stage4-cauti-closeup.jpg" alt="중환자실 바닥에 닿아 있는 유치도뇨관 소변백과 U자형 튜브 처짐" />
            <div class="clinical-photo-caption">
              <div>
                <strong>현장 소견:</strong> 소변백 <strong>바닥 직접 접촉</strong> · 배액 튜브 <strong>U자형 처짐(Dependent Loop)</strong>으로 소변 정체 · 거치 6일차
              </div>
            </div>
          </div>
          ${api.isNovice() ? `<div class="novice-tip-box">💡 <strong>입문 가이드:</strong> 소변백은 방광보다 아래·바닥에 닿지 않게 걸고, 폐쇄배액 체계는 절대 분리하지 않으며, 2/3 차기 전에 비웁니다.</div>` : ""}
        `;

        if (step === 1) {
          body.innerHTML = `
            ${photoHtml}
            <div class="action-section">
              <h4>Step 1/2 · 폐쇄형 배액 체계 · 중력 배액 &amp; 회음부 위생 원칙</h4>
              <p>사진 속 유치도뇨관 배액 오류를 교정하고 소변 검체 채취 및 회음부 위생을 수행할 때, SHEA 2023 지침에 가장 부합하는 것은?</p>
              <div class="choice-list" id="s4-cauti1-choices">
                <button class="choice-btn" data-ans="wrong1">1. 소변백을 침상 난간 위(방광 높이 이상)로 높게 걸어 바닥 접촉을 피하고, 소변 검체는 연결부를 분리해 직접 채취한다.</button>
                <button class="choice-btn" data-ans="correct">2. 소변백은 방광 아래·바닥에서 띄우고 U자 처짐을 없애며, 폐쇄배액을 유지(전용 포트 채취)하고 물과 비누로 닦는다.</button>
                <button class="choice-btn" data-ans="wrong2">3. 튜브 처짐은 그대로 두되 바닥 접촉만 막고, 감염 예방을 위해 매일 요도구에 항균 연고와 포비돈요오드를 반복 도포한다.</button>
              </div>
              <div id="s4-cauti1-fb" style="margin-top:10px;"></div>
            </div>
          `;
          body.querySelectorAll("#s4-cauti1-choices .choice-btn").forEach((btn) => {
            btn.addEventListener("click", () => {
              if (btn.dataset.ans === "correct") {
                api.setFlag("cautiStep1Done", true);
                step = 2;
                render();
              } else {
                btn.classList.add("wrong");
                api.penalize(15, "CAUTI 폐쇄배액·방광 아래 유지·물과 비누 위생 원칙 위반");
                body.querySelector("#s4-cauti1-fb").innerHTML = `
                  <div class="feedback-box danger">
                    소변백을 방광 위로 올리면 역류 감염이, 배액 연결부 분리는 폐쇄체계 파괴가 발생하며, 요도구 항균연고·소독제 일상 도포는 CAUTI를 줄이지 못해 비권장됩니다.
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
            <div class="feedback-box safe">✓ Step 1/2 완료: 방광 아래·바닥 접촉 금지·U자 처짐 제거·폐쇄배액 유지·물과 비누 회음부 위생 확인</div>
            <div class="action-section">
              <h4>Step 2/2 · ${isDoc ? "유치도뇨관 무증상 세균뇨(CA-ASB) 항생제 스튜어드십" : "간호사 주도 조기 제거 프로토콜 & 배액 관리 실무"} ${isDoc ? '<span class="md-track-badge">의사 심화 문항</span>' : ""}</h4>
              <p>${isDoc ? "이뇨제 중단 48시간이 지나 소변량이 안정된 거치 6일차 환자에서 발열·증상 없이 소변 혼탁 및 단순 세균뇨만 보입니다. 가장 올바른 의학적 판단은?" : "혈역학과 소변량(65 mL/hr)이 안정된 거치 6일차 환자에서 CAUTI를 줄이기 위한 핵심 간호 실무는?"}</p>
              <div class="choice-list" id="s4-cauti2-choices">
                ${isDoc ? `
                  <button class="choice-btn" data-ans="wrong1">1. 도뇨관 거치 환자의 소변 혼탁은 감염 전조이므로 무증상이라도 즉시 소변배양을 시행하고 경험적 광범위 항생제를 7일간 처방한다.</button>
                  <button class="choice-btn" data-ans="correct">2. 증상 없는 단순 세균뇨(CA-ASB)에는 배양·항생제를 쓰지 않고, 더 이상 엄격한 적응증이 없으므로 유치도뇨관을 조기 제거한다.</button>
                  <button class="choice-btn" data-ans="wrong2">3. 소변량 확인 편의를 위해 중환자실 퇴실 시까지 도뇨관을 유지하되, 감염 예방 목적으로 방광 항생제 세척을 매일 시행한다.</button>
                ` : `
                  <button class="choice-btn" data-ans="wrong1">1. 단순 요실금이나 기저귀 교체 편의를 위해 퇴실까지 유지하고, 소변백이 가득 찬(100%) 뒤에 다른 환자들과 같은 비커로 비운다.</button>
                  <button class="choice-btn" data-ans="wrong2">2. 도뇨관 고정장치는 피부 자극이 있으므로 제거해 자유롭게 두고, 매일 소변백을 새것으로 교체하며 배액관을 분리한다.</button>
                  <button class="choice-btn" data-ans="correct">3. 매일 적응증을 평가해 간호사 주도 프로토콜로 조기 제거를 추진하고, 대퇴/복부 고정 및 소변백 2/3 차기 전 전용 용기로 비운다.</button>
                `}
              </div>
              <div id="s4-cauti2-fb" style="margin-top:10px;"></div>
            </div>
          `;
          body.querySelectorAll("#s4-cauti2-choices .choice-btn").forEach((btn) => {
            btn.addEventListener("click", () => {
              if (btn.dataset.ans === "correct") {
                btn.classList.add("correct");
                body.querySelectorAll("#s4-cauti2-choices .choice-btn").forEach((b) => (b.disabled = true));
                body.querySelector("#s4-cauti2-fb").innerHTML = `
                  <div class="feedback-box safe">
                    <strong>완벽한 SHEA 2023 CAUTI 예방 판단입니다!</strong><br/>
                    • 불필요한 유치도뇨관의 <strong>조기 제거</strong>가 가장 강력한 CAUTI 예방책이며, 무증상 세균뇨(CA-ASB) 치료나 방광 항생제 세척은 내성만 유발합니다.<br/>
                    • 소변백 비우기 기준(<strong>2</strong>/3 차기 전)에서 세 번째 승인 코드 숫자 <strong>[ 2 ]</strong>가 도출되었습니다!
                  </div>
                `;
                api.completeMission(
                  "m-cauti",
                  2,
                  "2",
                  "✓ 미션 완료 [SHEA 2023 CAUTI 번들] — 승인 코드 3rd 자리 '2' 확보!"
                );
              } else {
                btn.classList.add("wrong");
                api.penalize(15, "CAUTI 조기 제거 원칙 또는 무증상 세균뇨(CA-ASB) 스튜어드십 위반");
                body.querySelector("#s4-cauti2-fb").innerHTML = `
                  <div class="feedback-box danger">
                    단순 편의 목적 유지, 공용 비커 사용, 방광 항생제 세척, 무증상 세균뇨(CA-ASB) 항생제 남용은 모두 CAUTI와 다제내성균을 증가시킵니다.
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

  function openLinesCrabModal(api) {
    api.setObservation("경장영양/IV 펌프 테이블과 유리문 격리 구역을 점검 중입니다. 경장영양 주사기가 열린 IV 3-way 포트 바로 옆에 놓여 있고 CRAB 접촉주의가 누락되어 있습니다!");
    api.openModal("ICU LINES · ALARMS & CRAB ISOLATION", "ENFit 라인 안전 · 알람 피로 & CRAB 접촉주의", (body) => {
      if (api.isMissionDone("m-lines-crab")) {
        body.innerHTML = `
          <div class="feedback-box safe">
            <strong>✓ ENFit 라인 안전 · 알람 피로 &amp; CRAB 격리 완료 (승인 코드 4th 자리: 8)</strong><br/>
            <strong>ISO 80369-3 ENFit</strong> 전용 기구·라인 추적, 개별 알람 한계치 적정화, <strong>CRAB 접촉주의</strong> 및 다약제 이중확인/스튜어드십을 완료했습니다.
          </div>
        `;
        return;
      }

      const isDoc = api.isDoctorTrack();
      let step = api.getFlag("linesStep1Done") ? 2 : 1;

      function render() {
        const photoHtml = `
          <div class="clinical-photo-card">
            <img src="assets/images/stage4-lines-closeup.jpg" alt="경장영양 튜브와 비-ENFit 주사기가 열린 IV 3-way 포트 옆에 엉켜 있는 현장" />
            <div class="clinical-photo-caption">
              <div>
                <strong>현장 소견:</strong> 경장영양액이 담긴 일반 Luer 주사기가 <strong>열린 IV 3-way 포트 바로 옆</strong>에 혼재 · 모니터 <strong>알람 임의 음소거</strong> · 객담 <strong>CRAB 양성</strong>
              </div>
            </div>
          </div>
          ${api.isNovice() ? `<div class="novice-tip-box">💡 <strong>입문 가이드:</strong> 경장영양에는 정맥(Luer)과 물리적으로 끼워지지 않는 ISO 80369-3 ENFit 전용 기구를 사용하고, 연결 전 반드시 라인을 끝까지 추적하십시오.</div>` : ""}
        `;

        if (step === 1) {
          body.innerHTML = `
            ${photoHtml}
            <div class="action-section">
              <h4>Step 1/2 · 튜브 오연결 방지(ENFit) &amp; 임상 알람 피로(Alarm Fatigue) 해결</h4>
              <p>경장영양 튜브와 정맥 라인이 뒤엉켜 있고, 오경보 때문에 생체징후 모니터 알람이 임의 음소거되어 있습니다. 가장 안전한 ICU 조치는?</p>
              <div class="choice-list" id="s4-line1-choices">
                <button class="choice-btn" data-ans="wrong1">1. 기존 일반 Luer 주사기에 노란 테이프만 감아 구분하고, 모니터 알람은 야간 환자 수면을 위해 계속 음소거 상태로 유지한다.</button>
                <button class="choice-btn" data-ans="wrong2">2. 경장영양과 IV 라인을 하나로 묶어 정리해 공간을 절약하고, 오경보가 잦은 심전도 알람 기능만 영구 비활성화한다.</button>
                <button class="choice-btn" data-ans="correct">3. 경장영양에 ENFit(ISO 80369-3) 기구와 라인 추적을 적용하고, 전극 점검·개별 한계치 설정으로 알람을 복구한다.</button>
              </div>
              <div id="s4-line1-fb" style="margin-top:10px;"></div>
            </div>
          `;
          body.querySelectorAll("#s4-line1-choices .choice-btn").forEach((btn) => {
            btn.addEventListener("click", () => {
              if (btn.dataset.ans === "correct") {
                api.setFlag("linesStep1Done", true);
                step = 2;
                render();
              } else {
                btn.classList.add("wrong");
                api.penalize(20, "튜브 오연결(ENFit 미적용) 또는 모니터 알람 임의 음소거 방치");
                body.querySelector("#s4-line1-fb").innerHTML = `
                  <div class="feedback-box danger">
                    <strong>치명적 적신호사건 위험!</strong> 색 테이프에만 의존하면 야간에 경장영양액이 정맥으로 주입될 수 있어 물리적 비호환 규격(<strong>ENFit</strong>)과 라인 추적이 필수이며, 알람은 절대 임의 비활성화하지 말고 전극 교체·개별 한계치 적정화로 해결해야 합니다.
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
            <div class="feedback-box safe">✓ Step 1/2 완료: ISO 80369-3 ENFit 전용 기구 · 라인 추적 · 개별 알람 한계치 복구 확인</div>
            <div class="action-section">
              <h4>Step 2/2 · ${isDoc ? "CRAB 중환자실 집락 vs 감염 감별 및 항생제 스튜어드십" : "CRAB 접촉주의 격리 & ICU 다약제(인슐린·헤파린) 이중확인"} ${isDoc ? '<span class="md-track-badge">의사 심화 문항</span>' : ""}</h4>
              <p>${isDoc ? "발열·신규 폐침윤 없이 임상 회복 중인 환자의 객담 감시 배양에서 CRAB 양성이 보고되었습니다. 중환자실 의사의 감염관리 및 항생제 처방 판단은?" : "객담 배양에서 다제내성균 CRAB이 확인되었고 다채널 펌프로 인슐린·헤파린이 주입 중입니다. 가장 올바른 ICU 간호 조치는?"}</p>
              <div class="choice-list" id="s4-line2-choices">
                ${isDoc ? `
                  <button class="choice-btn" data-ans="correct">1. 즉각 접촉주의(1인실·가운·장갑·환경소독)를 적용하되, 폐렴 징후 없는 단순 집락에는 Colistin 추가를 피한다.</button>
                  <button class="choice-btn" data-ans="wrong1">2. CRAB은 공기 전파가 주경로이므로 음압실만 배정하고, 임상 증상과 무관하게 즉시 Colistin과 Meropenem 3제 병합 요법을 14일간 시작한다.</button>
                  <button class="choice-btn" data-ans="wrong2">3. 임상적으로 호전 중이므로 별도의 접촉주의 격리나 환경소독 강화는 생략하고, 기존 광범위 카바페넴 항생제를 퇴실 시까지 유지한다.</button>
                ` : `
                  <button class="choice-btn" data-ans="wrong1">1. CRAB은 비말주의만 적용해 마스크만 착용하고, 다채널 펌프의 인슐린·헤파린 속도 변경은 응급 시 단독 확인 후 바로 적용한다.</button>
                  <button class="choice-btn" data-ans="correct">2. CRAB 접촉주의(가운·장갑·전용기구·표면 소독)를 즉시 게시하고, 인슐린·헤파린 펌프는 2인 이중확인한다.</button>
                  <button class="choice-btn" data-ans="wrong2">3. 격리 표지판은 다음 날 감염관리실 회진 후 부착하고, 고위험 의약품 펌프는 라벨 색상만 일치하면 별도 이중확인 없이 주입한다.</button>
                `}
              </div>
              <div id="s4-line2-fb" style="margin-top:10px;"></div>
            </div>
          `;
          body.querySelectorAll("#s4-line2-choices .choice-btn").forEach((btn) => {
            btn.addEventListener("click", () => {
              if (btn.dataset.ans === "correct") {
                btn.classList.add("correct");
                body.querySelectorAll("#s4-line2-choices .choice-btn").forEach((b) => (b.disabled = true));
                body.querySelector("#s4-line2-fb").innerHTML = `
                  <div class="feedback-box safe">
                    <strong>완벽한 ICU 안전·감염관리 판단입니다!</strong><br/>
                    • CRAB은 환경 생존력이 매우 높아 <strong>접촉주의 + 고빈도 접촉 표면 소독</strong>이 핵심이며, ENFit·개별 알람 관리·다약제 2인 이중확인이 중환자실 사고를 차단합니다.<br/>
                    • 경장영양 튜브 오연결 방지 국제 표준 규격(ISO <strong>8</strong>0369-3 ENFit)에서 네 번째 승인 코드 숫자 <strong>[ 8 ]</strong>이 도출되었습니다!
                  </div>
                `;
                api.completeMission(
                  "m-lines-crab",
                  3,
                  "8",
                  "✓ 미션 완료 [ENFit · 알람 안전 · CRAB 격리] — 승인 코드 4th 자리 '8' 확보!"
                );
              } else {
                btn.classList.add("wrong");
                api.penalize(15, "CRAB 접촉주의 격리 또는 ICU 다약제 이중확인/스튜어드십 위반");
                body.querySelector("#s4-line2-fb").innerHTML = `
                  <div class="feedback-box danger">
                    CRAB은 접촉과 오염된 환경 표면을 통해 ICU 집단유행을 일으키므로 즉각 접촉주의와 환경소독이 필수이며, 고위험 펌프는 반드시 2인 독립적 이중확인을 거쳐야 합니다.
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

  function openDoorLockModal(api) {
    api.setObservation("MICU Bed 4 출입문 전자 보안 단말기에 접근했습니다. 4가지 중환자실 임상 추리에서 도출된 4자리 승인 코드를 입력하십시오.");
    let entered = "";

    api.openModal("CLINICAL AUDIT TERMINAL", "출입문 전자 보안 단말기 — MICU BED 4", (body) => {
      function render() {
        const displayStr = entered.padEnd(4, "_").split("").join(" ");
        const allDone = api.allMissionsDone();
        const digits = api.getState().codeDigits;

        body.innerHTML = `
          <div class="keypad-wrap">
            <div>
              <div class="action-section" style="margin-bottom:12px;">
                <h4>4자리 임상 승인 코드 단서 현황</h4>
                <p style="margin-bottom:8px;">중환자실의 4가지 임상 위험요인을 해결하면 각 자리의 코드 단서가 이곳에 기록됩니다.</p>
                <ul style="margin:0; padding-left:18px; font-size:13px; color:#cbd5e1; line-height:1.8;">
                  <li><strong>1st</strong>: ${digits[0] ? `CLABSI — 중심정맥관 투명 드레싱 정기 교체 주기(일) → <strong>${digits[0]}</strong>` : `<span style="color:#64748b;">미확인 위험요인 #1 해결 시 공개</span>`}</li>
                  <li><strong>2nd</strong>: ${digits[1] ? `VAP — 침상 두부 거상 기준(30~45°) 첫 자리 → <strong>${digits[1]}</strong>` : `<span style="color:#64748b;">미확인 위험요인 #2 해결 시 공개</span>`}</li>
                  <li><strong>3rd</strong>: ${digits[2] ? `CAUTI — 소변백 비우기 기준(2/3) 분자 → <strong>${digits[2]}</strong>` : `<span style="color:#64748b;">미확인 위험요인 #3 해결 시 공개</span>`}</li>
                  <li><strong>4th</strong>: ${digits[3] ? `ENFit — 경장영양 튜브 국제 규격(ISO 80369-3) 첫 자리 → <strong>${digits[3]}</strong>` : `<span style="color:#64748b;">미확인 위험요인 #4 해결 시 공개</span>`}</li>
                </ul>
              </div>
              ${!allDone ? `
                <div class="feedback-box info">
                  아직 해결되지 않은 임상 위험요인이 남아 있습니다. 4가지 체크리스트를 모두 완료해야 보안 잠금이 최종 해제됩니다.
                </div>
              ` : `
                <div class="feedback-box safe">
                  ✓ 4가지 중환자실 안전 감사가 모두 통과되었습니다! 도출된 4자리 코드를 입력하고 <strong>해제</strong>를 누르십시오.
                </div>
              `}
              <div id="s4-door-feedback" style="margin-top:10px;"></div>
            </div>

            <div>
              <div class="keypad-display" id="s4-kp-display">${displayStr}</div>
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
            const fb = body.querySelector("#s4-door-feedback");
            if (k === "CLR") {
              entered = "";
              body.querySelector("#s4-kp-display").textContent = "____".split("").join(" ");
              fb.innerHTML = "";
              return;
            }
            if (k === "ENT") {
              if (!api.allMissionsDone()) {
                fb.innerHTML = `<div class="feedback-box danger">아직 4가지 중환자실 임상 위험요인을 모두 해결하지 않았습니다. 현장 점검을 먼저 완료하십시오.</div>`;
                return;
              }
              if (entered === CLEARANCE_CODE) {
                api.triggerVictory();
              } else {
                api.penalize(5, `출입문 승인 코드 오입력 (${entered || "공백"})`);
                entered = "";
                body.querySelector("#s4-kp-display").textContent = "____".split("").join(" ");
                fb.innerHTML = `<div class="feedback-box danger">승인 코드가 일치하지 않습니다. 임상 수첩의 4자리 코드 단서를 다시 확인하십시오.</div>`;
              }
              return;
            }
            if (entered.length < 4) {
              entered += k;
              body.querySelector("#s4-kp-display").textContent = entered.padEnd(4, "_").split("").join(" ");
            }
          });
        });
      }

      render();
    });
  }

  window.SafeWardStages[stage4.id] = stage4;
})();
