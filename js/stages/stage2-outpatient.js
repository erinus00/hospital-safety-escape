/* ==========================================================================
   STAGE 02 — 외래 진료·처치실 (Outpatient Clinic · Room 204)
   Evidence-Based Care Bundles Applied:
     1) TB Airborne Precautions Triage (Surgical Mask Source Control, AIIR ≥12 ACH,
        N95 Fit/Seal Check, Class 2 Statutory Reporting within 24h)
     2) JCI IPSG 1 / 4주기 인증기준 1.1: Phlebotomy Specimen 2-Identifier Chairside
        Labeling (Reject & Redraw Unlabeled Specimens; Similar-Name Trap)
     3) WHO Hand Hygiene Moment 2 + CDC Safe Injection Bundle (One & Only:
        1 Patient - 1 Syringe - 1 Needle, Multi-/Single-Dose Vial Safety)
        + Needlestick Injury (NSI) Immediate First Aid & PEP Protocol
     4) JCI IPSG 2 / 4주기 인증기준 1.2: Critical Value & Telephone Verbal Order
        Write-down & Read-back (ISMP Error-Prone Abbreviation "U" Avoidance,
        IPSG 3 Insulin Double-Check) + 4-Step SBAR Handoff
   Door Clearance Code: 9214
   ========================================================================== */

(function () {
  "use strict";

  window.SafeWardStages = window.SafeWardStages || {};

  const CLEARANCE_CODE = "9214";

  const stage2 = {
    id: "stage2-outpatient",
    code: "STAGE 02",
    title: "외래 진료·처치실 · Clinic 204",
    briefingHeader: "외래 처치실 인계 및 시뮬레이션 브리핑",
    startButtonLabel: "처치실 조사 시작",
    introTitle: "내과 외래 처치실 204호 — 호흡기·채혈·주사 안전 감사 잠금",
    introHtml: `
      <p style="margin-top:0;"><strong>17:40, 내과 외래 진료·처치실 204호.</strong> 외래 마감 직전 혼잡한 처치 업무 중, 원내 감염관리·환자안전 감사 시스템이 출입문을 잠그며 <strong>CODE: SAFE WARD (STAGE 02)</strong>를 발령했습니다.</p>
      <p>처치실 의자에는 만성 기침 환자가 앉아 있고, 처치 카트와 데스크에는 채혈 검체, 주사 준비물, EMR 긴급 알림, 전화 처방이 동시에 몰려 있습니다. 현재 공간에는 <strong>4가지 치명적 감염관리·환자안전 오류</strong>가 숨어 있습니다.</p>
      <ul style="margin:10px 0 0; padding-left:18px;">
        <li>실제 외래 처치실을 점검하듯 환자, PPE 스테이션, 카트, EMR, 전화기, 서류를 직접 클릭해 조사하십시오.</li>
        <li>주사·무균 처치 구역에 접근하기 전 <strong>WHO 손위생(Moment 2)</strong> 원칙을 반드시 준수하십시오.</li>
        <li>4가지 위험요인을 모두 해결해 얻은 <strong>4자리 임상 승인 코드</strong>를 출입문 보안 단말기에 입력하면 통과합니다.</li>
      </ul>
    `,
    initialObservation: "외래 처치실 204호에 진입했습니다. 대기 중인 환자, 벽면 장비·보호구, 처치 카트, EMR 모니터, 전화기와 기록지를 직접 클릭해 위험요인을 찾아내십시오.",
    codeSlotLabels: ["공기주의", "검체확인", "안전주사", "의사소통"],
    initialFlags: {
      handHygieneDone: false,
      emrChecked: false,
      patientChecked: false,
      clipboardChecked: false,
      tbStep1Done: false,
      injectionStep1Done: false,
      phoneStep1Done: false
    },

    missions: [
      {
        id: "m-tb",
        title: "활동성 결핵 공기주의 트리아지 & 제2급 신고",
        pendingSummary: "환자 증상·EMR 흉부 X선 및 보호구·격리 안내판을 점검하십시오.",
        solvedSummary: "환자 수술용 마스크·음압격리실 이동 · 의료진 N95 밀착점검 · 제2급 24h 신고 (코드: 9)"
      },
      {
        id: "m-specimen",
        title: "IPSG 1 채혈 검체 2지표 라벨링 안전",
        pendingSummary: "처치 카트의 채혈 튜브와 바코드 라벨, EMR 환자 목록을 대조하십시오.",
        solvedSummary: "미라벨 검체 즉시 폐기 · 2가지 독립 지표 확인 후 재채혈 원칙 준수 (코드: 2)"
      },
      {
        id: "m-injection",
        title: "CDC 안전한 주사실무(One & Only) & NSI 대응",
        pendingSummary: "손위생 후 주사 트레이의 바이알 상태와 자상(NSI) 사고 보고를 점검하십시오.",
        solvedSummary: "1환자-1주사기-1바늘·오염 바이알 폐기 · NSI 흐르는 물 세척 및 PEP 개시 (코드: 1)"
      },
      {
        id: "m-readback",
        title: "IPSG 2 구두처방 Read-back & SBAR 인계",
        pendingSummary: "데스크 전화기의 중요검사결과(Critical Value) 및 전화처방을 검증하십시오.",
        solvedSummary: "K+ 6.4·Insulin 10 Units Read-back(약어 U 금지) · 4단계 SBAR 인계 완료 (코드: 4)"
      }
    ],

    debriefSubtitle: "외래 처치실 204호에서 활동성 폐결핵 공기 전파, 미라벨 검체 오진, 주사 교차오염·자상(NSI) 대응 오류, 인슐린 구두처방 오독을 모두 차단했습니다.",

    debriefCards: [
      {
        tag: "AIRBORNE PRECAUTIONS · 활동성 결핵 트리아지 번들",
        title: "발생원 통제(수술용 마스크) · 음압격리(AIIR) · 의료진 N95 & 제2급 신고",
        body: "3주 이상 만성 기침·객혈·야간 발한과 흉부 X선 우상엽 공동성 병변이 동반된 활동성 폐결핵 의심 환자는 즉시 발생원 통제(환자에게 수술용 마스크 착용) 후 음압격리실(AIIR, 시간당 ≥12회 환기·문 상시 닫힘)로 격리해야 합니다. 의료진은 밀착 점검(Seal Check)을 마친 N95 이상 호흡기 보호구를 착용하며, 결핵은 제2급 법정감염병으로 24시간 이내 신고 대상입니다.",
        bundleItems: [
          "환자(발생원 통제): 배기밸브 없는 수술용 마스크 즉시 착용 및 기침 예절 적용",
          "격리 환경: 음압격리실(AIIR, ≥12 ACH, 출입문 상시 닫힘) 즉시 이동 및 퇴실 후 충분한 공기 정화",
          "의료진 보호구: N95(또는 KF94 동급 이상) 호흡기 보호구 착용 및 매번 밀착 점검(User Seal Check)",
          "법정감염병 신고: 결핵(제2급) 진단·의심 확인 후 24시간 이내 방역통합정보시스템 신고"
        ],
        reference: "질병관리청(KDCA) 결핵 진료지침 & 의료관련감염 표준예방지침 · CDC Airborne Precautions"
      },
      {
        tag: "PATIENT SAFETY · JCI IPSG 1 채혈 검체 라벨링 번들",
        title: "환자 2지표 Chairside 라벨링과 미라벨 검체 즉시 폐기·재채혈",
        body: "유사한 이름(박정훈 vs 박정현)과 동일 연령의 외래 환자가 동시 방문할 때, 채혈 후 라벨을 나중에 붙이려 하면 치명적인 검체 뒤바뀜(Wrong Blood in Tube)이 발생합니다. 라벨은 반드시 채혈 직후 환자 바로 앞에서 2가지 독립 지표(성명+등록번호/생년월일)를 확인해 부착해야 하며, 이미 분리된 미라벨 검체는 절대 추정 라벨링하지 않고 폐기 후 재채혈해야 합니다.",
        bundleItems: [
          "채혈 전·후 최소 2가지 독립 지표(성명 + 등록번호 또는 생년월일)로 개방형 질문 교차 확인",
          "검체 라벨은 채혈 직후 환자 바로 옆(Bedside/Chairside)에서 즉시 부착 — 사전 라벨링 및 사후 일괄 부착 금지",
          "환자 곁에서 분리된 미라벨(Unlabeled) 검체는 절대 추측 부착 금지 → 즉시 폐기 후 2지표 재확인하여 재채혈"
        ],
        reference: "의료기관평가인증원 4주기 급성기병원 인증기준 1.1 · JCI IPSG 1 · CLSI GP41 채혈 표준"
      },
      {
        tag: "HAI PREVENTION · CDC 안전한 주사실무 & 주사침 자상(NSI) 대응",
        title: "One & Only(1환자-1주사기-1바늘)와 NSI 즉각 세척·PEP 골든타임",
        body: "다회용 바이알 고무마개에 주사침을 꽂아두거나 단회용 바이알을 재사용하면 혈액매개감염(HBV·HCV·HIV) 및 세균성 집단감염을 유발합니다. 또한 주사침 자상(NSI) 발생 시 상처를 억지로 짜내면 조직 손상으로 오히려 바이러스 흡수가 증가할 수 있으므로, 흐르는 물과 비누로 충분히 세척한 뒤 즉시 보고하여 노출 후 예방요법(PEP)을 평가해야 합니다.",
        bundleItems: [
          "WHO Moment 2: 주사 준비·투여 전 알코올 손소독제(ABHR) 20~30초 손위생 수행",
          "CDC One & Only: 1환자 — 1주사기 — 1주사침 원칙, 단회용 바이알 잔여액 즉시 폐기, 다회용 바이알 바늘 꽂아두기 금지",
          "NSI 즉각 응급처치: 혈액을 억지로 짜내지 말고 흐르는 물과 비누로 충분히 세척 → 즉시 감염관리실/응급실 보고",
          "노출 후 예방요법(PEP): HBV(HBsAg 양성 노출 시 항체 확인 후 HBIG/백신 조기 투여) · HIV(가급적 2시간 내, 늦어도 72시간 내 PEP)"
        ],
        reference: "CDC One & Only Campaign · 질병관리청 의료기관 혈액매개감염 예방지침 · WHO 5 Moments"
      },
      {
        tag: "PATIENT SAFETY · JCI IPSG 2 & 3 구두처방 Read-back · SBAR",
        title: "중요검사결과·전화처방 Read-back, 금지 약어 'U' 회피 및 SBAR 인계",
        body: "응급 고칼륨혈증(K+ 6.4 mEq/L) 등 중요검사결과(Critical Value)나 불가피한 전화처방을 받을 때는 반드시 받아적기(Write-down) 후 되읽기(Read-back)로 재확인해야 합니다. 특히 고위험의약품인 인슐린은 약어 'U'를 쓰면 숫자 '0'과 혼동되어 10배 과량 투여(10U → 100) 위험이 크므로 반드시 'Units(단위)'로 완전 표기하고 2인 독립적 이중확인을 거쳐야 합니다.",
        bundleItems: [
          "구두·전화처방 및 중요검사결과(Critical Value): 받아적기(Write-down) → 되읽어 확인(Read-back) → 규정 시간 내 의사 전산 서명",
          "ISMP 금지 약어 회피: 인슐린 용량은 '10U' 금지 → 'Regular Insulin 10 Units(10단위)'로 명확히 기록·복창",
          "IPSG 3 고위험의약품 안전: 인슐린 투여 전 2인 독립적 이중확인(Independent Double-Check) 필수",
          "IPSG 2 SBAR 4단계 인계: 환자 2지표·결핵 공기주의·고칼륨혈증 처치·미라벨 검체 재채혈 계획을 빠짐없이 전달"
        ],
        reference: "의료기관평가인증원 4주기 급성기병원 인증기준 1.2 · 4.3 · JCI IPSG 2 & 3 · ISMP Error-Prone Abbreviations"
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
      if (api.isMissionDone("m-tb")) {
        pills.push({ label: "✓ 공기주의(AIIR) 활성화", variant: "active-safe" });
      }
      return pills;
    },

    getHint(api) {
      if (!api.getFlag("emrChecked")) {
        return "먼저 오른쪽 데스크의 <strong>EMR 컴퓨터 모니터</strong>를 클릭해 외래 처치실 방문 환자 목록, 흉부 X선 판독, 검사 알림을 확인해 보십시오.";
      }
      if (!api.isMissionDone("m-tb")) {
        return "EMR에서 <strong>박정훈(#25-114208)</strong> 환자의 <strong>우상엽 공동성 병변(활동성 결핵 의심)</strong>이 보고되었습니다. 마스크 없이 기침 중인 <strong>환자</strong> 또는 왼쪽 <strong>보호구(PPE) 스테이션·격리 안내판</strong>을 클릭해 공기주의 트리아지를 완료하십시오.";
      }
      if (!api.isMissionDone("m-specimen")) {
        return "EMR에 유사 이름 환자(<strong>박정훈 vs 박정현</strong>)가 함께 등록되어 있습니다. 중앙 처치 카트 왼쪽의 <strong>라벨 없는 혈액 튜브와 바코드 스티커</strong>를 클릭해 검체 안전 조치를 결정하십시오.";
      }
      if (!api.getFlag("handHygieneDone")) {
        return "처치 카트의 주사 트레이를 점검하기 전에, 왼쪽 벽면의 <strong>알코올 손소독제(ABHR)</strong>를 먼저 클릭해 WHO Moment 2 손위생을 수행하십시오.";
      }
      if (!api.getFlag("clipboardChecked")) {
        return "오른쪽 데스크 가장자리의 <strong>클립보드(외래 처치실 사고 보고서)</strong>를 확인한 뒤, 카트 오른쪽 <strong>주사 트레이(바이알·주사기·폐기물통)</strong>를 점검해 보십시오.";
      }
      if (!api.isMissionDone("m-injection")) {
        return "손위생이 완료되었습니다. 중앙 카트 오른쪽의 <strong>주사 트레이(바이알·주사기)</strong>를 클릭해 CDC 안전한 주사실무와 주사침 자상(NSI) 대응을 완료하십시오.";
      }
      if (!api.isMissionDone("m-readback")) {
        return "오른쪽 데스크의 <strong>원내 전화기</strong>에 중요검사결과(Critical Value) 및 담당의 응급 전화처방이 수신되었습니다. 전화기를 클릭해 Read-back과 SBAR 인계를 완료하십시오.";
      }
      return "4가지 외래 임상 위험요인을 모두 해결했습니다! 왼쪽 출입문 옆 <strong>전자 보안 단말기</strong>를 클릭하고 임상 수첩에 모인 4자리 코드(<code>9214</code>)를 입력하십시오.";
    },

    renderSceneSvg() {
      const hoverBox = (x, y, w, h, rx = 6) => `
        <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="transparent"/>
        <rect class="hs-hover-outline" x="${x + 3}" y="${y + 3}" width="${w - 6}" height="${h - 6}" rx="${rx}" fill="rgba(226, 232, 240, 0.05)" stroke="rgba(226, 232, 240, 0.72)" stroke-width="1.5" stroke-dasharray="7 5"/>
      `;

      return `
        <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid meet" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="외래 진료·처치실 Clinic 204 실사 인터랙티브 씬">
          <defs>
            <linearGradient id="s2-vignette" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="rgba(4,9,18,0.26)"/>
              <stop offset="16%" stop-color="rgba(4,9,18,0)"/>
              <stop offset="86%" stop-color="rgba(4,9,18,0)"/>
              <stop offset="100%" stop-color="rgba(4,9,18,0.34)"/>
            </linearGradient>
          </defs>

          <!-- Clean Photorealistic Outpatient Clinic Room 204 Background (Zero visual spoilers) -->
          <image id="s2-bg-room-hit" href="assets/images/stage2-clinic204.jpg" x="0" y="0" width="1600" height="900" preserveAspectRatio="xMidYMid slice"/>
          <rect x="0" y="0" width="1600" height="900" fill="url(#s2-vignette)" pointer-events="none"/>

          <!-- Subtle Top-Left Diegetic Room Telemetry Stamp -->
          <g pointer-events="none" opacity="0.82">
            <rect x="20" y="18" width="276" height="32" rx="6" fill="rgba(7, 13, 22, 0.68)" stroke="rgba(148, 163, 184, 0.25)" stroke-width="1"/>
            <circle cx="36" cy="34" r="4.5" fill="#38bdf8"/>
            <text x="49" y="39" fill="#e2e8f0" font-size="12.5" font-family="monospace" font-weight="700">CLINIC 204 · 17:40 OUTPATIENT</text>
          </g>

          <!-- NORMAL CONTEXTUAL OBJECT: WALL DIAGNOSTIC PANEL (BP & OTOSCOPE) -->
          <g id="s2-hs-diag" class="hotspot" data-hotspot="diag">
            ${hoverBox(712, 278, 180, 128, 8)}
          </g>

          <!-- HOTSPOT 1: ELECTRONIC DOOR LOCK KEYPAD -->
          <g id="s2-hs-door-lock" class="hotspot" data-hotspot="door">
            ${hoverBox(364, 150, 62, 82, 6)}
            <circle id="s2-door-led" cx="395" cy="164" r="3.5" fill="#ef4444"/>
          </g>

          <!-- HOTSPOT 2: WALL ABHR HAND RUB DISPENSER -->
          <g id="s2-hs-abhr" class="hotspot" data-hotspot="abhr">
            ${hoverBox(362, 310, 72, 144, 8)}
          </g>

          <!-- HOTSPOT 3: DOOR ISOLATION HOLDER + WALL PPE STATION (AIRBORNE TB TRIAGE) -->
          <g id="s2-hs-ppe-airborne" class="hotspot" data-hotspot="airborne">
            ${hoverBox(96, 222, 118, 130, 4)}
            <!-- Diegetic Airborne Precautions Placard (appears inside the acrylic door holder once resolved) -->
            <g id="s2-iso-placard" opacity="0" pointer-events="none">
              <rect x="104" y="232" width="102" height="110" rx="2" fill="#e0f2fe" stroke="#0284c7" stroke-width="2" opacity="0.95"/>
              <rect x="104" y="232" width="102" height="26" rx="1" fill="#0284c7"/>
              <text x="155" y="250" text-anchor="middle" fill="#ffffff" font-size="12" font-weight="900">공기주의</text>
              <text x="155" y="274" text-anchor="middle" fill="#0c4a6e" font-size="10.5" font-weight="800">AIRBORNE</text>
              <text x="155" y="293" text-anchor="middle" fill="#0c4a6e" font-size="10.5" font-weight="700">TB 의심 · AIIR</text>
              <text x="155" y="312" text-anchor="middle" fill="#0369a1" font-size="9.8" font-weight="700">N95 밀착 착용</text>
              <text x="155" y="328" text-anchor="middle" fill="#0369a1" font-size="9.5" font-weight="700">출입문 상시 닫힘</text>
            </g>

            ${hoverBox(442, 268, 104, 132, 8)}
          </g>

          <!-- HOTSPOT 4: COUGHING OUTPATIENT IN PHLEBOTOMY CHAIR -->
          <g id="s2-hs-patient" class="hotspot" data-hotspot="patient">
            ${hoverBox(560, 404, 198, 326, 12)}
          </g>

          <!-- HOTSPOT 5: UNLABELED BLOOD SPECIMEN TUBES & LOOSE BARCODE SLIPS -->
          <g id="s2-hs-specimens" class="hotspot" data-hotspot="specimens">
            ${hoverBox(900, 450, 134, 98, 8)}
          </g>

          <!-- HOTSPOT 6: UNSAFE INJECTION TRAY (MULTI-DOSE VIAL + SYRINGE) & SHARPS BIN -->
          <g id="s2-hs-injection" class="hotspot" data-hotspot="injection">
            ${hoverBox(1036, 422, 126, 126, 8)}
            ${hoverBox(1014, 600, 124, 132, 8)}
          </g>

          <!-- HOTSPOT 7: EMR WORKSTATION MONITOR (CHEST X-RAY & OUTPATIENT LIST) -->
          <g id="s2-hs-emr" class="hotspot" data-hotspot="emr">
            ${hoverBox(1282, 346, 182, 156, 8)}
          </g>

          <!-- HOTSPOT 8: CLINIC LANDLINE TELEPHONE (VERBAL ORDER / CRITICAL VALUE) -->
          <g id="s2-hs-phone" class="hotspot" data-hotspot="phone">
            ${hoverBox(1466, 462, 96, 82, 8)}
            <circle id="s2-phone-led" cx="1540" cy="482" r="3.2" fill="#f59e0b"/>
          </g>

          <!-- HOTSPOT 9: CLINIC INCIDENT CLIPBOARD (NSI REPORT) -->
          <g id="s2-hs-clipboard" class="hotspot" data-hotspot="clipboard">
            ${hoverBox(1450, 546, 146, 56, 6)}
          </g>
        </svg>
      `;
    },

    syncSceneVisuals(api) {
      if (api.getFlag("handHygieneDone")) {
        document.getElementById("s2-hs-abhr")?.classList.add("resolved");
      }
      if (api.getFlag("emrChecked")) {
        document.getElementById("s2-hs-emr")?.classList.add("resolved");
      }
      if (api.getFlag("patientChecked")) {
        document.getElementById("s2-hs-patient")?.classList.add("resolved");
      }
      if (api.getFlag("clipboardChecked")) {
        document.getElementById("s2-hs-clipboard")?.classList.add("resolved");
      }
      if (api.isMissionDone("m-tb")) {
        document.getElementById("s2-iso-placard")?.setAttribute("opacity", "1");
        document.getElementById("s2-hs-ppe-airborne")?.classList.add("resolved");
        document.getElementById("s2-hs-patient")?.classList.add("resolved");
      }
      if (api.isMissionDone("m-specimen")) {
        document.getElementById("s2-hs-specimens")?.classList.add("resolved");
      }
      if (api.isMissionDone("m-injection")) {
        document.getElementById("s2-hs-injection")?.classList.add("resolved");
      }
      if (api.isMissionDone("m-readback")) {
        document.getElementById("s2-hs-phone")?.classList.add("resolved");
        document.getElementById("s2-phone-led")?.setAttribute("fill", "#10b981");
      }
      if (api.allMissionsDone()) {
        document.getElementById("s2-door-led")?.setAttribute("fill", "#10b981");
      }
    },

    bindHotspots(container, api) {
      const bind = (id, fn) => {
        const el = container.querySelector(`#${id}`);
        if (el) el.addEventListener("click", fn);
      };

      bind("s2-bg-room-hit", () => {
        api.setObservation("특별한 이상 징후는 보이지 않습니다. 환자, 보호구 스테이션, 처치 카트, EMR, 전화기와 서류를 세밀히 살펴보십시오.");
      });
      bind("s2-hs-diag", () => openDiagPanelModal(api));
      bind("s2-hs-abhr", () => handleAbhr(api));
      bind("s2-hs-emr", () => openEmrModal(api));
      bind("s2-hs-patient", () => openPatientModal(api));
      bind("s2-hs-ppe-airborne", () => openAirborneModal(api));
      bind("s2-hs-specimens", () => openSpecimenModal(api));
      bind("s2-hs-injection", () => openInjectionModal(api));
      bind("s2-hs-clipboard", () => openClipboardModal(api));
      bind("s2-hs-phone", () => openPhoneModal(api));
      bind("s2-hs-door-lock", () => openDoorLockModal(api));
    }
  };

  /* =================== INTERACTION HANDLERS =================== */

  function openDiagPanelModal(api) {
    api.setObservation("벽면 진단 패널(혈압계·이경)과 외래 예진 활력징후 기록을 확인했습니다. 미열(37.8°C) 및 경도 빈맥이 관찰됩니다.");
    api.openModal("OUTPATIENT DIAGNOSTIC PANEL", "벽면 진단 장비 및 외래 예진 생체징후", (body) => {
      body.innerHTML = `
        <div class="clinical-doc" style="background:#071322; color:#e2e8f0; border-color:#1e293b;">
          <div class="clinical-doc-header" style="border-color:#334155;">
            <h4 style="color:#38bdf8;">CLINIC 204 · TRIAGE VITALS (17:25)</h4>
            <span class="critical-stamp" style="background:#0f766e;">EQUIPMENT OK</span>
          </div>
          <div class="doc-grid">
            <div class="doc-field"><label style="color:#94a3b8;">혈압 (NIBP)</label><strong class="mono" style="font-size:20px; color:#fbbf24;">132 / 82 mmHg</strong></div>
            <div class="doc-field"><label style="color:#94a3b8;">심박수 (HR)</label><strong class="mono" style="font-size:20px; color:#34d399;">96 bpm</strong></div>
            <div class="doc-field"><label style="color:#94a3b8;">체온 (BT)</label><strong class="mono" style="font-size:20px; color:#f87171;">37.8 °C (미열)</strong></div>
            <div class="doc-field"><label style="color:#94a3b8;">산소포화도 / 호흡수</label><strong class="mono" style="font-size:20px; color:#38bdf8;">96% · 20 /min</strong></div>
          </div>
        </div>
        <div class="feedback-box info">
          벽면 혈압계·이경 자체는 정상 작동 중입니다. 다만 환자의 미열(37.8°C)과 기침 증상에 유의하며 처치실 내 다른 감염관리·환자안전 단서를 계속 조사하십시오.
        </div>
      `;
    });
  }

  function handleAbhr(api) {
    api.playSfx("abhr");
    api.setFlag("handHygieneDone", true);
    api.setObservation("알코올 기반 손소독제(ABHR)로 20~30초간 손위생(WHO Moment 2)을 완료했습니다. 이제 주사 트레이 등 무균 처치 구역을 안전하게 점검할 수 있습니다.");
    api.showToast("✓ WHO 손위생 완료 (ABHR 20~30초) — 무균 처치 구역 접근 준비 완료.", "safe");
  }

  function openEmrModal(api) {
    api.setFlag("emrChecked", true);
    api.setObservation("EMR 모니터를 열었습니다. 유사 이름 외래 환자 2명과 긴급 흉부 X선 판독(우상엽 공동성 병변 — 활동성 폐결핵 의심)이 표시되어 있습니다.");
    api.addClue(
      "s2-clue-emr",
      "EMR 외래 환자 대조 & 흉부 X선 긴급 판독",
      "박정훈(M/54, #25-114208): 3주 기침·객혈·야간발한, CXR 우상엽(RUL) 공동성 병변(활동성 TB 의심), CKD 3기 / 박정현(M/54, #25-114280): 단순 고혈압 정기 추적"
    );

    let activeTab = "p1";

    api.openModal("OUTPATIENT EMR & PACS", "EMR 모니터 — 내과 외래 처치실 204호 환자 목록", (body) => {
      function render() {
        const isP1 = activeTab === "p1";
        body.innerHTML = `
          <div class="tab-bar">
            <button class="tab-btn ${isP1 ? "active" : ""}" data-tab="p1">박정훈 (M/54 · #25-114208)</button>
            <button class="tab-btn ${!isP1 ? "active" : ""}" data-tab="p2">박정현 (M/54 · #25-114280)</button>
          </div>
          <div class="clinical-doc">
            <div class="clinical-doc-header">
              <h4>${isP1 ? "박정훈 (M / 54세) — 현재 204호 처치 의자 대기 중" : "박정현 (M / 54세) — 10분 전 채혈 완료 후 귀가"}</h4>
              <span class="critical-stamp" style="background:${isP1 ? "#dc2626" : "#475569"}">
                ${isP1 ? "CRITICAL CXR · R/O ACTIVE TB" : "ROUTINE F/U"}
              </span>
            </div>
            <div class="doc-grid">
              <div class="doc-field"><label>등록번호 (MRN)</label><strong>${isP1 ? "25-114208" : "25-114280"}</strong></div>
              <div class="doc-field"><label>생년월일</label><strong>${isP1 ? "1972-05-19" : "1972-08-03"}</strong></div>
              <div class="doc-field"><label>내원 주증상 / 진단</label><strong>${isP1 ? "3주 이상 기침·객혈·야간발한 · 만성신장병(CKD)" : "본태성 고혈압 정기 채혈 (증상 없음)"}</strong></div>
              <div class="doc-field"><label>예정 처치 / 검사</label><strong>${isP1 ? "AFB 객담 도말·배양, 전해질/CBC 채혈" : "정기 지질·신기능 검사 (완료)"}</strong></div>
            </div>
            ${isP1 ? `
              <div class="allergy-banner">
                ⚠️ 영상의학과 긴급 판독 (17:32): Chest PA — 우상엽(RUL) 다발성 공동성 병변(Cavitary lesion) 및 침윤. 활동성 폐결핵(Active Pulmonary TB) 강력 의심 → 즉각 격리 요망!
              </div>
            ` : `
              <div class="doc-field" style="margin-top:10px; color:#475569;">
                <label>특이 알림</label>유사 성명·동일 연령(54세) 환자 주의 — #25-114208(박정훈)과 혼동 금지
              </div>
            `}
          </div>
          <div class="feedback-box info">
            <strong>임상 추리 포인트:</strong> ① 현재 처치 의자에 앉아 있는 <strong>박정훈(#25-114208)</strong> 환자는 <strong>활동성 폐결핵</strong> 강력 의심 상태입니다. ② 바로 직전 유사 이름·동일 연령 환자(<strong>박정현 #25-114280</strong>)도 같은 처치실에서 채혈했습니다.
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

  function openPatientModal(api) {
    api.playSfx("patient");
    api.setFlag("patientChecked", true);
    api.setObservation("204호 의자에 앉아 있는 환자를 문진했습니다: 박정훈(M/54, #25-114208). 3주 이상 기침·객혈이 있는데 마스크 없이 휴지만 대고 기침 중입니다!");
    api.addClue(
      "s2-clue-patient",
      "환자 직접 확인: 박정훈 (#25-114208) 마스크 미착용",
      "3주 이상 기침·가래에 피 섞임·야간 식은땀 호소. 현재 일반 외래 처치 의자에서 마스크 없이 기침 중."
    );

    api.openModal("OUTPATIENT INTERVIEW", "처치 의자 대기 환자 문진 및 호흡기 평가", (body) => {
      body.innerHTML = `
        <div class="clinical-doc">
          <div class="clinical-doc-header">
            <h4>환자 직접 개방형 확인 (IPSG 1)</h4>
            <span class="critical-stamp" style="background:#dc2626;">마스크 미착용 · 활동성 기침</span>
          </div>
          <div class="doc-grid">
            <div class="doc-field"><label>환자 답변 (성명 / 생년월일)</label><strong>"박정훈이요, 1972년 5월 19일생입니다."</strong></div>
            <div class="doc-field"><label>외래 팔찌 / 접수표 MRN</label><strong>25-114208</strong></div>
            <div class="doc-field"><label>호흡기 증상</label><strong style="color:#dc2626;">3주 넘게 지속된 기침, 간헐적 객혈, 야간 발한, 체중 4kg 감소</strong></div>
            <div class="doc-field"><label>현재 보호 조치</label><strong style="color:#dc2626;">마스크 미착용 — 휴지로 입만 가리고 일반 처치실에 대기 중</strong></div>
          </div>
        </div>
        <div class="feedback-box ${api.isMissionDone("m-tb") ? "safe" : "info"}">
          ${api.isMissionDone("m-tb")
            ? "✓ 환자에게 수술용 마스크를 착용시키고 음압격리실(AIIR) 이동 및 공기주의(N95)·제2급 결핵 신고 절차를 완료했습니다."
            : "EMR 흉부 X선 판독과 대조해 보십시오. 활동성 폐결핵이 강력히 의심되는 환자가 마스크 없이 개방된 외래 처치실에 있습니다! 지금 바로 격리 트리아지를 진행할 수 있습니다."}
        </div>
        ${!api.isMissionDone("m-tb") ? `
          <div style="text-align:right;">
            <button id="s2-go-airborne" class="primary-btn">보호구(PPE) · 격리 트리아지 즉시 실행 →</button>
          </div>
        ` : ""}
      `;
      body.querySelector("#s2-go-airborne")?.addEventListener("click", () => {
        openAirborneModal(api);
      });
    });
  }

  function openAirborneModal(api) {
    api.setObservation("출입문 격리 안내판과 벽면 보호구(수술용 마스크·N95·장갑) 스테이션에서 호흡기 트리아지를 진행합니다.");
    api.openModal("AIRBORNE PRECAUTIONS TRIAGE", "활동성 결핵 의심 환자 트리아지 & 공기주의 설정", (body) => {
      if (api.isMissionDone("m-tb")) {
        body.innerHTML = `
          <div class="feedback-box safe">
            <strong>✓ 결핵 공기주의 트리아지 완료 (승인 코드 1st 자리: 9)</strong><br/>
            환자에게 <strong>수술용 마스크</strong>를 착용시켜 음압격리실(AIIR)로 이동하고, 의료진 <strong>N95 밀착 점검(Seal Check)</strong> 및 <strong>제2급 법정감염병 24시간 내 신고</strong> 절차를 완료했습니다.
          </div>
        `;
        return;
      }

      const emrChecked = api.getFlag("emrChecked");
      const isDoc = api.isDoctorTrack();
      let step = api.getFlag("tbStep1Done") ? 2 : 1;

      function render() {
        if (step === 1) {
          body.innerHTML = `
            ${!emrChecked ? `<div class="feedback-box info">참고: 오른쪽 <strong>EMR 모니터</strong>의 흉부 X선 긴급 판독 결과를 먼저 확인하면 정확한 진단을 파악할 수 있습니다.</div>` : ""}
            <div class="action-section">
              <h4>Step 1/2 · 즉각 발생원 통제 및 격리실·보호구 선택</h4>
              <p>흉부 X선 우상엽 공동성 병변 및 3주 이상 기침·객혈로 <strong>활동성 폐결핵</strong>이 강력히 의심되는 환자가 일반 처치실에 있습니다. 가장 올바른 즉각 트리아지 조치는?</p>
              <div class="choice-list" id="s2-tb1-choices">
                <button class="choice-btn" data-ans="wrong1">1. 환자에게 배기 밸브가 있는 N95 마스크를 착용시켜 일반 1인실로 옮기고, 의료진은 수술용 마스크와 페이스실드를 착용한다.</button>
                <button class="choice-btn" data-ans="wrong2">2. 환자에게 수술용 마스크를 착용시켜 창문이 열린 일반 격리실로 이동하고, 의료진은 비말주의 기준에 따라 수술용 마스크를 착용한다.</button>
                <button class="choice-btn" data-ans="correct">3. 환자에게 수술용 마스크를 씌워 음압격리실(AIIR, ≥12 ACH)로 옮기고, 의료진은 밀착 점검한 N95 호흡기 보호구를 착용한다.</button>
                <button class="choice-btn" data-ans="wrong3">4. AFB 객담 도말 결과가 확정되기 전까지 환자와 1m 이상 거리를 유지하고, 의료진만 N95를 착용한 채 처치실 진료를 마무리한다.</button>
              </div>
              <div id="s2-tb1-fb" style="margin-top:10px;"></div>
            </div>
          `;
          body.querySelectorAll("#s2-tb1-choices .choice-btn").forEach((btn) => {
            btn.addEventListener("click", () => {
              if (btn.dataset.ans === "correct") {
                api.setFlag("tbStep1Done", true);
                step = 2;
                render();
              } else {
                btn.classList.add("wrong");
                api.penalize(15, "활동성 폐결핵 의심 환자 공기주의 트리아지·보호구 선택 오류");
                body.querySelector("#s2-tb1-fb").innerHTML = `
                  <div class="feedback-box danger">
                    <strong>공기 전파 위험!</strong> 결핵균(M. tuberculosis)은 5μm 이하 비말핵으로 공기를 통해 원거리 전파됩니다. <strong>환자는 밸브 없는 수술용 마스크</strong>(발생원 통제), <strong>의료진은 N95 밀착 착용</strong>, 환경은 <strong>음압격리실(AIIR)</strong> 즉시 격리가 원칙입니다.
                  </div>
                `;
              }
            });
          });
          return;
        }

        if (step === 2) {
          body.innerHTML = `
            <div class="feedback-box safe">✓ Step 1/${isDoc ? "3" : "2"} 완료: 환자 수술용 마스크 착용 · 음압격리실(AIIR) 이동 · 의료진 N95 밀착 점검 설정</div>
            <div class="action-section">
              <h4>Step 2/${isDoc ? "3" : "2"} · 공기주의 환경 관리 및 법정감염병 신고 기준</h4>
              <p>환자를 음압격리실로 이동한 직후, 외래 처치실 204호 공간 관리와 질병관리청(KDCA) 결핵 법정신고 원칙으로 가장 옳은 것은?</p>
              <div class="choice-list" id="s2-tb2-choices">
                <button class="choice-btn" data-ans="correct">1. 격리실 문을 상시 닫고 처치실은 환기 횟수(ACH)에 따른 충분한 공기 정화 후 사용하며, 결핵(제2급)은 24시간 내 신고한다.</button>
                <button class="choice-btn" data-ans="wrong1">2. 격리실 문을 닫아두고 처치실 표면을 알코올로 소독한 뒤 5분 환기 후 다음 환자를 받으며, 결핵(제3급)은 72시간 내 신고한다.</button>
                <button class="choice-btn" data-ans="wrong2">3. 처치실 창문을 열어 10분간 자연 환기한 뒤 다음 진료를 재개하고, AFB 배양 최종 양성 확인 시 7일 이내에 보건소 신고한다.</button>
              </div>
              <div id="s2-tb2-fb" style="margin-top:10px;"></div>
            </div>
          `;
          body.querySelectorAll("#s2-tb2-choices .choice-btn").forEach((btn) => {
            btn.addEventListener("click", () => {
              if (btn.dataset.ans === "correct") {
                if (isDoc) {
                  step = 3;
                  render();
                  return;
                }
                btn.classList.add("correct");
                body.querySelectorAll("#s2-tb2-choices .choice-btn").forEach((b) => (b.disabled = true));
                body.querySelector("#s2-tb2-fb").innerHTML = `
                  <div class="feedback-box safe">
                    <strong>완벽한 결핵 공기주의 트리아지입니다!</strong><br/>
                    • <strong>환자 수술용 마스크 → 음압격리실(AIIR, 문 상시 닫힘) → 의료진 N95 밀착 점검 → 처치실 충분한 공기 정화 &amp; 제2급 결핵 24시간 내 신고</strong>가 핵심 번들입니다.<br/>
                    • 의료진 필수 호흡기 보호구 <strong>N95</strong>의 핵심 숫자에서 첫 번째 승인 코드 <strong>[ 9 ]</strong>가 도출되었습니다!
                  </div>
                `;
                api.completeMission(
                  "m-tb",
                  0,
                  "9",
                  "✓ 미션 완료 [결핵 공기주의 트리아지] — 승인 코드 1st 자리 '9' 확보!"
                );
              } else {
                btn.classList.add("wrong");
                api.penalize(10, "공기주의 환기 정화 또는 제2급 법정감염병 신고 기한 위반");
                body.querySelector("#s2-tb2-fb").innerHTML = `
                  <div class="feedback-box danger">
                    공기주의 환자가 머문 공간은 시간당 환기 횟수(ACH)에 따른 충분한 공기 정화 시간이 필요하며, 결핵은 <strong>제2급 법정감염병(24시간 이내 신고)</strong>입니다.
                  </div>
                `;
              }
            });
          });
          return;
        }

        if (step === 3) {
          body.innerHTML = `
            <div class="feedback-box safe">✓ Step 2/3 완료: 공기주의 환경 정화 및 제2급 결핵 24시간 신고 확인</div>
            <div class="action-section">
              <h4>Step 3/3 · 활동성 폐결핵 의심 환자 초기 진단 검사 처방 <span class="md-track-badge">의사 심화 문항</span></h4>
              <p>음압격리실로 이동한 박정훈 환자(우상엽 공동성 병변)에서 활동성 폐결핵 확진 및 다제내성(MDR-TB) 신속 감별을 위한 가장 표준적인 초기 진단 처방은?</p>
              <div class="choice-list" id="s2-tb-md-choices">
                <button class="choice-btn" data-ans="correct">1. 객담 AFB 도말·배양 3회와 핵산증폭검사(Xpert MTB/RIF)를 함께 처방해 결핵균과 리팜핀 내성을 신속 확인한다.</button>
                <button class="choice-btn" data-ans="wrong1">2. 혈액 IGRA(인터페론감마 분비검사)와 투베르쿨린 피부반응검사(TST)만으로 활동성 결핵을 확진하고 항결핵제를 시작한다.</button>
                <button class="choice-btn" data-ans="wrong2">3. 흉부 CT만 추가 촬영하고, 객담 AFB 배양은 6주 이상 걸리므로 생략한 채 경험적 광범위 항생제(Levofloxacin)를 먼저 투여한다.</button>
              </div>
              <div id="s2-tb-md-fb" style="margin-top:10px;"></div>
            </div>
          `;
          body.querySelectorAll("#s2-tb-md-choices .choice-btn").forEach((btn) => {
            btn.addEventListener("click", () => {
              if (btn.dataset.ans === "correct") {
                btn.classList.add("correct");
                body.querySelectorAll("#s2-tb-md-choices .choice-btn").forEach((b) => (b.disabled = true));
                body.querySelector("#s2-tb-md-fb").innerHTML = `
                  <div class="feedback-box safe">
                    <strong>정확한 호흡기내과 진단 처방입니다!</strong><br/>
                    • IGRA/TST는 잠복결핵 검사로 활동성 폐결핵을 확진할 수 없으며, <strong>객담 AFB 도말·배양 + Xpert MTB/RIF</strong>로 결핵균 및 리팜핀 내성을 신속히 확인해야 합니다(퀴놀론 단독 선투여는 결핵 진단 지연 및 내성 유발!).<br/>
                    • 의료진 필수 호흡기 보호구 <strong>N95</strong>의 핵심 숫자에서 첫 번째 승인 코드 <strong>[ 9 ]</strong>가 도출되었습니다!
                  </div>
                `;
                api.completeMission(
                  "m-tb",
                  0,
                  "9",
                  "✓ 미션 완료 [결핵 공기주의 · 진단 처방] — 승인 코드 1st 자리 '9' 확보!"
                );
              } else {
                btn.classList.add("wrong");
                api.penalize(15, "활동성 폐결핵 초기 진단 처방 오류 (IGRA 오용 또는 퀴놀론 단독 선투여)");
                body.querySelector("#s2-tb-md-fb").innerHTML = `
                  <div class="feedback-box danger">
                    IGRA/TST는 잠복결핵 선별용이며, 폐결핵 의심 환자에서 Fluoroquinolone 단독 선투여는 일시적 호전으로 진단을 지연시키고 약제 내성을 유발합니다. AFB 도말·배양과 Xpert MTB/RIF를 병행해야 합니다.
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

  function openSpecimenModal(api) {
    api.setObservation("처치 카트 위 채혈 튜브 2개와 바코드 스티커를 확대 점검 중입니다. 튜브에 환자 라벨이 전혀 붙어 있지 않습니다!");
    api.openModal("PATIENT SAFETY · IPSG 1 SPECIMEN", "채혈 검체 라벨링 안전 점검 (Wrong Blood in Tube 차단)", (body) => {
      if (api.isMissionDone("m-specimen")) {
        body.innerHTML = `
          <div class="feedback-box safe">
            <strong>✓ 검체 라벨링 안전 조치 완료 (승인 코드 2nd 자리: 2)</strong><br/>
            환자 곁에서 분리된 미라벨(Unlabeled) 검체를 즉시 폐기하고, <strong>최소 2가지 독립 지표(성명+등록번호/생년월일)</strong>를 환자 바로 앞에서 확인 후 재채혈·즉시 부착 원칙을 적용했습니다.
          </div>
        `;
        return;
      }

      body.innerHTML = `
        <div class="clinical-photo-card">
          <img src="assets/images/stage2-tubes-closeup.jpg" alt="미라벨 혈액 튜브 2개와 분리된 바코드 스티커 클로즈업" />
          <div class="clinical-photo-caption">
            <div>
              <strong>현장 관찰:</strong> 혈액이 담긴 EDTA·SST 튜브 2개에 <strong>라벨 미부착(Unlabeled)</strong> · 옆에 <strong>서로 다른 2명의 바코드 스티커</strong>가 분리되어 놓임
            </div>
          </div>
        </div>
        <div class="clinical-doc">
          <div class="clinical-doc-header">
            <h4>카트 위에 출력되어 놓인 바코드 라벨 2종</h4>
            <span class="critical-stamp" style="background:#f59e0b; color:#1e293b;">SIMILAR NAME ALERT</span>
          </div>
          <div class="doc-grid">
            <div class="doc-field"><label>스티커 A</label><strong>박정훈 (M/54) · MRN: 25-114208</strong></div>
            <div class="doc-field"><label>스티커 B</label><strong>박정현 (M/54) · MRN: 25-114280</strong></div>
          </div>
        </div>
        <div class="action-section">
          <h4>임상 판단: 이 미라벨(Unlabeled) 혈액 튜브 2개를 어떻게 처리하시겠습니까?</h4>
          <p>JCI IPSG 1 및 4주기 급성기병원 인증기준 1.1(정확한 환자 확인 · 검체 라벨링 원칙)에 따라 가장 안전한 조치를 선택하십시오.</p>
          <div class="choice-list" id="s2-spec-choices">
            <button class="choice-btn" data-ans="wrong1">1. 박정현 환자는 10분 전 귀가했으므로 현재 처치실에 대기 중인 박정훈 환자의 바코드를 부착하고 비고란에 사후 부착을 기록한다.</button>
            <button class="choice-btn" data-ans="wrong2">2. 이전 채혈 담당 간호사에게 즉시 유선 확인을 받아 채혈 순서를 대조한 뒤, 2인 서명하에 해당 환자의 바코드 라벨을 부착해 이송한다.</button>
            <button class="choice-btn" data-ans="wrong3">3. 재채혈로 인한 환자 불편을 줄이기 위해 튜브 2개를 임시 보관한 뒤, 두 환자의 이전 검사치(Hb·Cr)와 비교해 신원을 확인한다.</button>
            <button class="choice-btn" data-ans="correct">4. 식별을 확신할 수 없는 미라벨 검체는 즉시 폐기하고, 환자 앞에서 2가지 독립 지표를 재확인해 재채혈 후 즉시 라벨을 부착한다.</button>
          </div>
          <div id="s2-spec-fb" style="margin-top:10px;"></div>
        </div>
      `;

      body.querySelectorAll("#s2-spec-choices .choice-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          if (btn.dataset.ans === "correct") {
            btn.classList.add("correct");
            body.querySelectorAll("#s2-spec-choices .choice-btn").forEach((b) => (b.disabled = true));
            body.querySelector("#s2-spec-fb").innerHTML = `
              <div class="feedback-box safe">
                <strong>정확한 환자안전 판단입니다!</strong><br/>
                • 검체 라벨은 반드시 <strong>채혈 직후 환자 바로 앞에서 2가지 독립 지표(성명+등록번호/생년월일)</strong>를 대조해 즉시 부착해야 합니다.<br/>
                • 미라벨 검체를 추정하여 라벨링하면 고칼륨혈증·수혈·암 진단 등이 뒤바뀌는 치명적 적신호사건(Wrong Blood in Tube)을 초래합니다.<br/>
                • 필수 환자 확인 독립 지표 수(<strong>2가지</strong>)에서 두 번째 승인 코드 숫자 <strong>[ 2 ]</strong>가 도출되었습니다!
              </div>
            `;
            api.completeMission(
              "m-specimen",
              1,
              "2",
              "✓ 미션 완료 [IPSG 1 검체 라벨링] — 승인 코드 2nd 자리 '2' 확보!"
            );
          } else {
            btn.classList.add("wrong");
            api.penalize(15, "미라벨 검체 추정 라벨링 시도 (IPSG 1 환자·검체 확인 위반)");
            body.querySelector("#s2-spec-fb").innerHTML = `
              <div class="feedback-box danger">
                <strong>치명적 검체 오류(Wrong Blood in Tube) 위험!</strong> 기억이나 추정으로 라벨을 붙이면 두 환자의 검사 결과가 뒤바뀌어 엉뚱한 치료가 이루어집니다. 미라벨 검체는 예외 없이 폐기 후 2지표 재확인하여 재채혈해야 합니다.
              </div>
            `;
          }
        });
      });
    });
  }

  function openClipboardModal(api) {
    api.setFlag("clipboardChecked", true);
    api.setObservation("외래 처치실 사고 메모를 확인했습니다: 10분 전 신규 간호사가 HBsAg 양성 환자 채혈침(노출된 Butterfly needle)에 손가락 자상(NSI)을 입었습니다!");
    api.addClue(
      "s2-clue-nsi",
      "INCIDENT: 신규 간호사 주사침 자상(NSI) 발생",
      "17:30경 처치 트레이의 노출된 채혈침 정리 중 손가락 자상 발생. 노출원 환자: HBsAg(+), Anti-HCV(-), HIV(-). 피노출자: Anti-HBs 역가 미확인."
    );

    api.openModal("CLINIC INCIDENT LOG", "외래 처치실 긴급 안전 보고 메모 — 주사침 자상(NSI)", (body) => {
      body.innerHTML = `
        <div class="clinical-doc">
          <div class="clinical-doc-header">
            <h4>BLOODBORNE PATHOGEN EXPOSURE NOTE (NSI)</h4>
            <span class="critical-stamp">NEEDLESTICK INJURY · 즉시 조치</span>
          </div>
          <div class="doc-grid">
            <div class="doc-field"><label>발생 시각 / 장소</label><strong>17:30 (10분 전) · 외래 처치실 204호</strong></div>
            <div class="doc-field"><label>사고 경위</label><strong>트레이 거즈 위에 방치된 노출 채혈침(Butterfly needle) 정리 중 좌측 검지 자상</strong></div>
            <div class="doc-field"><label>노출원(Source) 혈청 상태</label><strong style="color:#dc2626;">HBsAg POSITIVE (+) · Anti-HCV (-) · HIV Ag/Ab (-)</strong></div>
            <div class="doc-field"><label>피노출자(신규 간호사)</label><strong>B형간염 항체(Anti-HBs) 역가 미확인 · 상처 처리 대기 중</strong></div>
          </div>
        </div>
        <div class="feedback-box info">
          <strong>임상 추리:</strong> 처치 카트 오른쪽 <strong>주사 트레이(바이알·주사기·폐기물통)</strong>에서 안전한 주사실무 위반과 함께 이 주사침 자상(NSI)에 대한 정확한 즉각 대응 및 노출 후 예방요법(PEP)을 결정해야 합니다.
        </div>
      `;
    });
  }

  function openInjectionModal(api) {
    api.setObservation("처치 카트 오른쪽 주사 준비 트레이(다회용/단회용 바이알·노출된 채혈침·폐기물통)를 점검 중입니다.");
    api.openModal("SAFE INJECTION & NSI PROTOCOL", "CDC 안전한 주사실무(One & Only) & 주사침 자상(NSI) 대응", (body) => {
      if (api.isMissionDone("m-injection")) {
        body.innerHTML = `
          <div class="feedback-box safe">
            <strong>✓ 안전한 주사실무 &amp; NSI 대응 완료 (승인 코드 3rd 자리: 1)</strong><br/>
            WHO Moment 2 손위생 후 <strong>1환자-1주사기-1바늘</strong> 원칙에 따라 오염·잔여 바이알을 폐기하고, NSI 발생 시 <strong>흐르는 물·비누 세척(강제 압박 금지) 및 즉시 보고·PEP 평가</strong>를 완료했습니다.
          </div>
        `;
        return;
      }

      const hhDone = api.getFlag("handHygieneDone");
      let step = !hhDone ? 0 : api.getFlag("injectionStep1Done") ? 2 : 1;

      function render() {
        const photoHtml = `
          <div class="clinical-photo-card">
            <img src="assets/images/stage2-vials-closeup.jpg" alt="오염된 다회용 바이알, 잔여 단회용 바이알, 노출된 채혈침 클로즈업" />
            <div class="clinical-photo-caption">
              <div>
                <strong>현장 소견:</strong> 다회용 바이알 고무마개에 <strong>주사침 꽂아둠</strong> · 잔여 단회용 바이알 방치 · 거즈 위 <strong>노출된 사용 채혈침</strong>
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
              <h4>무균 주사 구역 접근 전 확인</h4>
              <p>주사 준비 트레이의 바이알과 무균 물품을 다루기 전에 어떻게 진행하시겠습니까?</p>
              <div class="choice-list">
                <button class="choice-btn" id="s2-inj-touch">1. 비멸균 니트릴 장갑을 먼저 착용하면 교차오염을 막을 수 있으므로 바로 주사 트레이의 바이알을 점검한다.</button>
                <button class="choice-btn" id="s2-inj-abhr">2. 창을 닫고 왼쪽 벽면 알코올 손소독제로 손위생을 먼저 수행한 뒤 돌아와 트레이를 점검한다.</button>
              </div>
              <div id="s2-inj-fb0" style="margin-top:10px;"></div>
            </div>
          `;
          body.querySelector("#s2-inj-touch").addEventListener("click", () => {
            api.penalize(10, "WHO 손위생 Moment 2 (청결/무균 처치 전) 미수행 상태로 주사 트레이 접촉");
            body.querySelector("#s2-inj-fb0").innerHTML = `
              <div class="feedback-box danger">
                <strong>WHO 손위생 Moment 2 위반!</strong><br/>
                주사 준비 및 무균 처치 구역에 접근하기 전에는 반드시 <strong>알코올 손소독제(ABHR)</strong>로 20~30초 손위생을 먼저 수행해야 합니다. 왼쪽 벽면의 <strong>손소독제</strong>를 클릭한 뒤 돌아오십시오.
              </div>
            `;
          });
          body.querySelector("#s2-inj-abhr").addEventListener("click", () => {
            api.closeModal();
            api.setObservation("좋습니다! 왼쪽 벽면의 알코올 손소독제(ABHR)를 클릭해 손위생을 먼저 수행하십시오.");
          });
          return;
        }

        if (step === 1) {
          body.innerHTML = `
            ${photoHtml}
            <div class="action-section">
              <h4>Step 1/2 · CDC 안전한 주사실무 번들 (One &amp; Only Campaign)</h4>
              <p>다회용 바이알 고무마개에 주사침이 꽂혀 있고, 옆에는 다른 환자에게 쓰고 남은 단회용 바이알(Single-dose vial)이 놓여 있습니다. 올바른 감염관리 조치는?</p>
              <div class="choice-list" id="s2-inj1-choices">
                <button class="choice-btn" data-ans="wrong1">1. 다회용 바이알에 꽂힌 주사침은 새것으로 교체해 계속 사용하고, 잔여 단회용 바이알은 개봉 1시간 이내이므로 다음 환자에게 투여한다.</button>
                <button class="choice-btn" data-ans="correct">2. 바늘이 꽂힌 다회용 바이알과 잔여 단회용 바이알을 모두 즉시 폐기하고, 1환자-1주사기-1바늘 원칙으로 새 바이알을 사용한다.</button>
                <button class="choice-btn" data-ans="wrong2">3. 단회용 바이알은 즉시 폐기하되, 다회용 바이알은 꽂혀 있던 바늘을 제거하고 고무마개를 70% 알코올로 15초 소독한 뒤 재사용한다.</button>
              </div>
              <div id="s2-inj1-fb" style="margin-top:10px;"></div>
            </div>
          `;
          body.querySelectorAll("#s2-inj1-choices .choice-btn").forEach((btn) => {
            btn.addEventListener("click", () => {
              if (btn.dataset.ans === "correct") {
                api.setFlag("injectionStep1Done", true);
                step = 2;
                render();
              } else {
                btn.classList.add("wrong");
                api.penalize(15, "CDC 안전한 주사실무(One & Only) 위반 — 주사제 교차오염 위험");
                body.querySelector("#s2-inj1-fb").innerHTML = `
                  <div class="feedback-box danger">
                    <strong>혈액매개감염·집단감염 위험!</strong> 바이알에 바늘을 꽂아두거나, 바늘만 교체하고 주사기를 재사용하거나, 단회용 바이알을 타 환자에게 나누어 쓰는 행위는 C형간염·세균성 패혈증 원내 유행의 대표적 원인입니다.
                  </div>
                `;
              }
            });
          });
          return;
        }

        if (step === 2) {
          const clipChecked = api.getFlag("clipboardChecked");
          body.innerHTML = `
            ${photoHtml}
            <div class="feedback-box safe">✓ Step 1/2 완료: 오염·잔여 바이알 즉시 폐기 및 '1환자-1주사기-1바늘' 원칙 확인</div>
            ${!clipChecked ? `<div class="feedback-box info">참고: 오른쪽 데스크의 <strong>사고 보고서 클립보드</strong>를 확인하면 방금 발생한 자상(NSI) 사고의 노출원(HBsAg 양성) 정보를 볼 수 있습니다.</div>` : ""}
            <div class="action-section">
              <h4>Step 2/2 · 주사침 자상(NSI) 노출 후 즉각 대응 및 PEP 원칙</h4>
              <p>트레이 위 노출된 채혈침(<strong>HBsAg 양성 환자</strong> 혈액 노출)에 신규 간호사가 손가락 자상을 입었습니다. 가장 올바른 즉각 대응 절차는?</p>
              <div class="choice-list" id="s2-inj2-choices">
                <button class="choice-btn" data-ans="wrong1">1. 상처 부위를 강하게 짜내어 오염 혈액을 배출한 뒤 포비돈으로 소독하고, 즉시 감염관리실에 보고하여 HBIG·백신 투여를 평가한다.</button>
                <button class="choice-btn" data-ans="wrong2">2. 흐르는 물과 비누로 충분히 세척한 뒤 외래 마감 후 퇴근 전에 보고서를 제출하고, 다음 날 오전 직원건강검진에서 항체 검사를 받는다.</button>
                <button class="choice-btn" data-ans="correct">3. 상처를 짜지 말고 흐르는 물과 비누로 세척한 뒤 즉시 보고하여 혈액검사(Anti-HBs)와 HBIG·백신 등 PEP를 신속 개시한다.</button>
              </div>
              <div id="s2-inj2-fb" style="margin-top:10px;"></div>
            </div>
          `;
          body.querySelectorAll("#s2-inj2-choices .choice-btn").forEach((btn) => {
            btn.addEventListener("click", () => {
              if (btn.dataset.ans === "correct") {
                btn.classList.add("correct");
                body.querySelectorAll("#s2-inj2-choices .choice-btn").forEach((b) => (b.disabled = true));
                body.querySelector("#s2-inj2-fb").innerHTML = `
                  <div class="feedback-box safe">
                    <strong>완벽한 안전 주사 및 NSI 대응입니다!</strong><br/>
                    • 자상 부위를 억지로 짜내면 미세 조직 손상으로 바이러스 침투가 촉진될 수 있어 <strong>흐르는 물과 비누 세척 → 즉시 보고 → PEP(HBV: HBIG/백신 조기 투여, HIV 의심 시 2시간~최대 72시간 내)</strong>가 표준입니다.<br/>
                    • CDC One &amp; Only 원칙(<strong>1</strong>환자-<strong>1</strong>주사기-<strong>1</strong>바늘)에서 세 번째 승인 코드 숫자 <strong>[ 1 ]</strong>이 도출되었습니다!
                  </div>
                `;
                api.completeMission(
                  "m-injection",
                  2,
                  "1",
                  "✓ 미션 완료 [안전한 주사 & NSI 대응] — 승인 코드 3rd 자리 '1' 확보!"
                );
              } else {
                btn.classList.add("wrong");
                api.penalize(15, "주사침 자상(NSI) 응급처치 및 PEP 보고 지연");
                body.querySelector("#s2-inj2-fb").innerHTML = `
                  <div class="feedback-box danger">
                    <strong>부적절한 NSI 대응!</strong> 상처를 억지로 짜내거나 부식성 소독제로 문지르지 말고, <strong>흐르는 물과 비누로 충분히 세척 후 즉시 보고</strong>하여 골든타임 내 PEP(노출 후 예방요법)를 받아야 합니다.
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

  function openPhoneModal(api) {
    api.setObservation("외래 처치실 전화기에 진단검사의학과 중요검사결과(Critical Value) 및 담당의 긴급 전화처방이 수신되었습니다.");
    api.addClue(
      "s2-clue-critical",
      "CRITICAL VALUE & 전화처방: 박정훈 (#25-114208)",
      "혈청 K+ 6.4 mEq/L (고칼륨혈증 Critical Value) · 담당의 응급 전화처방: Regular Insulin 10 Units + 50% Dextrose 50mL IV mix"
    );

    api.openModal("IPSG 2 · VERBAL ORDER & SBAR", "원내 전화 수신 — 중요검사결과(Critical Value) & 구두처방", (body) => {
      if (api.isMissionDone("m-readback")) {
        body.innerHTML = `
          <div class="feedback-box safe">
            <strong>✓ 구두처방 Read-back 및 SBAR 인계 완료 (승인 코드 4th 자리: 4)</strong><br/>
            K+ 6.4 Critical Value 및 <strong>Regular Insulin 10 Units</strong>(금지 약어 'U' 회피) 전화처방에 대해 Write-down·Read-back과 2인 이중확인, 4단계 SBAR 인계를 완료했습니다.
          </div>
        `;
        return;
      }

      const isDoc = api.isDoctorTrack();
      let step = api.getFlag("phoneStep1Done") ? 2 : 1;

      function render() {
        const callDoc = `
          <div class="clinical-doc">
            <div class="clinical-doc-header">
              <h4>INCOMING CLINICAL CALL — 진단검사의학과 &amp; 내과 담당의</h4>
              <span class="critical-stamp">CRITICAL VALUE · K+ 6.4 mEq/L</span>
            </div>
            <div class="doc-grid">
              <div class="doc-field"><label>환자 성명 / MRN</label><strong>박정훈 (M/54) / 25-114208</strong></div>
              <div class="doc-field"><label>중요검사결과 (오전 채혈분)</label><strong style="color:#dc2626;">Serum Potassium (K+) = 6.4 mEq/L (참고치 3.5~5.0)</strong></div>
            </div>
            <div class="allergy-banner" style="background:#fffbeb; border-color:#f59e0b; color:#92400e;">
              📞 내과 담당의 응급 전화처방: "제가 지금 시술 중이라 처방 입력이 10분 늦어집니다. 박정훈 환자 고칼륨혈증 응급처치로 <strong>Regular Insulin 10 Units + 50% Dextrose 50mL IV</strong> 준비하고, 응급실 음압격리구역으로 즉시 인계해 주세요!"
            </div>
          </div>
        `;

        if (step === 1) {
          body.innerHTML = `
            ${callDoc}
            <div class="action-section">
              <h4>Step 1/2 · IPSG 2 구두·전화처방 Read-back &amp; IPSG 3 고위험의약품 안전</h4>
              <p>응급 전화처방을 안전하게 수용하고 기록하기 위한 가장 올바른 절차는 무엇입니까?</p>
              <div class="choice-list" id="s2-ph1-choices">
                <button class="choice-btn" data-ans="wrong1">1. 처방 내용을 받아적은 뒤 '박정훈 환자 RI 10U + 50% DW 50mL IV'로 복창 확인하고, 응급 상황이므로 단독 확인 후 즉시 투여한다.</button>
                <button class="choice-btn" data-ans="correct">2. 처방을 받아적고 2지표와 함께 'Regular Insulin 10 Units + 50% DW 50mL IV'로 되읽어 확인 후 2인 이중확인·서명을 확보한다.</button>
                <button class="choice-btn" data-ans="wrong2">3. 고칼륨혈증 응급처치 지연을 막기 위해 처방을 구두로만 복창 확인하고, 투여 완료 후 담당의에게 전산 처방 입력을 요청하며 10U로 기록한다.</button>
              </div>
              <div id="s2-ph1-fb" style="margin-top:10px;"></div>
            </div>
          `;
          body.querySelectorAll("#s2-ph1-choices .choice-btn").forEach((btn) => {
            btn.addEventListener("click", () => {
              if (btn.dataset.ans === "correct") {
                api.setFlag("phoneStep1Done", true);
                step = 2;
                render();
              } else {
                btn.classList.add("wrong");
                api.penalize(15, "구두처방 Read-back 누락 또는 인슐린 금지 약어(U) 사용 위험");
                body.querySelector("#s2-ph1-fb").innerHTML = `
                  <div class="feedback-box danger">
                    <strong>투약 오류 위험!</strong> 구두·전화처방은 반드시 <strong>Write-down → Read-back</strong>을 거쳐야 하며, 인슐린에 약어 <strong>'10U'</strong>를 사용하면 숫자 '0'과 혼동되어 <strong>100단위(10배 과량)</strong>로 오독될 수 있어 반드시 <strong>'Units(단위)'</strong>로 완전 표기하고 2인 이중확인을 해야 합니다.
                  </div>
                `;
              }
            });
          });
          return;
        }

        if (step === 2) {
          body.innerHTML = `
            ${callDoc}
            <div class="feedback-box safe">✓ Step 1/${isDoc ? "3" : "2"} 완료: Write-down &amp; Read-back('Regular Insulin 10 Units') · 2인 이중확인 · 전산 서명 절차 확인</div>
            <div class="action-section">
              <h4>Step 2/${isDoc ? "3" : "2"} · 응급실 음압격리구역 구조화 SBAR(4단계) 인계</h4>
              <p>박정훈 환자를 응급실 음압격리구역으로 이송하며 인계할 때, SBAR 4단계(Situation-Background-Assessment-Recommendation) 원칙에 가장 부합하는 보고는?</p>
              <div class="choice-list" id="s2-ph2-choices">
                <button class="choice-btn" data-ans="correct">1. "[S] 외래 204호 박정훈(#25-114208) 결핵 의심·고칼륨혈증(K+ 6.4)으로 음압구역 이송합니다. [B] 54세 CKD 3기, CXR 우상엽 공동 병변, 미라벨 검체는 폐기했습니다. [A] 공기전파·부정맥 고위험입니다. [R] 음압격리·수술용 마스크 유지, Read-back 완료된 Regular Insulin 10 Units+50% DW 투여 및 2지표 재채혈·제2급 신고 연계 부탁드립니다."</button>
                <button class="choice-btn" data-ans="wrong1">2. "[S] 외래 204호 박정훈 환자 결핵 의심과 고칼륨혈증(K+ 6.4)으로 응급실 이송합니다. [B] 54세 CKD 3기, 3주 기침·객혈·CXR 공동 병변 확인되었고 채혈 튜브 2개를 함께 보냅니다. [A] 비말전파·고칼륨혈증 위험 상태입니다. [R] 비말주의 1인실 배정, 구두처방 RI 10U + 50% DW 투여 및 동봉된 튜브에 바코드 부착 후 검사 진행 부탁드립니다."</button>
                <button class="choice-btn" data-ans="wrong2">3. "[S] 외래 204호 박정훈(#25-114208) 활동성 결핵 의심 및 K+ 6.4로 응급실 이송합니다. [B] 54세 CKD 3기, 우상엽 공동 병변 확인, 미라벨 검체는 폐기 조치했습니다. [A] 공기전파 및 고칼륨혈증 부정맥 고위험 상태입니다. [R] 환자에게 밸브형 N95 착용 유지, 일반 처치구역 우선 배정 후 인슐린 단독 정주 및 배양 확정 시 결핵 신고 진행 부탁드립니다."</button>
              </div>
              <div id="s2-ph2-fb" style="margin-top:10px;"></div>
            </div>
          `;
          body.querySelectorAll("#s2-ph2-choices .choice-btn").forEach((btn) => {
            btn.addEventListener("click", () => {
              if (btn.dataset.ans === "correct") {
                if (isDoc) {
                  step = 3;
                  render();
                  return;
                }
                btn.classList.add("correct");
                body.querySelectorAll("#s2-ph2-choices .choice-btn").forEach((b) => (b.disabled = true));
                body.querySelector("#s2-ph2-fb").innerHTML = `
                  <div class="feedback-box safe">
                    <strong>완벽한 IPSG 2 의사소통 및 SBAR 인계입니다!</strong><br/>
                    • 환자 2지표, 공기주의 격리 필요성, Critical Value(K+ 6.4)와 Read-back 완료 처방, 미라벨 검체 재채혈 요청이 누락 없이 전달되었습니다.<br/>
                    • 구조화 임상 의사소통 도구 <strong>SBAR 4단계</strong>에서 네 번째 승인 코드 숫자 <strong>[ 4 ]</strong>가 도출되었습니다!
                  </div>
                `;
                api.completeMission(
                  "m-readback",
                  3,
                  "4",
                  "✓ 미션 완료 [IPSG 2 Read-back & SBAR] — 승인 코드 4th 자리 '4' 확보!"
                );
              } else {
                btn.classList.add("wrong");
                api.penalize(10, "불명확한 부서 간 인수인계 (IPSG 2 SBAR 원칙 미충족)");
                body.querySelector("#s2-ph2-fb").innerHTML = `
                  <div class="feedback-box danger">
                    환자 2지표(성명+MRN), 공기주의 격리 여부, Critical Value 수치 및 구체적 권고(R)가 빠진 인계는 부서 이동 중 치명적 격리 누락과 치료 지연으로 이어집니다.
                  </div>
                `;
              }
            });
          });
          return;
        }

        if (step === 3) {
          body.innerHTML = `
            ${callDoc}
            <div class="feedback-box safe">✓ Step 2/3 완료: 응급실 음압격리구역 SBAR 4단계 인계 완료</div>
            <div class="action-section">
              <h4>Step 3/3 · 중증 고칼륨혈증 응급 약물 기전 <span class="md-track-badge">의사 심화 문항</span></h4>
              <p>박정훈 환자(K+ 6.4 mEq/L, CKD 3기)의 12유도 심전도에서 뾰족한 T파(Peaked T)와 QRS 연장이 관찰됩니다. 치명적 심정지를 막기 위해 가장 먼저 투여할 1차 약제와 기전은?</p>
              <div class="choice-list" id="s2-md-choices">
                <button class="choice-btn" data-ans="wrong1">1. 경구 양이온교환수지(Sodium polystyrene sulfonate)를 즉시 투여해 위장관 칼륨 배설을 5분 이내에 유도한다.</button>
                <button class="choice-btn" data-ans="wrong2">2. Furosemide 40 mg IV를 단독 정주해 신장 칼륨 배설을 촉진하며, 칼슘 제제는 혈청 칼륨을 낮추지 않으므로 보류한다.</button>
                <button class="choice-btn" data-ans="correct">3. 10% Calcium gluconate를 즉시 정주해 심근 세포막 전위를 안정화하고, 인슐린·포도당으로 세포 내 이동을 병행한다.</button>
              </div>
              <div id="s2-md-fb" style="margin-top:10px;"></div>
            </div>
          `;
          body.querySelectorAll("#s2-md-choices .choice-btn").forEach((btn) => {
            btn.addEventListener("click", () => {
              if (btn.dataset.ans === "correct") {
                btn.classList.add("correct");
                body.querySelectorAll("#s2-md-choices .choice-btn").forEach((b) => (b.disabled = true));
                body.querySelector("#s2-md-fb").innerHTML = `
                  <div class="feedback-box safe">
                    <strong>정확한 응급 내과 판단입니다!</strong><br/>
                    • 심전도 변화가 동반된 고칼륨혈증에서는 <strong>10% Calcium gluconate IV</strong>가 1~3분 내 심근 세포막 흥분성을 안정화시키는 최우선 1차 약제이며, 이어서 Insulin+Dextrose로 세포 내 이동을 유도합니다.<br/>
                    • 구조화 임상 의사소통 도구 <strong>SBAR 4단계</strong>에서 네 번째 승인 코드 숫자 <strong>[ 4 ]</strong>가 도출되었습니다!
                  </div>
                `;
                api.completeMission(
                  "m-readback",
                  3,
                  "4",
                  "✓ 미션 완료 [IPSG 2 Read-back · 고칼륨혈증 심화] — 승인 코드 4th 자리 '4' 확보!"
                );
              } else {
                btn.classList.add("wrong");
                api.penalize(15, "고칼륨혈증 심전도 변화 시 1차 심근안정제(Calcium gluconate) 선택 오류");
                body.querySelector("#s2-md-fb").innerHTML = `
                  <div class="feedback-box danger">
                    경구 교환수지나 이뇨제는 효과가 늦어 심전도 변화가 있는 응급 고칼륨혈증의 1차 심정지 예방 약제가 될 수 없습니다. 즉각적인 심근막 안정화(IV Calcium gluconate)가 최우선입니다.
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
    api.setObservation("204호 출입문 전자 보안 단말기에 접근했습니다. 4가지 임상 추리에서 도출된 4자리 승인 코드를 입력하십시오.");
    let entered = "";

    api.openModal("CLINICAL AUDIT TERMINAL", "출입문 전자 보안 단말기 — CLINIC 204", (body) => {
      function render() {
        const displayStr = entered.padEnd(4, "_").split("").join(" ");
        const allDone = api.allMissionsDone();
        const digits = api.getState().codeDigits;

        body.innerHTML = `
          <div class="keypad-wrap">
            <div>
              <div class="action-section" style="margin-bottom:12px;">
                <h4>4자리 임상 승인 코드 단서 현황</h4>
                <p style="margin-bottom:8px;">외래 처치실의 4가지 임상 위험요인을 해결하면 각 자리의 코드 단서가 이곳에 기록됩니다.</p>
                <ul style="margin:0; padding-left:18px; font-size:13px; color:#cbd5e1; line-height:1.8;">
                  <li><strong>1st</strong>: ${digits[0] ? `공기주의 트리아지 — 의료진 호흡기 보호구 N95 핵심 숫자 → <strong>${digits[0]}</strong>` : `<span style="color:#64748b;">미확인 위험요인 #1 해결 시 공개</span>`}</li>
                  <li><strong>2nd</strong>: ${digits[1] ? `검체 라벨링 — IPSG 1 필수 환자 확인 독립 지표 수 → <strong>${digits[1]}</strong>` : `<span style="color:#64748b;">미확인 위험요인 #2 해결 시 공개</span>`}</li>
                  <li><strong>3rd</strong>: ${digits[2] ? `안전한 주사 — CDC One &amp; Only (1환자-1주사기-1바늘) → <strong>${digits[2]}</strong>` : `<span style="color:#64748b;">미확인 위험요인 #3 해결 시 공개</span>`}</li>
                  <li><strong>4th</strong>: ${digits[3] ? `임상 의사소통 — 구조화 SBAR 보고 단계 수 → <strong>${digits[3]}</strong>` : `<span style="color:#64748b;">미확인 위험요인 #4 해결 시 공개</span>`}</li>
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
              <div id="s2-door-feedback" style="margin-top:10px;"></div>
            </div>

            <div>
              <div class="keypad-display" id="s2-kp-display">${displayStr}</div>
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
            const fb = body.querySelector("#s2-door-feedback");
            if (k === "CLR") {
              entered = "";
              body.querySelector("#s2-kp-display").textContent = "____".split("").join(" ");
              fb.innerHTML = "";
              return;
            }
            if (k === "ENT") {
              if (!api.allMissionsDone()) {
                fb.innerHTML = `<div class="feedback-box danger">아직 4가지 임상 위험요인을 모두 해결하지 않았습니다. 처치실 점검을 먼저 완료하십시오.</div>`;
                return;
              }
              if (entered === CLEARANCE_CODE) {
                api.triggerVictory();
              } else {
                api.penalize(5, `출입문 승인 코드 오입력 (${entered || "공백"})`);
                entered = "";
                body.querySelector("#s2-kp-display").textContent = "____".split("").join(" ");
                fb.innerHTML = `<div class="feedback-box danger">승인 코드가 일치하지 않습니다. 임상 수첩의 4자리 코드 단서를 다시 확인하십시오.</div>`;
              }
              return;
            }
            if (entered.length < 4) {
              entered += k;
              body.querySelector("#s2-kp-display").textContent = entered.padEnd(4, "_").split("").join(" ");
            }
          });
        });
      }

      render();
    });
  }

  window.SafeWardStages[stage2.id] = stage2;
})();
