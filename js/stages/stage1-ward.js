/* ==========================================================================
   STAGE 01 — 일반 병실 (Ward 702: 야간 당직의 첫 호출)
   Topics:
     1) Patient ID (2 Identifiers) + Same-Name Look-Alike Medication / Allergy
     2) WHO Hand Hygiene Moment 2 + Peripheral IV Phlebitis & 2% CHG Asepsis
     3) CRE (KPC) Contact Precautions + Sharps Container (3/4 Rule & No Recapping)
     4) Morse Fall Scale High-Risk Bedside Safety + SBAR Handoff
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
    introTitle: "내과 병동 702호 — 야간 당직 안전 감사 잠금",
    introHtml: `
      <p style="margin-top:0;"><strong>23:10, 내과계 병동 702호.</strong> 야간 당직 순회를 시작하자마자 병동 안전 시뮬레이션 시스템이 출입문을 잠그며 <strong>CODE: SAFE WARD</strong>를 발령했습니다.</p>
      <p>702호-A 병상에는 폐렴으로 입원한 <strong>김민수 환자</strong>가 자정 전 정맥 항생제 투여를 앞두고 있습니다. 현재 병실 안에는 <strong>의료관련감염(HAI) 및 환자안전과 직결된 4가지 복합 오류</strong>가 숨어 있습니다.</p>
      <ul style="margin:10px 0 0; padding-left:18px;">
        <li>EMR 모니터, 환자 손목밴드, 투약 카트, 미생물 배양 보고서를 교차 대조하십시오.</li>
        <li>무균 처치 및 침습적 기구 점검 전 <strong>WHO 손위생 원칙</strong>을 반드시 준수하십시오.</li>
        <li>4가지 위험요인을 모두 해결해 얻은 <strong>4자리 임상 승인 코드</strong>를 출입문 보안 단말기에 입력하면 탈출합니다.</li>
      </ul>
    `,
    initialObservation: "702호 병실에 진입했습니다. EMR 모니터, 환자 팔찌, 미생물 검사 결과지, 벽면 손소독제, 투약 카트 등을 클릭해 조사하십시오.",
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
        title: "환자 확인 & 투약 안전",
        pendingSummary: "EMR·손목밴드·투약 카트를 교차 확인하십시오.",
        solvedSummary: "동명이인 오투약 차단 · Levofloxacin 750mg 검증 완료 (코드: 7)"
      },
      {
        id: "m-iv",
        title: "WHO 손위생 & 말초정맥관 무균술",
        pendingSummary: "손위생 후 IV 삽입부 상태와 소독 원칙을 평가하십시오.",
        solvedSummary: "정맥염 카테터 제거 판단 · 2% CHG 소독 원칙 확인 (코드: 2)"
      },
      {
        id: "m-cre",
        title: "CRE 접촉주의 격리 & 폐기물 안전",
        pendingSummary: "미생물 배양 결과와 격리·손상성 폐기물통을 점검하십시오.",
        solvedSummary: "CRE 접촉주의 설정 · 손상성 폐기물 3/4 밀봉 교체 (코드: 3)"
      },
      {
        id: "m-fall",
        title: "낙상 고위험 환경 & SBAR 보고",
        pendingSummary: "병상 주변 낙상 위험요인을 교정하고 SBAR 보고를 마치십시오.",
        solvedSummary: "병상 4대 낙상 요인 교정 · SBAR 핵심 보고 완료 (코드: 5)"
      }
    ],

    debriefSubtitle: "내과 병동 702호에서 동명이인 투약 오류, 말초정맥관 감염, CRE 전파 위험, 낙상 사고를 모두 선제적으로 차단했습니다.",

    debriefCards: [
      {
        tag: "PATIENT SAFETY · 환자 확인 & 투약 안전",
        title: "2가지 이상 독립 지표 확인과 동명이인 오투약 차단",
        body: "환자 확인 시 병실·침상 번호는 절대 확인 지표로 사용할 수 없으며, 반드시 성명 + 등록번호(또는 생년월일) 등 2가지 이상 독립 지표로 교차 검증해야 합니다. 동명이인이 같은 병실/병동에 있을 때 약품 라벨에 등록번호가 누락되면 알레르기 약제나 타 환자 처방이 투여되는 치명적 적신호사건으로 이어집니다.",
        reference: "의료기관평가인증원 환자안전기준 1.1 · JCI IPSG 1 (Identify Patients Correctly)"
      },
      {
        tag: "HAI PREVENTION · 손위생 & 말초정맥관(PVC)",
        title: "WHO 손위생 Moment 2와 정맥염 카테터 교체·2% CHG 소독",
        body: "말초정맥관 조작·드레싱 교체·약물 주입 전에는 반드시 알코올 손소독제(ABHR)로 20~30초간 손위생(Moment 2: 청결/무균 처치 전)을 수행해야 합니다. 드레싱이 젖거나 들뜨고 발적·압통 등 정맥염 징후가 보이면 즉시 카테터를 제거하고 반대측에 새로 확보하며, 2% Chlorhexidine in 70% Alcohol로 소독 후 완전히 자연 건조시켜야 합니다.",
        reference: "WHO 5 Moments for Hand Hygiene · CDC/KDCA 혈관내 카테터 관련 감염 예방지침"
      },
      {
        tag: "INFECTION CONTROL · 다제내성균 & 손상성 폐기물",
        title: "CRE(KPC) 접촉주의 격리와 손상성 폐기물 3/4 교체 원칙",
        body: "카바페넴내성장내세균속균종(CRE)은 접촉을 통해 병원 내 급속 확산되므로 즉시 접촉주의(Contact Precautions: 1인실/코호트, 가운·장갑 착용, 전용 청진기·혈압계 사용)를 적용해야 합니다. 또한 손상성 폐기물 전용용기는 3/4(75%) 선에 도달하기 전 밀봉·교체하며, 사용 후 주사침 되씌우기(Recapping)는 자상(NSI) 예방을 위해 엄격히 금지됩니다.",
        reference: "질병관리청(KDCA) 의료관련감염병 관리지침(CRE) · 의료기관 혈액매개감염 예방지침"
      },
      {
        tag: "FALL PREVENTION & COMMUNICATION · 낙상 & SBAR",
        title: "Morse 고위험 환자 환경 교정과 구조화된 SBAR 보고",
        body: "Morse Fall Scale 65점(고위험군) 및 야간 수면제 복용 환자는 침대 높이를 최저로 유지하고, 호출벨을 손 닿는 곳에 두며, 바닥 물기를 즉시 제거해야 합니다. 침대 난간은 과도한 4면 억제 대신 상부 난간을 적절히 활용해 월담 추락을 방지합니다. 신규 위험(CRE 양성, 정맥염, 투약 오류 발견)은 SBAR(상황-배경-평가-권고) 형식으로 명확히 보고합니다.",
        reference: "의료기관 낙상예방 실무지침 · IHI SBAR Communication Toolkit"
      }
    ],

    getStatusPills(api) {
      const hh = api.getFlag("handHygieneDone");
      const iso = api.getFlag("isolationSet");
      return [
        {
          label: hh ? "✓ 손위생 완료 (ABHR)" : "○ 손위생 미수행",
          variant: hh ? "active-safe" : "active-warn"
        },
        {
          label: iso ? "✓ 접촉주의 활성화" : "○ 격리 미설정",
          variant: iso ? "active-safe" : ""
        }
      ];
    },

    getHint(api) {
      if (!api.getFlag("emrChecked")) {
        return "먼저 오른쪽 <strong>EMR 모바일 카트</strong>를 클릭해 702호 입원 환자들의 의무기록, 알레르기, 낙상 점수를 확인해 보십시오.";
      }
      if (!api.isMissionDone("m-med")) {
        return "<strong>환자 손목밴드</strong>의 등록번호·알레르기와 <strong>EMR 차트</strong>를 비교한 뒤, 오른쪽 <strong>투약 카트</strong>의 약품 라벨이 올바른지 검증하십시오.";
      }
      if (!api.getFlag("handHygieneDone")) {
        return "<strong>말초정맥관(IV)</strong>을 점검하기 전에, 왼쪽 벽면의 <strong>알코올 손소독제(ABHR)</strong>를 먼저 클릭해 WHO Moment 2 손위생을 수행하십시오.";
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
        return "EMR의 Morse 낙상 점수(65점)를 기억하십시오. 침상 아래쪽의 <strong>병상 안전 환경(난간·높이·호출벨·바닥 물기)</strong>을 클릭해 4가지 위험요인을 교정하고 SBAR 보고를 마치십시오.";
      }
      return "4가지 임상 위험요인을 모두 해결했습니다! 왼쪽 출입문의 <strong>전자 보안 잠금장치</strong>를 클릭하고 임상 수첩에 모인 4자리 코드(<code>7235</code>)를 입력하십시오.";
    },

    renderSceneSvg() {
      const pin = (cx, cy, color, pulse = false) => `
        ${pulse ? `<circle class="hs-beacon" cx="${cx}" cy="${cy}" r="14" fill="none" stroke="${color}" stroke-width="2.5"/>` : ""}
        <circle class="hs-pin-ring" cx="${cx}" cy="${cy}" r="14" fill="rgba(7, 13, 22, 0.78)" stroke="${color}" stroke-width="2.5"/>
        <circle cx="${cx}" cy="${cy}" r="4.5" fill="${color}"/>
      `;

      const label = (x, y, w, text, borderColor, textId = "") => `
        <g class="hs-label" transform="translate(${x}, ${y})">
          <rect class="hs-label-bg" x="0" y="0" width="${w}" height="32" rx="16" fill="rgba(7, 13, 22, 0.86)" stroke="${borderColor}" stroke-width="1.6"/>
          <text ${textId ? `id="${textId}"` : ""} x="${w / 2}" y="21" text-anchor="middle" fill="#f8fafc" font-size="14" font-weight="700">${text}</text>
        </g>
      `;

      return `
        <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid meet" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="일반 병실 Ward 702 실사 인터랙티브 씬">
          <defs>
            <linearGradient id="vignette" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="rgba(4,9,18,0.32)"/>
              <stop offset="18%" stop-color="rgba(4,9,18,0)"/>
              <stop offset="84%" stop-color="rgba(4,9,18,0)"/>
              <stop offset="100%" stop-color="rgba(4,9,18,0.42)"/>
            </linearGradient>
          </defs>

          <!-- Photorealistic Night-Shift Hospital Ward Background -->
          <image href="assets/images/stage1-ward702.jpg" x="0" y="0" width="1600" height="900" preserveAspectRatio="xMidYMid slice"/>
          <rect x="0" y="0" width="1600" height="900" fill="url(#vignette)" pointer-events="none"/>

          <!-- Subtle Top-Left Diegetic CCTV / Room Telemetry Stamp -->
          <g pointer-events="none" opacity="0.88">
            <rect x="20" y="18" width="268" height="34" rx="6" fill="rgba(7, 13, 22, 0.72)" stroke="rgba(45, 212, 191, 0.35)" stroke-width="1"/>
            <circle cx="38" cy="35" r="5" fill="#2dd4bf"/>
            <text x="52" y="40" fill="#e2e8f0" font-size="13" font-family="monospace" font-weight="700">WARD 702-A · 23:10 NIGHT</text>
          </g>

          <!-- ================= HOTSPOT 1: ELECTRONIC DOOR LOCK KEYPAD ================= -->
          <g id="hs-door-lock" class="hotspot" data-hotspot="door">
            <rect x="358" y="224" width="84" height="94" rx="8" fill="transparent"/>
            <rect class="hs-reticle" x="366" y="232" width="68" height="78" rx="6" fill="rgba(45,212,191,0.10)" stroke="#5eead4" stroke-width="2" stroke-dasharray="8 5"/>
            <!-- Live LED status chip next to keypad -->
            <rect id="door-led" x="372" y="202" width="56" height="20" rx="4" fill="#dc2626"/>
            <text id="door-led-text" x="400" y="216" text-anchor="middle" fill="#ffffff" font-size="11" font-family="monospace" font-weight="800">LOCKED</text>
            ${pin(400, 272, "#38bdf8", false)}
            ${label(318, 158, 166, "출입문 보안 단말기", "#38bdf8")}
          </g>

          <!-- ================= HOTSPOT 2: ISOLATION PLACARD + PPE & SHARPS CART ================= -->
          <g id="hs-isolation-station" class="hotspot alert-pulse" data-hotspot="isolation">
            <!-- Door Clear Plastic Sign Holder Hit Area -->
            <rect x="96" y="218" width="124" height="138" rx="6" fill="transparent"/>
            <rect class="hs-reticle" x="100" y="224" width="114" height="126" rx="4" fill="rgba(245,158,11,0.12)" stroke="#fbbf24" stroke-width="2" stroke-dasharray="8 5"/>

            <!-- Dynamic Contact Precaution Placard (appears inside the actual door holder once resolved!) -->
            <g id="iso-door-placard" opacity="0">
              <rect x="106" y="232" width="102" height="112" rx="3" fill="#fef08a" stroke="#ca8a04" stroke-width="2.5"/>
              <rect x="106" y="232" width="102" height="26" rx="2" fill="#ca8a04"/>
              <text x="157" y="250" text-anchor="middle" fill="#ffffff" font-size="12" font-weight="900">접촉주의</text>
              <text x="157" y="276" text-anchor="middle" fill="#713f12" font-size="11" font-weight="800">CONTACT</text>
              <text x="157" y="296" text-anchor="middle" fill="#713f12" font-size="10.5" font-weight="700">CRE (KPC)</text>
              <text x="157" y="316" text-anchor="middle" fill="#854d0e" font-size="10" font-weight="700">가운 · 장갑 필수</text>
              <text x="157" y="332" text-anchor="middle" fill="#854d0e" font-size="9.5" font-weight="700">전용 기구 사용</text>
            </g>

            <!-- PPE Cart & Overfilled Yellow Sharps Container Hit Area -->
            <rect x="0" y="548" width="276" height="330" rx="8" fill="transparent"/>
            <rect class="hs-reticle" x="148" y="556" width="122" height="168" rx="8" fill="rgba(239,68,68,0.12)" stroke="#f87171" stroke-width="2" stroke-dasharray="8 5"/>
            <!-- Dynamic Sharps Fixed Badge -->
            <g id="sharps-fixed-badge" opacity="0">
              <rect x="142" y="612" width="128" height="30" rx="6" fill="rgba(6, 78, 59, 0.92)" stroke="#34d399" stroke-width="1.8"/>
              <text x="206" y="632" text-anchor="middle" fill="#d1fae5" font-size="12.5" font-weight="800">✓ 밀봉 · 교체 완료</text>
            </g>

            ${pin(214, 600, "#f59e0b", true)}
            ${label(38, 368, 224, "격리 안내판 · 손상성 폐기물", "#f59e0b", "iso-label-text")}
          </g>

          <!-- ================= HOTSPOT 3: WALL ABHR HAND RUB DISPENSER ================= -->
          <g id="hs-abhr" class="hotspot" data-hotspot="abhr">
            <rect x="364" y="318" width="76" height="134" rx="8" fill="transparent"/>
            <rect class="hs-reticle" x="368" y="322" width="68" height="126" rx="8" fill="rgba(45,212,191,0.12)" stroke="#2dd4bf" stroke-width="2" stroke-dasharray="8 5"/>
            ${pin(402, 386, "#2dd4bf", false)}
            ${label(318, 456, 170, "알코올 손소독제 (ABHR)", "#2dd4bf", "abhr-label-text")}
          </g>

          <!-- ================= HOTSPOT 4: PATIENT WRISTBAND ================= -->
          <g id="hs-wristband" class="hotspot" data-hotspot="wristband">
            <rect x="692" y="528" width="108" height="76" rx="10" fill="transparent"/>
            <rect class="hs-reticle" x="704" y="538" width="84" height="56" rx="8" fill="rgba(56,189,248,0.12)" stroke="#38bdf8" stroke-width="2" stroke-dasharray="8 5"/>
            ${pin(746, 566, "#38bdf8", false)}
            ${label(654, 488, 184, "환자 손목밴드 (ID·알레르기)", "#38bdf8", "wristband-label-text")}
          </g>

          <!-- ================= HOTSPOT 5: BEDSIDE FALL ENVIRONMENT (Call bell + Puddle + Rails) ================= -->
          <g id="hs-bedside-env" class="hotspot alert-pulse" data-hotspot="bedside">
            <rect x="462" y="704" width="352" height="178" rx="10" fill="transparent"/>
            <rect class="hs-reticle" x="478" y="728" width="248" height="148" rx="10" fill="rgba(245,158,11,0.12)" stroke="#fbbf24" stroke-width="2" stroke-dasharray="8 5"/>
            <g id="bedside-fixed-badge" opacity="0">
              <rect x="500" y="772" width="214" height="32" rx="6" fill="rgba(6, 78, 59, 0.92)" stroke="#34d399" stroke-width="1.8"/>
              <text x="607" y="793" text-anchor="middle" fill="#d1fae5" font-size="13" font-weight="800">✓ 4대 낙상 환경 교정 완료</text>
            </g>
            ${pin(588, 800, "#f59e0b", true)}
            ${label(626, 796, 212, "병상 안전 환경 (낙상 점검)", "#f59e0b", "bedside-label-text")}
          </g>

          <!-- ================= HOTSPOT 6: IV POLE & PERIPHERAL IV LINE ================= -->
          <g id="hs-iv-line" class="hotspot alert-pulse" data-hotspot="iv">
            <rect x="912" y="212" width="96" height="240" rx="8" fill="transparent"/>
            <rect class="hs-reticle" x="920" y="218" width="80" height="226" rx="8" fill="rgba(239,68,68,0.12)" stroke="#f87171" stroke-width="2" stroke-dasharray="8 5"/>
            ${pin(964, 290, "#ef4444", true)}
            ${label(868, 174, 192, "말초정맥관 (IV 라인)", "#ef4444", "iv-label-text")}
          </g>

          <!-- ================= HOTSPOT 7: MICROBIOLOGY LAB REPORT SLIP ================= -->
          <g id="hs-lab-slip" class="hotspot alert-pulse" data-hotspot="lab">
            <rect x="946" y="454" width="176" height="106" rx="8" fill="transparent"/>
            <rect class="hs-reticle" x="954" y="460" width="160" height="92" rx="8" fill="rgba(239,68,68,0.14)" stroke="#f87171" stroke-width="2" stroke-dasharray="8 5"/>
            ${pin(1034, 486, "#ef4444", true)}
            ${label(942, 414, 186, "미생물 배양 보고서", "#ef4444", "lab-label-text")}
          </g>

          <!-- ================= HOTSPOT 8: EMR WORKSTATION (COW) ================= -->
          <g id="hs-emr" class="hotspot" data-hotspot="emr">
            <rect x="1186" y="316" width="194" height="254" rx="8" fill="transparent"/>
            <rect class="hs-reticle" x="1216" y="324" width="156" height="114" rx="8" fill="rgba(56,189,248,0.14)" stroke="#38bdf8" stroke-width="2" stroke-dasharray="8 5"/>
            ${pin(1296, 378, "#38bdf8", false)}
            ${label(1206, 276, 178, "EMR 모니터 (COW)", "#38bdf8", "emr-label-text")}
          </g>

          <!-- ================= HOTSPOT 9: MEDICATION CART ================= -->
          <g id="hs-med-cart" class="hotspot alert-pulse" data-hotspot="medcart">
            <rect x="1374" y="472" width="220" height="314" rx="8" fill="transparent"/>
            <rect class="hs-reticle" x="1384" y="478" width="204" height="92" rx="8" fill="rgba(245,158,11,0.14)" stroke="#fbbf24" stroke-width="2" stroke-dasharray="8 5"/>
            ${pin(1488, 518, "#f59e0b", true)}
            ${label(1386, 434, 198, "투약 카트 (24:00 항생제)", "#f59e0b", "med-label-text")}
          </g>
        </svg>
      `;
    },

    syncSceneVisuals(api) {
      // Hand hygiene visual update
      if (api.getFlag("handHygieneDone")) {
        const abhrLabel = document.getElementById("abhr-label-text");
        if (abhrLabel) abhrLabel.textContent = "✓ 손위생 완료 (ABHR)";
        document.getElementById("hs-abhr")?.classList.add("resolved");
      }

      // Inspected clues visual feedback
      if (api.getFlag("emrChecked")) {
        const lbl = document.getElementById("emr-label-text");
        if (lbl) lbl.textContent = "✓ EMR 차트 확인됨";
        document.getElementById("hs-emr")?.classList.add("resolved");
      }
      if (api.getFlag("wristbandChecked")) {
        const lbl = document.getElementById("wristband-label-text");
        if (lbl) lbl.textContent = "✓ 손목밴드 확인됨";
        document.getElementById("hs-wristband")?.classList.add("resolved");
      }
      if (api.getFlag("labChecked")) {
        const lbl = document.getElementById("lab-label-text");
        if (lbl) lbl.textContent = "✓ CRE 양성 보고 확인";
        const hsLab = document.getElementById("hs-lab-slip");
        hsLab?.classList.remove("alert-pulse");
        hsLab?.classList.add("resolved");
      }

      // Medication mission visual update
      if (api.isMissionDone("m-med")) {
        const lbl = document.getElementById("med-label-text");
        if (lbl) lbl.textContent = "✓ Levofloxacin 검증 완료";
        const hs = document.getElementById("hs-med-cart");
        hs?.classList.remove("alert-pulse");
        hs?.classList.add("resolved");
      }

      // IV mission visual update
      if (api.isMissionDone("m-iv")) {
        const lbl = document.getElementById("iv-label-text");
        if (lbl) lbl.textContent = "✓ IV 교체·2% CHG 완료";
        const hs = document.getElementById("hs-iv-line");
        hs?.classList.remove("alert-pulse");
        hs?.classList.add("resolved");
      }

      // CRE isolation & sharps visual update
      if (api.getFlag("isolationSet")) {
        document.getElementById("iso-door-placard")?.setAttribute("opacity", "1");
      }
      if (api.getFlag("sharpsFixed")) {
        document.getElementById("sharps-fixed-badge")?.setAttribute("opacity", "1");
      }
      if (api.isMissionDone("m-cre")) {
        const lbl = document.getElementById("iso-label-text");
        if (lbl) lbl.textContent = "✓ 접촉주의 · 폐기물 완료";
        const hs = document.getElementById("hs-isolation-station");
        hs?.classList.remove("alert-pulse");
        hs?.classList.add("resolved");
      }

      // Bedside fall fixes visual update
      const bf = api.getFlag("bedFixes") || {};
      if (bf.height && bf.rails && bf.callbell && bf.wetfloor) {
        document.getElementById("bedside-fixed-badge")?.setAttribute("opacity", "1");
      }
      if (api.isMissionDone("m-fall")) {
        const lbl = document.getElementById("bedside-label-text");
        if (lbl) lbl.textContent = "✓ 낙상 환경 · SBAR 완료";
        const hs = document.getElementById("hs-bedside-env");
        hs?.classList.remove("alert-pulse");
        hs?.classList.add("resolved");
      }

      // Door Lock Ready indicator
      if (api.allMissionsDone()) {
        const led = document.getElementById("door-led");
        const txt = document.getElementById("door-led-text");
        if (led && txt) {
          led.setAttribute("fill", "#10b981");
          txt.textContent = "READY";
        }
        document.getElementById("hs-door-lock")?.classList.add("alert-pulse");
      }
    },

    bindHotspots(container, api) {
      const bind = (id, fn) => {
        const el = container.querySelector(`#${id}`);
        if (el) el.addEventListener("click", fn);
      };

      bind("hs-abhr", () => handleAbhr(api));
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

  function handleAbhr(api) {
    api.setFlag("handHygieneDone", true);
    api.setObservation("알코올 기반 손소독제(ABHR)로 20~30초간 손바닥·손등·손가락 사이·엄지·손톱 밑까지 문질러 손위생을 완료했습니다.");
    api.showToast("✓ WHO 손위생 완료 (ABHR 20~30초) — 이제 무균 처치 부위를 안전하게 점검할 수 있습니다.", "safe");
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
              <div class="doc-field"><label>Morse 낙상 위험 점수</label><strong style="color:${isA ? "#dc2626" : "#0f172a"}">${isA ? "65점 (고위험군 ≥ 45점) · Zolpidem 복용" : "15점 (저위험군)"}</strong></div>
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

      body.innerHTML = `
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
        ${!readyToDeduce ? `
          <div class="feedback-box info">
            <strong>조사 안내:</strong> 정확한 투약 검증을 위해 먼저 <strong>EMR 모니터</strong>와 <strong>환자 손목밴드</strong>를 모두 확인한 뒤 판단하는 것을 권장합니다. (지금 바로 판단할 수도 있습니다.)
          </div>
        ` : ""}
        <div class="action-section">
          <h4>임상 판단: 이 항생제 트레이에 대해 어떤 조치를 취하시겠습니까?</h4>
          <p>환자 확인 원칙(5 Rights)과 알레르기·처방 대조 결과를 바탕으로 가장 올바른 조치를 선택하십시오.</p>
          <div class="choice-list" id="med-choices">
            <button class="choice-btn" data-ans="wrong1">1. 병실 번호(702호)와 이름(김민수)이 일치하므로 준비된 Cefazolin 1g을 정시에 투여한다.</button>
            <button class="choice-btn" data-ans="wrong2">2. 알레르기만 걱정되므로 Cefazolin 1g을 천천히(30분 이상) 정주하면서 경과를 관찰한다.</button>
            <button class="choice-btn" data-ans="correct">3. 등록번호 누락 및 동명이인(702-B) 처방 오준비·베타락탐 알레르기 위험을 즉시 차단하고, 2가지 지표(#24-089142) 확인 후 Levofloxacin 750mg IV로 재준비한다.</button>
            <button class="choice-btn" data-ans="wrong3">4. 항생제 라벨에 등록번호만 수기로 덧붙여 기록한 뒤 Cefazolin 1g을 투여한다.</button>
          </div>
          <div id="med-feedback" style="margin-top:12px;"></div>
        </div>
      `;

      body.querySelectorAll("#med-choices .choice-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          const ans = btn.dataset.ans;
          const fb = body.querySelector("#med-feedback");
          if (ans === "correct") {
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
    });
  }

  function openIvModal(api) {
    api.setObservation("환자 우측 전완에 거치된 말초정맥관(PVC)과 수액 라인을 확인 중입니다.");
    api.openModal("HAI PREVENTION · VASCULAR ACCESS", "말초정맥관(PVC) 삽입부 점검 및 무균술", (body) => {
      if (api.isMissionDone("m-iv")) {
        body.innerHTML = `
          <div class="feedback-box safe">
            <strong>✓ 말초정맥관 무균 관리 완료 (승인 코드 2nd 자리: 2)</strong><br/>
            WHO Moment 2 손위생 후 정맥염 징후가 있는 기존 카테터를 제거하고, <strong>2% Chlorhexidine in 70% Alcohol</strong> 피부 소독 및 완전 자연 건조 원칙을 확인했습니다.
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
                <button class="choice-btn" id="iv-touch-now">1. 지금 바로 삽입부를 촉진하고 IV 라인 상태를 확인한다.</button>
                <button class="choice-btn" id="iv-go-abhr">2. 먼저 창을 닫고 벽면 알코올 손소독제(ABHR)로 손위생(WHO Moment 2)을 수행한 뒤 돌아온다.</button>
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
              <h4>Step 1/2 · 삽입부 정맥염 및 드레싱 손상 판단</h4>
              <p>발적·압통이 동반되고 드레싱이 습윤·들뜬 상태입니다. 가장 적절한 임상 조치는 무엇입니까?</p>
              <div class="choice-list" id="iv-step1-choices">
                <button class="choice-btn" data-ans="wrong1">1. 항생제 투여 시간이 임박했으므로 들뜬 드레싱 위에 반창고만 덧대어 오늘 밤까지 사용한다.</button>
                <button class="choice-btn" data-ans="correct">2. 정맥염·카테터 관련 혈류감염(CRBSI) 위험이 있으므로 기존 카테터를 즉시 제거하고 반대측 상지에 신규 말초정맥관을 확보한다.</button>
                <button class="choice-btn" data-ans="wrong2">3. 드레싱만 새것으로 교체하고 기존 카테터로 항생제를 그대로 투여한다.</button>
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
                api.penalize(10, "정맥염 징후가 있는 말초정맥관 유지 시도");
                body.querySelector("#iv-fb1").innerHTML = `
                  <div class="feedback-box danger">
                    발적·압통 및 습윤된 드레싱은 <strong>정맥염 및 혈류감염 초기 징후</strong>입니다. 증상이 있는 카테터는 즉시 제거하고 새로운 부위에 무균적으로 재삽입해야 합니다.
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
            <div class="feedback-box safe">✓ Step 1 완료: 정맥염 카테터 즉시 제거 및 반대측 신규 확보 결정</div>
            <div class="action-section">
              <h4>Step 2/2 · 신규 카테터 삽입 시 표준 피부 소독 원칙</h4>
              <p>반대측 상지에 새로운 말초정맥관을 삽입할 때 가장 표준적이고 효과적인 피부 소독 및 건조 방법은?</p>
              <div class="choice-list" id="iv-step2-choices">
                <button class="choice-btn" data-ans="wrong1">1. 생리식염수 거즈로 닦은 뒤 바로 천자한다.</button>
                <button class="choice-btn" data-ans="wrong2">2. 2% Chlorhexidine으로 닦은 직후 마르기 전에 입으로 불어 건조시켜 시간을 단축한다.</button>
                <button class="choice-btn" data-ans="correct">3. 2% Chlorhexidine in 70% Alcohol로 소독하고, 만지거나 불지 않은 채 완전히 자연 건조된 후 천자한다.</button>
              </div>
              <div id="iv-fb2" style="margin-top:10px;"></div>
            </div>
          `;
          body.querySelectorAll("#iv-step2-choices .choice-btn").forEach((btn) => {
            btn.addEventListener("click", () => {
              if (btn.dataset.ans === "correct") {
                btn.classList.add("correct");
                body.querySelectorAll("#iv-step2-choices .choice-btn").forEach((b) => (b.disabled = true));
                body.querySelector("#iv-fb2").innerHTML = `
                  <div class="feedback-box safe">
                    <strong>완벽한 무균술입니다!</strong><br/>
                    • <strong>2% Chlorhexidine in 70% Alcohol</strong>은 피부 상재균 억제 효과가 가장 우수하며, 완전 자연 건조 시 소독 효과가 극대화됩니다(입으로 불거나 재촉지 금지).<br/>
                    • 표준 소독제 농도(<strong>2%</strong>)에서 두 번째 승인 코드 숫자 <strong>[ 2 ]</strong>가 도출되었습니다!
                  </div>
                `;
                api.completeMission(
                  "m-iv",
                  1,
                  "2",
                  "✓ 미션 완료 [손위생 & 말초정맥관] — 승인 코드 2nd 자리 '2' 확보!"
                );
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
      "CRITICAL LAB: CRE (KPC) 양성",
      "702-A 김민수(#24-089142) 직장도말/객담 배양에서 카바페넴내성장내세균속균종(CRE) 양성 보고 (23:00 확정)"
    );

    api.openModal("MICROBIOLOGY CRITICAL REPORT", "진단검사의학과 미생물 배양 긴급 보고서", (body) => {
      body.innerHTML = `
        <div class="clinical-doc">
          <div class="clinical-doc-header">
            <h4>MICROBIOLOGY CULTURE &amp; SUSCEPTIBILITY REPORT</h4>
            <span class="critical-stamp">CRITICAL VALUE · 감염관리실 통보 대상</span>
          </div>
          <div class="doc-grid">
            <div class="doc-field"><label>환자 성명 / MRN</label><strong>김민수 (M/68) / 24-089142</strong></div>
            <div class="doc-field"><label>보고 시각</label><strong>2026-12-11 23:00 (10분 전 확정)</strong></div>
            <div class="doc-field"><label>검체 종류</label><strong>Rectal Swab / Sputum Surveillance</strong></div>
            <div class="doc-field"><label>분리 균주</label><strong style="color:#dc2626;">Klebsiella pneumoniae (CRE · KPC-producing)</strong></div>
          </div>
          <div class="allergy-banner">
            ⚠️ 항생제 감수성: Meropenem (R), Ertapenem (R), Imipenem (R) — Carbapenemase (KPC) Gene POSITIVE
          </div>
        </div>
        <div class="feedback-box info">
          <strong>임상 추리:</strong> 702-A 환자에서 다제내성균 <strong>CRE(KPC)</strong>가 검출되었으나 출입문 격리 안내판과 보호구 준비가 아직 되어 있지 않습니다. 왼쪽 <strong>격리 안내판 · 폐기물통</strong> 구역을 즉시 점검하십시오.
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
            <strong>✓ 격리 및 폐기물 안전 조치 완료 (승인 코드 3rd 자리: 3)</strong><br/>
            CRE(KPC)에 대한 <strong>접촉주의(가운·장갑·전용 기구)</strong>를 게시하고, <strong>3/4(75%) 선</strong>을 초과한 손상성 폐기물 전용용기를 밀봉·교체했습니다.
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
            <h4>Part 1 · 격리주의 안내판 및 보호구(PPE) 설정 ${isoDone ? '<span style="color:#6ee7b7;">(완료)</span>' : ""}</h4>
            ${!labChecked ? `<div class="feedback-box info" style="margin-bottom:10px;">참고: 침상 옆 테이블의 <strong>미생물 배양 보고서</strong>를 먼저 확인하면 어떤 병원체가 검출되었는지 알 수 있습니다.</div>` : `<p>702-A 환자에서 <strong>CRE(KPC-producing)</strong> 양성이 확인되었습니다. 적절한 격리주의와 필수 보호구를 선택하십시오.</p>`}
            ${isoDone ? `<div class="feedback-box safe">✓ <strong>접촉주의(Contact Precautions)</strong> 게시 완료 — 일회용 가운·장갑 비치 및 환자 전용 청진기/혈압계 배정.</div>` : `
              <div class="choice-list" id="iso-choices">
                <button class="choice-btn" data-ans="wrong1">1. 공기주의(Airborne Precautions) — 음압격리실 및 N95 호흡기 보호구만 필수</button>
                <button class="choice-btn" data-ans="correct">2. 접촉주의(Contact Precautions) — 병실 출입 시 가운·장갑 착용, 전용 청진기·혈압계 사용, 1인실/코호트 격리</button>
                <button class="choice-btn" data-ans="wrong2">3. 비말주의(Droplet Precautions) — 수술용 마스크만 착용하면 가운·장갑은 불필요</button>
                <button class="choice-btn" data-ans="wrong3">4. 표준주의만 유지 — 증상이 없다면 별도 격리 표지판은 불필요</button>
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
                <button class="choice-btn" data-ans="wrong1">1. 장갑을 끼고 손으로 주사기들을 꾹 눌러 공간을 확보한 뒤 내일 아침 교체한다.</button>
                <button class="choice-btn" data-ans="correct">2. 손상성 폐기물통은 3/4(75%) 선 초과 전 즉시 뚜껑을 완전 밀봉·교체하며, 주사침 되씌우기(Recapping) 금지 원칙을 재확인한다.</button>
                <button class="choice-btn" data-ans="wrong2">3. 삐져나온 주사침만 빼서 일반 의료폐기물 봉투로 옮겨 담는다.</button>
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
                  CRE(카바페넴내성장내세균속균종)는 의료진의 손·장갑·공용 기구 등 <strong>직접/간접 접촉</strong>으로 전파됩니다. 접촉주의(Contact Precautions)가 원칙입니다.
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
            침대 높이·상부 난간·호출벨·바닥 물기 4대 위험요인을 모두 교정하고, 구조화된 SBAR 보고를 완료했습니다.
          </div>
        `;
        return;
      }

      const hazards = [
        {
          key: "height",
          title: "1. 침대 높이 상승 상태",
          bad: "바퀴 잠금 및 침대 최저 높이 미적용 (클릭하여 하강)",
          good: "✓ 침대 최저 높이 하강 & 바퀴 잠금 확인"
        },
        {
          key: "rails",
          title: "2. 침대 난간 미올림",
          bad: "양측 난간이 모두 내려가 있음 (클릭하여 조치)",
          good: "✓ 상부 난간 올림 (4면 과잉 억제·월담 위험 회피)"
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
            <h4>Step 1 · 병상 주변 4대 낙상 위험요인 직접 교정 (Morse 65점 · 고위험군)</h4>
            <p>아래 4가지 위험요인을 각각 클릭하여 안전한 병상 환경으로 교정하십시오.</p>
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
                <button class="choice-btn" data-ans="wrong1">1. "선생님, 702호 김민수 환자 검사 이상하고 IV도 빨개요. 약도 좀 이상한 것 같아서 확인 부탁드려요."</button>
                <button class="choice-btn" data-ans="correct">2. "[S] 702-A 김민수(#24-089142) CRE 양성·정맥염 확인 및 동명이인 Cefazolin 오준비 차단했습니다. [B] 68세 CAP, Penicillin 아나필락시스, Morse 65점입니다. [A] CRE 원내전파 및 CRBSI·낙상 고위험 상태입니다. [R] 접촉주의 격리 오더·감염관리실 통보 및 Levofloxacin 750mg 신규 IV 투여 승인 부탁드립니다."</button>
                <button class="choice-btn" data-ans="wrong2">3. "702호에 균이 나왔으니 내일 아침 회진 때 차트 보시면 됩니다."</button>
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
                <h4>4자리 임상 승인 코드 단서 요약</h4>
                <p style="margin-bottom:8px;">4가지 위험요인을 모두 해결하고 각 자리의 임상 근거 코드를 조합하십시오.</p>
                <ul style="margin:0; padding-left:18px; font-size:13px; color:#cbd5e1; line-height:1.8;">
                  <li><strong>1st (투약 안전)</strong>: 올바른 처방 Levofloxacin 용량(750mg)의 첫 자리 → <strong>${digits[0] || "?"}</strong></li>
                  <li><strong>2nd (무균 소독)</strong>: 표준 피부 소독제 Chlorhexidine 농도(%) → <strong>${digits[1] || "?"}</strong></li>
                  <li><strong>3rd (폐기물 기준)</strong>: 손상성 폐기물 전용용기 교체 기준(3/4) 분자 → <strong>${digits[2] || "?"}</strong></li>
                  <li><strong>4th (낙상 · 손위생)</strong>: Morse 65점 끝자리 / WHO 손위생 시점 수 → <strong>${digits[3] || "?"}</strong></li>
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
