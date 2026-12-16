/* ==========================================================================
   CODE: SAFE WARD — Procedural Clinical Soundscape, SFX, Patient Voice & PA
   Works 100% offline (file:// and http://) using Web Audio API + SpeechSynthesis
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

  let monitorTimer = null;
  let alarmTimer = null;
  let paTimer = null;
  let patientTimer = null;
  let bustleTimer = null;
  let paIndex = 0;
  let patientIndex = 0;

  const STAGE_SCRIPTS = {
    "stage1-ward": {
      bpm: 88,
      spo2Pitch: 740,
      hasAlarm: false,
      noiseLevel: 0.045,
      noiseFreq: 420,
      paLines: [
        "안내 말씀드립니다. 내과계 병동 702호 야간 안전 감사 시뮬레이션이 진행 중입니다.",
        "병동 알림. 야간 시간대 낙상 고위험 환자의 침대 난간과 호출벨 상태를 확인해 주시기 바랍니다.",
        "감염관리실 안내. 미생물 배양 중요 결과를 확인하신 부서는 즉시 격리 지침을 적용해 주십시오."
      ],
      patientLines: [
        "저기요... 주사 맞은 팔이 좀 욱신거리고... 드레싱이 젖은 것 같아요...",
        "선생님... 화장실 가려는데... 바닥이 미끄럽고 호출벨이 안 잡히네요..."
      ],
      coughSound: false
    },
    "stage2-outpatient": {
      bpm: 0,
      spo2Pitch: 0,
      hasAlarm: false,
      noiseLevel: 0.075,
      noiseFreq: 680,
      paLines: [
        "외래 진료 안내 말씀드립니다. 내과 외래 204호 처치실 대기 환자분께서는 마스크를 착용해 주시기 바랍니다.",
        "진단검사의학과 안내. 외래 204호 중요 검사 결과가 보고되었습니다. 담당 의료진은 확인 바랍니다.",
        "외래 안내. 채혈 검체는 환자 앞에서 두 가지 지표를 확인한 뒤 즉시 라벨을 부착해 주십시오."
      ],
      patientLines: [
        "콜록... 3주째 기침이 안 떨어지고 밤마다 식은땀이 나요... 마스크를 안 챙겨왔네요...",
        "저기요... 언제 제 차례인가요... 기침할 때 피가 조금 섞여 나왔어요..."
      ],
      coughSound: true
    },
    "stage3-er": {
      bpm: 124,
      spo2Pitch: 640,
      hasAlarm: true,
      noiseLevel: 0.09,
      noiseFreq: 760,
      paLines: [
        "코드 셉시스. 응급실 중증처치구역 3번 베드. 패혈성 쇼크 의심 환자, 담당 의료진 신속 집결 바랍니다.",
        "응급실 알림. 중증처치구역 3번 베드 기도삽관 준비 중입니다. 에어로졸 보호구를 확인해 주십시오.",
        "중환자실 연계 안내. 응급실 3번 베드 환자 안정화 후 아이패스 인계를 준비해 주시기 바랍니다."
      ],
      patientLines: [
        "숨이... 너무 차고... 어지러워요... 온몸이 떨려요...",
        "선생님... 목이 뻣뻣하고... 숨쉬기가 너무 힘들어요..."
      ],
      coughSound: false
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
    // Pink-ish warm hospital ambience noise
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
    src.buffer = createNoiseBuffer(audioCtx, Math.max(1, Math.ceil(duration)));
    const filter = audioCtx.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.setValueAtTime(filterFreq, now);
    filter.Q.setValueAtTime(qVal, now);
    const g = audioCtx.createGain();
    g.gain.setValueAtTime(0.0001, now);
    g.gain.linearRampToValueAtTime(gainVal, now + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    src.connect(filter);
    filter.connect(g);
    g.connect(masterGain);
    src.start(now);
    src.stop(now + duration + 0.05);
  }

  // Hospital 4-note PA Chime ("Ding-Dong-Daeng-Dong")
  function playPaChime() {
    playTone(523.25, 0.34, "sine", 0.09, 0.00); // C5
    playTone(659.25, 0.34, "sine", 0.09, 0.24); // E5
    playTone(783.99, 0.34, "sine", 0.09, 0.48); // G5
    playTone(587.33, 0.55, "sine", 0.09, 0.72); // D5
  }

  // Subtle realistic cough envelope for Stage 2 TB patient
  function playCoughBurst() {
    playBurstNoise(0.16, 820, 1.8, 0.22, 0.0);
    playBurstNoise(0.18, 720, 1.6, 0.20, 0.26);
  }

  // Korean TTS helper (hospital PA voice or patient voice)
  function speakKorean(text, opts = {}) {
    if (muted || !window.speechSynthesis || !text) return;
    try {
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(text);
      utter.lang = "ko-KR";
      const voices = window.speechSynthesis.getVoices() || [];
      const koVoice = voices.find((v) => v.lang && v.lang.toLowerCase().startsWith("ko"));
      if (koVoice) utter.voice = koVoice;
      utter.rate = opts.rate || 1.0;
      utter.pitch = opts.pitch || 1.0;
      utter.volume = Math.min(1, Math.max(0.1, volume * (opts.volumeScale || 0.85)));
      window.speechSynthesis.speak(utter);
    } catch (_) {
      // Gracefully ignore if browser blocks speechSynthesis
    }
  }

  function triggerPaBroadcast(stageId) {
    const cfg = STAGE_SCRIPTS[stageId || activeStageId];
    if (!cfg || muted) return;
    const line = cfg.paLines[paIndex % cfg.paLines.length];
    paIndex += 1;
    playPaChime();
    setTimeout(() => {
      if (!muted && activeStageId) {
        speakKorean(line, { rate: 1.02, pitch: 1.08, volumeScale: 0.72 });
      }
    }, 1050);
  }

  function triggerPatientDiscomfort(stageId) {
    const cfg = STAGE_SCRIPTS[stageId || activeStageId];
    if (!cfg || muted) return;
    const line = cfg.patientLines[patientIndex % cfg.patientLines.length];
    patientIndex += 1;
    if (cfg.coughSound) {
      playCoughBurst();
      setTimeout(() => {
        if (!muted && activeStageId) {
          speakKorean(line, { rate: 0.90, pitch: 0.86, volumeScale: 0.78 });
        }
      }, 650);
    } else {
      speakKorean(line, { rate: 0.84, pitch: 0.84, volumeScale: 0.78 });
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

    // 1. Continuous soft hospital HVAC + distant corridor room tone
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
          playTone(960, 0.12, "triangle", 0.06, 0.0);
          playTone(760, 0.14, "triangle", 0.06, 0.16);
        }
      }, 9500);
    }

    // 4. Subtle Hospital Bustle (corridor chimes, rolling cart / distant murmur pulses)
    bustleTimer = setInterval(() => {
      if (muted || activeStageId !== stageId) return;
      if (stageId === "stage2-outpatient") {
        // Outpatient waiting room ticket chime or subtle cough
        if (Math.random() < 0.5) {
          playTone(880, 0.18, "sine", 0.055, 0);
          playTone(1174, 0.26, "sine", 0.05, 0.18);
        } else {
          playCoughBurst();
        }
      } else if (stageId === "stage3-er") {
        // Distant ER bustle swoosh + pager beep
        playBurstNoise(0.45, 520, 0.9, 0.05, 0);
        if (Math.random() < 0.45) {
          playTone(1320, 0.08, "square", 0.025, 0.1);
          playTone(1320, 0.08, "square", 0.025, 0.24);
        }
      } else {
        // Quiet night ward subtle cart roll
        playBurstNoise(0.55, 340, 0.8, 0.035, 0);
      }
    }, 14000);

    // 5. Initial Hospital PA Broadcast (shortly after entering room) & periodic PA
    setTimeout(() => {
      if (activeStageId === stageId && !muted) triggerPaBroadcast(stageId);
    }, 2800);
    paTimer = setInterval(() => {
      if (activeStageId === stageId && !muted) triggerPaBroadcast(stageId);
    }, 52000);

    // 6. Periodic Patient Discomfort Cue (staggered away from PA)
    setTimeout(() => {
      if (activeStageId === stageId && !muted) triggerPatientDiscomfort(stageId);
    }, 18000);
    patientTimer = setInterval(() => {
      if (activeStageId === stageId && !muted) triggerPatientDiscomfort(stageId);
    }, 44000);
  }

  function playSfx(name) {
    if (muted) return;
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
      default:
        break;
    }
  }

  window.SafeWardAudio = {
    startStageAmbience,
    stopStageAmbience,
    playSfx,
    triggerPaBroadcast,
    triggerPatientDiscomfort,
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
