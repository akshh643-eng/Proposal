(() => {
  const cfg = window.PROPOSAL_CONFIG || {};

  // ============================================================
  // DOM Elements
  // ============================================================
  const screenEnvelope = document.getElementById("screen-envelope");
  const screenIntro = document.getElementById("screen-intro");
  const screenQuestion = document.getElementById("screen-question");
  const screenYes = document.getElementById("screen-yes");
  const screenLetter = document.getElementById("screen-letter");

  const envelopeLabel = document.getElementById("envelope-label");
  const envelopeTitle = document.getElementById("envelope-title");
  const envelopeHint = document.getElementById("envelope-hint");
  const envelopeTrigger = document.getElementById("envelope-trigger");

  const introCrushName = document.getElementById("intro-crush-name");
  const introTypedText = document.getElementById("intro-typed-text");
  const introTapHint = document.getElementById("intro-tap-hint");
  const introActionRow = document.getElementById("intro-action-row");
  const btnToQuestion = document.getElementById("btn-to-question");

  const crushNameDisplay = document.getElementById("crush-name-display");
  const questionTitle = document.getElementById("question-title");
  const questionSubtitle = document.getElementById("question-subtitle");
  const questionArena = document.getElementById("question-arena");
  const btnYes = document.getElementById("btn-yes");
  const btnNo = document.getElementById("btn-no");

  const sadReaction = document.getElementById("sad-reaction");
  const sadEmoji = document.getElementById("sad-emoji");
  const sadMessage = document.getElementById("sad-message");

  const happyEmojiHero = document.getElementById("happy-emoji-hero");
  const happyEmojiStrip = document.getElementById("happy-emoji-strip");
  const yesHeadline = document.getElementById("yes-headline");
  const yesSubheadline = document.getElementById("yes-subheadline");
  const btnToLetter = document.getElementById("btn-to-letter");

  const letterTitle = document.getElementById("letter-title");
  const letterCrushName = document.getElementById("letter-crush-name");
  const letterBody = document.getElementById("letter-body");
  const promisesTitle = document.getElementById("promises-title");
  const promisesGrid = document.getElementById("promises-grid");
  const letterClosing = document.getElementById("letter-closing");
  const btnShowerHearts = document.getElementById("btn-shower-hearts");
  const btnCopyReply = document.getElementById("btn-copy-reply");
  const btnBackCelebration = document.getElementById("btn-back-celebration");

  const bgDecorations = document.getElementById("bg-decorations");
  const burstContainer = document.getElementById("burst-container");
  const musicToggle = document.getElementById("music-toggle");
  const musicIcon = document.getElementById("music-icon");
  const musicLabel = document.getElementById("music-label");
  const toastEl = document.getElementById("toast");

  // ============================================================
  // Populate Configurable Text & Keepsake Cards
  // ============================================================
  function initContent() {
    const crushName = cfg.crushName || "Jovina";

    envelopeLabel.textContent = cfg.envelopeLabel || "Special Delivery ✨";
    envelopeTitle.textContent = cfg.envelopeSubtitle || `A Little Secret For ${crushName}`;
    envelopeHint.textContent = cfg.envelopeHint || "Tap the wax seal to open 🤍";

    introCrushName.textContent = crushName;
    crushNameDisplay.textContent = crushName;
    btnToQuestion.textContent = cfg.introContinueText || "See My Question 🤍";

    questionTitle.textContent = cfg.questionTitle || "Will you accept my friend proposal?";
    questionSubtitle.textContent =
      cfg.questionSubtitle ||
      "No pressure at all—just an honest heart hoping for a gentle beginning with you.";
    btnYes.textContent = cfg.yesButtonText || "Yes! 💖";
    btnNo.textContent = cfg.noButtonText || "No 😢";

    yesHeadline.textContent = cfg.yesHeadline || "I Love You! ❤️";
    yesSubheadline.textContent =
      cfg.yesSubheadline ||
      `Thank you for opening your heart to me, ${crushName}! You just made my whole world brighter.`;
    btnToLetter.textContent = cfg.nextPageButtonText || "Read My Heart 💌";

    const emojis =
      Array.isArray(cfg.yesEmojis) && cfg.yesEmojis.length
        ? cfg.yesEmojis
        : ["🥰", "😍", "💖", "💕", "💘", "🫶", "✨", "🌹"];
    happyEmojiHero.textContent = emojis[0];
    happyEmojiStrip.innerHTML = "";
    emojis.forEach((em) => {
      const span = document.createElement("span");
      span.textContent = em;
      happyEmojiStrip.appendChild(span);
    });

    letterTitle.textContent = cfg.letterTitle || `For You, ${crushName} 💖`;
    letterCrushName.textContent = crushName;
    letterClosing.textContent = cfg.letterClosing || "With quiet hope & endless love 🤍";
    btnShowerHearts.textContent = cfg.showerHeartsButtonText || "Shower Hearts 💖";
    btnCopyReply.textContent = cfg.copyReplyButtonText || "Copy 'Yes' Reply to Send 💬";

    letterBody.innerHTML = "";
    const paragraphs =
      Array.isArray(cfg.loveLetterParagraphs) && cfg.loveLetterParagraphs.length
        ? cfg.loveLetterParagraphs
        : [
            "Everything I do comes from a place of quiet hope, patience, and endless care for you. 🤍"
          ];
    paragraphs.forEach((text) => {
      const p = document.createElement("p");
      p.textContent = text;
      letterBody.appendChild(p);
    });

    // Build 4 interactive "Little Promises For You 🤍" cards
    promisesTitle.textContent = cfg.promisesTitle || "Little Promises For You 🤍";
    promisesGrid.innerHTML = "";
    const promises =
      Array.isArray(cfg.promises) && cfg.promises.length
        ? cfg.promises.slice(0, 4)
        : [
            { icon: "🌸", title: "Always Gentle", text: "Always respecting your pace and comfort." },
            { icon: "☀️", title: "Quiet Support", text: "Cheering softly for your smile every day." },
            { icon: "🫶", title: "True Patience", text: "Starting as friends with zero pressure." },
            { icon: "✨", title: "Honest Care", text: "Sincere kindness and endless warmth for you." }
          ];

    promises.forEach((item) => {
      const card = document.createElement("button");
      card.type = "button";
      card.className = "promise-card";
      card.innerHTML = `
        <div class="promise-card-top">
          <span class="promise-icon">${item.icon || "🤍"}</span>
          <span class="promise-sparkle-badge" aria-hidden="true">✨</span>
        </div>
        <div class="promise-card-title"></div>
        <div class="promise-card-text"></div>
      `;
      card.querySelector(".promise-card-title").textContent = item.title || "";
      card.querySelector(".promise-card-text").textContent = item.text || "";

      card.addEventListener("click", () => {
        card.classList.add("is-sparkled");
        const rect = card.getBoundingClientRect();
        const originX = ((rect.left + rect.width / 2) / window.innerWidth) * 100;
        const originY = ((rect.top + rect.height / 2) / window.innerHeight) * 100;
        launchBurst(["✨", "💖", "🤍", "🌸"], 14, originX, originY, 85);
        music.playSparkleChime();
      });

      promisesGrid.appendChild(card);
    });
  }

  // ============================================================
  // Background Music Engine (Custom MP3 + Built-in Web Audio Synth)
  // ============================================================
  class ProposalMusic {
    constructor() {
      this.ctx = null;
      this.masterGain = null;
      this.loopTimer = null;
      this.audioEl = null;
      this.currentMood = null; // "intro" | "sad" | "happy" | null
      this.isMuted = false;
      this.stepIndex = 0;

      // Remo-inspired dreamy romantic flute + piano intro theme (Fmaj7 - G6 - Em7 - Am7 feel)
      this.introMelody = [
        { lead: 659.25, dur: 0.72, bass: 174.61, arp: 261.63 }, // E5 over Fmaj7
        { lead: 698.46, dur: 0.45, bass: null, arp: 329.63 },   // F5
        { lead: 783.99, dur: 0.95, bass: null, arp: 392.0 },    // G5
        { lead: 659.25, dur: 0.52, bass: null, arp: 329.63 },   // E5
        { lead: 587.33, dur: 0.75, bass: 196.0, arp: 293.66 },  // D5 over G6
        { lead: 659.25, dur: 0.48, bass: null, arp: 329.63 },   // E5
        { lead: 523.25, dur: 1.05, bass: null, arp: 392.0 },    // C5
        { lead: null,   dur: 0.45, bass: null, arp: 293.66 },   // breath
        { lead: 659.25, dur: 0.68, bass: 164.81, arp: 246.94 }, // E5 over Em7
        { lead: 783.99, dur: 0.5,  bass: null, arp: 329.63 },   // G5
        { lead: 880.0,  dur: 0.95, bass: null, arp: 392.0 },    // A5
        { lead: 783.99, dur: 0.55, bass: null, arp: 329.63 },   // G5
        { lead: 659.25, dur: 0.85, bass: 220.0, arp: 261.63 },  // E5 over Am7
        { lead: 587.33, dur: 0.5,  bass: null, arp: 329.63 },   // D5
        { lead: 523.25, dur: 1.15, bass: null, arp: 440.0 },    // C5
        { lead: null,   dur: 0.5,  bass: null, arp: 329.63 }    // breath
      ];

      // Gentle melancholic A-minor piano melody (when she clicks No)
      this.sadNotes = [
        440.0, 392.0, 349.23, 329.63,
        293.66, 329.63, 349.23, 329.63,
        440.0, 392.0, 349.23, 293.66,
        261.63, 293.66, 329.63, 220.0
      ];

      // Remo-inspired uplifting romantic celebration theme (flute + warm chords + chime)
      this.happyMelody = [
        { lead: 783.99, dur: 0.55, bass: 174.61, chime: 1046.5 }, // G5
        { lead: 880.0,  dur: 0.42, bass: null,   chime: null },   // A5
        { lead: 1046.5, dur: 0.82, bass: null,   chime: 1318.5 }, // C6
        { lead: 880.0,  dur: 0.45, bass: null,   chime: null },   // A5
        { lead: 783.99, dur: 0.65, bass: 196.0,  chime: 1174.66 },// G5
        { lead: 659.25, dur: 0.45, bass: null,   chime: null },   // E5
        { lead: 783.99, dur: 0.9,  bass: null,   chime: 1567.98 },// G5
        { lead: 659.25, dur: 0.42, bass: null,   chime: null },   // E5
        { lead: 587.33, dur: 0.6,  bass: 220.0,  chime: 1046.5 }, // D5
        { lead: 659.25, dur: 0.42, bass: null,   chime: null },   // E5
        { lead: 783.99, dur: 0.78, bass: null,   chime: 1318.5 }, // G5
        { lead: 880.0,  dur: 0.5,  bass: null,   chime: null },   // A5
        { lead: 783.99, dur: 0.65, bass: 130.81, chime: 1046.5 }, // G5 over C
        { lead: 659.25, dur: 0.48, bass: null,   chime: null },   // E5
        { lead: 523.25, dur: 0.95, bass: null,   chime: 1567.98 },// C5
        { lead: 659.25, dur: 0.45, bass: null,   chime: null }    // E5
      ];
    }

    ensureContext() {
      if (!this.ctx) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (AudioCtx) {
          this.ctx = new AudioCtx();
          this.masterGain = this.ctx.createGain();
          this.masterGain.gain.setValueAtTime(this.isMuted ? 0 : 1, this.ctx.currentTime);
          this.masterGain.connect(this.ctx.destination);
        }
      }
      if (this.ctx && this.ctx.state === "suspended") {
        this.ctx.resume().catch(() => {});
      }
    }

    stopAll() {
      if (this.loopTimer) {
        clearInterval(this.loopTimer);
        this.loopTimer = null;
      }
      if (this.audioEl) {
        this.audioEl.pause();
        this.audioEl.currentTime = 0;
        this.audioEl = null;
      }
    }

    playTone(freq, durationSec, type, volume, delaySec = 0) {
      if (this.isMuted || !this.ctx || !this.masterGain) return;
      const start = this.ctx.currentTime + delaySec;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = type;
      osc.frequency.setValueAtTime(freq, start);

      gain.gain.setValueAtTime(0.0001, start);
      gain.gain.exponentialRampToValueAtTime(volume, start + 0.035);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + durationSec);

      osc.connect(gain);
      gain.connect(this.masterGain);

      osc.start(start);
      osc.stop(start + durationSec + 0.03);
    }

    playFluteTone(freq, durationSec, volume = 0.068) {
      if (this.isMuted || !this.ctx || !this.masterGain || !freq) return;
      const start = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const harm = this.ctx.createOscillator();
      const lfo = this.ctx.createOscillator();
      const lfoGain = this.ctx.createGain();
      const filter = this.ctx.createBiquadFilter();
      const gain = this.ctx.createGain();

      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, start);

      // Soft warm flute harmonic
      harm.type = "triangle";
      harm.frequency.setValueAtTime(freq * 2, start);

      const harmGain = this.ctx.createGain();
      harmGain.gain.setValueAtTime(0.14, start);

      // Gentle expressive vibrato
      lfo.type = "sine";
      lfo.frequency.setValueAtTime(5.2, start);
      lfoGain.gain.setValueAtTime(3.2, start);
      lfo.connect(lfoGain);
      lfoGain.connect(osc.frequency);

      filter.type = "lowpass";
      filter.frequency.setValueAtTime(1900, start);

      gain.gain.setValueAtTime(0.0001, start);
      gain.gain.linearRampToValueAtTime(volume, start + 0.085);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + durationSec);

      osc.connect(filter);
      harm.connect(harmGain);
      harmGain.connect(filter);
      filter.connect(gain);
      gain.connect(this.masterGain);

      lfo.start(start);
      osc.start(start);
      harm.start(start);

      const stopAt = start + durationSec + 0.04;
      lfo.stop(stopAt);
      osc.stop(stopAt);
      harm.stop(stopAt);
    }

    playSparkleChime() {
      if (this.isMuted) return;
      this.ensureContext();
      this.playTone(1046.5, 0.32, "sine", 0.06, 0);
      this.playTone(1318.5, 0.38, "sine", 0.055, 0.08);
      this.playTone(1567.98, 0.45, "sine", 0.045, 0.16);
    }

    playMood(mood) {
      if (this.currentMood === mood && (this.loopTimer || this.audioEl)) {
        return;
      }
      this.stopAll();
      this.currentMood = mood;
      this.stepIndex = 0;
      this.updateToggleUI();

      const customUrl =
        mood === "intro"
          ? cfg.introSongUrl
          : mood === "sad"
          ? cfg.sadSongUrl
          : cfg.happySongUrl;

      if (customUrl && customUrl.trim() !== "") {
        let fellBack = false;
        const fallbackToSynth = () => {
          if (fellBack || this.currentMood !== mood) return;
          fellBack = true;
          this.audioEl = null;
          this.startSynthLoop(mood);
        };

        this.audioEl = new Audio(customUrl);
        this.audioEl.loop = true;
        this.audioEl.volume = 0.58;
        this.audioEl.muted = this.isMuted;
        this.audioEl.addEventListener("error", fallbackToSynth, { once: true });
        this.audioEl.play().catch(fallbackToSynth);
        return;
      }

      this.startSynthLoop(mood);
    }

    startSynthLoop(mood) {
      this.ensureContext();
      if (!this.ctx) return;

      const intervalMs = mood === "intro" ? 460 : mood === "sad" ? 640 : 380;

      const tick = () => {
        if (mood === "intro") {
          const step = this.introMelody[this.stepIndex % this.introMelody.length];
          if (step.lead) this.playFluteTone(step.lead, step.dur, 0.062);
          if (step.arp) this.playTone(step.arp, 0.85, "triangle", 0.028);
          if (step.bass) this.playTone(step.bass, 1.85, "sine", 0.042);
        } else if (mood === "sad") {
          const freq = this.sadNotes[this.stepIndex % this.sadNotes.length];
          this.playTone(freq, 0.9, "sine", 0.075);
          if (this.stepIndex % 4 === 0) {
            this.playTone(freq * 0.5, 1.35, "triangle", 0.042);
          }
        } else {
          const step = this.happyMelody[this.stepIndex % this.happyMelody.length];
          if (step.lead) this.playFluteTone(step.lead, step.dur, 0.068);
          if (step.bass) {
            this.playTone(step.bass, 1.65, "sine", 0.045);
            this.playTone(step.bass * 1.5, 1.4, "triangle", 0.025);
          }
          if (step.chime) this.playTone(step.chime, 0.42, "sine", 0.032, 0.06);
        }
        this.stepIndex += 1;
      };

      tick();
      this.loopTimer = setInterval(tick, intervalMs);
    }

    toggleMute() {
      this.isMuted = !this.isMuted;
      if (this.audioEl) {
        this.audioEl.muted = this.isMuted;
        if (!this.isMuted && this.audioEl.paused && this.currentMood) {
          this.audioEl.play().catch(() => {});
        }
      }
      if (!this.isMuted && this.currentMood) {
        this.ensureContext();
      }
      if (this.ctx && this.masterGain) {
        this.masterGain.gain.setTargetAtTime(this.isMuted ? 0 : 1, this.ctx.currentTime, 0.03);
      }
      musicToggle.setAttribute("aria-pressed", String(this.isMuted));
      this.updateToggleUI();
    }

    updateToggleUI() {
      if (this.isMuted) {
        musicIcon.textContent = "🔇";
        musicLabel.textContent = "Music: Off";
      } else if (!this.currentMood) {
        musicIcon.textContent = "🎵";
        musicLabel.textContent = "Music: Ready";
      } else if (this.currentMood === "intro") {
        musicIcon.textContent = "🎶";
        musicLabel.textContent = "Remo BGM: On";
      } else if (this.currentMood === "sad") {
        musicIcon.textContent = "🥀";
        musicLabel.textContent = "Sad Song: On";
      } else {
        musicIcon.textContent = "💖";
        musicLabel.textContent = "Remo Love BGM: On";
      }
    }
  }

  const music = new ProposalMusic();

  // ============================================================
  // Floating Decorations & Particle Bursts
  // ============================================================
  let floatingSymbols = ["💖", "🌸", "✨", "🤍", "🩷"];
  let floatingTimer = null;

  function spawnFloatingDecoration() {
    const el = document.createElement("span");
    el.className = "floating-heart";
    el.textContent = floatingSymbols[Math.floor(Math.random() * floatingSymbols.length)];

    const left = Math.random() * 100;
    const size = 15 + Math.random() * 18;
    const duration = 5.5 + Math.random() * 4.5;
    const sway = (Math.random() - 0.5) * 90;
    const rot = (Math.random() - 0.5) * 75;

    el.style.left = `${left}%`;
    el.style.fontSize = `${size}px`;
    el.style.animationDuration = `${duration}s`;
    el.style.setProperty("--sway", `${sway}px`);
    el.style.setProperty("--rot", `${rot}deg`);

    bgDecorations.appendChild(el);
    setTimeout(() => el.remove(), duration * 1000 + 120);
  }

  function startFloatingDecorations(symbols, intervalMs) {
    floatingSymbols = symbols;
    if (floatingTimer) clearInterval(floatingTimer);
    floatingTimer = setInterval(spawnFloatingDecoration, intervalMs);
  }

  function launchBurst(symbols, count = 26, originX = 50, originY = 50, maxRadius = 210) {
    for (let i = 0; i < count; i++) {
      const particle = document.createElement("span");
      particle.className = "burst-particle";
      particle.textContent = symbols[i % symbols.length];

      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.4;
      const dist = maxRadius * 0.42 + Math.random() * (maxRadius * 0.78);
      const tx = Math.cos(angle) * dist;
      const ty = Math.sin(angle) * dist - 24;
      const rot = (Math.random() - 0.5) * 320;

      particle.style.setProperty("--ox", `${originX}%`);
      particle.style.setProperty("--oy", `${originY}%`);
      particle.style.setProperty("--tx", `${tx}px`);
      particle.style.setProperty("--ty", `${ty}px`);
      particle.style.setProperty("--rot", `${rot}deg`);
      particle.style.animationDelay = `${Math.random() * 0.16}s`;

      burstContainer.appendChild(particle);
      setTimeout(() => particle.remove(), 1700);
    }
  }

  function showerHearts() {
    const symbols = ["❤️", "💖", "💕", "🥰", "💘", "🫶", "✨", "🌹"];
    launchBurst(symbols, 28, 25, 42, 220);
    setTimeout(() => launchBurst(symbols, 30, 75, 42, 220), 160);
    setTimeout(() => launchBurst(symbols, 34, 50, 54, 260), 320);
  }

  // ============================================================
  // Toast Helper
  // ============================================================
  let toastTimer = null;
  function showToast(message) {
    toastEl.textContent = message;
    toastEl.classList.add("show");
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove("show");
    }, 2800);
  }

  // ============================================================
  // Screen Navigation
  // ============================================================
  function showScreen(target) {
    [screenEnvelope, screenIntro, screenQuestion, screenYes, screenLetter].forEach((sec) => {
      sec.classList.add("hidden");
      sec.classList.remove("active");
    });
    target.classList.remove("hidden");
    target.classList.add("active");
  }

  // ============================================================
  // STAGE 1: Wax-Sealed Envelope Interaction
  // ============================================================
  let envelopeOpened = false;

  envelopeTrigger.addEventListener("click", () => {
    if (envelopeOpened) return;
    envelopeOpened = true;

    envelopeTrigger.classList.add("is-opening");
    music.playMood("intro");
    launchBurst(["💖", "🤍", "✨", "💕", "🌸"], 28, 50, 50, 220);

    setTimeout(() => {
      showScreen(screenIntro);
      startIntroTypewriter();
    }, 820);
  });

  // ============================================================
  // STAGE 2: Letter-by-Letter Typewriter Intro
  // ============================================================
  let typingTimer = null;
  let typingDone = false;

  function finishTyping(fullText) {
    if (typingDone) return;
    typingDone = true;
    if (typingTimer) {
      clearTimeout(typingTimer);
      typingTimer = null;
    }
    introTypedText.textContent = fullText;
    introTypedText.classList.remove("typing");
    introTapHint.classList.add("hidden");
    introActionRow.classList.remove("hidden");
  }

  function startIntroTypewriter() {
    const fullText =
      cfg.introMessage ||
      "I know you don't really know me yet, and I even tried to hold back these efforts—but my heart simply wouldn't let me. If you're comfortable with it, maybe we can just start as friends. Everything I'm doing comes from a place of quiet hope and endless love for you. 🤍";
    const chars = Array.from(fullText);
    const speed = Number(cfg.introTypingSpeedMs) > 0 ? Number(cfg.introTypingSpeedMs) : 38;

    let idx = 0;
    introTypedText.textContent = "";
    introTypedText.classList.add("typing");

    const step = () => {
      if (typingDone) return;
      if (idx < chars.length) {
        introTypedText.textContent += chars[idx];
        const ch = chars[idx];
        idx += 1;
        const pause = ch === "." || ch === "—" ? speed * 4 : ch === "," ? speed * 2 : speed;
        typingTimer = setTimeout(step, pause);
      } else {
        finishTyping(fullText);
      }
    };

    step();

    screenIntro.addEventListener("click", (e) => {
      if (e.target.closest("button")) return;
      finishTyping(fullText);
    });
  }

  btnToQuestion.addEventListener("click", () => {
    showScreen(screenQuestion);
  });

  // ============================================================
  // STAGE 3: Question & Playful "Yes"-Nudge Mechanics
  // ============================================================
  let noClickCount = 0;
  let dodgeMode = false;
  let dodgeCount = 0;
  let noConvertedToYes = false;
  let lastDodgeAt = 0;

  function showReaction(emoji, text, isPlayful = false) {
    sadEmoji.textContent = emoji;
    sadMessage.textContent = text;
    sadReaction.classList.toggle("playful", isPlayful);
    sadReaction.classList.remove("hidden");

    sadReaction.style.animation = "none";
    void sadReaction.offsetWidth;
    sadReaction.style.animation = "";
  }

  function growYesButton(step) {
    const capped = Math.min(step, 4);
    btnYes.style.fontSize = `${(1.06 + capped * 0.085).toFixed(2)}rem`;
    btnYes.style.padding = `${14 + capped * 2.5}px ${30 + capped * 5}px`;
  }

  function convertNoButtonToYes() {
    noConvertedToYes = true;
    dodgeMode = false;

    btnNo.classList.remove("is-dodging", "btn-no");
    btnNo.classList.add("btn-yes", "btn-shimmer");
    btnNo.style.left = "";
    btnNo.style.top = "";
    btnNo.textContent = cfg.convertedYesText || "Fine... Yes! 🥰";

    showReaction(
      "🥰",
      cfg.convertedYesMessage || "Hehe, even the button knows we're meant to smile together 🥰",
      true
    );
    launchBurst(["💖", "🥰", "✨", "💕"], 18, 50, 62, 160);
  }

  function performDodge() {
    if (!dodgeMode || noConvertedToYes) return;
    const now = Date.now();
    if (now - lastDodgeAt < 180) return;
    lastDodgeAt = now;

    dodgeCount += 1;
    questionArena.classList.add("dodge-active");

    const initialArenaRect = questionArena.getBoundingClientRect();
    const initialBtnRect = btnNo.getBoundingClientRect();

    if (!btnNo.classList.contains("is-dodging")) {
      btnNo.style.left = `${initialBtnRect.left - initialArenaRect.left}px`;
      btnNo.style.top = `${initialBtnRect.top - initialArenaRect.top}px`;
      btnNo.classList.add("is-dodging");
      void btnNo.offsetWidth;
    }

    const arenaRect = questionArena.getBoundingClientRect();
    const arenaWidth = arenaRect.width;
    const arenaHeight = Math.max(arenaRect.height, 170);
    const btnRect = btnNo.getBoundingClientRect();
    const yesRect = btnYes.getBoundingClientRect();

    const pad = 10;
    const maxX = Math.max(pad, arenaWidth - btnRect.width - pad);
    const maxY = Math.max(pad, arenaHeight - btnRect.height - pad);

    // Pick a playful new spot inside the arena that avoids overlapping btnYes
    let bestX = pad;
    let bestY = pad;
    let bestScore = -1;

    const currentX = parseFloat(btnNo.style.left) || arenaWidth * 0.6;
    const currentY = parseFloat(btnNo.style.top) || arenaHeight * 0.5;
    const yesCenterX = yesRect.left - arenaRect.left + yesRect.width / 2;
    const yesCenterY = yesRect.top - arenaRect.top + yesRect.height / 2;

    for (let attempt = 0; attempt < 16; attempt++) {
      const candX = pad + Math.random() * Math.max(1, maxX - pad);
      const candY = pad + Math.random() * Math.max(1, maxY - pad);

      const candCenterX = candX + btnRect.width / 2;
      const candCenterY = candY + btnRect.height / 2;

      const distFromCurrent = Math.hypot(candX - currentX, candY - currentY);
      const distFromYes = Math.hypot(candCenterX - yesCenterX, candCenterY - yesCenterY);
      const overlapsYes =
        candX < yesRect.right - arenaRect.left + 8 &&
        candX + btnRect.width > yesRect.left - arenaRect.left - 8 &&
        candY < yesRect.bottom - arenaRect.top + 8 &&
        candY + btnRect.height > yesRect.top - arenaRect.top - 8;

      const score = (overlapsYes ? -1000 : 0) + distFromCurrent + distFromYes * 0.5;
      if (score > bestScore) {
        bestScore = score;
        bestX = candX;
        bestY = candY;
      }
    }

    btnNo.style.left = `${bestX}px`;
    btnNo.style.top = `${bestY}px`;

    const dodgeMsgs =
      Array.isArray(cfg.dodgeMessages) && cfg.dodgeMessages.length
        ? cfg.dodgeMessages
        : [
            { emoji: "😜", message: "Too slow! 😜" },
            { emoji: "💕", message: "Wrong way! 💕" },
            { emoji: "🦋", message: "Can't catch me! 🦋" }
          ];
    const picked = dodgeMsgs[(dodgeCount - 1) % dodgeMsgs.length];
    showReaction(picked.emoji, picked.message, true);

    if (dodgeCount >= 4) {
      setTimeout(() => {
        if (!noConvertedToYes) {
          convertNoButtonToYes();
        }
      }, 320);
    }
  }

  btnNo.addEventListener("pointerenter", (e) => {
    if (e.pointerType === "touch") return;
    if (dodgeMode && !noConvertedToYes) {
      performDodge();
    }
  });

  btnNo.addEventListener("click", (e) => {
    if (noConvertedToYes) {
      acceptProposal();
      return;
    }

    if (dodgeMode) {
      e.preventDefault();
      performDodge();
      return;
    }

    const responses =
      Array.isArray(cfg.noResponses) && cfg.noResponses.length
        ? cfg.noResponses
        : [
            { emoji: "🥺", message: "Please? Just one small chance, Jovina..." },
            { emoji: "😢", message: "Even starting as friends would mean the world to me..." },
            { emoji: "🥹", message: "Are you really sure? My heart is still hoping for you..." }
          ];

    const current = responses[Math.min(noClickCount, responses.length - 1)];
    noClickCount += 1;

    // Shift to soft sad theme & sad plushie expression
    document.body.classList.remove("mood-love");
    document.body.classList.add("mood-sad");

    showReaction(current.emoji, current.message, false);
    growYesButton(noClickCount);
    startFloatingDecorations(["💧", "🥺", "💔", "😢"], 800);
    music.playMood("sad");

    // After 3 pleading clicks, activate playful dodging on hover/tap
    if (noClickCount >= 3) {
      dodgeMode = true;
    }
  });

  // ============================================================
  // STAGE 4 & 5: Celebration & Interactive Keepsake
  // ============================================================
  function acceptProposal() {
    document.body.classList.remove("mood-sad");
    document.body.classList.add("mood-love");

    music.playMood("happy");

    const loveBurstSymbols = [
      "🥰",
      "😍",
      "💖",
      "💕",
      "💘",
      "🫶",
      "✨",
      "🌹",
      ...(Array.isArray(cfg.yesEmojis) ? cfg.yesEmojis : [])
    ];
    launchBurst(loveBurstSymbols, 38, 50, 50, 250);
    startFloatingDecorations(["❤️", "💖", "💕", "💘", "🥰", "🫶", "✨", "🌹"], 340);

    showScreen(screenYes);
  }

  btnYes.addEventListener("click", acceptProposal);

  btnToLetter.addEventListener("click", () => {
    launchBurst(["💌", "💖", "❤️", "💕", "✨", "🌹"], 24, 50, 50, 200);
    showScreen(screenLetter);
  });

  btnBackCelebration.addEventListener("click", () => {
    showScreen(screenYes);
  });

  btnShowerHearts.addEventListener("click", () => {
    showerHearts();
  });

  btnCopyReply.addEventListener("click", async () => {
    const reply =
      cfg.replyToCopy || "Yes! 💖 I'd love to start as friends and see where this goes 🤍✨";
    const successMsg = cfg.copyToastText || "Copied! Paste & send your sweet reply 💌";

    let copied = false;
    if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
      try {
        await navigator.clipboard.writeText(reply);
        copied = true;
      } catch (_) {
        copied = false;
      }
    }

    if (!copied) {
      try {
        const ta = document.createElement("textarea");
        ta.value = reply;
        ta.setAttribute("readonly", "");
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        copied = document.execCommand("copy");
        ta.remove();
      } catch (_) {
        copied = false;
      }
    }

    if (copied) {
      showToast(successMsg);
      launchBurst(["💌", "💖", "✨", "🫶"], 16, 50, 78, 130);
    } else {
      showToast(`Copy this reply: ${reply}`);
    }
  });

  musicToggle.addEventListener("click", () => {
    music.toggleMute();
  });

  // ============================================================
  // Initialize
  // ============================================================
  initContent();
  startFloatingDecorations(["💖", "🌸", "✨", "🤍", "🩷"], 620);
})();
