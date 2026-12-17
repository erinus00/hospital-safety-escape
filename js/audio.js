/* ==========================================================================
   CODE: SAFE WARD — Procedural Clinical Soundscape, SFX, Non-Verbal Patient
   Cues & Hospital PA Broadcast (100% offline via Web Audio + PA Speech)
   ========================================================================== */

(function () {
  "use strict";

  let ctx = null;
  let masterGain = null;
  let noiseSource = null;
  let noiseGain = null;
  let muted = false;
  let volume = 0.55;
  let activeStageId = null;
  let captionCallback = null;

  let monitorTimer = null;
  let alarmTimer = null;
  let paTimer = null;
  let patientTimer = null;
  let bustleTimer = null;
  let paIndex = 0;
  let patientIndex = 0;
  let audioUnlocked = false;
  let cachedVoices = [];

  function refreshVoices() {
    if (!window.speechSynthesis) return;
    try {
      const list = window.speechSynthesis.getVoices();
      if (list && list.length > 0) cachedVoices = list;
    } catch (_) {}
  }

  if (window.speechSynthesis) {
    refreshVoices();
    if ("onvoiceschanged" in window.speechSynthesis) {
      window.speechSynthesis.onvoiceschanged = refreshVoices;
    }
  }

  const STAGE_SCRIPTS = {
    "stage1-ward": {
      bpm: 88,
      spo2Pitch: 740,
      hasAlarm: false,
      noiseLevel: 0.045,
      noiseFreq: 420,
      patientSoundType: "ward_sigh",
      paLines: [
        "안내 말씀드립니다. 내과계 병동 702호 야간 안전 감사 시뮬레이션이 진행 중입니다.",
        "병동 알림. 야간 시간대 낙상 고위험 환자의 침대 난간과 호출벨 상태를 확인해 주시기 바랍니다.",
        "감염관리실 안내. 미생물 배양 중요 결과를 확인하신 부서는 즉시 격리 지침을 적용해 주십시오."
      ],
      patientCaptions: [
        "💬 환자 (702-A): \"저기요... 주사 맞은 팔이 좀 욱신거리고 드레싱이 젖은 것 같아요...\"",
        "💬 환자 (702-A): \"화장실 가려는데... 호출벨이 안 잡히고 바닥이 미끄럽네요...\""
      ]
    },
    "stage2-outpatient": {
      bpm: 0,
      spo2Pitch: 0,
      hasAlarm: false,
      noiseLevel: 0.075,
      noiseFreq: 680,
      patientSoundType: "tb_cough",
      paLines: [
        "외래 진료 안내 말씀드립니다. 내과 외래 204호 처치실 대기 환자분께서는 마스크를 착용해 주시기 바랍니다.",
        "진단검사의학과 안내. 외래 204호 중요 검사 결과가 보고되었습니다. 담당 의료진은 확인 바랍니다.",
        "외래 안내. 채혈 검체는 환자 앞에서 두 가지 지표를 확인한 뒤 즉시 라벨을 부착해 주십시오."
      ],
      patientCaptions: [
        "💬 환자 (204호): (마른 기침) \"콜록, 콜록... 3주째 기침이 안 떨어지고 밤마다 식은땀이 나요...\"",
        "💬 환자 (204호): (기침) \"마스크를 못 챙겨왔는데... 아까 가래에 피가 조금 섞여 나왔어요...\""
      ]
    },
    "stage3-er": {
      bpm: 124,
      spo2Pitch: 640,
      hasAlarm: true,
      noiseLevel: 0.09,
      noiseFreq: 760,
      patientSoundType: "er_dyspnea",
      paLines: [
        "코드 셉시스. 응급실 중증처치구역 3번 베드. 패혈성 쇼크 의심 환자, 담당 의료진 신속 집결 바랍니다.",
        "응급실 알림. 중증처치구역 3번 베드 기도삽관 준비 중입니다. 에어로졸 보호구를 확인해 주십시오.",
        "중환자실 연계 안내. 응급실 3번 베드 환자 안정화 후 인수인계를 준비해 주시기 바랍니다."
      ],
      patientCaptions: [
        "💬 환자 (ER Bay 3): (거친 숨소리 · 오한) \"숨이... 너무 차고... 어지러워요...\"",
        "💬 환자 (ER Bay 3): (가쁜 호흡) \"온몸이 떨리고... 목이 뻣뻣해서 움직이기가 힘들어요...\""
      ]
    },
    "stage4-icu": {
      bpm: 94,
      spo2Pitch: 705,
      hasAlarm: false,
      hasVentilator: true,
      noiseLevel: 0.065,
      noiseFreq: 540,
      patientSoundType: "icu_vent",
      paLines: [
        "중환자실 안내 말씀드립니다. 내과계 중환자실 4번 베드 기구관련감염 데일리 번들 감사가 진행 중입니다.",
        "감염관리실 알림. 중환자실 다제내성균 배양 결과를 확인하신 부서는 즉시 접촉주의를 적용해 주십시오.",
        "중환자실 안전 안내. 경장영양 튜브 연결 전 전용 규격과 라인 추적을 반드시 확인해 주시기 바랍니다."
      ],
      patientCaptions: [
        "💬 현장 관찰 (MICU Bed 4): (인공호흡기 주기적 호흡음 · 모니터 'ALARMS SILENCED' 경고 점멸)",
        "💬 현장 관찰 (MICU Bed 4): (환자 RASS -4 깊은 진정 유지 중 · 침상 두부 각도 저하 확인)"
      ]
    },
    "stage5-or": {
      bpm: 72,
      spo2Pitch: 785,
      hasAlarm: false,
      noiseLevel: 0.055,
      noiseFreq: 480,
      patientSoundType: "or_suction",
      paLines: [
        "중앙수술실 안내 말씀드립니다. 7번 수술실 피부 절개 직전 WHO 타임아웃 안전 감사를 시작합니다.",
        "수술실 감염관리 알림. 양압 유지를 위해 수술 중 출입문 개폐와 인원 이동을 최소화해 주시기 바랍니다.",
        "수술실 안전 안내. 체강 및 근막 폐쇄 전 거즈·바늘·기구 2인 동시 계수를 반드시 완료해 주십시오."
      ],
      patientCaptions: [
        "💬 현장 관찰 (OR 7): (양압 층류 공조음 · 마취기 SpO2 규칙 맥박음 · 중심체온 35.1°C 저체온 표시)",
        "💬 현장 관찰 (OR 7): (흡인기 저압 작동음 · 수술팀 절개 준비 중 — 타임아웃 및 계수 확인 필요)"
      ]
    }
  };

  function ensureContext() {
    if (!ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      ctx = new AudioCtx();
      masterGain = ctx.createGain();
      masterGain.gain.value = muted ? 0 : volume;
      masterGain.connect(ctx.destination);
    }
    if (ctx.state === "suspended") {
      ctx.resume().catch(() => {});
    }
    return ctx;
  }

  // Reliable iOS / iPadOS Safari gesture unlock for Web Audio & SpeechSynthesis
  function unlockAudio() {
    const audioCtx = ensureContext();
    if (audioCtx && !audioUnlocked) {
      try {
        if (audioCtx.state === "suspended") {
          audioCtx.resume().catch(() => {});
        }
        const silentBuf = audioCtx.createBuffer(1, 1, 22050);
        const src = audioCtx.createBufferSource();
        src.buffer = silentBuf;
        src.connect(audioCtx.destination);
        src.start(0);
        audioUnlocked = true;
      } catch (_) {}
    }
    refreshVoices();
  }

  // Auto-unlock on the very first touch/click gesture (essential on iPadOS Safari)
  ["touchstart", "pointerdown", "click", "keydown"].forEach((evName) => {
    window.addEventListener(evName, unlockAudio, { passive: true, capture: true, once: true });
  });

  // Resume audio smoothly when returning to the iPad PWA / Safari tab
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "visible" && ctx && ctx.state === "suspended" && activeStageId && !muted) {
      ctx.resume().catch(() => {});
    }
  });

  function updateMasterGain() {
    if (masterGain && ctx) {
      masterGain.gain.setTargetAtTime(muted ? 0 : volume, ctx.currentTime, 0.04);
    }
    if (muted && window.speechSynthesis) {
      try { window.speechSynthesis.cancel(); } catch (_) {}
    }
  }

  function createNoiseBuffer(audioCtx, seconds = 3) {
    const length = audioCtx.sampleRate * seconds;
    const buffer = audioCtx.createBuffer(1, length, audioCtx.sampleRate);
    const data = buffer.getChannelData(0);
    let b0 = 0, b1 = 0, b2 = 0;
    for (let i = 0; i < length; i++) {
      const white = Math.random() * 2 - 1;
      b0 = 0.997 * b0 + white * 0.029;
      b1 = 0.985 * b1 + white * 0.032;
      b2 = 0.950 * b2 + white * 0.048;
      data[i] = (b0 + b1 + b2 + white * 0.015) * 0.5;
    }
    return buffer;
  }

  function playTone(freq, duration, type = "sine", gainVal = 0.1, delay = 0) {
    const audioCtx = ensureContext();
    if (!audioCtx || muted) return;
    const now = audioCtx.currentTime + delay;
    const osc = audioCtx.createOscillator();
    const g = audioCtx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    g.gain.setValueAtTime(0.0001, now);
    g.gain.linearRampToValueAtTime(gainVal, now + 0.01);
    g.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    osc.connect(g);
    g.connect(masterGain);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  function playBurstNoise(duration, filterFreq, qVal, gainVal, delay = 0) {
    const audioCtx = ensureContext();
    if (!audioCtx || muted) return;
    const now = audioCtx.currentTime + delay;
    const src = audioCtx.createBufferSource();
    src.buffer = createNoiseBuffer(audioCtx, Math.max(1, Math.ceil(duration + 0.2)));
    const filter = audioCtx.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.setValueAtTime(filterFreq, now);
    filter.Q.setValueAtTime(qVal, now);
    const g = audioCtx.createGain();
    g.gain.setValueAtTime(0.0001, now);
    g.gain.linearRampToValueAtTime(gainVal, now + Math.min(0.06, duration * 0.25));
    g.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    src.connect(filter);
    filter.connect(g);
    g.connect(masterGain);
    src.start(now);
    src.stop(now + duration + 0.06);
  }

  // Hospital 4-note PA Chime ("Ding-Dong-Daeng-Dong")
  function playPaChime() {
    playTone(523.25, 0.34, "sine", 0.09, 0.00);
    playTone(659.25, 0.34, "sine", 0.09, 0.24);
    playTone(783.99, 0.34, "sine", 0.09, 0.48);
    playTone(587.33, 0.55, "sine", 0.09, 0.72);
  }

  // Non-verbal realistic physiological clinical sounds (NO robotic TTS for patients!)
  function playCoughBurst() {
    // Realistic multi-burst dry hacking cough (chest resonance + air expulsion)
    playBurstNoise(0.14, 720, 2.2, 0.26, 0.0);
    playTone(155, 0.10, "triangle", 0.045, 0.01);
    playBurstNoise(0.16, 660, 2.0, 0.28, 0.24);
    playTone(145, 0.11, "triangle", 0.045, 0.25);
    playBurstNoise(0.13, 610, 1.8, 0.20, 0.52);
  }

  function playLaboredBreathing() {
    // Tachypneic shallow breathing through O2 mask + subtle bedrail shiver
    playBurstNoise(0.42, 1150, 1.1, 0.14, 0.0);   // shallow inhale
    playBurstNoise(0.50, 780, 1.4, 0.17, 0.52);   // strained exhale
    playBurstNoise(0.38, 1200, 1.1, 0.14, 1.18);  // quick inhale
    playBurstNoise(0.52, 740, 1.4, 0.16, 1.66);   // strained exhale
  }

  function playWardRestlessSigh() {
    // Soft bedsheet rustle + quiet weary exhale
    playBurstNoise(0.35, 480, 0.8, 0.08, 0.0);
    playBurstNoise(0.65, 620, 1.5, 0.11, 0.35);
  }

  function playVentilatorCycle() {
    // Soft mechanical ICU ventilator pneumatic inhale + exhale valve hiss
    playBurstNoise(0.75, 580, 1.2, 0.075, 0.0);
    playBurstNoise(0.95, 920, 1.6, 0.055, 0.85);
  }

  function playOrSuctionHum() {
    // Subtle OR surgical suction hiss + pneumatic anesthesia bellows cycle
    playBurstNoise(0.65, 1350, 2.2, 0.048, 0.0);
    playBurstNoise(0.7, 520, 1.4, 0.06, 0.72);
  }

  // Korean TTS reserved ONLY for calm overhead Hospital PA Announcements
  function speakPaAnnouncement(text) {
    if (muted || !window.speechSynthesis || !text) return;
    try {
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(text);
      utter.lang = "ko-KR";
      const voices = (window.speechSynthesis.getVoices && window.speechSynthesis.getVoices()) || cachedVoices || [];
      const koVoice = voices.find((v) => v.lang && v.lang.toLowerCase().startsWith("ko"));
      if (koVoice) utter.voice = koVoice;
      utter.rate = 1.0;
      utter.pitch = 1.04;
      utter.volume = Math.min(1, Math.max(0.1, volume * 0.68));
      window.speechSynthesis.speak(utter);
    } catch (_) {}
  }

  function triggerPaBroadcast(stageId) {
    const cfg = STAGE_SCRIPTS[stageId || activeStageId];
    if (!cfg || muted) return;
    const line = cfg.paLines[paIndex % cfg.paLines.length];
    paIndex += 1;
    playPaChime();
    setTimeout(() => {
      if (!muted && activeStageId) {
        speakPaAnnouncement(line);
      }
    }, 1050);
  }

  function triggerPatientDiscomfort(stageId) {
    const cfg = STAGE_SCRIPTS[stageId || activeStageId];
    if (!cfg) return;
    const caption = cfg.patientCaptions[patientIndex % cfg.patientCaptions.length];
    patientIndex += 1;

    if (!muted) {
      if (cfg.patientSoundType === "tb_cough") playCoughBurst();
      else if (cfg.patientSoundType === "er_dyspnea") playLaboredBreathing();
      else if (cfg.patientSoundType === "icu_vent") playVentilatorCycle();
      else if (cfg.patientSoundType === "or_suction") playOrSuctionHum();
      else playWardRestlessSigh();
    }

    if (captionCallback && caption) {
      captionCallback(caption);
    }
  }

  function stopStageAmbience() {
    activeStageId = null;
    if (monitorTimer) { clearInterval(monitorTimer); monitorTimer = null; }
    if (alarmTimer) { clearInterval(alarmTimer); alarmTimer = null; }
    if (paTimer) { clearInterval(paTimer); paTimer = null; }
    if (patientTimer) { clearInterval(patientTimer); patientTimer = null; }
    if (bustleTimer) { clearInterval(bustleTimer); bustleTimer = null; }
    if (noiseSource) {
      try { noiseSource.stop(); } catch (_) {}
      noiseSource = null;
    }
    if (window.speechSynthesis) {
      try { window.speechSynthesis.cancel(); } catch (_) {}
    }
  }

  function startStageAmbience(stageId) {
    stopStageAmbience();
    const cfg = STAGE_SCRIPTS[stageId];
    if (!cfg) return;
    activeStageId = stageId;
    paIndex = 0;
    patientIndex = 0;

    const audioCtx = ensureContext();
    if (!audioCtx) return;

    // 1. Continuous soft hospital HVAC + distant corridor ambience
    const src = audioCtx.createBufferSource();
    src.buffer = createNoiseBuffer(audioCtx, 4);
    src.loop = true;

    const lp = audioCtx.createBiquadFilter();
    lp.type = "lowpass";
    lp.frequency.value = cfg.noiseFreq;

    noiseGain = audioCtx.createGain();
    noiseGain.gain.value = cfg.noiseLevel;

    src.connect(lp);
    lp.connect(noiseGain);
    noiseGain.connect(masterGain);
    src.start();
    noiseSource = src;

    // 2. Live ECG / SpO2 Monitor Beep (Ward & ER)
    if (cfg.bpm > 0) {
      const intervalMs = Math.round(60000 / cfg.bpm);
      monitorTimer = setInterval(() => {
        if (!muted && activeStageId === stageId) {
          playTone(cfg.spo2Pitch, 0.065, "sine", 0.032);
        }
      }, intervalMs);
    }

    // 3. ER Hypotension / Tachycardia Double-Tone Monitor Alarm
    if (cfg.hasAlarm) {
      alarmTimer = setInterval(() => {
        if (!muted && activeStageId === stageId) {
          playTone(960, 0.12, "triangle", 0.058, 0.0);
          playTone(760, 0.14, "triangle", 0.058, 0.16);
        }
      }, 9500);
    }

    // 4. Subtle Hospital Bustle (corridor chimes, rolling cart, pager, coughs)
    bustleTimer = setInterval(() => {
      if (muted || activeStageId !== stageId) return;
      if (stageId === "stage2-outpatient") {
        if (Math.random() < 0.5) {
          playTone(880, 0.18, "sine", 0.05, 0);
          playTone(1174, 0.26, "sine", 0.045, 0.18);
        } else {
          playCoughBurst();
        }
      } else if (stageId === "stage3-er") {
        playBurstNoise(0.45, 520, 0.9, 0.05, 0);
        if (Math.random() < 0.45) {
          playTone(1320, 0.08, "square", 0.022, 0.1);
          playTone(1320, 0.08, "square", 0.022, 0.24);
        }
      } else if (stageId === "stage4-icu") {
        // Rhythmic ICU mechanical ventilator cycle + occasional soft infusion pump ping
        playVentilatorCycle();
        if (Math.random() < 0.4) {
          playTone(1046, 0.09, "sine", 0.032, 1.8);
        }
      } else if (stageId === "stage5-or") {
        // Laminar OR pneumatic bellows + subtle surgical suction or stainless tray clink
        playOrSuctionHum();
        if (Math.random() < 0.35) {
          playTone(1560, 0.045, "triangle", 0.018, 1.5);
        }
      } else {
        playBurstNoise(0.55, 340, 0.8, 0.035, 0);
      }
    }, 14000);

    // 5. Overhead Hospital PA Broadcast (chime + calm announcer voice)
    setTimeout(() => {
      if (activeStageId === stageId && !muted) triggerPaBroadcast(stageId);
    }, 2800);
    paTimer = setInterval(() => {
      if (activeStageId === stageId && !muted) triggerPaBroadcast(stageId);
    }, 56000);

    // 6. Periodic Non-Verbal Patient Physiological Cue + Subtle Subtitle
    setTimeout(() => {
      if (activeStageId === stageId) triggerPatientDiscomfort(stageId);
    }, 18000);
    patientTimer = setInterval(() => {
      if (activeStageId === stageId) triggerPatientDiscomfort(stageId);
    }, 44000);
  }

  function playSfx(name) {
    if (muted && name !== "patient") return;
    ensureContext();
    switch (name) {
      case "click":
        playTone(680, 0.045, "sine", 0.05);
        break;
      case "abhr":
        playBurstNoise(0.24, 2400, 0.7, 0.16, 0);
        playBurstNoise(0.20, 2900, 0.9, 0.12, 0.16);
        break;
      case "keypad":
        playTone(1046, 0.06, "triangle", 0.07);
        break;
      case "correct":
        playTone(587.33, 0.12, "sine", 0.10, 0.0);
        playTone(880.0, 0.22, "sine", 0.10, 0.10);
        break;
      case "error":
        playTone(220, 0.16, "sawtooth", 0.07, 0.0);
        playTone(175, 0.22, "sawtooth", 0.07, 0.16);
        break;
      case "unlock":
        playTone(523.25, 0.12, "triangle", 0.11, 0.0);
        playTone(659.25, 0.12, "triangle", 0.11, 0.11);
        playTone(783.99, 0.14, "triangle", 0.11, 0.22);
        playTone(1046.5, 0.36, "triangle", 0.12, 0.34);
        break;
      case "pa":
        triggerPaBroadcast(activeStageId);
        break;
      case "patient":
        triggerPatientDiscomfort(activeStageId);
        break;
      case "emergency":
        playEmergencyKlaxon();
        break;
      default:
        break;
    }
  }

  function playEmergencyKlaxon() {
    if (muted) return;
    ensureContext();
    // Urgent triple-pulse hospital Code Red / Code Blue alert
    [0.0, 0.34, 0.68].forEach((offset) => {
      playTone(920, 0.14, "sawtooth", 0.085, offset);
      playTone(660, 0.15, "sawtooth", 0.085, offset + 0.15);
    });
  }

  function playEmergencyMotionSfx(emergencyId) {
    if (muted) return;
    ensureContext();
    switch (emergencyId) {
      case "emg-fire":
        // Fire crackle + smoke whoosh before alarm
        playBurstNoise(0.9, 980, 0.9, 0.22, 0.0);
        playBurstNoise(0.7, 1850, 1.4, 0.14, 0.25);
        playTone(440, 0.22, "sawtooth", 0.07, 0.05);
        break;
      case "emg-fall":
        // Heavy dull impact thud ("쿵!") + subtle metallic bedrail clatter
        playTone(95, 0.24, "sine", 0.32, 0.0);
        playTone(58, 0.34, "triangle", 0.28, 0.02);
        playBurstNoise(0.28, 320, 0.8, 0.28, 0.0);
        playTone(620, 0.09, "triangle", 0.06, 0.22);
        playTone(490, 0.11, "triangle", 0.05, 0.31);
        break;
      case "emg-nsi":
        // Sharp metallic prick / sudden sting alert
        playTone(1760, 0.08, "sawtooth", 0.09, 0.0);
        playTone(1180, 0.12, "triangle", 0.08, 0.07);
        break;
      case "emg-self-extubation":
        // Ventilator disconnect whoosh + urgent desat double-alarm
        playBurstNoise(0.65, 1450, 1.2, 0.18, 0.0);
        playTone(1040, 0.13, "square", 0.06, 0.12);
        playTone(820, 0.13, "square", 0.06, 0.28);
        playTone(640, 0.16, "square", 0.06, 0.44);
        break;
      case "emg-cvc-dislodge":
      case "emg-transfusion":
        // Urgent high-acuity arterial/vascular monitor crash
        playTone(880, 0.12, "sawtooth", 0.07, 0.0);
        playTone(660, 0.12, "sawtooth", 0.07, 0.15);
        playTone(520, 0.22, "sawtooth", 0.07, 0.30);
        break;
      case "emg-blood-spill":
        // Shattering glass tube + splash
        playBurstNoise(0.24, 3400, 1.8, 0.22, 0.0);
        playTone(2100, 0.08, "triangle", 0.07, 0.02);
        playTone(1640, 0.10, "triangle", 0.06, 0.08);
        playBurstNoise(0.35, 900, 0.9, 0.16, 0.12);
        break;
      default:
        break;
    }
  }

  function playEmergencyAlert(paText, emergencyId) {
    if (muted) return;
    if (emergencyId) playEmergencyMotionSfx(emergencyId);
    setTimeout(() => {
      if (!muted) playEmergencyKlaxon();
    }, emergencyId ? 380 : 0);
    if (paText) {
      setTimeout(() => {
        if (!muted && activeStageId) {
          speakPaAnnouncement(paText);
        }
      }, emergencyId ? 1450 : 1050);
    }
  }

  window.SafeWardAudio = {
    unlock: unlockAudio,
    startStageAmbience,
    stopStageAmbience,
    playSfx,
    playEmergencyAlert,
    triggerPaBroadcast,
    triggerPatientDiscomfort,
    setCaptionCallback(fn) {
      captionCallback = typeof fn === "function" ? fn : null;
    },
    isMuted: () => muted,
    getVolume: () => volume,
    toggleMute() {
      muted = !muted;
      updateMasterGain();
      return muted;
    },
    setVolume(v) {
      volume = Math.max(0, Math.min(1, Number(v)));
      if (volume > 0 && muted) muted = false;
      updateMasterGain();
    }
  };
})();
