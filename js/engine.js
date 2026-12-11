/* ==========================================================================
   CODE: SAFE WARD — Core Game Engine & Stage Controller
   ========================================================================== */

(function () {
  "use strict";

  const STAGE_CATALOG = [
    {
      id: "stage1-ward",
      num: "01",
      title: "일반 병실 · Ward 702",
      difficulty: "★☆☆☆☆",
      playable: true,
      summary: "야간 당직 첫 순회 — 동명이인 알레르기 투약, 말초정맥관 무균술, CRE 접촉주의, 낙상 고위험 환경을 교차 추리하여 병실 안전 잠금을 해제하십시오.",
      topics: ["환자 확인(2지표)", "WHO 손위생 & PVC", "CRE 접촉주의·폐기물", "낙상 예방 & SBAR"]
    },
    {
      id: "stage2-outpatient",
      num: "02",
      title: "외래 진료·처치실 · Outpatient Clinic",
      difficulty: "★★☆☆☆",
      playable: false,
      summary: "활동성 결핵 의심 환자 공기주의 트리아지, 채혈 검체 라벨 오류, 주사침 자상 노출 후 대응, 구두처방(Read-back) 검증.",
      topics: ["공기주의(TB)", "검체 라벨링", "주사침 자상(NSI)", "무균 주사"]
    },
    {
      id: "stage3-er",
      num: "03",
      title: "응급실 · Emergency Department",
      difficulty: "★★★☆☆",
      playable: false,
      summary: "패혈증 혈액배양 2쌍 채취 원칙, 고위험 의약품(KCl·인슐린) 이중확인, 비말/공기 복합 격리 및 긴급 SBAR 인수인계.",
      topics: ["혈액배양 무균술", "고위험 의약품", "응급 격리 분류", "긴급 SBAR"]
    },
    {
      id: "stage4-icu",
      num: "04",
      title: "중환자실 · Intensive Care Unit",
      difficulty: "★★★★☆",
      playable: false,
      summary: "중심정맥관(CLABSI)·인공호흡기(VAP)·유치도뇨관(CAUTI) 3대 기구관련감염 번들과 다제내성균(CRAB/VRE), 튜브 연결 안전 검증.",
      topics: ["CLABSI 번들", "VAP 예방", "CAUTI 예방", "알람·라인 안전"]
    },
    {
      id: "stage5-or",
      num: "05",
      title: "수술실 · Operating Room",
      difficulty: "★★★★★",
      playable: false,
      summary: "WHO 수술안전 체크리스트(Sign In/Time Out/Sign Out), 예방적 항생제 타이밍, 멸균영역 오염 판별, 수술 기구·거즈 계수 불일치 추리.",
      topics: ["WHO 수술 체크리스트", "수술부위감염(SSI)", "멸균영역 유지", "거즈·기구 계수"]
    }
  ];

  const state = {
    activeStage: null,
    score: 100,
    elapsedSec: 0,
    timerHandle: null,
    violations: [],
    clues: [],
    missionsDone: {},
    codeDigits: {},
    flags: {},
    hintIndex: 0
  };

  // DOM helpers
  const $ = (id) => document.getElementById(id);

  function showScreen(screenId) {
    document.querySelectorAll(".screen").forEach((s) => s.classList.remove("active"));
    $(screenId).classList.add("active");
  }

  function formatTime(totalSec) {
    const m = String(Math.floor(totalSec / 60)).padStart(2, "0");
    const s = String(totalSec % 60).padStart(2, "0");
    return `${m}:${s}`;
  }

  function stopTimer() {
    if (state.timerHandle) {
      clearInterval(state.timerHandle);
      state.timerHandle = null;
    }
  }

  function startTimer() {
    stopTimer();
    state.elapsedSec = 0;
    $("hud-timer").textContent = "00:00";
    state.timerHandle = setInterval(() => {
      state.elapsedSec += 1;
      $("hud-timer").textContent = formatTime(state.elapsedSec);
    }, 1000);
  }

  function showToast(message, type = "info") {
    const layer = $("scene-toast-layer");
    const toast = document.createElement("div");
    toast.className = `toast ${type}`;
    toast.textContent = message;
    layer.appendChild(toast);
    setTimeout(() => {
      toast.style.opacity = "0";
      toast.style.transition = "opacity 0.25s ease";
      setTimeout(() => toast.remove(), 260);
    }, 3400);
  }

  function setObservation(text) {
    $("obs-text").textContent = text;
  }

  function openModal(tag, title, contentBuilder) {
    $("modal-tag").textContent = tag;
    $("modal-title").textContent = title;
    const body = $("modal-body");
    body.innerHTML = "";
    contentBuilder(body);
    $("modal-overlay").classList.remove("hidden");
  }

  function closeModal() {
    $("modal-overlay").classList.add("hidden");
  }

  // Stage API exposed to individual stage modules
  const api = {
    getState: () => state,
    setFlag(key, value) {
      state.flags[key] = value;
      renderHUD();
      if (state.activeStage && state.activeStage.syncSceneVisuals) {
        state.activeStage.syncSceneVisuals(api);
      }
    },
    getFlag(key) {
      return state.flags[key];
    },
    addClue(id, title, detail) {
      if (state.clues.some((c) => c.id === id)) return false;
      state.clues.push({ id, title, detail });
      renderSidebar();
      return true;
    },
    penalize(points, reason) {
      state.score = Math.max(0, state.score - points);
      state.violations.push(`${formatTime(state.elapsedSec)} · ${reason} (-${points}점)`);
      renderHUD();
      showToast(`⚠️ 프로토콜 위반 (-${points}점): ${reason}`, "danger");
    },
    completeMission(missionId, digitSlotIndex, digitValue, toastMsg) {
      if (state.missionsDone[missionId]) return;
      state.missionsDone[missionId] = true;
      if (typeof digitSlotIndex === "number") {
        state.codeDigits[digitSlotIndex] = String(digitValue);
      }
      renderHUD();
      renderSidebar();
      if (state.activeStage && state.activeStage.syncSceneVisuals) {
        state.activeStage.syncSceneVisuals(api);
      }
      if (toastMsg) showToast(toastMsg, "safe");
    },
    isMissionDone(missionId) {
      return Boolean(state.missionsDone[missionId]);
    },
    allMissionsDone() {
      if (!state.activeStage) return false;
      return state.activeStage.missions.every((m) => state.missionsDone[m.id]);
    },
    setObservation,
    showToast,
    openModal,
    closeModal,
    triggerVictory() {
      stopTimer();
      closeModal();
      renderDebrief();
      showScreen("screen-debrief");
    }
  };

  function renderHUD() {
    if (!state.activeStage) return;
    $("hud-stage-code").textContent = state.activeStage.code;
    $("hud-stage-title").textContent = state.activeStage.title;

    $("hud-score-value").textContent = state.score;
    const bar = $("hud-score-bar");
    bar.style.width = `${state.score}%`;
    bar.classList.remove("warn", "danger");
    if (state.score < 60) bar.classList.add("danger");
    else if (state.score < 85) bar.classList.add("warn");

    const doneCount = Object.keys(state.missionsDone).length;
    const totalCount = state.activeStage.missions.length;
    $("hud-progress").textContent = `${doneCount} / ${totalCount}`;

    const pillsWrap = $("hud-status-pills");
    pillsWrap.innerHTML = "";
    if (state.activeStage.getStatusPills) {
      state.activeStage.getStatusPills(api).forEach((pill) => {
        const el = document.createElement("span");
        el.className = `status-pill ${pill.variant || ""}`;
        el.textContent = pill.label;
        pillsWrap.appendChild(el);
      });
    }
  }

  function renderSidebar() {
    if (!state.activeStage) return;

    // Code slots (neutral labels until discovered)
    const slotsEl = $("code-slots");
    slotsEl.innerHTML = "";
    const labels = state.activeStage.codeSlotLabels || ["1st", "2nd", "3rd", "4th"];
    labels.forEach((lbl, idx) => {
      const val = state.codeDigits[idx];
      const div = document.createElement("div");
      div.className = `code-slot ${val ? "unlocked" : ""}`;
      div.innerHTML = `
        <span class="digit">${val || "?"}</span>
        <span class="slot-tag">${val ? lbl : `CODE #${idx + 1}`}</span>
      `;
      slotsEl.appendChild(div);
    });

    // Mission list (hide spoilers until solved)
    const mList = $("mission-list");
    mList.innerHTML = "";
    const doneCount = Object.keys(state.missionsDone).length;
    $("sidebar-mission-count").textContent = `${doneCount} / ${state.activeStage.missions.length}`;
    state.activeStage.missions.forEach((m, idx) => {
      const done = Boolean(state.missionsDone[m.id]);
      const li = document.createElement("li");
      li.className = `mission-item ${done ? "done" : ""}`;
      li.innerHTML = `
        <span class="mission-check">${done ? "✓" : ""}</span>
        <div>
          <span class="mission-title">${done ? m.title : `미확인 임상 위험요인 #${idx + 1}`}</span>
          <span class="mission-sub">${done ? m.solvedSummary : "병실 내 이상 징후를 직접 관찰하여 찾아내십시오."}</span>
        </div>
      `;
      mList.appendChild(li);
    });

    // Clue list
    const cList = $("clue-list");
    $("sidebar-clue-count").textContent = `${state.clues.length}건`;
    if (state.clues.length === 0) {
      cList.innerHTML = `<div class="empty-clues">병실 오브젝트를 조사하면 핵심 임상 단서가 이곳에 정리됩니다.</div>`;
    } else {
      cList.innerHTML = "";
      state.clues.forEach((c) => {
        const div = document.createElement("div");
        div.className = "clue-item";
        div.innerHTML = `<strong>${c.title}</strong><span>${c.detail}</span>`;
        cList.appendChild(div);
      });
    }
  }

  function renderDebrief() {
    const stage = state.activeStage;
    $("debrief-title").textContent = `${stage.code} — ${stage.title} 탈출 완료`;
    $("debrief-subtitle").textContent = stage.debriefSubtitle;
    $("btn-replay-stage").textContent = `${stage.code} 다시 도전`;

    let grade = "C";
    if (state.score >= 95 && state.violations.length === 0) grade = "S";
    else if (state.score >= 85) grade = "A";
    else if (state.score >= 70) grade = "B";

    $("debrief-grade").textContent = grade;
    $("debrief-score").textContent = `${state.score} / 100`;
    $("debrief-time").textContent = formatTime(state.elapsedSec);
    $("debrief-errors").textContent = `${state.violations.length}회`;

    const cardsWrap = $("debrief-cards");
    cardsWrap.innerHTML = "";
    stage.debriefCards.forEach((card) => {
      const el = document.createElement("article");
      el.className = "debrief-card";
      el.innerHTML = `
        <span class="dc-tag">${card.tag}</span>
        <h3>${card.title}</h3>
        <p>${card.body}</p>
        <div class="dc-ref">근거 지침: ${card.reference}</div>
      `;
      cardsWrap.appendChild(el);
    });

    const vWrap = $("debrief-violations-wrap");
    const vList = $("debrief-violations-list");
    if (state.violations.length > 0) {
      vWrap.classList.remove("hidden");
      vList.innerHTML = "";
      state.violations.forEach((v) => {
        const li = document.createElement("li");
        li.textContent = v;
        vList.appendChild(li);
      });
    } else {
      vWrap.classList.add("hidden");
    }
  }

  function showIntroBriefing() {
    const stage = state.activeStage;
    if (!stage) return;
    openModal(`${stage.code} · CLINICAL BRIEFING`, stage.introTitle, (body) => {
      body.innerHTML = `
        <div class="clinical-doc">
          <div class="clinical-doc-header">
            <h4>야간 당직 인계 및 시뮬레이션 브리핑</h4>
            <span class="critical-stamp">CODE: SAFE WARD</span>
          </div>
          ${stage.introHtml}
        </div>
        <div class="feedback-box info">
          <strong>탐색 팁:</strong> 화면의 각 장비·문서·환자 주변을 직접 클릭해 조사하십시오. 무균 처치 전 <strong>손위생(ABHR)</strong> 수행 여부를 시스템이 실시간 감시합니다.
        </div>
        <div style="text-align:right;">
          <button id="btn-start-inspect" class="primary-btn">병실 조사 시작</button>
        </div>
      `;
      body.querySelector("#btn-start-inspect").addEventListener("click", closeModal);
    });
  }

  function showNextHint() {
    const stage = state.activeStage;
    if (!stage || !stage.getHint) return;
    const hint = stage.getHint(api);
    openModal("CLINICAL SUPERVISOR HINT", "임상 지도교수 힌트", (body) => {
      body.innerHTML = `
        <div class="feedback-box info">${hint}</div>
        <div style="text-align:right;">
          <button id="btn-close-hint" class="primary-btn">확인</button>
        </div>
      `;
      body.querySelector("#btn-close-hint").addEventListener("click", closeModal);
    });
  }

  function startStage(stageId) {
    const registry = window.SafeWardStages || {};
    const stageModule = registry[stageId];
    if (!stageModule) return;

    state.activeStage = stageModule;
    state.score = 100;
    state.violations = [];
    state.clues = [];
    state.missionsDone = {};
    state.codeDigits = {};
    state.flags = stageModule.initialFlags
      ? JSON.parse(JSON.stringify(stageModule.initialFlags))
      : {};

    const container = $("scene-container");
    container.innerHTML = stageModule.renderSceneSvg();
    stageModule.bindHotspots(container, api);

    renderHUD();
    renderSidebar();
    setObservation(stageModule.initialObservation);
    showScreen("screen-game");
    startTimer();
    showIntroBriefing();
  }

  function renderMenu() {
    const wrap = $("stage-cards");
    wrap.innerHTML = "";
    STAGE_CATALOG.forEach((st) => {
      const card = document.createElement("div");
      card.className = `stage-card ${st.playable ? "playable" : "locked"}`;
      card.innerHTML = `
        <div class="stage-num-badge">
          <span>STAGE</span>
          ${st.num}
        </div>
        <div class="stage-info">
          <h3>
            ${st.title}
            <span class="diff-stars" title="난이도">${st.difficulty}</span>
          </h3>
          <p>${st.summary}</p>
          <div class="topic-chips">
            ${st.topics.map((t) => `<span class="topic-chip">${t}</span>`).join("")}
          </div>
        </div>
        <div>
          <button class="stage-action-btn ${st.playable ? "start" : "coming"}" ${st.playable ? "" : "disabled"}>
            ${st.playable ? "시뮬레이션 시작 →" : "개발 예정"}
          </button>
        </div>
      `;
      if (st.playable) {
        card.querySelector("button").addEventListener("click", () => startStage(st.id));
      }
      wrap.appendChild(card);
    });
  }

  function bindGlobalEvents() {
    $("btn-back-menu").addEventListener("click", () => {
      stopTimer();
      closeModal();
      showScreen("screen-menu");
    });
    $("btn-hint").addEventListener("click", showNextHint);
    $("btn-intro-brief").addEventListener("click", showIntroBriefing);
    $("btn-modal-close").addEventListener("click", closeModal);
    $("modal-overlay").addEventListener("click", (e) => {
      if (e.target === $("modal-overlay")) closeModal();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeModal();
    });
    $("btn-replay-stage").addEventListener("click", () => {
      if (state.activeStage) startStage(state.activeStage.id);
    });
    $("btn-debrief-menu").addEventListener("click", () => {
      showScreen("screen-menu");
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    renderMenu();
    bindGlobalEvents();
  });
})();
