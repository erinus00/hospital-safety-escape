/* ==========================================================================
   STAGE 01 — 일반 병실 (Ward 702: 야간 당직의 첫 호출)
   Evidence-Based Care Bundles Applied:
     1) JCI IPSG 1 / 4주기 인증기준 1.1: Patient ID (2 Identifiers) + 5 Rights & Allergy Safety
     2) WHO 5 Moments (Moment 2) + WHO 2024 Peripheral Catheter (PVC) Bundle
        (ANTT, 2% CHG in 70% Alcohol, Scrub the Hub, Clinically Indicated Removal)
     3) KDCA CRE/CPE Contact Precautions & Class 2 Statutory Reporting (24h EID)
        + CDC Safe Injection / Sharps Safety (3/4 Rule & No Recapping)
     4) JCI IPSG 6 / 4주기 인증기준 1.4 Fall Prevention Bundle (Morse 65) + IPSG 2 SBAR
   Door Clearance Code: 7235
   ========================================================================== */

(function () {
  "use strict";

  window.SafeWardStages = window.SafeWardStages || {};

  const CLEARANCE_CODE = "7235";

  const stage1 = {
    id: "stage1-ward",
    code: "STAGE 01",
    title: "일반 병실 · Ward 702",
    briefingHeader: "야간 당직 인계 및 시뮬레이션 브리핑",
    startButtonLabel: "병실 조사 시작",
    introTitle: "내과 병동 702호 — 야간 당직 안전 감사 잠금",
    introHtml: `
      <p style="margin-top:0;"><strong>23:10, 내과계 병동 702호.</strong> 야간 당직 순회를 시작하자마자 병동 안전 시뮬레이션 시스템이 출입문을 잠그며 <strong>CODE: SAFE WARD</strong>를 발령했습니다.</p>
      <p>702호-A 병상에는 폐렴으로 입원한 <strong>김민수 환자</strong>가 자정 전 정맥 항생제 투여를 앞두고 있습니다. 현재 병실 안에는 <strong>의료관련감염(HAI) 및 환자안전과 직결된 4가지 복합 위험요인</strong>이 숨어 있습니다.</p>
      <ul style="margin:10px 0 0; padding-left:18px;">
        <li>화면에는 어떤 표식도 제공되지 않습니다. 실제 임상의의 눈으로 병실 구석구석을 직접 클릭해 조사하십시오.</li>
        <li>임상 기록·검사 결과·현장 환경을 교차 검증하고, 무균 처치 전 <strong>기본 감염관리 원칙</strong>을 잊지 마십시오.</li>
        <li>4가지 위험요인을 모두 해결해 얻은 <strong>4자리 임상 승인 코드</strong>를 출입문 보안 단말기에 입력하면 탈출합니다.</li>
      </ul>
    `,
    initialObservation: "702호 병실에 진입했습니다. 실제 병동을 회진하듯 환자 주변, 의료 장비, 카트, 문 주변을 직접 눈으로 살피고 클릭해 조사하십시오.",
    codeSlotLabels: ["투약", "무균", "격리", "낙상"],
    initialFlags: {
      handHygieneDone: false,
      emrChecked: false,
      wristbandChecked: false,
      labChecked: false,
      isolationSet: false,
      sharpsFixed: false,
      bedFixes: {
        height: false,
        rails: false,
        callbell: false,
        wetfloor: false
      }
    },

    missions: [
      {
        id: "m-med",
        title: "IPSG 1 환자 확인 & 투약 안전 번들",
        pendingSummary: "EMR·손목밴드·투약 카트를 교차 확인하십시오.",
        solvedSummary: "2지표 확인·동명이인 오투약 차단 · Levofloxacin 750mg 검증 완료 (코드: 7)"
      },
      {
        id: "m-iv",
        title: "WHO 2024 말초정맥관(PVC) & 손위생 번들",
        pendingSummary: "손위생 후 IV 삽입부 상태·소독·허브 관리 원칙을 평가하십시오.",
        solvedSummary: "정맥염 즉시 제거 · 2% CHG 자연건조 · Scrub the Hub 확인 (코드: 2)"
      },
      {
        id: "m-cre",
        title: "KDCA CRE/CPE 접촉주의·신고 & 폐기물 번들",
        pendingSummary: "미생물 배양 결과와 격리·법정신고·손상성 폐기물통을 점검하십시오.",
        solvedSummary: "CRE 접촉주의·제2급 24h 신고 · 손상성 폐기물 3/4 밀봉 교체 (코드: 3)"
      },
      {
        id: "m-fall",
        title: "4주기 낙상 예방 번들(IPSG 6) & SBAR 보고",
        pendingSummary: "병상 주변 낙상 위험요인을 교정하고 SBAR 보고를 마치십시오.",
        solvedSummary: "가이드레일·침대높이·호출벨·물기 4대 낙상 요인 교정 · SBAR 보고 완료 (코드: 5)"
      }
    ],

    debriefSubtitle: "내과 병동 702호에서 최신 HAI·환자안전 케어 번들(WHO 2024 PVC, KDCA CRE/CPE, JCI IPSG 1·2·5·6, 4주기 인증기준)을 적용해 4대 위험요인을 모두 선제적으로 차단했습니다.",

    debriefCards: [
      {
        tag: "PATIENT SAFETY · JCI IPSG 1 & 투약 안전 번들",
        title: "2가지 이상 독립 지표 확인과 동명이인 오투약 차단",
        body: "환자 확인 시 병실·침상 번호는 절대 확인 지표로 사용할 수 없으며, 반드시 성명 + 등록번호(또는 생년월일) 등 2가지 이상 독립 지표로 교차 검증해야 합니다. 동명이인이 같은 병실에 있을 때 약품 라벨에 등록번호가 누락되면 알레르기 약제나 타 환자 처방이 투여되는 치명적 적신호사건으로 이어집니다.",
        bundleItems: [
          "최소 2가지 독립 지표(성명 + 등록번호/생년월일) 교차 확인 — 병실·침상번호 사용 금지",
          "투약 5 Rights(정확한 환자·약품·용량·경로·시간) + 중증 약물 알레르기(ADR) 사전 대조",
          "동명이인 환자 라벨·EMR 경고 확인 및 등록번호 누락 약품 투여 즉각 중단"
        ],
        reference: "의료기관평가인증원 4주기 급성기병원 인증기준 1.1 · JCI IPSG 1 (Identify Patients Correctly)"
      },
      {
        tag: "HAI PREVENTION · WHO 2024 PVC 번들 & 손위생 5 Moments",
        title: "WHO 손위생 Moment 2와 말초정맥관 삽입·유지 번들",
        body: "WHO 2024 말초혈관카테터(PVC) 예방 지침은 단일 조치가 아닌 삽입·유지·접근·제거 전 과정의 케어 번들 이행을 강조합니다. 정맥염·습윤 드레싱 발견 시 즉시 제거하고, 신규 삽입 시 ANTT와 2% CHG-알코올 완전 건조, 투약 전 'Scrub the Hub' 마찰 소독을 함께 준수해야 혈류감염(BSI)을 예방할 수 있습니다.",
        bundleItems: [
          "WHO Moment 2: 혈관내 카테터·드레싱 조작 전 알코올 손소독제(ABHR) 20~30초 손위생",
          "임상적 적응증 기반 즉시 제거: 발적·압통·드레싱 들뜸 등 정맥염 징후 시 지체 없이 제거 후 반대측 재삽입",
          "ANTT(무균 비접촉술) + >0.5%(2%) Chlorhexidine in 70% Alcohol 도포 후 완전 자연 건조",
          "Scrub the Hub: 수액·항생제 연결 전 니들리스 커넥터/허브를 알코올·CHG 패드로 마찰 소독 후 건조"
        ],
        reference: "WHO Guidelines for Prevention of BSIs Associated with Peripheral Catheters (May 2024) · WHO 5 Moments · KDCA"
      },
      {
        tag: "INFECTION CONTROL · KDCA CRE/CPE & 안전한 주사·폐기물 번들",
        title: "CRE(카바페넴내성장내세균목) 제2급 신고·접촉주의 및 손상성 폐기물 3/4 원칙",
        body: "CRE는 제2급 법정감염병(전수감시)으로 진단 후 24시간 이내 방역통합정보시스템(EID) 신고가 필수이며(혈액=환자, 비혈액 검체=병원체 보유자), KPC 등 카바페넴분해효소 생성(CPE) 확진 시 추가 신고 및 3일 이내 역학조사서를 제출합니다. 동시에 접촉주의 격리와 손상성 폐기물 3/4 밀봉 원칙을 지켜 원내 확산과 자상(NSI) 사고를 막아야 합니다.",
        bundleItems: [
          "법정감염병 신고: CRE 진단 24시간 이내 EID 신고 + CPE(KPC) 확진 시 CPE 추가 신고",
          "접촉주의(Contact Precautions): 1인실/코호트 격리, 출입 시 일회용 가운·장갑, 전용 청진기·혈압계, 고빈도 접촉 표면 소독",
          "손상성 폐기물 안전: 전용용기 3/4(75%) 선 도달 전 완전 밀봉·교체, 주사침 되씌우기(Recapping) 금지, 1환자-1주사기-1바늘"
        ],
        reference: "질병관리청(KDCA) 카바페넴내성장내세균목(CRE) 감염증 관리지침 · CDC One & Only Campaign"
      },
      {
        tag: "PATIENT SAFETY · 4주기 낙상 예방 번들(IPSG 6) & SBAR(IPSG 2)",
        title: "입원 24시간 평가·환경 교정·교육 및 구조화된 SBAR 보고",
        body: "4주기 급성기병원 인증기준의 낙상 예방은 초기평가(입원 24시간 내 Morse) → 약물(Zolpidem 등)·상태 변화 시 재평가 → 고위험군 정보 공유 → 병상 환경 교정 → 환자·보호자 교육 기록까지를 하나의 번들로 관리합니다. 복합 안전·감염 이슈는 SBAR 형식으로 환자 2지표와 구체적 권고를 포함해 즉각 보고해야 합니다.",
        bundleItems: [
          "입원 24시간 이내 Morse Fall Scale 초기평가 및 수면제(Zolpidem) 투약·상태 변화 시 재평가(65점 고위험군)",
          "침대 가이드레일(사이드레일) 미올림은 직접적인 낙상 위험요인 — 취침·야간·고위험 환자에서 가이드레일을 올려 잠금 확인(단, 배회·인지저하 환자는 4면 과잉 억제·월담 추락 여부도 개별 평가)",
          "병상 환경 교정: 침대 최저 높이·바퀴 잠금, 호출벨 손 닿는 위치 고정, 화장실 앞 바닥 물기 제거·미끄럼방지 신발",
          "고위험군 표식·EMR 공유, 환자·보호자 낙상 예방 교육 기록(4주기 인증 필수) 및 IPSG 2 SBAR 구조화 보고"
        ],
        reference: "의료기관평가인증원 4주기 급성기병원 인증기준 1.2 · 1.4 · JCI IPSG 2 & 6 · IHI SBAR Toolkit"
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
      if (api.getFlag("isolationSet")) {
        pills.push({ label: "✓ 접촉주의 활성화", variant: "active-safe" });
      }
      return pills;
    },

    getHint(api) {
      if (!api.getFlag("emrChecked")) {
        return "먼저 오른쪽 <strong>EMR 모바일 카트</strong>를 클릭해 702호 입원 환자들의 의무기록, 알레르기, 낙상 점수를 확인해 보십시오.";
      }
      if (!api.isMissionDone("m-med")) {
        return "<strong>환자 손목밴드</strong>의 등록번호·알레르기와 <strong>EMR 차트</strong>를 비교한 뒤, 오른쪽 <strong>투약 카트</strong>의 약품 라벨이 올바른지 검증하십시오.";
      }
      if (!api.getFlag("handHygieneDone")) {
        return "<strong>말초정맥관(IV)</strong>을 점검하기 전에, 왼쪽 벽면 또는 <strong>침대 발쪽 거치대의 알코올 손소독제(ABHR)</strong>를 먼저 클릭해 WHO Moment 2 손위생을 수행하십시오.";
      }
      if (!api.isMissionDone("m-iv")) {
        return "손위생이 완료되었습니다. 침상 우측의 <strong>말초정맥관 &amp; IV 폴대</strong>를 클릭해 삽입부 염증 소견과 올바른 소독제를 판단하십시오.";
      }
      if (!api.getFlag("labChecked")) {
        return "침상 옆 테이블 위에 놓인 <strong>미생물 배양 보고서</strong>를 확인해 보십시오. 방금 도착한 중요(Critical) 검사 결과가 있습니다.";
      }
      if (!api.isMissionDone("m-cre")) {
        return "배양 보고서에서 <strong>CRE 양성</strong>이 확인되었습니다. 왼쪽 출입문 옆 <strong>격리 안내판 &amp; 손상성 폐기물통</strong>을 클릭해 격리주의 설정과 75% 초과 폐기물통 교체를 완료하십시오.";
      }
      if (!api.isMissionDone("m-fall")) {
        return "EMR의 Morse 낙상 점수(65점)를 기억하십시오. 침상의 <strong>내려진 가이드레일(난간) 및 병상 주변(침대 높이·호출벨·바닥 물기)</strong>을 클릭해 4가지 낙상 위험요인을 교정하고 SBAR 보고를 마치십시오.";
      }
      return "4가지 임상 위험요인을 모두 해결했습니다! 왼쪽 출입문의 <strong>전자 보안 잠금장치</strong>를 클릭하고 임상 수첩에 모인 4자리 코드(<code>7235</code>)를 입력하십시오.";
    },

    renderSceneSvg() {
      const hoverBox = (x, y, w, h, rx = 6) => `
        <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="transparent"/>
        <rect class="hs-hover-outline" x="${x + 3}" y="${y + 3}" width="${w - 6}" height="${h - 6}" rx="${rx}" fill="rgba(226, 232, 240, 0.05)" stroke="rgba(226, 232, 240, 0.72)" stroke-width="1.5" stroke-dasharray="7 5"/>
      `;

      return `
        <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid meet" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="일반 병실 Ward 702 실사 인터랙티브 씬">
          <defs>
            <linearGradient id="vignette" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="rgba(4,9,18,0.28)"/>
              <stop offset="16%" stop-color="rgba(4,9,18,0)"/>
              <stop offset="86%" stop-color="rgba(4,9,18,0)"/>
              <stop offset="100%" stop-color="rgba(4,9,18,0.34)"/>
            </linearGradient>
            <linearGradient id="s1-acrylic-sheen" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stop-color="rgba(255,255,255,0.22)"/>
              <stop offset="42%" stop-color="rgba(255,255,255,0.02)"/>
              <stop offset="55%" stop-color="rgba(255,255,255,0.10)"/>
              <stop offset="100%" stop-color="rgba(0,0,0,0.16)"/>
            </linearGradient>
          </defs>

          <!-- Clean Photorealistic Night-Shift Hospital Ward Background (Zero visual spoilers) -->
          <image id="bg-room-hit" href="assets/images/stage1-ward702.jpg" x="0" y="0" width="1600" height="900" preserveAspectRatio="xMidYMid slice"/>
          <rect x="0" y="0" width="1600" height="900" fill="url(#vignette)" pointer-events="none"/>

          <!-- Subtle Top-Left Diegetic Room Telemetry Stamp -->
          <g pointer-events="none" opacity="0.82">
            <rect x="20" y="18" width="248" height="32" rx="6" fill="rgba(7, 13, 22, 0.68)" stroke="rgba(148, 163, 184, 0.25)" stroke-width="1"/>
            <circle cx="36" cy="34" r="4.5" fill="#2dd4bf"/>
            <text x="49" y="39" fill="#e2e8f0" font-size="12.5" font-family="monospace" font-weight="700">WARD 702-A · 23:10 NIGHT</text>
          </g>

          <!-- NORMAL CONTEXTUAL OBJECT 1: WALL VITAL MONITOR -->
          <g id="hs-vital-monitor" class="hotspot" data-hotspot="vitals">
            ${hoverBox(798, 246, 108, 106, 8)}
          </g>

          <!-- NORMAL CONTEXTUAL OBJECT 2: HEADWALL MEDICAL GAS PANEL -->
          <g id="hs-medical-gas" class="hotspot" data-hotspot="medgas">
            ${hoverBox(454, 282, 336, 70, 6)}
          </g>

          <!-- HOTSPOT 1: ELECTRONIC DOOR LOCK KEYPAD -->
          <g id="hs-door-lock" class="hotspot" data-hotspot="door">
            ${hoverBox(364, 230, 72, 86, 6)}
            <circle id="door-led" cx="400" cy="245" r="2.2" fill="#ef4444" opacity="0.82"/>
          </g>

          <!-- HOTSPOT 2: ISOLATION PLACARD HOLDER + PPE & SHARPS CART -->
          <g id="hs-isolation-station" class="hotspot" data-hotspot="isolation">
            ${hoverBox(98, 220, 120, 134, 4)}
            <!-- Photorealistic Laminated Contact Precaution Sign tucked inside the door acrylic holder -->
            <g id="iso-door-placard" opacity="0" pointer-events="none" style="filter: drop-shadow(0 2px 4px rgba(0,0,0,0.45));">
              <image href="assets/images/sign-contact.jpg" x="115" y="232" width="82" height="114" preserveAspectRatio="xMidYMid meet" style="filter: brightness(0.76) contrast(1.04) saturate(0.90);"/>
              <rect x="115" y="232" width="82" height="114" fill="url(#s1-acrylic-sheen)" stroke="rgba(255,255,255,0.25)" stroke-width="1"/>
            </g>

            ${hoverBox(4, 548, 268, 332, 8)}
          </g>

          <!-- HOTSPOT 3: WALL ABHR HAND RUB DISPENSER -->
          <g id="hs-abhr" class="hotspot" data-hotspot="abhr">
            ${hoverBox(366, 320, 72, 130, 8)}
          </g>

          <!-- HOTSPOT 3B: BED FOOTBOARD HANGING ABHR BOTTLE -->
          <g id="hs-abhr-footboard" class="hotspot" data-hotspot="abhr-footboard">
            ${hoverBox(1120, 536, 68, 112, 8)}
          </g>

          <!-- HOTSPOT 4: PATIENT WRISTBAND -->
          <g id="hs-wristband" class="hotspot" data-hotspot="wristband">
            ${hoverBox(694, 530, 102, 72, 10)}
          </g>

          <!-- HOTSPOT 5: BEDSIDE FALL ENVIRONMENT (Lowered Guide Rails + Call bell + Puddle + Lower Bed Frame) -->
          <g id="hs-bedside-env" class="hotspot" data-hotspot="bedside">
            ${hoverBox(515, 520, 125, 95, 8)}
            ${hoverBox(480, 612, 390, 270, 10)}
          </g>

          <!-- HOTSPOT 6: IV POLE & PERIPHERAL IV LINE -->
          <g id="hs-iv-line" class="hotspot" data-hotspot="iv">
            ${hoverBox(914, 214, 92, 236, 8)}
          </g>

          <!-- HOTSPOT 7: MICROBIOLOGY LAB REPORT SLIP -->
          <g id="hs-lab-slip" class="hotspot" data-hotspot="lab">
            ${hoverBox(948, 456, 172, 102, 8)}
          </g>

          <!-- HOTSPOT 8: EMR WORKSTATION (COW) -->
          <g id="hs-emr" class="hotspot" data-hotspot="emr">
            ${hoverBox(1188, 318, 190, 250, 8)}
          </g>

          <!-- HOTSPOT 9: MEDICATION CART -->
          <g id="hs-med-cart" class="hotspot" data-hotspot="medcart">
            ${hoverBox(1376, 474, 216, 310, 8)}
          </g>
        </svg>
      `;
    },

    syncSceneVisuals(api) {
      if (api.getFlag("handHygieneDone")) {
        document.getElementById("hs-abhr")?.classList.add("resolved");
        document.getElementById("hs-abhr-footboard")?.classList.add("resolved");
      }
      if (api.getFlag("emrChecked")) {
        document.getElementById("hs-emr")?.classList.add("resolved");
      }
      if (api.getFlag("wristbandChecked")) {
        document.getElementById("hs-wristband")?.classList.add("resolved");
      }
      if (api.getFlag("labChecked")) {
        document.getElementById("hs-lab-slip")?.classList.add("resolved");
      }
      if (api.isMissionDone("m-med")) {
        document.getElementById("hs-med-cart")?.classList.add("resolved");
      }
      if (api.isMissionDone("m-iv")) {
        document.getElementById("hs-iv-line")?.classList.add("resolved");
      }
      if (api.getFlag("isolationSet")) {
        document.getElementById("iso-door-placard")?.setAttribute("opacity", "1");
      }
      if (api.isMissionDone("m-cre")) {
        document.getElementById("hs-isolation-station")?.classList.add("resolved");
      }
      if (api.isMissionDone("m-fall")) {
        document.getElementById("hs-bedside-env")?.classList.add("resolved");
      }
      if (api.allMissionsDone()) {
        document.getElementById("door-led")?.setAttribute("fill", "#10b981");
      }
    },

    bindHotspots(container, api) {
      const bind = (id, fn) => {
        const el = container.querySelector(`#${id}`);
        if (el) el.addEventListener("click", fn);
      };

      bind("bg-room-hit", () => {
        api.setObservation("특별한 이상 징후는 보이지 않습니다. 병실의 환자 주변, 문서, 카트, 벽면 장비들을 세밀히 살펴보십시오.");
      });
      bind("hs-vital-monitor", () => openVitalMonitorModal(api));
      bind("hs-medical-gas", () => {
        api.setObservation("벽면 의료가스(O2·흡인·압축공기) 패널과 유량계는 정상 대기 상태입니다. 특이 이상은 발견되지 않았습니다.");
      });
      bind("hs-abhr", () => handleAbhr(api, "wall"));
      bind("hs-abhr-footboard", () => handleAbhr(api, "footboard"));
      bind("hs-emr", () => openEmrModal(api));
      bind("hs-wristband", () => openWristbandModal(api));
      bind("hs-med-cart", () => openMedCartModal(api));
      bind("hs-iv-line", () => openIvModal(api));
      bind("hs-lab-slip", () => openLabSlipModal(api));
      bind("hs-isolation-station", () => openIsolationModal(api));
      bind("hs-bedside-env", () => openBedsideModal(api));
      bind("hs-door-lock", () => openDoorLockModal(api));
    }
  };

  /* =================== INTERACTION HANDLERS =================== */

  function openVitalMonitorModal(api) {
    api.setObservation("벽면 환자 바이탈 모니터를 확인했습니다. 폐렴으로 인한 미열(37.9°C) 외 심박수·혈압·산소포화도는 안정적입니다.");
    api.openModal("PATIENT VITAL MONITOR", "벽면 생체징후 모니터 — 702-A", (body) => {
      body.innerHTML = `
        <div class="clinical-doc" style="background:#071322; color:#e2e8f0; border-color:#1e293b;">
          <div class="clinical-doc-header" style="border-color:#334155;">
            <h4 style="color:#34d399;">BED 702-A · CONTINUOUS TELEMETRY</h4>
            <span class="critical-stamp" style="background:#0f766e;">STABLE</span>
          </div>
          <div class="doc-grid">
            <div class="doc-field"><label style="color:#94a3b8;">심박수 (HR / ECG II)</label><strong class="mono" style="font-size:20px; color:#34d399;">88 bpm (NSR)</strong></div>
            <div class="doc-field"><label style="color:#94a3b8;">산소포화도 (SpO2)</label><strong class="mono" style="font-size:20px; color:#38bdf8;">97% (Room Air)</strong></div>
            <div class="doc-field"><label style="color:#94a3b8;">혈압 (NIBP)</label><strong class="mono" style="font-size:20px; color:#fbbf24;">126 / 78 mmHg</strong></div>
            <div class="doc-field"><label style="color:#94a3b8;">체온 / 호흡수 (BT / RR)</label><strong class="mono" style="font-size:20px; color:#f8fafc;">37.9 °C · 18 /min</strong></div>
          </div>
        </div>
        <div class="feedback-box info">
          생체징후는 미열 외 특이 급변 소견이 없습니다. 병실 내 다른 위험요소(감염관리·투약·환경 안전)를 계속 탐색하십시오.
        </div>
      `;
    });
  }

  function handleAbhr(api, source = "wall") {
    api.playSfx("abhr");
    api.setFlag("handHygieneDone", true);
    const loc = source === "footboard" ? "침대 발쪽 거치대의 알코올 손소독제(ABHR)" : "벽면 알코올 기반 손소독제(ABHR)";
    api.setObservation(`${loc}로 20~30초간 손바닥·손등·손가락 사이·엄지·손톱 밑까지 문질러 손위생을 완료했습니다.`);
    api.showToast(`✓ WHO 손위생 완료 (${source === "footboard" ? "침대 발쪽 ABHR" : "벽면 ABHR"} · 20~30초) — 이제 무균 처치 부위를 안전하게 점검할 수 있습니다.`, "safe");
  }

  function openEmrModal(api) {
    api.setFlag("emrChecked", true);
    api.setObservation("EMR 모니터를 열었습니다. 702호에 동명이인 환자 2명이 입원 중입니다. 등록번호·알레르기·처방·낙상 점수를 꼼꼼히 확인하십시오.");
    api.addClue(
      "clue-emr",
      "EMR 동명이인 & 낙상 고위험 확인",
      "702-A 김민수(M/68, #24-089142): Penicillin 아나필락시스, Levofloxacin 750mg, Morse 65점(고위험) / 702-B 김민수(M/42, #24-089412): NKA, Cefazolin 1g"
    );

    let activeTab = "702A";

    api.openModal("ELECTRONIC MEDICAL RECORD", "EMR 모니터 — 내과 병동 702호 환자 기록", (body) => {
      function render() {
        const isA = activeTab === "702A";
        body.innerHTML = `
          <div class="tab-bar">
            <button class="tab-btn ${isA ? "active" : ""}" data-tab="702A">702-A · 김민수 (M/68 · #24-089142)</button>
            <button class="tab-btn ${!isA ? "active" : ""}" data-tab="702B">702-B · 김민수 (M/42 · #24-089412)</button>
          </div>
          <div class="clinical-doc">
            <div class="clinical-doc-header">
              <h4>${isA ? "김민수 (M / 68세) — 702호-A 침상" : "김민수 (M / 42세) — 702호-B 침상 (금일 퇴원 예정)"}</h4>
              <span class="critical-stamp" style="background:${isA ? "#dc2626" : "#475569"}">
                ${isA ? "ALLERGY · FALL HIGH-RISK" : "NKA · STANDARD"}
              </span>
            </div>
            <div class="doc-grid">
              <div class="doc-field"><label>등록번호 (MRN)</label><strong>${isA ? "24-089142" : "24-089412"}</strong></div>
              <div class="doc-field"><label>생년월일</label><strong>${isA ? "1958-03-14" : "1984-09-22"}</strong></div>
              <div class="doc-field"><label>주진단명</label><strong>${isA ? "지역사회획득 폐렴 (CAP)" : "우측 하퇴 봉와직염 (Cellulitis)"}</strong></div>
              <div class="doc-field"><label>Morse 낙상 위험 점수 (입원 24h 초기평가·약물 재평가)</label><strong style="color:${isA ? "#dc2626" : "#0f172a"}">${isA ? "65점 (고위험군 ≥ 45점) · Zolpidem 투약 후 재평가" : "15점 (저위험군)"}</strong></div>
            </div>
            <div class="doc-field" style="margin-top:8px;">
              <label>정맥 항생제 정규 처방 (Active IV Order)</label>
              <strong style="font-size:15px; color:#0f766e;">${isA ? "Levofloxacin 750 mg IV q24h (24:00 투여 예정)" : "Cefazolin 1 g IV q8h (마지막 용량 투여 완료)"}</strong>
            </div>
            ${isA ? `
              <div class="allergy-banner">
                ⚠️ 중증 약물 알레르기 (ADR): Penicillin / Beta-lactam 계열 — Anaphylaxis 병력 (투여 절대 주의)
              </div>
            ` : `
              <div class="doc-field" style="margin-top:10px; color:#475569;">
                <label>약물 알레르기</label>No Known Allergies (NKA)
              </div>
            `}
          </div>
          <div class="feedback-box info">
            <strong>임상 추리 포인트:</strong> 같은 702호에 <strong>동명이인(김민수)</strong>이 입원해 있습니다. 병실 번호가 아닌 <strong>2가지 독립 지표(성명 + 등록번호)</strong>로 환자 팔찌와 투약 카트를 반드시 대조하십시오.
          </div>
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

  function openWristbandModal(api) {
    api.playSfx("patient");
    api.setFlag("wristbandChecked", true);
    api.setObservation("702-A 침상 환자의 손목밴드를 직접 확인했습니다: 김민수 (M/68, 등록번호 24-089142) · 적색 알레르기 밴드 착용 중.");
    api.addClue(
      "clue-wristband",
      "702-A 환자 손목밴드 확인",
      "성명: 김민수 / 등록번호: 24-089142 / 생년월일: 1958-03-14 / ⚠️ Penicillin Anaphylaxis"
    );

    api.openModal("PATIENT IDENTIFICATION", "702-A 침상 환자 손목밴드 확대 확인", (body) => {
      body.innerHTML = `
        <div class="wristband-visual">
          <div>
            <div style="font-size:11px; color:#475569; font-weight:700;">SAFE WARD MEDICAL CENTER · INPATIENT ID</div>
            <div style="font-size:22px; font-weight:900; margin:2px 0;">김민수 <span style="font-size:14px; font-weight:600; color:#334155;">M / 68세</span></div>
            <div class="mono" style="font-size:14px; font-weight:800; color:#0f766e;">MRN: 24-089142 · DOB: 1958-03-14</div>
          </div>
          <div style="text-align:right; font-family:monospace; font-size:12px; color:#334155;">
            |||||||| |||| |||||<br/>24089142
          </div>
        </div>
        <div class="wristband-allergy">⚠️ ALLERGY ALERT: PENICILLIN / BETA-LACTAM ANAPHYLAXIS</div>
        <div class="feedback-box safe">
          환자 손목밴드에서 <strong>2가지 독립 지표(성명: 김민수, 등록번호: 24-089142)</strong>와 <strong>알레르기 경고 밴드</strong>를 확인했습니다. 이제 투약 카트의 약품과 대조해 보십시오.
        </div>
      `;
    });
  }

  function openMedCartModal(api) {
    api.setObservation("투약 카트 위 24:00 예정 항생제 트레이를 조사 중입니다.");
    api.openModal("MEDICATION SAFETY", "투약 카트 — 24:00 정맥 항생제 검증", (body) => {
      if (api.isMissionDone("m-med")) {
        body.innerHTML = `
          <div class="feedback-box safe">
            <strong>✓ 투약 검증 완료 (승인 코드 1st 자리: 7)</strong><br/>
            동명이인(702-B)의 Cefazolin 1g을 차단하고, 2가지 지표(성명 + 등록번호 24-089142) 확인 후 <strong>Levofloxacin 750mg IV</strong>로 올바르게 준비했습니다.
          </div>
        `;
        return;
      }

      const readyToDeduce = api.getFlag("emrChecked") && api.getFlag("wristbandChecked");
      const isDoc = api.isDoctorTrack();
      let step = 1;

      function render() {
        const trayDoc = `
          <div class="clinical-doc">
            <div class="clinical-doc-header">
              <h4>투약 트레이에 준비된 정맥 항생제 라벨</h4>
              <span class="critical-stamp" style="background:#f59e0b; color:#1e293b;">VERIFY BEFORE ADMIN</span>
            </div>
            <div class="doc-grid">
              <div class="doc-field"><label>표기된 환자명</label><strong>702호 김민수</strong></div>
              <div class="doc-field"><label>등록번호 (MRN)</label><strong style="color:#dc2626;">(미기재 — 누락됨)</strong></div>
              <div class="doc-field"><label>준비된 약품</label><strong style="color:#dc2626;">Cefazolin 1 g IV (1세대 Cephalosporin)</strong></div>
              <div class="doc-field"><label>예정 시간</label><strong>24:00</strong></div>
            </div>
          </div>
        `;

        if (step === 1) {
          body.innerHTML = `
            ${trayDoc}
            ${!readyToDeduce ? `
              <div class="feedback-box info">
                <strong>조사 안내:</strong> 정확한 투약 검증을 위해 먼저 <strong>EMR 모니터</strong>와 <strong>환자 손목밴드</strong>를 모두 확인한 뒤 판단하는 것을 권장합니다.
              </div>
            ` : ""}
            ${api.isNovice() ? `<div class="novice-tip-box">💡 <strong>입문 가이드:</strong> 환자 확인 시 병실 번호가 아닌 2가지 독립 지표(성명+MRN)로 EMR의 정규 처방과 알레르기 병력을 대조해 보십시오.</div>` : ""}
            <div class="action-section">
              <h4>${isDoc ? "Step 1/2 · " : ""}임상 판단: 이 항생제 트레이에 대해 어떤 조치를 취하시겠습니까?</h4>
              <p>환자 확인 원칙(5 Rights)과 알레르기·처방 대조 결과를 바탕으로 가장 올바른 조치를 선택하십시오.</p>
              <div class="choice-list" id="med-choices">
                <button class="choice-btn" data-ans="wrong1">1. 병실 번호(702호)와 환자 성명이 일치하므로 등록번호를 라벨에 수기 보완한 뒤 Cefazolin 1g을 정시 투여한다.</button>
                <button class="choice-btn" data-ans="correct">2. 동명이인 오준비 및 알레르기 위험을 차단하고, 성명·등록번호(#24-089142) 재확인 후 Levofloxacin 750mg으로 교체한다.</button>
                <button class="choice-btn" data-ans="wrong2">3. 페니실린 알레르기 병력이 있으나 1세대 세팔로스포린 교차반응은 낮으므로 Cefazolin 1g을 30분 이상 천천히 정주하며 관찰한다.</button>
                <button class="choice-btn" data-ans="wrong3">4. 투약 지연을 막기 위해 보호자에게 환자 생년월일을 구두 확인한 뒤 준비된 Cefazolin 1g의 첫 용량만 우선 투여한다.</button>
              </div>
              <div id="med-feedback" style="margin-top:12px;"></div>
            </div>
          `;

          body.querySelectorAll("#med-choices .choice-btn").forEach((btn) => {
            btn.addEventListener("click", () => {
              const ans = btn.dataset.ans;
              const fb = body.querySelector("#med-feedback");
              if (ans === "correct") {
                if (isDoc) {
                  step = 2;
                  render();
                  return;
                }
                btn.classList.add("correct");
                body.querySelectorAll("#med-choices .choice-btn").forEach((b) => (b.disabled = true));
                fb.innerHTML = `
                  <div class="feedback-box safe">
                    <strong>정확한 임상 판단입니다!</strong><br/>
                    • 병실 번호는 환자 확인 지표가 아니며, <strong>성명 + 등록번호(24-089142)</strong>로 교차 검증해야 합니다.<br/>
                    • 준비된 Cefazolin 1g은 702-B 동명이인의 처방이며, 702-A 환자는 Penicillin/Beta-lactam 아나필락시스 병력이 있습니다.<br/>
                    • 올바른 처방 <strong>Levofloxacin 750mg</strong>에서 첫 번째 승인 코드 숫자 <strong>[ 7 ]</strong>이 도출되었습니다!
                  </div>
                `;
                api.completeMission(
                  "m-med",
                  0,
                  "7",
                  "✓ 미션 완료 [환자 확인·투약 안전] — 승인 코드 1st 자리 '7' 확보!"
                );
              } else {
                btn.classList.add("wrong");
                api.penalize(15, "동명이인·알레르기 오투약 위험 미차단 (환자 확인 2지표 위반)");
                fb.innerHTML = `
                  <div class="feedback-box danger">
                    <strong>위험한 판단입니다!</strong> EMR과 환자 손목밴드를 다시 대조해 보십시오. 702호에는 동명이인 김민수 환자가 2명 있으며, 702-A 환자의 정규 처방과 알레르기 병력이 준비된 약품과 전혀 다릅니다.
                  </div>
                `;
              }
            });
          });
          return;
        }

        if (step === 2) {
          body.innerHTML = `
            ${trayDoc}
            <div class="feedback-box safe">✓ Step 1/2 완료: 동명이인 Cefazolin 오준비 차단 및 Levofloxacin 750mg IV 재확인</div>
            <div class="action-section">
              <h4>Step 2/2 · 항생제 스튜어드십 임상 판단 <span class="md-track-badge">의사 심화 문항</span></h4>
              <p>702-A 환자(지역사회획득 폐렴으로 Levofloxacin 투여 예정)에서 감시 배양 직장도말 CRE(KPC) 양성이 함께 확인되었으나 복강·장염 증상은 없습니다. 항생제 처방 원칙으로 가장 옳은 것은?</p>
              <div class="choice-list" id="med-md-choices">
                <button class="choice-btn" data-ans="wrong1">1. 직장도말 CRE 양성은 즉시 제균해야 하므로 증상 여부와 무관하게 Colistin과 Tigecycline 병합 요법을 추가한다.</button>
                <button class="choice-btn" data-ans="correct">2. 무증상 직장 집락(Colonization) 자체에는 항생제를 추가하지 않고, 폐렴 원인 치료와 접촉주의 격리에 집중한다.</button>
                <button class="choice-btn" data-ans="wrong2">3. KPC 분해효소에 대응하기 위해 현재 Levofloxacin을 중단하고 Meropenem 고용량으로 교체 처방한다.</button>
              </div>
              <div id="med-md-fb" style="margin-top:12px;"></div>
            </div>
          `;
          body.querySelectorAll("#med-md-choices .choice-btn").forEach((btn) => {
            btn.addEventListener("click", () => {
              const fb = body.querySelector("#med-md-fb");
              if (btn.dataset.ans === "correct") {
                btn.classList.add("correct");
                body.querySelectorAll("#med-md-choices .choice-btn").forEach((b) => (b.disabled = true));
                fb.innerHTML = `
                  <div class="feedback-box safe">
                    <strong>탁월한 항생제 스튜어드십 판단입니다!</strong><br/>
                    • 직장도말 등 무증상 집락(Colonization)에 대한 불필요한 광범위 항생제 투여는 독성과 추가 내성만 유발합니다. 실제 감염원(CAP) 치료와 접촉주의 격리가 원칙입니다.<br/>
                    • 올바른 처방 <strong>Levofloxacin 750mg</strong>에서 첫 번째 승인 코드 숫자 <strong>[ 7 ]</strong>이 도출되었습니다!
                  </div>
                `;
                api.completeMission(
                  "m-med",
                  0,
                  "7",
                  "✓ 미션 완료 [환자 확인·항생제 스튜어드십] — 승인 코드 1st 자리 '7' 확보!"
                );
              } else {
                btn.classList.add("wrong");
                api.penalize(15, "CRE 무증상 집락 과잉 항생제 투여 또는 카바페넴 부적절 처방");
                fb.innerHTML = `
                  <div class="feedback-box danger">
                    <strong>항생제 스튜어드십 위반!</strong> 무증상 직장 집락은 치료 대상이 아니며, KPC 생성 균주는 카바페넴(Meropenem)을 분해하므로 교체 처방 역시 부적절합니다.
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

  function openIvModal(api) {
    api.setObservation("환자 우측 전완에 거치된 말초정맥관(PVC)과 수액 라인을 확인 중입니다.");
    api.openModal("HAI PREVENTION · VASCULAR ACCESS", "말초정맥관(PVC) 삽입부 점검 및 무균술", (body) => {
      if (api.isMissionDone("m-iv")) {
        body.innerHTML = `
          <div class="feedback-box safe">
            <strong>✓ WHO 2024 말초정맥관(PVC) 번들 완료 (승인 코드 2nd 자리: 2)</strong><br/>
            WHO Moment 2 손위생 → 정맥염 카테터 즉시 제거 → ANTT 및 <strong>2% Chlorhexidine in 70% Alcohol</strong> 완전 자연 건조 → <strong>Scrub the Hub</strong> 허브 소독까지 전체 번들을 확인했습니다.
          </div>
        `;
        return;
      }

      const hhDone = api.getFlag("handHygieneDone");
      let step = hhDone ? 1 : 0;

      function render() {
        const ivVisualSvg = `
          <div class="clinical-photo-card">
            <img src="assets/images/stage1-iv-closeup.jpg" alt="말초정맥관 삽입부 임상 클로즈업" />
            <div class="clinical-photo-caption">
              <div>
                <strong>삽입부 소견:</strong> 우측 전완(12/06 삽입 · 5일차) · <strong>국소 발적(+), 압통(+)</strong> · 투명 드레싱 <strong>습윤 및 가장자리 들뜸</strong>
              </div>
              <div style="font-weight:800; color:${hhDone ? "#6ee7b7" : "#fca5a5"};">
                ${hhDone ? "✓ ABHR 손위생 완료" : "⚠️ 손위생 미수행 (WHO Moment 2)"}
              </div>
            </div>
          </div>
        `;

        if (step === 0) {
          body.innerHTML = `
            ${ivVisualSvg}
            <div class="action-section">
              <h4>무균 처치 접근 전 확인</h4>
              <p>말초정맥관 삽입부 촉진 및 라인 조작을 시작하려고 합니다. 지금 어떻게 진행하시겠습니까?</p>
              <div class="choice-list">
                <button class="choice-btn" id="iv-touch-now">1. 손에 눈에 보이는 오염이 없으므로 바로 일회용 장갑만 착용하고 삽입부 촉진 및 라인 점검을 시작한다.</button>
                <button class="choice-btn" id="iv-go-abhr">2. 창을 닫고 벽면 알코올 손소독제로 손위생을 먼저 완료한 뒤 돌아와 삽입부를 점검한다.</button>
              </div>
              <div id="iv-fb0" style="margin-top:10px;"></div>
            </div>
          `;
          body.querySelector("#iv-touch-now").addEventListener("click", () => {
            api.penalize(10, "WHO 손위생 Moment 2 (청결/무균 처치 전) 미수행 상태로 IV 라인 접촉");
            body.querySelector("#iv-fb0").innerHTML = `
              <div class="feedback-box danger">
                <strong>WHO 손위생 Moment 2 위반!</strong><br/>
                혈관내 카테터·드레싱 등 무균 처치 부위에 접근하기 전에는 반드시 <strong>알코올 손소독제(ABHR)</strong>로 손위생을 먼저 수행해야 합니다. 왼쪽 벽면의 <strong>알코올 손소독제</strong>를 클릭한 뒤 다시 오십시오.
              </div>
            `;
          });
          body.querySelector("#iv-go-abhr").addEventListener("click", () => {
            api.closeModal();
            api.setObservation("좋습니다! 왼쪽 벽면의 알코올 손소독제(ABHR)를 클릭해 손위생을 먼저 수행하십시오.");
          });
          return;
        }

        if (step === 1) {
          body.innerHTML = `
            ${ivVisualSvg}
            <div class="action-section">
              <h4>Step 1/3 · 삽입부 정맥염 및 드레싱 손상 판단 (WHO 2024 PVC 번들)</h4>
              <p>발적·압통이 동반되고 드레싱이 습윤·들뜬 상태입니다. 가장 적절한 임상 조치는 무엇입니까?</p>
              <div class="choice-list" id="iv-step1-choices">
                <button class="choice-btn" data-ans="correct">1. 정맥염·혈류감염 초기 징후이므로 기존 말초정맥관을 즉시 제거하고 반대측 상지에 신규 카테터를 무균 확보한다.</button>
                <button class="choice-btn" data-ans="wrong1">2. 항생제 투여 시간이 임박했으므로 습윤된 투명 드레싱만 멸균 교체하고 기존 카테터로 이번 용량을 우선 투여한다.</button>
                <button class="choice-btn" data-ans="wrong2">3. 카테터 거치 5일차이나 발적이 경미하므로 들뜬 가장자리를 테이프로 보강하고 아침 회진 때 평가한다.</button>
              </div>
              <div id="iv-fb1" style="margin-top:10px;"></div>
            </div>
          `;
          body.querySelectorAll("#iv-step1-choices .choice-btn").forEach((btn) => {
            btn.addEventListener("click", () => {
              if (btn.dataset.ans === "correct") {
                step = 2;
                render();
              } else {
                btn.classList.add("wrong");
                api.penalize(10, "정맥염 징후가 있는 말초정맥관 유지 시도 (WHO 2024 PVC 번들 위반)");
                body.querySelector("#iv-fb1").innerHTML = `
                  <div class="feedback-box danger">
                    발적·압통 및 습윤된 드레싱은 <strong>정맥염 및 혈류감염 초기 징후</strong>입니다. WHO 2024 지침에 따라 증상이 있는 카테터는 즉시 제거하고 반대측에 무균적으로 재삽입해야 합니다.
                  </div>
                `;
              }
            });
          });
          return;
        }

        if (step === 2) {
          body.innerHTML = `
            ${ivVisualSvg}
            <div class="feedback-box safe">✓ Step 1/3 완료: 임상적 적응증 기반 정맥염 카테터 즉시 제거 및 반대측 신규 확보 결정</div>
            <div class="action-section">
              <h4>Step 2/3 · 신규 삽입 시 ANTT 및 표준 피부 소독 원칙</h4>
              <p>반대측 상지에 새로운 말초정맥관을 삽입할 때 무균 비접촉술(ANTT)과 함께 적용해야 할 가장 표준적인 피부 소독 및 건조 방법은?</p>
              <div class="choice-list" id="iv-step2-choices">
                <button class="choice-btn" data-ans="wrong1">1. 10% Povidone-Iodine을 넓게 도포한 직후 건조를 기다리지 않고 거즈로 닦아낸 뒤 천자한다.</button>
                <button class="choice-btn" data-ans="wrong2">2. 70% 알코올 솜으로 두 차례 닦은 뒤 소독 부위 정맥을 맨손으로 다시 촉지하여 혈관 위치를 재확인하고 천자한다.</button>
                <button class="choice-btn" data-ans="correct">3. 2% Chlorhexidine in 70% Alcohol로 소독하고 재촉지 없이 완전히 자연 건조된 후 천자한다.</button>
              </div>
              <div id="iv-fb2" style="margin-top:10px;"></div>
            </div>
          `;
          body.querySelectorAll("#iv-step2-choices .choice-btn").forEach((btn) => {
            btn.addEventListener("click", () => {
              if (btn.dataset.ans === "correct") {
                step = 3;
                render();
              } else {
                btn.classList.add("wrong");
                api.penalize(10, "피부 무균 소독 및 자연 건조 원칙 위반");
                body.querySelector("#iv-fb2").innerHTML = `
                  <div class="feedback-box danger">
                    소독제를 입으로 불면 구강 세균으로 오염되며, 미건조 상태 천자는 소독 효과가 떨어지고 화학적 자극을 유발합니다.
                  </div>
                `;
              }
            });
          });
          return;
        }

        if (step === 3) {
          body.innerHTML = `
            ${ivVisualSvg}
            <div class="feedback-box safe">✓ Step 2/3 완료: ANTT 및 2% Chlorhexidine in 70% Alcohol 완전 자연 건조 원칙 확인</div>
            <div class="action-section">
              <h4>Step 3/3 · 카테터 유지 번들 — 수액·항생제 연결 전 허브 관리 (Scrub the Hub)</h4>
              <p>신규 말초정맥관 확보 후 정맥 항생제(Levofloxacin) 수액 세트를 니들리스 커넥터(허브)에 연결하기 직전, 혈류감염을 막기 위해 반드시 수행해야 할 번들 수칙은?</p>
              <div class="choice-list" id="iv-step3-choices">
                <button class="choice-btn" data-ans="wrong1">1. 방금 새로 삽입한 멸균 카테터이므로 별도 소독 없이 생리식염수로 개통성만 확인한 뒤 수액을 연결한다.</button>
                <button class="choice-btn" data-ans="wrong2">2. 알코올 솜으로 커넥터 입구를 가볍게 한 번 스치듯 닦은 뒤 소독액이 마르기 전에 즉시 수액 라인을 연결한다.</button>
                <button class="choice-btn" data-ans="correct">3. 알코올 또는 CHG-알코올 패드로 허브를 충분히 마찰 소독한 뒤 완전히 건조시켜 수액을 연결한다.</button>
              </div>
              <div id="iv-fb3" style="margin-top:10px;"></div>
            </div>
          `;
          body.querySelectorAll("#iv-step3-choices .choice-btn").forEach((btn) => {
            btn.addEventListener("click", () => {
              if (btn.dataset.ans === "correct") {
                btn.classList.add("correct");
                body.querySelectorAll("#iv-step3-choices .choice-btn").forEach((b) => (b.disabled = true));
                body.querySelector("#iv-fb3").innerHTML = `
                  <div class="feedback-box safe">
                    <strong>완벽한 WHO 2024 말초정맥관(PVC) 번들 수행입니다!</strong><br/>
                    • <strong>Moment 2 손위생 → 정맥염 즉시 제거 → ANTT &amp; 2% CHG in 70% Alcohol 자연 건조 → Scrub the Hub</strong>가 하나의 번들로 연결되어야 카테터 관련 혈류감염을 차단할 수 있습니다.<br/>
                    • 표준 피부 소독제 CHG 농도(<strong>2%</strong>)에서 두 번째 승인 코드 숫자 <strong>[ 2 ]</strong>가 도출되었습니다!
                  </div>
                `;
                api.completeMission(
                  "m-iv",
                  1,
                  "2",
                  "✓ 미션 완료 [WHO 2024 PVC 번들] — 승인 코드 2nd 자리 '2' 확보!"
                );
              } else {
                btn.classList.add("wrong");
                api.penalize(10, "카테터 허브 마찰 소독(Scrub the Hub) 누락");
                body.querySelector("#iv-fb3").innerHTML = `
                  <div class="feedback-box danger">
                    카테터 허브(니들리스 커넥터)는 카테터 내강 오염의 가장 흔한 침입 경로입니다. 모든 접근 전 알코올 또는 CHG-알코올 패드로 마찰 소독(Scrub the Hub) 후 건조해야 합니다.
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

  function openLabSlipModal(api) {
    api.setFlag("labChecked", true);
    api.setObservation("미생물 배양 보고서에서 702-A 김민수 환자의 CRE(KPC-producing) 양성 결과가 확인되었습니다! 즉각적인 격리 조치가 필요합니다.");
    api.addClue(
      "clue-cre",
      "CRITICAL LAB: CRE/CPE (KPC) 양성 · 제2급 법정감염병",
      "702-A 김민수(#24-089142) 직장도말/객담(비혈액=병원체 보유자)에서 카바페넴내성장내세균목(CRE · KPC CPE) 양성 — 24시간 내 EID 신고 및 CPE 추가 신고·접촉주의 필수"
    );

    api.openModal("MICROBIOLOGY CRITICAL REPORT", "진단검사의학과 미생물 배양 긴급 보고서", (body) => {
      body.innerHTML = `
        <div class="clinical-doc">
          <div class="clinical-doc-header">
            <h4>MICROBIOLOGY CULTURE &amp; SUSCEPTIBILITY REPORT</h4>
            <span class="critical-stamp">제2급 법정감염병 · 24시간 내 신고</span>
          </div>
          <div class="doc-grid">
            <div class="doc-field"><label>환자 성명 / MRN</label><strong>김민수 (M/68) / 24-089142</strong></div>
            <div class="doc-field"><label>보고 시각</label><strong>2026-12-11 23:00 (10분 전 확정)</strong></div>
            <div class="doc-field"><label>검체 종류 / 신고 구분</label><strong>Rectal Swab / Sputum (비혈액 → 병원체 보유자)</strong></div>
            <div class="doc-field"><label>분리 균주</label><strong style="color:#dc2626;">Klebsiella pneumoniae (CRE · KPC-producing CPE)</strong></div>
          </div>
          <div class="allergy-banner">
            ⚠️ 항생제 감수성: Meropenem (R), Ertapenem (R), Imipenem (R) — Carbapenemase (KPC) Gene POSITIVE (CPE 추가 신고 대상)
          </div>
        </div>
        <div class="feedback-box info">
          <strong>임상 추리 (KDCA CRE 관리지침):</strong> 702-A 환자에서 제2급 법정감염병 <strong>카바페넴내성장내세균목(CRE · KPC CPE)</strong>이 검출되어 <strong>24시간 이내 보건소(EID) 신고 및 CPE 추가 신고</strong>와 즉각적인 격리가 필요합니다. 왼쪽 <strong>격리 안내판 · 폐기물통</strong> 구역을 즉시 점검하십시오.
        </div>
      `;
    });
  }

  function openIsolationModal(api) {
    api.setObservation("출입문 격리 안내판과 PPE 카트, 손상성 폐기물 전용용기를 점검 중입니다.");
    api.openModal("ISOLATION & WASTE SAFETY", "격리주의 설정 및 손상성 폐기물 점검", (body) => {
      if (api.isMissionDone("m-cre")) {
        body.innerHTML = `
          <div class="feedback-box safe">
            <strong>✓ CRE/CPE 격리·신고 및 폐기물 번들 완료 (승인 코드 3rd 자리: 3)</strong><br/>
            CRE(KPC)에 대한 <strong>접촉주의(1인실/코호트·가운·장갑·전용 기구·환경 소독) 및 제2급 법정감염병 24시간 내 신고</strong>를 확인하고, <strong>3/4(75%) 선</strong>을 초과한 손상성 폐기물 전용용기를 밀봉·교체했습니다.
          </div>
        `;
        return;
      }

      const checkBothComplete = () => {
        if (api.getFlag("isolationSet") && api.getFlag("sharpsFixed")) {
          api.completeMission(
            "m-cre",
            2,
            "3",
            "✓ 미션 완료 [CRE 접촉주의 & 폐기물 안전] — 승인 코드 3rd 자리 '3' 확보!"
          );
        }
      };

      function render() {
        const isoDone = api.getFlag("isolationSet");
        const sharpsDone = api.getFlag("sharpsFixed");
        const labChecked = api.getFlag("labChecked");

        body.innerHTML = `
          <div class="action-section">
            <h4>Part 1 · CRE/CPE 격리주의 및 법정감염병 신고 번들 ${isoDone ? '<span style="color:#6ee7b7;">(완료)</span>' : ""}</h4>
            ${!labChecked ? `<div class="feedback-box info" style="margin-bottom:10px;">참고: 침상 옆 테이블의 <strong>미생물 배양 보고서</strong>를 먼저 확인하면 어떤 병원체가 검출되었는지 알 수 있습니다.</div>` : `<p>702-A 환자에서 제2급 법정감염병 <strong>CRE(KPC-producing CPE)</strong> 양성이 확인되었습니다. KDCA 관리지침에 따른 적절한 격리·신고 번들을 선택하십시오.</p>`}
            ${isoDone ? `<div class="feedback-box safe">✓ <strong>접촉주의(Contact Precautions) &amp; 제2급 24시간 신고</strong> 조치 완료 — 일회용 가운·장갑 비치, 전용 청진기/혈압계 배정, 고빈도 접촉 표면 소독 및 EID·CPE 신고 연계.</div>` : `
              <div class="choice-list" id="iso-choices">
                <button class="choice-btn" data-ans="wrong1">1. 비말주의(수술용 마스크·1m 거리 유지)를 적용하고 비혈액 검체 보유자이므로 표본감시 보고만 진행한다.</button>
                <button class="choice-btn" data-ans="wrong2">2. 공기주의 격리(음압격리실·N95 착용)를 적용하고, 제3급 법정감염병 기준에 따라 진단 후 72시간 이내에 신고한다.</button>
                <button class="choice-btn" data-ans="correct">3. 접촉주의(1인실/코호트·가운·장갑·전용기구·환경소독)를 적용하고, 제2급 CRE 및 CPE를 24시간 내 신고한다.</button>
                <button class="choice-btn" data-ans="wrong3">4. 표준주의와 손위생만 강화하여 다인실을 유지하고, 추후 혈액배양에서 균이 분리될 경우에만 제2급 신고를 진행한다.</button>
              </div>
              <div id="iso-fb" style="margin-top:8px;"></div>
            `}
          </div>

          <div class="action-section">
            <h4>Part 2 · 손상성 의료폐기물 전용용기 점검 ${sharpsDone ? '<span style="color:#6ee7b7;">(완료)</span>' : ""}</h4>
            <div class="clinical-photo-card" style="margin-bottom:12px;">
              <img src="assets/images/stage1-sharps-closeup.jpg" alt="손상성 의료폐기물 전용용기 초과 적재 현장" />
              <div class="clinical-photo-caption">
                <div><strong>현장 관찰:</strong> 빨간색 <strong>3/4(75%) 한계선 초과</strong> · 되씌운(recapped) 주사침이 투입구 밖으로 돌출됨</div>
              </div>
            </div>
            ${sharpsDone ? `<div class="feedback-box safe">✓ 손상성 폐기물 전용용기 <strong>3/4(75%) 교체 기준</strong>에 따라 즉시 밀봉·교체 및 바늘 되씌우기(Recapping) 금지 교육 기록 완료.</div>` : `
              <div class="choice-list" id="sharps-choices">
                <button class="choice-btn" data-ans="correct">1. 3/4 한계선 초과 용기는 즉시 뚜껑을 완전 밀봉·교체하고, 주사침 되씌우기 금지 원칙을 재확인한다.</button>
                <button class="choice-btn" data-ans="wrong1">2. 두꺼운 멸균 장갑을 이중 착용한 뒤 겸자(forceps)로 돌출된 주사기를 눌러 공간 확보 후 아침에 교체한다.</button>
                <button class="choice-btn" data-ans="wrong2">3. 뚜껑이 닫히지 않는 상단 주사기 몇 개만 안전하게 꺼내 일반 의료폐기물 봉투로 옮긴 뒤 용기를 밀봉한다.</button>
              </div>
              <div id="sharps-fb" style="margin-top:8px;"></div>
            `}
          </div>

          ${isoDone && sharpsDone ? `
            <div class="feedback-box safe">
              <strong>두 가지 감염관리 위험요인을 모두 해결했습니다!</strong><br/>
              손상성 폐기물 전용용기 교체 기준(<strong>3/4</strong> 선)의 분자에서 세 번째 승인 코드 숫자 <strong>[ 3 ]</strong>이 도출되었습니다!
            </div>
          ` : ""}
        `;

        body.querySelectorAll("#iso-choices .choice-btn").forEach((btn) => {
          btn.addEventListener("click", () => {
            if (btn.dataset.ans === "correct") {
              api.setFlag("isolationSet", true);
              checkBothComplete();
              render();
            } else {
              btn.classList.add("wrong");
              api.penalize(10, "CRE 병원체에 부적절한 격리주의 선택");
              body.querySelector("#iso-fb").innerHTML = `
                <div class="feedback-box danger">
                  CRE(카바페넴내성장내세균목)는 <strong>제2급 법정감염병(전수감시)</strong>으로 비혈액 검체(병원체 보유자)도 24시간 내 신고 및 <strong>접촉주의(1인실/코호트·가운·장갑·전용 기구·환경소독)</strong>가 필수입니다.
                </div>
              `;
            }
          });
        });

        body.querySelectorAll("#sharps-choices .choice-btn").forEach((btn) => {
          btn.addEventListener("click", () => {
            if (btn.dataset.ans === "correct") {
              api.setFlag("sharpsFixed", true);
              checkBothComplete();
              render();
            } else {
              btn.classList.add("wrong");
              api.penalize(15, "손상성 폐기물 안전 관리 위반 (자상 사고 위험)");
              body.querySelector("#sharps-fb").innerHTML = `
                <div class="feedback-box danger">
                  <strong>매우 위험합니다!</strong> 폐기물통을 손으로 누르거나 주사침을 꺼내는 행위는 혈액매개감염(HBV·HCV·HIV) 주사침 자상 사고의 주원인입니다.
                </div>
              `;
            }
          });
        });
      }

      render();
    });
  }

  function openBedsideModal(api) {
    api.setObservation("낙상 고위험군(Morse 65점) 환자의 병상 주변 환경을 직접 점검하고 있습니다.");
    api.openModal("FALL PREVENTION & SBAR", "병상 낙상 안전 점검 및 SBAR 보고", (body) => {
      if (api.isMissionDone("m-fall")) {
        body.innerHTML = `
          <div class="feedback-box safe">
            <strong>✓ 낙상 환경 교정 및 SBAR 보고 완료 (승인 코드 4th 자리: 5)</strong><br/>
            침대 가이드레일(사이드레일) 올림·침대 최저 높이·호출벨·바닥 물기 4대 낙상 위험요인을 모두 교정하고, 구조화된 SBAR 보고를 완료했습니다.
          </div>
        `;
        return;
      }

      const hazards = [
        {
          key: "height",
          title: "1. 침대 높이 상승 & 바퀴 미잠금",
          bad: "침대가 높게 올라가 있어 추락 시 손상 위험 큼 (클릭하여 하강·잠금)",
          good: "✓ 침대 최저 높이 하강 & 바퀴 잠금 확인"
        },
        {
          key: "rails",
          title: "2. 환자 침대 가이드레일(난간) 내려짐",
          bad: "침대 가이드레일이 내려져 있어 수면 중 낙상 위험이 높음 (클릭하여 올림)",
          good: "✓ 침대 가이드레일 올림 및 잠금 확인 (야간·수면제 복용 낙상 예방 · 월담 위험 개별 평가)"
        },
        {
          key: "callbell",
          title: "3. 호출벨 바닥 낙하",
          bad: "환자 손이 닿지 않는 바닥에 떨어져 있음 (클릭하여 배치)",
          good: "✓ 환자 손이 즉시 닿는 침상 베개 옆 고정 완료"
        },
        {
          key: "wetfloor",
          title: "4. 화장실 앞 바닥 물기",
          bad: "야간 빈뇨 환자의 동선에 미끄러운 물기 존재 (클릭하여 제거)",
          good: "✓ 물기 즉시 제거 & 미끄럼 주의 표지·미끄럼방지 실내화 확인"
        }
      ];

      function render() {
        const bf = api.getFlag("bedFixes") || {};
        const allFixed = hazards.every((h) => bf[h.key]);

        body.innerHTML = `
          <div class="action-section">
            <h4>Step 1 · 4주기 인증기준 낙상 예방 번들 — 병상 4대 환경 교정 (Morse 65점 · 고위험군)</h4>
            <p>입원 24시간 초기평가 및 Zolpidem 투약 후 재평가로 낙상 고위험군(65점)으로 분류된 환자입니다. 아래 4가지 환경 위험요인을 모두 클릭해 교정하고 고위험 표식·환자/보호자 교육을 완료하십시오.</p>
            <div class="hazard-grid">
              ${hazards.map((h) => {
                const fixed = Boolean(bf[h.key]);
                return `
                  <button class="hazard-card ${fixed ? "fixed" : ""}" data-hkey="${h.key}">
                    <strong>${h.title}</strong>
                    <span>${fixed ? h.good : h.bad}</span>
                  </button>
                `;
              }).join("")}
            </div>
          </div>

          <div class="action-section" style="opacity:${allFixed ? "1" : "0.5"};">
            <h4>Step 2 · 당직의 / 감염관리실 SBAR 핵심 보고</h4>
            <p>${allFixed ? "702-A 환자의 복합 위험(CRE 양성, 정맥염, 동명이인 약품 오류 차단)을 SBAR 원칙에 맞게 가장 명확히 보고한 문안을 선택하십시오." : "먼저 위 4가지 병상 낙상 위험요인을 모두 클릭해 교정하십시오."}</p>
            ${allFixed ? `
              <div class="choice-list" id="sbar-choices">
                <button class="choice-btn" data-ans="wrong1">1. "[S] 702호 김민수 환자에서 CRE 양성과 IV 발적이 확인되어 동명이인 약을 보류했습니다. [B] 68세 폐렴, 페니실린 알레르기, Morse 65점입니다. [A] 비말 전파와 정맥염·낙상 고위험 상태입니다. [R] 비말주의 격리 오더와 7일 내 표본감시 보고, Cefazolin 1g 신규 IV 투여 승인 부탁드립니다."</button>
                <button class="choice-btn" data-ans="correct">2. "[S] 702-A 김민수(#24-089142) CRE(KPC) 양성·정맥염 확인 및 동명이인 Cefazolin 오준비 차단했습니다. [B] 68세 CAP, Penicillin 아나필락시스, Morse 65점입니다. [A] CRE 원내전파·CRBSI·낙상 고위험입니다. [R] 접촉주의 격리·24시간 내 CRE/CPE 신고 및 Levofloxacin 750mg 신규 IV 승인 부탁드립니다."</button>
                <button class="choice-btn" data-ans="wrong2">3. "[S] 702-A 김민수(#24-089142) 직장도말 CRE 양성과 IV 드레싱 습윤을 확인했습니다. [B] 68세 폐렴, Penicillin 알레르기, Morse 65점 고위험군입니다. [A] 혈액배양 음성이므로 감염 위험은 낮으나 낙상 주의가 필요합니다. [R] 표준주의 유지하며 기존 IV 드레싱만 교체 후 Levofloxacin 750mg 투여 승인 부탁드립니다."</button>
              </div>
              <div id="sbar-fb" style="margin-top:10px;"></div>
            ` : ""}
          </div>
        `;

        body.querySelectorAll(".hazard-card").forEach((btn) => {
          btn.addEventListener("click", () => {
            const key = btn.dataset.hkey;
            const next = { ...(api.getFlag("bedFixes") || {}), [key]: true };
            api.setFlag("bedFixes", next);
            render();
          });
        });

        body.querySelectorAll("#sbar-choices .choice-btn").forEach((btn) => {
          btn.addEventListener("click", () => {
            if (btn.dataset.ans === "correct") {
              btn.classList.add("correct");
              body.querySelectorAll("#sbar-choices .choice-btn").forEach((b) => (b.disabled = true));
              body.querySelector("#sbar-fb").innerHTML = `
                <div class="feedback-box safe">
                  <strong>모범적인 SBAR 보고입니다!</strong><br/>
                  • 환자 2가지 지표(성명+MRN)와 핵심 상황(S), 임상 배경(B), 위험 평가(A), 구체적 요청(R)이 빠짐없이 담겼습니다.<br/>
                  • Morse 낙상 고위험 점수(6<strong>5</strong>점) 및 WHO 손위생 <strong>5</strong> Moments에서 네 번째 승인 코드 숫자 <strong>[ 5 ]</strong>가 도출되었습니다!
                </div>
              `;
              api.completeMission(
                "m-fall",
                3,
                "5",
                "✓ 미션 완료 [낙상 예방 & SBAR] — 승인 코드 4th 자리 '5' 확보!"
              );
            } else {
              btn.classList.add("wrong");
              api.penalize(10, "불명확·지연된 임상 의사소통 (SBAR 원칙 미충족)");
              body.querySelector("#sbar-fb").innerHTML = `
                <div class="feedback-box danger">
                  환자 식별자(MRN), 구체적 검사·위험 평가, 명확한 권고(Recommendation)가 누락되거나 보고가 지연되면 환자안전 사고로 이어집니다.
                </div>
              `;
            }
          });
        });
      }

      render();
    });
  }

  function openDoorLockModal(api) {
    api.setObservation("702호 출입문 전자 보안 단말기에 접근했습니다. 4가지 임상 추리에서 도출된 4자리 승인 코드를 입력하십시오.");
    let entered = "";

    api.openModal("CLINICAL AUDIT TERMINAL", "출입문 전자 보안 단말기 — CODE: SAFE WARD", (body) => {
      function render() {
        const displayStr = entered.padEnd(4, "_").split("").join(" ");
        const allDone = api.allMissionsDone();
        const digits = api.getState().codeDigits;

        body.innerHTML = `
          <div class="keypad-wrap">
            <div>
              <div class="action-section" style="margin-bottom:12px;">
                <h4>4자리 임상 승인 코드 단서 현황</h4>
                <p style="margin-bottom:8px;">병실의 4가지 임상 위험요인을 찾아 해결하면 각 자리의 코드 단서가 이곳에 기록됩니다.</p>
                <ul style="margin:0; padding-left:18px; font-size:13px; color:#cbd5e1; line-height:1.8;">
                  <li><strong>1st</strong>: ${digits[0] ? `투약 안전 — Levofloxacin 용량(750mg) 첫 자리 → <strong>${digits[0]}</strong>` : `<span style="color:#64748b;">미확인 위험요인 #1 해결 시 공개</span>`}</li>
                  <li><strong>2nd</strong>: ${digits[1] ? `무균 소독 — 표준 피부 소독제 CHG 농도(%) → <strong>${digits[1]}</strong>` : `<span style="color:#64748b;">미확인 위험요인 #2 해결 시 공개</span>`}</li>
                  <li><strong>3rd</strong>: ${digits[2] ? `폐기물 기준 — 손상성 용기 교체 기준(3/4) 분자 → <strong>${digits[2]}</strong>` : `<span style="color:#64748b;">미확인 위험요인 #3 해결 시 공개</span>`}</li>
                  <li><strong>4th</strong>: ${digits[3] ? `낙상 · 손위생 — Morse 65점 끝자리 / WHO 5 Moments → <strong>${digits[3]}</strong>` : `<span style="color:#64748b;">미확인 위험요인 #4 해결 시 공개</span>`}</li>
                </ul>
              </div>
              ${!allDone ? `
                <div class="feedback-box info">
                  아직 해결되지 않은 임상 위험요인이 남아 있습니다. 4가지 체크리스트를 모두 완료해야 보안 잠금이 최종 해제됩니다.
                </div>
              ` : `
                <div class="feedback-box safe">
                  ✓ 4가지 임상 안전 감사가 모두 통과되었습니다! 도출된 4자리 코드를 입력하고 <strong>해제</strong>를 누르십시오.
                </div>
              `}
              <div id="door-feedback" style="margin-top:10px;"></div>
            </div>

            <div>
              <div class="keypad-display" id="kp-display">${displayStr}</div>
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
            const fb = body.querySelector("#door-feedback");
            if (k === "CLR") {
              entered = "";
              body.querySelector("#kp-display").textContent = "____".split("").join(" ");
              fb.innerHTML = "";
              return;
            }
            if (k === "ENT") {
              if (!api.allMissionsDone()) {
                fb.innerHTML = `<div class="feedback-box danger">아직 4가지 임상 위험요인을 모두 해결하지 않았습니다. 병실 점검을 먼저 완료하십시오.</div>`;
                return;
              }
              if (entered === CLEARANCE_CODE) {
                api.triggerVictory();
              } else {
                api.penalize(5, `출입문 승인 코드 오입력 (${entered || "공백"})`);
                entered = "";
                body.querySelector("#kp-display").textContent = "____".split("").join(" ");
                fb.innerHTML = `<div class="feedback-box danger">승인 코드가 일치하지 않습니다. 임상 수첩의 4자리 코드 단서를 다시 확인하십시오.</div>`;
              }
              return;
            }
            if (entered.length < 4) {
              entered += k;
              body.querySelector("#kp-display").textContent = entered.padEnd(4, "_").split("").join(" ");
            }
          });
        });
      }

      render();
    });
  }

  window.SafeWardStages[stage1.id] = stage1;
})();
