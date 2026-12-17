/* ==========================================================================
   CODE: SAFE WARD — Random Clinical Emergency Interrupt System (CODE ALERT)
   1) Universal Emergencies (All Stages 1–5):
      - Code Red: Hospital Fire (R.A.C.E. / P.A.S.S. & Zone Valve O2 Safety)
      - Needlestick Injury (NSI: Do NOT squeeze, wash, report, HIV PEP ≤72h)
      - Sudden Patient Fall (Do NOT lift, assess neuro/fx, Anticoagulant ICH CT)
   2) Stage 4 ICU-Specific Emergencies (MICU Bed 4):
      - Unplanned Self-Extubation (No forced re-insertion, 100% O2/BVM, airway)
      - Accidental CVC Self-Removal (Supine/Trendelenburg, direct pressure,
        occlusive dressing, tip check & Venous Air Embolism Durant's position)
   All MCQs adhere strictly to NBME Anti-Cueing rules & Role/Level branching.
   ========================================================================== */

(function () {
  "use strict";

  const EMERGENCIES = [
    /* ===================== 1. UNIVERSAL: CODE RED FIRE ===================== */
    {
      id: "emg-fire",
      domain: "safety",
      scope: "universal",
      codeBadge: "CODE RED · 원내 화재 경보",
      icon: "🔥",
      title: "돌발 위급 상황 — 구역 내 화재 및 연기 발생!",
      paText: "코드 레드! 코드 레드! 해당 구역 인접 배전반에서 연기와 불꽃이 감지되었습니다. 근무자는 즉시 화재 대응 프로토콜을 가동하십시오.",
      sceneAlertToast: "🚨 CODE RED! 인접 구역에서 타는 냄새와 함께 연기가 유입되고 있습니다!",
      buildSituationHtml(stage) {
        return `
          <div class="emg-alert-banner">
            <span class="emg-pulse-dot"></span>
            <div>
              <strong>[돌발 경보 · ${stage.title}]</strong> 인접 린넨실 배전반에서 스파크와 함께 매캐한 연기가 복도로 퍼지며 천장 화재경보기가 울리고 있습니다! 실내에는 거동이 불편하고 산소를 공급받는 환자가 있습니다.
            </div>
          </div>
        `;
      },
      noviceTip: "원내 화재 대응의 국제 표준 순서는 <strong>R.A.C.E.</strong>(<strong>R</strong>escue 환자 구출 → <strong>A</strong>larm 경보·신고 → <strong>C</strong>ontain 문 닫아 확산 차단 → <strong>E</strong>xtinguish 소화/계단 대피)이며, 엘리베이터는 절대 타지 않습니다.",
      nurse: {
        questionTitle: "원내 화재 발생 시 최우선 현장 대응 절차 (R.A.C.E. & P.A.S.S.)",
        prompt: "병실·처치실 인접 구역에서 화재와 연기가 발생한 직후, 환자 안전을 지키기 위한 최우선 대응 순서로 가장 옳은 것은?",
        choices: [
          { ans: "wrong1", text: "1. 침상 환자를 그대로 둔 채 먼저 소화기를 찾아 화원으로 접근해 진화를 시도하고, 불이 커지면 엘리베이터로 대피한다." },
          { ans: "correct", text: "2. 위험 구역 환자를 안전 구역으로 이동하고 경보·신고 후 문을 닫아 연기를 막으며, 소화 또는 계단 대피한다." },
          { ans: "wrong2", text: "3. 실내 연기 배출을 위해 출입문과 창문을 모두 활짝 열어 환기한 뒤, 의무기록 차트를 챙겨 계단으로 신속히 대피한다." },
          { ans: "wrong3", text: "4. 원내 방송이 오경보일 수 있으므로 3분간 대기하며 상황을 살피고, 인접 구역의 모든 산소 공급 밸브를 즉시 잠가버린다." }
        ],
        wrongFeedback: "<strong>R.A.C.E. 원칙 위반!</strong> 화재 시 최우선은 <strong>환자 구출(Rescue) → 경보·신고(Alarm) → 문 닫아 연기·화염 차단(Contain) → 소화기 P.A.S.S. 또는 계단 대피(Extinguish/Evacuate)</strong>입니다. 창문·문 개방은 산소 유입으로 화재를 키우며, 엘리베이터는 정전·질식 위험으로 절대 금지됩니다.",
        correctFeedback: "<strong>완벽한 Code Red (R.A.C.E. / P.A.S.S.) 대응입니다!</strong> 환자 우선 이동 → 경보·신고 → 출입문 닫기(확산 차단) → P.A.S.S.(핀 뽑기·노즐 겨냥·손잡이 움켜쥠·쓸듯 분사) 또는 계단 대피 원칙을 정확히 수행했습니다."
      },
      doctor: {
        questionTitle: "의료가스 공급 구역 화재 시 산소 차단 & 환자 대피 지휘",
        prompt: "산소 공급 환자가 다수 있는 구역 인접 화재에서 당직 의사가 산소 구역 차단밸브(Zone Valve)와 대피를 지휘할 때 가장 옳은 원칙은?",
        choices: [
          { ans: "wrong1", text: "1. 화재 경보 즉시 환자 산소 의존 여부 확인 없이 구역 산소 차단밸브를 가장 먼저 잠근 뒤 엘리베이터로 중환자를 이송한다." },
          { ans: "wrong2", text: "2. 산소 공급이 중단되면 저산소증이 생기므로 화염이 벽면 산소 배관에 닿더라도 밸브는 절대 차단하지 않고 진화만 지시한다." },
          { ans: "correct", text: "3. R.A.C.E.에 따라 환자를 수평 대피하되, 산소 밸브 폐쇄 전 이동식 산소·BVM을 확보해 의존 환자를 보호한다." },
          { ans: "wrong3", text: "4. 거동 가능한 경증 환자보다 인공호흡기 의존 환자를 항상 가장 마지막에 남겨 두고, 문은 연기가 빠지도록 고정해 열어둔다." }
        ],
        wrongFeedback: "<strong>의료가스·화재 지휘 원칙 위반!</strong> 구역 산소 차단밸브(Zone Valve)를 사전 대비 없이 잠그면 산소 의존 환자가 즉각 저산소증에 빠집니다. 반드시 <strong>이동식 산소통(Portable O₂)·BVM 확보 후 지정 책임자/의사 지시에 따라 차단</strong>하며, 방화문을 닫고 수평 방화구획(또는 계단)으로 대피해야 합니다.",
        correctFeedback: "<strong>탁월한 Code Red 임상 지휘입니다!</strong> R.A.C.E. 수평 대피 원칙과 함께, 의료가스 구역 밸브(Zone Valve) 차단 전 이동식 산소·BVM 확보를 통해 화재 확산과 저산소증 위험을 동시에 차단했습니다."
      },
      debriefCard: {
        tag: "🚨 EMERGENCY RESPONSE · CODE RED (원내 화재)",
        title: "원내 화재 R.A.C.E. · 소화기 P.A.S.S. & 의료가스 구역 밸브 안전",
        body: "원내 화재 발생 시에는 즉시 R.A.C.E.(Rescue 환자 이동 → Alarm 경보·신고 → Contain 문 닫아 확산 차단 → Extinguish 초기 소화/수평·계단 대피)를 적용해야 합니다. 엘리베이터는 절대 금지하며, 산소 구역 차단밸브는 산소 의존 환자의 이동식 산소·BVM 확보 후 지휘 체계 하에 차단합니다.",
        bundleItems: [
          "R.A.C.E.: ① 위험구역 환자 우선 이동 ② 발신기·원내 신고 ③ 출입문·방화문 닫기 ④ 소화기 P.A.S.S. 또는 계단 대피",
          "소화기 P.A.S.S.: 안전핀 제거(Pull) → 화원 바닥 겨냥(Aim) → 손잡이 움켜쥠(Squeeze) → 좌우로 쓸듯 분사(Sweep)",
          "엘리베이터 사용 절대 금지 · 방화문 개방 고정 금지 · 의료가스 Zone Valve 차단 전 이동식 O₂/BVM 확보"
        ],
        reference: "의료기관평가인증원 4주기 인증기준(화재안전관리) · JCI FMS · NFPA 99"
      }
    },

    /* ===================== 2. UNIVERSAL: NEEDLESTICK INJURY (NSI) ===================== */
    {
      id: "emg-nsi",
      domain: "hai",
      scope: "universal",
      codeBadge: "BLOODBORNE EXPOSURE · 주사침 찔림사고",
      icon: "💉",
      title: "돌발 위급 상황 — 사용 직후 주사침 자상(NSI) 발생!",
      paText: "감염관리 안전 알림. 현장 처치 중 혈액 오염 주사침 자상 사고가 보고되었습니다. 즉시 노출 후 대응 프로토콜을 시행하십시오.",
      sceneAlertToast: "🚨 주사침 찔림사고(NSI) 발생! 환자 채혈 직후 주사침에 손가락이 찔렸습니다!",
      buildSituationHtml(stage) {
        return `
          <div class="emg-alert-banner">
            <span class="emg-pulse-dot"></span>
            <div>
              <strong>[돌발 사고 · ${stage.title}]</strong> 환자의 정맥 채혈을 마친 직후 예상치 못한 환자 움직임으로 사용된 <strong>혈액 오염 주사침에 왼손 검지가 깊게 찔려 출혈</strong>이 발생했습니다! 환자는 B형간염·HIV 혈청 상태가 아직 미확인 상태입니다.
            </div>
          </div>
        `;
      },
      noviceTip: "주사침에 찔렸을 때 <strong>상처를 강하게 쥐어짜면 조직 손상으로 감염 위험이 오히려 높아집니다!</strong> 쥐어짜지 말고 즉시 흐르는 물과 비누로 씻은 뒤 지체 없이 보고해야 합니다.",
      nurse: {
        questionTitle: "주사침 찔림사고(NSI) 직후 최우선 현장 처치",
        prompt: "혈액이 묻은 주사침에 손가락이 찔린 즉시 수행해야 할 표준 노출 후 1차 대응으로 가장 옳은 것은?",
        choices: [
          { ans: "correct", text: "1. 상처를 쥐어짜지 말고 즉시 흐르는 물과 비누로 충분히 세척한 뒤, 상급자·감염관리실에 즉시 보고해 노출원 검사를 의뢰한다." },
          { ans: "wrong1", text: "2. 오염 혈액을 빼내기 위해 찔린 부위를 강하게 쥐어짜고, 70% 알코올이나 락스 희석액으로 상처 안쪽을 강하게 문질러 소독한다." },
          { ans: "wrong2", text: "3. 근무 교대 전까지 소독 밴드만 붙이고 평소대로 처치를 계속한 뒤, 퇴근 후 외래를 예약해 다음 날 혈액 검사를 받는다." },
          { ans: "wrong3", text: "4. 환자의 혈청 상태가 확인될 때까지 24시간 기다려보고, B형간염이나 HIV 양성이 나올 때만 감염관리실에 공식 보고한다." }
        ],
        wrongFeedback: "<strong>혈액매개감염 노출 처치 위반!</strong> 찔린 부위를 강하게 쥐어짜거나 자극성 소독제로 문지르면 미세 조직 손상이 커져 감염 위험이 오히려 증가합니다. <strong>즉시 흐르는 물과 비누 세척 → 지체 없이 보고 및 노출원 검사·예방요법(PEP) 평가</strong>가 원칙입니다.",
        correctFeedback: "<strong>정확한 NSI 1차 현장 대응입니다!</strong> 쥐어짜기 금지 · 흐르는 물과 비누 즉시 세척 · 지체 없는 보고 및 노출원 혈청 확인 절차를 완벽히 적용했습니다."
      },
      doctor: {
        questionTitle: "혈액매개 병원체 노출 후 예방요법(PEP) 골든타임 & HBV 대응",
        prompt: "주사침 자상 노출원 환자가 HIV 양성 의심 및 HBsAg 양성으로 확인되었고, 노출된 의료진이 anti-HBs 음성(미면역)일 때 최우선 처방 원칙은?",
        choices: [
          { ans: "wrong1", text: "1. HIV 항체 양성 전환 여부를 확인하기 위해 2주 뒤 재검한 뒤 양성일 때만 항레트로바이러스제(PEP)를 시작하고 HBV 백신만 맞는다." },
          { ans: "wrong2", text: "2. HIV PEP는 노출 후 7일 이내에만 시작하면 효과가 동일하므로 외래 협진을 예약하고, HBV는 HBIG 단독 1회 투여로 종결한다." },
          { ans: "wrong3", text: "3. 노출원 환자의 바이러스 정량 검사 결과가 나올 때까지 4일간 예방 투약을 보류하고, 1제 단독 항바이러스제를 7일간 투여한다." },
          { ans: "correct", text: "4. HIV 3제 PEP는 최적 1~2시간(최대 72시간 내) 28일간 개시하고, HBV는 HBIG와 백신을 동시 접종한다." }
        ],
        wrongFeedback: "<strong>PEP 골든타임 원칙 위반!</strong> HIV 노출 후 예방요법(3제 ART, 28일)은 <strong>가능한 빨리(최적 1~2시간 이내, 늦어도 72시간 이내)</strong> 시작해야 예방 효과가 극대화되며, HBsAg 양성 노출 시 미면역자(anti-HBs 음성)에게는 <strong>HBIG + HBV 백신을 서로 다른 부위에 동시 접종</strong>해야 합니다.",
        correctFeedback: "<strong>정확한 혈액매개감염 PEP 프로토콜입니다!</strong> HIV 3제 PEP 72시간 골든타임(가능한 1~2시간 내 즉시 개시, 28일)과 미면역자 HBIG + 백신 동시 접종 기준을 정확히 판단했습니다."
      },
      debriefCard: {
        tag: "🚨 EMERGENCY RESPONSE · NEEDLESTICK INJURY (NSI)",
        title: "주사침 찔림사고 즉시 세척(쥐어짜기 금지) & HIV/HBV PEP 골든타임",
        body: "주사침 자상 발생 시 상처를 절대 쥐어짜거나 자극성 소독제로 문지르지 말고 즉시 흐르는 물과 비누로 충분히 씻은 뒤 즉각 보고해야 합니다. HIV PEP(3제 요법, 28일)는 최적 1~2시간(늦어도 72시간) 내 개시하며, HBsAg 양성 노출 시 미면역자에게는 HBIG와 백신을 동시 접종합니다.",
        bundleItems: [
          "현장 1차 처치: 쥐어짜기·부식성 소독 금지 → 즉시 흐르는 물과 비누 세척(점막 노출 시 생리식염수·물 세척)",
          "즉시 보고 및 노출원(Source) 검사: HBV(HBsAg), HCV(anti-HCV), HIV 신속 검사 및 노출자 기저 항체 확인",
          "HIV PEP: 가능한 빨리(최적 1~2시간, 최대 72시간 이내) 3제 요법 28일 투여 · HBV 미면역자: HBIG + 백신 동시 접종"
        ],
        reference: "CDC USPHS Guidelines for Occupational Exposures to HIV/HBV/HCV · 질병관리청(KDCA) 의료관련감염 표준예방지침"
      }
    },

    /* ===================== 3. UNIVERSAL: SUDDEN PATIENT FALL ===================== */
    {
      id: "emg-fall",
      domain: "safety",
      scope: "universal",
      codeBadge: "CODE FALL · 환자 돌발 낙상",
      icon: "🤕",
      title: "돌발 위급 상황 — 환자 추락 및 두부·고관절 타격 목격!",
      paText: "환자안전 긴급 알림. 구역 내 환자 낙상 사고가 발생했습니다. 담당 의료진은 즉시 환자 상태를 사정하고 지원해 주십시오.",
      sceneAlertToast: "🚨 쿵! 하는 소리와 함께 고령 환자가 바닥으로 쓰러져 신음하고 있습니다!",
      buildSituationHtml(stage) {
        return `
          <div class="emg-alert-banner">
            <span class="emg-pulse-dot"></span>
            <div>
              <strong>[돌발 낙상 · ${stage.title}]</strong> 항응고제(Apixaban)를 복용 중인 76세 환자가 침상·의자에서 이동하려다 미끄러져 <strong>바닥에 쓰러지며 우측 고관절과 후두부를 부딪혔습니다!</strong> 환자는 바닥에 누운 채 "괜찮으니 빨리 일으켜 달라"고 말하고 있습니다.
            </div>
          </div>
        `;
      },
      noviceTip: "낙상 환자는 <strong>절대 바로 일으켜 세우면 안 됩니다!</strong> 먼저 그 자리에서 의식·활력징후·출혈·척추 및 골절 징후를 평가한 뒤 안전하게 이동해야 합니다.",
      nurse: {
        questionTitle: "환자 낙상 목격 직후 최우선 간호 사정 및 대응",
        prompt: "바닥에 쓰러진 환자가 빨리 침대로 올려달라고 요청할 때, 낙상 직후 최우선으로 수행해야 할 간호 조치로 가장 옳은 것은?",
        choices: [
          { ans: "wrong1", text: "1. 환자가 의식이 명료하므로 통증을 줄여주기 위해 혼자 부축해 즉시 침대로 올린 뒤 1시간 후 활력징후를 측정한다." },
          { ans: "wrong2", text: "2. 겉보기 출혈이 없으면 단순 미끄러짐으로 판단해 보호자에게만 주의 교육을 하고, 의사 보고와 사고 보고서는 생략한다." },
          { ans: "correct", text: "3. 함부로 일으키지 않고 그 자리에서 의식·활력징후·출혈·척추·고관절 손상을 사정 후 보고·사고 보고한다." },
          { ans: "wrong3", text: "4. 고관절 골절 여부를 직접 확인하기 위해 다리를 여러 방향으로 강하게 굽히고 돌려본 뒤 움직임이 가능하면 바로 걷게 한다." }
        ],
        wrongFeedback: "<strong>낙상 대응 원칙 위반!</strong> 낙상 환자를 사정 없이 바로 일으키거나 관절을 강제로 움직이면 경추 손상·고관절 골절 전위가 악화됩니다. <strong>이동 금지 → 의식·활력징후·신경학적/골절 1차 사정 → 도움 요청 및 의사 보고 → 안전 이송·환자안전사고 보고서 작성</strong>이 필수입니다.",
        correctFeedback: "<strong>정확한 낙상 응급 대응입니다!</strong> 즉시 이동 금지 · 의식/활력징후/외상 1차 사정 · 주치의 보고 · 안전 이송 및 비처벌적 환자안전사고 보고 원칙을 정확히 수행했습니다."
      },
      doctor: {
        questionTitle: "항응고제 복용 환자의 두부 타격 낙상 후 의학적 평가 원칙",
        prompt: "Apixaban 복용 중인 76세 환자가 낙상 시 후두부를 부딪혔으나 현재 GCS 15·국소 신경학적 결손이 없을 때, 가장 옳은 의학적 조치는?",
        choices: [
          { ans: "wrong1", text: "1. 현재 의식이 명료하고 동공 반사가 정상이므로 영상 검사 없이 진통제만 처방한 뒤 일반 병실 일상 관찰로 종결한다." },
          { ans: "correct", text: "2. 항응고제 복용 중 두부 외상은 지연성 두개내출혈 고위험이므로 비조영 뇌 CT를 시행하고 24시간 연속 신경학적 관찰한다." },
          { ans: "wrong2", text: "3. 뇌 CT 촬영 전 예방적으로 모든 항응고제 역전제를 즉시 전량 투여하고, 출혈이 없다면 신경학적 재평가는 생략한다." },
          { ans: "wrong3", text: "4. 외상성 뇌출혈은 수상 1시간 이내에만 발생하므로 1시간 동안 구토가 없으면 퇴원 또는 야간 신경학적 모니터링을 종료한다." }
        ],
        wrongFeedback: "<strong>항응고제 두부 외상 평가 원칙 위반!</strong> 항응고제(DOAC/Warfarin) 복용 환자는 초기 GCS 15라도 치명적 <strong>지연성 두개내출혈(Delayed ICH)</strong> 위험이 높습니다. 반드시 <strong>비조영 뇌 CT(Non-contrast Brain CT) 촬영 및 최소 24시간 연속 신경학적 평가</strong>(필요 시 재촬영·고관절 X-ray 포함)가 필수입니다.",
        correctFeedback: "<strong>정확한 고위험 낙상 의학적 판단입니다!</strong> 항응고제 복용 환자의 두부 타격 시 GCS 15라도 비조영 뇌 CT와 24시간 연속 신경학적 추적 관찰로 지연성 두개내출혈을 안전하게 배제했습니다."
      },
      debriefCard: {
        tag: "🚨 EMERGENCY RESPONSE · CODE FALL (돌발 낙상)",
        title: "낙상 직후 이동 금지 · 1차 외상 사정 · 항응고제 지연성 뇌출혈(ICH) 평가",
        body: "낙상 발견 즉시 환자를 일으켜 세우지 말고 그 자리에서 의식·활력징후·출혈·척추 및 고관절 손상(하지 단축·외회전)을 사정한 뒤 도움 요청·의사 보고·안전 이송 및 환자안전사고 보고서를 작성합니다. 특히 항응고제 복용 중 두부 외상은 GCS 15라도 뇌 CT와 24시간 연속 신경학적 관찰이 필수입니다.",
        bundleItems: [
          "이동 금지: 1차 사정 전 단독 기립·이동 금지 (척추 손상 및 골절 전위 예방)",
          "즉각 사정 및 보고: 의식(GCS)·활력징후·출혈·하지 단축/외회전 확인 → 즉시 주치의 보고 및 비처벌적 사고 보고",
          "항응고제 복용자 두부 타격: 초기 의식 명료해도 비조영 뇌 CT 시행 및 24시간 연속 신경학적 관찰(지연성 ICH 배제)"
        ],
        reference: "의료기관평가인증원 4주기 인증기준 1.4(낙상관리) · NICE Head Injury Guidelines (2023)"
      }
    },

    /* ===================== 4. ICU-ONLY: UNPLANNED SELF-EXTUBATION ===================== */
    {
      id: "emg-self-extubation",
      domain: "safety",
      scope: "stage4-icu",
      codeBadge: "ICU AIRWAY EMERGENCY · 자가 발관",
      icon: "🫁",
      title: "중환자실 돌발 위급 — 환자 자가 발관(Self-Extubation) 발생!",
      paText: "중환자실 긴급 호출! 내과계 중환자실 4번 베드 자가 발관 발생! 당직 의사와 기도 관리팀은 즉시 집결하십시오.",
      sceneAlertToast: "🚨 MICU Bed 4 경보! 환자가 각성하며 기관내관(ETT)을 스스로 뽑았습니다! SpO₂ 84% 급락 중!",
      buildSituationHtml() {
        return `
          <div class="emg-alert-banner">
            <span class="emg-pulse-dot"></span>
            <div>
              <strong>[중환자실 기도 응급 · MICU Bed 4]</strong> 환자가 갑자기 각성하며 손으로 <strong>기관내관(ETT) 커프가 팽창된 채 스스로 뽑아 버렸습니다!</strong> 인공호흡기 저압력(Low-Pressure/Disconnect) 경보가 요란하게 울리며 <strong>SpO₂가 84%로 급락</strong>하고 거친 흡기 협착음(Stridor)이 들립니다.
            </div>
          </div>
        `;
      },
      noviceTip: "자가 발관 시 <strong>뽑힌 기관내관을 절대로 다시 밀어 넣지 마십시오!</strong> 즉시 도움을 호출하고 100% 산소(NRB 또는 BVM) 공급과 호흡·SpO₂ 평가를 최우선으로 시행합니다.",
      nurse: {
        questionTitle: "중환자실 자가 발관(Self-Extubation) 목격 즉시 간호 대처",
        prompt: "환자가 기관내관을 스스로 뽑아 SpO₂ 84%·흡기 협착음이 발생한 즉시 간호사가 취해야 할 최우선 조치는?",
        choices: [
          { ans: "wrong1", text: "1. 기도 확보 지연을 막기 위해 바닥에 떨어지지 않은 뽑힌 기관내관의 커프만 바람을 뺀 뒤 간호사가 즉시 원래 깊이로 재삽입한다." },
          { ans: "wrong2", text: "2. 환자가 스스로 튜브를 뽑을 정도로 각성했으므로 비강 캐뉼라 2 L/min만 연결하고 30분간 자발호흡 경과를 지켜본다." },
          { ans: "wrong3", text: "3. 환자 흥분을 가라앉히기 위해 산소 공급보다 먼저 진정제(Midazolam)를 정맥 주사하고, 4점 신체보호대를 즉시 적용한다." },
          { ans: "correct", text: "4. 뽑힌 튜브 재삽입을 금지하고 즉시 도움 요청·100% 산소/BVM 환기를 준비하며 호흡·협착음 평가·재삽관 대기한다." }
        ],
        wrongFeedback: "<strong>기도 응급 대응 위반!</strong> 뽑힌 기관내관을 맹목적으로 재삽입하면 식도 삽관·성대 손상이 발생하며, 산소화 없이 진정제를 먼저 투여하면 즉각 호흡정지로 이어집니다. <strong>즉시 도움 요청 → 100% O₂(NRB/BVM) 공급 → 호흡/SpO₂/협착음 평가 → 응급 재삽관 카트 준비</strong>가 최우선입니다.",
        correctFeedback: "<strong>완벽한 자가 발관 응급 간호 대응입니다!</strong> 뽑힌 튜브 재삽입 금지 · 즉시 호출 · 100% 산소/BVM 산소화 유지 · 재삽관 준비 원칙을 정확히 수행했습니다."
      },
      doctor: {
        questionTitle: "자가 발관 후 저산소증·협착음 환자의 기도 관리 & 재삽관 전략",
        prompt: "커프가 팽창된 채 자가 발관된 직후 SpO₂ 84%, 빈호흡, 뚜렷한 흡기 협착음(성문 부종 의심)을 보이는 ICU 환자에서 가장 옳은 의학적 대처는?",
        choices: [
          { ans: "correct", text: "1. 즉시 100% O₂ BVM으로 산소화를 유지하고 성문 부종을 고려해 작은 ETT·비디오 후두경 재삽관을 준비한다." },
          { ans: "wrong1", text: "2. 자가 발관 환자의 절반은 재삽관이 불필요하므로 SpO₂ 84%와 흡기 협착음이 있더라도 무조건 경비 산소로 1시간 관찰한다." },
          { ans: "wrong2", text: "3. 성문 부종을 뚫고 통과시키기 위해 기존보다 한 치수 더 굵은 기관내관을 선택하고, 전산소화 없이 즉시 근이완제를 투여한다." },
          { ans: "wrong3", text: "4. 뽑혀 나온 기존 기관내관은 커프 손상이 없다면 소독 거즈로 닦아 즉시 재사용하며, 재삽관 전후 흡인 처치는 생략한다." }
        ],
        wrongFeedback: "<strong>중환자실 기도 관리 원칙 위반!</strong> SpO₂ 84%의 심한 저산소증과 흡기 협착음은 <strong>성문 부종·기도 폐쇄 및 즉각적 재삽관 적응증</strong>입니다. 반드시 <strong>100% O₂ BVM 전산소화</strong>를 유지하면서 성문 부종에 대비해 <strong>한 치수 작은 새 ETT·비디오 후두경·어려운 기도 장비</strong>로 안전하게 재삽관해야 합니다.",
        correctFeedback: "<strong>탁월한 중환자실 기도 응급 판단입니다!</strong> BVM 100% 전산소화 유지와 성문 부종 대비 소구경 새 ETT·비디오 후두경 재삽관 전략을 정확히 선택했습니다."
      },
      debriefCard: {
        tag: "🚨 ICU EMERGENCY · UNPLANNED SELF-EXTUBATION",
        title: "중환자실 자가 발관(Self-Extubation) — 즉각 산소화 · 재삽입 금지 · 재삽관 판단",
        body: "자가 발관 발생 시 뽑힌 튜브를 임의로 다시 밀어 넣으면 절대 안 됩니다. 즉시 의료진 호출과 함께 100% 산소(NRB 또는 BVM)를 공급하며 호흡·SpO₂·협착음을 평가합니다. 저산소증·호흡부전·협착음 시 성문 부종을 고려해 한 치수 작은 새 ETT와 비디오 후두경으로 신속 재삽관합니다.",
        bundleItems: [
          "절대 금지: 뽑힌 기관내관 맹목적 재삽입 금지 · 산소화 확보 전 과진정 약물 선투여 금지",
          "즉시 1차 처치: 도움 호출 + 100% O₂(NRB/BVM) 공급 + 호흡수·SpO₂·협착음·의식 즉각 평가",
          "재삽관 대비: 커프 팽창 발거에 따른 성문 부종 고려 → 한 치수 작은 새 ETT·비디오 후두경·흡인기 준비"
        ],
        reference: "SCCM ICU Airway Management Guidelines · Difficult Airway Society (DAS) ICU Intubation Guidelines"
      }
    },

    /* ===================== 5. ICU-ONLY: ACCIDENTAL CVC SELF-REMOVAL ===================== */
    {
      id: "emg-cvc-dislodge",
      domain: "safety",
      scope: "stage4-icu",
      codeBadge: "ICU VASCULAR EMERGENCY · 중심정맥관 자가 발거",
      icon: "🩸",
      title: "중환자실 돌발 위급 — 중심정맥관(CVC) 자가 발거 발생!",
      paText: "중환자실 긴급 호출! 내과계 중환자실 4번 베드 중심정맥관 발거 및 출혈 발생! 담당 의사는 즉시 베드로 이동하십시오.",
      sceneAlertToast: "🚨 MICU Bed 4 경보! 환자가 우측 쇄골하 중심정맥관(CVC)을 잡아 뽑아 삽입부에서 출혈 중입니다!",
      buildSituationHtml() {
        return `
          <div class="emg-alert-banner">
            <span class="emg-pulse-dot"></span>
            <div>
              <strong>[중환자실 혈관 응급 · MICU Bed 4]</strong> 혼동 상태의 환자가 <strong>우측 쇄골하 중심정맥관(CVC)을 스스로 잡아 뽑아</strong> 카테터가 침상 위로 빠져나왔고, 쇄골하 삽입부에서 정맥 출혈과 함께 흡기 시 공기가 빨려 들어갈 위험이 매우 높습니다!
            </div>
          </div>
        `;
      },
      noviceTip: "중심정맥관이 빠졌을 때 <strong>상체를 세우면 흉강 음압으로 공기가 혈관으로 빨려 들어가 치명적 공기색전증</strong>이 발생합니다! 즉시 머리를 낮춰 눕히고 멸균 거즈로 강하게 압박하십시오.",
      nurse: {
        questionTitle: "중심정맥관(CVC) 자가 발거 발견 즉시 최우선 간호 처치",
        prompt: "쇄골하 중심정맥관이 갑자기 빠져나온 환자를 발견했을 때, 대량 출혈과 정맥 공기색전증(VAE)을 막기 위한 최우선 조치는?",
        choices: [
          { ans: "wrong1", text: "1. 호흡을 편하게 하도록 침상 머리를 45° 이상 높여 앉힌 뒤, 삽입부에 일반 거즈와 종이 반창고를 가볍게 붙여두고 경과를 본다." },
          { ans: "correct", text: "2. 즉시 머리를 낮춘 앙와위·좌측와위로 눕혀 멸균 거즈로 5~10분 직접 압박·밀폐 드레싱하고, 카테터 끝단 온전성 확인 후 보고한다." },
          { ans: "wrong2", text: "3. 빠진 중심정맥관이 절반 이상 오염되지 않았으므로 멸균 장갑을 끼고 즉시 원래 혈관 경로로 다시 밀어 넣어 지혈한 뒤 보고한다." },
          { ans: "wrong3", text: "4. 지혈 확인 후 빠진 카테터는 감염 예방을 위해 끝단 확인 없이 즉시 의료폐기물함에 버리고, 10분 뒤 환자를 바로 일으켜 앉힌다." }
        ],
        wrongFeedback: "<strong>중심정맥관 발거 응급 처치 위반!</strong> 상체를 높이면 흉강 내 음압으로 치명적 <strong>정맥 공기색전증(VAE)</strong>이 유발되며, 빠진 카테터 재삽입은 절대 금지입니다. <strong>머리를 낮춘 앙와위/트렌델렌버그 → 멸균 거즈 5~10분 직접 압박 → 밀폐(Occlusive) 드레싱 → 카테터 끝단(Tip) 파손 여부 확인 및 즉시 의사 보고</strong>가 필수입니다.",
        correctFeedback: "<strong>완벽한 CVC 자가 발거 응급 간호 대응입니다!</strong> 두부 하강 체위 · 멸균 거즈 직접 압박 지혈 · 밀폐 드레싱 · 카테터 Tip 온전성 확인으로 출혈과 공기색전증을 모두 차단했습니다."
      },
      doctor: {
        questionTitle: "CVC 발거 직후 정맥 공기색전증(VAE) 의심 시 즉각 의학적 대응",
        prompt: "쇄골하 CVC 발거 직후 환자가 갑작스런 호흡곤란·빈맥·저혈압(BP 74/42)·심첨부 수레바퀴 잡음(Mill-wheel murmur)을 보일 때 최우선 조치는?",
        choices: [
          { ans: "wrong1", text: "1. 폐부종 완화를 위해 즉시 좌위(90° 앉은 자세)를 취하고, 이뇨제(Furosemide) 정주 후 흉부 X선 결과를 기다려 처치를 결정한다." },
          { ans: "wrong2", text: "2. 우측와위(오른쪽으로 눕힘)로 체위를 변경해 공기가 폐동맥으로 빠르게 빠져나가도록 유도하며, 실내 공기로 자발호흡을 유지한다." },
          { ans: "correct", text: "3. 삽입부 밀폐와 동시에 좌측와위 트렌델렌버그(Durant 체위)를 취하고 100% 고농도 산소 공급·혈역학 지지(필요 시 공기 흡인)한다." },
          { ans: "wrong3", text: "4. 혈전성 폐색전증과 동일하게 즉시 전신 혈전용해제(Alteplase)를 정맥 투여하고, 카테터 삽입부 압박은 혈류 방해로 중단한다." }
        ],
        wrongFeedback: "<strong>정맥 공기색전증(VAE) 처치 원칙 위반!</strong> CVC 발거 직후 호흡곤란·저혈압·수레바퀴 잡음은 치명적 <strong>정맥 공기색전증(Venous Air Embolism)</strong>의 전형적 소견입니다. 즉시 <strong>삽입부 밀폐 + 좌측와위 트렌델렌버그(Durant's position: 공기를 우심실 첨부에 가둬 우심실 유출로 폐쇄 차단) + 100% O₂(질소 세척) + 혈역학 지지</strong>를 시행해야 합니다.",
        correctFeedback: "<strong>정확한 정맥 공기색전증(VAE) 응급 대응입니다!</strong> Durant 체위(좌측와위 트렌델렌버그)로 우심실 유출로 공기 폐쇄를 막고, 100% O₂ 공급과 삽입부 밀폐·혈역학 지지를 정확히 적용했습니다."
      },
      debriefCard: {
        tag: "🚨 ICU EMERGENCY · CVC DISLODGEMENT & AIR EMBOLISM",
        title: "중심정맥관 자가 발거 — 직접 압박 · 밀폐 드레싱 · Tip 확인 & Durant 체위",
        body: "중심정맥관이 빠지면 대량 정맥 출혈과 함께 흉강 음압에 의한 정맥 공기색전증(VAE)이 발생할 수 있습니다. 즉시 머리를 낮춘 앙와위/좌측와위 트렌델렌버그 체위로 눕히고 멸균 거즈로 5~10분 직접 압박 후 밀폐(Occlusive) 드레싱을 적용하며, 카테터 끝단(Tip) 파손 여부를 반드시 확인합니다.",
        bundleItems: [
          "즉각 체위 & 지혈: 상체 거상 절대 금지 → 앙와위/트렌델렌버그 체위 + 멸균 거즈 5~10분 직접 압박 + 밀폐 드레싱",
          "카테터 확인: 뽑힌 카테터 끝단(Tip) 온전성 확인(체내 단절 잔류 시 즉시 영상 확인) · 재삽입 절대 금지",
          "공기색전증(VAE) 대응: 호흡곤란·저혈압·수레바퀴 잡음 시 좌측와위 트렌델렌버그(Durant 체위) + 100% O₂ + 혈역학 지지"
        ],
        reference: "INS Infusion Therapy Standards of Practice (2024) · SHEA/IDSA CVC Management · UpToDate Venous Air Embolism"
      }
    },

    /* ===================== 6. UNIVERSAL (SAFETY): ACUTE TRANSFUSION REACTION ===================== */
    {
      id: "emg-transfusion",
      domain: "safety",
      scope: "universal",
      codeBadge: "TRANSFUSION REACTION · 급성 수혈 부작용",
      icon: "🩸",
      title: "돌발 위급 상황 — 수혈 시작 10분 후 급성 용혈성 수혈반응 의심!",
      paText: "환자안전 긴급 알림. 수혈 중인 환자에서 발열, 오한, 심한 요통과 혈압 저하가 발생했습니다. 즉시 수혈 부작용 프로토콜을 가동하십시오.",
      sceneAlertToast: "🚨 수혈 시작 10분 만에 환자가 오한·허리 통증·흉부 압박감을 호소하며 혈압이 떨어집니다!",
      buildSituationHtml(stage) {
        return `
          <div class="emg-alert-banner">
            <span class="emg-pulse-dot"></span>
            <div>
              <strong>[돌발 수혈 부작용 · ${stage.title}]</strong> 농축적혈구(RBC) 수혈 시작 10분 만에 환자가 <strong>심한 오한·발열(38.9°C)·허리 통증·붉은 소변</strong>을 보이며 혈압이 <strong>84/50 mmHg</strong>로 하강하고 있습니다!
            </div>
          </div>
        `;
      },
      noviceTip: "급성 수혈 부작용(용혈반응) 의심 시 <strong>1순위 조치는 즉시 수혈 중단</strong>입니다! 절대 기존 혈액 라인을 생리식염수로 밀어 넣지 말고, <strong>새 수액 세트로 0.9% 생리식염수</strong>를 연결해 정맥로를 유지하고 혈액백·튜빙을 보존해 혈액은행과 의사에게 즉시 보고합니다.",
      nurse: {
        questionTitle: "급성 용혈성 수혈반응 의심 시 최우선 현장 간호 처치",
        prompt: "수혈 10분 후 발열·오한·요통·저혈압이 발생한 즉시 간호사가 취해야 할 가장 올바른 1차 조치는?",
        choices: [
          { ans: "wrong1", text: "1. 주입 속도만 절반으로 줄인 뒤 해열제와 항히스타민제를 투여하고 30분간 증상 호전 여부를 지켜본다." },
          { ans: "correct", text: "2. 즉시 수혈을 중단하고 새 수액 세트로 0.9% 생리식염수 정맥로를 유지하며, 혈액백·튜빙을 보존한 채 의사·혈액은행에 즉시 보고한다." },
          { ans: "wrong2", text: "3. 기존 혈액 튜빙에 남아 있는 혈액을 아깝지 않게 생리식염수로 끝까지 플러시(Flush)해 넣은 뒤 라인을 제거한다." },
          { ans: "wrong3", text: "4. 감염 예방을 위해 남은 혈액백과 수액 줄을 즉시 의료폐기물함에 폐기하고, 환자에게 따뜻한 담요만 덮어 안정시킨다." }
        ],
        wrongFeedback: "<strong>수혈 안전 응급 원칙 위반!</strong> 기존 튜빙을 생리식염수로 밀어 넣으면 튜빙 내 부적합 혈액이 그대로 환자에게 추가 주입되며, 혈액백을 버리면 원인(ABO 불일치 등) 규명이 불가능해집니다. 반드시 <strong>즉시 수혈 중단 → 새 튜빙으로 0.9% NS 유지 → 혈액백·튜빙 보존 → 의사·혈액은행 즉시 보고</strong>가 원칙입니다.",
        correctFeedback: "<strong>완벽한 급성 수혈 부작용 대응입니다!</strong> 즉각 수혈 중단 · 새 라인 0.9% NS 유지 · 혈액백과 튜빙 보존(원인 규명) · 의사 및 혈액은행 즉시 보고 원칙을 정확히 수행했습니다."
      },
      doctor: {
        questionTitle: "급성 용혈성 수혈반응(AHTR) 의심 시 즉각 의학적 평가 및 처치",
        prompt: "ABO 부적합 급성 용혈성 수혈반응(발열·요통·혈색소뇨·BP 84/50)이 의심될 때 최우선 의학적 처치와 검사 원칙은?",
        choices: [
          { ans: "wrong1", text: "1. 용혈에 의한 신부전을 막기 위해 수액 공급은 제한하고 고농도 칼륨 수액과 이뇨제 단독 요법만 시행한다." },
          { ans: "wrong2", text: "2. 단순 발열성 비용혈 수혈반응으로 간주해 Acetaminophen 투여 후 나머지 혈액을 천천히 재개한다." },
          { ans: "correct", text: "3. 수혈 영구 중단·0.9% NS 적극 수액소생(소변량 유지)과 함께 직접 항글로불린(DAT)·용혈/DIC 검사·환자/혈액백 재대조를 즉시 시행한다." },
          { ans: "wrong3", text: "4. 교차시험 재검사는 24시간 뒤 시행해도 무방하므로 혈액백은 폐기하고 경험적 광범위 항생제만 단독 투여한다." }
        ],
        wrongFeedback: "<strong>AHTR 의학적 대응 원칙 위반!</strong> 급성 용혈성 수혈반응은 쇼크·급성신손상(AKI)·DIC로 급속 진행합니다. 수혈 영구 중단 후 <strong>0.9% NS 적극 수액 소생으로 소변량(≥1 mL/kg/hr) 유지</strong>, 혈액백·환자 라벨 즉시 재대조, <strong>DAT(Coombs)·용혈 패널·DIC 검사</strong> 의뢰가 필수입니다.",
        correctFeedback: "<strong>정확한 급성 용혈성 수혈반응 의학적 대응입니다!</strong> 적극적 0.9% NS 수액 소생(신기능 보호), 환자·혈액백 재대조, DAT·용혈·DIC 검사를 적시에 지시했습니다."
      },
      debriefCard: {
        tag: "🚨 PATIENT SAFETY EMERGENCY · 급성 수혈 부작용 (AHTR)",
        title: "즉시 수혈 중단 · 새 라인 0.9% NS 유지 · 혈액백 보존 & 혈액은행 보고",
        body: "수혈 중 발열·오한·요통·혈뇨·저혈압 발생 시 1초도 지체하지 말고 수혈을 중단합니다. 기존 튜빙을 플러시하지 않고 새 세트로 0.9% 생리식염수를 유지하며, 남은 혈액백·튜빙·환자 검체를 혈액은행에 보내 원인(ABO 불일치·DAT)을 즉시 규명합니다.",
        bundleItems: [
          "1순위 조치: 즉시 수혈 중단 (기존 혈액 튜빙 플러시 절대 금지)",
          "정맥로 유지: 새 수액 세트로 0.9% 생리식염수 연결 · 활력징후/소변량 집중 감시",
          "보존 및 보고: 혈액백·튜빙 보존 + 환자 2지표 재대조 + 의사·혈액은행 즉시 보고 및 DAT/용혈/DIC 검사"
        ],
        reference: "보건복지부 수혈가이드라인(제5판) · AABB Technical Manual · 4주기 인증기준(수혈관리)"
      }
    },

    /* ===================== 7. UNIVERSAL (HAI): LARGE BLOOD/BODY FLUID SPILL ===================== */
    {
      id: "emg-blood-spill",
      domain: "hai",
      scope: "universal",
      codeBadge: "BIOHAZARD SPILL · 혈액 대량 유출",
      icon: "☣️",
      title: "돌발 위급 상황 — 병실 바닥 혈액 검체 파손 및 대량 유출!",
      paText: "감염관리 안전 알림. 구역 내 혈액 검체 용기가 파손되어 대량의 혈액과 유리 파편이 바닥에 유출되었습니다. 혈액매개감염 노출 예방 지침에 따라 처리하십시오.",
      sceneAlertToast: "🚨 쨍그랑! 혈액 채혈 용기가 바닥에 떨어져 깨지며 대량의 혈액과 유리 파편이 사방으로 튀었습니다!",
      buildSituationHtml(stage) {
        return `
          <div class="emg-alert-banner">
            <span class="emg-pulse-dot"></span>
            <div>
              <strong>[돌발 생물학적 유출 · ${stage.title}]</strong> B형·C형 간염 유증상 환자의 혈액 검체가 바닥에 떨어져 파손되면서 <strong>직경 30cm 이상의 대량 혈액과 날카로운 유리 파편</strong>이 통로에 쏟아졌습니다!
            </div>
          </div>
        `;
      },
      noviceTip: "혈액과 깨진 유리 파편이 섞인 유출은 <strong>절대 맨손으로 만지지 말고</strong>(장갑·가운·안면보호구 착용, 유리는 집게/빗자루 사용), <strong>흡수제로 혈액을 먼저 닦아낸 뒤 적정 농도의 염소계 소독제(차아염소산나트륨)로 접촉시간을 지켜 소독</strong>해야 합니다!",
      nurse: {
        questionTitle: "혈액·유리 파편 대량 유출(Blood Spill) 표준 감염관리 처리 순서",
        prompt: "바닥에 대량의 혈액과 깨진 유리 파편이 쏟아졌을 때 혈액매개감염과 자상을 예방하는 가장 올바른 처리 절차는?",
        choices: [
          { ans: "wrong1", text: "1. 장갑만 끼고 손으로 유리 파편을 빠르게 주워 일반 쓰레기통에 버린 뒤, 70% 알코올을 분무해 마른 걸레로 닦아낸다." },
          { ans: "correct", text: "2. 출입을 통제하고 PPE(장갑·가운·안면보호) 착용 후 집게로 유리를 손상성 용기에 담고, 혈액을 흡수 제거한 뒤 희석 염소계 소독제로 소독한다." },
          { ans: "wrong2", text: "3. 혈액 위에 물을 대량으로 부어 희석한 뒤 일반 병동 대걸레로 복도까지 넓게 밀어 닦아 건조시킨다." },
          { ans: "wrong3", text: "4. 고농도 락스 원액을 혈액 위에 바로 뿌리면 즉시 멸균되므로 혈액을 닦아내지 않은 채 그대로 1분 뒤 밟고 지나간다." }
        ],
        wrongFeedback: "<strong>혈액 유출 처리 원칙 위반!</strong> 깨진 유리를 손으로 만지면 자상·혈액매개감염 위험이 크며, 혈액(유기물)을 제거하지 않고 소독제를 뿌리거나 알코올을 분무하면 소독 효과가 떨어지고 에어로졸이 발생합니다. <strong>출입 통제 → PPE 착용 → 기구(집게)로 유리 제거 → 혈액 흡수 제거 → 적정 염소계 소독제 접촉시간 준수 → 손위생</strong>이 표준입니다.",
        correctFeedback: "<strong>완벽한 혈액 대량 유출(Biohazard Spill) 처리입니다!</strong> PPE 착용 · 도구 이용 유리 파편 손상성 폐기 · 유기물(혈액) 선제 흡수 제거 · 차아염소산나트륨(염소계) 소독 및 탈의 후 손위생 원칙을 정확히 수행했습니다."
      },
      doctor: {
        questionTitle: "대량 혈액 유출 시 소독제 선택 및 유기물 제거 원칙",
        prompt: "직경 30cm 이상의 대량 혈액 유출(HBV/HCV 위험) 환경 처리 시 소독 효과를 보장하기 위한 가장 올바른 감염관리 원칙은?",
        choices: [
          { ans: "wrong1", text: "1. 알코올은 단백질을 응고시키지 않고 HBV를 가장 빠르게 사멸시키므로 70% 에탄올 분무만으로 소독을 종결한다." },
          { ans: "wrong2", text: "2. 혈액이 그대로 고인 상태에서는 100 ppm 극저농도 염소계 소독제를 뿌려도 유기물 간섭 없이 완벽히 불활성화된다." },
          { ans: "correct", text: "3. 혈액 유기물이 소독제를 불활성화하므로 먼저 흡수제로 제거(또는 고농도 염소계 전처리) 후 5,000 ppm(1:10 희석) 차아염소산나트륨으로 소독한다." },
          { ans: "wrong3", text: "4. 환경 표면의 HBV는 10분 이내 자연 사멸하므로 별도 화학 소독제 없이 건조 후 일반 진공청소기로 파편만 흡입한다." }
        ],
        wrongFeedback: "<strong>혈액매개감염 환경소독 원칙 위반!</strong> HBV는 건조된 혈액 속에서도 환경 표면에서 <strong>최소 7일 이상 생존</strong>하며, 혈액 유기물은 염소계 소독제를 불활성화합니다. 반드시 <strong>유기물 선제 흡수 제거 + 대량 유출 기준 고농도 염소계(1:10, 약 5,000 ppm) 소독제</strong>와 적절한 접촉시간이 필요합니다.",
        correctFeedback: "<strong>정확한 혈액매개감염 환경소독 판단입니다!</strong> HBV의 긴 환경 생존력과 유기물 간섭을 고려해 흡수 제거 후 적정 농도 차아염소산나트륨(약 5,000 ppm) 소독 원칙을 정확히 적용했습니다."
      },
      debriefCard: {
        tag: "🚨 HAI EMERGENCY · 혈액 대량 유출 (BLOOD SPILL)",
        title: "출입 통제 · PPE · 도구로 유리 제거 · 혈액 선제 흡수 & 염소계 소독",
        body: "B형간염 바이러스(HBV)는 건조된 혈액에서도 환경 표면에서 7일 이상 생존합니다. 혈액·유리 파편 유출 시 PPE를 착용하고 집게/빗자루로 유리를 손상성 폐기물통에 버린 뒤, 흡수제로 혈액을 먼저 제거하고 적정 농도의 차아염소산나트륨(대량 유출 시 약 5,000 ppm)으로 충분한 접촉시간 동안 소독합니다.",
        bundleItems: [
          "안전 확보: 주변 통제 + 장갑·가운·안면보호구 착용 + 깨진 유리는 반드시 집게/빗자루로 손상성 용기 폐기",
          "2단계 제독: 유기물(혈액)을 흡수제로 먼저 제거 → 차아염소산나트륨(염소계) 소독제 도포 및 접촉시간 준수",
          "마무리: 오염 폐기물은 격리/일반 의료폐기물 전용용기 밀봉 → PPE 탈의 후 철저한 손위생"
        ],
        reference: "CDC Guidelines for Environmental Infection Control · 질병관리청(KDCA) 의료기관 환경관리 지침"
      }
    }
  ];

  let lastPickedId = null;

  function pickForStage(stageId, seenIdsSet, focusMode = "balanced") {
    const universal = EMERGENCIES.filter((e) => e.scope === "universal");
    const icuOnly = EMERGENCIES.filter((e) => e.scope === "stage4-icu");
    const seen = seenIdsSet || new Set();

    // Focus-mode weighted domain preference (keeps ~25-30% opposite domain mixed in!)
    let preferredDomain = null;
    if (focusMode === "safety") {
      preferredDomain = Math.random() < 0.75 ? "safety" : "hai";
    } else if (focusMode === "hai") {
      preferredDomain = Math.random() < 0.70 ? "hai" : "safety";
    }

    let pool;
    if (stageId === "stage4-icu") {
      const allIcuPool = [...icuOnly, ...universal];
      const unseenIcu = icuOnly.filter((e) => !seen.has(e.id));
      const unseenDomain = preferredDomain
        ? allIcuPool.filter((e) => !seen.has(e.id) && e.domain === preferredDomain)
        : allIcuPool.filter((e) => !seen.has(e.id));

      if (focusMode === "hai" && unseenDomain.length > 0) {
        pool = unseenDomain;
      } else if (unseenIcu.length > 0 && Math.random() < 0.65) {
        pool = unseenIcu;
      } else if (unseenDomain.length > 0) {
        pool = unseenDomain;
      } else {
        pool = preferredDomain
          ? allIcuPool.filter((e) => e.domain === preferredDomain)
          : allIcuPool;
      }
    } else {
      const unseenDomain = preferredDomain
        ? universal.filter((e) => !seen.has(e.id) && e.domain === preferredDomain)
        : universal.filter((e) => !seen.has(e.id));
      const unseenAll = universal.filter((e) => !seen.has(e.id));
      if (unseenDomain.length > 0) {
        pool = unseenDomain;
      } else if (preferredDomain) {
        const domainPool = universal.filter((e) => e.domain === preferredDomain);
        pool = domainPool.length > 0 ? domainPool : (unseenAll.length > 0 ? unseenAll : universal);
      } else {
        pool = unseenAll.length > 0 ? unseenAll : universal;
      }
    }

    const filtered = pool.length > 1 ? pool.filter((e) => e.id !== lastPickedId) : pool;
    const chosen = filtered[Math.floor(Math.random() * filtered.length)] || EMERGENCIES[0];
    lastPickedId = chosen.id;
    return chosen;
  }

  const MOTION_META = {
    "emg-fire": {
      img: "assets/images/emg-fire.jpg",
      alt: "병원 복도 배전반 전기 화재 및 연기 발생 현장",
      fxClass: "fx-photo-fire",
      badge: "CODE RED · FIRE ALARM",
      telemetry: "SMOKE & ELECTRICAL FIRE DETECTED · R.A.C.E. PROTOCOL"
    },
    "emg-fall": {
      img: "assets/images/emg-fall.jpg",
      alt: "병실 침상 옆 바닥에 낙상한 환자 현장",
      fxClass: "fx-photo-fall",
      badge: "CODE FALL · PATIENT DOWN",
      telemetry: "SUDDEN FALL IMPACT · DO NOT LIFT BEFORE ASSESSMENT"
    },
    "emg-nsi": {
      img: "assets/images/emg-nsi.jpg",
      alt: "혈액 오염 채혈침에 찔린 의료진 장갑 현장 클로즈업",
      fxClass: "fx-photo-nsi",
      badge: "BLOODBORNE EXPOSURE · NSI",
      telemetry: "NEEDLESTICK INJURY · DO NOT SQUEEZE · WASH & REPORT"
    },
    "emg-self-extubation": {
      img: "assets/images/emg-self-extubation.jpg",
      alt: "중환자실 이탈된 기관내관(ETT) 및 분리된 인공호흡기 회로",
      fxClass: "fx-photo-airway",
      badge: "ICU AIRWAY · SELF-EXTUBATION",
      telemetry: "VENT DISCONNECT · SpO₂ 84% ↓↓ · STRIDOR"
    },
    "emg-cvc-dislodge": {
      img: "assets/images/emg-cvc-dislodge.jpg",
      alt: "중환자실 이탈된 중심정맥관(CVC) 및 드레싱 출혈 현장",
      fxClass: "fx-photo-cvc",
      badge: "ICU VASCULAR · CVC DISLODGED",
      telemetry: "CVC SELF-REMOVAL · BP 74/42 mmHg ↓ · VAE RISK"
    },
    "emg-transfusion": {
      img: "assets/images/emg-transfusion.jpg",
      alt: "수혈 중인 농축적혈구(RBC) 백 및 적색 경보 바이탈 모니터",
      fxClass: "fx-photo-tx",
      badge: "TRANSFUSION REACTION · STOP",
      telemetry: "BT 38.9°C ↑ · BP 84/50 mmHg ↓ · RIGORS / FLANK PAIN"
    },
    "emg-blood-spill": {
      img: "assets/images/emg-blood-spill.jpg",
      alt: "병원 바닥에 파손된 혈액 검체 튜브 및 혈액 대량 유출 현장",
      fxClass: "fx-photo-spill",
      badge: "BIOHAZARD · BLOOD SPILL",
      telemetry: "BROKEN GLASS & BLOOD SPILL (>30cm) · PPE & CHLORINE"
    }
  };

  function buildSceneMotionHtml(emergencyId) {
    const m = MOTION_META[emergencyId];
    if (!m) return "";
    return `
      <div class="emg-photo-stage ${m.fxClass}">
        <img class="emg-photo-img" src="${m.img}" alt="${m.alt}" />
        <div class="emg-photo-atmo"></div>
        <div class="emg-photo-vignette"></div>
        <div class="emg-photo-beacon">${m.badge}</div>
        <div class="emg-photo-telemetry">
          <span class="emg-tele-dot"></span>
          <span>${m.telemetry}</span>
        </div>
      </div>
    `;
  }

  function buildModalMotionViewport(emergencyId) {
    const inner = buildSceneMotionHtml(emergencyId);
    if (!inner) return "";
    return `
      <div class="emg-live-viewport" id="emg-live-viewport" data-emg-id="${emergencyId}">
        <span class="emg-live-pill">● LIVE INCIDENT</span>
        ${inner}
      </div>
    `;
  }

  window.SafeWardEmergencies = {
    all: EMERGENCIES,
    pickForStage,
    buildSceneMotionHtml,
    buildModalMotionViewport
  };
})();
