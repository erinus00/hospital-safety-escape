/* ==========================================================================
   CODE: SAFE WARD — Evidence-Based HAI & Patient Safety Care Bundles
   Sources: WHO (2018, 2024), SHEA/IDSA/APIC Compendium (2022-2023), CDC,
            Surviving Sepsis Campaign (2021), KDCA, KOIHA 4th Cycle, JCI IPSG
   ========================================================================== */

(function () {
  "use strict";

  window.SafeWardBundles = {
    hai: [
      {
        id: "hai-hand-injection",
        badge: "STANDARD PRECAUTIONS · 표준주의",
        stageTag: "전 스테이지 공통 (Stage 1~5)",
        title: "WHO 손위생 5 Moments & 안전한 주사실무 번들",
        summary: "모든 의료관련감염(HAI) 예방의 출발점이자 혈액매개감염·자상 사고를 차단하는 핵심 기본 번들입니다.",
        items: [
          "WHO 5 Moments: ① 환자 접촉 전 ② 청결·무균 처치 전 ③ 체액 노출 위험 후 ④ 환자 접촉 후 ⑤ 환자 주변 환경 접촉 후",
          "눈에 보이는 오염이 없으면 알코올 손소독제(ABHR) 20~30초 마찰, 혈액·체액 오염이나 C. difficile/노로바이러스 시 물과 비누 40~60초 세척",
          "CDC One & Only 원칙: 1환자 — 1주사기 — 1주사침, 단회용 바이알 재사용 금지, 다회용 바이알 접근 전 고무마개 알코올 소독",
          "손상성 폐기물 안전: 주사침 되씌우기(Recapping) 절대 금지, 전용용기 3/4(75%) 선 도달 전 완전 밀봉·교체"
        ],
        reference: "WHO 5 Moments for Hand Hygiene · CDC One & Only Campaign · 질병관리청(KDCA) 의료관련감염 표준예방지침"
      },
      {
        id: "hai-pvc",
        badge: "VASCULAR ACCESS · 말초혈관카테터",
        stageTag: "Stage 1 (일반 병실)",
        title: "말초혈관카테터(PVC/PIVC) 감염예방 번들",
        summary: "입원 환자의 최대 70%가 거치하는 말초정맥관의 정맥염 및 혈류감염(BSI)을 예방하는 WHO 2024 최초 글로벌 지침 번들입니다.",
        items: [
          "손위생(Moment 2) 및 무균 비접촉술(ANTT) + 표준화된 삽입 키트 적용",
          "피부 소독: >0.5%(표준 2%) Chlorhexidine in 70% Alcohol 도포 후 만지거나 불지 않고 완전 자연 건조",
          "허브 소독(Scrub the Hub): 약물·수액 연결 전 니들리스 커넥터/허브를 알코올·CHG 패드로 마찰 소독 후 건조",
          "매일 삽입부 시진·촉진(발적·압통·부종·삼출물) 및 젖거나 들뜬 드레싱 즉시 교체",
          "임상적 적응증 기반 제거: 불필요 시 즉시 제거, 정맥염·감염 징후 발생 시 지체 없이 제거 후 반대측 상지 재삽입"
        ],
        updateNote: "WHO 2024 최신 핵심: 정해진 일수 기계적 교체보다 매일 평가와 임상적 적응증 기반 즉시 제거, ANTT·표준 키트·번들 적용을 강조합니다.",
        reference: "WHO Guidelines for Prevention of BSIs Associated with Intravascular Catheters: Part I Peripheral Catheters (May 2024) · KDCA"
      },
      {
        id: "hai-clabsi",
        badge: "DEVICE BUNDLE · 중심정맥관",
        stageTag: "Stage 4 (중환자실)",
        title: "중심정맥관 관련 혈류감염(CLABSI) 예방 번들",
        summary: "삽입 번들(5대 요소)과 유지 번들을 All-or-None으로 동시 이행하여 치명적 중심정맥관 혈류감염을 차단합니다.",
        items: [
          "삽입 시 손위생 철저 + 최대 무균 장벽 주의(MSB: 모자·마스크·멸균 가운·멸균 장갑·전신 대형 멸균 방포)",
          "삽입부 피부 소독: >0.5% 알코올성 클로르헥시딘(2% CHG in 70% Alcohol) 완전 건조",
          "최적 삽입 부위 선택: 성인에서 대퇴정맥(Femoral) 회피, 쇄골하정맥(Subclavian) 선호 및 실시간 초음파 유도",
          "유지 관리: 매일 카테터 필요성 검토·조기 제거, 접근 전 Hub 마찰 소독(Scrub the Hub), CHG 함침 투명 드레싱(7일 또는 오염·들뜸 시 즉시 교체)",
          "ICU 생후 2개월 초과 환자에서 매일 2% CHG 침상 목욕 적용 고려"
        ],
        reference: "SHEA/IDSA/APIC Compendium: Strategies to Prevent CLABSI (2022 Update) · IHI · KDCA"
      },
      {
        id: "hai-cauti",
        badge: "DEVICE BUNDLE · 유치도뇨관",
        stageTag: "Stage 4 (중환자실)",
        title: "유치도뇨관 관련 요로감염(CAUTI) 예방 번들",
        summary: "불필요한 삽입을 막고 폐쇄형 배액 체계와 조기 제거 프로토콜로 병원 내 요로감염을 예방합니다.",
        items: [
          "엄격한 적응증에만 삽입(급성 요폐/폐쇄, 중환자 정밀 I/O 측정, 특정 수술 등 — 단순 요실금 목적 삽입 금지)",
          "무균적 삽입 및 대퇴부/복부 고정으로 요도 견인 손상 예방",
          "폐쇄형 배액 시스템(Closed Drainage) 유지 — 임의 분리 금지, 검체는 소독된 전용 채취 포트 이용",
          "소변백은 항상 방광보다 아래 위치·바닥 접촉 금지, 튜브 꼬임·역류 방지",
          "일상 목욕 시 물과 비누로 회음부 위생(요도구 항균연고 도포 금지) + 간호사 주도 조기 제거 프로토콜(Nurse-driven removal)"
        ],
        reference: "SHEA/IDSA/APIC Compendium: Strategies to Prevent CAUTI (2023 Update) · CDC HICPAC · KDCA"
      },
      {
        id: "hai-vap",
        badge: "DEVICE BUNDLE · 인공호흡기",
        stageTag: "Stage 4 (중환자실)",
        title: "인공호흡기 관련 폐렴/사건(VAP/VAE) & NV-HAP 번들",
        summary: "기계환기 환자의 흡인 방지와 조기 이탈, 최신 근거에 따른 기계적 구강간호를 결합한 호흡기 감염 예방 번들입니다.",
        items: [
          "두부 거상 30~45° (Head-of-Bed Elevation) 유지로 위 내용물 흡인 예방",
          "진정 최소화 및 매일 자발각성시도(SAT) + 자발호흡시도(SBT) 연계로 조기 발관 평가",
          "매일 칫솔질(Toothbrushing)을 통한 물리적 치태 제거 구강간호 시행",
          "48~72시간 이상 삽관 예상 시 성문하 분비물 흡인(SSD) 기관내관 사용 및 커프 압력 적정 유지(20~30 cmH2O)",
          "조기 이상(Early Mobility) 시행, 인공호흡기 회로는 정기 교체 대신 오염·기능 이상 시에만 교체"
        ],
        updateNote: "SHEA/IDSA/APIC 2022 중요 개정: 기존과 달리 일상적 클로르헥시딘(CHG) 구강세척은 사망률 증가 우려로 비권장되며, 'CHG 없는 칫솔질 기반 구강간호'가 핵심 필수 수칙으로 변경되었습니다.",
        reference: "SHEA/IDSA/APIC Compendium: Strategies to Prevent VAP, VAE, and NV-HAP (2022 Update) · KDCA"
      },
      {
        id: "hai-ssi",
        badge: "SURGICAL BUNDLE · 수술부위감염",
        stageTag: "Stage 5 (수술실)",
        title: "수술부위감염(SSI) 예방 번들",
        summary: "수술 전·중·후 전 과정에서 예방적 항생제, 제모, 피부 소독, 생리적 항상성(체온·혈당)을 통합 관리합니다.",
        items: [
          "예방적 항생제(SAP): 피부 절개 전 60분 이내 투여(Vancomycin·Fluoroquinolone은 120분 이내), 장시간 수술 시 재투여, 수술 종료 후 불필요한 연장 투여 금지",
          "제모 원칙: 일상적 제모 금지, 불가피 시 수술 직전 클리퍼(Clippers)만 사용(면도날 Razor 절대 금지)",
          "알코올 기반 피부 소독제(CHG-Alcohol 등) 사용 및 완전 건조(전기소작기 화상 예방)",
          "수술 중 중심체온 36.0°C 이상 정상체온 유지(능동 가온) 및 주술기 혈당 조절(110~150 mg/dL 목표)",
          "정형외과 인공관절·심장수술 등 고위험군 S. aureus 비강 선별·제균(Mupirocin + CHG 목욕) 및 멸균영역 유지"
        ],
        reference: "SHEA/IDSA/APIC Compendium: Strategies to Prevent SSI (2023 Update) · WHO Global SSI Guidelines (2018) · KDCA"
      },
      {
        id: "hai-cre-sepsis",
        badge: "MDRO & SEPSIS · 다제내성균 · 패혈증",
        stageTag: "Stage 1 (병실) · Stage 3 (응급실)",
        title: "CRE/CPE 접촉주의 · 신고 번들 & 패혈증 Hour-1 번들",
        summary: "다제내성균 원내 확산 차단과 응급 패혈증 골든아워(1시간) 생존율 향상을 위한 긴급 번들입니다.",
        items: [
          "[CRE/CPE] 제2급 법정감염병(전수감시): 진단 후 24시간 이내 EID 신고(혈액=환자, 비혈액=보유자) + CPE 확진 시 추가 신고 및 3일 내 역학조사서",
          "[CRE/CPE] 접촉주의: 1인실/동일균주 코호트 격리, 출입 시 일회용 가운·장갑, 전용 청진기·혈압계, 고빈도 접촉 표면 소독",
          "[패혈증 Hour-1] ① 혈중 젖산(Lactate) 측정(>2 mmol/L 시 재측정) ② 항생제 전 혈액배양 ≥2쌍(45분 이상 지연 금지)",
          "[패혈증 Hour-1] ③ 광범위 정맥 항생제 1시간 내 투여 ④ 저혈압/젖산 ≥4 시 균형 정질액 ≥30 mL/kg ⑤ Norepinephrine으로 MAP ≥65 mmHg 유지"
        ],
        updateNote: "최신 국내 용어: '카바페넴내성장내세균목(CRE)'으로 개정되었으며, 패혈증 소생 수액은 생리식염수보다 균형 정질액(Balanced crystalloid)을 우선 권고합니다(SSC 2021).",
        reference: "질병관리청(KDCA) 카바페넴내성장내세균목(CRE) 감염증 관리지침 · Surviving Sepsis Campaign Guidelines (2021)"
      }
    ],

    safety: [
      {
        id: "ps-ipsg1",
        badge: "JCI IPSG 1 · 4주기 인증기준 1.1",
        stageTag: "Stage 1 · Stage 2 (전반)",
        title: "정확한 환자 확인 & 투약 안전(5 Rights) 번들",
        summary: "모든 진료·투약·채혈·수혈·검사 전 동명이인 및 오투약 사고를 근본 차단하는 최우선 환자안전 수칙입니다.",
        items: [
          "최소 2가지 이상 독립 지표(성명 + 등록번호 또는 생년월일)로 개방형 질문·손목밴드 교차 확인",
          "병실 번호·침상 번호는 절대 환자 확인 지표로 사용 금지",
          "투약 5 Rights(정확한 환자·약품·용량·경로·시간) + 약물 알레르기(ADR)·교차알레르기 사전 검증",
          "채혈 검체 라벨은 채혈 직후 환자 침상 옆에서 2가지 지표 확인 후 즉시 부착"
        ],
        reference: "의료기관평가인증원 4주기 급성기병원 인증기준 1.1 · JCI IPSG 1"
      },
      {
        id: "ps-ipsg2",
        badge: "JCI IPSG 2 · 4주기 인증기준 1.2",
        stageTag: "Stage 1 · Stage 2 · Stage 3",
        title: "효과적 의사소통 번들 (Read-back · SBAR · I-PASS)",
        summary: "구두처방·중요검사결과 전달 오류와 인수인계 누락으로 발생하는 환자안전 사고를 예방합니다.",
        items: [
          "구두·전화처방 및 중요검사결과(Critical Value) 수신 시: 받아적기(Write-down) → 되읽어 확인하기(Read-back) 필수",
          "응급 상황 외 구두처방 지양, 처방 의사는 규정 시간 내 전산 서명(Sign-off) 완료",
          "임상 상태 보고·인수인계 시 구조화 도구 SBAR(Situation-Background-Assessment-Recommendation) 또는 I-PASS 적용",
          "보고 시 반드시 환자 2지표(성명·MRN), 핵심 이상 수치, 구체적 조치 요청을 명시"
        ],
        reference: "의료기관평가인증원 4주기 급성기병원 인증기준 1.2 · JCI IPSG 2 · IHI SBAR Toolkit"
      },
      {
        id: "ps-ipsg3",
        badge: "JCI IPSG 3 · 4주기 인증기준 4.3",
        stageTag: "Stage 3 · Stage 4",
        title: "고위험의약품(High-Alert Medications) 안전 번들",
        summary: "오류 시 치명적 위해를 유발하는 고농도 전해질·인슐린·항응고제·항암제의 보관과 투여를 통제합니다.",
        items: [
          "고농도 전해질(KCl 원액 등)은 일반 병동 상비 보관 금지(불가피한 특수부서는 잠금·분리 보관 및 적색 경고 라벨)",
          "유사외관·유사발음(LASA: Look-Alike/Sound-Alike) 의약품 분리 배치 및 Tall-Man Lettering 경고 표시",
          "조제·투여 직전 2인의 의료진이 용량·농도·주입속도·환자 상태를 독립적 이중확인(Independent Double-Check)",
          "경장영양 튜브와 정맥(IV) 라인 오연결 방지(ENFit 전용 커넥터 사용 및 라인 라벨링)"
        ],
        reference: "의료기관평가인증원 4주기 급성기병원 인증기준 4.3 · JCI IPSG 3 · ISMP High-Alert List"
      },
      {
        id: "ps-ipsg4",
        badge: "JCI IPSG 4 · 4주기 인증기준 1.3",
        stageTag: "Stage 5 (수술실)",
        title: "정확한 수술·시술 안전 번들 (WHO 체크리스트 & 계수)",
        summary: "좌우 혼동·잘못된 부위 수술(Wrong-site)과 체내 이물질 잔류(Retained Foreign Body) 적신호사건을 예방합니다.",
        items: [
          "수술 전 검증 및 집도의 직접 수술부위 표식(Site Marking: 피부 소독 후에도 지워지지 않게 표시)",
          "WHO 수술안전 체크리스트 3단계 의무 수행: Sign In(마취 전) → Time Out(피부 절개 직전 전원 멈춤) → Sign Out(퇴실 전)",
          "수술 전·체강 폐쇄 전·피부 봉합 후 거즈·바늘·기구 계수(Surgical Count) 2인 동시 확인",
          "계수 불일치 시 즉시 수술 중단 후 재탐색 및 X-ray 촬영으로 체내 잔류 완전 배제"
        ],
        reference: "의료기관평가인증원 4주기 급성기병원 인증기준 1.3 · JCI IPSG 4 · WHO Surgical Safety Checklist"
      },
      {
        id: "ps-ipsg5",
        badge: "JCI IPSG 5 · 4주기 인증기준 8장",
        stageTag: "전 스테이지 공통 (Stage 1~5)",
        title: "의료관련감염 위험 감소 통합 번들",
        summary: "손위생, 전파경로별 격리주의, 기구관련감염 예방 번들의 현장 이행률을 지속적으로 감시·개선합니다.",
        items: [
          "WHO 손위생 5 Moments 수행률 모니터링 및 현장 피드백",
          "전파경로별 격리(접촉·비말·공기주의) 적시 적용 및 PPE 착·탈의 순서 준수",
          "4대 기구·시술 관련 감염(PVC/CLABSI·CAUTI·VAP·SSI) 번들 체크리스트 이행",
          "주사침 자상(NSI) 노출 즉시 세척·보고 및 혈액매개감염 노출 후 예방요법(PEP) 프로토콜 가동"
        ],
        reference: "의료기관평가인증원 4주기 급성기병원 인증기준 8장 · JCI IPSG 5"
      },
      {
        id: "ps-ipsg6",
        badge: "JCI IPSG 6 · 4주기 인증기준 1.4",
        stageTag: "Stage 1 (일반 병실)",
        title: "낙상 예방 번들 (4주기 급성기병원 인증기준)",
        summary: "위험도 평가에서 고위험 공유, 환경 교정, 환자·보호자 교육까지를 하나의 연속 번들로 수행합니다.",
        items: [
          "입원 후 24시간 이내 타당도 입증 도구(성인 Morse Fall Scale, 소아 Humpty Dumpty)로 초기 평가",
          "정기 재평가 및 상태 변화·병실 이동·낙상 유발 약물(Zolpidem 등 수면제·이뇨제·진정제) 추가 시 즉시 재평가",
          "고위험군 정보 공유: EMR 경고, 침상 낙상주의 표지, 환자 팔찌 등으로 전 의료진 공유",
          "병상 환경 4대 교정: 침대 가이드레일(사이드레일) 내려짐 여부 확인 후 올림·잠금(야간·수면제 복용 낙상 방지, 단 배회·인지저하 환자는 4면 과잉 억제·월담 추락 위험 개별 평가), 침대 최저 높이·바퀴 잠금, 호출벨 손 닿는 위치 고정, 바닥 물기 제거·미끄럼방지 신발",
          "환자 및 보호자(간병인 포함) 대상 낙상 예방 교육 시행 및 의무기록 문서화"
        ],
        reference: "의료기관평가인증원 4주기 급성기병원 인증기준 1.4 · JCI IPSG 6 · 병원간호사회 낙상예방 실무지침"
      }
    ],

    stageMap: [
      {
        stage: "Stage 01 · 일반 병실 (Ward 702)",
        status: "플레이 가능",
        hai: "WHO 손위생 5 Moments · WHO 2024 PVC 번들(ANTT·2% CHG·Scrub the Hub) · KDCA CRE/CPE 접촉주의 & 제2급 24h 신고 · 손상성 폐기물 3/4",
        safety: "IPSG 1 환자 확인(2지표)·동명이인 알레르기 투약 차단 · IPSG 6 4주기 낙상 예방 번들(Morse 65) · IPSG 2 SBAR 보고"
      },
      {
        stage: "Stage 02 · 외래 진료·처치실 (Clinic 204)",
        status: "플레이 가능",
        hai: "결핵(TB) 공기주의 트리아지(수술용 마스크·AIIR 음압·N95·제2급 24h 신고) · CDC 안전한 주사실무(One & Only) · 주사침 자상(NSI) 노출 후 대응(PEP)",
        safety: "IPSG 1 채혈 검체 2지표 라벨링(미라벨 폐기·재채혈) · IPSG 2 구두/전화처방 Read-back(인슐린 'U' 금지) · SBAR 4단계 인계"
      },
      {
        stage: "Stage 03 · 응급실 (ER Bay 3)",
        status: "플레이 가능",
        hai: "SSC 2021 패혈증 Hour-1 번들(젖산·혈액배양 2쌍·항생제 1h·균형 정질액 30 mL/kg·Norepinephrine MAP≥65) · 비말→AGP(기관내삽관) 공기주의 PPE 전환",
        safety: "IPSG 3 고위험의약품(고농도 KCl 원액 분리·Premix·LASA·2인 이중확인) · IPSG 2 응급→ICU I-PASS 5단계 인수인계"
      },
      {
        stage: "Stage 04 · 중환자실 (MICU Bed 4)",
        status: "플레이 가능",
        hai: "SHEA 2022–2023 CLABSI(7일 드레싱·MSB·CHG) · VAP(30~45°·칫솔질[CHG 비권장]·SAT/SBT·SSD) · CAUTI(폐쇄배액·조기제거·CA-ASB) · CRAB 접촉주의",
        safety: "알람 피로(개별 한계치) 관리 · ISO 80369-3 ENFit 튜브 오연결 방지 & 라인 추적 · ICU 다약제 이중확인"
      },
      {
        stage: "Stage 05 · 수술실 (OR 7)",
        status: "플레이 가능",
        hai: "WHO 2018 / SHEA 2023 SSI 번들(절개 전 60분 항생제·클리퍼 제모·알코올 피부소독·정상체온 ≥36°C·혈당관리) · 멸균영역(습윤 침투·이중장갑)",
        safety: "IPSG 4 수술부위 표식 · WHO 수술안전 체크리스트(Sign In/Time Out/Sign Out) · 거즈/바늘/기구 계수(Surgical Count)"
      }
    ]
  };
})();
