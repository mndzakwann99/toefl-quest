// Web Audio API Sound Effects & Web Speech API Manager

window.SoundFX = (() => {
  let ctx = null;
  let muted = false;

  function getCtx() {
    if (!ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) ctx = new AudioCtx();
    }
    if (ctx && ctx.state === "suspended") {
      ctx.resume().catch(() => {});
    }
    return ctx;
  }

  function playTone(freq, duration, type = "sine", gainVal = 0.12, delay = 0) {
    if (muted) return;
    const audioCtx = getCtx();
    if (!audioCtx) return;

    const now = audioCtx.currentTime + delay;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(gainVal, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start(now);
    osc.stop(now + duration);
  }

  return {
    setMuted(val) { muted = !!val; },
    isMuted() { return muted; },
    correct() {
      playTone(523.25, 0.12, "triangle", 0.14, 0);
      playTone(659.25, 0.18, "triangle", 0.14, 0.09);
    },
    wrong() {
      playTone(220, 0.18, "sawtooth", 0.08, 0);
      playTone(175, 0.24, "sawtooth", 0.08, 0.12);
    },
    levelUp() {
      playTone(523.25, 0.12, "triangle", 0.14, 0);
      playTone(659.25, 0.12, "triangle", 0.14, 0.1);
      playTone(783.99, 0.12, "triangle", 0.14, 0.2);
      playTone(1046.5, 0.3, "triangle", 0.16, 0.3);
    },
    click() {
      playTone(440, 0.05, "sine", 0.05, 0);
    }
  };
})();

window.SpeechManager = (() => {
  let active = false;

  function isSupported() {
    return "speechSynthesis" in window && typeof SpeechSynthesisUtterance !== "undefined";
  }

  function stop() {
    active = false;
    if (isSupported()) {
      window.speechSynthesis.cancel();
    }
  }

  function playDialogue(lines, rate = 1.0, onStateChange = () => {}) {
    if (!isSupported()) {
      onStateChange("unsupported");
      return;
    }
    stop();
    active = true;
    onStateChange("playing");

    const voices = window.speechSynthesis.getVoices();
    const enVoices = voices.filter((v) => v.lang && v.lang.toLowerCase().startsWith("en"));

    let idx = 0;
    function speakNext() {
      if (!active || idx >= lines.length) {
        active = false;
        onStateChange("ended");
        return;
      }
      const line = lines[idx];
      const utter = new SpeechSynthesisUtterance(line.text);
      utter.lang = "en-US";
      utter.rate = rate;
      utter.pitch = line.voicePitch || 1.0;

      if (enVoices.length > 0) {
        utter.voice = enVoices[idx % enVoices.length];
      }

      utter.onend = () => {
        idx += 1;
        speakNext();
      };
      utter.onerror = () => {
        active = false;
        onStateChange("ended");
      };
      window.speechSynthesis.speak(utter);
    }

    speakNext();
  }

  return {
    isSupported,
    stop,
    playDialogue
  };
})();
