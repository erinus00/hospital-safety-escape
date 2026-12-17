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
      summary: "야간 당직 첫 순회 — IPSG 1 동명이인 알레르기 투약, WHO 2024 말초정맥관(PVC) 번들, KDCA CRE/CPE 제2급 신고·접촉주의, 4주기 낙상 예방 번들을 교차 추리합니다.",
      topics: ["IPSG 1 환자확인·투약", "WHO 2024 PVC 번들", "CRE/CPE 제2급·접촉주의", "4주기 낙상 번들 & SBAR"]
    },
    {
      id: "stage2-outpatient",
      num: "02",
      title: "외래 진료·처치실 · Clinic 204",
      difficulty: "★★☆☆☆",
      playable: true,
      summary: "활동성 결핵(TB) 공기주의 트리아지, IPSG 1 채혈 검체 2지표 라벨링, CDC 안전한 주사실무(One & Only), 주사침 자상(NSI) 대응, IPSG 2 Read-back 검증.",
      topics: ["결핵 공기주의(N95)", "IPSG 1 검체 라벨링", "CDC 안전주사·NSI", "IPSG 2 Read-back"]
    },
    {
      id: "stage3-er",
      num: "03",
      title: "응급실 · ER Bay 3",
      difficulty: "★★★☆☆",
      playable: true,
      summary: "SSC 2021 패혈증 Hour-1 번들(혈액배양 2쌍·항생제 1h·균형 정질액 30 mL/kg·Norepinephrine MAP≥65), IPSG 3 고위험의약품(KCl·LASA) 이중확인, AGP 격리 전환 및 ICU I-PASS 인계.",
      topics: ["패혈증 Hour-1 번들", "혈액배양 2쌍 무균술", "IPSG 3 KCl·LASA", "AGP 격리·I-PASS"]
    },
    {
      id: "stage4-icu",
      num: "04",
      title: "중환자실 · MICU Bed 4",
      difficulty: "★★★★☆",
      playable: true,
      summary: "SHEA/IDSA/APIC 2022–2023 3대 기구관련감염 번들(CLABSI·CAUTI·VAP 칫솔질 구강간호/SAT·SBT)과 CRAB 접촉주의, 알람 피로·ENFit 라인 안전 검증.",
      topics: ["CLABSI 번들(MSB)", "VAP 번들(2022 개정)", "CAUTI 번들", "ENFit·알람·CRAB"]
    },
    {
      id: "stage5-or",
      num: "05",
      title: "수술실 · Operating Room 7",
      difficulty: "★★★★★",
      playable: true,
      summary: "IPSG 4 WHO 수술안전 체크리스트(Sign In/Time Out/Sign Out), SHEA 2023 SSI 예방 번들(항생제 60분·클리퍼 제모·정상체온·혈당), 멸균영역 및 거즈·기구 계수.",
      topics: ["WHO 수술 체크리스트", "SSI 예방 번들", "멸균영역 유지", "거즈·기구 계수"]
    }
  ];

  const ROLE_META = {
    nurse: { label: "간호사 · 간호학생", short: "간호사" },
    doctor: { label: "의사 · 의과대학생", short: "의사" }
  };

  const LEVEL_META = {
    novice: {
      label: "학생 · 신규 (입문)",
      short: "입문",
      penaltyScale: 0.7,
      maxHints: 99,
      desc: "감점 30% 완화 · 4지선다→3지선다 축소 · 입문 가이드 · 힌트 무제한"
    },
    intermediate: {
      label: "실무 경력 (표준)",
      short: "경력",
      penaltyScale: 1.0,
      maxHints: 99,
      desc: "표준 감점(100%) · 표준 임상 난이도"
    },
    expert: {
      label: "시니어 · 전문가 (고난도)",
      short: "고난도",
      penaltyScale: 1.4,
      maxHints: 2,
      desc: "감점 강화(140%) · 힌트 최대 2회 제한 · 엄격 감사 모드"
    }
  };

  const state = {
    activeStage: null,
    profile: {
      role: "nurse",
      level: "novice",
      focus: "balanced"
    },
    focusConfig: null,
    focusDone: {},
    score: 100,
    elapsedSec: 0,
    timerHandle: null,
    violations: [],
    clues: [],
    missionsDone: {},
    codeDigits: {},
    flags: {},
    hintsUsed: 0,
    emergencyTriggered: false,
    pendingEmergency: false,
    emergencyTimerHandle: null,
    activeEmergencyLock: false,
    resolvedEmergencies: [],
    seenEmergencyIds: new Set()
  };

  function getFocusMeta(focusId) {
    const map = window.SafeWardFocus?.FOCUS_META || {
      balanced: { id: "balanced", label: "⚖️ 반반 (균형)", short: "균형(50:50)", desc: "환자안전(50%) · 감염관리(50%) 균형 구성" },
      safety: { id: "safety", label: "🛡️ 환자안전 위주", short: "환자안전 위주", desc: "환자안전 집중(~70%) + 핵심 감염관리(~30%) 유지" },
      hai: { id: "hai", label: "🦠 감염관리 위주", short: "감염관리 위주", desc: "감염관리 집중(~70%) + 핵심 환자안전(~30%) 유지" }
    };
    return map[focusId] || map.balanced;
  }

  function loadSavedProfile() {
    try {
      const saved = JSON.parse(localStorage.getItem("safeward_profile") || "null");
      if (saved && ROLE_META[saved.role] && LEVEL_META[saved.level]) {
        const focus = ["balanced", "safety", "hai"].includes(saved.focus) ? saved.focus : "balanced";
        state.profile = { role: saved.role, level: saved.level, focus };
      }
    } catch (_) {}
  }

  function saveProfile() {
    try {
      localStorage.setItem("safeward_profile", JSON.stringify(state.profile));
    } catch (_) {}
  }

  function getProfileInfo() {
    const r = ROLE_META[state.profile.role] || ROLE_META.nurse;
    const l = LEVEL_META[state.profile.level] || LEVEL_META.novice;
    const f = getFocusMeta(state.profile.focus);
    return {
      role: state.profile.role,
      level: state.profile.level,
      focus: f.id,
      roleLabel: r.label,
      roleShort: r.short,
      levelLabel: l.label,
      levelShort: l.short,
      focusLabel: f.label,
      focusShort: f.short,
      focusDesc: f.desc,
      penaltyScale: l.penaltyScale,
      maxHints: l.maxHints,
      isDoctor: state.profile.role === "doctor",
      isNurse: state.profile.role === "nurse",
      isNovice: state.profile.level === "novice",
      isExpert: state.profile.level === "expert"
    };
  }

  function renderProfileSelector() {
    const p = getProfileInfo();
    document.querySelectorAll("#role-selector .seg-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.role === p.role);
    });
    document.querySelectorAll("#level-selector .seg-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.level === p.level);
    });
    document.querySelectorAll("#focus-selector .seg-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.focus === p.focus);
    });
    const strip = $("profile-summary-strip");
    if (strip) {
      const trackDesc = p.isDoctor
        ? "공통 + <strong>의사 심화 처방 문항</strong>"
        : "<strong>간호 실무·모니터링 중심</strong>";
      strip.innerHTML = `선택된 트랙: <strong>${p.roleShort} · ${p.levelShort} · ${p.focusLabel}</strong> — ${p.focusDesc} · ${trackDesc} · ${LEVEL_META[p.level].desc}`;
    }
  }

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
    clearEmergencyTimer();
  }

  function clearEmergencyTimer() {
    if (state.emergencyTimerHandle) {
      clearTimeout(state.emergencyTimerHandle);
      state.emergencyTimerHandle = null;
    }
    state.pendingEmergency = false;
  }

  function isModalOpen() {
    const ov = $("modal-overlay");
    return ov && !ov.classList.contains("hidden");
  }

  function isOnGameScreen() {
    const scr = $("screen-game");
    return scr && scr.classList.contains("active");
  }

  function scheduleRandomEmergency() {
    clearEmergencyTimer();
    if (!window.SafeWardEmergencies || state.emergencyTriggered) return;
    // Random delay between 32s and 64s after stage start (fires right after closing any open modal)
    const delayMs = (32 + Math.floor(Math.random() * 33)) * 1000;
    state.emergencyTimerHandle = setTimeout(() => {
      state.emergencyTimerHandle = null;
      if (!state.activeStage || !isOnGameScreen() || state.emergencyTriggered) return;
      if (isModalOpen()) {
        state.pendingEmergency = true;
      } else {
        triggerEmergencyEvent(false);
      }
    }, delayMs);
  }

  function flashEmergencyOverlay() {
    const el = $("emergency-flash-overlay");
    if (!el) return;
    el.classList.remove("hidden");
    // Restart animation cleanly
    void el.offsetWidth;
    setTimeout(() => el.classList.add("hidden"), 1750);
  }

  let emergencyModalDelayHandle = null;

  function startEmergencySceneFx(emergencyId) {
    const fxLayer = $("scene-emergency-fx");
    const frame = document.querySelector(".scene-frame");
    if (fxLayer && window.SafeWardEmergencies?.buildSceneMotionHtml) {
      fxLayer.innerHTML = window.SafeWardEmergencies.buildSceneMotionHtml(emergencyId);
      fxLayer.classList.remove("hidden", "stabilized");
    }
    if (frame) {
      frame.classList.remove("shake-fire", "shake-fall", "shake-nsi", "shake-airway", "shake-cvc");
      void frame.offsetWidth;
      if (emergencyId === "emg-fire") frame.classList.add("shake-fire");
      else if (emergencyId === "emg-fall") frame.classList.add("shake-fall");
      else if (emergencyId === "emg-nsi" || emergencyId === "emg-blood-spill") frame.classList.add("shake-nsi");
      else if (emergencyId === "emg-self-extubation") frame.classList.add("shake-airway");
      else if (emergencyId === "emg-cvc-dislodge" || emergencyId === "emg-transfusion") frame.classList.add("shake-cvc");
    }
  }

  function clearEmergencySceneFx() {
    if (emergencyModalDelayHandle) {
      clearTimeout(emergencyModalDelayHandle);
      emergencyModalDelayHandle = null;
    }
    const fxLayer = $("scene-emergency-fx");
    const frame = document.querySelector(".scene-frame");
    if (fxLayer) {
      fxLayer.classList.add("hidden");
      fxLayer.classList.remove("stabilized");
      fxLayer.innerHTML = "";
    }
    if (frame) {
      frame.classList.remove("shake-fire", "shake-fall", "shake-nsi", "shake-airway", "shake-cvc");
    }
  }

  function triggerEmergencyEvent(isManualDrill = false) {
    if (!state.activeStage || !window.SafeWardEmergencies) return;
    if (state.activeEmergencyLock) return;

    const stage = state.activeStage;
    const ev = window.SafeWardEmergencies.pickForStage(stage.id, state.seenEmergencyIds, state.profile.focus);
    if (!ev) return;

    state.emergencyTriggered = true;
    state.pendingEmergency = false;
    state.activeEmergencyLock = true;
    state.seenEmergencyIds.add(ev.id);

    const isDoc = api.isDoctorTrack();
    const track = isDoc ? ev.doctor : ev.nurse;
    let hadWrongAttempt = false;
    let stabilized = false;

    // Phase 1: Play live full-room motion effect (fire/smoke, fall thud, NSI jab, ETT/CVC pull)
    flashEmergencyOverlay();
    startEmergencySceneFx(ev.id);
    window.SafeWardAudio?.playEmergencyAlert(ev.paText, ev.id);
    showToast(ev.sceneAlertToast, "danger");
    setObservation(`🚨 [돌발 위급 상황] ${ev.title} — 즉시 올바른 응급 대처 방안을 선택해 상황을 안정화하십시오!`);

    // Phase 2: Open decision modal right after live scene cut-in (~1.45s) with continuous animated viewport
    emergencyModalDelayHandle = setTimeout(() => {
      emergencyModalDelayHandle = null;
      if (!state.activeStage || !isOnGameScreen()) {
        clearEmergencySceneFx();
        return;
      }

      const modalBox = $("modal-box");
      const closeBtn = $("btn-modal-close");
      if (modalBox) modalBox.classList.add("emergency-mode");
      if (closeBtn) closeBtn.classList.add("locked");

      const liveViewportHtml = window.SafeWardEmergencies.buildModalMotionViewport
        ? window.SafeWardEmergencies.buildModalMotionViewport(ev.id)
        : "";

      openModal(`🚨 ${ev.codeBadge}`, `${ev.icon} ${ev.title}`, (body) => {
        const scopeLabel = ev.scope === "stage4-icu"
          ? "중환자실(ICU) 전용 돌발 상황"
          : "전 부서 공통 돌발 위급 상황";
        body.innerHTML = `
          <div class="emg-meta-strip">
            <span class="emg-scope-badge">${scopeLabel}${isManualDrill ? " · 수동 훈련" : " · 무작위 발생"}</span>
            <span>상황을 안정화해야 현장으로 복귀할 수 있습니다</span>
          </div>
          ${liveViewportHtml}
          ${ev.buildSituationHtml(stage)}
          ${api.isNovice() ? `<div class="novice-tip-box">💡 <strong>입문 응급 가이드:</strong> ${ev.noviceTip}</div>` : ""}
          <div class="action-section">
            <h4>${track.questionTitle} ${isDoc ? '<span class="md-track-badge">의사 심화 문항</span>' : ""}</h4>
            <p>${track.prompt}</p>
            <div class="choice-list" id="emg-choices">
              ${track.choices.map((c) => `<button class="choice-btn" data-ans="${c.ans}">${c.text}</button>`).join("")}
            </div>
            <div id="emg-feedback" style="margin-top:12px;"></div>
            <div id="emg-resume-wrap" style="text-align:right; margin-top:12px; display:none;">
              <button id="btn-emg-resume" class="primary-btn">✓ 위급 상황 안정화 완료 — 현장으로 복귀</button>
            </div>
          </div>
        `;

        body.querySelectorAll("#emg-choices .choice-btn").forEach((btn) => {
          btn.addEventListener("click", () => {
            if (stabilized) return;
            const fb = body.querySelector("#emg-feedback");
            if (btn.dataset.ans === "correct") {
              stabilized = true;
              state.activeEmergencyLock = false;
              if (closeBtn) closeBtn.classList.remove("locked");
              btn.classList.add("correct");
              body.querySelectorAll("#emg-choices .choice-btn").forEach((b) => (b.disabled = true));

              // Calm down live incident motion both in modal & on room scene
              const vp = body.querySelector("#emg-live-viewport");
              if (vp) {
                vp.classList.add("stabilized");
                const pill = vp.querySelector(".emg-live-pill");
                if (pill) pill.textContent = "✓ SITUATION STABILIZED";
              }
              $("scene-emergency-fx")?.classList.add("stabilized");

              let bonusNote = "";
              if (!hadWrongAttempt) {
                const prev = state.score;
                state.score = Math.min(100, state.score + 5);
                renderHUD();
                bonusNote = state.score > prev
                  ? ` <span style="color:#6ee7b7;">(+${state.score - prev}점 신속 대응 보너스!)</span>`
                  : ` <span style="color:#6ee7b7;">(1차 시도 완벽 안정화!)</span>`;
              }

              if (!state.resolvedEmergencies.some((r) => r.id === ev.id)) {
                state.resolvedEmergencies.push(ev);
              }
              window.SafeWardAudio?.playSfx("correct");
              api.addClue(
                `clue-${ev.id}`,
                `🚨 돌발 위급 대응 완료: ${ev.codeBadge}`,
                `${track.questionTitle} — 1차 응급 프로토콜로 현장 안정화 완료.`
              );

              fb.innerHTML = `
                <div class="feedback-box safe">
                  ${track.correctFeedback}${bonusNote}
                </div>
              `;
              const resumeWrap = body.querySelector("#emg-resume-wrap");
              if (resumeWrap) resumeWrap.style.display = "block";
              body.querySelector("#btn-emg-resume")?.addEventListener("click", () => {
                clearEmergencySceneFx();
                closeModal(true);
                setObservation(`✓ 돌발 위급 상황(${ev.codeBadge})을 성공적으로 안정화했습니다. 원래 임상 감사를 이어서 진행하십시오.`);
                showToast(`✓ ${ev.codeBadge} 안정화 완료! 원래 미션을 계속 진행하십시오.`, "safe");
              });
            } else {
              hadWrongAttempt = true;
              btn.classList.add("wrong");
              api.penalize(15, `돌발 위급 상황(${ev.codeBadge}) 대처 오류`);
              fb.innerHTML = `<div class="feedback-box danger">${track.wrongFeedback}</div>`;
            }
          });
        });
      });
    }, 1450);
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

  function shuffleArray(arr) {
    for (let i = arr.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = arr[i];
      arr[i] = arr[j];
      arr[j] = tmp;
    }
    return arr;
  }

  function prepareChoiceLists(container) {
    if (!container) return;
    const isNovice = getProfileInfo().isNovice;
    container.querySelectorAll(".choice-list").forEach((list) => {
      if (list.dataset.choicesProcessed === "1") return;
      list.dataset.choicesProcessed = "1";

      const btns = Array.from(list.querySelectorAll(".choice-btn"));
      if (btns.length < 2) return;

      // 1. Novice mode: randomly trim 1 distractor from 4-option MCQs -> 3 core options
      if (isNovice && btns.length >= 4) {
        const wrongs = btns.filter((b) => b.dataset.ans && b.dataset.ans !== "correct");
        if (wrongs.length > 0) {
          const drop = wrongs[Math.floor(Math.random() * wrongs.length)];
          drop.remove();
        }
      }

      // 2. Fisher-Yates randomize 1, 2, 3, 4 option order while preserving click listeners
      const remaining = Array.from(list.querySelectorAll(".choice-btn"));
      shuffleArray(remaining);
      remaining.forEach((btn, idx) => {
        btn.innerHTML = btn.innerHTML.replace(/^(\s*)\d+\.\s*/, `$1${idx + 1}. `);
        list.appendChild(btn);
      });
    });
  }

  function openModal(tag, title, contentBuilder) {
    $("modal-tag").textContent = tag;
    $("modal-title").textContent = title;
    const body = $("modal-body");
    body.innerHTML = "";
    contentBuilder(body);
    prepareChoiceLists(body);
    $("modal-overlay").classList.remove("hidden");
  }

  function closeModal(force) {
    if (state.activeEmergencyLock && force !== true) {
      showToast("⚠️ 돌발 위급 상황을 먼저 안정화해야 창을 닫을 수 있습니다!", "danger");
      window.SafeWardAudio?.playSfx("error");
      return;
    }
    state.activeEmergencyLock = false;
    clearEmergencySceneFx();
    $("modal-box")?.classList.remove("emergency-mode");
    $("btn-modal-close")?.classList.remove("locked");
    $("modal-overlay").classList.add("hidden");

    if (state.pendingEmergency && state.activeStage && isOnGameScreen() && !state.emergencyTriggered) {
      state.pendingEmergency = false;
      setTimeout(() => {
        if (state.activeStage && isOnGameScreen() && !isModalOpen() && !state.emergencyTriggered) {
          triggerEmergencyEvent(false);
        }
      }, 1100);
    }
  }

  function getRequiredMissionStats() {
    if (!state.activeStage) return { done: 0, total: 0, activeBase: [], activeExtras: [] };
    const skipped = state.focusConfig?.skippedBaseMap || {};
    const activeBase = state.activeStage.missions.filter((m) => !skipped[m.id]);
    const activeExtras = state.focusConfig?.activeExtras || [];
    const baseDone = activeBase.filter((m) => Boolean(state.missionsDone[m.id])).length;
    const extraDone = activeExtras.filter((ex) => Boolean(state.focusDone[ex.id])).length;
    return {
      done: baseDone + extraDone,
      total: activeBase.length + activeExtras.length,
      activeBase,
      activeExtras
    };
  }

  function openFocusExtraModal(extra) {
    if (!extra) return;
    const isSafety = extra.domain === "safety";
    const domainTag = isSafety ? "PATIENT SAFETY AUDIT · 환자안전 심화" : "HAI CONTROL AUDIT · 감염관리 심화";
    setObservation(`[${isSafety ? "환자안전 심화" : "감염관리 심화"}] ${extra.title} 점검을 진행 중입니다.`);

    openModal(domainTag, extra.title, (body) => {
      if (state.focusDone[extra.id]) {
        const slotNote = typeof extra.slotIndex === "number"
          ? ` (승인 코드 ${extra.slotIndex + 1}번째 자리: <strong>${extra.digit}</strong> 확보 완료)`
          : "";
        body.innerHTML = `
          <div class="feedback-box safe">
            <strong>✓ 심화 임상 점검 완료${slotNote}</strong><br/>
            ${extra.solvedSummary}
          </div>
        `;
        return;
      }

      body.innerHTML = `
        <div class="clinical-doc">
          <div class="clinical-doc-header">
            <h4>${extra.docHeader}</h4>
            <span class="critical-stamp" style="background:${isSafety ? "#0284c7" : "#0f766e"};">${extra.docBadge}</span>
          </div>
          ${extra.docBodyHtml}
        </div>
        ${api.isNovice() && extra.noviceTip ? `<div class="novice-tip-box">💡 <strong>입문 임상 가이드:</strong> ${extra.noviceTip}</div>` : ""}
        <div class="action-section">
          <h4>${extra.questionTitle}</h4>
          <p>${extra.prompt}</p>
          <div class="choice-list" id="focus-extra-choices">
            ${extra.choices.map((c) => `<button class="choice-btn" data-ans="${c.ans}">${c.text}</button>`).join("")}
          </div>
          <div id="focus-extra-fb" style="margin-top:12px;"></div>
        </div>
      `;

      body.querySelectorAll("#focus-extra-choices .choice-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          const fb = body.querySelector("#focus-extra-fb");
          if (btn.dataset.ans === "correct") {
            btn.classList.add("correct");
            body.querySelectorAll("#focus-extra-choices .choice-btn").forEach((b) => (b.disabled = true));
            state.focusDone[extra.id] = true;
            if (typeof extra.slotIndex === "number" && extra.digit !== null && extra.digit !== undefined) {
              state.codeDigits[extra.slotIndex] = String(extra.digit);
            }
            window.SafeWardAudio?.playSfx("correct");
            api.addClue(
              `clue-${extra.id}`,
              `${isSafety ? "🛡️ 환자안전" : "🦠 감염관리"} 심화 완료`,
              extra.solvedSummary
            );
            renderHUD();
            renderSidebar();
            if (state.activeStage?.syncSceneVisuals) {
              state.activeStage.syncSceneVisuals(api);
            }
            const slotToast = typeof extra.slotIndex === "number"
              ? ` — 승인 코드 ${extra.slotIndex + 1}번째 자리 '${extra.digit}' 확보!`
              : " — 심화 안전 감사 통과!";
            showToast(`✓ [${extra.title}] 완료${slotToast}`, "safe");
            fb.innerHTML = `
              <div class="feedback-box safe">
                ${extra.correctFeedback}
                ${typeof extra.slotIndex === "number" ? `<br/>• 이 심화 점검을 완료하여 출입문 승인 코드 <strong>${extra.slotIndex + 1}번째 자리 [ ${extra.digit} ]</strong>가 확보되었습니다!` : ""}
              </div>
            `;
          } else {
            btn.classList.add("wrong");
            api.penalize(12, `${extra.title} 판단 오류`);
            fb.innerHTML = `<div class="feedback-box danger">${extra.wrongFeedback}</div>`;
          }
        });
      });
    });
  }

  // Stage API exposed to individual stage modules
  const api = {
    getState: () => state,
    getProfile: getProfileInfo,
    isDoctorTrack: () => state.profile.role === "doctor",
    isNurseTrack: () => state.profile.role === "nurse",
    isNovice: () => state.profile.level === "novice",
    playSfx(name) {
      window.SafeWardAudio?.playSfx(name);
    },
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
    penalize(basePoints, reason) {
      const p = getProfileInfo();
      const points = Math.max(1, Math.round(basePoints * p.penaltyScale));
      state.score = Math.max(0, state.score - points);
      state.violations.push(`${formatTime(state.elapsedSec)} · ${reason} (-${points}점)`);
      renderHUD();
      window.SafeWardAudio?.playSfx("error");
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
      window.SafeWardAudio?.playSfx("correct");
      if (toastMsg) showToast(toastMsg, "safe");
    },
    isMissionDone(missionId) {
      return Boolean(state.missionsDone[missionId]);
    },
    allMissionsDone() {
      if (!state.activeStage) return false;
      const stats = getRequiredMissionStats();
      return stats.total > 0 && stats.done >= stats.total;
    },
    setObservation,
    showToast,
    openModal,
    closeModal,
    triggerVictory() {
      stopTimer();
      window.SafeWardAudio?.stopStageAmbience();
      window.SafeWardAudio?.playSfx("unlock");
      closeModal(true);
      renderDebrief();
      showScreen("screen-debrief");
    }
  };

  function renderHUD() {
    if (!state.activeStage) return;
    const p = getProfileInfo();
    $("hud-stage-code").textContent = state.activeStage.code;
    $("hud-stage-title").textContent = state.activeStage.title;
    const pPill = $("hud-profile-pill");
    if (pPill) pPill.textContent = `${p.roleShort} · ${p.levelShort} · ${p.focusShort}`;

    $("hud-score-value").textContent = state.score;
    const bar = $("hud-score-bar");
    bar.style.width = `${state.score}%`;
    bar.classList.remove("warn", "danger");
    if (state.score < 60) bar.classList.add("danger");
    else if (state.score < 85) bar.classList.add("warn");

    const stats = getRequiredMissionStats();
    $("hud-progress").textContent = `${stats.done} / ${stats.total}`;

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

    // Mission list (hide spoilers for room base missions + interactive buttons for Focus Audits)
    const mList = $("mission-list");
    mList.innerHTML = "";
    const stats = getRequiredMissionStats();
    $("sidebar-mission-count").textContent = `${stats.done} / ${stats.total}`;

    stats.activeBase.forEach((m, idx) => {
      const done = Boolean(state.missionsDone[m.id]);
      const li = document.createElement("li");
      li.className = `mission-item ${done ? "done" : ""}`;
      li.innerHTML = `
        <span class="mission-check">${done ? "✓" : ""}</span>
        <div>
          <span class="mission-title">${done ? m.title : `미확인 현장 위험요인 #${idx + 1}`}</span>
          <span class="mission-sub">${done ? m.solvedSummary : "현장의 이상 징후를 직접 관찰하여 찾아내십시오."}</span>
        </div>
      `;
      mList.appendChild(li);
    });

    stats.activeExtras.forEach((ex) => {
      const done = Boolean(state.focusDone[ex.id]);
      const isSafety = ex.domain === "safety";
      const li = document.createElement("li");
      li.className = `mission-item focus-audit-item ${isSafety ? "focus-safety" : "focus-hai"} ${done ? "done" : ""}`;
      li.innerHTML = `
        <span class="mission-check">${done ? "✓" : (isSafety ? "🛡" : "🦠")}</span>
        <div style="flex:1;">
          <span class="mission-title">${ex.title}</span>
          <span class="mission-sub">${done ? ex.solvedSummary : (typeof ex.slotIndex === "number" ? `클릭하여 심화 점검 완료 시 코드 #${ex.slotIndex + 1} 확보` : "클릭하여 추가 임상 안전 점검을 완료하십시오.")}</span>
          ${!done ? `<button type="button" class="focus-audit-launch-btn">${isSafety ? "🛡️ 환자안전 점검 시작 →" : "🦠 감염관리 점검 시작 →"}</button>` : ""}
        </div>
      `;
      li.addEventListener("click", () => openFocusExtraModal(ex));
      mList.appendChild(li);
    });

    // Clue list
    const cList = $("clue-list");
    $("sidebar-clue-count").textContent = `${state.clues.length}건`;
    if (state.clues.length === 0) {
      cList.innerHTML = `<div class="empty-clues">현장 오브젝트를 조사하면 핵심 임상 단서가 이곳에 정리됩니다.</div>`;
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
    const p = getProfileInfo();
    $("debrief-title").textContent = `${stage.code} — ${stage.title} 탈출 완료`;
    $("debrief-subtitle").textContent = stage.debriefSubtitle;
    $("btn-replay-stage").textContent = `${stage.code} 다시 도전`;
    const pTag = $("debrief-profile-tag");
    if (pTag) {
      pTag.textContent = `응시 트랙: ${p.roleLabel} · ${p.levelLabel} · ${p.focusLabel}`;
    }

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
      const bundleListHtml = Array.isArray(card.bundleItems) && card.bundleItems.length > 0
        ? `<ul class="dc-bundle-list">${card.bundleItems.map((item) => `<li>${item}</li>`).join("")}</ul>`
        : "";
      el.innerHTML = `
        <span class="dc-tag">${card.tag}</span>
        <h3>${card.title}</h3>
        <p>${card.body}</p>
        ${bundleListHtml}
        <div class="dc-ref">근거 지침: ${card.reference}</div>
      `;
      cardsWrap.appendChild(el);
    });

    // Append Focus Mode extra audit debriefing cards
    (state.focusConfig?.activeExtras || []).forEach((ex) => {
      if (!ex.debriefCard) return;
      const card = ex.debriefCard;
      const el = document.createElement("article");
      el.className = `debrief-card ${ex.domain === "safety" ? "focus-safety-card" : "focus-hai-card"}`;
      const bundleListHtml = Array.isArray(card.bundleItems) && card.bundleItems.length > 0
        ? `<ul class="dc-bundle-list">${card.bundleItems.map((item) => `<li>${item}</li>`).join("")}</ul>`
        : "";
      el.innerHTML = `
        <span class="dc-tag">${card.tag}</span>
        <h3>${card.title}</h3>
        <p>${card.body}</p>
        ${bundleListHtml}
        <div class="dc-ref">근거 지침: ${card.reference}</div>
      `;
      cardsWrap.appendChild(el);
    });

    // Append any resolved Random Emergency Interrupt debriefing cards
    state.resolvedEmergencies.forEach((ev) => {
      if (!ev.debriefCard) return;
      const card = ev.debriefCard;
      const el = document.createElement("article");
      el.className = "debrief-card emergency-card";
      const bundleListHtml = Array.isArray(card.bundleItems) && card.bundleItems.length > 0
        ? `<ul class="dc-bundle-list">${card.bundleItems.map((item) => `<li>${item}</li>`).join("")}</ul>`
        : "";
      el.innerHTML = `
        <span class="dc-tag">${card.tag}</span>
        <h3>${card.title}</h3>
        <p>${card.body}</p>
        ${bundleListHtml}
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
            <h4>${stage.briefingHeader || "임상 인계 및 시뮬레이션 브리핑"}</h4>
            <span class="critical-stamp">CODE: SAFE WARD</span>
          </div>
          ${stage.introHtml}
        </div>
        <div class="feedback-box info">
          <strong>탐색 팁:</strong> 화면의 각 장비·문서·환자 주변을 직접 클릭해 조사하십시오. 무균 처치 전 <strong>손위생(ABHR)</strong> 수행 여부를 시스템이 실시간 감시합니다.
        </div>
        <div style="text-align:right;">
          <button id="btn-start-inspect" class="primary-btn">${stage.startButtonLabel || "현장 조사 시작"}</button>
        </div>
      `;
      body.querySelector("#btn-start-inspect").addEventListener("click", closeModal);
    });
  }

  function openBundleGuideModal(initialTab = "hai") {
    const data = window.SafeWardBundles;
    if (!data) return;
    let activeTab = initialTab;

    openModal("EVIDENCE-BASED CARE BUNDLES", "의료관련감염(HAI) · 환자안전 주요 번들 지침", (body) => {
      function renderBundleCards(list) {
        return `
          <div class="bundle-cards-wrap">
            ${list.map((b) => `
              <article class="bundle-card">
                <div class="bundle-card-top">
                  <span class="bundle-badge">${b.badge}</span>
                  <span class="bundle-stage-pill">${b.stageTag}</span>
                </div>
                <h4>${b.title}</h4>
                <p class="bundle-summary">${b.summary}</p>
                <ul class="bundle-checklist">
                  ${b.items.map((it) => `<li>${it}</li>`).join("")}
                </ul>
                ${b.updateNote ? `<div class="bundle-update-note"><strong>최신 지침 핵심 포인트:</strong> ${b.updateNote}</div>` : ""}
                <div class="bundle-ref">근거 지침: ${b.reference}</div>
              </article>
            `).join("")}
          </div>
        `;
      }

      function renderStageMap() {
        return `
          <table class="bundle-stage-table">
            <thead>
              <tr>
                <th style="width:22%;">스테이지</th>
                <th style="width:41%;">적용 HAI 예방 번들</th>
                <th style="width:37%;">적용 환자안전(IPSG) 번들</th>
              </tr>
            </thead>
            <tbody>
              ${data.stageMap.map((row) => `
                <tr>
                  <td><strong>${row.stage}</strong><br/><span style="font-size:11px; color:#94a3b8;">${row.status}</span></td>
                  <td>${row.hai}</td>
                  <td>${row.safety}</td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        `;
      }

      function render() {
        body.innerHTML = `
          <p class="bundle-intro">
            <strong>케어 번들(Care Bundle)</strong>은 근거가 입증된 3~5개 핵심 수칙을 하나의 묶음으로 동시에 모두 수행(All-or-None)해 감염과 안전사고를 획기적으로 줄이는 임상 표준입니다.
          </p>
          <div class="tab-bar">
            <button class="tab-btn ${activeTab === "hai" ? "active" : ""}" data-btab="hai">의료관련감염(HAI) 번들 (${data.hai.length})</button>
            <button class="tab-btn ${activeTab === "safety" ? "active" : ""}" data-btab="safety">환자안전(IPSG) 번들 (${data.safety.length})</button>
            <button class="tab-btn ${activeTab === "map" ? "active" : ""}" data-btab="map">5단계 스테이지 매핑</button>
          </div>
          ${activeTab === "hai" ? renderBundleCards(data.hai) : activeTab === "safety" ? renderBundleCards(data.safety) : renderStageMap()}
        `;

        body.querySelectorAll("[data-btab]").forEach((btn) => {
          btn.addEventListener("click", () => {
            activeTab = btn.dataset.btab;
            render();
          });
        });
      }

      render();
    });
  }

  function showNextHint() {
    const stage = state.activeStage;
    if (!stage || !stage.getHint) return;
    const p = getProfileInfo();
    if (state.hintsUsed >= p.maxHints) {
      openModal("EXPERT AUDIT MODE", "힌트 횟수 초과 (시니어·전문가 모드)", (body) => {
        body.innerHTML = `
          <div class="feedback-box danger">
            <strong>시니어·전문가(고난도) 모드</strong>에서는 스테이지당 힌트가 최대 <strong>${p.maxHints}회</strong>로 제한됩니다. 확보한 임상 단서와 번들 지침 도감을 활용해 직접 추리해 보십시오!
          </div>
          <div style="text-align:right;">
            <button id="btn-close-hint" class="primary-btn">확인</button>
          </div>
        `;
        body.querySelector("#btn-close-hint").addEventListener("click", closeModal);
      });
      return;
    }
    state.hintsUsed += 1;
    const stats = getRequiredMissionStats();
    const pendingExtra = stats.activeExtras.find((ex) => !state.focusDone[ex.id]);
    const allBaseDone = stats.activeBase.every((m) => Boolean(state.missionsDone[m.id]));
    const hint = (allBaseDone && pendingExtra)
      ? `현장 기본 점검을 모두 마쳤습니다! 오른쪽 <strong>임상 감사 체크리스트</strong>에 표시된 <strong>「${pendingExtra.title}」</strong> 카드를 클릭해 심화 점검을 완료하십시오.`
      : stage.getHint(api);
    const remainNote = p.maxHints < 50 ? `<div style="margin-top:8px; font-size:12px; color:#94a3b8;">남은 힌트: ${p.maxHints - state.hintsUsed}회 / ${p.maxHints}회</div>` : "";
    openModal("CLINICAL SUPERVISOR HINT", "임상 지도교수 힌트", (body) => {
      body.innerHTML = `
        <div class="feedback-box info">${hint}${remainNote}</div>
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
    state.focusDone = {};
    state.focusConfig = window.SafeWardFocus
      ? window.SafeWardFocus.getFocusConfig(stageId, state.profile.focus)
      : { activeExtras: [], skippedBaseMap: {}, baseDomains: {} };
    state.codeDigits = {};
    state.hintsUsed = 0;
    state.emergencyTriggered = false;
    state.pendingEmergency = false;
    state.activeEmergencyLock = false;
    state.resolvedEmergencies = [];
    clearEmergencyTimer();
    clearEmergencySceneFx();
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
    scheduleRandomEmergency();
    window.SafeWardAudio?.unlock?.();
    window.SafeWardAudio?.startStageAmbience(stageId);
    showIntroBriefing();
  }

  let scanTimerHandle = null;
  function triggerSceneScan() {
    const container = $("scene-container");
    if (!container || !state.activeStage) return;
    window.SafeWardAudio?.playSfx("click");
    container.classList.remove("scan-active");
    // Force reflow so consecutive taps replay animation smoothly
    void container.offsetWidth;
    container.classList.add("scan-active");
    if (scanTimerHandle) clearTimeout(scanTimerHandle);
    scanTimerHandle = setTimeout(() => {
      container.classList.remove("scan-active");
      scanTimerHandle = null;
    }, 1800);
    setObservation("터치/클릭 가능한 모든 현장 장비(정상 장비 포함)의 영역을 잠시 표시했습니다. 직접 탭하여 조사하십시오.");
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

  function syncAudioControls() {
    const btn = $("btn-audio-toggle");
    const slider = $("audio-volume-slider");
    if (!btn || !window.SafeWardAudio) return;
    const isMuted = window.SafeWardAudio.isMuted();
    btn.textContent = isMuted ? "🔇 음소거" : "🔊 소리";
    if (slider) slider.value = Math.round(window.SafeWardAudio.getVolume() * 100);
  }

  function bindGlobalEvents() {
    window.SafeWardAudio?.setCaptionCallback((caption) => {
      showToast(caption, "info");
    });

    const modalBody = $("modal-body");
    if (modalBody && window.MutationObserver) {
      const obs = new MutationObserver(() => prepareChoiceLists(modalBody));
      obs.observe(modalBody, { childList: true, subtree: true });
    }

    document.querySelectorAll("#role-selector .seg-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.profile.role = btn.dataset.role;
        saveProfile();
        renderProfileSelector();
        window.SafeWardAudio?.playSfx("click");
      });
    });
    document.querySelectorAll("#level-selector .seg-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.profile.level = btn.dataset.level;
        saveProfile();
        renderProfileSelector();
        window.SafeWardAudio?.playSfx("click");
      });
    });
    document.querySelectorAll("#focus-selector .seg-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.profile.focus = btn.dataset.focus;
        saveProfile();
        renderProfileSelector();
        window.SafeWardAudio?.playSfx("click");
      });
    });
    $("btn-audio-toggle")?.addEventListener("click", () => {
      window.SafeWardAudio?.toggleMute();
      syncAudioControls();
    });
    $("audio-volume-slider")?.addEventListener("input", (e) => {
      window.SafeWardAudio?.setVolume(Number(e.target.value) / 100);
      syncAudioControls();
    });
    $("btn-back-menu").addEventListener("click", () => {
      stopTimer();
      window.SafeWardAudio?.stopStageAmbience();
      closeModal(true);
      showScreen("screen-menu");
    });
    $("btn-touch-scan")?.addEventListener("click", triggerSceneScan);
    $("btn-emergency-drill")?.addEventListener("click", () => {
      if (state.activeStage && isOnGameScreen()) {
        triggerEmergencyEvent(true);
      }
    });
    $("btn-hint").addEventListener("click", showNextHint);
    $("btn-intro-brief").addEventListener("click", showIntroBriefing);
    $("btn-bundles")?.addEventListener("click", () => openBundleGuideModal("hai"));
    $("btn-menu-bundles")?.addEventListener("click", () => openBundleGuideModal("hai"));
    $("btn-debrief-bundles")?.addEventListener("click", () => openBundleGuideModal("hai"));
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
      window.SafeWardAudio?.stopStageAmbience();
      showScreen("screen-menu");
    });
  }

  function registerOfflinePwa() {
    if (!("serviceWorker" in navigator)) return;
    const isSecureContext =
      window.location.protocol === "https:" ||
      window.location.hostname === "localhost" ||
      window.location.hostname === "127.0.0.1";
    if (!isSecureContext) return;
    window.addEventListener("load", () => {
      navigator.serviceWorker.register("./sw.js").catch(() => {});
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    loadSavedProfile();
    renderProfileSelector();
    renderMenu();
    syncAudioControls();
    bindGlobalEvents();
    registerOfflinePwa();
  });
})();
