# DEVLOG — Hospital Safety Escape (CODE: SAFE WARD)

> 직장과 집 PC를 오가며 작업할 때 안티그래비티가 이전 작업 맥락을 바로 파악할 수 있도록 유지하는 문서입니다.

## 1. 프로젝트 개요
- **게임명(가제)**: **CODE: SAFE WARD** — Clinical Escape Simulation
- **교육 대상**: 의과대학 학생, 신규 간호사
- **장르 / 방식**: 시각적 포인트앤클릭 방탈출 + 임상 시나리오 추리 (전문 의료 시뮬레이션 톤)
- **스테이지 난이도 구조 (5 Stages)**:
  1. **Stage 1 — 일반 병실 (Ward 702)** ✅ *구현 완료*
  2. **Stage 2 — 외래 진료·처치실 (Clinic 204)** ✅ *구현 완료*
  3. **Stage 3 — 응급실 (ER Bay 3)** ✅ *구현 완료*
  4. **Stage 4 — 중환자실 (MICU Bed 4)** ✅ *구현 완료*
  5. **Stage 5 — 수술실 (Operating Room 7)** ✅ *구현 완료 (실사 4종 완비)*
- **기술 스택**: Zero-Build Vanilla HTML5 / CSS3 / JavaScript + 인터랙티브 SVG 씬 (`index.html` 더블클릭만으로 직장·집 어디서나 즉시 실행)

## 2. 현재 진행 상태
- [x] GitHub 비공개 저장소 생성 및 직장/집 PC 동기화 환경 구축 (`erinus00/hospital-safety-escape`)
- [x] 최신 HAI·환자안전 케어 번들 레퍼런스 구축 (`docs/BUNDLE_GUIDELINES.md`, `js/bundles.js` 앱 내 번들 지침 도감 모달)
- [x] 5단계 임상 교육 기획서 작성 및 최신 번들 지침 반영 (`docs/GAME_DESIGN.md`)
- [x] 전문 의료 시뮬레이션 UI 및 포인트앤클릭 코어 엔진 구현 (`index.html`, `css/styles.css`, `js/engine.js`)
- [x] **Stage 1: 일반 병실 (Ward 702)** 전체 플레이 가능 구현 (`js/stages/stage1-ward.js`)
  - 9개 인터랙티브 핫스팟 + 실시간 SVG 시각 변화 + 벽면 바이탈/의료가스 정상 장비 탐색
  - IPSG 1 동명이인 환자 확인(2지표) & 베타락탐 알레르기 오투약 차단
  - WHO 손위생 Moment 2 실시간 감시 & **WHO 2024 PVC 번들** (정맥염 즉시 제거 · ANTT · 2% CHG 자연건조 · **Scrub the Hub**)
  - **KDCA CRE/CPE(카바페넴내성장내세균목)** 제2급 법정감염병 24시간 신고·접촉주의 번들 & 손상성 폐기물 3/4 밀봉·Recapping 금지
  - **4주기 급성기병원 인증기준 낙상 예방 번들(IPSG 6)** (Morse 65점 24h 초기/약물 재평가·4대 환경 교정·교육) & SBAR 보고(IPSG 2)
  - 4자리 임상 승인 코드(`7235`) 출입문 단말기 해제 & 번들 체크리스트 기반 임상 디브리핑 화면
- [x] **Stage 2: 외래 진료·처치실 (Clinic 204)** 전체 플레이 가능 구현 (`js/stages/stage2-outpatient.js`)
  - 실사 외래 처치실 씬(`stage2-clinic204.jpg`), 미라벨 혈액 튜브 클로즈업(`stage2-tubes-closeup.jpg`), 오염 바이알·노출 채혈침 클로즈업(`stage2-vials-closeup.jpg`) 3종 생성 및 무스포일러 정밀 핫스팟 매핑
  - 활동성 폐결핵(TB) 의심 환자 공기주의 트리아지(환자 수술용 마스크·음압격리실 AIIR·의료진 N95 밀착점검·제2급 법정감염병 24h 신고)
  - IPSG 1 유사 성명 외래 환자(박정훈 vs 박정현) 미라벨 검체 즉시 폐기·2지표 Chairside 재채혈
  - WHO 손위생 Moment 2 실시간 감시 + CDC 안전한 주사실무(One & Only) & 주사침 자상(NSI, HBsAg+ 노출) 즉시 세척·PEP 대응
  - IPSG 2 중요검사결과(K+ 6.4) & 전화처방 Read-back(인슐린 금지 약어 'U' 회피·2인 이중확인) 및 SBAR 4단계 인계
  - 4자리 임상 승인 코드(`9214`) 출입문 단말기 해제 & 번들 체크리스트 기반 디브리핑
- [x] **Stage 3: 응급실 (ER Bay 3)** 전체 플레이 가능 구현 (`js/stages/stage3-er.js`)
  - 실사 응급실 씬(`stage3-er-bay3.jpg`), 단일 혈액배양 트레이 클로즈업(`stage3-bloodculture-closeup.jpg`), 고농도 KCl·LASA 클로즈업(`stage3-kcl-closeup.jpg`) 3종 생성 및 무스포일러 12개 정밀 핫스팟 매핑
  - WHO 손위생 Moment 2 실시간 감시 + SSC 2021 혈액배양 2쌍 무균 채취 및 광범위 항생제 1시간 내 투여(45분 초과 지연 금지)
  - SSC 2021 패혈증 소생 번들(균형 정질액 30 mL/kg = 1,800 mL·젖산 2~4h 재검·1차 승압제 Norepinephrine MAP ≥65·근위부 말초정맥 단기 허용)
  - IPSG 3 고위험의약품 안전(고농도 KCl 원액 분리·IV Push 금지·Premix ≤10 mEq/hr·LASA 물리적 분리·Tall Man 표기·2인 독립적 이중확인)
  - 비말→AGP(기관내삽관) 공기주의 수준 PPE 격상(N95·보안경·가운·장갑, 수막구균 24h 항생제 격리) & 응급실→ICU I-PASS 5단계 인수인계
  - 4자리 임상 승인 코드(`1635`) 출입문 단말기 해제 & 번들 체크리스트 기반 디브리핑 (전 문항 NBME 길이 균등화·임상 오답지 원칙 적용)
- [x] **Stage 4: 중환자실 (MICU Bed 4)** 전체 플레이 가능 구현 (`js/stages/stage4-icu.js`)
  - 실사 중환자실 씬(`stage4-icu-bed4.jpg`) 및 3종 임상 클로즈업(`stage4-clabsi-closeup.jpg`, `stage4-cauti-closeup.jpg`, `stage4-lines-closeup.jpg`) 생성, 무스포일러 13개 정밀 핫스팟 매핑 및 인공호흡기·중환자실 사운드스케이프(`audio.js`) 연동
  - SHEA 2022 CLABSI 번들(WHO Moment 2·7일 드레싱·매일 필요성 검토·Scrub the Hub·MSB/CHG), SHEA 2022 VAP 번들(두부 30~45°·매일 칫솔질[일상 CHG 비권장]·SSD·SAT/SBT), SHEA 2023 CAUTI 번들(방광 아래·바닥 금지·폐쇄배액·조기 제거·CA-ASB 스튜어드십), ISO 80369-3 ENFit·알람 피로·CRAB 접촉주의 구현(탈출 코드 `7328`)
  - 전 문항 직종별(간호사 vs 의사) 실질 분리·입문 3지선다 축소·NBME 길이 균형 검증(`13문항 중 가장 긴 보기 1`)·라이브 브라우저 콘솔 오류 0건 검증 완료
- [x] **Stage 5: 수술실 (Operating Room 7)** 전체 플레이 가능 구현 (`js/stages/stage5-or.js`)
  - 실사 수술실 전경(`stage5-or7.jpg`) 및 3종 임상 클로즈업(`stage5-site-closeup.jpg`, `stage5-sterile-closeup.jpg`, `stage5-count-closeup.jpg`) 4종 완비 + 무스포일러 11개 정밀 핫스팟 매핑 및 양압·흡인·SpO2 수술실 사운드스케이프(`audio.js`) 연동
  - IPSG 4 좌우 오방포 Hard-Stop 타임아웃·WHO 3단계 체크리스트, SHEA 2023 SSI 번들(절개 전 60분 Cefazolin·클리퍼 제모·알코올 건조·≥36.0°C 가온·혈당 110–150·종료 후 항생제 중단), WHO 외과적 손소독 + 멸균영역 습윤 침투 재구성·이중장갑, 거즈 1장 불일치 봉합 중단/재탐색/폐쇄 전 X-ray·3회 2인 계수 & Sign Out 구현(탈출 코드 `4623`)
  - 전 문항 직종별(간호사 vs 의사) 실질 분리·입문 3지선다 축소·NBME 길이 균형 및 라이브 브라우저 0-오류 검증 완료

## 3. 결정된 사항
- 직장·집 PC 및 병원 교육 환경 호환성을 위해 빌드 도구·외부 패키지 없는 순수 웹 정적 구조 채택 (`file://` 및 `http://` 모두 정상 작동).
- 각 스테이지는 `js/stages/stageN-*.js` 독립 모듈로 관리하며, `window.SafeWardStages`에 등록하는 방식 사용.

## 4. 다음 할 일 (Next Steps)
1. 사용자 전 5단계 통합 플레이 피드백 수렴 및 세부 폴리싱
2. 요청 시 Stage 1~5 전체 포함 공유용 ZIP 패키지 업데이트 및 전 5단계 완주 통합 성적 보드 추가 검토

## 5. 작업 기록
- **2026-12-11 (1차)**: GitHub 비공개 저장소 초기화, 동기화 가이드(`README.md`), 워크플로우 규칙(`.agents/rules/project-workflow.md`) 생성.
- **2026-12-11 (2차)**: 5단계 게임 기획서(`docs/GAME_DESIGN.md`), 코어 엔진(`index.html`, `css/styles.css`, `js/engine.js`), 플레이 가능한 Stage 1(`js/stages/stage1-ward.js`) 구현 및 동기화 완료.
- **2026-12-11 (3차)**: 실사급 시네마틱 병원 시뮬레이션 화풍 확정 — Stage 1 메인 병실 씬(`stage1-ward702.jpg`), 말초정맥관 정맥염 클로즈업(`stage1-iv-closeup.jpg`), 손상성 폐기물 초과 적재 클로즈업(`stage1-sharps-closeup.jpg`) 3종 실사 이미지 생성 및 정밀 AR 핫스팟 오버레이로 전면 업그레이드 완료.
- **2026-12-11 (4차)**: 방탈출 몰입감 및 임상 관찰력 강화를 위해 병실 위 모든 핀·라벨·경고 표시 및 체크리스트/단말기 스포일러 전면 제거(순수 실사 탐색 + 중립 미세 호버), 벽면 바이탈 모니터·의료가스 패널 등 정상 장비 탐색 추가.
- **2026-12-12 (5차)**: 최신 국내외 HAI·환자안전 케어 번들 지침 조사 및 전면 반영 — `docs/BUNDLE_GUIDELINES.md` 및 앱 내 **임상 번들 지침 도감(`js/bundles.js`)** 추가(HAI 7대 번들 + IPSG 6대 번들 + 5단계 매핑), `docs/GAME_DESIGN.md` 5단계 로드맵 최신화(WHO 2024 PVC, SHEA/IDSA/APIC 2022–2023 CLABSI·CAUTI·VAP[칫솔질 구강간호/CHG 비권장]·SSI, SSC 2021 패혈증 Hour-1, KDCA CRE 제2급 24h/CPE 추가신고, 4주기 인증기준 낙상·고위험의약품), Stage 1에 WHO 2024 PVC 3단계(Scrub the Hub 포함)·CRE 용어 최신화 및 법정신고·침대 가이드레일 핫스팟 확장·디브리핑 번들 체크리스트 반영.
- **2026-12-15 (6차)**: **Stage 2: 외래 진료·처치실 (Clinic 204)** 전체 구현 완료 — 실사 이미지 3종(`stage2-clinic204.jpg`, `stage2-tubes-closeup.jpg`, `stage2-vials-closeup.jpg`) 생성 및 무스포일러 정밀 핫스팟 매핑, `js/stages/stage2-outpatient.js` 구현(결핵 공기주의 트리아지·IPSG 1 미라벨 검체·WHO Moment 2/CDC One & Only 안전주사·NSI PEP·IPSG 2 Read-back & SBAR, 탈출 코드 `9214`), `engine.js`·`index.html`·`bundles.js`·`GAME_DESIGN.md` 연동 완료.
- **2026-12-16 (7차)**: **NBME 문항 품질 개선 (정답 길이 편향 전면 제거)** — Stage 1(8문항) 및 Stage 2(8문항) 총 16개 객관식 선택지의 글자 수·문장 구조 균등화, SBAR 모든 보기에 동일 `[S][B][A][R]` 구조 적용, 임상적으로 그럴듯한 오답지(장갑 착용 시 손위생 생략 함정, 세팔로스포린 교차반응 함정, 밸브형 N95 환자 착용 등)로 전면 개편. 향후 Stage 3~5 자동 적용을 위해 `.agents/rules/project-workflow.md`에 NBME 출제 원칙 영구 등록.
- **2026-12-16 (8차)**: **Stage 3: 응급실 (ER Bay 3)** 전체 구현 완료 — 실사 이미지 3종(`stage3-er-bay3.jpg`, `stage3-bloodculture-closeup.jpg`, `stage3-kcl-closeup.jpg`) 생성 및 무스포일러 12개 정밀 핫스팟 매핑, `js/stages/stage3-er.js` 구현(SSC 2021 패혈증 Hour-1·혈액배양 2쌍·균형 정질액 30mL/kg·Norepinephrine MAP≥65·IPSG 3 고농도 KCl/LASA 이중확인·AGP 격리 전환·ICU I-PASS 5단계, 탈출 코드 `1635`, NBME 길이 균등화 100% 적용), `index.html`·`engine.js`·`bundles.js`·`GAME_DESIGN.md` 연동 완료.
- **2026-12-16 (9차)**: **현장 오디오 사운드스케이프(`js/audio.js`) & 직종·경력 맞춤형 난이도·문항 분기 시스템 구축** — 스테이지별 병원 배경 소음·모니터 비프/알람·환자 기침/불편감 한국어 음성·4음 차임벨 원내 방송·효과음 및 HUD 음소거/볼륨 컨트롤 추가. 시작 화면에서 직종(간호사/의사)·경력(입문/경력/시니어) 선택 시 감점 배율(`0.7×/1.0×/1.4×`)·힌트 제한·입문 가이드가 자동 적용되며, Stage 3 응급실 간호 실무 맞춤 분기 및 Stage 1~3 각 의사 전용 심화 임상 판단 문항 추가 완료.
- **2026-12-16 (10차)**: **환자 오디오 리얼리즘 개선 & 직종·경력 실질 차별화** — 기계적·발랄하던 환자 TTS를 전면 제거하고 비언어적 생리 효과음(기침·산소마스크 빈호흡·병상 뒤척임) + 화면 환자 자막(`💬 환자`)으로 교체(TTS는 원내 방송 전용). 입문 모드 4지선다→3지선다 자동 축소(`engine.js`), Stage 3 간호사 트랙 전 문항(수액 모니터링·Norepinephrine 말초 혈관외유출·채혈 지연 보고·삽관 보조 PPE·간호 SBAR)과 의사 트랙(결핵 AFB/Xpert 진단 처방·고칼륨혈증 Calcium gluconate·수막염 LP 전 항생제/Dexamethasone·HES/승압제 약리·I-PASS 5단계)의 임상 범위·난이도를 실질적으로 분리 완료.
- **2026-12-16 (11차)**: **Stage 4: 중환자실 (MICU Bed 4)** 전체 구현 완료 — 실사 이미지 4종(`stage4-icu-bed4.jpg`, `stage4-clabsi-closeup.jpg`, `stage4-cauti-closeup.jpg`, `stage4-lines-closeup.jpg`) 생성 및 무스포일러 13개 핫스팟 매핑, `js/stages/stage4-icu.js` 구현(SHEA 2022–2023 CLABSI·VAP[2022 칫솔질/CHG 비권장]·CAUTI·ENFit·알람 피로·CRAB 접촉주의, 탈출 코드 `7328`), 인공호흡기·ICU 사운드스케이프(`audio.js`), 직종·경력별 문항 분기 및 라이브 브라우저 0-오류·NBME 균형 검증 완료.
- **2026-12-16 (12차)**: **공식 이대서울병원(EUMC Seoul) 격리표지판 3종 교체 & Stage 5: 수술실 (Operating Room 7) 구현 완료** — Stage 1~4 출입문 격리 안내판을 공식 EUMC 표지(`sign-airborne.jpg`, `sign-droplet.jpg`, `sign-contact.jpg`)로 실사 합성 업그레이드. 이어서 Stage 5(`js/stages/stage5-or.js`, 코드 `4623`, IPSG 4 WHO 체크리스트·SHEA 2023 SSI 번들·멸균영역 습윤 침투·거즈 계수 불일치/X-ray) 및 수술실 오디오(`audio.js`) 구현, 실사 4종(`stage5-or7.jpg`[마취 커튼·기관내삽관 ETT·평면 거즈 카운팅 카트·킥버킷 반영], `stage5-site-closeup.jpg`, `stage5-sterile-closeup.jpg`, `stage5-count-closeup.jpg`) 정밀 핫스팟 매핑, 전 12문항 NBME 길이 균등화 및 라이브 브라우저 검증 완료.
- **2026-12-16 (13차)**: **랜덤 돌발 위급 상황 인터럽트 시스템(`js/emergencies.js`, CODE ALERT) 구현** — 전 스테이지 공통 3종(원내 화재 Code Red R.A.C.E./P.A.S.S.·주사침 찔림사고 NSI·돌발 낙상/항응고제 지연성 ICH) 및 Stage 4 중환자실 전용 2종(자가 발관 Self-Extubation·중심정맥관 자가 발거/정맥 공기색전증 Durant 체위)을 직종(간호사/의사)·경력(입문 3지선다) 분기 및 NBME 균등화로 구축. 플레이 중 무작위 시점 자동 발령(모달 비충돌 큐) + HUD `🚨 돌발 상황` 수동 훈련 버튼, 긴급 경보음·PA 방송(`audio.js`), 적색 화면 경보 플래시, 안정화 전 창 잠금, 1차 시도 보너스 및 디브리핑 카드 연동 완료.
- **2026-12-17 (14차)**: **iPadOS(아이패드) 및 오프라인 PWA 전면 대응 완료** — `manifest.json`, `sw.js`(전 5단계 HTML/CSS/JS 및 실사 20종 오프라인 캐시), iPad 홈 화면 아이콘(`assets/icons/apple-touch-icon-180.png`, `icon-512.png`, `icon.svg`) 추가. `index.html`에 iOS 전체화면 PWA 메타태그·`viewport-fit=cover` 적용, `js/audio.js`에 iPadOS Safari 첫 터치 Web Audio·SpeechSynthesis 자동 잠금해제 및 탭 복귀 `resume()` 추가, `css/styles.css`·`js/engine.js`에 `100dvh`·Safe Area·iPad 가로/세로 반응형·44px 터치 타깃·무스포일러 `🔍 영역 스캔`(1.8초 중립 펄스) 기능 추가.
- **2026-12-17 (15차)**: **현장 리얼리즘 & 퀴즈 품질 개선 완료** — ① Stage 2 외래 처치실(`stage2-clinic204.jpg`) 창밖 야경→맑은 주간 채광 실사 교체 및 시나리오 시각 `10:40 DAYTIME` 반영, ② Stage 1 일반 병실(`stage1-ward702.jpg`) 침대 발쪽(Footboard) 거치형 알코올 손소독제(ABHR) 추가 및 클릭 핫스팟(`#hs-abhr-footboard`) 연동(벽면·침대 발쪽 모두 WHO 손위생 가능), ③ 돌발 위급 상황(`CODE ALERT`) 전체에 **1.45초 현장 라이브 모션 컷인 + 카메라 쉐이크 + 맞춤 효과음 + 모달 내 실시간 애니메이션 뷰포트** 구현, ④ **전 스테이지(1~5) 및 돌발 상황 전 문항 선택지 순서 Fisher-Yates 무작위 셔플 및 1~4번 자동 재번호(`prepareChoiceLists`)** 적용.
- **2026-12-17 (16차)**: **환자안전 문항 대폭 확충 & 3-Way 출제 영역 비중 선택(Focus Mode) 구현** — 스테이지 선택 화면에 **`⚖️ 반반 (균형)` / `🛡️ 환자안전 위주` / `🦠 감염관리 위주`** 선택기 추가(`localStorage` 저장). 신규 모듈 `js/focus-modules.js`에 NBME 균등화 **신규 환자안전 10문항** + **신규 감염관리 5문항** 구축(한쪽 위주 선택 시에도 반대편 핵심 문항 ~25~30% 유지). 돌발 위급 상황에도 **급성 수혈 부작용**·**혈액 대량 유출(Blood Spill)** 2종 추가 및 모드별 가중 출제 연동 완료.
- **2026-12-17 (17차)**: **돌발 위급 상황(`CODE ALERT`) 7종 전체 실사 시네마틱 컷인 업그레이드** — 기존 단순 SVG 도형 모션을 전면 폐기하고, Stage 1~5와 동일한 35mm 실사 병원 사진 7종(`emg-fire.jpg`, `emg-fall.jpg`, `emg-nsi.jpg`, `emg-self-extubation.jpg`, `emg-cvc-dislodge.jpg`, `emg-transfusion.jpg`, `emg-blood-spill.jpg`) 생성 및 카메라 충격·화염 조도 플리커·긴급 줌인·경보등 글로우·텔레메트리 바 연동 완료(`sw.js` 오프라인 캐시 43종 동기화).
