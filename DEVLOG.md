# DEVLOG — Hospital Safety Escape (CODE: SAFE WARD)

> 직장과 집 PC를 오가며 작업할 때 안티그래비티가 이전 작업 맥락을 바로 파악할 수 있도록 유지하는 문서입니다.

## 1. 프로젝트 개요
- **게임명(가제)**: **CODE: SAFE WARD** — Clinical Escape Simulation
- **교육 대상**: 의과대학 학생, 신규 간호사
- **장르 / 방식**: 시각적 포인트앤클릭 방탈출 + 임상 시나리오 추리 (전문 의료 시뮬레이션 톤)
- **스테이지 난이도 구조 (5 Stages)**:
  1. **Stage 1 — 일반 병실 (Ward 702)** ✅ *구현 완료*
  2. **Stage 2 — 외래 진료·처치실 (Outpatient Clinic)** ⏳ *예정*
  3. **Stage 3 — 응급실 (Emergency Department)** ⏳ *예정*
  4. **Stage 4 — 중환자실 (Intensive Care Unit)** ⏳ *예정*
  5. **Stage 5 — 수술실 (Operating Room)** ⏳ *예정*
- **기술 스택**: Zero-Build Vanilla HTML5 / CSS3 / JavaScript + 인터랙티브 SVG 씬 (`index.html` 더블클릭만으로 직장·집 어디서나 즉시 실행)

## 2. 현재 진행 상태
- [x] GitHub 비공개 저장소 생성 및 직장/집 PC 동기화 환경 구축 (`erinus00/hospital-safety-escape`)
- [x] 5단계 임상 교육 기획서 작성 (`docs/GAME_DESIGN.md`)
- [x] 전문 의료 시뮬레이션 UI 및 포인트앤클릭 코어 엔진 구현 (`index.html`, `css/styles.css`, `js/engine.js`)
- [x] **Stage 1: 일반 병실 (Ward 702)** 전체 플레이 가능 구현 (`js/stages/stage1-ward.js`)
  - 9개 인터랙티브 핫스팟 + 실시간 SVG 시각 변화 + 실시간 ECG 바이탈 모니터
  - 동명이인 환자 확인(2지표) & 베타락탐 알레르기 오투약 차단
  - WHO 손위생 Moment 2 실시간 감시 & 말초정맥관 정맥염 제거·2% CHG 자연건조 원칙
  - CRE(KPC) 접촉주의 격리 설정 & 손상성 폐기물 3/4 밀봉 교체·Recapping 금지
  - Morse 낙상 고위험군(65점) 병상 4대 환경 직접 교정 & SBAR 보고
  - 4자리 임상 승인 코드(`7235`) 출입문 단말기 해제 & 근거 기반 임상 디브리핑 화면
- [ ] Stage 1 실제 플레이 피드백 반영 (난이도·비주얼·임상 문구 미세 조정)
- [ ] Stage 2 (외래 진료·처치실) 설계 및 구현
- [ ] Stage 3~5 (응급실 → 중환자실 → 수술실) 순차 구현

## 3. 결정된 사항
- 직장·집 PC 및 병원 교육 환경 호환성을 위해 빌드 도구·외부 패키지 없는 순수 웹 정적 구조 채택 (`file://` 및 `http://` 모두 정상 작동).
- 각 스테이지는 `js/stages/stageN-*.js` 독립 모듈로 관리하며, `window.SafeWardStages`에 등록하는 방식 사용.

## 4. 다음 할 일 (Next Steps)
1. 사용자가 `index.html`을 열어 **Stage 1 (Ward 702)**을 직접 플레이해 본 뒤 톤·난이도·연출 피드백 수렴
2. 피드백을 반영해 공통 UI/연출 개선 (필요 시 사운드 효과, 아이템 인벤토리, 제한 시간/긴장감 요소 추가)
3. **Stage 2: 외래 진료·처치실** (`js/stages/stage2-outpatient.js`) 구현 (결핵 공기주의 트리아지, 검체 라벨 오류, 주사침 자상 NSI 대응, 구두처방 Read-back)

## 5. 작업 기록
- **2026-12-11 (1차)**: GitHub 비공개 저장소 초기화, 동기화 가이드(`README.md`), 워크플로우 규칙(`.agents/rules/project-workflow.md`) 생성.
- **2026-12-11 (2차)**: 5단계 게임 기획서(`docs/GAME_DESIGN.md`), 코어 엔진(`index.html`, `css/styles.css`, `js/engine.js`), 플레이 가능한 Stage 1(`js/stages/stage1-ward.js`) 구현 및 동기화 완료.
- **2026-12-11 (3차)**: 실사급 시네마틱 병원 시뮬레이션 화풍 확정 — Stage 1 메인 병실 씬(`stage1-ward702.jpg`), 말초정맥관 정맥염 클로즈업(`stage1-iv-closeup.jpg`), 손상성 폐기물 초과 적재 클로즈업(`stage1-sharps-closeup.jpg`) 3종 실사 이미지 생성 및 정밀 AR 핫스팟 오버레이로 전면 업그레이드 완료.
- **2026-12-11 (4차)**: 방탈출 몰입감 및 임상 관찰력 강화를 위해 병실 위 모든 핀·라벨·경고 표시 및 체크리스트/단말기 스포일러 전면 제거(순수 실사 탐색 + 중립 미세 호버), 벽면 바이탈 모니터·의료가스 패널 등 정상 장비 탐색 추가.
