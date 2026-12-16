/* ==========================================================================
   STAGE 03 — 응급실 (Emergency Department · ER Bay 3: 패혈성 쇼크의 골든아워)
   Evidence-Based Care Bundles Applied:
     1) SSC 2021 Sepsis Hour-1 Bundle Part 1: WHO Moment 2 Hand Hygiene +
        Blood Culture ≥2 Sets (2 sites, 2% CHG-Alcohol, bottle-top disinfection)
        BEFORE broad-spectrum IV antibiotics (without delaying >45 min; ≤1 hr)
     2) SSC 2021 Sepsis Hour-1 Bundle Part 2: Lactate measurement & 2–4h repeat,
        Balanced Crystalloid ≥30 mL/kg (60kg = 1,800mL), 1st-line Norepinephrine
        (MAP ≥65 mmHg; proximal peripheral IV allowed if CVC delayed)
     3) JCI IPSG 3 / 4주기 인증기준 4.3 High-Alert Medication Bundle:
        Concentrated KCl segregation (no open cart stock / never IV push),
        Premixed dilution (peripheral ≤10 mEq/hr), LASA separation, Tall Man
        Lettering & 2-person Independent Double-Check
     4) ER Droplet → Airborne (AGP) Isolation Escalation (Intubation N95 +
        Eye/Face Protection + Gown + Gloves; N. meningitidis 24h effective abx)
        + JCI IPSG 2 Structured I-PASS (5-Step) ER-to-ICU Handoff
   Door Clearance Code: 1635
   ========================================================================== */

(function () {
  "use strict";

  window.SafeWardStages = window.SafeWardStages || {};

  const CLEARANCE_CODE = "1635";

  const stage3 = {
    id: "stage3-er",
    code: "STAGE 03",
    title: "응급실 · ER Bay 3",
    briefingHeader: "응급실 중증처치구역 인계 및 시뮬레이션 브리핑",
    startButtonLabel: "응급실 조사 시작",
    introTitle: "권역응급의료센터 ER Bay 3 — 패혈성 쇼크 골든아워 안전 감사",
    introHtml: `
      <p style="margin-top:0;"><strong>02:15, 권역응급의료센터 중증처치구역(ER Bay 3).</strong> 패혈성 쇼크 의심 중증 환자가 119로 긴급 이송된 직후, 응급실 안전 감사 시스템이 출입문을 잠그며 <strong>CODE: SAFE WARD (STAGE 03)</strong>를 발령했습니다.</p>
      <p>처치 침상에는 고열·저혈압·의식 저하가 동반된 <strong>이서연 환자(F/71, 60kg)</strong>가 산소 마스크를 착용한 채 누워 있으며, 채혈 트레이·수액 펌프·응급 투약 카트·기도삽관 장비·EMR·인터콤에 <strong>4가지 복합 임상 위험요인</strong>이 동시 발생해 있습니다.</p>
      <ul style="margin:10px 0 0; padding-left:18px;">
        <li>화면에는 별도 표식이 제공되지 않습니다. 응급실 팀 리더의 시각으로 구석구석을 직접 클릭해 조사하십시오.</li>
        <li>채혈·무균 처치 구역 접근 전 <strong>WHO 손위생(Moment 2)</strong> 원칙이 실시간 감시됩니다.</li>
        <li>4가지 위험요인을 최신 번들 기준으로 모두 해결하고, 도출된 <strong>4자리 임상 승인 코드</strong>를 출입문 단말기에 입력해 환자를 중환자실(ICU)로 안전하게 이송하십시오.</li>
      </ul>
    `,
    initialObservation: "응급실 중증처치구역 ER Bay 3에 진입했습니다. 생체징후 모니터, 환자, 혈액배양 트레이, 인퓨전 펌프, 응급 투약 카트, EMR, 기도삽관 트레이, PPE 스테이션을 직접 살펴보십시오.",
    codeSlotLabels: ["Hour-1", "소생목표", "고위험약", "I-PASS"],
    initialFlags: {
      handHygieneDone: false,
      emrChecked: false,
      monitorChecked: false,
      patientChecked: false,
      airwayChecked: false,
      bcStep1Done: false,
      sepsisStep1Done: false,
      kclStep1Done: false,
      isoStep1Done: false
    },

    missions: [
      {
        id: "m-culture",
        title: "SSC 2021 혈액배양 2쌍 무균 채취 & 항생제 1h",
        pendingSummary: "손위생 후 혈액배양 트레이와 항생제 투여 원칙을 점검하십시오.",
        solvedSummary: "2부위 2쌍·2% CHG·마개 소독 및 지연 금지(≤45m·1h 내 항생제) 완료 (코드: 1)"
      },
      {
        id: "m-sepsis",
        title: "SSC 2021 패혈증 소생 번들 (수액·승압제)",
        pendingSummary: "모니터·젖산 결과와 인퓨전 펌프의 수액·승압제 설정을 검증하십시오.",
        solvedSummary: "균형 정질액 30mL/kg(1,800mL)·젖산 재검 · Norepinephrine MAP≥65 완료 (코드: 6)"
      },
      {
        id: "m-highalert",
        title: "IPSG 3 고위험의약품 안전 (KCl · LASA)",
        pendingSummary: "응급 투약 카트의 고농도 전해질 및 유사외관 약품을 점검하십시오.",
        solvedSummary: "고농도 KCl 분리·Premix(≤10mEq/hr) · LASA 분리·Tall Man·2인 이중확인 (코드: 3)"
      },
      {
        id: "m-triage-ipass",
        title: "응급 AGP 격리 전환 & ICU I-PASS 인수인계",
        pendingSummary: "기도삽관·격리 스테이션과 ICU 전원 인터콤 인계를 점검하십시오.",
        solvedSummary: "AGP 시 N95·보안경 격상(24h 항생제 격리) · I-PASS 5단계 인계 완료 (코드: 5)"
      }
    ],

    debriefSubtitle: "응급실 ER Bay 3에서 패혈성 쇼크 Hour-1 번들, 혈액배양 오염 방지, 고농도 KCl 치명적 투약 오류 차단, AGP 공기주의 전환 및 ICU I-PASS 인계를 모두 완수했습니다.",

    debriefCards: [
      {
        tag: "HAI & SEPSIS · SSC 2021 혈액배양 2쌍 & 항생제 1시간 원칙",
        title: "혈액배양 오염 차단 무균술과 항생제 45분 지연 금지·Hour-1 투여",
        body: "패혈성 쇼크에서는 광범위 정맥 항생제 투여 전 최소 2쌍(호기성+혐기성 × 서로 다른 2개 정맥 천자 부위)의 혈액배양을 채취해야 하며, 기존 말초정맥관 허브 채혈은 피부 상재균 오염률이 높아 피해야 합니다. 2% CHG-알코올 완전 건조 및 배양병 고무마개 소독을 준수하되, 채취가 항생제 투여를 45분 이상 지연시켜서는 안 되며 인지 후 1시간 이내 항생제를 투여합니다.",
        bundleItems: [
          "WHO Moment 2: 채혈·무균 트레이 조작 전 알코올 손소독제(ABHR) 20~30초 손위생",
          "혈액배양 ≥2쌍: 서로 다른 2부위 정맥 천자(호기성+혐기성, 성인 세트당 ~20mL), 기존 PVC 허브 채혈 회피",
          "무균 소독: 피부 2% CHG in 70% Alcohol 완전 자연 건조 + 배양병 고무마개 70% 알코올 소독",
          "SSC 2021 Hour-1: 패혈성 쇼크 인지 후 1시간 이내 광범위 항생제 투여 (배양으로 45분 초과 지연 금지)"
        ],
        reference: "Surviving Sepsis Campaign (SSC) 2021 Guidelines · CLSI M47 혈액배양 표준 · WHO 5 Moments"
      },
      {
        tag: "SEPSIS RESUSCITATION · SSC 2021 수액 소생 & 1차 승압제",
        title: "균형 정질액 30 mL/kg · 젖산 2~4시간 재측정 · Norepinephrine MAP ≥65",
        body: "패혈증 유도 저혈압 또는 혈중 젖산 ≥4 mmol/L에서는 초기 3시간 이내에 균형 정질액(Balanced Crystalloid) 최소 30 mL/kg(60kg 환자 = 1,800 mL)을 신속 투여하고, 젖산 >2 mmol/L 시 2~4시간 내 재측정해 관류 회복을 평가합니다. 저혈압 지속 시 1차 승압제는 Norepinephrine(목표 MAP ≥65 mmHg)이며, 중심정맥관 삽입 지연 시 근위부 굵은 말초정맥으로 단기 투여 개시가 권장됩니다.",
        bundleItems: [
          "초기 젖산 측정(4.8 mmol/L) 및 >2 mmol/L 시 2~4시간 이내 재측정으로 소생 반응 추적",
          "신속 수액 소생: 균형 정질액(Lactated Ringer's / Plasma-Lyte) ≥30 mL/kg (60kg = 1,800 mL), 전분 교질액(HES) 금지",
          "1차 승압제: Norepinephrine으로 MAP ≥65 mmHg 유지 (Dopamine 1차 사용 비권장)",
          "SSC 2021 핵심: 중심정맥관(CVC) 확보를 기다리며 승압제를 지연하지 말고 근위부 말초정맥으로 단기 개시 가능"
        ],
        reference: "Surviving Sepsis Campaign (SSC) 2021 International Guidelines for Management of Sepsis and Septic Shock"
      },
      {
        tag: "PATIENT SAFETY · JCI IPSG 3 & 4주기 인증기준 4.3 고위험의약품",
        title: "고농도 KCl 원액 분리·IV Push 절대 금지 & LASA 2인 독립적 이중확인",
        body: "고농도 염화칼륨(KCl) 원액을 병동·응급실 일반 카트에 상비하거나 희석 없이 정맥 주사(IV Push)하면 즉각적인 치명적 심정지를 유발합니다. 고농도 전해질은 일반 처치구역에서 철수해 약국 조제 희석 수액(Premix)을 표준 사용(말초정맥 ≤10 mEq/hr, ≤40 mEq/L)해야 하며, 유사외관/유사발음(LASA) 약품은 물리적 분리·Tall Man 표기·고위험 경고 라벨·2인 독립적 이중확인을 의무화합니다.",
        bundleItems: [
          "고농도 KCl 원액 일반 응급실/병동 카트 상비 금지 및 약국 희석 수액(Premixed bag) 우선 사용",
          "KCl IV Push/Bolus 절대 금지 — 말초정맥 투여 시 속도 ≤10 mEq/hr, 농도 ≤40 mEq/L 준수 및 심전도 모니터링",
          "LASA 약품 관리: 생리식염수 등 유사외관 바이알과 물리적 분리, Tall Man Lettering 및 적색 고위험 라벨 부착",
          "투여 전 2인 독립적 이중확인(Independent Double-Check): 약품·농도·주입 속도·펌프 설정 각각 독립 검증"
        ],
        reference: "의료기관평가인증원 4주기 급성기병원 인증기준 4.3 · JCI IPSG 3 · ISMP High-Alert Medications List"
      },
      {
        tag: "ISOLATION & HANDOFF · AGP 격리 전환 & IPSG 2 I-PASS 5단계",
        title: "에어로졸 발생 시술(AGP) 공기주의 격상과 중증환자 I-PASS 인수인계",
        body: "인플루엔자나 수막구균성 수막염 의심 환자는 기본적으로 비말주의(수술용 마스크, 수막구균은 유효 항생제 투여 후 24시간 격리) 대상이지만, 기관내삽관·흡인 등 에어로졸 발생 시술(AGP)을 시행할 때는 공기 중 감염성 에어로졸이 발생하므로 즉시 N95 이상 호흡기 보호구·안면보호구·가운·장갑을 착용하고 밀폐/음압 공간에서 시행해야 합니다. ICU 전원 시에는 I-PASS 5단계로 누락 없이 인계하고 수신자의 복창(Synthesis)으로 마무리합니다.",
        bundleItems: [
          "AGP(기관내삽관·기관지내시경·개방형 흡인 등) 시 비말주의 → 공기주의 수준 PPE(N95·보안경/안면보호구·가운·장갑) 격상",
          "수막구균성 수막염 의심 시 유효 항생제 투여 시작 후 24시간까지 비말주의 유지 및 밀접 접촉자 예방적 항생제 평가",
          "I-PASS 5단계 인수인계: Illness severity(중증도) · Patient summary(환자 요약) · Action list(조치 목록) · Situation awareness(상황 인지/비상계획) · Synthesis by receiver(수신자 요약 복창)"
        ],
        reference: "CDC/KDCA 전파경로별 격리주의 지침 · JCI IPSG 2 · I-PASS Handoff Study Group (NEJM)"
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
      if (api.getFlag("isoStep1Done")) {
        pills.push({ label: "✓ AGP N95·격리 전환", variant: "active-safe" });
      }
      return pills;
    },

    getHint(api) {
      if (!api.getFlag("emrChecked")) {
        return "먼저 오른쪽 <strong>EMR 워크스테이션 모니터</strong>와 중앙 상단 <strong>생체징후 모니터</strong>를 클릭해 환자의 체중, 젖산 수치, 저혈압(MAP), 전해질, 감염 감별 소견을 확인하십시오.";
      }
      if (!api.getFlag("handHygieneDone")) {
        return "혈액배양 트레이에 접근하기 전에, 왼쪽 벽면(PPE 카트 옆)의 <strong>알코올 손소독제(ABHR)</strong>를 먼저 클릭해 WHO Moment 2 손위생을 수행하십시오.";
      }
      if (!api.isMissionDone("m-culture")) {
        return "손위생이 완료되었습니다. 침상 앞쪽 <strong>스테인리스 채혈 트레이(혈액배양병·주사기·젖산 출력물)</strong>를 클릭해 패혈증 혈액배양 2쌍 무균술과 항생제 1시간 원칙을 점검하십시오.";
      }
      if (!api.isMissionDone("m-sepsis")) {
        return "EMR에서 <strong>체중 60kg · Lactate 4.8 · MAP 57 mmHg</strong>가 확인되었습니다. 침상 오른쪽의 <strong>수액 폴대 및 인퓨전 펌프</strong>를 클릭해 SSC 2021 수액 소생(30 mL/kg)과 1차 승압제 설정을 교정하십시오.";
      }
      if (!api.isMissionDone("m-highalert")) {
        return "오른쪽 앞 <strong>빨간색 응급 투약 카트</strong> 위를 유심히 살펴보십시오. 빨간 뚜껑 고농도 전해질 바이알과 유사외관 생리식염수 바이알이 함께 놓여 있습니다.";
      }
      if (!api.getFlag("airwayChecked")) {
        return "오른쪽 카운터 위의 <strong>기도삽관 트레이(후두경·기관내관)</strong>를 확인해 보십시오. 곧 에어로졸 발생 시술(AGP)이 예정되어 있습니다.";
      }
      if (!api.isMissionDone("m-triage-ipass")) {
        return "왼쪽 벽면의 <strong>PPE 스테이션 / 유리문 격리 안내판</strong> 또는 오른쪽 벽면 <strong>원내 인터콤 전화기</strong>를 클릭해 AGP 공기주의 전환과 중환자실(ICU) I-PASS 5단계 인계를 완료하십시오.";
      }
      return "4가지 응급실 임상 위험요인을 모두 해결했습니다! 왼쪽 유리 출입문의 <strong>전자 보안 단말기</strong>를 클릭하고 임상 수첩에 모인 4자리 코드(<code>1635</code>)를 입력하십시오.";
    },

    renderSceneSvg() {
      const hoverBox = (x, y, w, h, rx = 6) => `
        <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="transparent"/>
        <rect class="hs-hover-outline" x="${x + 3}" y="${y + 3}" width="${w - 6}" height="${h - 6}" rx="${rx}" fill="rgba(226, 232, 240, 0.05)" stroke="rgba(226, 232, 240, 0.72)" stroke-width="1.5" stroke-dasharray="7 5"/>
      `;

      return `
        <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid meet" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="응급실 중증처치구역 ER Bay 3 실사 인터랙티브 씬">
          <defs>
            <linearGradient id="s3-vignette" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="rgba(4,9,18,0.28)"/>
              <stop offset="16%" stop-color="rgba(4,9,18,0)"/>
              <stop offset="86%" stop-color="rgba(4,9,18,0)"/>
              <stop offset="100%" stop-color="rgba(4,9,18,0.36)"/>
            </linearGradient>
            <linearGradient id="s3-acrylic-sheen" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stop-color="rgba(255,255,255,0.22)"/>
              <stop offset="44%" stop-color="rgba(255,255,255,0.02)"/>
              <stop offset="60%" stop-color="rgba(255,255,255,0.09)"/>
              <stop offset="100%" stop-color="rgba(0,0,0,0.20)"/>
            </linearGradient>
          </defs>

          <!-- Clean Photorealistic ER Bay 3 Background (Zero visual spoilers) -->
          <image id="s3-bg-room-hit" href="assets/images/stage3-er-bay3.jpg" x="0" y="0" width="1600" height="900" preserveAspectRatio="xMidYMid slice"/>
          <rect x="0" y="0" width="1600" height="900" fill="url(#s3-vignette)" pointer-events="none"/>

          <!-- Subtle Top-Left Diegetic Room Telemetry Stamp -->
          <g pointer-events="none" opacity="0.82">
            <rect x="20" y="18" width="268" height="32" rx="6" fill="rgba(7, 13, 22, 0.68)" stroke="rgba(148, 163, 184, 0.25)" stroke-width="1"/>
            <circle cx="36" cy="34" r="4.5" fill="#f59e0b"/>
            <text x="49" y="39" fill="#e2e8f0" font-size="12.5" font-family="monospace" font-weight="700">ER BAY 3 · 02:15 RESUS</text>
          </g>

          <!-- NORMAL CONTEXTUAL OBJECT: HEADWALL MEDICAL GAS PANEL -->
          <g id="s3-hs-medgas" class="hotspot" data-hotspot="medgas">
            ${hoverBox(814, 298, 224, 74, 6)}
          </g>

          <!-- HOTSPOT 1: ELECTRONIC DOOR LOCK KEYPAD -->
          <g id="s3-hs-door-lock" class="hotspot" data-hotspot="door">
            ${hoverBox(64, 402, 62, 104, 6)}
            <circle id="s3-door-led" cx="92" cy="422" r="2.2" fill="#ef4444" opacity="0.82"/>
          </g>

          <!-- HOTSPOT 2: GLASS DOOR ISOLATION HOLDER + WALL PPE CADDY -->
          <g id="s3-hs-ppe-isolation" class="hotspot" data-hotspot="isolation">
            ${hoverBox(198, 290, 96, 94, 4)}
            <!-- Photorealistic Laminated Airborne/AGP Sign tucked inside the glass door acrylic holder -->
            <g id="s3-iso-placard" opacity="0" pointer-events="none" style="filter: drop-shadow(0 2px 5px rgba(0,0,0,0.5));">
              <image href="assets/images/sign-airborne.jpg" x="204" y="294" width="84" height="86" preserveAspectRatio="xMidYMid slice" style="filter: brightness(0.68) contrast(1.06) saturate(0.86);"/>
              <rect x="204" y="294" width="84" height="86" fill="url(#s3-acrylic-sheen)" stroke="rgba(255,255,255,0.22)" stroke-width="1"/>
            </g>

            ${hoverBox(458, 240, 140, 206, 8)}
          </g>

          <!-- HOTSPOT 3: WALL ABHR HAND RUB DISPENSER -->
          <g id="s3-hs-abhr" class="hotspot" data-hotspot="abhr">
            ${hoverBox(404, 320, 58, 132, 8)}
          </g>

          <!-- HOTSPOT 4: BLOOD CULTURE TRAY & ABGA/LACTATE SLIP -->
          <g id="s3-hs-bloodculture" class="hotspot" data-hotspot="bloodculture">
            ${hoverBox(348, 514, 346, 144, 8)}
          </g>

          <!-- HOTSPOT 5: ER PATIENT MULTI-PARAMETER VITAL MONITOR -->
          <g id="s3-hs-monitor" class="hotspot" data-hotspot="monitor">
            ${hoverBox(696, 198, 118, 162, 8)}
          </g>

          <!-- HOTSPOT 6: PATIENT ON ER RESUSCITATION STRETCHER -->
          <g id="s3-hs-patient" class="hotspot" data-hotspot="patient">
            ${hoverBox(744, 382, 216, 174, 12)}
          </g>

          <!-- HOTSPOT 7: IV POLE & DUAL ELECTRONIC INFUSION PUMPS -->
          <g id="s3-hs-pumps" class="hotspot" data-hotspot="pumps">
            ${hoverBox(1042, 194, 116, 308, 8)}
          </g>

          <!-- HOTSPOT 8: ER EMERGENCY MEDICATION CART (KCl & LASA VIALS) -->
          <g id="s3-hs-kcl-cart" class="hotspot" data-hotspot="kcl">
            ${hoverBox(878, 640, 412, 248, 10)}
          </g>

          <!-- HOTSPOT 9: ER EMR WORKSTATION (COW) -->
          <g id="s3-hs-emr" class="hotspot" data-hotspot="emr">
            ${hoverBox(1176, 312, 220, 244, 8)}
          </g>

          <!-- HOTSPOT 10: AIRWAY / INTUBATION TRAY ON FAR RIGHT COUNTER -->
          <g id="s3-hs-airway" class="hotspot" data-hotspot="airway">
            ${hoverBox(1420, 502, 174, 164, 8)}
          </g>

          <!-- HOTSPOT 11: WALL ER INTERCOM / ICU TRANSFER PHONE -->
          <g id="s3-hs-intercom" class="hotspot" data-hotspot="intercom">
            ${hoverBox(1442, 358, 108, 116, 8)}
            <circle id="s3-phone-led" cx="1526" cy="382" r="3.2" fill="#f59e0b"/>
          </g>
        </svg>
      `;
    },

    syncSceneVisuals(api) {
      if (api.getFlag("handHygieneDone")) {
        document.getElementById("s3-hs-abhr")?.classList.add("resolved");
      }
      if (api.getFlag("emrChecked")) {
        document.getElementById("s3-hs-emr")?.classList.add("resolved");
      }
      if (api.getFlag("monitorChecked")) {
        document.getElementById("s3-hs-monitor")?.classList.add("resolved");
      }
      if (api.getFlag("patientChecked")) {
        document.getElementById("s3-hs-patient")?.classList.add("resolved");
      }
      if (api.getFlag("airwayChecked")) {
        document.getElementById("s3-hs-airway")?.classList.add("resolved");
      }
      if (api.isMissionDone("m-culture")) {
        document.getElementById("s3-hs-bloodculture")?.classList.add("resolved");
      }
      if (api.isMissionDone("m-sepsis")) {
        document.getElementById("s3-hs-pumps")?.classList.add("resolved");
      }
      if (api.isMissionDone("m-highalert")) {
        document.getElementById("s3-hs-kcl-cart")?.classList.add("resolved");
      }
      if (api.getFlag("isoStep1Done")) {
        document.getElementById("s3-iso-placard")?.setAttribute("opacity", "1");
        document.getElementById("s3-hs-ppe-isolation")?.classList.add("resolved");
      }
      if (api.isMissionDone("m-triage-ipass")) {
        document.getElementById("s3-hs-intercom")?.classList.add("resolved");
        document.getElementById("s3-phone-led")?.setAttribute("fill", "#10b981");
      }
      if (api.allMissionsDone()) {
        document.getElementById("s3-door-led")?.setAttribute("fill", "#10b981");
      }
    },

    bindHotspots(container, api) {
      const bind = (id, fn) => {
        const el = container.querySelector(`#${id}`);
        if (el) el.addEventListener("click", fn);
      };

      bind("s3-bg-room-hit", () => {
        api.setObservation("특별한 이상 징후는 보이지 않습니다. 모니터, 채혈 트레이, 인퓨전 펌프, 응급 투약 카트, EMR, 기도삽관 장비, 보호구 스테이션을 세밀히 살펴보십시오.");
      });
      bind("s3-hs-medgas", () => {
        api.setObservation("벽면 의료가스(O2·흡인·압축공기) 패널과 산소 유량계(4L/min)는 정상 작동 중입니다.");
      });
      bind("s3-hs-abhr", () => handleAbhr(api));
      bind("s3-hs-monitor", () => openMonitorModal(api));
      bind("s3-hs-patient", () => openPatientModal(api));
      bind("s3-hs-emr", () => openEmrModal(api));
      bind("s3-hs-bloodculture", () => openBloodCultureModal(api));
      bind("s3-hs-pumps", () => openSepsisPumpModal(api));
      bind("s3-hs-kcl-cart", () => openKclCartModal(api));
      bind("s3-hs-airway", () => openAirwayModal(api));
      bind("s3-hs-ppe-isolation", () => openIsolationAndIpassModal(api, 1));
      bind("s3-hs-intercom", () => openIsolationAndIpassModal(api, 2));
      bind("s3-hs-door-lock", () => openDoorLockModal(api));
    }
  };

  /* =================== INTERACTION HANDLERS =================== */

  function handleAbhr(api) {
    api.playSfx("abhr");
    api.setFlag("handHygieneDone", true);
    api.setObservation("알코올 기반 손소독제(ABHR)로 20~30초간 손위생(WHO Moment 2)을 완료했습니다. 이제 채혈 트레이와 무균 처치 구역을 안전하게 점검할 수 있습니다.");
    api.showToast("✓ WHO 손위생 완료 (ABHR 20~30초) — 무균 채혈·처치 준비 완료.", "safe");
  }

  function openMonitorModal(api) {
    api.setFlag("monitorChecked", true);
    api.setObservation("생체징후 모니터에서 심각한 저혈압(BP 78/46, MAP 57 mmHg), 빈맥(HR 124), 빈호흡(RR 26), 고열(39.2°C)이 확인됩니다 — 전형적인 패혈성 쇼크 양상입니다!");
    api.addClue(
      "s3-clue-vitals",
      "ER 모니터: 패혈성 쇼크 활력징후",
      "BP 78/46 mmHg (MAP 57 mmHg) · HR 124 bpm · RR 26/min · BT 39.2°C · SpO2 93% (O2 4L/min)"
    );

    api.openModal("CRITICAL CARE TELEMETRY", "ER Bay 3 생체징후 모니터 — ALARM", (body) => {
      body.innerHTML = `
        <div class="clinical-doc" style="background:#071322; color:#e2e8f0; border-color:#1e293b;">
          <div class="clinical-doc-header" style="border-color:#334155;">
            <h4 style="color:#f87171;">ER BAY 3 · HYPOTENSION / TACHYCARDIA ALARM</h4>
            <span class="critical-stamp">SEPTIC SHOCK ALERT</span>
          </div>
          <div class="doc-grid">
            <div class="doc-field"><label style="color:#94a3b8;">혈압 / 평균동맥압 (NIBP / MAP)</label><strong class="mono" style="font-size:20px; color:#f87171;">78 / 46 mmHg (MAP 57)</strong></div>
            <div class="doc-field"><label style="color:#94a3b8;">심박수 (HR / ECG II)</label><strong class="mono" style="font-size:20px; color:#fbbf24;">124 bpm (Sinus Tachy)</strong></div>
            <div class="doc-field"><label style="color:#94a3b8;">호흡수 / 산소포화도</label><strong class="mono" style="font-size:20px; color:#38bdf8;">26 /min · SpO2 93%</strong></div>
            <div class="doc-field"><label style="color:#94a3b8;">체온 (BT)</label><strong class="mono" style="font-size:20px; color:#f87171;">39.2 °C (고열)</strong></div>
          </div>
        </div>
        <div class="feedback-box danger">
          <strong>패혈성 쇼크 경고:</strong> MAP 57 mmHg로 장기 관류가 급격히 떨어지고 있습니다. EMR과 채혈·수액 펌프 구역을 확인해 <strong>SSC 2021 패혈증 Hour-1 번들</strong>이 올바르게 실행 중인지 점검하십시오.
        </div>
      `;
    });
  }

  function openPatientModal(api) {
    api.playSfx("patient");
    api.setFlag("patientChecked", true);
    api.setObservation("이서연 환자(F/71, #26-041892, 60kg)를 직접 진찰했습니다. 의식 혼미(GCS 13), 사지 얼룩반점(mottling), 경부강직 및 호흡곤란 악화 소견이 보입니다.");
    api.addClue(
      "s3-clue-patient",
      "환자 직접 평가: 이서연 (F/71, #26-041892, 60kg)",
      "GCS 13(혼미), 말초 저관류, 경부강직(+)·호흡 부속근 사용 증가 → 응급 기관내삽관(AGP) 및 패혈증 소생 임박."
    );

    api.openModal("PRIMARY SURVEY & PATIENT ID", "응급실 환자 직접 진찰 및 2지표 확인", (body) => {
      body.innerHTML = `
        <div class="wristband-visual">
          <div>
            <div style="font-size:11px; color:#475569; font-weight:700;">REGIONAL EMERGENCY CENTER · ER BAY 3</div>
            <div style="font-size:22px; font-weight:900; margin:2px 0;">이서연 <span style="font-size:14px; font-weight:600; color:#334155;">F / 71세 · 체중 60 kg</span></div>
            <div class="mono" style="font-size:14px; font-weight:800; color:#0f766e;">MRN: 26-041892 · DOB: 1955-11-04</div>
          </div>
          <div style="text-align:right; font-family:monospace; font-size:12px; color:#334155;">
            |||||||| |||| |||||<br/>26041892
          </div>
        </div>
        <div class="clinical-doc">
          <div class="clinical-doc-header">
            <h4>응급 1차 신체검진 소견 (Primary Survey)</h4>
            <span class="critical-stamp">UNSTABLE · GCS 13</span>
          </div>
          <div class="doc-grid">
            <div class="doc-field"><label>의식 상태 (Disability)</label><strong>GCS 13 (E3 V4 M6) — 기면·혼미</strong></div>
            <div class="doc-field"><label>순환 (Circulation)</label><strong style="color:#dc2626;">모세혈관 재충만 >4초 · 무릎 얼룩반점(Mottling)</strong></div>
            <div class="doc-field"><label>호흡 (Airway / Breathing)</label><strong style="color:#dc2626;">호흡 보조근 사용 · 점진적 저산소혈증(삽관 대비 중)</strong></div>
            <div class="doc-field"><label>특이 신체 소견</label><strong style="color:#dc2626;">경부강직(Neck stiffness +) · 우측 전완 기존 말초정맥관 1개</strong></div>
          </div>
        </div>
      `;
    });
  }

  function openEmrModal(api) {
    api.setFlag("emrChecked", true);
    api.setObservation("응급실 EMR을 확인했습니다. 젖산 4.8 mmol/L, K+ 2.8 mEq/L, 인플루엔자 A 양성·수막구균 감별 중이며, 현재 입력된 응급 오더에 치명적 오류가 보입니다!");
    api.addClue(
      "s3-clue-emr",
      "ER EMR: 젖산 4.8 · K+ 2.8 · 체중 60kg · 인플루엔자 A(+)",
      "이서연(#26-041892, 60kg): Lactate 4.8 mmol/L, K+ 2.8 mEq/L, Rapid Influenza A(+) & R/O 수막구균성 수막염. 수액·승압제·KCl 오더 재검토 필요!"
    );

    let activeTab = "summary";

    api.openModal("EMERGENCY EMR & LABS", "응급실 EMR — ER Bay 3 이서연 (#26-041892)", (body) => {
      function render() {
        const isSum = activeTab === "summary";
        body.innerHTML = `
          <div class="tab-bar">
            <button class="tab-btn ${isSum ? "active" : ""}" data-tab="summary">초기 검사 · 감염 감별</button>
            <button class="tab-btn ${!isSum ? "active" : ""}" data-tab="orders">현재 대기 중인 응급 오더</button>
          </div>
          ${isSum ? `
            <div class="clinical-doc">
              <div class="clinical-doc-header">
                <h4>이서연 (F / 71세 · 60 kg) — MRN: 26-041892</h4>
                <span class="critical-stamp">CRITICAL · SEPSIS CODE</span>
              </div>
              <div class="doc-grid">
                <div class="doc-field"><label>내원 시각 / 분류</label><strong>02:00 (15분 전 내원) · KTAS 1등급</strong></div>
                <div class="doc-field"><label>체중 / 알레르기</label><strong>60 kg · NKA (특이 알레르기 없음)</strong></div>
                <div class="doc-field"><label>동맥혈 젖산 (ABGA Lactate)</label><strong style="color:#dc2626; font-size:15px;">4.8 mmol/L (중증 조직 저관류 ≥4.0)</strong></div>
                <div class="doc-field"><label>혈청 칼륨 (Serum K+)</label><strong style="color:#dc2626; font-size:15px;">2.8 mEq/L (저칼륨혈증)</strong></div>
              </div>
              <div class="allergy-banner">
                ⚠️ 신속 호흡기 검사 &amp; 감별 진단: Influenza A POSITIVE (+) · 고열/경부강직으로 세균성(수막구균성) 수막염 감별 중 → 호흡 악화로 응급 기관내삽관(AGP) 및 ICU 전원 예정!
              </div>
            </div>
          ` : `
            <div class="clinical-doc">
              <div class="clinical-doc-header">
                <h4>현재 대기·세팅된 초기 처치 및 오더 현황 (감사 대상)</h4>
                <span class="critical-stamp" style="background:#f59e0b; color:#1e293b;">AUDIT REQUIRED</span>
              </div>
              <ul style="margin:0; padding-left:18px; line-height:1.85; font-size:13.5px;">
                <li><strong>혈액배양:</strong> 침상 앞 트레이에 배양병 1개만 세팅됨 (광범위 항생제 아직 미투여)</li>
                <li><strong>수액·승압제 펌프:</strong> 0.9% NS 500 mL (100 mL/hr) 주입 중 · 승압제로 Dopamine 대기 중</li>
                <li><strong>저칼륨혈증 처치:</strong> 응급 카트 상단에 고농도 KCl 40 mEq 원액 바이알과 20 mL 주사기가 생리식염수 바이알 옆에 놓여 있음</li>
                <li><strong>격리·기도관리:</strong> 호흡 악화로 기관내삽관 준비 중이나 출입문 격리 안내판은 비어 있음</li>
              </ul>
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

  function openBloodCultureModal(api) {
    api.setObservation("침상 앞 채혈 트레이(단일 혈액배양병·주사기·젖산 출력물)를 확대 점검 중입니다.");
    api.openModal("SSC 2021 · BLOOD CULTURE & ANTIBIOTICS", "혈액배양 채혈 트레이 & 항생제 Hour-1 검증", (body) => {
      if (api.isMissionDone("m-culture")) {
        body.innerHTML = `
          <div class="feedback-box safe">
            <strong>✓ 혈액배양 2쌍 무균술 및 항생제 Hour-1 원칙 완료 (승인 코드 1st 자리: 1)</strong><br/>
            WHO Moment 2 손위생 → 2% CHG-알코올 건조·배양병 마개 소독·2부위 최소 2쌍 채취 → 배양으로 45분 이상 지연 없이 인지 후 <strong>1시간 이내</strong> 광범위 항생제 투여 원칙을 확인했습니다.
          </div>
        `;
        return;
      }

      const hhDone = api.getFlag("handHygieneDone");
      const isDoc = api.isDoctorTrack();
      let step = !hhDone ? 0 : api.getFlag("bcStep1Done") ? 2 : 1;

      function render() {
        const photoHtml = `
          <div class="clinical-photo-card">
            <img src="assets/images/stage3-bloodculture-closeup.jpg" alt="단일 혈액배양병과 주사기, 젖산 출력물이 놓인 응급실 채혈 트레이" />
            <div class="clinical-photo-caption">
              <div>
                <strong>현장 소견:</strong> 호기성 배양병 <strong>1개만 준비</strong>(혐기성·2세트 누락) · 2% CHG 미비치 · 출력지 <strong>Lactate 4.8 mmol/L</strong>
              </div>
              <div style="font-weight:800; color:${hhDone ? "#6ee7b7" : "#fca5a5"};">
                ${hhDone ? "✓ ABHR 손위생 완료" : "⚠️ 손위생 미수행 (WHO Moment 2)"}
              </div>
            </div>
          </div>
        `;

        if (step === 0) {
          body.innerHTML = `
            ${photoHtml}
            <div class="action-section">
              <h4>무균 혈액배양 구역 접근 전 확인</h4>
              <p>혈액배양 채혈 물품을 정리하고 채혈을 시작하려 합니다. 어떻게 진행하시겠습니까?</p>
              <div class="choice-list">
                <button class="choice-btn" id="s3-bc-touch">1. 응급 패혈증 상황이므로 멸균 장갑만 빠르게 착용한 뒤 곧바로 혈액배양 채혈 트레이를 준비한다.</button>
                <button class="choice-btn" id="s3-bc-abhr">2. 창을 닫고 왼쪽 벽면 알코올 손소독제로 손위생을 먼저 완료한 뒤 트레이를 준비한다.</button>
              </div>
              <div id="s3-bc-fb0" style="margin-top:10px;"></div>
            </div>
          `;
          body.querySelector("#s3-bc-touch").addEventListener("click", () => {
            api.penalize(10, "WHO 손위생 Moment 2 (무균 채혈 전) 미수행 — 장갑 착용은 손위생을 대체할 수 없음");
            body.querySelector("#s3-bc-fb0").innerHTML = `
              <div class="feedback-box danger">
                <strong>WHO 손위생 Moment 2 위반!</strong> 장갑 착용은 절대 손위생을 대체할 수 없습니다. 왼쪽 벽면의 <strong>알코올 손소독제(ABHR)</strong>를 먼저 클릭한 뒤 돌아오십시오.
              </div>
            `;
          });
          body.querySelector("#s3-bc-abhr").addEventListener("click", () => {
            api.closeModal();
            api.setObservation("좋습니다! 왼쪽 벽면의 알코올 손소독제(ABHR)를 클릭해 손위생을 먼저 수행하십시오.");
          });
          return;
        }

        if (step === 1) {
          body.innerHTML = `
            ${photoHtml}
            <div class="action-section">
              <h4>Step 1/2 · 패혈증 혈액배양 오염 방지 및 표준 채취 원칙</h4>
              <p>트레이에 배양병이 1개만 놓여 있고 기존 말초정맥관 허브에서 채혈하려던 정황이 보입니다. 가장 올바른 혈액배양 채취 방법은?</p>
              <div class="choice-list" id="s3-bc1-choices">
                <button class="choice-btn" data-ans="wrong1">1. 기존 말초정맥관 허브에서 혈액 20mL를 한 번에 채취해 호기성·혐기성 1쌍만 접종하고 신속히 검사실로 이송한다.</button>
                <button class="choice-btn" data-ans="correct">2. 2% CHG-알코올 건조와 마개 소독 후, 서로 다른 2부위 정맥에서 호기성·혐기성 2쌍을 채취한다.</button>
                <button class="choice-btn" data-ans="wrong2">3. 70% 알코올 솜으로 소독한 직후 건조 전 1개 정맥에서 호기성 배양병 2개를 연속 채취해 오염 위험을 줄인다.</button>
                <button class="choice-btn" data-ans="wrong3">4. 고열이 뚜렷하므로 마개 소독은 생략하고, 양측 팔에서 각 5mL씩 소량 채취한다.</button>
              </div>
              <div id="s3-bc1-fb" style="margin-top:10px;"></div>
            </div>
          `;
          body.querySelectorAll("#s3-bc1-choices .choice-btn").forEach((btn) => {
            btn.addEventListener("click", () => {
              if (btn.dataset.ans === "correct") {
                api.setFlag("bcStep1Done", true);
                step = 2;
                render();
              } else {
                btn.classList.add("wrong");
                api.penalize(15, "혈액배양 무균 채취 및 최소 2쌍 원칙 위반");
                body.querySelector("#s3-bc1-fb").innerHTML = `
                  <div class="feedback-box danger">
                    <strong>혈액배양 오염·위음성 위험!</strong> 기존 말초정맥관 허브 채혈, 1쌍/소량 채취, 미건조 천자, 마개 소독 생략은 모두 오염률 증가 또는 균 검출 실패의 주원인입니다. 서로 다른 2부위에서 2% CHG-알코올 건조 후 호기성+혐기성 최소 2쌍을 채취해야 합니다.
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
            <div class="feedback-box safe">✓ Step 1/${isDoc ? "3" : "2"} 완료: 2% CHG-알코올 건조 · 배양병 마개 소독 · 2부위 정맥 천자 최소 2쌍 채취 확인</div>
            <div class="action-section">
              <h4>Step 2/${isDoc ? "3" : "2"} · ${isDoc ? "SSC 2021 패혈증 Hour-1 — 혈액배양과 광범위 항생제 투여 타이밍" : "응급실 간호 실무 — 채혈 지연 시 항생제 1시간 투여 조율"}</h4>
              <p>${isDoc ? "패혈성 쇼크 환자에서 혈액배양 채취와 광범위 정맥 항생제 투여의 순서 및 시간 원칙으로 가장 옳은 것은?" : "담당의가 광범위 정맥 항생제를 처방했으나 혈액배양 2쌍 채취가 어려워 지연되고 있습니다. 응급실 간호사로서 가장 올바른 실무 조치는?"}</p>
              <div class="choice-list" id="s3-bc2-choices">
                ${isDoc ? `
                  <button class="choice-btn" data-ans="wrong1">1. 원인균 동정이 최우선이므로 혈액배양 2쌍 채취가 지연되더라도 배양이 완전히 끝날 때까지 광범위 항생제 투여를 보류한다.</button>
                  <button class="choice-btn" data-ans="wrong2">2. 패혈성 쇼크이므로 혈액배양 없이 광범위 항생제를 먼저 정주하고, 투여 완료 2시간 후 혈액배양을 시행한다.</button>
                  <button class="choice-btn" data-ans="correct">3. 항생제 전 혈액배양을 채취하되 45분 이상 지연되지 않게 하며 인지 후 1시간 이내 투여한다.</button>
                ` : `
                  <button class="choice-btn" data-ans="wrong1">1. 처방된 항생제 지연은 절대 불가하므로 혈액배양 채취를 생략하고 알레르기 확인 없이 처방된 항생제부터 즉시 투여한다.</button>
                  <button class="choice-btn" data-ans="wrong2">2. 혈액배양이 완전히 끝날 때까지 담당의 보고 없이 대기하며, 2시간이 지나더라도 채혈 완료 후 항생제를 준비한다.</button>
                  <button class="choice-btn" data-ans="correct">3. 항생제 전 혈액배양을 우선 시도하되 지연 시 즉시 보고해 1시간 내 투여를 지키고 알레르기를 재확인한다.</button>
                `}
              </div>
              <div id="s3-bc2-fb" style="margin-top:10px;"></div>
            </div>
          `;
          body.querySelectorAll("#s3-bc2-choices .choice-btn").forEach((btn) => {
            btn.addEventListener("click", () => {
              if (btn.dataset.ans === "correct") {
                if (isDoc) {
                  step = 3;
                  render();
                  return;
                }
                btn.classList.add("correct");
                body.querySelectorAll("#s3-bc2-choices .choice-btn").forEach((b) => (b.disabled = true));
                body.querySelector("#s3-bc2-fb").innerHTML = `
                  <div class="feedback-box safe">
                    <strong>정확한 SSC 2021 패혈증 Hour-1 판단입니다!</strong><br/>
                    • 광범위 항생제 투여 전 혈액배양 ≥2쌍을 채취하되, 채취 때문에 항생제가 <strong>45분 이상 지연되어서는 안 되며</strong> 패혈성 쇼크 인지 후 <strong>1시간(Hour-1) 이내</strong> 투여가 핵심입니다.<br/>
                    • SSC 패혈증 <strong>Hour-1</strong> 번들 골든타임(<strong>1</strong>시간)에서 첫 번째 승인 코드 숫자 <strong>[ 1 ]</strong>이 도출되었습니다!
                  </div>
                `;
                api.completeMission(
                  "m-culture",
                  0,
                  "1",
                  "✓ 미션 완료 [혈액배양 2쌍 & 항생제 Hour-1] — 승인 코드 1st 자리 '1' 확보!"
                );
              } else {
                btn.classList.add("wrong");
                api.penalize(15, "SSC 2021 패혈증 항생제 1시간 투여·혈액배양 타이밍 위반");
                body.querySelector("#s3-bc2-fb").innerHTML = `
                  <div class="feedback-box danger">
                    패혈성 쇼크에서 항생제 투여가 1시간 지연될 때마다 사망률이 유의하게 상승합니다. 항생제 전 채혈이 원칙이나 45분 초과 지연 금지 및 인지 후 1시간 내 투여가 표준입니다.
                  </div>
                `;
              }
            });
          });
          return;
        }

        if (step === 3) {
          body.innerHTML = `
            ${photoHtml}
            <div class="feedback-box safe">✓ Step 2/3 완료: 혈액배양 45분 초과 지연 금지 및 패혈성 쇼크 1시간 내 항생제 투여 확인</div>
            <div class="action-section">
              <h4>Step 3/3 · 세균성 수막염 의심 시 LP vs 항생제·스테로이드 순서 <span class="md-track-badge">의사 심화 문항</span></h4>
              <p>이 환자는 의식 저하(GCS 13)·고열·경부강직으로 급성 세균성 수막염이 강하게 의심되어 뇌 CT 후 요추천자(LP)가 예정되어 있습니다. 처치 순서로 가장 옳은 것은?</p>
              <div class="choice-list" id="s3-md-choices">
                <button class="choice-btn" data-ans="wrong1">1. 뇌척수액 배양 민감도를 최대로 유지하기 위해 뇌 CT와 요추천자가 모두 끝날 때까지 경험적 항생제 투여를 보류한다.</button>
                <button class="choice-btn" data-ans="correct">2. 혈액배양 직후 요추천자를 기다리지 말고 경험적 항생제와 Dexamethasone을 즉시 정주한 뒤 뇌 영상·LP를 진행한다.</button>
                <button class="choice-btn" data-ans="wrong2">3. 스테로이드는 패혈증 감염을 악화시키므로 금기이며, 항생제 투여 6시간 후 뇌척수액 결과에 따라 추가 여부를 결정한다.</button>
              </div>
              <div id="s3-md-fb" style="margin-top:10px;"></div>
            </div>
          `;
          body.querySelectorAll("#s3-md-choices .choice-btn").forEach((btn) => {
            btn.addEventListener("click", () => {
              if (btn.dataset.ans === "correct") {
                btn.classList.add("correct");
                body.querySelectorAll("#s3-md-choices .choice-btn").forEach((b) => (b.disabled = true));
                body.querySelector("#s3-md-fb").innerHTML = `
                  <div class="feedback-box safe">
                    <strong>완벽한 응급 신경감염 임상 판단입니다!</strong><br/>
                    • 의식 저하 등으로 뇌 CT 후 LP가 지연될 때는 혈액배양 직후 <strong>경험적 항생제 + Dexamethasone</strong>(항생제 직전 또는 동시)을 절대 지연하지 말고 즉시 투여해야 합니다.<br/>
                    • SSC 패혈증 <strong>Hour-1</strong> 번들 골든타임(<strong>1</strong>시간)에서 첫 번째 승인 코드 숫자 <strong>[ 1 ]</strong>이 도출되었습니다!
                  </div>
                `;
                api.completeMission(
                  "m-culture",
                  0,
                  "1",
                  "✓ 미션 완료 [혈액배양 · 수막염/패혈증 Hour-1] — 승인 코드 1st 자리 '1' 확보!"
                );
              } else {
                btn.classList.add("wrong");
                api.penalize(15, "세균성 수막염 의심 시 뇌 CT/LP로 인한 항생제·Dexamethasone 지연");
                body.querySelector("#s3-md-fb").innerHTML = `
                  <div class="feedback-box danger">
                    뇌 CT나 요추천자를 기다리며 항생제를 지연하면 세균성 수막염·패혈성 쇼크 사망률이 급증합니다. 혈액배양 직후 항생제와 Dexamethasone을 즉시 투여해야 합니다.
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

  function openSepsisPumpModal(api) {
    api.setObservation("침상 옆 수액 폴대와 이중 인퓨전 펌프 설정을 확인 중입니다. 현재 0.9% 생리식염수 저속 주입과 Dopamine이 대기 중입니다!");
    api.openModal("SSC 2021 · SEPSIS RESUSCITATION", "인퓨전 펌프 — 수액 소생 & 승압제 설정 검증", (body) => {
      if (api.isMissionDone("m-sepsis")) {
        body.innerHTML = `
          <div class="feedback-box safe">
            <strong>✓ SSC 2021 패혈증 소생 번들 교정 완료 (승인 코드 2nd 자리: 6)</strong><br/>
            <strong>균형 정질액 30 mL/kg(1,800 mL)</strong> 신속 투여·2~4시간 내 젖산 재측정, 1차 승압제 <strong>Norepinephrine(목표 MAP ≥65 mmHg · 근위부 말초정맥 단기 허용)</strong>으로 교정했습니다.
          </div>
        `;
        return;
      }

      const isNurse = api.isNurseTrack();
      let step = api.getFlag("sepsisStep1Done") ? 2 : 1;

      function render() {
        const pumpStatus = `
          <div class="clinical-doc">
            <div class="clinical-doc-header">
              <h4>현재 인퓨전 펌프 세팅 (이서연 · 체중 60 kg · MAP 57 · Lactate 4.8)</h4>
              <span class="critical-stamp">UNDER-RESUSCITATED</span>
            </div>
            <div class="doc-grid">
              <div class="doc-field"><label>Pump A (수액)</label><strong style="color:#dc2626;">0.9% Normal Saline 500 mL — 100 mL/hr 주입 중</strong></div>
              <div class="doc-field"><label>Pump B (승압제 대기)</label><strong style="color:#dc2626;">${isNurse ? "Norepinephrine 처방 대기 중 (말초 라인 연결 검토)" : "Dopamine (대기 중 · CVC 확보까지 보류 표시)"}</strong></div>
            </div>
          </div>
          ${api.isNovice() ? `<div class="novice-tip-box">💡 <strong>입문 가이드:</strong> SSC 패혈증 소생 수액은 체중당 30 mL/kg (60kg × 30 = 1,800 mL)이며, 승압제 목표 평균동맥압은 MAP ≥65 mmHg입니다.</div>` : ""}
        `;

        if (step === 1) {
          body.innerHTML = `
            ${pumpStatus}
            <div class="action-section">
              <h4>Step 1/2 · ${isNurse ? "처방 수액 급속 주입 중 간호 관찰 & 이상 징후 모니터링" : "초기 수액 소생 처방 및 젖산 추적 원칙 (SSC 2021)"}</h4>
              <p>${isNurse ? "담당의 처방대로 균형 정질액 1,800 mL(30 mL/kg)를 급속 주입하는 중입니다. 71세 패혈성 쇼크 환자에서 간호사가 반드시 병행해야 할 핵심 모니터링은?" : "체중 60 kg 환자에서 패혈증 유도 저혈압(MAP 57)과 고젖산혈증(4.8 mmol/L)이 확인되었습니다. 가장 적절한 초기 수액 소생 및 젖산 추적 전략은?"}</p>
              <div class="choice-list" id="s3-sep1-choices">
                ${isNurse ? `
                  <button class="choice-btn" data-ans="correct">1. 주입 중 혈압(MAP)·호흡·SpO2·소변량·폐 수포음을 밀착 관찰하고 2~4시간 내 젖산 재검을 확인한다.</button>
                  <button class="choice-btn" data-ans="wrong1">2. 수액 주입이 끝날 때까지 혈압·산소포화도 측정은 보류하고, 12시간 뒤 다음 근무조에 소변량과 젖산 추적을 넘긴다.</button>
                  <button class="choice-btn" data-ans="wrong2">3. 고령 환자이므로 담당의 상의 없이 주입 속도를 임의로 시간당 100 mL로 낮춘 뒤 활력징후만 2시간마다 측정한다.</button>
                ` : `
                  <button class="choice-btn" data-ans="correct">1. 균형 정질액 30 mL/kg(1,800 mL)을 신속 투여하고, 젖산 >2 mmol/L이므로 2~4시간 내 재측정한다.</button>
                  <button class="choice-btn" data-ans="wrong1">2. 71세 고령 환자의 폐부종 위험이 크므로 0.9% 생리식염수 500 mL만 시간당 100 mL로 유지하고 12시간 뒤 젖산을 재검한다.</button>
                  <button class="choice-btn" data-ans="wrong2">3. 혈관 내 용적 확장 효과가 빠른 전분 교질액(HES) 1,000 mL를 1차로 주입하고 재검은 생략한다.</button>
                `}
              </div>
              <div id="s3-sep1-fb" style="margin-top:10px;"></div>
            </div>
          `;
          body.querySelectorAll("#s3-sep1-choices .choice-btn").forEach((btn) => {
            btn.addEventListener("click", () => {
              if (btn.dataset.ans === "correct") {
                api.setFlag("sepsisStep1Done", true);
                step = 2;
                render();
              } else {
                btn.classList.add("wrong");
                api.penalize(15, "SSC 2021 패혈증 수액 소생(30 mL/kg 균형 정질액) 또는 젖산 재측정 위반");
                body.querySelector("#s3-sep1-fb").innerHTML = `
                  <div class="feedback-box danger">
                    <strong>부적절한 수액 소생!</strong> SSC 2021은 저혈압·젖산 ≥4 mmol/L 시 <strong>균형 정질액 ≥30 mL/kg</strong>(60kg = 1,800 mL) 신속 주입과 활력징후·폐부종·소변량 밀착 관찰, 2~4시간 내 젖산 재측정을 권고합니다.
                  </div>
                `;
              }
            });
          });
          return;
        }

        if (step === 2) {
          body.innerHTML = `
            ${pumpStatus}
            <div class="feedback-box safe">✓ Step 1/2 완료: 균형 정질액 30 mL/kg(1,800 mL) 신속 투여·모니터링 및 2~4시간 내 젖산 재측정 설정</div>
            <div class="action-section">
              <h4>Step 2/2 · ${isNurse ? "승압제(Norepinephrine) 말초정맥 주입 간호 안전 수칙" : "1차 승압제 약리 선택, 목표 혈압 및 투여 경로"}</h4>
              <p>${isNurse ? "담당의가 처방한 Norepinephrine을 중심정맥관 확보 전 근위부 말초정맥으로 단기 주입합니다. 간호사가 지켜야 할 가장 중요한 투약 안전 수칙은?" : "수액 소생 중에도 MAP가 58 mmHg로 저혈압이 지속되며 중심정맥관(CVC) 삽입은 15분 이상 지연되고 있습니다. 가장 올바른 승압제 전략은?"}</p>
              <div class="choice-list" id="s3-sep2-choices">
                ${isNurse ? `
                  <button class="choice-btn" data-ans="wrong1">1. 승압제 주입 중 같은 말초 라인의 3-way로 항생제와 수액 볼루스를 수시로 동시 주입하며 혈압은 1시간마다 확인한다.</button>
                  <button class="choice-btn" data-ans="correct">2. Norepinephrine 전용 라인으로 MAP ≥65를 추적하고, 삽입부 창백·냉감·부종 등 혈관외유출을 수시 관찰한다.</button>
                  <button class="choice-btn" data-ans="wrong2">3. 말초정맥 승압제 주입은 절대 불가하므로 중심정맥관이 끝날 때까지 저혈압 상태로 펌프를 정지해 둔다.</button>
                ` : `
                  <button class="choice-btn" data-ans="wrong1">1. 신장 관류 보호를 위해 저용량 Dopamine을 1차 승압제로 시작하고, 중심정맥관 삽입 전까지 승압제 말초 투여는 절대 금지한다.</button>
                  <button class="choice-btn" data-ans="wrong2">2. Phenylephrine을 1차 약제로 선택해 수축기 혈압 140 mmHg 이상을 목표로 조절하며, 동맥관 확보 전까지 수액만 유지한다.</button>
                  <button class="choice-btn" data-ans="correct">3. Norepinephrine을 1차 승압제로 MAP ≥65 mmHg를 유지하며, 중심정맥관 지연 시 근위부 말초정맥 단기 투여를 개시한다.</button>
                `}
              </div>
              <div id="s3-sep2-fb" style="margin-top:10px;"></div>
            </div>
          `;
          body.querySelectorAll("#s3-sep2-choices .choice-btn").forEach((btn) => {
            btn.addEventListener("click", () => {
              if (btn.dataset.ans === "correct") {
                btn.classList.add("correct");
                body.querySelectorAll("#s3-sep2-choices .choice-btn").forEach((b) => (b.disabled = true));
                body.querySelector("#s3-sep2-fb").innerHTML = `
                  <div class="feedback-box safe">
                    <strong>완벽한 패혈성 쇼크 승압제 판단입니다!</strong><br/>
                    • 1차 승압제는 <strong>Norepinephrine</strong>(목표 <strong>MAP ≥65 mmHg</strong>)이며, SSC 2021은 중심정맥관 삽입을 기다리며 저혈압을 방치하지 않도록 <strong>근위부 말초정맥 단기 투여</strong>를 허용합니다.<br/>
                    • 패혈성 쇼크 목표 평균동맥압(MAP ≥<strong>6</strong>5 mmHg)에서 두 번째 승인 코드 숫자 <strong>[ 6 ]</strong>이 도출되었습니다!
                  </div>
                `;
                api.completeMission(
                  "m-sepsis",
                  1,
                  "6",
                  "✓ 미션 완료 [패혈증 수액·승압제 소생] — 승인 코드 2nd 자리 '6' 확보!"
                );
              } else {
                btn.classList.add("wrong");
                api.penalize(15, "패혈성 쇼크 1차 승압제 선택 또는 MAP 목표 오류");
                body.querySelector("#s3-sep2-fb").innerHTML = `
                  <div class="feedback-box danger">
                    Dopamine은 부정맥·사망률 증가 위험으로 1차 승압제에서 제외되었으며, CVC 지연 시에도 근위부 굵은 말초정맥으로 <strong>Norepinephrine</strong>을 조기 개시해 <strong>MAP ≥65 mmHg</strong>를 유지해야 합니다.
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

  function openKclCartModal(api) {
    api.setObservation("빨간색 응급 투약 카트 상단을 점검했습니다. 빨간 뚜껑의 고농도 KCl 원액 바이알이 유사외관 생리식염수 바이알과 주사기 바로 옆에 놓여 있습니다!");
    api.openModal("IPSG 3 · HIGH-ALERT MEDICATIONS", "응급 투약 카트 — 고농도 KCl & LASA 약품 안전 점검", (body) => {
      if (api.isMissionDone("m-highalert")) {
        body.innerHTML = `
          <div class="feedback-box safe">
            <strong>✓ IPSG 3 고위험의약품 안전 조치 완료 (승인 코드 3rd 자리: 3)</strong><br/>
            고농도 KCl 원액의 일반 카트 상비 및 IV Push를 차단하고 약국 희석 수액(Premix · 말초 ≤10 mEq/hr)을 적용했으며, <strong>LASA 물리적 분리·Tall Man 표기·2인 독립적 이중확인</strong>을 완료했습니다.
          </div>
        `;
        return;
      }

      let step = api.getFlag("kclStep1Done") ? 2 : 1;

      function render() {
        const photoHtml = `
          <div class="clinical-photo-card">
            <img src="assets/images/stage3-kcl-closeup.jpg" alt="고농도 KCl 빨간 뚜껑 바이알과 유사외관 생리식염수 바이알, 20mL 주사기 클로즈업" />
            <div class="clinical-photo-caption">
              <div>
                <strong>현장 소견:</strong> 고농도 <strong>KCl 40 mEq/20mL 원액</strong>(적색 캡)이 유사외관 <strong>0.9% NaCl 바이알 2개</strong> 및 20 mL 주사기와 함께 개방 진열됨
              </div>
            </div>
          </div>
        `;

        if (step === 1) {
          body.innerHTML = `
            ${photoHtml}
            <div class="action-section">
              <h4>Step 1/2 · 고농도 염화칼륨(KCl) 보관 및 안전 투여 원칙 (IPSG 3)</h4>
              <p>이서연 환자의 혈청 칼륨이 2.8 mEq/L로 확인되어 칼륨 보충이 필요합니다. 카트 위 고농도 KCl 원액과 투여 방법에 대한 올바른 판단은?</p>
              <div class="choice-list" id="s3-kcl1-choices">
                <button class="choice-btn" data-ans="wrong1">1. 혈청 칼륨 2.8 mEq/L로 부정맥 위험이 급박하므로 카트 위 KCl 40 mEq 원액을 생리식염수 20 mL에 섞어 5분간 정맥 주사한다.</button>
                <button class="choice-btn" data-ans="correct">2. 고농도 KCl 원액은 상비를 금지·분리하고, 약국 Premix 수액으로 말초 ≤10 mEq/hr 속도로 2인 이중확인 주입한다.</button>
                <button class="choice-btn" data-ans="wrong2">3. 응급실 상비 KCl 원액을 단독 확인 후 100 mL 수액에 희석해 30분 내 급속 주입하고 심전도 모니터는 나중에 연결한다.</button>
              </div>
              <div id="s3-kcl1-fb" style="margin-top:10px;"></div>
            </div>
          `;
          body.querySelectorAll("#s3-kcl1-choices .choice-btn").forEach((btn) => {
            btn.addEventListener("click", () => {
              if (btn.dataset.ans === "correct") {
                api.setFlag("kclStep1Done", true);
                step = 2;
                render();
              } else {
                btn.classList.add("wrong");
                api.penalize(20, "고농도 KCl 원액 급속/원액 정주 시도 (치명적 심정지 적신호사건 위험)");
                body.querySelector("#s3-kcl1-fb").innerHTML = `
                  <div class="feedback-box danger">
                    <strong>치명적 심정지 위험(Never Event)!</strong> 고농도 KCl 원액의 IV Push 또는 급속 주입은 즉각적인 심실세동·심정지를 일으킵니다. 일반 카트 상비를 금지하고 약국 Premix 희석 수액으로 말초정맥 ≤10 mEq/hr, 2인 독립적 이중확인 및 심전도 모니터링하에 주입해야 합니다.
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
            <div class="feedback-box safe">✓ Step 1/2 완료: 고농도 KCl 원액 일반 카트 철수 및 약국 Premix(≤10 mEq/hr) · 2인 이중확인 적용</div>
            <div class="action-section">
              <h4>Step 2/2 · 유사외관·유사발음(LASA) 및 고위험의약품 관리 번들</h4>
              <p>생리식염수 바이알과 KCl 원액처럼 외관·명칭이 유사한 약품(LASA) 및 고위험의약품의 투약 오류를 예방하기 위한 4주기 인증기준·IPSG 3 표준 수칙은?</p>
              <div class="choice-list" id="s3-kcl2-choices">
                <button class="choice-btn" data-ans="wrong1">1. 응급실 접근성을 위해 KCl과 생리식염수를 알파벳 순으로 같은 서랍에 두고 구두로만 주의한다.</button>
                <button class="choice-btn" data-ans="wrong2">2. 유사외관 바이알은 뚜껑 색상만으로 구분해 신속히 투약하고, 바코드 스캔과 독립적 이중확인은 정규 병동 투약 시에만 적용한다.</button>
                <button class="choice-btn" data-ans="wrong3">3. 고위험의약품 경고 라벨만 부착하면 일반 상비 카트 상단에 두어도 무방하므로 별도 분리 보관이나 Tall Man 표기는 생략한다.</button>
                <button class="choice-btn" data-ans="correct">4. LASA·고위험 약품은 물리적으로 분리 보관하고 Tall Man 표기·경고 라벨 및 2인 독립적 이중확인을 의무화한다.</button>
              </div>
              <div id="s3-kcl2-fb" style="margin-top:10px;"></div>
            </div>
          `;
          body.querySelectorAll("#s3-kcl2-choices .choice-btn").forEach((btn) => {
            btn.addEventListener("click", () => {
              if (btn.dataset.ans === "correct") {
                btn.classList.add("correct");
                body.querySelectorAll("#s3-kcl2-choices .choice-btn").forEach((b) => (b.disabled = true));
                body.querySelector("#s3-kcl2-fb").innerHTML = `
                  <div class="feedback-box safe">
                    <strong>완벽한 IPSG 3 고위험의약품 안전 관리입니다!</strong><br/>
                    • <strong>물리적 분리 보관 + Tall Man Lettering(예: EPINEPHrine / ePHEDrine) + 적색 고위험 라벨 + 2인 독립적 이중확인</strong>이 LASA·고농도 전해질 사고 차단의 핵심입니다.<br/>
                    • 국제 환자안전목표 <strong>IPSG 3</strong>(고위험의약품 안전)에서 세 번째 승인 코드 숫자 <strong>[ 3 ]</strong>이 도출되었습니다!
                  </div>
                `;
                api.completeMission(
                  "m-highalert",
                  2,
                  "3",
                  "✓ 미션 완료 [IPSG 3 고위험의약품 안전] — 승인 코드 3rd 자리 '3' 확보!"
                );
              } else {
                btn.classList.add("wrong");
                api.penalize(15, "LASA 및 고위험의약품 분리 보관·이중확인 원칙 위반");
                body.querySelector("#s3-kcl2-fb").innerHTML = `
                  <div class="feedback-box danger">
                    응급 상황일수록 뚜껑 색상 의존이나 알파벳 순 인접 배치는 치명적 약품 혼동을 일으킵니다. 물리적 분리, Tall Man 표기, 경고 라벨, 2인 독립적 이중확인이 필수입니다.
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

  function openAirwayModal(api) {
    api.setFlag("airwayChecked", true);
    api.setObservation("오른쪽 카운터의 기도삽관 트레이(후두경·기관내관)를 확인했습니다. 저산소혈증 악화로 곧 응급 기관내삽관(AGP)이 시행될 예정입니다!");
    api.addClue(
      "s3-clue-agp",
      "AGP 예정: 응급 기관내삽관(Endotracheal Intubation)",
      "인플루엔자 A(+) · 수막구균성 수막염 감별 환자에서 에어로졸 발생 시술(AGP) 임박 → 격리·PPE 격상 필요!"
    );

    api.openModal("AIRWAY & AGP ALERT", "기도삽관 트레이 — 에어로졸 발생 시술(AGP) 준비", (body) => {
      body.innerHTML = `
        <div class="clinical-doc">
          <div class="clinical-doc-header">
            <h4>EMERGENCY ENDOTRACHEAL INTUBATION KIT</h4>
            <span class="critical-stamp" style="background:#f59e0b; color:#1e293b;">AEROSOL-GENERATING PROCEDURE</span>
          </div>
          <div class="doc-grid">
            <div class="doc-field"><label>예정 시술</label><strong>응급 기관내삽관 (ETT 7.0mm · 비디오 후두경)</strong></div>
            <div class="doc-field"><label>감염 감별 상태</label><strong style="color:#dc2626;">Influenza A (+) · R/O 수막구균성 수막염</strong></div>
          </div>
        </div>
        <div class="feedback-box ${api.isMissionDone("m-triage-ipass") ? "safe" : "info"}">
          ${api.isMissionDone("m-triage-ipass")
            ? "✓ AGP 공기주의 수준 PPE(N95·보안경·가운·장갑) 격상과 중환자실 I-PASS 인계가 모두 완료되었습니다."
            : "비말 전파 병원체라도 <strong>기관내삽관 같은 에어로졸 발생 시술(AGP)</strong> 중에는 보호구 수준을 반드시 재평가해야 합니다. 왼쪽 <strong>PPE 스테이션</strong> 또는 벽면 <strong>인터콤</strong>에서 격리 전환과 ICU 인계를 진행하십시오."}
        </div>
        ${!api.isMissionDone("m-triage-ipass") ? `
          <div style="text-align:right;">
            <button id="s3-go-iso" class="primary-btn">AGP 격리 전환 &amp; ICU 인계 진행 →</button>
          </div>
        ` : ""}
      `;
      body.querySelector("#s3-go-iso")?.addEventListener("click", () => {
        openIsolationAndIpassModal(api, 1);
      });
    });
  }

  function openIsolationAndIpassModal(api, preferredStep) {
    api.setObservation("응급실 격리·PPE 스테이션 및 중환자실(ICU) 전원 인터콤에서 AGP 격리 전환과 I-PASS 인계를 진행합니다.");
    api.openModal("AGP ISOLATION & ICU I-PASS", "응급 AGP 격리 전환 & 중환자실(ICU) I-PASS 인수인계", (body) => {
      if (api.isMissionDone("m-triage-ipass")) {
        body.innerHTML = `
          <div class="feedback-box safe">
            <strong>✓ AGP 격리 전환 및 ICU I-PASS 인계 완료 (승인 코드 4th 자리: 5)</strong><br/>
            기관내삽관(AGP) 시 <strong>N95·안면보호구·가운·장갑</strong> 격상 및 수막구균 24시간 격리 원칙을 적용하고, <strong>I-PASS 5단계</strong>로 중환자실 인계를 마쳤습니다.
          </div>
        `;
        return;
      }

      const isNurse = api.isNurseTrack();
      let step = api.getFlag("isoStep1Done") ? 2 : 1;
      if (preferredStep === 2 && !api.getFlag("isoStep1Done")) {
        step = 1;
      }

      function render() {
        if (step === 1) {
          body.innerHTML = `
            <div class="action-section">
              <h4>Step 1/2 · ${isNurse ? "응급 기도삽관(AGP) 보조 시 간호사 보호구(PPE) 및 환경 수칙" : "비말주의 환자의 에어로졸 발생 시술(AGP) 격리 전환 및 해제 기준"}</h4>
              <p>${isNurse ? "인플루엔자 A 양성 환자의 응급 기관내삽관(AGP)을 보조합니다. 간호사가 시술 직전 반드시 갖춰야 할 보호구와 환경 조치는?" : "<strong>인플루엔자 A 양성</strong> 및 <strong>수막구균성 수막염 감별 중</strong>인 환자에서 곧 <strong>응급 기관내삽관(AGP)</strong>을 시행합니다. 감염관리 원칙으로 가장 옳은 것은?"}</p>
              <div class="choice-list" id="s3-iso1-choices">
                ${isNurse ? `
                  <button class="choice-btn" data-ans="wrong1">1. 비말주의 환자이므로 수술용 마스크와 일반 장갑만 착용하고, 빠른 장비 전달을 위해 처치실 출입문을 열어둔다.</button>
                  <button class="choice-btn" data-ans="wrong2">2. N95 마스크만 착용하면 체액 튐 위험이 없으므로 보안경과 가운은 생략하고 일반 개방 처치구역에서 삽관을 보조한다.</button>
                  <button class="choice-btn" data-ans="correct">3. 밀착 점검한 N95·보안경·가운·장갑을 착용하고, 출입문을 닫은 상태에서 최소 인원으로 삽관을 보조한다.</button>
                ` : `
                  <button class="choice-btn" data-ans="wrong1">1. 인플루엔자·수막구균은 비말주의 대상이므로 기관내삽관 시에도 수술용 마스크만 착용하면 충분하며 개방형 처치구역을 유지한다.</button>
                  <button class="choice-btn" data-ans="correct">2. 삽관 등 AGP 시 N95·안면보호구·가운·장갑으로 격상해 밀폐/음압 공간에서 시행하고 유효 항생제 24시간 격리한다.</button>
                  <button class="choice-btn" data-ans="wrong2">3. 수막구균 의심 환자는 공기주의만 적용해 항생제 여부와 무관하게 퇴원 시까지 격리하고 보안경은 생략한다.</button>
                `}
              </div>
              <div id="s3-iso1-fb" style="margin-top:10px;"></div>
            </div>
          `;
          body.querySelectorAll("#s3-iso1-choices .choice-btn").forEach((btn) => {
            btn.addEventListener("click", () => {
              if (btn.dataset.ans === "correct") {
                api.setFlag("isoStep1Done", true);
                step = 2;
                render();
              } else {
                btn.classList.add("wrong");
                api.penalize(15, "AGP 기관내삽관 시 공기주의 수준 보호구(N95·보안경) 전환 오류");
                body.querySelector("#s3-iso1-fb").innerHTML = `
                  <div class="feedback-box danger">
                    <strong>AGP 에어로졸 노출 위험!</strong> 기관내삽관·흡인 시에는 비말주의 환자라도 <strong>N95 이상 호흡기 보호구 + 보안경/안면보호구 + 가운 + 장갑</strong>을 착용하고 밀폐/음압 공간에서 최소 인원으로 시행하며, 수막구균 의심 시 유효 항생제 투여 후 24시간 격리합니다.
                  </div>
                `;
              }
            });
          });
          return;
        }

        if (step === 2) {
          body.innerHTML = `
            <div class="feedback-box safe">✓ Step 1/2 완료: AGP(기관내삽관) 공기주의 수준 PPE(N95·안면보호구·가운·장갑) 격상 및 밀폐 환경 확인</div>
            <div class="action-section">
              <h4>Step 2/2 · ${isNurse ? "응급실 → 중환자실(ICU) 간호 SBAR 핵심 인계" : "응급실 → 중환자실(ICU) 구조화 I-PASS (5단계) 의학적 인수인계"}</h4>
              <p>${isNurse ? "안정화 후 환자를 중환자실로 이송합니다. 라인 안전·격리·검사 추적이 빠짐없이 정확하게 담긴 간호 SBAR 인계는?" : "안정화 처치 후 환자를 중환자실로 이송합니다. <strong>I-PASS(중증도-환자요약-조치목록-상황인지-수신자복창)</strong> 원칙과 임상 사실이 모두 정확한 인계 문안은?"}</p>
              <div class="choice-list" id="s3-ipass-choices">
                ${isNurse ? `
                  <button class="choice-btn" data-ans="wrong1">1. "[S] ER 3번 이서연 환자 패혈성 쇼크로 ICU 전원합니다. [B] 71세 고열·저혈압·K+ 2.8, 인플루엔자 양성 확인되었습니다. [A] 현재 말초 라인 1개에 승압제와 항생제를 3-way로 함께 급속 주입 중입니다. [R] 비말주의 1인실 배정과 KCl 원액 신속 보충 및 12시간 뒤 젖산 재검 확인 부탁드립니다."</button>
                  <button class="choice-btn" data-ans="correct">2. "[S] ER 3번 이서연(#26-041892) 패혈성 쇼크로 ICU 이송합니다. [B] 71세·60kg, MAP 57·Lactate 4.8·K+ 2.8, 인플루엔자 A(+). [A] 혈액배양 2쌍·항생제, Norepinephrine 전용라인·KCl Premix 이중확인 주입 중. [R] AGP N95 격리 유지, 말초 삽입부 관찰 및 2~4h 젖산 재검 인계합니다."</button>
                  <button class="choice-btn" data-ans="wrong2">3. "[S] ER 3번 이서연(#26-041892) 고열·저혈압으로 ICU 이송합니다. [B] 71세·60kg, Lactate 4.8·K+ 2.8, 인플루엔자 양성 상태입니다. [A] 혈액배양 1쌍 채취 후 수액은 100mL/hr 유지 중이며 말초 승압제는 전면 보류했습니다. [R] 중심정맥관 확보 후 항생제·수액 소생 시작 및 일반 병실 배정 부탁드립니다."</button>
                ` : `
                  <button class="choice-btn" data-ans="correct">1. "[I] 중증(Unstable)·패혈성 쇼크. [P] 이서연(F/71, #26-041892, 60kg) Lactate 4.8·MAP 57·K+ 2.8, 인플루엔자 A(+)·수막구균 감별 중. [A] 혈액배양 2쌍·항생제 1h 내 투여, 균형 정질액 1,800mL·Norepinephrine, KCl Premix 이중확인 주입 중. [S] AGP 삽관 N95·보안경 및 2~4h 젖산 재검 필요. [S] ICU 핵심 내용 복창 확인 부탁드립니다."</button>
                  <button class="choice-btn" data-ans="wrong1">2. "[I] 중증(Unstable)·패혈성 쇼크. [P] ER 3번 이서연(71세) Lactate 4.8·저혈압·저칼륨혈증, 호흡기 감염 의심 상태입니다. [A] 기존 IV 허브에서 혈액배양 1쌍 채취 후 생리식염수 500mL와 Dopamine 시작, KCl 원액 정주 완료했습니다. [S] 비말주의이므로 삽관 시에도 수술용 마스크 유지하며 12시간 뒤 젖산 재검 예정입니다. [S] 별도 복창 없이 차트 확인 후 인계 마무리 부탁드립니다."</button>
                  <button class="choice-btn" data-ans="wrong2">3. "[I] 준중증(Watcher)·고열 환자. [P] 이서연(F/71, #26-041892) Lactate 4.8·BP 78/46·K+ 2.8 내원. [A] 혈액배양 지연으로 광범위 항생제는 ICU 도착 후 시작 예정이며 HES 1,000mL 주입 중. [S] KCl은 단독 확인 후 급속 희석 투여 중이고 격리는 퇴원 시까지 유지. [S] 도착 즉시 주요 계획 복창 부탁드립니다."</button>
                `}
              </div>
              <div id="s3-ipass-fb" style="margin-top:10px;"></div>
            </div>
          `;
          body.querySelectorAll("#s3-ipass-choices .choice-btn").forEach((btn) => {
            btn.addEventListener("click", () => {
              if (btn.dataset.ans === "correct") {
                btn.classList.add("correct");
                body.querySelectorAll("#s3-ipass-choices .choice-btn").forEach((b) => (b.disabled = true));
                body.querySelector("#s3-ipass-fb").innerHTML = `
                  <div class="feedback-box safe">
                    <strong>완벽한 응급실 → ICU I-PASS 인수인계입니다!</strong><br/>
                    • 2지표(성명+MRN)·체중, SSC Hour-1 처치, KCl Premix 이중확인, AGP N95 격리, 젖산 2~4h 재검 및 수신자 복창(Synthesis)까지 완벽히 전달되었습니다.<br/>
                    • 표준 중증 환자 인수인계 도구 <strong>I-PASS 5단계</strong>에서 네 번째 승인 코드 숫자 <strong>[ 5 ]</strong>가 도출되었습니다!
                  </div>
                `;
                api.completeMission(
                  "m-triage-ipass",
                  3,
                  "5",
                  "✓ 미션 완료 [AGP 격리 & ICU I-PASS 인계] — 승인 코드 4th 자리 '5' 확보!"
                );
              } else {
                btn.classList.add("wrong");
                api.penalize(10, "중환자실 인수인계 임상 오류 포함 또는 I-PASS 원칙 미충족");
                body.querySelector("#s3-ipass-fb").innerHTML = `
                  <div class="feedback-box danger">
                    보기 속 세부 처치(환자 MRN 누락, Dopamine·HES·KCl 급속 투여, 항생제 지연, AGP 보호구 누락, 복창 생략 등)에 중대한 안전 오류가 섞여 있습니다. 각 항목을 꼼꼼히 대조하십시오.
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
    api.setObservation("ER Bay 3 출입문 전자 보안 단말기에 접근했습니다. 4가지 응급 임상 추리에서 도출된 4자리 승인 코드를 입력하십시오.");
    let entered = "";

    api.openModal("CLINICAL AUDIT TERMINAL", "출입문 전자 보안 단말기 — ER BAY 3", (body) => {
      function render() {
        const displayStr = entered.padEnd(4, "_").split("").join(" ");
        const allDone = api.allMissionsDone();
        const digits = api.getState().codeDigits;

        body.innerHTML = `
          <div class="keypad-wrap">
            <div>
              <div class="action-section" style="margin-bottom:12px;">
                <h4>4자리 임상 승인 코드 단서 현황</h4>
                <p style="margin-bottom:8px;">응급실의 4가지 임상 위험요인을 해결하면 각 자리의 코드 단서가 이곳에 기록됩니다.</p>
                <ul style="margin:0; padding-left:18px; font-size:13px; color:#cbd5e1; line-height:1.8;">
                  <li><strong>1st</strong>: ${digits[0] ? `혈액배양·항생제 — SSC 패혈증 Hour-1 골든타임(시간) → <strong>${digits[0]}</strong>` : `<span style="color:#64748b;">미확인 위험요인 #1 해결 시 공개</span>`}</li>
                  <li><strong>2nd</strong>: ${digits[1] ? `패혈증 소생 — 목표 평균동맥압 MAP ≥65 첫 자리 → <strong>${digits[1]}</strong>` : `<span style="color:#64748b;">미확인 위험요인 #2 해결 시 공개</span>`}</li>
                  <li><strong>3rd</strong>: ${digits[2] ? `고위험의약품 — JCI 국제 환자안전목표 IPSG 번호 → <strong>${digits[2]}</strong>` : `<span style="color:#64748b;">미확인 위험요인 #3 해결 시 공개</span>`}</li>
                  <li><strong>4th</strong>: ${digits[3] ? `중증 인계 — 구조화 인수인계 I-PASS 단계 수 → <strong>${digits[3]}</strong>` : `<span style="color:#64748b;">미확인 위험요인 #4 해결 시 공개</span>`}</li>
                </ul>
              </div>
              ${!allDone ? `
                <div class="feedback-box info">
                  아직 해결되지 않은 임상 위험요인이 남아 있습니다. 4가지 체크리스트를 모두 완료해야 보안 잠금이 최종 해제됩니다.
                </div>
              ` : `
                <div class="feedback-box safe">
                  ✓ 4가지 응급실 안전 감사가 모두 통과되었습니다! 도출된 4자리 코드를 입력하고 <strong>해제</strong>를 누르십시오.
                </div>
              `}
              <div id="s3-door-feedback" style="margin-top:10px;"></div>
            </div>

            <div>
              <div class="keypad-display" id="s3-kp-display">${displayStr}</div>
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
            const fb = body.querySelector("#s3-door-feedback");
            if (k === "CLR") {
              entered = "";
              body.querySelector("#s3-kp-display").textContent = "____".split("").join(" ");
              fb.innerHTML = "";
              return;
            }
            if (k === "ENT") {
              if (!api.allMissionsDone()) {
                fb.innerHTML = `<div class="feedback-box danger">아직 4가지 응급실 임상 위험요인을 모두 해결하지 않았습니다. 현장 점검을 먼저 완료하십시오.</div>`;
                return;
              }
              if (entered === CLEARANCE_CODE) {
                api.triggerVictory();
              } else {
                api.penalize(5, `출입문 승인 코드 오입력 (${entered || "공백"})`);
                entered = "";
                body.querySelector("#s3-kp-display").textContent = "____".split("").join(" ");
                fb.innerHTML = `<div class="feedback-box danger">승인 코드가 일치하지 않습니다. 임상 수첩의 4자리 코드 단서를 다시 확인하십시오.</div>`;
              }
              return;
            }
            if (entered.length < 4) {
              entered += k;
              body.querySelector("#s3-kp-display").textContent = entered.padEnd(4, "_").split("").join(" ");
            }
          });
        });
      }

      render();
    });
  }

  window.SafeWardStages[stage3.id] = stage3;
})();
