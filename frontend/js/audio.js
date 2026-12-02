/**
 * NOVA Audio & Robotics Sound Synthesizer
 * Procedural Web Audio API for Mecha Servos, Hydraulics, Reactor Hums, and Speech.
 */

class AudioEngine {
  constructor() {
    this.audioCtx = null;
    this.soundEnabled = true;
    this.voiceEnabled = false; // Voice speech assistant turned OFF by default
    this.isListening = false;
    this.recognition = null;
    this.currentUtterance = null;
    this.waveformListener = null;
    this.danceBeatInterval = null;

    // Warm Male Assistant Voice Engine (Clear, Calm, Articulate Cadence)
    this.selectedVoice = null;
    this.voicePitch = 0.94;
    this.voiceRate = 0.78; // Slower, calm, crystal-clear speaking cadence
    this.preferredVoiceName = "";
    this.pendingSpeakTimeout = null;
    this._lastSpokenText = "";
    this._lastSpokenTime = 0;
    if (typeof localStorage !== "undefined") {
      // Keep Voice Assistant OFF at startup unless user toggles it on explicitly
      this.voiceEnabled = false;
      localStorage.setItem("axiom_voice_enabled", "false");
      localStorage.setItem("axiom_voice_cmd_active", "false");
      this.voicePitch = parseFloat(localStorage.getItem("axiom_voice_pitch_v2") || "0.94");
      this.voiceRate = Math.max(0.55, Math.min(1.15, parseFloat(localStorage.getItem("axiom_voice_rate_v2") || "0.78")));
      this.preferredVoiceName = localStorage.getItem("axiom_voice_name_v2") || "";
    }

    this.initVoices();
    this.initSpeechRecognition();
  }

  setWaveformListener(fn) {
    this.waveformListener = fn;
  }

  notifyWaveform(state, label) {
    if (typeof this.waveformListener === "function") {
      this.waveformListener(state, label);
    }
  }

  ensureContext() {
    try {
      if (!this.audioCtx) {
        const AudioContext = (typeof window !== "undefined" && (window.AudioContext || window.webkitAudioContext));
        if (AudioContext) {
          this.audioCtx = new AudioContext();
        }
      }
      if (this.audioCtx && this.audioCtx.state === "suspended") {
        this.audioCtx.resume().catch(() => {});
      }
    } catch (e) {
      this.audioCtx = null;
    }
  }

  getAudioContext() {
    this.ensureContext();
    return this.audioCtx;
  }

  toggleSound() {
    this.soundEnabled = !this.soundEnabled;
    return this.soundEnabled;
  }

  toggleVoice() {
    this.voiceEnabled = !this.voiceEnabled;
    if (typeof localStorage !== "undefined") {
      localStorage.setItem("axiom_voice_enabled", this.voiceEnabled ? "true" : "false");
    }
    if (!this.voiceEnabled && window.speechSynthesis) {
      window.speechSynthesis.cancel();
    }
    return this.voiceEnabled;
  }

  setVoiceEnabled(enabled) {
    this.voiceEnabled = !!enabled;
    if (typeof localStorage !== "undefined") {
      localStorage.setItem("axiom_voice_enabled", this.voiceEnabled ? "true" : "false");
    }
    if (!this.voiceEnabled && window.speechSynthesis) {
      window.speechSynthesis.cancel();
    }
    return this.voiceEnabled;
  }

  async requestMicrophonePermission() {
    if (typeof navigator === "undefined") {
      return { ok: false, error: "Navigator API not supported in this environment." };
    }

    // Direct invocation of getUserMedia ensures the user click gesture token is preserved,
    // allowing the browser's native "Allow microphone" popup to appear immediately without being dropped.
    if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({
          audio: {
            echoCancellation: true,
            noiseSuppression: true,
            autoGainControl: true
          }
        });
        this.micStream = stream;
        this.hasMicPermission = true;
        return { ok: true, stream };
      } catch (err) {
        console.warn("Direct getUserMedia permission error:", err);
        const errName = err.name || "";
        if (errName === "NotAllowedError" || errName === "PermissionDeniedError") {
          return { ok: false, error: "Permission denied. Please click 'Allow' on the microphone prompt, or enable microphone in site settings." };
        } else if (errName === "NotFoundError" || errName === "DevicesNotFoundError") {
          return { ok: false, error: "No microphone device detected on this system." };
        }
        return { ok: false, error: err.message || "Microphone access blocked." };
      }
    }

    // Fallback for legacy webkit browsers
    const legacyGUM = navigator.getUserMedia || navigator.webkitGetUserMedia || navigator.mozGetUserMedia;
    if (legacyGUM) {
      return new Promise((resolve) => {
        legacyGUM.call(navigator, { audio: true }, (stream) => {
          this.micStream = stream;
          this.hasMicPermission = true;
          resolve({ ok: true, stream });
        }, (err) => {
          resolve({ ok: false, error: err.name || "Microphone access blocked." });
        });
      });
    }

    return { ok: false, error: "MediaDevices getUserMedia not supported in this browser." };
  }

  // --- Procedural Robotics SFX ---

  playClick() {
    if (!this.soundEnabled) return;
    this.ensureContext();
    if (!this.audioCtx) return;

    const osc = this.audioCtx.createOscillator();
    const gain = this.audioCtx.createGain();

    osc.type = "sine";
    osc.frequency.setValueAtTime(800, this.audioCtx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(280, this.audioCtx.currentTime + 0.04);

    gain.gain.setValueAtTime(0.08, this.audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, this.audioCtx.currentTime + 0.04);

    osc.connect(gain);
    gain.connect(this.audioCtx.destination);

    osc.start();
    osc.stop(this.audioCtx.currentTime + 0.04);
  }

  playServoHum() {
    if (!this.soundEnabled) return;
    this.ensureContext();
    if (!this.audioCtx) return;

    const now = this.audioCtx.currentTime;
    const osc = this.audioCtx.createOscillator();
    const gain = this.audioCtx.createGain();

    osc.type = "sawtooth";
    osc.frequency.setValueAtTime(140, now);
    osc.frequency.linearRampToValueAtTime(380, now + 0.18);
    osc.frequency.linearRampToValueAtTime(220, now + 0.35);

    gain.gain.setValueAtTime(0.06, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.35);

    osc.connect(gain);
    gain.connect(this.audioCtx.destination);

    osc.start(now);
    osc.stop(now + 0.35);
  }

  playHydraulicClick() {
    if (!this.soundEnabled) return;
    this.ensureContext();
    if (!this.audioCtx) return;

    const now = this.audioCtx.currentTime;
    const osc = this.audioCtx.createOscillator();
    const gain = this.audioCtx.createGain();

    osc.type = "square";
    osc.frequency.setValueAtTime(420, now);
    osc.frequency.exponentialRampToValueAtTime(80, now + 0.07);

    gain.gain.setValueAtTime(0.09, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.07);

    osc.connect(gain);
    gain.connect(this.audioCtx.destination);

    osc.start(now);
    osc.stop(now + 0.07);
  }

  playRobotChirp() {
    if (!this.soundEnabled) return;
    this.ensureContext();
    if (!this.audioCtx) return;

    const now = this.audioCtx.currentTime;
    const osc = this.audioCtx.createOscillator();
    const gain = this.audioCtx.createGain();

    osc.type = "triangle";
    osc.frequency.setValueAtTime(550, now);
    osc.frequency.linearRampToValueAtTime(1100, now + 0.08);
    osc.frequency.linearRampToValueAtTime(850, now + 0.14);
    osc.frequency.linearRampToValueAtTime(1500, now + 0.22);

    gain.gain.setValueAtTime(0.12, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.25);

    osc.connect(gain);
    gain.connect(this.audioCtx.destination);

    osc.start(now);
    osc.stop(now + 0.25);
  }

  playThinking() {
    if (!this.soundEnabled) return;
    this.ensureContext();
    if (!this.audioCtx) return;

    const now = this.audioCtx.currentTime;
    const osc = this.audioCtx.createOscillator();
    const gain = this.audioCtx.createGain();

    osc.type = "sine";
    osc.frequency.setValueAtTime(400, now);
    osc.frequency.exponentialRampToValueAtTime(950, now + 0.16);

    gain.gain.setValueAtTime(0.05, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.18);

    osc.connect(gain);
    gain.connect(this.audioCtx.destination);

    osc.start(now);
    osc.stop(now + 0.18);
  }

  playClap() {
    if (!this.soundEnabled) return;
    this.ensureContext();
    if (!this.audioCtx) return;

    const now = this.audioCtx.currentTime;
    // White noise clap burst
    const bufferSize = this.audioCtx.sampleRate * 0.12;
    const buffer = this.audioCtx.createBuffer(1, bufferSize, this.audioCtx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (this.audioCtx.sampleRate * 0.025));
    }
    const noise = this.audioCtx.createBufferSource();
    noise.buffer = buffer;
    const gain = this.audioCtx.createGain();
    gain.gain.setValueAtTime(0.25, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.12);
    noise.connect(gain);
    gain.connect(this.audioCtx.destination);
    noise.start(now);
  }

  playChime() {
    if (!this.soundEnabled) return;
    try {
      this.ensureContext();
      if (!this.audioCtx || typeof this.audioCtx.createOscillator !== "function") return;

      const now = this.audioCtx.currentTime || 0;
      [659.25, 880, 1046.5].forEach((freq, i) => {
        const osc = this.audioCtx.createOscillator();
        const gain = this.audioCtx.createGain();
        const startTime = now + i * 0.08;
        osc.type = "sine";
        osc.frequency.setValueAtTime(freq, startTime);
        gain.gain.setValueAtTime(0.08, startTime);
        gain.gain.exponentialRampToValueAtTime(0.001, startTime + 0.25);
        osc.connect(gain);
        gain.connect(this.audioCtx.destination);
        osc.start(startTime);
        osc.stop(startTime + 0.25);
      });
    } catch (e) {
      // Audio playback suspended or unavailable
    }
  }

  playKissSound() {
    if (!this.soundEnabled) return;
    this.ensureContext();
    if (!this.audioCtx) return;

    const now = this.audioCtx.currentTime;
    const osc = this.audioCtx.createOscillator();
    const gain = this.audioCtx.createGain();

    osc.type = "sine";
    osc.frequency.setValueAtTime(340, now);
    osc.frequency.exponentialRampToValueAtTime(1450, now + 0.05);
    osc.frequency.exponentialRampToValueAtTime(580, now + 0.13);

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.16, now + 0.04);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.15);

    osc.connect(gain);
    gain.connect(this.audioCtx.destination);

    osc.start(now);
    osc.stop(now + 0.15);
  }

  playSalute() {
    if (!this.soundEnabled) return;
    this.ensureContext();
    if (!this.audioCtx) return;

    const now = this.audioCtx.currentTime;
    [0, 0.06].forEach((delay) => {
      const osc = this.audioCtx.createOscillator();
      const gain = this.audioCtx.createGain();
      const t = now + delay;
      osc.type = "sawtooth";
      osc.frequency.setValueAtTime(580, t);
      osc.frequency.exponentialRampToValueAtTime(120, t + 0.04);
      gain.gain.setValueAtTime(0.13, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.04);
      osc.connect(gain);
      gain.connect(this.audioCtx.destination);
      osc.start(t);
      osc.stop(t + 0.04);
    });
  }

  playQuizSuccess() {
    if (!this.soundEnabled) return;
    this.ensureContext();
    if (!this.audioCtx) return;

    const now = this.audioCtx.currentTime;
    [523.25, 659.25, 783.99, 1046.5].forEach((freq, i) => {
      const osc = this.audioCtx.createOscillator();
      const gain = this.audioCtx.createGain();
      const startTime = now + i * 0.07;

      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, startTime);

      gain.gain.setValueAtTime(0.1, startTime);
      gain.gain.exponentialRampToValueAtTime(0.001, startTime + 0.2);

      osc.connect(gain);
      gain.connect(this.audioCtx.destination);

      osc.start(startTime);
      osc.stop(startTime + 0.2);
    });
  }

  playQuizError() {
    if (!this.soundEnabled) return;
    this.ensureContext();
    if (!this.audioCtx) return;

    const now = this.audioCtx.currentTime;
    const osc = this.audioCtx.createOscillator();
    const gain = this.audioCtx.createGain();

    osc.type = "sawtooth";
    osc.frequency.setValueAtTime(220, now);
    osc.frequency.exponentialRampToValueAtTime(130, now + 0.24);

    gain.gain.setValueAtTime(0.08, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.24);

    osc.connect(gain);
    gain.connect(this.audioCtx.destination);

    osc.start(now);
    osc.stop(now + 0.24);
  }

  // --- Web Speech API (TTS & Speech-to-Text) ---

  isHarshOrNoveltyVoice(voice) {
    if (!voice || !voice.name) return true;
    const name = voice.name.toLowerCase();
    const harshTokens = [
      "zarvox", "trinoids", "whisper", "bad news", "bahh", "bells", "boing",
      "bubbles", "cellos", "wobble", "organ", "jester", "superstar", "deranged",
      "hysterical", "ralph", "albert", "junior", "eddy", "reed", "rocko",
      "grandma", "grandpa", "shelley", "sandy", "flo", "kathy"
    ];
    return harshTokens.some((t) => name.includes(t));
  }

  isFemaleVoice(voice) {
    if (!voice || !voice.name) return false;
    const name = voice.name.toLowerCase();
    const femaleTokens = [
      "female", "woman", "girl", "samantha", "ava", "serena", "zoe", "karen",
      "moira", "tessa", "allison", "kate", "jenny", "aria", "susan", "victoria",
      "sara", "emma", "amy", "joanna", "salli", "kimberly", "fiona", "veena",
      "lekha", "google us english"
    ];
    return femaleTokens.some((t) => name.includes(t));
  }

  getAvailableMaleVoices() {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return [];
    const all = window.speechSynthesis.getVoices() || [];
    const maleEn = all.filter((v) => {
      const isEn = v.lang && v.lang.toLowerCase().startsWith("en");
      return isEn && !this.isHarshOrNoveltyVoice(v) && !this.isFemaleVoice(v);
    });
    if (maleEn.length > 0) return maleEn;
    return all.filter((v) => {
      const isEn = v.lang && v.lang.toLowerCase().startsWith("en");
      return isEn && !this.isHarshOrNoveltyVoice(v);
    });
  }

  getAvailableFemaleVoices() {
    return this.getAvailableMaleVoices();
  }

  pickBestMaleVoice(voices) {
    if (!voices || voices.length === 0) return null;

    // Respect saved user male voice choice if available and not harsh/novelty
    if (this.preferredVoiceName) {
      const saved = voices.find((v) => v.name === this.preferredVoiceName && !this.isHarshOrNoveltyVoice(v));
      if (saved) return saved;
    }

    const enVoices = voices.filter((v) => v.lang && v.lang.toLowerCase().startsWith("en"));
    const nonHarshEn = (enVoices.length > 0 ? enVoices : voices).filter((v) => !this.isHarshOrNoveltyVoice(v));
    const malePool = nonHarshEn.filter((v) => !this.isFemaleVoice(v));
    const pool = malePool.length > 0 ? malePool : (nonHarshEn.length > 0 ? nonHarshEn : voices);

    const neuralMaleNames = [
      "daniel", "alex", "aaron", "evan", "nathan", "arthur", "oliver", "rishi",
      "google uk english male", "guy", "andrew", "ryan", "christopher", "eric",
      "brian", "mark", "david", "james", "george", "tom", "thomas", "lee",
      "malcolm", "fred"
    ];

    // 1. Highest Priority: Studio-quality Enhanced / Premium / Natural neural male voices
    for (const name of neuralMaleNames) {
      const enhancedMatch = pool.find((v) => {
        const n = v.name.toLowerCase();
        return n.includes(name) && (n.includes("enhanced") || n.includes("premium") || n.includes("natural") || n.includes("neural") || n.includes("online"));
      });
      if (enhancedMatch) return enhancedMatch;
    }

    // 2. Cloud/Browser explicitly labeled Male neural voices
    const cloudMale = pool.find((v) => {
      const n = v.name.toLowerCase();
      return n.includes("male") && (n.includes("google") || n.includes("microsoft") || n.includes("natural") || n.includes("neural"));
    });
    if (cloudMale) return cloudMale;

    // 3. Full-bandwidth male voice (avoiding "compact" when full voice exists)
    for (const name of neuralMaleNames) {
      const nonCompact = pool.find((v) => {
        const n = v.name.toLowerCase();
        return n.includes(name) && !n.includes("compact");
      });
      if (nonCompact) return nonCompact;
    }

    // 4. Any top-tier male voice match
    for (const name of neuralMaleNames) {
      const found = pool.find((v) => v.name.toLowerCase().includes(name));
      if (found) return found;
    }

    // 5. Any voice explicitly marked "male"
    const maleLabelMatch = pool.find((v) => v.name.toLowerCase().includes("male"));
    if (maleLabelMatch) return maleLabelMatch;

    return pool[0] || null;
  }

  initVoices() {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    const updateVoice = () => {
      const voices = window.speechSynthesis.getVoices();
      if (voices && voices.length > 0) {
        this.selectedVoice = this.pickBestMaleVoice(voices);
      }
    };
    updateVoice();
    if (window.speechSynthesis.onvoiceschanged !== undefined) {
      window.speechSynthesis.onvoiceschanged = updateVoice;
    }
  }

  setVoice(voiceName) {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    const voices = window.speechSynthesis.getVoices();
    const match = voices.find((v) => v.name === voiceName && !this.isHarshOrNoveltyVoice(v));
    if (match) {
      this.selectedVoice = match;
      this.preferredVoiceName = match.name;
      if (typeof localStorage !== "undefined") {
        localStorage.setItem("axiom_voice_name_v2", match.name);
      }
    }
  }

  setPitch(pitch) {
    this.voicePitch = Math.max(0.7, Math.min(1.25, parseFloat(pitch) || 0.94));
    if (typeof localStorage !== "undefined") {
      localStorage.setItem("axiom_voice_pitch_v2", this.voicePitch.toString());
    }
  }

  setRate(rate) {
    this.voiceRate = Math.max(0.55, Math.min(1.15, parseFloat(rate) || 0.78));
    if (typeof localStorage !== "undefined") {
      localStorage.setItem("axiom_voice_rate_v2", this.voiceRate.toString());
    }
    return this.voiceRate;
  }

  formatSpeechForHumanCadence(text, maxWords = 32) {
    if (!text) return "";
    let s = text
      .replace(/<[^>]+>/g, " ") // Strip any HTML tags
      .replace(/https?:\/\/\S+/gi, "") // Strip raw web URLs
      .replace(/#+/g, "")
      .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1") // Markdown links: keep link text
      .replace(/\*\*([^*]+)\*\*/g, "$1")
      .replace(/\*([^*]+)\*/g, "$1")
      .replace(/\$\$[\s\S]*?\$\$/g, "the mathematical equation")
      .replace(/\$[^$]+\$/g, "the formula")
      .replace(/```[\s\S]*?```/g, "here is the code")
      .replace(/`([^`]+)`/g, "$1")
      .replace(/>/g, "")
      .replace(/---/g, "")
      .replace(/[\u{1F300}-\u{1FAFF}|\u{2600}-\u{26FF}|\u{2700}-\u{27BF}]/gu, "")
      // Convert numbered bullet points into warm, conversational transitions
      .replace(/^\s*1\.\s+/gm, "First, ")
      .replace(/^\s*2\.\s+/gm, "Second, ")
      .replace(/^\s*3\.\s+/gm, "Third, ")
      .replace(/^\s*4\.\s+/gm, "Fourth, ")
      .replace(/^\s*5\.\s+/gm, "Fifth, ")
      // Expand technical acronyms so speech engine pronounces them naturally
      .replace(/\bAI\b/g, "A.I.")
      .replace(/\b3D\b/g, "3-D")
      .replace(/\b2D\b/g, "2-D")
      .replace(/\be\.g\.,?\s*/gi, "for example, ")
      .replace(/\bi\.e\.,?\s*/gi, "that is, ")
      .replace(/\bvs\.?\b/gi, "versus")
      .replace(/\bBPM\b/g, "beats per minute")
      .replace(/\bHUD\b/g, "H.U.D.")
      .replace(/\bXP\b/g, "experience points")
      .replace(/\bTTS\b/g, "text to speech")
      .replace(/&amp;/g, "and")
      .replace(/&/g, "and")
      // Soft pauses for realistic human breathing rhythm
      .replace(/[;—–]/g, ", ")
      .replace(/,\s*,+/g, ", ")
      .replace(/\s+/g, " ")
      .trim();

    if (maxWords && maxWords <= 40) {
      // Keep auto-speak concise and punchy (~1-2 core sentences)
      const sentences = s.match(/[^.!?]+[.!?]+/g);
      if (sentences && sentences.length > 0) {
        const shortSummary = sentences.slice(0, 2).join(" ");
        const words = shortSummary.split(/\s+/);
        s = words.length > maxWords ? words.slice(0, maxWords - 2).join(" ") + "." : shortSummary;
      } else {
        const words = s.split(/\s+/);
        if (words.length > maxWords) s = words.slice(0, maxWords - 2).join(" ") + ".";
      }
    } else if (maxWords) {
      const words = s.split(/\s+/);
      if (words.length > maxWords) {
        s = words.slice(0, maxWords).join(" ") + ".";
      }
    }
    return s;
  }

  stopSpeaking() {
    if (this.pendingSpeakTimeout) {
      clearTimeout(this.pendingSpeakTimeout);
      this.pendingSpeakTimeout = null;
    }
    if (this.speechKeepAlive) {
      clearInterval(this.speechKeepAlive);
      this.speechKeepAlive = null;
    }
    this.isSpeaking = false;
    this.currentUtterance = null;
    try {
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
    } catch (e) {}
    this.notifyWaveform("idle", "NEURAL AUDIO ENGINE: READY");
  }

  speak(text, onStart, onEnd, options = {}) {
    const forceSpeak = !!(options && options.force);
    const maxWords = (options && typeof options.maxWords === "number") ? options.maxWords : (forceSpeak ? 180 : 32);
    if ((!this.voiceEnabled && !forceSpeak) || typeof window === "undefined" || !("speechSynthesis" in window)) {
      if (forceSpeak && onEnd) onEnd();
      return;
    }

    const cleanText = this.formatSpeechForHumanCadence(text, maxWords);
    if (!cleanText) {
      if (onEnd) onEnd();
      return;
    }

    // Prevent accidental duplicate auto-speak triggers (manual forceSpeak always plays)
    const nowMs = Date.now();
    if (!forceSpeak && cleanText.toLowerCase() === this._lastSpokenText.toLowerCase() && (nowMs - this._lastSpokenTime < 1200)) {
      return;
    }
    this._lastSpokenText = cleanText;
    this._lastSpokenTime = nowMs;

    if (this.pendingSpeakTimeout) {
      clearTimeout(this.pendingSpeakTimeout);
      this.pendingSpeakTimeout = null;
    }

    try {
      window.speechSynthesis.cancel();
      if (window.speechSynthesis.paused) {
        window.speechSynthesis.resume();
      }
    } catch (e) {}

    const utterance = new SpeechSynthesisUtterance(cleanText);
    // Calm, relaxed conversational pace (default 0.78x) so every word is spoken slowly & clearly
    utterance.rate = this.voiceRate || 0.78;
    utterance.pitch = this.voicePitch || 0.94;
    utterance.volume = 1.0;

    if (!this.selectedVoice) {
      const voices = window.speechSynthesis.getVoices();
      this.selectedVoice = this.pickBestMaleVoice(voices);
    }

    if (this.selectedVoice) {
      utterance.voice = this.selectedVoice;
    }

    const voiceDisplayName = (this.selectedVoice && this.selectedVoice.name) ? this.selectedVoice.name : "Studio Neural Voice";

    const setRobotSpeaking = (isSpeaking) => {
      const bot = window.robot3d || window.robotInstance;
      if (bot && typeof bot.setExpression === "function") {
        bot.setExpression(isSpeaking ? "speaking" : "idle");
      }
    };

    // Track active speaking flag to prevent microphone feedback loop
    this.isSpeaking = true;

    // Chrome/WebKit speech synthesis keep-alive for uninterrupted speech on long answers
    if (this.speechKeepAlive) clearInterval(this.speechKeepAlive);
    this.speechKeepAlive = setInterval(() => {
      if (window.speechSynthesis && window.speechSynthesis.speaking) {
        window.speechSynthesis.pause();
        window.speechSynthesis.resume();
      } else {
        clearInterval(this.speechKeepAlive);
      }
    }, 9000);

    const onSpeechComplete = () => {
      if (this.speechKeepAlive) {
        clearInterval(this.speechKeepAlive);
        this.speechKeepAlive = null;
      }
      // Delay resetting isSpeaking slightly so ambient room echo does not get captured by the mic
      setTimeout(() => {
        this.isSpeaking = false;
      }, 350);
      this.notifyWaveform("idle", "NEURAL AUDIO ENGINE: READY");
      setRobotSpeaking(false);
      if (onEnd) onEnd();
    };

    utterance.onstart = () => {
      this.isSpeaking = true;
      this.notifyWaveform("speaking", `NEURAL AUDIO: SPEAKING (${voiceDisplayName})...`);
      setRobotSpeaking(true);
      if (onStart) onStart();
    };

    utterance.onend = onSpeechComplete;
    utterance.onerror = onSpeechComplete;

    this.currentUtterance = utterance;

    // Cancel any queued timer and speak once after WebKit/Chromium cancel settles
    this.pendingSpeakTimeout = setTimeout(() => {
      this.pendingSpeakTimeout = null;
      try {
        window.speechSynthesis.speak(utterance);
        this.notifyWaveform("speaking", `NEURAL AUDIO: SPEAKING (${voiceDisplayName})...`);
      } catch (err) {
        console.warn("SpeechSynthesis error:", err);
        onSpeechComplete();
      }
    }, 55);
  }

  stopSpeaking() {
    if (this.pendingSpeakTimeout) {
      clearTimeout(this.pendingSpeakTimeout);
      this.pendingSpeakTimeout = null;
    }
    if (typeof window !== "undefined" && window.speechSynthesis) {
      window.speechSynthesis.cancel();
    }
    this.isSpeaking = false;
    if (this.speechKeepAlive) {
      clearInterval(this.speechKeepAlive);
      this.speechKeepAlive = null;
    }
    const bot = window.robot3d || window.robotInstance;
    if (bot && typeof bot.setExpression === "function") {
      bot.setExpression("idle");
    }
    this.notifyWaveform("idle", "NEURAL AUDIO ENGINE: READY");
  }

  playDanceBeat(durationSec = 12.0) {
    // Silence any speech immediately — dance is pure music and steps
    this.stopSpeaking();
    if (!this.soundEnabled) return;
    this.ensureContext();
    if (!this.audioCtx) return;

    this.stopDanceBeat();
    if (this.audioCtx.state === "suspended") {
      this.audioCtx.resume();
    }

    // ========================================================
    // MICHAEL JACKSON "BILLIE JEAN" SIGNATURE BASSLINE & GROOVE
    // 118 BPM, F# Minor 8-note ostinato, 4-on-the-floor kick,
    // crisp backbeat snare, ticking hi-hats & iconic "Hee-Hee" synth stab
    // ========================================================
    const bpm = 118;
    const eighthNoteMs = (60 / bpm) * 1000 / 2; // ~254.2ms per eighth note
    let currentStep = 0;
    const totalSteps = Math.ceil((durationSec * 1000) / eighthNoteMs);

    // Iconic 8-note F# minor ostinato bassline:
    // F#2 (92.50) -> C#3 (138.59) -> E3 (164.81) -> F#3 (185.00) -> E3 (164.81) -> C#3 (138.59) -> B2 (123.47) -> C#3 (138.59)
    const billieJeanBass = [92.50, 138.59, 164.81, 185.00, 164.81, 138.59, 123.47, 138.59];

    const step = () => {
      if (currentStep >= totalSteps) {
        this.stopDanceBeat();
        return;
      }
      if (!this.soundEnabled || !this.audioCtx) return;

      const now = this.audioCtx.currentTime;
      const beatInMeasure = currentStep % 8;

      // 1. BILLIE JEAN PUNCHY ANALOG SYNTH BASS
      try {
        const bassFreq = billieJeanBass[beatInMeasure];
        const bassOsc = this.audioCtx.createOscillator();
        const bassGain = this.audioCtx.createGain();

        // Punchy sawtooth/triangle blend for authentic 80s analog bass
        bassOsc.type = "sawtooth";
        bassOsc.frequency.setValueAtTime(bassFreq, now);

        // Sub-octave reinforcement
        const subOsc = this.audioCtx.createOscillator();
        subOsc.type = "sine";
        subOsc.frequency.setValueAtTime(bassFreq * 0.5, now);

        const filter = this.audioCtx.createBiquadFilter();
        filter.type = "lowpass";
        filter.frequency.setValueAtTime(850, now);
        filter.frequency.exponentialRampToValueAtTime(220, now + 0.20);

        bassGain.gain.setValueAtTime(0.24, now);
        bassGain.gain.exponentialRampToValueAtTime(0.001, now + 0.22);

        bassOsc.connect(filter);
        subOsc.connect(filter);
        filter.connect(bassGain);
        bassGain.connect(this.audioCtx.destination);

        bassOsc.start(now);
        subOsc.start(now);
        bassOsc.stop(now + 0.23);
        subOsc.stop(now + 0.23);
      } catch (e) {}

      // 2. KICK DRUM (Beats 1 & 3: steps 0 and 4)
      if (beatInMeasure === 0 || beatInMeasure === 4) {
        try {
          const kick = this.audioCtx.createOscillator();
          const kickGain = this.audioCtx.createGain();
          kick.type = "sine";
          kick.frequency.setValueAtTime(145, now);
          kick.frequency.exponentialRampToValueAtTime(38, now + 0.16);
          kickGain.gain.setValueAtTime(0.32, now);
          kickGain.gain.exponentialRampToValueAtTime(0.001, now + 0.18);
          kick.connect(kickGain);
          kickGain.connect(this.audioCtx.destination);
          kick.start(now);
          kick.stop(now + 0.19);
        } catch (e) {}
      }

      // 3. CRISP BACKBEAT SNARE (Beats 2 & 4: steps 2 and 6)
      if (beatInMeasure === 2 || beatInMeasure === 6) {
        try {
          // Snare tone body
          const snareBody = this.audioCtx.createOscillator();
          const snareBodyGain = this.audioCtx.createGain();
          snareBody.type = "triangle";
          snareBody.frequency.setValueAtTime(210, now);
          snareBody.frequency.exponentialRampToValueAtTime(90, now + 0.12);
          snareBodyGain.gain.setValueAtTime(0.18, now);
          snareBodyGain.gain.exponentialRampToValueAtTime(0.001, now + 0.12);
          snareBody.connect(snareBodyGain);
          snareBodyGain.connect(this.audioCtx.destination);
          snareBody.start(now);
          snareBody.stop(now + 0.13);

          // Snare crisp noise rattle
          const bufferSize = Math.floor(this.audioCtx.sampleRate * 0.14);
          const noiseBuffer = this.audioCtx.createBuffer(1, bufferSize, this.audioCtx.sampleRate);
          const noiseData = noiseBuffer.getChannelData(0);
          for (let i = 0; i < bufferSize; i++) {
            noiseData[i] = (Math.random() * 2 - 1) * Math.exp(-i / (this.audioCtx.sampleRate * 0.035));
          }
          const noiseSrc = this.audioCtx.createBufferSource();
          noiseSrc.buffer = noiseBuffer;
          const noiseFilter = this.audioCtx.createBiquadFilter();
          noiseFilter.type = "highpass";
          noiseFilter.frequency.setValueAtTime(1200, now);
          const noiseGain = this.audioCtx.createGain();
          noiseGain.gain.setValueAtTime(0.22, now);
          noiseGain.gain.exponentialRampToValueAtTime(0.001, now + 0.14);
          noiseSrc.connect(noiseFilter);
          noiseFilter.connect(noiseGain);
          noiseGain.connect(this.audioCtx.destination);
          noiseSrc.start(now);
          noiseSrc.stop(now + 0.15);
        } catch (e) {}
      }

      // 4. METALLIC 16TH/8TH HI-HAT TICK
      try {
        const hatBuffer = this.audioCtx.createBuffer(1, Math.floor(this.audioCtx.sampleRate * 0.04), this.audioCtx.sampleRate);
        const hatData = hatBuffer.getChannelData(0);
        for (let i = 0; i < hatData.length; i++) {
          hatData[i] = (Math.random() * 2 - 1) * Math.exp(-i / (this.audioCtx.sampleRate * 0.008));
        }
        const hatSrc = this.audioCtx.createBufferSource();
        hatSrc.buffer = hatBuffer;
        const hatFilter = this.audioCtx.createBiquadFilter();
        hatFilter.type = "highpass";
        hatFilter.frequency.setValueAtTime(6500, now);
        const hatGain = this.audioCtx.createGain();
        hatGain.gain.setValueAtTime(0.09, now);
        hatGain.gain.exponentialRampToValueAtTime(0.001, now + 0.04);
        hatSrc.connect(hatFilter);
        hatFilter.connect(hatGain);
        hatGain.connect(this.audioCtx.destination);
        hatSrc.start(now);
        hatSrc.stop(now + 0.05);
      } catch (e) {}

      // 5. MJ SIGNATURE "HEE-HEE!" SYNTH STAB (Triggers at Toe-Stand Freeze: step 30 ~7.6s)
      if (currentStep === 30 || currentStep === 12) {
        try {
          const heeOsc = this.audioCtx.createOscillator();
          const heeGain = this.audioCtx.createGain();
          heeOsc.type = "sawtooth";
          heeOsc.frequency.setValueAtTime(980, now);
          heeOsc.frequency.linearRampToValueAtTime(1420, now + 0.09);
          heeOsc.frequency.exponentialRampToValueAtTime(1120, now + 0.28);
          heeGain.gain.setValueAtTime(0.18, now);
          heeGain.gain.exponentialRampToValueAtTime(0.001, now + 0.30);
          heeOsc.connect(heeGain);
          heeGain.connect(this.audioCtx.destination);
          heeOsc.start(now);
          heeOsc.stop(now + 0.31);
        } catch (e) {}
      }

      currentStep++;
    };

    // First beat immediate
    step();
    this.danceBeatInterval = setInterval(step, eighthNoteMs);
  }

  stopDanceBeat() {
    if (this.danceBeatInterval) {
      clearInterval(this.danceBeatInterval);
      this.danceBeatInterval = null;
    }
  }

  playVoiceCommandChime() {
    if (!this.soundEnabled) return;
    try {
      const ctx = this.getAudioContext();
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = "sine";
      osc.frequency.setValueAtTime(587.33, now); // D5
      osc.frequency.exponentialRampToValueAtTime(880.0, now + 0.12); // A5

      gain.gain.setValueAtTime(0.22, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.35);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start(now);
      osc.stop(now + 0.35);
    } catch (err) {
      // AudioContext unavailable
    }
  }

  playAxiomWakeChime() {
    if (!this.soundEnabled) return;
    try {
      const ctx = this.getAudioContext();
      const now = ctx.currentTime;
      // Ascending futuristic chord: F#5 (739.99Hz), A5 (880.0Hz), C#6 (1108.73Hz)
      const freqs = [739.99, 880.0, 1108.73];
      freqs.forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "sine";
        const t0 = now + idx * 0.08;
        osc.frequency.setValueAtTime(freq, t0);
        gain.gain.setValueAtTime(0.22, t0);
        gain.gain.exponentialRampToValueAtTime(0.001, t0 + 0.32);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(t0);
        osc.stop(t0 + 0.32);
      });
    } catch (err) {
      // AudioContext unavailable
    }
  }

  initSpeechRecognition() {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) return;

    this.recognition = new SpeechRecognition();
    this.recognition.continuous = false;
    this.recognition.interimResults = false;
    this.recognition.lang = "en-US";
  }

  startListening(onResult, onEnd, onError, continuous = false) {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      if (onError) onError("Speech recognition not supported in this browser. Please use Google Chrome, Edge, or Safari.");
      return;
    }

    if (!this.recognition) {
      this.initSpeechRecognition();
    }

    this.isListening = true;
    this.isContinuous = Boolean(continuous);
    this.recognition.continuous = Boolean(continuous);
    this.recognition.interimResults = true; // Real-time responsive wake word & command matching
    this.recognition.maxAlternatives = 3;
    this.recognition.lang = "en-US";
    this.playClick();
    this.notifyWaveform("listening", continuous ? "VOICE ASSISTANT: LISTENING CAREFULLY..." : "VOICE RECOGNITION: LISTENING...");

    this.recognition.onresult = (event) => {
      // Discard microphone audio if robot is actively speaking
      if (this.isSpeaking) return;
      const results = event.results;
      if (!results || results.length === 0) return;

      for (let i = event.resultIndex; i < results.length; i++) {
        const item = results[i];
        if (!item || !item[0]) continue;
        const transcript = item[0].transcript;
        const isFinal = item.isFinal;
        if (onResult && transcript && transcript.trim()) {
          onResult(transcript.trim(), isFinal);
        }
      }
    };

    this.recognition.onerror = (e) => {
      // Non-fatal errors in continuous mode (no-speech or aborted during quiet pauses)
      if (this.isContinuous && (e.error === "no-speech" || e.error === "network" || e.error === "aborted")) {
        return;
      }
      if (this.isContinuous && e.error !== "not-allowed" && e.error !== "permission-denied") {
        return;
      }
      this.isListening = false;
      this.isContinuous = false;
      if (onError) onError(e.error);
    };

    this.recognition.onend = () => {
      if (this.isContinuous && this.isListening) {
        // Continuous hands-free auto-reconnect
        clearTimeout(this.restartTimeout);
        this.restartTimeout = setTimeout(() => {
          if (this.isContinuous && this.isListening) {
            try {
              if (this.recognition) this.recognition.start();
            } catch (err) {
              try {
                this.initSpeechRecognition();
                this.recognition.continuous = true;
                this.recognition.interimResults = true;
                this.recognition.lang = "en-US";
                this.recognition.start();
              } catch (e2) {}
            }
          }
        }, 80);
        return;
      }
      this.isListening = false;
      this.isContinuous = false;
      this.notifyWaveform("idle", "NEURAL AUDIO ENGINE: READY");
      if (onEnd) onEnd();
    };

    try {
      this.recognition.start();
    } catch (err) {
      console.warn("Recognition already active:", err);
    }
  }

  stopListening() {
    this.isContinuous = false;
    this.isListening = false;
    clearTimeout(this.restartTimeout);
    if (this.recognition) {
      try {
        this.recognition.stop();
      } catch (e) {}
    }
    if (this.micStream) {
      try {
        this.micStream.getTracks().forEach((track) => track.stop());
        this.micStream = null;
      } catch (e) {}
    }
    this.notifyWaveform("idle", "NEURAL AUDIO ENGINE: READY");
  }
}

window.AudioEngine = new AudioEngine();
