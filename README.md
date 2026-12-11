# Hospital Safety Escape (병원 감염관리 · 환자안전 교육용 방탈출 게임)

병원 환경에서 **의료관련감염(HAI) 예방**과 **환자 안전(Patient Safety)** 관련 문제를 직접 해결하며 탈출하는 교육 목적의 방탈출 게임 프로젝트입니다.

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
