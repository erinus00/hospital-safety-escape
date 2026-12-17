# CODE: SAFE WARD — 병원 감염관리 · 환자안전 교육용 방탈출 게임

의과대학 학생과 신규 간호사를 대상으로, 병원 환경(병실 → 외래 → 응급실 → 중환자실 → 수술실)에서 **의료관련감염(HAI) 예방**과 **환자 안전(Patient Safety)** 문제를 시각적으로 탐색하고 추리해 탈출하는 교육용 게임입니다.

## 바로 실행하기
- **PC**: 별도 설치나 서버 실행 없이 프로젝트 폴더의 **`index.html`** 파일을 브라우저(Chrome, Edge 등)로 바로 열면 즉시 플레이할 수 있습니다.
- **iPad (아이패드 PWA · 오프라인 지원)**: GitHub Pages 등 HTTPS 주소로 배포한 뒤 아이패드 Safari에서 열어 **공유 → 홈 화면에 추가**를 선택하면 전체화면 앱처럼 실행되며, 한 번 열면 오프라인 환경에서도 전 5단계를 플레이할 수 있습니다. (터치 환경에서는 상단 **`🔍 영역 스캔`** 버튼으로 탐색 가능한 장비 영역을 1.8초간 중립 확인할 수 있습니다.)

## 직장과 집 PC 간 동기화 가이드

### 1. 다른 PC에서 처음 열 때 (최초 1회)
1. **Git**과 **GitHub CLI(`gh`)** 설치
2. 터미널(또는 안티그래비티)에서 GitHub 로그인:
   ```powershell
   gh auth login
   gh auth setup-git
   ```
3. 프로젝트 복제(Clone):
   ```powershell
   git clone https://github.com/erinus00/hospital-safety-escape.git
   ```
4. 안티그래비티에서 복제한 `hospital-safety-escape` 폴더를 프로젝트(워크스페이스)로 열기

### 2. 평소 작업 루틴 (직장 ↔ 집)
- **작업 시작할 때**: 안티그래비티에게 *"최신 코드 받아오고 DEVLOG 읽고 이어서 하자"* 라고 말하기 (`git pull`)
- **작업 끝낼 때**: 안티그래비티에게 *"DEVLOG 정리하고 GitHub에 올려줘"* 라고 말하기 (`git add`, `git commit`, `git push`)

## 주요 문서
- `DEVLOG.md`: 기획, 진행 현황, 다음 할 일 기록 (PC 간 작업 맥락 이어가기용)
- `.agents/rules/project-workflow.md`: 안티그래비티가 이 프로젝트에서 자동으로 따르는 동기화·기록 규칙
