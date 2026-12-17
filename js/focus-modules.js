/* ==========================================================================
   CODE: SAFE WARD — Focus Mode (Balanced / Patient Safety / HAI) &
   Expanded Patient Safety + HAI Clinical Question Bank (Stages 1–5)
   All MCQs strictly follow NBME Anti-Cueing rules (balanced option length,
   plausible clinical distractors, role nuance, evidence-based debriefing).
   ========================================================================== */

(function () {
  "use strict";

  const FOCUS_META = {
    balanced: {
      id: "balanced",
      label: "⚖️ 반반 (균형)",
      short: "균형(50:50)",
      desc: "환자안전(50%) · 감염관리(50%) 균형 구성 (스테이지별 환자안전 보강 문항 포함)"
    },
    safety: {
      id: "safety",
      label: "🛡️ 환자안전 위주",
      short: "환자안전 위주",
      desc: "환자안전 집중(~70%) + 핵심 감염관리(~30%) 유지 · 환자안전 심화 2문항 추가"
    },
    hai: {
      id: "hai",
      label: "🦠 감염관리 위주",
      short: "감염관리 위주",
      desc: "감염관리 집중(~70%) + 핵심 환자안전(~30%) 유지 · 감염관리 심화 문항 추가"
    }
  };

  /*
   * Stage-by-stage mission mapping:
   * - baseDomains: maps each stage's original 4 missions to "safety" or "hai"
   * - safetyModeSwap: base HAI mission(s) replaced by expanded Patient Safety missions
   *   (keeping at least 1-2 core HAI missions so ~30% HAI remains!)
   * - haiModeSwap: base Safety mission replaced by expanded HAI mission
   *   (keeping at least 1 core Safety mission so ~30% Safety remains!)
   * - Each extra item has: id, domain, title, shortTag, slotDigitOverride (when swapping a base slot),
   *   docHeader, docBadge, docBodyHtml, questionTitle, prompt, noviceTip, choices (NBME balanced),
   *   correctFeedback, wrongFeedback, debriefCard.
   */
  const STAGE_FOCUS = {
    "stage1-ward": {
      baseDomains: { "m-med": "safety", "m-iv": "hai", "m-cre": "hai", "m-fall": "safety" },
      // In safety mode: swap m-cre (slot 2, digit "3") with ps1, plus add ps2 -> 4 Safety : 1 HAI (~75:25)
      // Wait: keep m-iv (WHO Hand Hygiene + PVC) as core HAI!
      safetySwaps: [{ baseId: "m-cre", slotIndex: 2, digit: "3", extraKey: "ps1" }],
      safetyBonusKeys: ["ps2"],
      // In balanced mode: all 4 base + ps1 -> 3 Safety : 2 HAI (~55:45)
      balancedBonusKeys: ["ps1"],
      // In hai mode: swap m-fall (slot 3, digit "5") with hai1 -> 3 HAI : 1 Safety (~75:25, keeping m-med as core Safety!)
      haiSwaps: [{ baseId: "m-fall", slotIndex: 3, digit: "5", extraKey: "hai1" }],
      haiBonusKeys: [],
      extras: {
        ps1: {
          id: "fx-s1-ps1",
          domain: "safety",
          title: "환자안전 심화 · 수혈 2인 교차확인 & 초기 15분 관찰",
          solvedSummary: "침상 옆 2인 혈액 교차확인 · 초기 15분 저속 주입 및 활력징후 관찰 완료",
          docHeader: "BLOOD BANK TRANSFUSION ORDER — WARD 702-A",
          docBadge: "HIGH-ALERT · RBC 수혈 안전",
          docBodyHtml: `
            <div class="doc-grid">
              <div class="doc-field"><label>환자 성명 / MRN</label><strong>김민수 (M/68) / 24-089142</strong></div>
              <div class="doc-field"><label>수혈 제제 / 혈액형</label><strong>Leukocyte-reduced RBC 1 Unit (A Rh+)</strong></div>
              <div class="doc-field"><label>최근 Hb 수치</label><strong>7.4 g/dL (위장관 잠혈 양성)</strong></div>
              <div class="doc-field"><label>수혈 전 상태</label><strong>BT 37.2°C · BP 124/76 · HR 86 bpm</strong></div>
            </div>
          `,
          noviceTip: "수혈 오류(ABO 부적합)는 치명적 적신호사건입니다. 반드시 <strong>환자 침상 옆에서 2인 교차확인</strong> 후 시작하고, 치명적 급성 용혈반응이 가장 흔한 <strong>초기 15분간 서서히 주입하며 면밀히 관찰</strong>해야 합니다.",
          questionTitle: "농축적혈구(RBC) 수혈 시작 전 확인 및 초기 모니터링 원칙",
          prompt: "702-A 환자에게 농축적혈구 1단위 수혈을 시작하려고 합니다. 4주기 급성기병원 인증기준(수혈 안전)에 가장 부합하는 절차는?",
          choices: [
            { ans: "wrong1", text: "1. 간호사실 스테이션에서 혼자 혈액백과 EMR을 대조한 뒤 병실로 이동해 시작하고, 1시간 뒤 활력징후를 첫 측정한다." },
            { ans: "correct", text: "2. 환자 침상 옆에서 2인이 2가지 지표·혈액형·교차시험·유효기간을 대조하고, 최초 15분간 저속 주입하며 활력징후를 관찰한다." },
            { ans: "wrong2", text: "3. 혈액이 차가워 오한을 줄 수 있으므로 전자레인지로 미지근하게 데운 뒤 30분 안에 전량을 신속 주입하여 마친다." },
            { ans: "wrong3", text: "4. 기존 항생제 수액 라인에 Y-포트로 함께 연결해 수혈을 시작하고, 환자가 불편감을 호소할 때만 활력징후를 측정한다." }
          ],
          correctFeedback: "<strong>정확한 수혈 안전 프로토콜입니다!</strong> 침상 옆 2인 독립 교차확인(환자 2지표·혈액번호·혈액형·교차시험·유효기간), 0.9% 생리식염수 단독 라인 사용, 수혈 시작 전 및 <strong>초기 15분 저속 주입·활력징후 재측정</strong>으로 급성 용혈반응을 조기 차단했습니다.",
          wrongFeedback: "<strong>수혈 안전 기준 위반!</strong> 수혈은 반드시 <strong>환자 침상 옆에서 2인이 교차확인</strong>해야 하며, 0.9% 생리식염수 외 다른 수액·약물과 혼합하거나 임의 가온해서는 안 됩니다. 치명적 급성 용혈반응은 대개 <strong>시작 후 15분 이내</strong> 발생하므로 초기 15분 저속 주입과 활력징후 확인이 필수입니다.",
          debriefCard: {
            tag: "🛡️ PATIENT SAFETY · 수혈 안전 번들 (IPSG 1 & 4주기 인증)",
            title: "침상 옆 2인 교차확인 · 0.9% NS 단독 라인 & 최초 15분 집중 관찰",
            body: "ABO 부적합 수혈은 치명적 적신호사건으로, 반드시 환자 침상 옆에서 2인의 의료진이 환자 2지표·혈액형·교차시험·혈액번호·유효기간을 소리 내어 교차확인해야 합니다. 시작 후 최초 15분간 저속(약 1~2 mL/min) 주입하며 활력징후와 이상반응을 면밀히 관찰합니다.",
            bundleItems: [
              "침상 옆 2인 교차확인: 성명·등록번호·혈액형·교차시험 결과·혈액번호·유효기간 대조",
              "단독 라인 유지: 0.9% 생리식염수 외 약물·포도당·하트만 수액 혼합 금지, 출고 후 30분 내 시작·4시간 내 완료",
              "초기 15분 관찰: 수혈 전·시작 15분 후·종료 시 활력징후 측정 및 발열·오한·요통·호흡곤란 즉시 감시"
            ],
            reference: "의료기관평가인증원 4주기 급성기병원 인증기준(수혈관리) · 보건복지부 수혈가이드라인(제5판)"
          }
        },
        ps2: {
          id: "fx-s1-ps2",
          domain: "safety",
          title: "환자안전 심화 · 욕창 예방 번들 & 근접오류(Near Miss) 보고",
          solvedSummary: "Braden 고위험 2시간 체위변경 · 비처벌적 근접오류(KOPS) 보고 원칙 확인",
          docHeader: "WARD 702-A · SKIN & PATIENT SAFETY AUDIT",
          docBadge: "PRESSURE INJURY & KOPS",
          docBodyHtml: `
            <div class="doc-grid">
              <div class="doc-field"><label>Braden 욕창 위험 점수</label><strong style="color:#dc2626;">12점 (고위험군 ≤12점 · 침상 안정)</strong></div>
              <div class="doc-field"><label>천골(Sacrum) 피부 관찰</label><strong>손가락 압박 시 창백해지지 않는 국소 발적(1단계 욕창 의심)</strong></div>
              <div class="doc-field"><label>금일 근접오류(Near Miss)</label><strong>동명이인 Cefazolin 오준비 — 투여 직전 발견해 환자 위해 없음</strong></div>
              <div class="doc-field"><label>야간 간호 인계 확인</label><strong>체위변경 4시간 미시행 · 사고 보고 여부 미정</strong></div>
            </div>
          `,
          noviceTip: "환자에게 실제 피해가 발생하지 않았더라도(근접오류, Near Miss) <strong>비처벌적 환자안전 보고 시스템</strong>에 등록해야 병원 전체의 재발 방지 개선으로 이어집니다. 1단계 욕창 부위는 <strong>마사지 금지</strong>입니다!",
          questionTitle: "Braden 12점 욕창 예방 중재 및 동명이인 근접오류(Near Miss) 보고 원칙",
          prompt: "천골부 비창백성 발적이 관찰되고 동명이인 오투약을 직전에 차단한 상황에서, 가장 올바른 환자안전 조치는?",
          choices: [
            { ans: "wrong1", text: "1. 혈액순환을 돕기 위해 발적된 천골 부위를 강하게 마사지하고, 실제 오투약은 없었으므로 안전 보고서는 생략한다." },
            { ans: "wrong2", text: "2. 4시간마다 체위를 변경하고 도넛형 방석을 천골 아래에 받쳐주며, 약품을 오준비한 직원을 징계 보고한다." },
            { ans: "correct", text: "3. 발적 부위 마사지를 피하고 최소 2시간마다 체위변경·압력분산 중재를 시행하며, 근접오류도 비처벌적 안전보고에 등록한다." },
            { ans: "wrong3", text: "4. 피부가 벗겨지지 않았으므로 별도 드레싱이나 체위변경 없이 관찰만 하고, 동명이인 오류는 구두 주의로만 종결한다." }
          ],
          correctFeedback: "<strong>모범적인 환자안전 문화와 욕창 예방 중재입니다!</strong> 1단계 욕창 부위 마사지·도넛형 쿠션 금지, <strong>2시간 체위변경·압력분산</strong>, 그리고 위해가 없었던 <strong>근접오류(Near Miss)의 비처벌적 보고</strong>를 정확히 선택했습니다.",
          wrongFeedback: "<strong>욕창 예방 및 안전문화 원칙 위반!</strong> 비창백성 발적 부위를 마사지하거나 도넛형 방석을 쓰면 심부 미세혈관 허혈이 악화됩니다. 또한 <strong>근접오류(Near Miss)</strong>는 개인 문책이 아닌 시스템 개선을 위해 반드시 비처벌적 환자안전보고 시스템에 보고해야 합니다.",
          debriefCard: {
            tag: "🛡️ PATIENT SAFETY · 욕창 예방 번들 & 비처벌적 안전 보고",
            title: "Braden 고위험군 2시간 체위변경(마사지 금지) & 근접오류(Near Miss) 보고",
            body: "욕창 고위험 환자(Braden ≤12점)는 뼈 돌출부 마사지와 도넛형 기구를 금하고 최소 2시간마다 체위변경·압력분산 매트리스·피부 습기 관리를 적용합니다. 투여 직전 차단한 근접오류도 비처벌적 보고를 통해 동명이인 라벨 시스템 개선으로 연결해야 합니다.",
            bundleItems: [
              "욕창 예방 번들: Braden 평가 → 최소 2시간 체위변경 → 압력분산 지지면 → 뼈 돌출부 마사지·도넛형 기구 금지",
              "근접오류(Near Miss) 보고: 실제 위해가 없더라도 비처벌적 원내 안전보고 및 KOPS 공유로 재발 원인 제거"
            ],
            reference: "NPIAP/EPUAP 욕창 예방·치료 국제지침 · 환자안전법(KOPS) · 4주기 급성기병원 인증기준 1.5"
          }
        },
        hai1: {
          id: "fx-s1-hai1",
          domain: "hai",
          title: "감염관리 심화 · C. difficile 아포 손위생 & 염소계 환경소독",
          solvedSummary: "C. difficile 물과 비누 40~60초 손위생 · 차아염소산나트륨 환경소독 원칙 확인",
          docHeader: "INFECTION CONTROL CONSULT — WARD 702-A",
          docBadge: "SPORE-FORMING MDRO · C. DIFF",
          docBodyHtml: `
            <div class="doc-grid">
              <div class="doc-field"><label>추가 증상</label><strong style="color:#dc2626;">항생제 투여 후 하루 5회 수양성 설사 발생</strong></div>
              <div class="doc-field"><label>대변 검사 결과</label><strong>Clostridioides difficile Toxin A/B POSITIVE</strong></div>
            </div>
          `,
          noviceTip: "알코올 손소독제(ABHR)는 <strong>C. difficile 아포(Spore)를 사멸시키지 못합니다!</strong> 반드시 물과 비누로 40~60초간 물리적으로 씻어내고, 환경 표면은 아포 사멸력이 있는 <strong>차아염소산나트륨(염소계)</strong>으로 소독해야 합니다.",
          questionTitle: "Clostridioides difficile 설사 환자 접촉 후 손위생 및 병실 환경소독 원칙",
          prompt: "항생제 관련 C. difficile 독소 양성 설사 환자를 간호하고 장갑을 벗은 직후, 가장 올바른 감염관리 조치는?",
          choices: [
            { ans: "wrong1", text: "1. 장갑을 착용했으므로 별도 손위생 없이 병실을 나오고, 화장실 손잡이는 70% 알코올 티슈로 닦아 소독한다." },
            { ans: "correct", text: "2. 알코올 소독제는 아포에 효과가 없으므로 물과 비누로 40~60초 세척하고, 병실 환경은 염소계 소독제로 소독한다." },
            { ans: "wrong2", text: "3. 알코올 기반 손소독제(ABHR)를 평소보다 두 배 양으로 60초간 문지르면 아포가 사멸되므로 물 세척은 생략한다." },
            { ans: "wrong3", text: "4. 비말주의를 적용해 수술용 마스크만 착용하고, 공용 변기와 침대 난간은 일반 중성세제로만 닦아 관리한다." }
          ],
          correctFeedback: "<strong>정확한 C. difficile 아포 감염관리입니다!</strong> 알코올은 아포를 죽이지 못하므로 <strong>물과 비누 40~60초 기계적 세척</strong>과 <strong>차아염소산나트륨(염소계) 아포 사멸 환경소독</strong> 및 접촉주의가 필수입니다.",
          wrongFeedback: "<strong>아포 형성균 감염관리 원칙 위반!</strong> C. difficile과 노로바이러스는 알코올 손소독제에 저항성을 보입니다. 반드시 <strong>물과 비누 40~60초 손위생</strong>과 <strong>염소계(차아염소산나트륨) 환경소독</strong>을 적용해야 합니다.",
          debriefCard: {
            tag: "🦠 HAI DEEP-DIVE · C. difficile 손위생 예외 & 환경소독",
            title: "아포 형성균(C. difficile) — 물과 비누 40~60초 & 염소계 소독제",
            body: "알코올 기반 손소독제(ABHR)는 대부분의 세균·바이러스에 효과적이지만 C. difficile 아포에는 살균력이 없습니다. 접촉주의(가운·장갑)와 함께 반드시 물과 비누로 40~60초 손위생을 수행하고, 병실 표면은 차아염소산나트륨(염소계) 등 아포 사멸 소독제로 관리합니다.",
            bundleItems: [
              "손위생 예외: C. difficile·노로바이러스 유행/설사 환자 접촉 후 물과 비누 40~60초 세척 필수",
              "환경소독: 침대 난간·변기·호출벨 등 고빈도 접촉 표면에 차아염소산나트륨(염소계) 소독제 적용"
            ],
            reference: "SHEA/IDSA/APIC C. difficile Prevention Compendium (2023) · WHO Hand Hygiene Guidelines"
          }
        }
      }
    },

    "stage2-outpatient": {
      baseDomains: { "m-tb": "hai", "m-specimen": "safety", "m-injection": "hai", "m-readback": "safety" },
      // Safety mode: keep m-tb (Airborne TB) as core HAI, swap m-injection (slot 2, digit "1") with ps1 + add ps2
      safetySwaps: [{ baseId: "m-injection", slotIndex: 2, digit: "1", extraKey: "ps1" }],
      safetyBonusKeys: ["ps2"],
      balancedBonusKeys: ["ps1"],
      // HAI mode: keep m-specimen (IPSG 1) as core Safety, swap m-readback (slot 3, digit "4") with hai1
      haiSwaps: [{ baseId: "m-readback", slotIndex: 3, digit: "4", extraKey: "hai1" }],
      haiBonusKeys: [],
      extras: {
        ps1: {
          id: "fx-s2-ps1",
          domain: "safety",
          title: "환자안전 심화 · 외래 투약 조정(Medication Reconciliation)",
          solvedSummary: "CKD 환자 타원 복용약(NSAIDs·Metformin) 누락 차단 및 투약 조정 완료",
          docHeader: "OUTPATIENT MEDICATION RECONCILIATION — CLINIC 204",
          docBadge: "POLYPHARMACY · CKD SAFETY",
          docBodyHtml: `
            <div class="doc-grid">
              <div class="doc-field"><label>환자 / 신기능</label><strong>박정훈 (M/54, #25-114208) · eGFR 38 mL/min (CKD 3b)</strong></div>
              <div class="doc-field"><label>본원 신규 예정 검사</label><strong>흉부 조영증강 CT (요오드 조영제 투여 예정)</strong></div>
              <div class="doc-field"><label>환자 지참 타원 약봉투</label><strong style="color:#dc2626;">Metformin 1,000mg bid · 관절염 소염진통제(Naproxen)</strong></div>
              <div class="doc-field"><label>본원 EMR 지참약 기록</label><strong style="color:#dc2626;">미입력 (복용 중인 타원 약물 누락)</strong></div>
            </div>
          `,
          noviceTip: "<strong>투약 조정(Medication Reconciliation)</strong>은 환자가 타 병원·약국에서 복용 중인 모든 약을 정확히 파악해 중복 투약, 신독성 약물(NSAIDs), 조영제 병용 시 <strong>Metformin 유산산증</strong> 위험을 사전에 차단하는 핵심 환자안전 활동입니다.",
          questionTitle: "외래 CKD 환자 조영 CT 전 투약 조정(Medication Reconciliation) 판단",
          prompt: "eGFR 38인 외래 환자가 타원에서 Metformin과 NSAIDs를 복용 중이며 조영증강 CT가 예정되어 있습니다. 가장 올바른 환자안전 조치는?",
          choices: [
            { ans: "wrong1", text: "1. 타원 약물은 본원 처방이 아니므로 EMR에 입력할 필요가 없으며, 예정대로 오늘 조영 CT를 진행하고 약을 유지한다." },
            { ans: "correct", text: "2. 타원 복용약 전체를 EMR에 투약 조정 기록하고, 주치의와 상의해 신독성 NSAIDs 중단 및 조영 CT 전후 Metformin 보류·신기능 추적을 계획한다." },
            { ans: "wrong2", text: "3. 혈당 상승이 우려되므로 Metformin은 검사 당일에도 두 배로 유지하고, 소염진통제만 1일 중단한 뒤 조영제를 투여한다." },
            { ans: "wrong3", text: "4. 약물 조정은 입원 환자에게만 적용되는 기준이므로 외래에서는 구두로만 물을 많이 마시라고 안내하고 종결한다." }
          ],
          correctFeedback: "<strong>정확한 외래 투약 조정(Medication Reconciliation)입니다!</strong> 타원 지참약(Metformin·NSAIDs)의 EMR 통합 기록, 신독성 약물 회피, eGFR 저하 환자의 요오드 조영제 전후 <strong>Metformin 일시 중단 및 신기능 재평가</strong>로 급성신손상과 유산산증을 예방했습니다.",
          wrongFeedback: "<strong>투약 조정 원칙 위반!</strong> 진료 이행 시점(외래·입원·전과·퇴원)마다 타원 약물까지 포함한 정확한 <strong>투약 조정</strong>이 필수입니다. CKD 환자에서 NSAIDs는 신기능을 악화시키며, 조영제 투여 시 Metformin은 유산산증 위험으로 보류 및 48시간 후 신기능 확인이 필요합니다.",
          debriefCard: {
            tag: "🛡️ PATIENT SAFETY · 투약 조정 (Medication Reconciliation)",
            title: "타원 지참약 통합 확인 · CKD 신독성(NSAIDs) & 조영제 Metformin 관리",
            body: "투약 조정은 진료 전환 시점마다 환자의 실제 복용약 목록을 대조해 중복·누락·상호작용을 차단하는 국제 환자안전 표준입니다. CKD 환자에서는 NSAIDs 신독성과 요오드 조영제 병용 시 Metformin 보류 및 48시간 후 eGFR 재확인이 중요합니다.",
            bundleItems: [
              "전환기 투약 조정: 외래·입원·전동·퇴원 시 타원 처방약·일반의약품(OTC)·건강기능식품까지 EMR 대조",
              "고위험 상호작용 차단: eGFR 저하 환자 NSAIDs 회피 · 조영제 투여 시 Metformin 일시 중단 및 신기능 추적"
            ],
            reference: "WHO High 5s Medication Accuracy (MedRec) · ACR Manual on Contrast Media · 4주기 인증기준 4.3"
          }
        },
        ps2: {
          id: "fx-s2-ps2",
          domain: "safety",
          title: "환자안전 심화 · 외래 침습 시술 사전 동의서 & 타임아웃",
          solvedSummary: "의사 직접 설명 사전 동의서(Informed Consent) · 외래 시술 직전 타임아웃 확인",
          docHeader: "OUTPATIENT PROCEDURE CONSENT — CLINIC 204",
          docBadge: "INFORMED CONSENT · TIME OUT",
          docBodyHtml: `
            <div class="doc-grid">
              <div class="doc-field"><label>예정 시술</label><strong>우측 흉수천자 (Right Diagnostic Thoracentesis)</strong></div>
              <div class="doc-field"><label>동의서 확인 상태</label><strong style="color:#dc2626;">시술명·합병증 설명란 공백 · 간호사가 대신 서명만 받으려 함</strong></div>
              <div class="doc-field"><label>부위 확인</label><strong>영상상 우측 흉수 확인 · 시술 직전 타임아웃 미시행</strong></div>
              <div class="doc-field"><label>항혈전제 복용력</label><strong>확인 필요 (출혈 위험 평가 전)</strong></div>
            </div>
          `,
          noviceTip: "침습적 시술의 <strong>사전 동의서(Informed Consent)</strong>는 반드시 <strong>시술 의사가 직접</strong> 목적·방법·대안·합병증을 설명하고 서명을 받아야 하며, 외래 처치실 시술이라도 직전에 <strong>타임아웃(환자·부위·시술명 확인)</strong>을 수행해야 합니다.",
          questionTitle: "외래 침습적 시술 전 사전 동의서(Informed Consent) 및 타임아웃 원칙",
          prompt: "외래 처치실에서 우측 흉수천자를 앞두고 동의서 설명이 누락된 상태입니다. 환자안전 기준에 가장 올바른 조치는?",
          choices: [
            { ans: "wrong1", text: "1. 외래 일정이 밀려 있으므로 간호사가 합병증을 간단히 설명하고 서명을 받은 뒤 시술을 즉시 시작한다." },
            { ans: "wrong2", text: "2. 수술실 전신마취 수술이 아닌 외래 국소마취 시술이므로 동의서와 타임아웃 절차는 생략해도 무방하다." },
            { ans: "correct", text: "3. 시술 시작을 잠시 멈추고 의사가 직접 목적·합병증·대안을 설명해 동의서 서명을 완료한 뒤, 시술 직전 타임아웃을 시행한다." },
            { ans: "wrong3", text: "4. 시술을 먼저 끝낸 뒤 환자 상태가 안정되면 사후에 설명하고 동의서 날짜를 소급하여 서명받는다." }
          ],
          correctFeedback: "<strong>정확한 침습적 시술 안전 기준입니다!</strong> 외래·병동 침습적 시술에도 수술실과 동일하게 <strong>의사의 직접 설명·사전 동의서</strong>와 <strong>시술 직전 타임아웃(환자 2지표·부위·시술명·출혈 위험)</strong>이 필수입니다.",
          wrongFeedback: "<strong>IPSG 4 및 의료법 설명의무 위반!</strong> 침습적 시술의 설명은 의사의 고유 의무이며 간호사 대리 설명이나 사후 서명은 허용되지 않습니다. 또한 외래 시술에서도 좌우 혼동을 막기 위한 <strong>시술 전 타임아웃</strong>이 필수입니다.",
          debriefCard: {
            tag: "🛡️ PATIENT SAFETY · 침습적 시술 동의서 & 외래 타임아웃",
            title: "의사 직접 설명 사전 동의서(Informed Consent) & 침습 시술 타임아웃",
            body: "흉수천자·복수천자·중심정맥관 등 침습적 시술은 수술실 밖 외래·병동에서도 의사가 직접 시술 목적·합병증·대안을 설명해 사전 동의를 받아야 하며, 시술 직전 환자 2지표·정확한 좌우 부위·시술명·항응고제 복용 여부를 타임아웃으로 검증합니다.",
            bundleItems: [
              "사전 동의서: 의사 직접 설명(목적·방법·합병증·대안) 및 시술 전 서명 완료(대리 설명·사후 서명 금지)",
              "외래 타임아웃: 시술 직전 정확한 환자(2지표)·정확한 부위(좌우)·시술명·출혈/알레르기 위험 최종 확인"
            ],
            reference: "의료기관평가인증원 4주기 인증기준 1.3 · 2.2(동의서) · JCI IPSG 4 (Universal Protocol)"
          }
        },
        hai1: {
          id: "fx-s2-hai1",
          domain: "hai",
          title: "감염관리 심화 · Spaulding 의료기구 재처리(멸균 vs 소독)",
          solvedSummary: "Spaulding 분류별(고위험 멸균·준위험 HLD·비위험 LLD) 재처리 기준 확인",
          docHeader: "OUTPATIENT STERILIZATION AUDIT — CLINIC 204",
          docBadge: "SPAULDING CLASSIFICATION",
          docBodyHtml: `
            <div class="doc-grid">
              <div class="doc-field"><label>재처리 대상 A (고위험)</label><strong>피부 봉합용 포셉·생검 겸자 (무균 조직·혈관 접촉)</strong></div>
              <div class="doc-field"><label>재처리 대상 B (준위험)</label><strong>연성 기관지경·후두경 날 (점막 접촉)</strong></div>
              <div class="doc-field"><label>재처리 대상 C (비위험)</label><strong>혈압계 커프·청진기 (손상 없는 피부 접촉)</strong></div>
              <div class="doc-field"><label>현장 이상 발견</label><strong style="color:#dc2626;">생검 겸자를 알코올 솜으로만 닦아 재사용 시도</strong></div>
            </div>
          `,
          noviceTip: "<strong>Spaulding 분류</strong>: 무균 조직·혈관 접촉(<strong>고위험</strong>) = <strong>멸균(Sterilization)</strong>, 점막 접촉(<strong>준위험</strong>) = <strong>높은 수준 소독(HLD)</strong> 이상, 정상 피부 접촉(<strong>비위험</strong>) = 낮은/중간 수준 소독!",
          questionTitle: "Spaulding 분류에 따른 외래 의료기구 재처리(멸균·소독) 원칙",
          prompt: "외래에서 사용한 생검 겸자(조직 접촉)와 연성 내시경(점막 접촉)의 재처리 방법으로 가장 올바른 것은?",
          choices: [
            { ans: "wrong1", text: "1. 생검 겸자는 70% 알코올로 3분간 닦아 재사용하고, 연성 내시경은 물과 중성세제로만 세척해 보관한다." },
            { ans: "correct", text: "2. 무균 조직 접촉 생검 겸자는 철저한 세척 후 멸균(Sterilization)하고, 점막 접촉 연성 내시경은 최소 높은 수준 소독(HLD)을 적용한다." },
            { ans: "wrong2", text: "3. 소독제에 바로 담그면 유기물이 녹으므로 사전 세척을 생략하고, 혈압계 커프까지 모두 고압증기멸균을 시행한다." },
            { ans: "wrong3", text: "4. 점막에만 닿는 내시경은 비위험 기구로 분류되므로 환자 사이에 마른 거즈로만 닦고 하루 끝에 한 번 소독한다." }
          ],
          correctFeedback: "<strong>정확한 Spaulding 기구 재처리 원칙입니다!</strong> 소독·멸균 전 <strong>유기물 사전 세척</strong>을 선행하며, 고위험 기구(생검 겸자)는 <strong>멸균</strong>, 준위험 기구(내시경)는 <strong>높은 수준 소독(HLD)</strong> 이상을 적용해야 합니다.",
          wrongFeedback: "<strong>의료기구 재처리 원칙 위반!</strong> 혈액·무균 조직에 닿는 생검 겸자(고위험 기구)를 알코올 소독만으로 재사용하면 치명적 원내 감염을 유발합니다. 반드시 세척 후 <strong>고위험=멸균, 준위험=높은 수준 소독(HLD), 비위험=낮은 수준 소독</strong>을 준수해야 합니다.",
          debriefCard: {
            tag: "🦠 HAI DEEP-DIVE · Spaulding 의료기구 소독·멸균 기준",
            title: "고위험(멸균) · 준위험(높은 수준 소독) · 비위험(낮은 수준 소독)",
            body: "모든 재처리 기구는 유기물 제거를 위한 사전 세척이 필수이며, 감염 위험도에 따라 고위험 기구(무균 조직·혈관 접촉)는 멸균, 준위험 기구(점막 접촉 내시경 등)는 최소 높은 수준 소독(HLD), 비위험 기구(정상 피부 접촉)는 낮은~중간 수준 소독을 적용합니다.",
            bundleItems: [
              "사전 세척 필수: 혈액·단백질 잔류 시 소독·멸균 효과 무력화",
              "Spaulding 3단계: 고위험(생검겸자·수술기구)→멸균 / 준위험(내시경·후두경)→HLD 이상 / 비위험(혈압계·청진기)→LLD"
            ],
            reference: "질병관리청(KDCA) 의료기관 사용 기구 및 물품 소독 지침 · CDC Guideline for Disinfection and Sterilization"
          }
        }
      }
    },

    "stage3-er": {
      baseDomains: { "m-culture": "hai", "m-sepsis": "hai", "m-highalert": "safety", "m-triage-ipass": "safety" },
      // Safety mode: keep m-culture (Blood Culture + 1h Abx) as core HAI, swap m-sepsis (slot 1, digit "6") with ps1 + add ps2
      safetySwaps: [{ baseId: "m-sepsis", slotIndex: 1, digit: "6", extraKey: "ps1" }],
      safetyBonusKeys: ["ps2"],
      balancedBonusKeys: ["ps1"],
      // HAI mode: keep m-highalert (IPSG 3 KCl) as core Safety, swap m-triage-ipass (slot 3, digit "5") with hai1
      haiSwaps: [{ baseId: "m-triage-ipass", slotIndex: 3, digit: "5", extraKey: "hai1" }],
      haiBonusKeys: [],
      extras: {
        ps1: {
          id: "fx-s3-ps1",
          domain: "safety",
          title: "환자안전 심화 · 응급 아나필락시스 즉각 처치 (Epinephrine IM)",
          solvedSummary: "원인 약물 즉시 중단 · 1차 최우선 Epinephrine 외측광근 IM 투여 원칙 확인",
          docHeader: "ER BAY 3 · ACUTE DRUG REACTION ALERT",
          docBadge: "ANAPHYLAXIS · EMERGENCY SAFETY",
          docBodyHtml: `
            <div class="doc-grid">
              <div class="doc-field"><label>발생 상황</label><strong style="color:#dc2626;">항생제 정주 3분 후 전신 두드러기·입술 부종·천명음 발생</strong></div>
              <div class="doc-field"><label>급변 활력징후</label><strong style="color:#dc2626;">BP 76/44 mmHg · HR 136 bpm · SpO₂ 89%</strong></div>
            </div>
          `,
          noviceTip: "아나필락시스 쇼크의 유일한 생명 구제 1차 약제는 항히스타민이나 스테로이드가 아닌 <strong>에피네프린(Epinephrine 0.3~0.5 mg) 대퇴 외측광근 근육주사(IM)</strong>입니다!",
          questionTitle: "항생제 투여 직후 아나필락시스 쇼크 발생 시 최우선 1차 약물 안전 조치",
          prompt: "정맥 항생제 주입 3분 만에 두드러기·천명음·저혈압(76/44)이 급격히 발생한 즉시 최우선 조치는?",
          choices: [
            { ans: "wrong1", text: "1. 항생제 주입 속도를 절반으로 줄인 뒤 경구 항히스타민제와 스테로이드를 먼저 투여하고 15분간 혈압을 관찰한다." },
            { ans: "correct", text: "2. 원인 항생제를 즉시 중단하고 Epinephrine 0.3~0.5 mg을 대퇴 외측광근에 근육주사(IM)하며, 앙와위·고농도 산소·수액 소생을 시행한다." },
            { ans: "wrong2", text: "3. 호흡을 편하게 하도록 환자를 90도 똑바로 일으켜 앉힌 뒤, 에피네프린 원액(1:1,000) 1 mg을 희석 없이 정맥 일시주사(IV Push)한다." },
            { ans: "wrong3", text: "4. 알레르기 피부반응 검사가 음성이었으므로 단순 불안 발작으로 판단해 진정제를 투여하고 항생제 주입을 마친다." }
          ],
          correctFeedback: "<strong>생명을 살리는 정확한 아나필락시스 대응입니다!</strong> 원인 약물 즉각 중단 + <strong>1차 약제 Epinephrine(1:1,000) 0.3~0.5 mg 대퇴 외측광근 IM</strong> + 앙와위/하지 거상·산소·수액 소생(원액 IV Push는 치명적 부정맥 위험으로 금지!)을 정확히 선택했습니다.",
          wrongFeedback: "<strong>아나필락시스 치명적 지연/투약 오류!</strong> 항히스타민·스테로이드는 초기 쇼크를 막지 못하며, 에피네프린 원액(1:1,000)을 희석 없이 정맥 주사(IV Push)하면 치명적 부정맥·심근허혈을 유발합니다. 최우선은 <strong>원인 약물 중단 + Epinephrine IM(대퇴 외측광근)</strong>입니다.",
          debriefCard: {
            tag: "🛡️ PATIENT SAFETY · 아나필락시스 쇼크 투약 안전",
            title: "즉각 원인 중단 · 1차 약제 Epinephrine IM(외측광근) · 원액 IV Push 금지",
            body: "아나필락시스 의심 시 지체 없이 원인 약물을 중단하고 1차 약제인 Epinephrine(1:1,000) 0.3~0.5 mg을 대퇴 외측광근에 근육주사(IM)합니다. 원액의 무희석 정맥 일시주사(IV Push)는 치명적 심부정맥을 일으키며, 환자를 갑자기 일으켜 세우면 빈 심실 증후군으로 심정지가 유발될 수 있습니다.",
            bundleItems: [
              "즉각 중단 & 1차 약제: 원인 약물 중단 → Epinephrine 0.3~0.5 mg(성인) 대퇴 외측광근 IM (5~15분 간격 재투여 가능)",
              "투약 안전 경고: Epinephrine 1:1,000 원액 무희석 IV Push 절대 금지 · 항히스타민/스테로이드는 보조 요법",
              "체위 및 지지: 앙와위(갑작스런 기립 금지) + 고농도 산소 + 정질액 급속 수액 소생"
            ],
            reference: "WAO Anaphylaxis Guidance (2020/2024) · 대한천식알레르기학회 아나필락시스 진료지침 · ISMP"
          }
        },
        ps2: {
          id: "fx-s3-ps2",
          domain: "safety",
          title: "환자안전 심화 · 응급실 신체보호대 안전 기준 (최후 수단 & 사정)",
          solvedSummary: "신체보호대 대체중재 선행 · 의사 처방 · 2시간 순환 사정 및 침대 프레임 고정 확인",
          docHeader: "ER BAY 3 · PHYSICAL RESTRAINT SAFETY PROTOCOL",
          docBadge: "PATIENT RIGHTS & RESTRAINT SAFETY",
          docBodyHtml: `
            <div class="doc-grid">
              <div class="doc-field"><label>환자 상태</label><strong>고열·저산소성 섬망으로 정맥관·산소마스크를 반복 잡아당김</strong></div>
              <div class="doc-field"><label>안전 점검 항목</label><strong>신체보호대 적용 요건 · 고정 위치 · 순환/피부 모니터링 주기</strong></div>
            </div>
          `,
          noviceTip: "신체보호대는 <strong>대체중재(원인 교정·보호자 동반·진정 평가)를 우선 시도한 뒤 최후의 수단</strong>으로 의사 처방 하에 적용하며, <strong>침대 난간이 아닌 움직이지 않는 침대 프레임에 풀기 쉬운 매듭</strong>으로 고정하고 최소 2시간마다 순환·피부를 사정해야 합니다.",
          questionTitle: "응급실 섬망 환자 신체보호대(Physical Restraint) 안전 적용 기준",
          prompt: "생명유지 라인을 반복 발거하려는 섬망 환자에서 대체중재가 실패해 일시적 신체보호대를 고려할 때, 4주기 인증기준에 가장 옳은 것은?",
          choices: [
            { ans: "wrong1", text: "1. 간호 인력이 부족할 때 예방 차원에서 미리 적용하고, 침대 난간(가이드레일)에 단단히 묶어 풀리지 않게 유지한다." },
            { ans: "wrong2", text: "2. 의사 처방 없이 PRN(필요시)으로 상시 적용해 두고, 환자가 조용히 자면 8시간마다 한 번씩 손목 피부만 확인한다." },
            { ans: "correct", text: "3. 저산소·통증 등 원인 교정과 대체중재 후 의사 처방·설명을 거쳐 침대 프레임에 고정하고, 최소 2시간마다 순환·피부를 사정한다." },
            { ans: "wrong3", text: "4. 보호대 적용 중에는 환자 안전을 위해 식사·배설이나 관절 운동을 생략하고 퇴원할 때까지 연속 유지한다." }
          ],
          correctFeedback: "<strong>정확한 신체보호대 환자안전 기준입니다!</strong> 원인 교정·대체중재 선행 → 의사 처방(PRN 금지)·설명 → <strong>침대 난간이 아닌 침대 프레임에 퀵릴리즈 매듭 고정</strong> → 최소 2시간마다 순환·피부·욕구 사정 및 조기 해제 원칙을 완벽히 지켰습니다.",
          wrongFeedback: "<strong>신체보호대 안전 기준 위반!</strong> 침대 난간에 보호대를 묶으면 난간을 내릴 때 심각한 골절·질식 사고가 발생합니다. 반드시 <strong>대체중재 선행 → 의사 처방(PRN 금지) → 침대 프레임 고정 → 최소 2시간마다 순환·피부 사정 및 신속 해제</strong>를 준수해야 합니다.",
          debriefCard: {
            tag: "🛡️ PATIENT SAFETY · 신체보호대(Physical Restraint) 안전 관리",
            title: "최후 수단 원칙 · 침대 프레임 고정(난간 금지) · 2시간 순환/피부 사정",
            body: "신체보호대는 저산소증·통증·섬망 원인 교정 등 대체중재 실패 시 최후의 수단으로 의사 처방(PRN 금지) 하에 최소 시간만 적용합니다. 난간이 아닌 침대 프레임에 쉽게 풀리는 매듭으로 고정하고 최소 2시간마다 말초순환·피부·신체적 욕구를 사정합니다.",
            bundleItems: [
              "선행 원칙: 원인(저산소·통증·요폐) 교정 및 대체중재 우선 → 의사 구체적 처방(PRN 불가) 및 설명·동의",
              "고정 및 사정: 침대 난간 고정 절대 금지(침대 프레임 고정) · 최소 2시간마다 순환·피부·해제 가능성 재평가"
            ],
            reference: "의료기관평가인증원 4주기 급성기병원 인증기준 2.3(신체보호대) · JCI COP"
          }
        },
        hai1: {
          id: "fx-s3-hai1",
          domain: "hai",
          title: "감염관리 심화 · 수막구균 노출 의료진 화학예방요법(PEP)",
          solvedSummary: "수막구균 무방비 기도삽관 노출 시 24시간 내 화학예방요법 & 격리 해제 기준 확인",
          docHeader: "INFECTION CONTROL — MENINGOCOCCAL EXPOSURE",
          docBadge: "POST-EXPOSURE CHEMOPROPHYLAXIS",
          docBodyHtml: `
            <div class="doc-grid">
              <div class="doc-field"><label>확진 병원체</label><strong style="color:#dc2626;">Neisseria meningitidis (수막구균성 수막염)</strong></div>
              <div class="doc-field"><label>노출 경위</label><strong>초기 기도삽관 보조 중 마스크 없이 구강 분비물에 근접 노출된 직원 1명 발생</strong></div>
            </div>
          `,
          noviceTip: "수막구균 환자의 기도 분비물에 무방비(마스크 미착용)로 근접 노출(삽관·흡인·구강대 구강)된 의료진은 <strong>가능한 빨리(24시간 이내) 화학예방요법(Ciprofloxacin/Rifampin/Ceftriaxone)</strong>을 투여하며, 환자는 효과적 항생제 시작 후 <strong>24시간 경과 시 비말주의 해제</strong>가 가능합니다.",
          questionTitle: "수막구균성 수막염 기도 분비물 노출 의료진 대응 및 환자 격리 해제 기준",
          prompt: "수막구균성 수막염 환자의 기도삽관 중 마스크 없이 분비물에 직접 노출된 의료진과 환자 격리에 대한 가장 올바른 조치는?",
          choices: [
            { ans: "wrong1", text: "1. 노출된 직원은 증상이 생길 때까지 14일간 경과만 관찰하고, 환자는 퇴원할 때까지 격리를 해제하지 않는다." },
            { ans: "correct", text: "2. 무방비 기도 분비물 노출 직원에게 24시간 내 화학예방요법을 투여하고, 환자는 효과적 항생제 투여 24시간 후 비말주의를 해제한다." },
            { ans: "wrong2", text: "3. 같은 응급실 복도를 지나간 모든 직원에게 항생제를 일괄 투여하고, 환자는 음압격리실에서 2주간 공기주의를 유지한다." },
            { ans: "wrong3", text: "4. 인후도말 배양 결과를 72시간 기다린 뒤 양성인 직원에게만 예방 항생제를 시작하고, 환자 격리는 즉시 해제한다." }
          ],
          correctFeedback: "<strong>정확한 수막구균 노출 관리 및 격리 해제 기준입니다!</strong> 기도 분비물 직접·무방비 노출자에 한해 <strong>24시간 이내 신속 화학예방요법</strong>(배양 대기 금지)을 시행하며, 환자는 효과적 항생제 투여 후 <strong>24시간 경과 시 비말주의 해제</strong>가 원칙입니다.",
          wrongFeedback: "<strong>수막구균 감염관리 원칙 위반!</strong> 인후도말 결과를 기다리면 예방 시기를 놓칩니다. 기도삽관·흡인 등 분비물 무방비 밀접 노출자에게 <strong>24시간 이내 예방적 항생제</strong>를 투여하고, 환자는 효과적 항생제 시작 <strong>24시간 후 비말주의 해제</strong>합니다.",
          debriefCard: {
            tag: "🦠 HAI DEEP-DIVE · 수막구균 노출 예방(PEP) & 격리 해제",
            title: "기도 분비물 무방비 노출 24시간 내 화학예방 & 항생제 24시간 후 격리 해제",
            body: "Neisseria meningitidis 환자의 기도삽관·흡인 등에 보호구 없이 근접 노출된 의료진은 배양 결과를 기다리지 않고 24시간 이내 화학예방요법(Ciprofloxacin·Rifampin·Ceftriaxone)을 투여합니다. 환자는 효과적 항생제 투여 시작 24시간 후 비말주의를 해제할 수 있습니다.",
            bundleItems: [
              "밀접 노출자 PEP: 무방비 기도 분비물 노출 시 24시간 이내 예방적 항생제 투여 (단순 스침·보호구 착용 시 불필요)",
              "환자 격리 해제: 효과적 정맥 항생제 투여 시작 후 24시간 경과 시 비말주의 해제 가능"
            ],
            reference: "CDC Infection Control in Healthcare Personnel · 질병관리청(KDCA) 수막구균 감염증 관리지침"
          }
        }
      }
    },

    "stage4-icu": {
      baseDomains: { "m-clabsi": "hai", "m-vap": "hai", "m-cauti": "hai", "m-lines-crab": "safety" },
      // Safety mode: keep m-clabsi as core HAI (~25-33%), swap m-vap (slot 1, digit "3") with ps1 and m-cauti (slot 2, digit "2") with ps2!
      // Result in safety mode: m-lines-crab (Safety) + ps1 (Safety) + ps2 (Safety) + m-clabsi (Core HAI) -> 3 Safety : 1 HAI (75:25!)
      safetySwaps: [
        { baseId: "m-vap", slotIndex: 1, digit: "3", extraKey: "ps1" },
        { baseId: "m-cauti", slotIndex: 2, digit: "2", extraKey: "ps2" }
      ],
      safetyBonusKeys: [],
      // Balanced mode: all 4 base + ps1 -> 2 Safety : 3 HAI (much better balanced than 1:3!)
      balancedBonusKeys: ["ps1"],
      // HAI mode: all 4 base (already 3 HAI : 1 Safety!) + hai1 -> 4 HAI : 1 Safety (80:20, keeping m-lines-crab as core Safety!)
      haiSwaps: [],
      haiBonusKeys: ["hai1"],
      extras: {
        ps1: {
          id: "fx-s4-ps1",
          domain: "safety",
          title: "환자안전 심화 · 스마트 펌프 DERS & 다중 승압제 라인 추적",
          solvedSummary: "스마트 펌프 DERS 경고 검증 · 약백~삽입부 양방향 라인 추적(Line Tracing) 확인",
          docHeader: "MICU BED 4 · HIGH-ALERT INFUSION PUMP AUDIT",
          docBadge: "SMART PUMP DERS · LINE TRACING",
          docBodyHtml: `
            <div class="doc-grid">
              <div class="doc-field"><label>동시 주입 고위험 약물</label><strong>Norepinephrine · Regular Insulin · Propofol · Heparin</strong></div>
              <div class="doc-field"><label>스마트 펌프 경고 발생</label><strong style="color:#dc2626;">Soft-Limit 초과 경고: Norepinephrine 2.4 mcg/kg/min 입력 시도</strong></div>
              <div class="doc-field"><label>수액 라인 상태</label><strong>4개 수액 줄이 침상 옆에서 얽혀 있어 루멘 구분 불명확</strong></div>
              <div class="doc-field"><label>임상 위험</label><strong>10배 용량 입력 오류(Decimal Error) 및 볼루스 플러시 사고 위험</strong></div>
            </div>
          `,
          noviceTip: "스마트 인퓨전 펌프의 <strong>DERS(약물용량 오류 감소 시스템)</strong> 용량 한계 경고가 뜨면 절대 습관적으로 무시(Override)하지 말고 처방·체중·단위(mcg/min vs mcg/kg/min)를 재계산해야 하며, 모든 조작 전 <strong>약백부터 카테터 삽입부까지 손으로 따라가는 라인 추적(Line Tracing)</strong>이 필수입니다.",
          questionTitle: "중환자실 다중 고위험 수액 주입 시 스마트 펌프 DERS 및 라인 추적 안전 원칙",
          prompt: "승압제 스마트 펌프에서 용량 상한(Soft-Limit) 경고가 울리고 여러 수액 라인이 얽혀 있을 때, 가장 안전한 조치는?",
          choices: [
            { ans: "wrong1", text: "1. 중환자실에서는 고용량을 자주 쓰므로 DERS 경고를 즉시 우회(Override)해 주입을 시작하고, 수액 줄은 색상만 눈으로 대강 확인한다." },
            { ans: "correct", text: "2. 펌프 시작을 멈추고 처방·체중·농도 단위를 2인 독립 재확인하며, 약백에서 카테터 삽입부까지 손으로 라인 추적 후 약물명 라벨을 부착한다." },
            { ans: "wrong2", text: "3. 스마트 펌프 약물 라이브러리를 끄고 수동 mL/hr 기본 모드로 전환한 뒤, 빈 중심정맥관 포트에 승압제와 볼루스 수액을 함께 연결한다." },
            { ans: "wrong3", text: "4. 승압제 주입 라인으로 항생제를 빠르게 플러시(Flush)해 정맥 접근 시간을 줄이고, 다음 교대 시 라인을 한꺼번에 정리한다." }
          ],
          correctFeedback: "<strong>완벽한 ICU 고위험 수액 안전 관리입니다!</strong> DERS 경고 우회 금지·2인 독립 단위 재확인, <strong>약백↔삽입부 손가락 라인 추적(Line Tracing)</strong>, 약물명 라벨링 및 <strong>승압제 전용 루멘(볼루스·플러시 금지)</strong> 원칙을 정확히 지켰습니다.",
          wrongFeedback: "<strong>치명적 고위험 수액 투약 오류 위험!</strong> DERS 약물 라이브러리를 끄거나 경고를 습관적으로 무시하면 10배 과량 투여 사고로 이어지며, 승압제 라인으로 다른 약물을 플러시하면 치명적 고혈압 위기·부정맥이 발생합니다.",
          debriefCard: {
            tag: "🛡️ PATIENT SAFETY · ICU 스마트 펌프(DERS) & 라인 추적(IPSG 3)",
            title: "DERS 경고 검증 · 약백↔삽입부 양방향 라인 추적 & 승압제 전용 루멘",
            body: "중환자실 다중 고위험 약물 주입 시 스마트 펌프 약물 용량 오류 감소 시스템(DERS)을 반드시 활성화하고 경고 시 2인 독립 재확인합니다. 모든 연결·교체 전에는 약백에서 환자 카테터 끝까지 물리적으로 추적(Line Tracing)하고 승압제 라인은 볼루스 플러시를 금지합니다.",
            bundleItems: [
              "스마트 펌프 DERS: 기본 수동 모드 회피, 용량 한계 경고 시 처방·체중·단위(mcg/kg/min) 2인 독립 재검증",
              "라인 추적(Line Tracing): 모든 펌프·루멘 조작 전 약백→펌프→카테터 끝까지 손으로 추적 + 고위험 약물 라벨 부착",
              "승압제 전용 루멘: 승압제 라인으로 타 약물 볼루스 투여·급속 플러시 절대 금지"
            ],
            reference: "ISMP Guidelines for Optimizing Safe Implementation and Use of Smart Infusion Pumps · JCI IPSG 3"
          }
        },
        ps2: {
          id: "fx-s4-ps2",
          domain: "safety",
          title: "환자안전 심화 · ICU 섬망 예방(ABCDEF 번들) & 야간 수면 보호",
          solvedSummary: "CAM-ICU 섬망 평가 · 벤조디아제핀 회피 · 조기 이상·수면 위생 ABCDEF 번들 확인",
          docHeader: "MICU BED 4 · ICU LIBERATION (ABCDEF) SAFETY AUDIT",
          docBadge: "DELIRIUM PREVENTION · ABCDEF",
          docBodyHtml: `
            <div class="doc-grid">
              <div class="doc-field"><label>현재 진정 및 섬망 상태</label><strong style="color:#dc2626;">Lorazepam 지속 정주 중 · CAM-ICU 양성(과활동성 섬망)</strong></div>
              <div class="doc-field"><label>병상 환경 관찰</label><strong>야간 형광등 전면 점등 · 안경·보청기 미착용 · 가족 면회 전면 제한</strong></div>
            </div>
          `,
          noviceTip: "중환자실 섬망은 사망률과 자가발관·낙상 위험을 크게 높입니다. <strong>ABCDEF 번들</strong>에 따라 <strong>벤조디아제핀(Lorazepam/Midazolam)을 피하고</strong>, CAM-ICU 주기적 평가·통증 우선 조절·안경/보청기 착용·조기 이상·야간 수면 보호를 통합 시행합니다.",
          questionTitle: "중환자실 섬망(ICU Delirium) 예방 및 안전 관리(ABCDEF 번들) 원칙",
          prompt: "MICU Bed 4 환자가 CAM-ICU 양성 섬망을 보이며 Lorazepam을 투여받고 있습니다. SCCM ICU Liberation(ABCDEF) 번들에 가장 부합하는 조치는?",
          choices: [
            { ans: "wrong1", text: "1. 섬망으로 인한 자가발관을 막기 위해 Lorazepam 용량을 늘려 RASS -5 깊은 진정을 유지하고 야간 조명을 밝게 켜둔다." },
            { ans: "correct", text: "2. 통증을 우선 조절하며 벤조디아제핀을 중단·대체하고, CAM-ICU 주기 평가·안경/보청기 제공·조기 이상·야간 수면 위생을 적용한다." },
            { ans: "wrong2", text: "3. 섬망 예방을 위해 모든 중환자에게 예방적 Haloperidol을 일괄 투여하고, 혼란을 줄이기 위해 가족 면회를 완전히 차단한다." },
            { ans: "wrong3", text: "4. 기관내관 삽관 중에는 조기 이상과 재활이 불가능하므로 발관 전까지 침상 절대 안정을 유지하고 섬망 평가는 생략한다." }
          ],
          correctFeedback: "<strong>정확한 ICU Liberation(ABCDEF) 환자안전 번들입니다!</strong> 벤조디아제핀은 ICU 섬망의 가장 강력한 유발 인자이므로 회피하고, 통증 우선 관리(Analgesia-first)·CAM-ICU 선별·감각 보조기구·조기 이상·가족 참여·야간 수면 위생을 통합 적용합니다.",
          wrongFeedback: "<strong>ICU 섬망 안전 관리 원칙 위반!</strong> 벤조디아제핀 증량이나 예방적 항정신병약 일괄 투여는 오히려 섬망 기간과 사망률을 높입니다. <strong>ABCDEF 번들</strong>에 따라 벤조디아제핀 회피·비약물적 지남력/수면/조기 이상 중재가 핵심입니다.",
          debriefCard: {
            tag: "🛡️ PATIENT SAFETY · 중환자실 섬망 예방 (ABCDEF 번들)",
            title: "벤조디아제핀 회피 · CAM-ICU 선별 · 조기 이상(Early Mobility) & 가족 참여",
            body: "SCCM PADIS 지침 및 ABCDEF 번들은 통증 관리(A), 자발각성·호흡(B), 진정제 선택[벤조디아제핀 회피](C), CAM-ICU 섬망 평가·비약물 중재(D), 조기 이상(E), 가족 참여(F)를 통합해 ICU 섬망·자가발관·사망률을 줄입니다.",
            bundleItems: [
              "C (진정제 선택): 벤조디아제핀(Lorazepam·Midazolam) 회피, 얕은 진정 목표(RASS 0 ~ -2)",
              "D·E·F (섬망·이상·가족): 교대별 CAM-ICU 평가, 안경·보청기 착용, 야간 조명/소음 감소, 조기 이상 및 가족 참여"
            ],
            reference: "SCCM ICU Liberation (ABCDEF) Bundle · PADIS Clinical Practice Guidelines"
          }
        },
        hai1: {
          id: "fx-s4-hai1",
          domain: "hai",
          title: "감염관리 심화 · ICU 2% CHG 침상 목욕 & MDRO 탈집락 전략",
          solvedSummary: "생후 2개월 초과 ICU 매일 2% CHG 침상 목욕(점막·개방창상 제외) 원칙 확인",
          docHeader: "MICU BED 4 · CLABSI / MDRO DECOLONIZATION",
          docBadge: "DAILY 2% CHG BATHING · SHEA 2022",
          docBodyHtml: `
            <div class="doc-grid">
              <div class="doc-field"><label>환자 위험요인</label><strong>중심정맥관(CVC) 거치 + CRAB 검출 + ICU 재원 7일차</strong></div>
              <div class="doc-field"><label>적용 검토 항목</label><strong>중환자실 매일 2% Chlorhexidine(CHG) 침상 목욕 실무 원칙</strong></div>
            </div>
          `,
          noviceTip: "SHEA 2022 지침은 생후 2개월 초과 ICU 환자에서 <strong>매일 2% CHG 침상 목욕</strong>을 CLABSI·MDRO 감소 필수 수칙으로 권장합니다. 단, <strong>눈·귀·점막·심부 개방 창상은 피하고</strong>, 비누나 비호환 로션은 CHG 활성을 중화하므로 사용하지 않습니다.",
          questionTitle: "중환자실 매일 2% Chlorhexidine(CHG) 침상 목욕 표준 실무 원칙",
          prompt: "중심정맥관과 다제내성균(CRAB)이 있는 성인 ICU 환자에서 2% CHG 침상 목욕을 수행할 때 가장 올바른 방법은?",
          choices: [
            { ans: "wrong1", text: "1. CHG 티슈로 닦은 직후 피부 잔여물이 남지 않도록 일반 비누와 물로 깨끗이 헹궈내고 일반 보습 로션을 덧바른다." },
            { ans: "correct", text: "2. 눈·점막·개방 창상을 제외한 목 아래 전신과 카테터 외부 튜브를 닦고, 헹구지 않은 채 자연 건조하며 CHG 호환 제품만 사용한다." },
            { ans: "wrong2", text: "3. CHG는 소독력이 강하므로 중심정맥관 드레싱을 떼어낸 개방 부위와 안면 눈 주변까지 모두 강하게 문질러 닦는다." },
            { ans: "wrong3", text: "4. 침상 목욕은 혈류감염 예방 효과가 입증되지 않았으므로 발열이 발생한 날에만 주 1회 비정기적으로 시행한다." }
          ],
          correctFeedback: "<strong>정확한 ICU 2% CHG 침상 목욕 실무입니다!</strong> 눈·점막·개방 창상을 제외한 전신을 닦고 <strong>헹구지 않고 자연 건조</strong>시켜 지속 항균 효과를 유지하며, CHG를 비활성화하는 일반 비누·비호환 로션 사용을 피해야 합니다.",
          wrongFeedback: "<strong>CHG 침상 목욕 원칙 위반!</strong> CHG 도포 후 일반 비누나 물로 헹구거나 비호환 보습제를 바르면 잔류 항균 효과가 중화됩니다. 눈·점막·개방 창상을 피해 닦고 <strong>헹구지 않고 자연 건조</strong>하는 것이 핵심입니다.",
          debriefCard: {
            tag: "🦠 HAI DEEP-DIVE · ICU 2% CHG 침상 목욕 (SHEA 2022)",
            title: "매일 2% CHG 침상 목욕 — 자연 건조 · 점막/개방창상 제외 · 비호환 로션 금지",
            body: "생후 2개월 초과 ICU 환자에서 매일 2% CHG 침상 목욕은 CLABSI와 다제내성균(MRSA·VRE 등) 집락을 유의하게 줄입니다. 눈·귀·점막·깊은 개방 창상을 피하고 헹구지 않은 채 자연 건조하며, CHG 활성을 중화하는 비호환 비누·로션을 피해야 합니다.",
            bundleItems: [
              "적용 범위: 목 아래 전신 및 카테터 근위부 외부 튜브(눈·점막·심부 개방 창상 제외)",
              "지속 효과 유지: 물로 헹구지 않고 자연 건조 + CHG 호환 보습제만 사용"
            ],
            reference: "SHEA/IDSA/APIC CLABSI Prevention Compendium (2022) · AHRQ Universal ICU Decolonization"
          }
        }
      }
    },

    "stage5-or": {
      baseDomains: { "m-timeout": "safety", "m-ssi": "hai", "m-sterile": "hai", "m-count": "safety" },
      // Safety mode: keep m-ssi as core HAI, swap m-sterile (slot 2, digit "2") with ps1 + add ps2
      safetySwaps: [{ baseId: "m-sterile", slotIndex: 2, digit: "2", extraKey: "ps1" }],
      safetyBonusKeys: ["ps2"],
      balancedBonusKeys: ["ps1"],
      // HAI mode: keep m-timeout as core Safety, swap m-count (slot 3, digit "3") with hai1
      haiSwaps: [{ baseId: "m-count", slotIndex: 3, digit: "3", extraKey: "hai1" }],
      haiBonusKeys: [],
      extras: {
        ps1: {
          id: "fx-s5-ps1",
          domain: "safety",
          title: "환자안전 심화 · 수술실 화재 삼요소(Fire Triad) & 알코올 건조",
          solvedSummary: "알코올 피부소독제 고임 제거 · 최소 3분 완전 건조 후 방포/전기소작기 사용 확인",
          docHeader: "OR 7 · SURGICAL FIRE RISK ASSESSMENT",
          docBadge: "OR FIRE SAFETY · ALCOHOL PREP",
          docBodyHtml: `
            <div class="doc-grid">
              <div class="doc-field"><label>수술실 화재 삼요소</label><strong style="color:#dc2626;">연료(알코올성 CHG) + 산화제(고농도 O₂) + 점화원(전기소작기)</strong></div>
              <div class="doc-field"><label>현장 위험 포착</label><strong style="color:#dc2626;">2% CHG-알코올 도포 30초 만에 아직 축축하고 옆구리에 고인 채 방포·전기소작기 준비 중!</strong></div>
            </div>
          `,
          noviceTip: "알코올 기반 피부소독제는 휘발성 증기가 방포 아래에 갇히면 <strong>전기소작기 스파크 한 번으로 즉각 환자 피부 화상·수술실 화재</strong>를 일으킵니다! 반드시 고임(Pooling)을 닦아내고 <strong>최소 3분 이상 완전 건조</strong> 후 방포해야 합니다.",
          questionTitle: "수술실 알코올 피부소독제 사용 시 수술실 화재(Surgical Fire) 예방 원칙",
          prompt: "2% CHG-70% 알코올 피부소독 후 아직 젖어 있고 옆구리 방포 아래에 액체가 고인 상태에서 전기소작기를 켜려 할 때, 가장 올바른 조치는?",
          choices: [
            { ans: "wrong1", text: "1. 수술 지연을 막기 위해 마른 거즈로 방포 위만 한 번 누른 뒤 즉시 전기소작기를 저출력으로 사용하여 절개를 시작한다." },
            { ans: "correct", text: "2. 방포와 전기소작기 사용을 즉시 중단하고, 고인 소독액·젖은 시트를 제거한 뒤 최소 3분 이상 완전히 자연 건조된 것을 확인하고 진행한다." },
            { ans: "wrong2", text: "3. 알코올 증기를 빠르게 날리기 위해 마취 산소 유량을 100%로 높여 방포 아래로 불어 넣어 건조 시간을 1분 이내로 단축한다." },
            { ans: "wrong3", text: "4. 알코올 피부소독제는 불연성 물질이므로 옆구리에 약간 고여 있더라도 전기소작기 접지 패드만 붙어 있으면 화재 위험이 없다." }
          ],
          correctFeedback: "<strong>치명적 수술실 화재를 차단했습니다!</strong> 알코올 소독액의 <strong>고임(Pooling) 제거 + 젖은 타월 제거 + 최소 3분 이상 완전 자연 건조</strong>(체모 부위는 더 길게) 확인 후 방포 및 전기소작기를 사용하는 것이 절대 원칙입니다.",
          wrongFeedback: "<strong>수술실 화재(Fire Triad) 치명적 위험!</strong> 방포 아래에 고인 알코올 증기와 고농도 산소가 전기소작기와 만나면 순식간에 중증 화상 화재가 발생합니다. 반드시 <strong>고임 제거 및 최소 3분 이상 완전 건조</strong>를 확인해야 합니다.",
          debriefCard: {
            tag: "🛡️ PATIENT SAFETY · 수술실 화재(Surgical Fire) 예방 번들",
            title: "화재 삼요소(알코올·O₂·전기소작기) 분리 & 알코올 소독제 최소 3분 완전 건조",
            body: "수술실 화재는 연료(알코올 피부소독제·방포), 산화제(고농도 O₂/N₂O), 점화원(전기소작기·레이저)이 만나 발생합니다. 알코올성 소독제 도포 시 고임과 젖은 리넨을 즉시 제거하고 최소 3분 이상 완전 건조된 뒤 방포·소작기를 사용하며, 두경부 수술 시 개방 산소 농도를 최소화합니다.",
            bundleItems: [
              "알코올 건조: 고임(Pooling) 방지·젖은 시트 제거 → 최소 3분 이상 완전 건조 후 방포 및 전기소작기 가동",
              "산화제 관리: 방포 아래 산소 축적 방지(텐팅·최저 필요 FiO₂ 유지) · 전기소작기 미사용 시 절연 홀스터 보관"
            ],
            reference: "AORN Surgical Fire Prevention Guidelines · ASA Practice Advisory for Operating Room Fires · ECRI"
          }
        },
        ps2: {
          id: "fx-s5-ps2",
          domain: "safety",
          title: "환자안전 심화 · 수술 조직 검체(Specimen) Sign Out 교차검증",
          solvedSummary: "수술 조직 검체 2지표·부위(좌우)·고정액 Sign Out 구두 교차확인 완료",
          docHeader: "OR 7 · SURGICAL PATHOLOGY SPECIMEN SAFETY",
          docBadge: "SIGN OUT · SPECIMEN VERIFICATION",
          docBodyHtml: `
            <div class="doc-grid">
              <div class="doc-field"><label>적출 검체</label><strong>우측 유방 종괴 절제 검체 (Right Breast Excisional Biopsy)</strong></div>
              <div class="doc-field"><label>발견된 라벨 위험</label><strong style="color:#dc2626;">검체 용기 라벨에 좌우(Right) 표기 누락 & 고정액(Formalin) 미확인</strong></div>
            </div>
          `,
          noviceTip: "수술 조직 검체 분실이나 좌우/환자 뒤바뀜은 오진·불필요한 항암/절제 수술로 직결되는 중대 환자안전 사고입니다. <strong>WHO Sign Out</strong> 시 집도의·소독·순환간호사가 <strong>환자 2지표·검체명·좌우 방향(Laterality)·고정액</strong>을 소리 내어 교차확인해야 합니다.",
          questionTitle: "수술실 적출 조직 검체 라벨링 및 WHO Sign Out 검증 원칙",
          prompt: "우측 유방 조직 검체 용기에 좌우 표기가 빠져 있고 고정액 확인 전 수술실을 퇴실하려는 상황입니다. 가장 올바른 조치는?",
          choices: [
            { ans: "wrong1", text: "1. 수술이 끝났으므로 검체 용기를 보관함에 먼저 넣어 두고, 오후 수술이 모두 끝난 뒤 기억을 떠올려 좌우와 환자명을 일괄 기재한다." },
            { ans: "wrong2", text: "2. 순환간호사 혼자 EMR을 보고 라벨을 수정해 병리과로 보내며, 집도의와의 구두 확인 절차는 생략한다." },
            { ans: "correct", text: "3. 환자 퇴실 전 WHO Sign Out에서 집도의·간호사가 환자 2지표·정확한 검체명·좌우 방향(Right)·고정액 유무를 소리 내어 교차확인 후 즉시 라벨 부착한다." },
            { ans: "wrong3", text: "4. 검체 용기 뚜껑에만 환자 성명 첫 글자를 유성펜으로 적어두고, 정식 바코드 라벨은 병리과 접수처에서 붙이도록 이송한다." }
          ],
          correctFeedback: "<strong>정확한 수술 검체 안전 관리입니다!</strong> 환자 퇴실 전 <strong>WHO Sign Out</strong>에서 수술팀이 함께 <strong>환자 2지표·검체명·좌우 방향(Laterality)·고정액</strong>을 소리 내어 확인하고 용기 본체(뚜껑 금지)에 라벨을 부착해 치명적 병리 오진을 차단했습니다.",
          wrongFeedback: "<strong>수술 검체 안전 기준 위반!</strong> 뚜껑에만 라벨을 붙이거나 나중에 일괄 기재하면 검체가 뒤바뀌어 치명적 암 오진·잘못된 치료로 이어집니다. 반드시 <strong>Sign Out 시 집도의와 간호사가 2지표·부위(좌우)·고정액을 구두 교차확인</strong>하고 용기 본체에 부착해야 합니다.",
          debriefCard: {
            tag: "🛡️ PATIENT SAFETY · 수술 병리 검체 안전 (WHO Sign Out)",
            title: "Sign Out 구두 교차확인 — 2지표 · 검체명 · 좌우(Laterality) · 고정액",
            body: "적출된 수술 조직 검체는 대체 불가능하므로, WHO Sign Out 단계에서 집도의와 간호사가 환자 2지표·검체명·좌우 방향·적절한 고정액(포르말린 vs 동결절편용 생리식염수)을 소리 내어 재확인하고 용기 뚜껑이 아닌 본체에 즉시 라벨을 부착합니다.",
            bundleItems: [
              "Sign Out 구두 확인: 환자 성명·등록번호 + 정확한 해부학적 검체명·좌우(Laterality) + 고정액(Formalin/Fresh)",
              "라벨 부착 위치: 분리 가능한 뚜껑이 아닌 검체 용기 본체에 즉시 부착 및 인계 대장 서명"
            ],
            reference: "WHO Surgical Safety Checklist (Sign Out) · AORN Specimen Management Guidelines · JCI IPSG 1 & 4"
          }
        },
        hai1: {
          id: "fx-s5-hai1",
          domain: "hai",
          title: "감염관리 심화 · 수술실 양압 층류 공조 & 출입문 통제",
          solvedSummary: "수술실 양압(+2.5 Pa)·≥20 ACH HEPA 여과 및 절개 후 출입문 개폐 최소화 확인",
          docHeader: "OR 7 · ENVIRONMENTAL AIRFLOW & TRAFFIC AUDIT",
          docBadge: "POSITIVE PRESSURE · TRAFFIC CONTROL",
          docBodyHtml: `
            <div class="doc-grid">
              <div class="doc-field"><label>공조 패널 모니터링</label><strong>복도 대비 양압(+3.2 Pa) · HEPA 필터 · 시간당 22회 환기(ACH)</strong></div>
              <div class="doc-field"><label>현장 이상 관찰</label><strong style="color:#dc2626;">물품 전달을 위해 10분 사이 출입문을 6회 열고, 반쯤 열어 고정해 둠</strong></div>
            </div>
          `,
          noviceTip: "수술실은 복도 오염 공기가 유입되지 않도록 <strong>양압(Positive Pressure, ≥20 ACH)</strong>을 유지합니다. 출입문을 자주 열거나 열어두면 양압이 깨져 부유균 수가 급증하고 <strong>수술부위감염(SSI)</strong> 위험이 크게 높아집니다!",
          questionTitle: "수술 중 수술실 양압 공조 유지 및 출입문 개폐 통제 원칙",
          prompt: "인공관절 치환술 진행 중 물품 전달을 위해 출입문을 반복적으로 열고 반쯤 열어 고정해 둔 상황에서 가장 옳은 감염관리 조치는?",
          choices: [
            { ans: "wrong1", text: "1. 수술실 내부가 HEPA 필터 양압이므로 출입문을 10cm 정도 열어두어도 복도 공기는 절대 유입되지 않아 그대로 진행한다." },
            { ans: "correct", text: "2. 즉시 출입문을 완전히 닫아 복도 대비 양압을 회복하고, 수술 중 필수 인원 외 출입 및 문 개폐 횟수를 최소화(물품은 사전 준비·패스박스 활용)한다." },
            { ans: "wrong2", text: "3. 결핵 환자가 아니더라도 모든 일반 정형외과 수술실은 외부 균 유출을 막기 위해 음압(Negative Pressure)으로 전환해야 한다." },
            { ans: "wrong3", text: "4. 문 개폐로 인한 공기 오염을 상쇄하기 위해 수술 중 바닥에 소독제를 수시로 뿌리고 선풍기를 가동해 공기를 순환시킨다." }
          ],
          correctFeedback: "<strong>정확한 수술실 공조·동선 감염관리입니다!</strong> 수술실은 복도 대비 <strong>양압(≥20 ACH, HEPA)</strong>을 유지해야 하며, 출입문 개폐가 잦아지면 압력 구배가 붕괴되어 공기 중 세균 낙하와 인공관절 SSI 위험이 급증하므로 <strong>문 상시 닫힘·사전 물품 준비·패스박스 활용</strong>이 필수입니다.",
          wrongFeedback: "<strong>수술실 환경 감염관리 원칙 위반!</strong> 출입문을 열어두면 양압 구배가 즉시 소실되어 복도의 미생물이 수술 영역으로 유입됩니다. 수술실은 <strong>양압 유지·출입문 상시 닫힘·불필요한 인원 이동 및 문 개폐 최소화</strong>가 SSI 예방의 핵심입니다.",
          debriefCard: {
            tag: "🦠 HAI DEEP-DIVE · 수술실 양압 공조 & 출입 통제 (SSI 예방)",
            title: "복도 대비 양압(+2.5 Pa · ≥20 ACH) 유지 & 수술 중 문 개폐 최소화",
            body: "수술실은 인접 복도보다 높은 양압과 HEPA 필터(시간당 ≥20회 환기)로 무균 환경을 유지합니다. 수술 중 잦은 출입문 개폐와 인원 이동은 난류와 압력 저하를 일으켜 공기 중 낙하균을 증가시키므로, 사전 물품 준비와 패스박스 활용으로 문 개폐를 최소화해야 합니다.",
            bundleItems: [
              "양압 공조: 복도 대비 양압 유지, HEPA 여과, 시간당 ≥20회 환기(ASHRAE/KDCA 기준)",
              "트래픽 통제: 수술 시작 후 출입문 상시 닫힘, 필수 인원만 체류, 불필요한 개폐 최소화"
            ],
            reference: "SHEA/IDSA/APIC SSI Compendium (2023) · CDC/HICPAC Environmental Infection Control · KDCA"
          }
        }
      }
    }
  };

  function getFocusConfig(stageId, focusMode) {
    const cfg = STAGE_FOCUS[stageId];
    if (!cfg) return { activeExtras: [], skippedBaseMap: {}, domainByMission: {} };

    const mode = FOCUS_META[focusMode] ? focusMode : "balanced";
    const activeExtras = [];
    const skippedBaseMap = {};

    if (mode === "safety") {
      (cfg.safetySwaps || []).forEach((sw) => {
        const extra = cfg.extras[sw.extraKey];
        if (extra) {
          skippedBaseMap[sw.baseId] = {
            replacedById: extra.id,
            slotIndex: sw.slotIndex,
            digit: sw.digit
          };
          activeExtras.push({
            ...extra,
            slotIndex: sw.slotIndex,
            digit: sw.digit,
            replacesBaseId: sw.baseId
          });
        }
      });
      (cfg.safetyBonusKeys || []).forEach((k) => {
        if (cfg.extras[k]) activeExtras.push({ ...cfg.extras[k], slotIndex: null, digit: null });
      });
    } else if (mode === "hai") {
      (cfg.haiSwaps || []).forEach((sw) => {
        const extra = cfg.extras[sw.extraKey];
        if (extra) {
          skippedBaseMap[sw.baseId] = {
            replacedById: extra.id,
            slotIndex: sw.slotIndex,
            digit: sw.digit
          };
          activeExtras.push({
            ...extra,
            slotIndex: sw.slotIndex,
            digit: sw.digit,
            replacesBaseId: sw.baseId
          });
        }
      });
      (cfg.haiBonusKeys || []).forEach((k) => {
        if (cfg.extras[k]) activeExtras.push({ ...cfg.extras[k], slotIndex: null, digit: null });
      });
    } else {
      // Balanced (50:50): keep all 4 base missions + add 1 Patient Safety reinforcement audit
      (cfg.balancedBonusKeys || []).forEach((k) => {
        if (cfg.extras[k]) activeExtras.push({ ...cfg.extras[k], slotIndex: null, digit: null });
      });
    }

    return {
      mode,
      activeExtras,
      skippedBaseMap,
      baseDomains: cfg.baseDomains || {}
    };
  }

  window.SafeWardFocus = {
    FOCUS_META,
    STAGE_FOCUS,
    getFocusConfig
  };
})();
