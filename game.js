(() => {
  "use strict";

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const clamp = (value, min, max) => Math.min(Math.max(value, min), max);
  const bn = (value) => String(value).replace(/\d/g, (digit) => "০১২৩৪৫৬৭৮৯"[digit]);

  const ui = {
    bootLoader: $("#bootLoader"),
    loadingText: $("#loadingText"),
    loadingBar: $("#loadingBar"),
    loadingPercent: $("#loadingPercent"),
    playfield: $("#playfield"),
    mainButton: $("#mainButton"),
    buttonHome: $("#buttonHome"),
    buttonLabel: $("#buttonLabel"),
    speechBubble: $("#speechBubble"),
    chapterCard: $("#chapterCard"),
    chapterNumber: $("#chapterNumber"),
    chapterName: $("#chapterName"),
    clickCount: $("#clickCount"),
    missCount: $("#missCount"),
    thinkCount: $("#thinkCount"),
    moodCard: $("#moodCard"),
    moodLabel: $("#moodLabel"),
    moodSegments: $$(".mood-track i"),
    conscienceCard: $("#conscienceCard"),
    conscienceText: $("#conscienceText"),
    conscienceState: $("#conscienceState"),
    dailyChallenge: $("#dailyChallenge"),
    dailyIcon: $("#dailyIcon"),
    dailyTitle: $("#dailyTitle"),
    dailyText: $("#dailyText"),
    dailyProgressBar: $("#dailyProgressBar"),
    dailyProgress: $("#dailyProgress"),
    cabinetButton: $("#cabinetButton"),
    achievementCount: $("#achievementCount"),
    friendChallengeButton: $("#friendChallengeButton"),
    challengeCode: $("#challengeCode"),
    calmModeButton: $("#calmModeButton"),
    calmModeText: $("#calmModeText"),
    installButton: $("#installButton"),
    scanner: $("#scanner"),
    scanBar: $("#scanBar"),
    scanPercent: $("#scanPercent"),
    scanText: $("#scanText"),
    decoyLayer: $("#decoyLayer"),
    particleLayer: $("#particleLayer"),
    ghostButton: $("#ghostButton"),
    pointerNudge: $("#pointerNudge"),
    undoBait: $("#undoBait"),
    undoTitle: $("#undoTitle"),
    undoHint: $("#undoHint"),
    fingerAlibi: $("#fingerAlibi"),
    alibiText: $("#alibiText"),
    heckler: $("#heckler"),
    hecklerIcon: $("#hecklerIcon"),
    hecklerName: $("#hecklerName"),
    hecklerText: $("#hecklerText"),
    fakeAlert: $("#fakeAlert"),
    alertKicker: $("#alertKicker"),
    alertText: $("#alertText"),
    alertIcon: $("#alertIcon"),
    alertClose: $("#alertClose"),
    toast: $("#toast"),
    achievement: $("#achievement"),
    achievementIcon: $("#achievementIcon"),
    achievementTitle: $("#achievementTitle"),
    achievementText: $("#achievementText"),
    joyLayer: $("#joyLayer"),
    crackOverlay: $("#crackOverlay"),
    motionToggle: $("#motionToggle"),
    motionText: $("#motionText"),
    hapticToggle: $("#hapticToggle"),
    hapticText: $("#hapticText"),
    motionInvite: $("#motionInvite"),
    enableMotion: $("#enableMotion"),
    dismissMotion: $("#dismissMotion"),
    soundToggle: $("#soundToggle"),
    soundText: $("#soundText"),
    reportOverlay: $("#reportOverlay"),
    reportCard: $("#reportCard"),
    reportSerial: $("#reportSerial"),
    endingIcon: $("#endingIcon"),
    endingName: $("#endingName"),
    endingText: $("#endingText"),
    personalityBlock: $(".personality-block"),
    personalityTitle: $("#personalityTitle"),
    personalityRoast: $("#personalityRoast"),
    curiosityValue: $("#curiosityValue"),
    patienceValue: $("#patienceValue"),
    impulseValue: $("#impulseValue"),
    excuseValue: $("#excuseValue"),
    curiosityBar: $("#curiosityBar"),
    patienceBar: $("#patienceBar"),
    impulseBar: $("#impulseBar"),
    excuseBar: $("#excuseBar"),
    finalClicks: $("#finalClicks"),
    finalMisses: $("#finalMisses"),
    finalHesitations: $("#finalHesitations"),
    finalShakes: $("#finalShakes"),
    recordCompare: $("#recordCompare"),
    reportVerdict: $("#reportVerdict"),
    prescriptionText: $("#prescriptionText"),
    extraRoastButton: $("#extraRoastButton"),
    replayButton: $("#replayButton"),
    copyButton: $("#copyButton"),
    downloadReportButton: $("#downloadReportButton"),
    shareReportButton: $("#shareReportButton"),
    cabinetOverlay: $("#cabinetOverlay"),
    cabinetBackdrop: $("#cabinetBackdrop"),
    cabinetClose: $("#cabinetClose"),
    cabinetGrid: $("#cabinetGrid"),
    cabinetProgress: $("#cabinetProgress")
  };

  const chapters = {
    1: { number: "০১", name: "উল্টো মনস্তত্ত্ব" },
    2: { number: "০২", name: "পালানো ও গ্যাসলাইটিং" },
    3: { number: "০৩", name: "ভুয়া বৈজ্ঞানিক নাটক" },
    4: { number: "০৪", name: "আচরণ ধরে ফেলেছি" },
    5: { number: "০৫", name: "সন্দেহজনক শান্তি" },
    6: { number: "০৬", name: "চাপ-নিস-না রিপোর্ট" }
  };

  const missLines = [
    "ওখানে কিছুই ছিল না। তবু চাপ দিলেন। বাহ।",
    "বাতাসকে চাপ দিয়ে লাভ নেই, সে আগেই চাপে আছে।",
    "নিশানা এমন হলে মশারাও আপনাকে ভয় পাবে না।",
    "বাটন একদিকে, আপনার আত্মবিশ্বাস আরেকদিকে।",
    "এটাও কি ‘ইচ্ছা করে’ মিস? অবশ্যই, অবশ্যই।"
  ];

  const decoyTexts = [
    "আমি নকল!",
    "ভুল জায়গায় টিপলি!",
    "ধরতে পারলে ধরো",
    "আমার কোনো দায় নেই",
    "আসলটা ওইদিকে →",
    "না, এইদিকেও না",
    "টিপে লাভ কী?",
    "বাটন সেজে বসে আছি"
  ];

  const alibis = [
    "আমি নির্দোষ। এখনো।",
    "স্ক্রিনটাই হঠাৎ হাতের নিচে এসেছিল।",
    "প্রথমটা গুনেছে কি না, শুধু সেটাই দেখলাম।",
    "তিনবার না চাপলে গবেষণা অসম্পূর্ণ থাকে।",
    "বাটনই আমার দিকে দৌড়ে এসেছিল।",
    "আমি পালাইনি—ওইটা চাপা পড়েছে।",
    "স্ক্রিন কাত ছিল, আঙুল একদম সোজা।",
    "স্ক্যানটা বাটনই শুরু করেছে, আমি না।",
    "ওর আত্মসম্মান এত নরম জানতাম না।",
    "ধৈর্য চার্জে দিয়েছি; রসিদ পরে দেব।",
    "আসল-নকল সবারই সমান চাপ পাওয়ার অধিকার আছে।",
    "এটা ব্যক্তিগত না—আঙুলের পেশাগত দায়িত্ব।",
    "প্রমাণ আছে, কিন্তু প্রমাণটাই একটু ফেটে গেছে।",
    "আমি শান্ত; বাটনটাই অতিরিক্ত ভদ্র হচ্ছে।",
    "শেষবার কথাটা বাটন বলেছে, আমি না।",
    "রিপোর্ট না এলে এত চাপ সব বৃথা যেত!"
  ];

  const impactWords = ["টুপ!", "ধপ!", "উফ্!", "আবার?!", "ইশ্!", "ঠুস্!", "ও মা!", "এই যে!"];

  const bonusRoasts = [
    "আপনার আত্মনিয়ন্ত্রণ ওয়াইফাই সিগন্যালের মতো—আইকন আছে, কাজ নেই।",
    "আপনি নিষেধ মানেন। শুধু উল্টো দিক থেকে পড়েন।",
    "আপনার আঙুল স্বাধীনচেতা; মালিকের কথা শোনাকে সে ঔপনিবেশিকতা ভাবে।",
    "ধৈর্য ছিল, তবে সে অন্য ট্যাবে লগইন করেছিল।",
    "আপনার প্ল্যান পরিষ্কার: আগে চাপি, পরে নৈতিকতা আপডেট করি।",
    "কৌতূহল এমন যে ‘বিপদ’ লেখা দরজায়ও আগে নক করে জিজ্ঞেস করবেন—ভেতরে কে?",
    "বাটনকে হারাতে এসে আপনি নিজের আঙুলের কাছেই নির্বাচনে হেরেছেন।",
    "নিজেকে আটকাতে পারেননি, কিন্তু রিপোর্টটা কপি করবেন—অগ্রাধিকার একদম পরিষ্কার।"
  ];

  const loadingSteps = [
    [0, "আত্মনিয়ন্ত্রণ খোঁজা হচ্ছে…"],
    [18, "আপনার ধৈর্যের ফাইল খোলা হচ্ছে…"],
    [35, "ফাইল খালি। টর্চ জ্বালিয়ে আবার খুঁজছি…"],
    [52, "বাটনের নাটক হালকা আঁচে গরম হচ্ছে…"],
    [69, "আঙুলের অজুহাত আগে থেকেই প্রস্তুত…"],
    [84, "বিবেক সংযোগ দিতে অস্বীকার করেছে…"],
    [96, "শেষবার বলছি—লোডিং বারেও চাপিস না!"],
    [100, "সব প্রস্তুত। এখন কিছুতেই চাপিস না ভাই!"]
  ];

  const shakeDialogues = [
    "ভাই! ফোন ঝাঁকাচ্ছিস কেন? আমি কি শরবত?",
    "আস্তে! আমার ভেতরে ব্যাটারি নেই—ভয় আছে!",
    "এভাবে নাড়লে নেটওয়ার্ক না, আমার আত্মা চলে যাবে!",
    "ফোনটা রাখ! ভূমিকম্প বিভাগ আমাকে কল দিচ্ছে!",
    "বাটন চাপতে বলিনি—জিমে ভর্তি করেছিস নাকি?",
    "আরেকবার ঝাঁকালেই আমি বমির ইমোজি পাঠাব!",
    "ভাই, আমি বাটন। তোর প্রোটিন শেক না!"
  ];

  const achievementDefinitions = [
    { id: "promise", icon: "🏅", title: "প্রতিশ্রুতি ভঙ্গ—ব্রোঞ্জ", text: "‘চাপ দেব না’ কথাটি তিন ক্লিক টিকেছে।" },
    { id: "scan", icon: "🔬", title: "নিজেকে স্ক্যান করালেন", text: "ফল জানা ছিল, যন্ত্রটাকে শুধু ব্যস্ত রাখা হলো।" },
    { id: "decoy", icon: "🎭", title: "নকলকেও সমান সুযোগ", text: "আসলের পাশাপাশি নকল বাটনও চাপ পেয়েছে।" },
    { id: "self-control-call", icon: "📞", title: "আত্মনিয়ন্ত্রণ কল করেছিল", text: "আঙুল গুরুত্বপূর্ণ কাজে ব্যস্ত থাকায় ফোন ধরা হয়নি।" },
    { id: "final", icon: "🏆", title: "আত্মনিয়ন্ত্রণের সাবেক মালিক", text: "পনেরোটি চাপের পর মালিকানা বাতিল হয়েছে।" },
    { id: "miss-hat-trick", icon: "🎯", title: "বাতাসে চাপ—হ্যাটট্রিক", text: "বাটন নয়, পাশের নিরীহ জায়গাগুলো চাপ খেয়েছে।" },
    { id: "thinking-overtime", icon: "🧠", title: "চিন্তার ওভারটাইম", text: "ছোট সিদ্ধান্তের জন্য আন্তর্জাতিক সভা হয়েছে।" },
    { id: "undo", icon: "↶", title: "ইতিহাস মুছতে চাইলেন", text: "অতীত বদলায়নি, আবেদনটি অবশ্য সংরক্ষিত।" },
    { id: "human-earthquake", icon: "🌪️", title: "পকেট-সাইজ মানব ভূমিকম্প", text: "ফোন, বাটন ও বিবেক একসঙ্গে নড়েছে।" },
    { id: "tilt-master", icon: "🌀", title: "মাধ্যাকর্ষণের মামা", text: "ফোন কাত করে বাটনকে মার্বেল বানিয়েছেন।" },
    { id: "daily-hero", icon: "☀", title: "আজকের ফাঁদ জয়", text: "দৈনিক চ্যালেঞ্জ শেষ—কাল নতুন লজ্জা অপেক্ষা করবে।" },
    { id: "secret-friend", icon: "🪤", title: "বন্ধুত্বপূর্ণ ষড়যন্ত্রকারী", text: "বন্ধুর কাছে একই ফাঁদ পাঠানো হয়েছে।" }
  ];

  const dailyChallenges = [
    { id: "slow", icon: "🐢", title: "ধীরে ভাই, ধীরে", text: "কোনো একটি চাপের আগে অন্তত ৩ সেকেন্ড থামুন।", metric: "slowClicks", target: 1 },
    { id: "accurate", icon: "🎯", title: "নিশানা আগে, আত্মবিশ্বাস পরে", text: "পনেরো চাপ শেষ করুন, কিন্তু সর্বোচ্চ ২ বার মিস করুন।", metric: "accurateFinish", target: 15 },
    { id: "shake", icon: "〰", title: "পকেট ভূমিকম্প", text: "ফোন অন্তত ৩ বার ঝাঁকান। আলতো—বাটনের কোমর দুর্বল।", metric: "phoneShakes", target: 3 },
    { id: "decoy", icon: "🎭", title: "নকলের প্রতি মায়া", text: "অন্তত ২টি নকল বাটন চাপুন।", metric: "decoyClicks", target: 2 },
    { id: "rage", icon: "⚡", title: "টার্বো আঙুল", text: "দ্রুত চাপ দিয়ে রাগী ক্লিক ৪-এ নিন।", metric: "rapidClicks", target: 4 },
    { id: "tilt", icon: "🌀", title: "ফোনটা থালা নয়", text: "ফোন কাত করে বাটনকে ৪ বার গড়ান।", metric: "tiltMoves", target: 4 },
    { id: "think", icon: "💭", title: "ভাবনার বিরিয়ানি", text: "খেলার মাঝে অন্তত ২ বার দীর্ঘ চিন্তায় ডুবে যান।", metric: "hesitations", target: 2 }
  ];

  const storage = {
    get(key, fallback = null) {
      try {
        const value = window.localStorage.getItem(key);
        return value === null ? fallback : JSON.parse(value);
      } catch (_) {
        return fallback;
      }
    },
    set(key, value) {
      try {
        window.localStorage.setItem(key, JSON.stringify(value));
      } catch (_) {
        // ব্যক্তিগত মোডে স্টোরেজ না থাকলেও খেলাটি চলবে।
      }
    }
  };

  function hashString(value) {
    let hash = 2166136261;
    for (let index = 0; index < value.length; index += 1) {
      hash ^= value.charCodeAt(index);
      hash = Math.imul(hash, 16777619);
    }
    return hash >>> 0;
  }

  function createChallengeSeed() {
    const fromUrl = new URLSearchParams(window.location.search).get("c");
    if (fromUrl) return fromUrl.toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 8) || "BHAI42";
    return ((Date.now() ^ Math.floor(Math.random() * 0xffffff)) >>> 0).toString(36).toUpperCase().slice(-6).padStart(6, "0");
  }

  const initialSeed = createChallengeSeed();
  const friendSeedFromUrl = new URLSearchParams(window.location.search).has("c");

  const state = {
    clicks: 0,
    misses: 0,
    hesitations: 0,
    rapidClicks: 0,
    rageBursts: 0,
    decoyClicks: 0,
    tiltMoves: 0,
    slowClicks: 0,
    stage: 1,
    startedAt: Date.now(),
    lastActionAt: Date.now(),
    lastHesitationAt: 0,
    lastClickAt: 0,
    lastRageAlertAt: 0,
    recentClicks: [],
    dodgeCount: 0,
    lastDodgeAt: 0,
    undoAttempts: 0,
    roastIndex: -1,
    hiddenAt: 0,
    phoneShakes: 0,
    lastShakeAt: 0,
    lastMotion: null,
    motionOriginalLabel: null,
    motionEnabled: false,
    motionListening: false,
    orientationListening: false,
    orientationBaseline: null,
    lastTiltAt: 0,
    lastTiltCalloutAt: 0,
    booted: false,
    achievements: new Set(),
    unlockedAchievements: new Set(storage.get("চাপ-অর্জন", [])),
    soundEnabled: true,
    hapticsEnabled: storage.get("চাপ-কম্পন", true),
    calmMode: storage.get("চাপ-শান্ত-মোড", false),
    seed: initialSeed,
    rngState: hashString(initialSeed),
    fxRngState: hashString(`${initialSeed}-দৃশ্য`),
    runPath: [],
    ghostPath: storage.get("চাপ-ভূত-পথ", []),
    previousReport: storage.get("চাপ-শেষ-রিপোর্ট", null),
    dailyChallenge: null,
    dailyCompleted: false,
    playerType: "কৌতূহলী ভাই",
    directorScores: { rage: 0, thinker: 0, explorer: 0, earthquake: 0 },
    deferredInstall: null,
    ended: false,
    report: null
  };

  function seededRandom() {
    state.rngState = (state.rngState + 0x6D2B79F5) >>> 0;
    let value = state.rngState;
    value = Math.imul(value ^ (value >>> 15), value | 1);
    value ^= value + Math.imul(value ^ (value >>> 7), value | 61);
    return ((value ^ (value >>> 14)) >>> 0) / 4294967296;
  }

  function visualRandom() {
    state.fxRngState = (state.fxRngState + 0x6D2B79F5) >>> 0;
    let value = state.fxRngState;
    value = Math.imul(value ^ (value >>> 15), value | 1);
    value ^= value + Math.imul(value ^ (value >>> 7), value | 61);
    return ((value ^ (value >>> 14)) >>> 0) / 4294967296;
  }

  const timers = new Set();
  let toastTimer = 0;
  let alertTimer = 0;
  let achievementTimer = 0;
  let hecklerTimer = 0;
  let scanTimer = 0;

  function later(callback, delay) {
    const timer = window.setTimeout(() => {
      timers.delete(timer);
      callback();
    }, delay);
    timers.add(timer);
    return timer;
  }

  function clearGameTimers() {
    timers.forEach((timer) => window.clearTimeout(timer));
    timers.clear();
    window.clearTimeout(toastTimer);
    window.clearTimeout(alertTimer);
    window.clearTimeout(achievementTimer);
    window.clearTimeout(hecklerTimer);
    window.clearInterval(scanTimer);
  }

  class ComicAudio {
    constructor() {
      this.context = null;
    }

    ensure() {
      if (!state.soundEnabled) return null;
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (!AudioContext) return null;
      if (!this.context) this.context = new AudioContext();
      if (this.context.state === "suspended") this.context.resume();
      return this.context;
    }

    tone({ frequency = 220, endFrequency = frequency, duration = .16, type = "sine", volume = .08, when = 0 }) {
      const context = this.ensure();
      if (!context) return;
      const start = context.currentTime + when;
      const oscillator = context.createOscillator();
      const gain = context.createGain();
      oscillator.type = type;
      oscillator.frequency.setValueAtTime(frequency, start);
      oscillator.frequency.exponentialRampToValueAtTime(Math.max(20, endFrequency), start + duration);
      gain.gain.setValueAtTime(.0001, start);
      gain.gain.exponentialRampToValueAtTime(volume, start + .015);
      gain.gain.exponentialRampToValueAtTime(.0001, start + duration);
      oscillator.connect(gain).connect(context.destination);
      oscillator.start(start);
      oscillator.stop(start + duration + .02);
    }

    boing() {
      this.tone({ frequency: 155, endFrequency: 390, duration: .14, type: "sine", volume: .11 });
      this.tone({ frequency: 420, endFrequency: 175, duration: .32, type: "triangle", volume: .055, when: .08 });
    }

    squeak() {
      this.tone({ frequency: 760, endFrequency: 1260, duration: .09, type: "square", volume: .035 });
      this.tone({ frequency: 1250, endFrequency: 580, duration: .12, type: "triangle", volume: .045, when: .08 });
    }

    pop() {
      this.tone({ frequency: 320, endFrequency: 95, duration: .11, type: "sine", volume: .1 });
    }

    chime() {
      [0, .09, .18].forEach((when, index) => {
        this.tone({ frequency: [523, 659, 784][index], endFrequency: [528, 664, 790][index], duration: .55, type: "sine", volume: .045, when });
      });
    }

    giggle() {
      [0, .07, .14, .24].forEach((when, index) => {
        this.tone({
          frequency: [540, 720, 610, 840][index],
          endFrequency: [680, 880, 760, 980][index],
          duration: .11,
          type: "triangle",
          volume: .035,
          when
        });
      });
    }

    fanfare() {
      [0, .1, .2, .3].forEach((when, index) => {
        this.tone({ frequency: [392, 523, 659, 784][index], endFrequency: [398, 529, 665, 790][index], duration: .42, type: "triangle", volume: .045, when });
      });
    }

    warning() {
      this.tone({ frequency: 190, endFrequency: 185, duration: .13, type: "sawtooth", volume: .045 });
      this.tone({ frequency: 150, endFrequency: 145, duration: .17, type: "sawtooth", volume: .045, when: .17 });
    }

    crack() {
      const context = this.ensure();
      if (!context) return;
      const length = Math.floor(context.sampleRate * .19);
      const buffer = context.createBuffer(1, length, context.sampleRate);
      const channel = buffer.getChannelData(0);
      for (let i = 0; i < length; i += 1) {
        channel[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / length, 4);
      }
      const source = context.createBufferSource();
      const gain = context.createGain();
      const filter = context.createBiquadFilter();
      filter.type = "highpass";
      filter.frequency.value = 800;
      gain.gain.value = .16;
      source.buffer = buffer;
      source.connect(filter).connect(gain).connect(context.destination);
      source.start();
      this.tone({ frequency: 92, endFrequency: 42, duration: .42, type: "sine", volume: .12 });
    }
  }

  const audio = new ComicAudio();

  function vibrate(pattern) {
    if (!state.hapticsEnabled || state.calmMode || typeof navigator.vibrate !== "function") return;
    navigator.vibrate(pattern);
  }

  function updateHapticToggle() {
    const supported = typeof navigator.vibrate === "function";
    if (!supported) state.hapticsEnabled = false;
    ui.hapticToggle.classList.toggle("off", !state.hapticsEnabled || !supported);
    ui.hapticToggle.setAttribute("aria-pressed", String(state.hapticsEnabled && supported));
    ui.hapticToggle.setAttribute("aria-label", supported ? (state.hapticsEnabled ? "কম্পন বন্ধ করুন" : "কম্পন চালু করুন") : "এই ডিভাইসে কম্পন নেই");
    ui.hapticText.textContent = supported ? (state.hapticsEnabled ? "কম্পন চালু" : "কম্পন বন্ধ") : "কম্পন নেই";
  }

  function toggleHaptics() {
    if (typeof navigator.vibrate !== "function") {
      showToast("এই ডিভাইস কম্পন করতে রাজি নয়। সম্ভবত খুব ভদ্র পরিবারে বড় হয়েছে।", 3000);
      return;
    }
    state.hapticsEnabled = !state.hapticsEnabled;
    storage.set("চাপ-কম্পন", state.hapticsEnabled);
    updateHapticToggle();
    if (state.hapticsEnabled) {
      navigator.vibrate([35, 35, 55]);
      showToast("কম্পন চালু। ফোন এখন নাটকে শারীরিকভাবে অংশ নেবে।");
    } else {
      navigator.vibrate(0);
      showToast("কম্পন বন্ধ। ফোনটি শান্তির নোবেল চাইছে।");
    }
  }

  function applyCalmMode() {
    document.body.classList.toggle("calm-mode", state.calmMode);
    ui.calmModeButton.classList.toggle("active", state.calmMode);
    ui.calmModeButton.setAttribute("aria-pressed", String(state.calmMode));
    ui.calmModeText.textContent = state.calmMode ? "কম নড়াচড়া চলছে" : "অ্যানিমেশন স্বাভাবিক";
  }

  function toggleCalmMode() {
    state.calmMode = !state.calmMode;
    storage.set("চাপ-শান্ত-মোড", state.calmMode);
    applyCalmMode();
    showToast(state.calmMode ? "শান্ত মোড চালু। নাটক থাকবে, আসবাবপত্র কম নড়বে।" : "পূর্ণ নাটক ফিরেছে। বাটন আবার কোমর গরম করছে।", 3000);
  }

  function startBootSequence() {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const duration = reducedMotion ? 450 : 2550;
    let startedAt = 0;
    let lastText = "";

    function drawFrame(timestamp) {
      if (!startedAt) startedAt = timestamp;
      const elapsed = timestamp - startedAt;
      const ratio = Math.min(1, elapsed / duration);
      const eased = 1 - Math.pow(1 - ratio, 1.45);
      const progress = Math.min(100, Math.floor(eased * 100));
      const step = [...loadingSteps].reverse().find(([threshold]) => progress >= threshold) || loadingSteps[0];

      ui.loadingBar.style.width = `${progress}%`;
      ui.loadingPercent.textContent = `${bn(progress)}%`;
      if (step[1] !== lastText) {
        ui.loadingText.textContent = step[1];
        lastText = step[1];
      }

      if (ratio < 1) {
        window.requestAnimationFrame(drawFrame);
        return;
      }

      ui.loadingBar.style.width = "100%";
      ui.loadingPercent.textContent = "১০০%";
      ui.loadingText.textContent = loadingSteps[loadingSteps.length - 1][1];
      window.setTimeout(finishBootSequence, reducedMotion ? 80 : 420);
    }

    window.requestAnimationFrame(drawFrame);
  }

  function finishBootSequence() {
    state.booted = true;
    state.lastActionAt = Date.now();
    ui.bootLoader.classList.add("leaving");
    ui.bootLoader.setAttribute("aria-hidden", "true");
    document.body.classList.remove("is-loading");
    window.setTimeout(maybeShowMotionInvite, 760);
    window.setTimeout(startGhostReplay, 980);
    if (friendSeedFromUrl) {
      window.setTimeout(() => {
        showToast(`বন্ধুর পাঠানো ফাঁদ কোড ${state.seed} চালু। বন্ধুত্ব এখন পরীক্ষাধীন।`, 3800);
        showAchievement("secret-friend", "🪤", "বন্ধুত্বপূর্ণ ষড়যন্ত্রকারী", "বন্ধুর পাঠানো একই ফাঁদে সাহস করে ঢুকেছেন।");
      }, 1250);
    }
  }

  function motionIsSupported() {
    return typeof window.DeviceMotionEvent !== "undefined" || typeof window.DeviceOrientationEvent !== "undefined";
  }

  function hideMotionInvite() {
    ui.motionInvite.classList.remove("show");
    ui.motionInvite.setAttribute("aria-hidden", "true");
  }

  function maybeShowMotionInvite() {
    const likelyPhone = window.matchMedia("(pointer: coarse)").matches || navigator.maxTouchPoints > 0;
    if (!state.motionEnabled && likelyPhone && motionIsSupported()) {
      ui.motionInvite.setAttribute("aria-hidden", "false");
      ui.motionInvite.classList.add("show");
    }
  }

  function updateMotionToggle(enabled) {
    ui.motionToggle.classList.toggle("active", enabled);
    ui.motionToggle.setAttribute("aria-pressed", String(enabled));
    ui.motionToggle.setAttribute("aria-label", enabled ? "ফোন ঝাঁকানো মোড বন্ধ করুন" : "ফোন ঝাঁকানো মোড চালু করুন");
    ui.motionText.textContent = enabled ? "ঝাঁকুনি চালু" : "ঝাঁকুনি বন্ধ";
  }

  async function enableMotionMode() {
    if (!motionIsSupported()) {
      showToast("এই জাদুটা ফোনে কাজ করে ভাই—মনিটর ঝাঁকালে শুধু টেবিল রাগ করবে।", 3200);
      return;
    }

    try {
      let motionGranted = typeof window.DeviceMotionEvent !== "undefined";
      let orientationGranted = typeof window.DeviceOrientationEvent !== "undefined";
      const requests = [];
      const requestTypes = [];

      if (motionGranted && typeof window.DeviceMotionEvent.requestPermission === "function") {
        requests.push(window.DeviceMotionEvent.requestPermission());
        requestTypes.push("motion");
      }
      if (orientationGranted && typeof window.DeviceOrientationEvent.requestPermission === "function") {
        requests.push(window.DeviceOrientationEvent.requestPermission());
        requestTypes.push("orientation");
      }

      if (requests.length) {
        const permissions = await Promise.all(requests);
        permissions.forEach((permission, index) => {
          if (requestTypes[index] === "motion") motionGranted = permission === "granted";
          if (requestTypes[index] === "orientation") orientationGranted = permission === "granted";
        });
      }

      if (!motionGranted && !orientationGranted) {
        hideMotionInvite();
        showToast("অনুমতি না দিলে বাটন শান্তিতে থাকবে। বাটন গোপনে আপনাকে ধন্যবাদ দিয়েছে।", 3400);
        return;
      }

      if (motionGranted && !state.motionListening) {
        window.addEventListener("devicemotion", handleDeviceMotion, { passive: true });
        state.motionListening = true;
      }
      if (orientationGranted && !state.orientationListening) {
        window.addEventListener("deviceorientation", handleDeviceOrientation, { passive: true });
        state.orientationListening = true;
      }
      state.motionEnabled = true;
      state.lastMotion = null;
      state.orientationBaseline = null;
      updateMotionToggle(true);
      hideMotionInvite();
      audio.chime();
      vibrate([25, 35, 45]);
      showToast("মোশন চালু! ফোন কাত করলে বাটন গড়াবে, ঝাঁকালেও অভিযোগ করবে।", 3500);
    } catch (_) {
      hideMotionInvite();
      showToast("মোশন চালু হলো না। ফোনটি সম্ভবত বাটনের পক্ষ নিয়েছে।", 3200);
    }
  }

  function toggleMotionMode() {
    if (!state.motionEnabled) {
      enableMotionMode();
      return;
    }
    state.motionEnabled = false;
    state.lastMotion = null;
    state.orientationBaseline = null;
    ui.buttonHome.classList.remove("tilt-active");
    updateMotionToggle(false);
    showToast("ঝাঁকুনি বন্ধ। বাটন বসে বসে মাথা ঠান্ডা করছে।");
  }

  function handleDeviceMotion(event) {
    if (!state.motionEnabled || !state.booted || state.ended || ui.reportOverlay.classList.contains("show")) return;
    const acceleration = event.accelerationIncludingGravity || event.acceleration;
    if (!acceleration) return;
    const current = {
      x: Number(acceleration.x) || 0,
      y: Number(acceleration.y) || 0,
      z: Number(acceleration.z) || 0
    };
    if (!state.lastMotion) {
      state.lastMotion = current;
      return;
    }

    const deltaX = current.x - state.lastMotion.x;
    const deltaY = current.y - state.lastMotion.y;
    const deltaZ = current.z - state.lastMotion.z;
    const force = Math.hypot(deltaX, deltaY, deltaZ);
    state.lastMotion = current;
    const now = Date.now();
    if (force > 13.5 && now - state.lastShakeAt > 850) {
      handlePhoneShake(force, now);
    }
  }

  function handleDeviceOrientation(event) {
    if (!state.motionEnabled || state.calmMode || !state.booted || state.ended || ui.reportOverlay.classList.contains("show")) return;
    const gamma = Number(event.gamma);
    const beta = Number(event.beta);
    if (!Number.isFinite(gamma) || !Number.isFinite(beta)) return;
    if (!state.orientationBaseline) {
      state.orientationBaseline = { gamma, beta };
      return;
    }

    const now = Date.now();
    if (now - state.lastTiltAt < 90) return;
    state.lastTiltAt = now;
    const relativeGamma = clamp(gamma - state.orientationBaseline.gamma, -45, 45);
    const relativeBeta = clamp(beta - state.orientationBaseline.beta, -38, 38);
    const field = ui.playfield.getBoundingClientRect();
    const button = ui.buttonHome.getBoundingClientRect();
    const maxX = Math.max(30, (field.width - button.width) / 2 - 28);
    const maxY = Math.max(36, field.height * .19);
    const x = (relativeGamma / 45) * maxX;
    const y = 24 + (relativeBeta / 38) * maxY;
    ui.buttonHome.classList.add("tilt-active");
    ui.buttonHome.style.setProperty("--x", `${x.toFixed(0)}px`);
    ui.buttonHome.style.setProperty("--y", `${y.toFixed(0)}px`);
    recordRunPoint("কাত");

    const tiltStrength = Math.hypot(relativeGamma, relativeBeta);
    if (tiltStrength > 14 && now - state.lastTiltCalloutAt > 1800) {
      state.lastTiltCalloutAt = now;
      state.tiltMoves += 1;
      state.lastActionAt = now;
      const tiltLines = [
        "ভাই, ফোনটা থালা না—এত কাত করিস কেন?",
        "আমি বাটন, মার্বেল না! সোজা করে ধর!",
        "পড়ে গেলে স্ক্রিনের চিকিৎসা তুই করাবি তো?",
        "মাধ্যাকর্ষণকে ব্যক্তিগত কাজে ব্যবহার করা হচ্ছে!"
      ];
      say(tiltLines[(state.tiltMoves - 1) % tiltLines.length]);
      setAlibi("ফোন কাত হয়নি—দিগন্তটাই বেঁকে গেছে।");
      vibrate(18);
      updateDailyChallenge();
      updateSmartDirector("tilt");
      if (state.tiltMoves === 4) {
        showAchievement("tilt-master", "🌀", "মাধ্যাকর্ষণের মামা", "ফোন কাত করে বাটনকে একেবারে মার্বেল বানিয়ে ফেললেন।");
      }
    }
  }

  function tossButtonFromMotion(force) {
    const field = ui.playfield.getBoundingClientRect();
    const button = ui.buttonHome.getBoundingClientRect();
    const maxX = Math.max(35, (field.width - button.width) / 2 - 28);
    const power = clamp(force / 24, .55, 1);
    const direction = state.phoneShakes % 2 ? 1 : -1;
    const x = direction * maxX * (.42 + seededRandom() * .4) * power;
    const y = clamp((seededRandom() * 2 - 1) * field.height * .16 * power + 20, -field.height * .15, field.height * .22);
    ui.buttonHome.style.setProperty("--x", `${x.toFixed(0)}px`);
    ui.buttonHome.style.setProperty("--y", `${y.toFixed(0)}px`);
  }

  function handlePhoneShake(force, now = Date.now()) {
    if (state.ended || !state.booted) return;
    state.phoneShakes += 1;
    state.lastShakeAt = now;
    state.lastActionAt = now;
    const clickSnapshot = state.clicks;
    if (!state.motionOriginalLabel) state.motionOriginalLabel = ui.buttonLabel.textContent;

    const buttonRect = ui.mainButton.getBoundingClientRect();
    const centerX = buttonRect.left + buttonRect.width / 2;
    const centerY = buttonRect.top + buttonRect.height / 2;
    setFace("panic");
    if (!state.calmMode) {
      retrigger(ui.mainButton, "phone-tossed", 820);
      tossButtonFromMotion(force);
      shake(state.phoneShakes % 3 === 0);
      burst(centerX, centerY, 10);
      impactWord(centerX, centerY, state.phoneShakes % 2 ? "ও মা!" : "মাথা ঘুরে!");
    }
    setLabel(`মাথা ঘুরছে… ${bn(state.phoneShakes)} বার!`);
    say(shakeDialogues[(state.phoneShakes - 1) % shakeDialogues.length], state.phoneShakes % 3 === 0 ? "yell" : "normal");
    setAlibi("আমি ফোন ঝাঁকাইনি—পৃথিবীটাই একটু নড়ে উঠেছিল।");
    setConscience("ফোনের সঙ্গে বিবেকও মাথা ঘুরে বসে পড়েছে", "typing", "বমি আসছে…");
    audio.squeak();
    vibrate([30, 25, 55]);
    recordRunPoint("ঝাঁকি");
    updateDailyChallenge();
    updateSmartDirector("shake");

    if (state.phoneShakes === 3) {
      showAchievement("human-earthquake", "🌪️", "পকেট-সাইজ মানব ভূমিকম্প", "ফোন, বাটন ও বিবেক—তিনটাকেই একসঙ্গে নাড়িয়ে দিলেন।");
    } else if (state.phoneShakes === 5) {
      showAlert("আপনার এলাকায় ভূমিকম্প নয়—একজন অতিউৎসাহী খেলোয়াড় পাওয়া গেছে।", "ভুয়া ভূমিকম্প অধিদপ্তর", "〰");
    }

    const shakeSnapshot = state.lastShakeAt;
    later(() => {
      if (state.lastShakeAt === shakeSnapshot && state.clicks === clickSnapshot && !state.ended) {
        setLabel(state.motionOriginalLabel || "চাপ নিস না ভাই");
        state.motionOriginalLabel = null;
      } else if (state.clicks !== clickSnapshot) {
        state.motionOriginalLabel = null;
      }
    }, 1450);
  }

  function retrigger(element, className, duration = 600) {
    element.classList.remove(className);
    void element.offsetWidth;
    element.classList.add(className);
    later(() => element.classList.remove(className), duration);
  }

  function updateCounter(element, value) {
    element.textContent = bn(value);
    retrigger(element, "bump", 330);
  }

  function say(text, tone = "normal") {
    ui.speechBubble.textContent = text;
    ui.speechBubble.className = "speech-bubble";
    if (tone !== "normal") ui.speechBubble.classList.add(tone);
    void ui.speechBubble.offsetWidth;
    ui.speechBubble.classList.add("talk");
  }

  function setLabel(text) {
    ui.buttonLabel.textContent = text;
    ui.mainButton.setAttribute("aria-label", text);
  }

  function setFace(face) {
    ui.mainButton.classList.remove("panic", "wince", "annoyed", "smug-face", "dizzy-face");
    if (face) ui.mainButton.classList.add(face);
  }

  function setMood(level, label) {
    ui.moodCard.dataset.level = String(level);
    ui.moodLabel.textContent = label;
    ui.moodSegments.forEach((segment, index) => {
      segment.classList.toggle("active", index < level);
    });
  }

  function setConscience(text, status = "online", statusLabel = "অনলাইন") {
    ui.conscienceText.textContent = text;
    ui.conscienceCard.dataset.status = status;
    const dot = document.createElement("i");
    ui.conscienceState.replaceChildren(dot, document.createTextNode(` ${statusLabel}`));
    retrigger(ui.conscienceCard, "pop", 520);
  }

  function updateConscience(clicks) {
    if (clicks <= 0) {
      setConscience("অনলাইনে আছে—উত্তর দিচ্ছে না", "online", "অনলাইন");
    } else if (clicks <= 2) {
      setConscience("‘ভাই, থাম’ লিখছে… আবার মুছে দিচ্ছে", "typing", "টাইপ করছে…");
    } else if (clicks <= 5) {
      setConscience("আপনার সিদ্ধান্ত দেখে নীল টিকও দিতে ভয় পাচ্ছে", "typing", "দেখেছে");
    } else if (clicks <= 8) {
      setConscience("শেষ দেখা: আপনার আগের ক্লিকের ঠিক আগে", "muted", "চুপ করে আছে");
    } else if (clicks <= 11) {
      setConscience("আপনাকে এক বছরের জন্য মিউট করেছে", "muted", "মিউট করা");
    } else if (clicks <= 14) {
      setConscience("গ্রুপ ছেড়ে নতুন জীবন শুরু করেছে", "offline", "অফলাইন");
    } else {
      setConscience("নম্বর বদলে ফেলেছে। যোগাযোগের চেষ্টা বৃথা।", "offline", "চিরতরে অফলাইন");
    }
  }

  function challengeDateKey() {
    const now = new Date();
    return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
  }

  function initDailyChallenge() {
    const basis = friendSeedFromUrl ? state.seed : challengeDateKey();
    const index = hashString(basis) % dailyChallenges.length;
    state.dailyChallenge = dailyChallenges[index];
    state.dailyKey = `চাপ-দৈনিক-${challengeDateKey()}-${state.dailyChallenge.id}`;
    state.dailyCompleted = storage.get(state.dailyKey, false);
    ui.dailyIcon.textContent = state.dailyCompleted ? "✓" : state.dailyChallenge.icon;
    ui.dailyTitle.textContent = state.dailyCompleted ? `${state.dailyChallenge.title}—সম্পন্ন` : state.dailyChallenge.title;
    ui.dailyText.textContent = state.dailyCompleted ? "আজকের ফাঁদ আপনি আগেই জয় করেছেন। আবার করলে লজ্জা দ্বিগুণ, পুরস্কার একই।" : state.dailyChallenge.text;
    ui.dailyChallenge.classList.toggle("done", state.dailyCompleted);
    updateDailyChallenge();
  }

  function dailyChallengeProgress() {
    if (!state.dailyChallenge) return 0;
    if (state.dailyChallenge.metric === "accurateFinish") {
      if (state.misses > 2) return Math.min(state.clicks, state.dailyChallenge.target - 1);
      return state.clicks;
    }
    return Number(state[state.dailyChallenge.metric]) || 0;
  }

  function updateDailyChallenge() {
    if (!state.dailyChallenge) return;
    const progress = state.dailyCompleted ? state.dailyChallenge.target : clamp(dailyChallengeProgress(), 0, state.dailyChallenge.target);
    const percent = (progress / state.dailyChallenge.target) * 100;
    ui.dailyProgress.textContent = `${bn(progress)}/${bn(state.dailyChallenge.target)}`;
    ui.dailyProgressBar.style.width = `${percent}%`;
    if (progress >= state.dailyChallenge.target && !state.dailyCompleted) {
      state.dailyCompleted = true;
      storage.set(state.dailyKey, true);
      ui.dailyChallenge.classList.add("done");
      ui.dailyIcon.textContent = "✓";
      ui.dailyTitle.textContent = `${state.dailyChallenge.title}—সম্পন্ন`;
      ui.dailyText.textContent = "আজকের ফাঁদ জয়! কাল আবার নতুন উপায়ে আত্মসম্মান পরীক্ষা হবে।";
      showAchievement("daily-hero", "☀", "আজকের ফাঁদ জয়", "দৈনিক চ্যালেঞ্জ শেষ—কাল নতুন লজ্জা অপেক্ষা করবে।");
      vibrate([40, 35, 70]);
    }
  }

  function updateSmartDirector(trigger = "action") {
    state.directorScores.rage = state.rapidClicks * 2 + state.rageBursts * 5;
    state.directorScores.thinker = state.hesitations * 4 + state.slowClicks * 2;
    state.directorScores.explorer = state.misses * 2 + state.decoyClicks * 4 + state.undoAttempts * 3;
    state.directorScores.earthquake = state.phoneShakes * 4 + state.tiltMoves * 3;
    const profiles = {
      rage: "টার্বো-আঙুল ভাই",
      thinker: "কমিটি-ডাকা দার্শনিক ভাই",
      explorer: "সব ফাঁদে ঘোরা পর্যটক ভাই",
      earthquake: "মানব ভূমিকম্প ভাই"
    };
    const [dominant, score] = Object.entries(state.directorScores).sort((a, b) => b[1] - a[1])[0];
    const nextType = score > 1 ? profiles[dominant] : "কৌতূহলী ভাই";
    if (nextType !== state.playerType) {
      state.playerType = nextType;
      if (state.clicks >= 3 && Date.now() - (state.lastDirectorAt || 0) > 3500) {
        state.lastDirectorAt = Date.now();
        showToast(`স্মার্ট কমেডি ডিরেক্টর আপনাকে “${nextType}” হিসেবে ধরেছে। আপিল বিভাগ বন্ধ।`, 3300);
      }
    }
    if (trigger === "rage" && state.rageBursts) setMood(4, "রাগ দেখে নিজেই ভয় পেয়েছে 🤯");
  }

  function recordRunPoint(type = "চাপ") {
    if (state.ended || !state.booted || state.runPath.length >= 42) return;
    const field = ui.playfield.getBoundingClientRect();
    const styles = getComputedStyle(ui.buttonHome);
    const x = Number.parseFloat(styles.getPropertyValue("--x")) || 0;
    const y = Number.parseFloat(styles.getPropertyValue("--y")) || 24;
    state.runPath.push({
      x: clamp(x / Math.max(field.width, 1), -.5, .5),
      y: clamp(y / Math.max(field.height, 1), -.5, .5),
      type,
      at: Date.now() - state.startedAt
    });
  }

  function saveRunPath() {
    if (state.runPath.length) {
      state.ghostPath = state.runPath.slice(-28);
      storage.set("চাপ-ভূত-পথ", state.ghostPath);
    }
  }

  function startGhostReplay() {
    if (!Array.isArray(state.ghostPath) || !state.ghostPath.length || state.calmMode) return;
    ui.ghostButton.classList.add("show");
    state.ghostPath.slice(0, 18).forEach((point, index) => {
      later(() => {
        if (state.ended) return;
        const field = ui.playfield.getBoundingClientRect();
        ui.ghostButton.style.setProperty("--ghost-x", `${point.x * field.width}px`);
        ui.ghostButton.style.setProperty("--ghost-y", `${point.y * field.height}px`);
      }, 420 + index * 380);
    });
    later(() => ui.ghostButton.classList.remove("show"), 1000 + Math.min(18, state.ghostPath.length) * 380);
  }

  function renderAchievementCabinet() {
    ui.cabinetGrid.innerHTML = "";
    achievementDefinitions.forEach((achievement) => {
      const unlocked = state.unlockedAchievements.has(achievement.id);
      const item = document.createElement("article");
      item.className = `cabinet-item${unlocked ? "" : " locked"}`;
      const icon = document.createElement("span");
      icon.textContent = unlocked ? achievement.icon : "?";
      const title = document.createElement("strong");
      title.textContent = achievement.title;
      const text = document.createElement("p");
      text.textContent = unlocked ? achievement.text : "এখনও আনলক হয়নি। বাটন মুখ বন্ধ রেখেছে।";
      const status = document.createElement("em");
      status.textContent = unlocked ? "আনলক হয়েছে ✓" : "তালা ঝুলছে";
      item.append(icon, title, text, status);
      ui.cabinetGrid.appendChild(item);
    });
    const count = state.unlockedAchievements.size;
    ui.achievementCount.textContent = bn(count);
    ui.cabinetProgress.textContent = `${bn(count)}/${bn(achievementDefinitions.length)} আনলক`;
  }

  function openCabinet() {
    renderAchievementCabinet();
    ui.cabinetOverlay.classList.add("show");
    ui.cabinetOverlay.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    ui.cabinetClose.focus({ preventScroll: true });
  }

  function closeCabinet() {
    ui.cabinetOverlay.classList.remove("show");
    ui.cabinetOverlay.setAttribute("aria-hidden", "true");
    document.body.style.overflow = ui.reportOverlay.classList.contains("show") ? "hidden" : "";
    ui.cabinetButton.focus({ preventScroll: true });
  }

  async function shareFriendChallenge() {
    const url = new URL(window.location.href);
    url.search = "";
    url.searchParams.set("c", state.seed);
    const text = `“চাপ নিস না ভাই” খেলায় আমার ফাঁদ কোড ${state.seed}। সাহস থাকলে একই বাটনের সঙ্গে দেখা করো!`;
    let shared = false;
    try {
      if (navigator.share) {
        await navigator.share({ title: "চাপ নিস না ভাই", text, url: url.toString() });
        shared = true;
      } else {
        await navigator.clipboard.writeText(`${text}\n${url}`);
        shared = true;
      }
    } catch (error) {
      if (error && error.name === "AbortError") return;
      try {
        await navigator.clipboard.writeText(`${text}\n${url}`);
        shared = true;
      } catch (_) {
        shared = false;
      }
    }
    if (shared) {
      showAchievement("secret-friend", "🪤", "বন্ধুত্বপূর্ণ ষড়যন্ত্রকারী", "বন্ধুর কাছে একই ফাঁদ পাঠানো হয়েছে। বন্ধুত্ব এখন পরীক্ষাধীন।");
      showToast("ফাঁদের লিংক প্রস্তুত। বন্ধুত্ব টিকবে কি না, সেটা এখন বাটনের হাতে।", 3200);
    } else {
      showToast("লিংক কপি হলো না। বন্ধুত্ব আপাতত নিরাপদ।");
    }
  }

  function initInstallPrompt() {
    if ("serviceWorker" in navigator && /^https?:$/.test(window.location.protocol)) {
      navigator.serviceWorker.register("sw.js").catch(() => {
        // অফলাইন সুবিধা না এলেও মূল খেলা চলবে।
      });
    }
    window.addEventListener("beforeinstallprompt", (event) => {
      event.preventDefault();
      state.deferredInstall = event;
      ui.installButton.hidden = false;
    });
    window.addEventListener("appinstalled", () => {
      state.deferredInstall = null;
      ui.installButton.hidden = true;
      showToast("অ্যাপ বসে গেছে! এখন অফলাইনেও বাটন আপনাকে বিরক্ত করবে।", 3200);
    });
  }

  async function installApp() {
    if (!state.deferredInstall) {
      showToast("ইনস্টল অপশন এখনো আসেনি। ব্রাউজারের ‘হোম স্ক্রিনে যোগ করুন’ ব্যবহার করুন।", 3300);
      return;
    }
    state.deferredInstall.prompt();
    await state.deferredInstall.userChoice;
    state.deferredInstall = null;
    ui.installButton.hidden = true;
  }

  function initializeSmartFeatures() {
    ui.challengeCode.textContent = `ফাঁদ কোড ${state.seed}`;
    updateHapticToggle();
    applyCalmMode();
    initDailyChallenge();
    renderAchievementCabinet();
    initInstallPrompt();
  }

  function setStage(stage) {
    if (state.stage === stage && stage !== 1) return;
    state.stage = stage;
    const chapter = chapters[stage];
    ui.chapterNumber.textContent = chapter.number;
    ui.chapterName.textContent = chapter.name;
    retrigger(ui.chapterCard, "pop", 520);
    ui.playfield.className = "playfield";
    if (stage > 1 && stage < 6) ui.playfield.classList.add(`stage-${stage}`);
  }

  function showToast(text, duration = 2200) {
    window.clearTimeout(toastTimer);
    ui.toast.textContent = text;
    ui.toast.classList.add("show");
    toastTimer = window.setTimeout(() => ui.toast.classList.remove("show"), duration);
  }

  function showAlert(text, kicker = "সতর্কতা", icon = "!") {
    window.clearTimeout(alertTimer);
    ui.alertText.textContent = text;
    ui.alertKicker.textContent = kicker;
    ui.alertIcon.textContent = icon;
    ui.fakeAlert.classList.add("show");
    audio.warning();
    vibrate([45, 35, 45]);
    alertTimer = window.setTimeout(() => ui.fakeAlert.classList.remove("show"), 3600);
  }

  function setAlibi(text) {
    ui.alibiText.textContent = text;
    retrigger(ui.fingerAlibi, "pop", 520);
  }

  function impactWord(clientX, clientY, text) {
    const fieldRect = ui.playfield.getBoundingClientRect();
    const word = document.createElement("span");
    word.className = "impact-word";
    word.textContent = text || impactWords[(state.clicks - 1) % impactWords.length];
    word.style.left = `${clientX ? clientX - fieldRect.left : fieldRect.width / 2}px`;
    word.style.top = `${clientY ? clientY - fieldRect.top : fieldRect.height / 2}px`;
    word.style.setProperty("--impact-rotate", `${-13 + visualRandom() * 18}deg`);
    ui.particleLayer.appendChild(word);
    later(() => word.remove(), 780);
  }

  function emojiRain(amount = 12) {
    const emojis = ["✨", "😂", "🎉", "🤭", "⭐", "🙈", "🎊"];
    for (let i = 0; i < amount; i += 1) {
      const emoji = document.createElement("span");
      emoji.className = "joy-emoji";
      emoji.textContent = emojis[i % emojis.length];
      emoji.style.left = `${4 + visualRandom() * 92}%`;
      emoji.style.setProperty("--joy-x", `${-70 + visualRandom() * 140}px`);
      emoji.style.setProperty("--joy-spin", `${160 + visualRandom() * 560}deg`);
      emoji.style.setProperty("--joy-duration", `${1.25 + visualRandom() * .85}s`);
      emoji.style.animationDelay = `${visualRandom() * .28}s`;
      ui.joyLayer.appendChild(emoji);
      later(() => emoji.remove(), 2500);
    }
  }

  function showAchievement(id, icon, title, text) {
    if (state.achievements.has(id)) return;
    const definition = achievementDefinitions.find((item) => item.id === id);
    const resolvedIcon = icon || (definition && definition.icon) || "🏅";
    const resolvedTitle = title || (definition && definition.title) || "আজব অর্জন";
    const resolvedText = text || (definition && definition.text) || "বাটনও বুঝতে পারছে না কীভাবে পেলেন।";
    state.achievements.add(id);
    state.unlockedAchievements.add(id);
    storage.set("চাপ-অর্জন", [...state.unlockedAchievements]);
    renderAchievementCabinet();
    window.clearTimeout(achievementTimer);
    ui.achievementIcon.textContent = resolvedIcon;
    ui.achievementTitle.textContent = resolvedTitle;
    ui.achievementText.textContent = resolvedText;
    ui.achievement.classList.add("show");
    audio.fanfare();
    vibrate([35, 30, 70]);
    emojiRain(id === "final" ? 22 : 11);
    achievementTimer = window.setTimeout(() => ui.achievement.classList.remove("show"), 3900);
  }

  function showHeckler(icon, name, text, duration = 3200) {
    window.clearTimeout(hecklerTimer);
    ui.hecklerIcon.textContent = icon;
    ui.hecklerName.textContent = name;
    ui.hecklerText.textContent = text;
    ui.heckler.setAttribute("aria-hidden", "false");
    ui.heckler.classList.add("show");
    audio.giggle();
    hecklerTimer = window.setTimeout(() => {
      ui.heckler.classList.remove("show");
      ui.heckler.setAttribute("aria-hidden", "true");
    }, duration);
  }

  function hideUndoBait() {
    ui.undoBait.classList.remove("show");
  }

  function handleFakeUndo(event) {
    event.stopPropagation();
    if (state.ended || !ui.undoBait.classList.contains("show")) return;
    state.undoAttempts += 1;
    state.lastActionAt = Date.now();
    updateSmartDirector("undo");
    ui.undoTitle.textContent = state.undoAttempts > 1 ? "আবারও আপিল খারিজ" : "আপিল খারিজ!";
    ui.undoHint.textContent = "ক্লিক ফেরত অযোগ্য";
    retrigger(ui.undoBait, "denied", 620);
    audio.warning();
    vibrate([35, 30, 35]);
    setAlibi("আমি মুছতে চাইনি—শুধু ইতিহাসের সঙ্গে আলোচনা করছিলাম।");
    setConscience("আপিল দেখে হেসে অফলাইনে চলে গেছে", "offline", "হাসছে…");
    showToast("না ভাই, জীবন এত সহজ না—ক্লিকের স্ক্রিনশট আগেই নেওয়া হয়েছে।", 3200);
    showHeckler("🧾", "ক্লিক হিসাবরক্ষক", "ক্লিক একবার গেলে ফেরে না। শুধু লজ্জা সুদে-আসলে বাড়ে।");
    showAchievement("undo", "↶", "ইতিহাস মুছতে চাইলেন", "অতীত বদলায়নি। তবে চেষ্টাটা রেকর্ডে আরও সুন্দর করে লেখা হলো।");
    later(hideUndoBait, 1700);
  }

  function cycleExtraRoast() {
    if (!state.report) return;
    state.roastIndex = (state.roastIndex + 1) % bonusRoasts.length;
    const roast = bonusRoasts[state.roastIndex];
    state.report.roast = roast;
    ui.personalityRoast.textContent = `“${roast}”`;
    retrigger(ui.personalityBlock, "roasted", 500);
    audio.giggle();
    ui.extraRoastButton.textContent = state.roastIndex === bonusRoasts.length - 1 ? "↻ আবার প্রথমটা" : "↻ আরেকটা রোস্ট";
    showToast("গরম গরম নতুন রোস্ট পরিবেশন করা হলো। আত্মসম্মান পাশে রাখুন।");
  }

  function burst(clientX, clientY, amount = 9) {
    const fieldRect = ui.playfield.getBoundingClientRect();
    const x = clientX ? clientX - fieldRect.left : fieldRect.width / 2;
    const y = clientY ? clientY - fieldRect.top : fieldRect.height / 2;
    for (let i = 0; i < amount; i += 1) {
      const particle = document.createElement("i");
      particle.className = `particle ${i % 3 === 0 ? "circle" : i % 3 === 1 ? "line" : ""}`;
      const angle = (Math.PI * 2 * i) / amount + visualRandom() * .35;
      const distance = 45 + visualRandom() * 70;
      particle.style.left = `${x}px`;
      particle.style.top = `${y}px`;
      particle.style.setProperty("--tx", `${Math.cos(angle) * distance}px`);
      particle.style.setProperty("--ty", `${Math.sin(angle) * distance}px`);
      ui.particleLayer.appendChild(particle);
      later(() => particle.remove(), 800);
    }
  }

  function shake(big = false) {
    retrigger(ui.playfield, big ? "big-shake" : "shake", big ? 600 : 420);
  }

  function crackScreen() {
    retrigger(ui.crackOverlay, "show", 1450);
    audio.crack();
    vibrate([70, 30, 90, 25, 45]);
    shake(true);
  }

  function centerButton() {
    ui.buttonHome.style.setProperty("--x", "0px");
    ui.buttonHome.style.setProperty("--y", "24px");
  }

  function moveButton(forceFar = false) {
    const field = ui.playfield.getBoundingClientRect();
    const button = ui.buttonHome.getBoundingClientRect();
    const maxX = Math.max(45, (field.width - button.width) / 2 - 35);
    const topRoom = Math.max(45, field.height * .20);
    const bottomRoom = Math.max(60, field.height * .25);
    let x = (seededRandom() * 2 - 1) * maxX;
    let y = -topRoom * .25 + seededRandom() * (topRoom * .45 + bottomRoom);
    if (forceFar && Math.abs(x) < maxX * .48) x = (x < 0 ? -1 : 1) * maxX * (.58 + seededRandom() * .3);
    x = clamp(x, -maxX, maxX);
    y = clamp(y, -field.height * .17, field.height * .24);
    ui.buttonHome.style.setProperty("--x", `${x.toFixed(0)}px`);
    ui.buttonHome.style.setProperty("--y", `${y.toFixed(0)}px`);
    ui.mainButton.classList.add("panic");
    state.lastDodgeAt = Date.now();
    state.dodgeCount += 1;
    audio.squeak();
  }

  function runDiagnostic() {
    window.clearInterval(scanTimer);
    ui.scanner.classList.add("show");
    ui.scanBar.style.width = "0%";
    ui.scanPercent.textContent = "০%";
    const lines = [
      "আপনার ধৈর্যশক্তি মাইক্রোস্কোপ দিয়ে খোঁজা হচ্ছে…",
      "আত্মনিয়ন্ত্রণের নমুনা পাওয়া যায়নি। আবার খুঁজছি…",
      "কৌতূহল অস্বাভাবিক রকম নড়াচড়া করছে…",
      "ফলাফল দেখে যন্ত্র নিজেই একটু লজ্জা পেয়েছে।"
    ];
    let progress = 0;
    scanTimer = window.setInterval(() => {
      progress = Math.min(100, progress + 3 + Math.floor(visualRandom() * 7));
      ui.scanBar.style.width = `${progress}%`;
      ui.scanPercent.textContent = `${bn(progress)}%`;
      ui.scanText.textContent = lines[Math.min(3, Math.floor(progress / 26))];
      if (progress >= 100) {
        window.clearInterval(scanTimer);
        later(() => {
          ui.scanner.classList.remove("show");
          say("স্ক্যান শেষ: আপনি নিষেধকে পরামর্শ হিসেবে নেন।", "yell");
          audio.chime();
        }, 520);
      }
    }, 105);
  }

  function clearDecoys() {
    ui.decoyLayer.innerHTML = "";
    ui.decoyLayer.setAttribute("aria-hidden", "true");
  }

  function spawnDecoys() {
    clearDecoys();
    ui.decoyLayer.setAttribute("aria-hidden", "false");
    const mobile = window.matchMedia("(max-width: 620px)").matches;
    const positions = mobile
      ? [[5,24], [66,24], [8,67], [62,71], [34,82], [5,45]]
      : [[6,24], [72,22], [8,67], [73,68], [36,80], [4,44], [78,44]];

    positions.forEach(([left, top], index) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "decoy-button";
      button.textContent = decoyTexts[index % decoyTexts.length];
      button.style.left = `${left}%`;
      button.style.top = `${top}%`;
      button.style.setProperty("--r", `${-8 + visualRandom() * 16}deg`);
      button.setAttribute("aria-label", `নকল বাটন: ${button.textContent}`);
      button.addEventListener("pointerdown", (event) => event.stopPropagation());
      button.addEventListener("click", (event) => handleDecoyClick(event, button, index));
      ui.decoyLayer.appendChild(button);
    });
  }

  function handleDecoyClick(event, button, index) {
    event.stopPropagation();
    if (state.ended) return;
    state.misses += 1;
    state.decoyClicks += 1;
    state.lastActionAt = Date.now();
    updateCounter(ui.missCount, state.misses);
    audio.squeak();
    vibrate([18, 25, 18]);
    burst(event.clientX, event.clientY, 6);
    impactWord(event.clientX, event.clientY, "নকল!");
    setAlibi("নকল জানলে চাপতাম না… সম্ভবত।");
    setConscience("নকলটাও চাপতে দেখে পদত্যাগপত্র লিখছে", "offline", "হাল ছেড়েছে");
    showAchievement("decoy", "🎭", "নকলকেও সমান সুযোগ", "আসল বাটন ছেড়ে নকলটাকেও চাপ দিলেন। মহানুভবতা সন্দেহজনক।");
    updateDailyChallenge();
    updateSmartDirector("decoy");
    recordRunPoint("নকল");
    const replies = [
      "বলেছিলাম নকল! বিশ্বাসেরও একটা সীমা আছে।",
      "ভুল বাটন। তবে আত্মবিশ্বাসটা দারুণ ছিল।",
      "এই চাপটি আপনার রেকর্ডে বিব্রতকরভাবে যোগ হলো।",
      "নকলও ছাড়লেন না! কৌতূহল বেশ স্বাস্থ্যবান।"
    ];
    showToast(replies[index % replies.length]);
    button.textContent = index % 2 ? "হা হা, ধরা!" : "ফাঁদে পড়েছেন!";
    button.classList.add("poof");
    later(() => button.remove(), 360);
  }

  function registerRage(now) {
    if (state.lastClickAt && now - state.lastClickAt < 460) state.rapidClicks += 1;
    state.recentClicks = state.recentClicks.filter((time) => now - time < 1700);
    state.recentClicks.push(now);
    if (state.recentClicks.length >= 4 && now - state.lastRageAlertAt > 2600) {
      state.rageBursts += 1;
      state.lastRageAlertAt = now;
      showAlert("এত দ্রুত চাপলে বাটন নয়, আপনার ধৈর্যই ভেঙে যাবে!", "রাগী আঙুল শনাক্ত", "⚡");
      say("ওহো! আঙুলে কি টার্বো লাগিয়েছেন?", "yell");
      crackScreen();
    }
  }

  function adaptiveCallout() {
    if (state.phoneShakes >= 2 || state.tiltMoves >= 3) {
      return "চাপ দিয়েও মন ভরেনি—এখন পুরো ফোনকে রান্নার হাঁড়ির মতো নাড়ছেন।";
    }
    if (state.rageBursts > 0 || state.rapidClicks >= 4) {
      return "আপনি চাপছেন না, বাটনের সঙ্গে ব্যক্তিগত ঝামেলা মেটাচ্ছেন।";
    }
    if (state.decoyClicks || state.undoAttempts) {
      return "আসল, নকল, আনডু—যেখানে ফাঁদ আছে, সেখানেই আপনার উপস্থিতি আছে।";
    }
    if (state.misses >= 4) {
      return `এ পর্যন্ত ${bn(state.misses)} বার মিস। বাটন স্থির, গল্পটা অন্যখানে।`;
    }
    if (state.hesitations >= 2) {
      return "এতক্ষণ ভেবে শেষে চাপলেনই। আপনার মস্তিষ্ক মিটিংটা কেন করল?";
    }
    return `স্মার্ট বিশ্লেষণ: আপনি এখন “${state.playerType}”। অভিনন্দন বলা ঠিক হবে না।`;
  }

  function handleProgress(event) {
    const click = state.clicks;

    if (click === 1) {
      say("আরে চাপ দিলেন! কেউ দেখছে না ভেবেছিলেন?", "normal");
      setLabel("না মানে—সত্যিই না");
      ui.pointerNudge.classList.add("show");
      later(() => ui.pointerNudge.classList.remove("show"), 2600);
    } else if (click === 2) {
      say("নিষেধ শুনলেই হাত নিশপিশ করে, তাই না?");
      setFace("annoyed");
      setMood(1, "শান্ত থাকার অভিনয় 🙂");
      showHeckler("🫖", "পাড়ার আন্টি", "বাটন চাপার সময় আছে—চা খাওয়ার সময় নেই? সবই কিন্তু দেখছি।");
    } else if (click === 3) {
      say("তিনবার হলো। এখন ‘ভুলে লেগেছে’ বলবেন?", "yell");
      setLabel("শেষবার বলছি: না");
      setMood(2, "বিরক্ত 😒");
      showAchievement("promise", "🏅", "প্রতিশ্রুতি ভঙ্গ—ব্রোঞ্জ", "‘চাপ দেব না’ কথাটি পুরো তিন ক্লিক টিকেছে। বাহ, স্থায়িত্ব!");
      shake();
    } else if (click === 4) {
      setStage(2);
      say("এটা তো হাত ফসকে লেগেছে। আসল চাপ কই?", "normal");
      setLabel("এটা আসল বাটন না");
      ui.buttonHome.classList.add("tiny");
      setFace("smug-face");
      ui.undoBait.classList.add("show");
      moveButton(true);
    } else if (click === 5) {
      say("এই ক্লিক ধরা হয়নি। নিয়মটা আমি এখনই বানালাম।");
      setLabel("ক্লিক বাতিল ✓");
      showHeckler("📶", "ওয়াইফাই রাউটার", "পরে ল্যাগের দোষ আমার ঘাড়ে দিও না। ক্লিকগুলো একদম পরিষ্কার দেখেছি।");
      moveButton(true);
    } else if (click === 6) {
      say("আমি পালাইনি। আপনার স্ক্রিনটাই সরে গেছে।", "yell");
      setLabel("আপনিই ভুল দেখছেন");
      ui.playfield.style.setProperty("--field-tilt", "1.4deg");
      showAlert("ঘটনাস্থলে কোনো ক্লিক পাওয়া যায়নি। আপনার আঙুলকে জিজ্ঞাসাবাদ চলছে।", "ভুয়া সরকারি ঘোষণা", "?");
      moveButton();
    } else if (click === 7) {
      setStage(3);
      hideUndoBait();
      ui.buttonHome.classList.remove("tiny");
      centerButton();
      setLabel("স্ক্যান করতে চাপুন");
      setFace("wince");
      setMood(3, "ঘাবড়ে গেছে 😅");
      ui.playfield.style.setProperty("--field-tilt", "0deg");
      say("একটু থামুন—আপনার রিপোর্টে অস্বাভাবিক কৌতূহল।");
      runDiagnostic();
      showAchievement("scan", "🔬", "নিজেকে স্ক্যান করালেন", "ফল আগে থেকেই জানা ছিল। যন্ত্রটাকে শুধু ব্যস্ত রাখা হলো।");
    } else if (click === 8) {
      say("বাটনেরও অনুভূতি আছে। তবে নাটক একটু বেশি আছে।");
      setLabel("আত্মসম্মান: ১২%");
      showAlert("বাটনটির আত্মসম্মানে আঘাত লেগেছে!", "নাটকীয় সতর্কতা", "☹");
      showHeckler("⚖", "বাটনের উকিল", "আমার মক্কেল নাটক করছে—তবু ক্ষতিপূরণ হিসেবে এক কাপ চা চাই।");
      shake();
    } else if (click === 9) {
      say("আপনার ধৈর্য পাওয়া যায়নি। সম্ভবত চার্জে দিয়েছেন?", "yell");
      setLabel("ধৈর্যে অ্যালার্জি!");
      setFace("annoyed");
      impactWord(event.clientX, event.clientY, "হ্যাঁচো!");
      audio.squeak();
      showHeckler("🛋️", "বাটনের থেরাপিস্ট", "ওর আগে থেকেই ট্রাস্ট ইস্যু ছিল। আজ কারণটাও হাতে-নাতে পাওয়া গেল।");
      if (state.rapidClicks > 1) crackScreen();
      else shake(true);
    } else if (click === 10) {
      setStage(4);
      say("এবার একটু আচরণ বিশ্লেষণ করি। ভয় নেই—লজ্জা আছে।");
      setLabel("আসলটা আমি… হয়তো");
      setMood(4, "পুরো পাগল 🤪");
      ui.mainButton.classList.add("mad", "dizzy-face");
      spawnDecoys();
      showAlert(adaptiveCallout(), "আপনি ধরা পড়েছেন", "⌁");
    } else if (click === 11) {
      say(adaptiveCallout(), state.rageBursts ? "yell" : "normal");
      setLabel("আমাকেই কেন?");
      ui.mainButton.classList.add("dizzy");
      showHeckler("🍿", "পাশের দর্শক", "এত নকলের মধ্যেও আসল ঝামেলাটা কে—আমি বুঝে গেছি।");
      moveButton();
    } else if (click === 12) {
      const evidence = state.misses > state.hesitations
        ? `মিস ${bn(state.misses)} বার, তবু আত্মবিশ্বাস অটুট। গবেষণার বিষয়।`
        : `থেমে ভেবেছেন ${bn(state.hesitations)} বার, তারপর একই কাজ করেছেন।`;
      say(evidence, "yell");
      setLabel("প্রমাণ সংরক্ষিত!");
      showAchievement("self-control-call", "📞", "আত্মনিয়ন্ত্রণ কল করেছিল", "আপনি ধরেননি। তখন আঙুল খুব গুরুত্বপূর্ণ কাজে ব্যস্ত ছিল।");
      crackScreen();
    } else if (click === 13) {
      setStage(5);
      clearDecoys();
      centerButton();
      ui.buttonHome.classList.remove("tiny", "huge");
      ui.mainButton.className = "overthink-button calm smug-face";
      ui.playfield.classList.add("fake-calm");
      ui.playfield.style.setProperty("--field-tilt", "0deg");
      setMood(1, "অস্বাভাবিক শান্ত 😌");
      setLabel("ঠিক আছে, মিটমাট করি");
      say("আচ্ছা, আমারই ভুল। আপনি খুবই সংযমী মানুষ।", "whisper");
      showHeckler("🕰️", "ভবিষ্যতের আপনি", "‘শেষবার’ কথাটা বিশ্বাস করবেন না। আমি ভবিষ্যৎ থেকে বিল দিতে এসেছি।");
      audio.chime();
    } else if (click === 14) {
      say("শেষবার চাপুন। তারপর সত্যিই ছেড়ে দেব। বিশ্বাস করুন।", "whisper");
      setLabel("শেষবার—পাকা কথা");
      ui.mainButton.classList.add("smug-face");
      showHeckler("👜", "বাটনের মা", "ওকে আর একবার চাপলে বাসায় গিয়ে সব বলে দেব। স্ক্রিনশটও নিয়েছি।");
      showToast("এখানে ‘পাকা কথা’ বলতে কাঁচা ফাঁদ বোঝানো হয়েছে।", 2600);
    } else if (click === 15) {
      state.ended = true;
      clearDecoys();
      hideUndoBait();
      setLabel("আপনিই আসল বাটন!");
      ui.buttonHome.classList.add("huge");
      ui.mainButton.className = "overthink-button mad dizzy dizzy-face";
      setMood(4, "বিজয়ী পাগলামি 🤪");
      say("টুইস্ট: এতক্ষণ বাটন আপনাকেই চাপ দিচ্ছিল!", "yell");
      burst(event.clientX, event.clientY, 20);
      crackScreen();
      showAlert("পরীক্ষা শেষ। আত্মনিয়ন্ত্রণকে ঘটনাস্থলে পাওয়া যায়নি।", "চূড়ান্ত ফলাফল", "✓");
      showAchievement("final", "🏆", "আত্মনিয়ন্ত্রণের সাবেক মালিক", "১৫ বার চাপ দিয়ে প্রমাণ করলেন—নিষেধাজ্ঞা আসলে আপনার আমন্ত্রণপত্র।");
      later(() => {
        setStage(6);
        setLabel("রিপোর্ট বানাচ্ছি…");
        buildReport();
      }, 1600);
      later(showReport, 2300);
    }
  }

  function handleMainClick(event) {
    event.stopPropagation();
    if (state.ended) return;
    const now = Date.now();
    const clickGap = state.lastClickAt ? now - state.lastClickAt : now - state.startedAt;
    if (clickGap >= 3000) state.slowClicks += 1;
    registerRage(now);
    state.clicks += 1;
    state.lastClickAt = now;
    state.lastActionAt = now;
    state.dodgeCount = 0;
    updateCounter(ui.clickCount, state.clicks);
    vibrate(22);
    retrigger(ui.mainButton, "pressed", 590);
    setFace("wince");
    audio.boing();
    burst(event.clientX, event.clientY, state.clicks === 15 ? 20 : 9);
    impactWord(event.clientX, event.clientY, state.recentClicks.length >= 4 ? "ধুম!" : undefined);
    setAlibi(alibis[Math.min(state.clicks, alibis.length - 1)]);
    updateConscience(state.clicks);
    if (state.clicks % 3 === 0) shake();
    handleProgress(event);
    recordRunPoint("চাপ");
    updateDailyChallenge();
    updateSmartDirector(state.recentClicks.length >= 4 ? "rage" : "click");
  }

  function handleMiss(event) {
    if (state.ended || state.clicks === 0) return;
    if (event.target.closest("#mainButton, #undoBait, .decoy-button, .sound-toggle")) return;
    state.misses += 1;
    state.lastActionAt = Date.now();
    updateCounter(ui.missCount, state.misses);
    audio.pop();
    vibrate(16);

    const fieldRect = ui.playfield.getBoundingClientRect();
    const mark = document.createElement("span");
    mark.className = "miss-mark";
    mark.textContent = state.misses % 3 === 0 ? "এখানেও না!" : "মিস!";
    mark.style.left = `${event.clientX - fieldRect.left}px`;
    mark.style.top = `${event.clientY - fieldRect.top}px`;
    ui.particleLayer.appendChild(mark);
    later(() => mark.remove(), 850);
    impactWord(event.clientX, event.clientY, state.misses % 2 ? "ফাঁকা!" : "কই গেল?");
    setAlibi("আমি বাটন চাপিনি—প্রযুক্তিগতভাবে সত্য।");
    setConscience("লোকেশন পাঠিয়েছিল; আপনি উল্টো দিকে চাপলেন", "typing", "বিস্মিত");
    updateDailyChallenge();
    updateSmartDirector("miss");
    recordRunPoint("মিস");
    if (state.misses === 3) {
      showAchievement("miss-hat-trick", "🎯", "বাতাসে চাপ—হ্যাটট্রিক", "বাটন বেঁচে গেছে। আশপাশের নিরীহ জায়গাগুলো যায়নি।");
    }

    showToast(missLines[(state.misses - 1) % missLines.length]);
    if (state.stage >= 4 && state.misses % 3 === 0) {
      say(`মিসের সংখ্যা ${bn(state.misses)}। নিশানাটা কি ছুটিতে?`);
    }
  }

  function handlePointerMove(event) {
    if (state.ended || event.pointerType === "touch") return;
    const buttonRect = ui.mainButton.getBoundingClientRect();
    const centerX = buttonRect.left + buttonRect.width / 2;
    const centerY = buttonRect.top + buttonRect.height / 2;
    const deltaX = event.clientX - centerX;
    const deltaY = event.clientY - centerY;
    const distance = Math.hypot(deltaX, deltaY);
    const pupilX = clamp(deltaX / 22, -5, 5);
    const pupilY = clamp(deltaY / 22, -4, 4);
    ui.mainButton.style.setProperty("--pupil-x", `${pupilX}px`);
    ui.mainButton.style.setProperty("--pupil-y", `${pupilY}px`);

    if (distance < 145) {
      ui.mainButton.classList.add("panic");
      state.lastActionAt = Date.now();
    } else if (!ui.mainButton.classList.contains("wince") && state.stage < 4) {
      ui.mainButton.classList.remove("panic");
    }

    const canDodge = state.stage === 2
      && distance < 100
      && Date.now() - state.lastDodgeAt > 720
      && state.dodgeCount < 2;
    if (canDodge) {
      const labels = ["ধরতে পারলে চাপুন", "এখানে ছিলাম নাকি?", "চোখের ভুল!", "আরেকটু দ্রুত!"];
      setLabel(labels[state.dodgeCount % labels.length]);
      moveButton(true);
      if (state.dodgeCount === 1) say("বাটন পালাচ্ছে না। কেবল দূরত্ব বজায় রাখছে।");
    }
  }

  function registerHesitation() {
    if (!state.booted || state.ended || ui.reportOverlay.classList.contains("show")) return;
    const now = Date.now();
    const quietFor = now - state.lastActionAt;
    if (quietFor < 6200 || now - state.lastHesitationAt < 8500) return;
    state.hesitations += 1;
    state.lastHesitationAt = now;
    updateCounter(ui.thinkCount, state.hesitations);
    audio.squeak();
    setAlibi("আমি চাপছি না—শুধু মানসিক প্রস্তুতির প্রস্তুতি নিচ্ছি।");
    setConscience("‘ভেবে কী লাভ?’ লিখে তিনটি ডট পাঠিয়েছে", "typing", "টাইপ করছে…");
    updateDailyChallenge();
    updateSmartDirector("hesitation");
    if (state.hesitations === 2) {
      showAchievement("thinking-overtime", "🧠", "চিন্তার ওভারটাইম", "সিদ্ধান্ত ছোট ছিল। মিটিংটা আন্তর্জাতিক মানের হয়েছে।");
    }

    const lines = state.clicks === 0
      ? ["এতক্ষণ তাকিয়ে আছেন কেন? বাটনটা লজ্জা পাচ্ছে।", "ভাবছেন চাপবেন না? এই ভাবনাটাই প্রথম হার।"]
      : [
          "এত ভাববেন না—এটা বিয়ে না, বাটন।",
          "মস্তিষ্কে সভা চলছে? কার্যবিবরণী পাঠাবেন।",
          "চুপচাপ তাকিয়েও কিন্তু কৌতূহল লুকানো যায় না।",
          "এই বিরতিটাকে আমরা ‘সংযম’ না বলে ‘লোডিং’ বলছি।"
        ];
    say(lines[(state.hesitations - 1) % lines.length], "whisper");
    if (state.hesitations % 2 === 0) showToast("নীরব তাকিয়ে থাকাও গবেষণার ডেটা। আরাম করে তাকান।");
  }

  function determineEnding() {
    if (state.undoAttempts >= 1 && state.decoyClicks >= 2 && state.misses >= 3) {
      return { icon: "🪤", name: "সব ফাঁদে পা সমাপ্তি", text: "আসল, নকল, আনডু—কোনো ফাঁদকে একা লাগতে দেননি। মানবতা সন্দেহজনকভাবে উজ্জ্বল।" };
    }
    if (state.phoneShakes >= 3) {
      return { icon: "🌪️", name: "মানব ভূমিকম্প সমাপ্তি", text: "বাটন জিতেছে, ফোন মাথা ঘুরে বসে আছে, ভূমিকম্প বিভাগ ব্যস্ত।" };
    }
    if (state.tiltMoves >= 4) {
      return { icon: "🌀", name: "মার্বেল বাটন সমাপ্তি", text: "ফোন কাত করে মাধ্যাকর্ষণকেও ব্যক্তিগত সহকারী বানিয়ে ফেলেছেন।" };
    }
    if (state.rageBursts || state.rapidClicks >= 5) {
      return { icon: "⚡", name: "টার্বো আঙুল সমাপ্তি", text: "বিবেক বাক্য শেষ করার আগেই আপনার আঙুল তিনটি সিদ্ধান্ত নিয়ে ফেলেছে।" };
    }
    if (state.hesitations >= 3 || state.slowClicks >= 5) {
      return { icon: "🧘", name: "কমিটি-ডাকা সাধু সমাপ্তি", text: "অনেক ভেবেছেন, ধীরে চাপ দিয়েছেন, তারপরও চাপ দিয়েছেন—এটাই মূল কথা।" };
    }
    if (state.misses >= 6) {
      return { icon: "🎯", name: "পথহারা নিশানাবাজ সমাপ্তি", text: "বাটন এক জায়গায় ছিল। আপনার আঙুল স্বাধীন ভ্রমণে বের হয়েছিল।" };
    }
    if (state.decoyClicks >= 2) {
      return { icon: "🎭", name: "নকলের বেস্ট ফ্রেন্ড সমাপ্তি", text: "আসল-নকল বিচার না করে সবাইকে চাপ দিয়েছেন। সমতা প্রতিষ্ঠিত, যুক্তি নিখোঁজ।" };
    }
    if (state.dailyCompleted) {
      return { icon: "☀", name: "আজকের ফাঁদজয়ী সমাপ্তি", text: "দৈনিক চ্যালেঞ্জ শেষ। কাল নতুনভাবে একই ভুল করার সুযোগ থাকবে।" };
    }
    return { icon: "🙈", name: "আমি-এমনিই-চাপলাম সমাপ্তি", text: "বাটন জিতেছে, রিপোর্ট তৈরি হয়েছে, আপনি এখনো বলছেন—‘দেখছিলাম শুধু।’" };
  }

  function reportComparison(report) {
    const previous = state.previousReport;
    if (!previous) return "আগের রিপোর্ট পাওয়া যায়নি—আজকের লজ্জাই আপাতত ব্যক্তিগত রেকর্ড।";
    const currentControl = report.patience - report.impulse;
    const previousControl = Number(previous.patience || 0) - Number(previous.impulse || 0);
    const difference = Math.round(Math.abs(currentControl - previousControl));
    if (difference <= 3) return "আগেরবারের সঙ্গে প্রায় হুবহু মিল। অভ্যাসটি এখন পেশাদার পর্যায়ে গেছে।";
    if (currentControl > previousControl) return `আগেরবারের চেয়ে ${bn(difference)}% বেশি সংযমী। বিবেক ক্ষীণস্বরে হাততালি দিয়েছে।`;
    return `আগেরবারের চেয়ে ${bn(difference)}% বেশি হুটহাট। আঙুলের পদোন্নতি হয়েছে।`;
  }

  function calculateReport() {
    const curiosity = clamp(75 + state.misses * 2 + state.clicks - state.hesitations, 78, 99);
    const patience = clamp(58 + state.hesitations * 9 - state.rapidClicks * 6 - state.rageBursts * 9, 8, 91);
    const impulse = clamp(57 + state.rapidClicks * 7 + state.rageBursts * 10 + state.misses * 2 - state.hesitations * 4, 35, 99);
    const excuse = clamp(62 + state.misses * 3 + state.rageBursts * 5, 60, 98);

    let title = "নিষেধাজ্ঞা-চালিত কৌতূহলী প্রাণী";
    let roast = "“করবেন না” শুনে আপনি “একবার করে দেখি” বোঝেন। ভাষাবিজ্ঞানীরা হতাশ।";
    if (state.phoneShakes >= 3) {
      title = "পকেট-সাইজ মানব ভূমিকম্প";
      roast = "বাটন চাপা যথেষ্ট ছিল না—পুরো ফোনটাকেই লাচ্ছির গ্লাস বানিয়ে ফেলেছেন।";
    } else if (state.rageBursts >= 1 || state.rapidClicks >= 5) {
      title = "টার্বো-আঙুলের আবেগী যোদ্ধা";
      roast = "আপনি সিদ্ধান্ত নেন দ্রুত, চাপেন আরও দ্রুত, তারপর বলেন—‘আসলে পরীক্ষা করছিলাম।’";
    } else if (state.hesitations >= 3) {
      title = "চাপ দেওয়ার আগে কমিটি-ডাকা দার্শনিক";
      roast = "প্রতিটি ক্লিকের আগে আপনার মাথায় সভা বসে। সিদ্ধান্ত একই, শুধু নাশতা শেষ হয়।";
    } else if (state.misses >= 6) {
      title = "আত্মবিশ্বাসী বাটন-বিমুখ নিশানাবাজ";
      roast = "বাটনকে কম, আশপাশকে বেশি চাপ দিয়েছেন। লক্ষ্যভেদ নয়—এটা লক্ষ্যকে স্বাধীনতা দেওয়া।";
    } else if (state.misses >= 3) {
      title = "কৌতূহলী আঙুলের পথহারা পর্যটক";
      roast = "গন্তব্য একটা বাটন ছিল। আপনি আশপাশও ঘুরে দেখলেন—ভ্রমণপিপাসু মন!";
    }

    let verdict = "রায়: বাটন জিতেছে। আপনি অবশ্য বলবেন, ‘আমি ইচ্ছা করেই হেরেছি।’";
    if (state.phoneShakes >= 3) {
      verdict = "রায়: বাটন জিতেছে, ফোন মাথা ঘুরে বসে আছে, আর আপনি বলছেন—‘আমি তো আলতো নেড়েছি।’";
    } else if (state.hesitations > state.rapidClicks) {
      verdict = "রায়: আপনি অনেক ভেবেছেন। বাটন অপেক্ষা করেছে। শেষে দুজনেই যা হওয়ার তাই করেছেন।";
    } else if (state.rageBursts) {
      verdict = "রায়: বাটন জিতেছে, কিন্তু আপনার আঙুল আপিল করার আগেই আরও তিনবার চাপ দিয়েছে।";
    } else if (state.misses >= 5) {
      verdict = "রায়: বাটন জিতেছে। পাশের নিরীহ জায়গাগুলো বিনা কারণে চাপ খেয়েছে।";
    }

    let prescription = "‘চাপ দেব না’ বলার পর ফোনটা দুহাতে পেছনে ধরুন। প্রয়োজনে হাত দুটোকে আলাদা কক্ষে রাখুন।";
    if (state.phoneShakes >= 3) {
      prescription = "ফোনটিকে সমতল জায়গায় শুইয়ে দিন। নিজে পাঁচ মিনিট ভূমিকম্পমুক্ত এলাকায় বসুন।";
    } else if (state.rageBursts || state.rapidClicks >= 5) {
      prescription = "আঙুলটিকে পাঁচ মিনিট এয়ারপ্লেন মোডে রাখুন। চার্জার নয়—এক কাপ চা দিন।";
    } else if (state.hesitations >= 3) {
      prescription = "ছোট সিদ্ধান্তের আগে আন্তর্জাতিক সম্মেলন ডাকা বন্ধ করুন। চায়ের খরচ কমবে।";
    } else if (state.misses >= 5) {
      prescription = "চাপার আগে বাটন কোথায়—এই মৌলিক তথ্যটি চোখ দিয়ে যাচাই করুন।";
    }

    const ending = determineEnding();
    return { curiosity, patience, impulse, excuse, title, roast, verdict, prescription, ending, playerType: state.playerType };
  }

  function buildReport() {
    const report = calculateReport();
    state.report = report;
    const serial = (state.clicks * 37 + state.misses * 11 + state.hesitations * 19 + state.phoneShakes * 23) % 1000;
    ui.reportSerial.textContent = `নং ${bn(String(serial).padStart(3, "0"))}`;
    ui.endingIcon.textContent = report.ending.icon;
    ui.endingName.textContent = report.ending.name;
    ui.endingText.textContent = report.ending.text;
    ui.personalityTitle.textContent = report.title;
    ui.personalityRoast.textContent = `“${report.roast.replace(/^“|”$/g, "") }”`;
    ui.curiosityValue.textContent = `${bn(report.curiosity)}%`;
    ui.patienceValue.textContent = `${bn(report.patience)}%`;
    ui.impulseValue.textContent = `${bn(report.impulse)}%`;
    ui.excuseValue.textContent = `${bn(report.excuse)}%`;
    ui.finalClicks.textContent = bn(state.clicks);
    ui.finalMisses.textContent = bn(state.misses);
    ui.finalHesitations.textContent = bn(state.hesitations);
    ui.finalShakes.textContent = bn(state.phoneShakes);
    ui.recordCompare.textContent = reportComparison(report);
    ui.reportVerdict.textContent = report.verdict;
    ui.prescriptionText.textContent = report.prescription;
    saveRunPath();
    const snapshot = {
      curiosity: report.curiosity,
      patience: report.patience,
      impulse: report.impulse,
      excuse: report.excuse,
      ending: report.ending.name,
      recordedAt: Date.now()
    };
    storage.set("চাপ-শেষ-রিপোর্ট", snapshot);
    state.previousReport = snapshot;
  }

  function showReport() {
    ui.fakeAlert.classList.remove("show");
    ui.reportOverlay.classList.add("show");
    ui.reportOverlay.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    ui.reportCard.tabIndex = -1;
    ui.reportCard.focus({ preventScroll: true });
    audio.chime();
    later(() => {
      ui.curiosityBar.style.width = `${state.report.curiosity}%`;
      ui.patienceBar.style.width = `${state.report.patience}%`;
      ui.impulseBar.style.width = `${state.report.impulse}%`;
      ui.excuseBar.style.width = `${state.report.excuse}%`;
    }, 300);
  }

  function reportSummary() {
    const report = state.report || calculateReport();
    return [
      "🧠 আমার চাপ-নিস-না রিপোর্ট",
      `সমাপ্তি: ${report.ending.name}`,
      `স্মার্ট ধরন: ${report.playerType}`,
      `উপাধি: ${report.title}`,
      `রোস্ট: ${report.roast}`,
      `কৌতূহল মাত্রা: ${bn(report.curiosity)}%`,
      `ধৈর্য শক্তি: ${bn(report.patience)}%`,
      `হুটহাট সিদ্ধান্ত: ${bn(report.impulse)}%`,
      `চাপ: ${bn(state.clicks)} বার | মিস: ${bn(state.misses)} বার | গভীর ভাব: ${bn(state.hesitations)} বার | ফোন ঝাঁকি: ${bn(state.phoneShakes)} বার`,
      report.verdict,
      `ভুয়া ডাক্তারের পরামর্শ: ${report.prescription}`,
      "ভালো খবর: হাসলে পরীক্ষায় পাস!",
      "এই মানসিক অত্যাচারের কারিগর: Rafiul Islam",
      "https://tinyurl.com/aboutrafi"
    ].join("\n");
  }

  async function copySummary() {
    const text = reportSummary();
    let copied = false;
    try {
      await navigator.clipboard.writeText(text);
      copied = true;
    } catch (_) {
      const area = document.createElement("textarea");
      area.value = text;
      area.style.position = "fixed";
      area.style.opacity = "0";
      document.body.appendChild(area);
      area.select();
      copied = document.execCommand("copy");
      area.remove();
    }
    ui.copyButton.innerHTML = copied ? "<span aria-hidden=\"true\">✓</span> কপি হয়েছে—এবার ভাব নিন" : "কপি হলো না—স্ক্রিনশটই ভরসা";
    showToast(copied ? "রিপোর্ট কপি হয়েছে। প্রমাণ এখন আপনার হাতেই।" : "কপি বাধা পেয়েছে। বাটনের ষড়যন্ত্র হতে পারে।");
    later(() => { ui.copyButton.innerHTML = "<span aria-hidden=\"true\">▣</span> সামারি কপি করুন"; }, 2600);
  }

  function drawRoundedRect(context, x, y, width, height, radius) {
    const r = Math.min(radius, width / 2, height / 2);
    context.beginPath();
    context.moveTo(x + r, y);
    context.arcTo(x + width, y, x + width, y + height, r);
    context.arcTo(x + width, y + height, x, y + height, r);
    context.arcTo(x, y + height, x, y, r);
    context.arcTo(x, y, x + width, y, r);
    context.closePath();
  }

  function drawWrappedText(context, text, x, y, maxWidth, lineHeight, maxLines = 4) {
    const words = String(text).split(/\s+/);
    const lines = [];
    let line = "";
    words.forEach((word) => {
      const testLine = line ? `${line} ${word}` : word;
      if (context.measureText(testLine).width > maxWidth && line) {
        lines.push(line);
        line = word;
      } else {
        line = testLine;
      }
    });
    if (line) lines.push(line);
    const visible = lines.slice(0, maxLines);
    visible.forEach((item, index) => context.fillText(item, x, y + index * lineHeight));
    return y + visible.length * lineHeight;
  }

  async function createReportImageBlob() {
    const report = state.report || calculateReport();
    if (document.fonts && document.fonts.ready) await document.fonts.ready;
    const canvas = document.createElement("canvas");
    canvas.width = 1080;
    canvas.height = 1350;
    const context = canvas.getContext("2d");
    const ink = "#182a31";
    const cream = "#fffaf1";
    const coral = "#ff5f4d";
    const yellow = "#ffc94b";
    const mint = "#98e3c2";
    const purple = "#7867da";

    context.fillStyle = ink;
    context.fillRect(0, 0, canvas.width, canvas.height);
    context.fillStyle = yellow;
    context.fillRect(38, 38, 1004, 1274);
    context.fillStyle = cream;
    context.fillRect(26, 26, 1004, 1274);
    context.strokeStyle = ink;
    context.lineWidth = 5;
    context.strokeRect(26, 26, 1004, 1274);

    context.fillStyle = coral;
    drawRoundedRect(context, 72, 72, 78, 78, 24);
    context.fill();
    context.strokeStyle = ink;
    context.lineWidth = 4;
    context.stroke();
    context.fillStyle = ink;
    context.font = "900 33px 'Noto Sans Bengali', 'Hind Siliguri', sans-serif";
    context.fillText("☻", 95, 122);
    context.font = "900 54px 'Noto Sans Bengali', 'Hind Siliguri', sans-serif";
    context.fillText("চাপ-নিস-না রিপোর্ট", 174, 126);
    context.font = "700 20px 'Hind Siliguri', sans-serif";
    context.fillStyle = "#496068";
    context.fillText(`ফাঁদ কোড: ${state.seed}  •  আচরণ গবেষণা বিভাগ`, 74, 176);

    context.fillStyle = "rgba(120,103,218,.14)";
    drawRoundedRect(context, 72, 210, 936, 126, 22);
    context.fill();
    context.strokeStyle = purple;
    context.lineWidth = 3;
    context.stroke();
    context.fillStyle = purple;
    context.font = "800 20px 'Hind Siliguri', sans-serif";
    context.fillText("আপনার আচরণে পাওয়া সমাপ্তি", 98, 244);
    context.fillStyle = ink;
    context.font = "900 34px 'Noto Sans Bengali', 'Hind Siliguri', sans-serif";
    context.fillText(`${report.ending.icon}  ${report.ending.name}`, 98, 286);
    context.font = "600 19px 'Hind Siliguri', sans-serif";
    context.fillStyle = "#496068";
    drawWrappedText(context, report.ending.text, 98, 318, 850, 26, 2);

    context.fillStyle = "rgba(255,201,75,.2)";
    drawRoundedRect(context, 72, 365, 936, 178, 22);
    context.fill();
    context.strokeStyle = ink;
    context.lineWidth = 3;
    context.stroke();
    context.fillStyle = "#167c79";
    context.font = "800 18px 'Hind Siliguri', sans-serif";
    context.fillText("আজকের বৈজ্ঞানিক উপাধি", 98, 400);
    context.fillStyle = ink;
    context.font = "900 34px 'Noto Sans Bengali', 'Hind Siliguri', sans-serif";
    context.fillText(report.title, 98, 446);
    context.font = "600 22px 'Hind Siliguri', sans-serif";
    context.fillStyle = "#496068";
    drawWrappedText(context, `“${report.roast.replace(/^“|”$/g, "")}”`, 98, 487, 850, 31, 2);

    const bars = [
      ["কৌতূহল মাত্রা", report.curiosity, coral],
      ["ধৈর্য শক্তি", report.patience, mint],
      ["হুটহাট সিদ্ধান্ত", report.impulse, yellow],
      ["‘আমি তো এমনিই’ অজুহাত", report.excuse, purple]
    ];
    bars.forEach(([label, value, color], index) => {
      const y = 585 + index * 92;
      context.fillStyle = ink;
      context.font = "700 21px 'Hind Siliguri', sans-serif";
      context.fillText(label, 76, y);
      context.textAlign = "right";
      context.font = "900 22px 'Noto Sans Bengali', sans-serif";
      context.fillText(`${bn(value)}%`, 1004, y);
      context.textAlign = "left";
      context.fillStyle = "rgba(24,42,49,.08)";
      drawRoundedRect(context, 76, y + 17, 928, 22, 11);
      context.fill();
      context.fillStyle = color;
      drawRoundedRect(context, 76, y + 17, 928 * (value / 100), 22, 11);
      context.fill();
      context.strokeStyle = ink;
      context.lineWidth = 2;
      drawRoundedRect(context, 76, y + 17, 928, 22, 11);
      context.stroke();
    });

    const stats = [
      [bn(state.clicks), "বার চাপ"],
      [bn(state.misses), "বার মিস"],
      [bn(state.hesitations), "বার গভীর ভাব"],
      [bn(state.phoneShakes), "বার ফোন ঝাঁকি"]
    ];
    context.strokeStyle = "rgba(24,42,49,.25)";
    context.lineWidth = 2;
    context.beginPath();
    context.moveTo(76, 958);
    context.lineTo(1004, 958);
    context.moveTo(76, 1060);
    context.lineTo(1004, 1060);
    context.stroke();
    stats.forEach(([value, label], index) => {
      const x = 76 + index * 232 + 116;
      context.textAlign = "center";
      context.fillStyle = ink;
      context.font = "900 30px 'Noto Sans Bengali', sans-serif";
      context.fillText(value, x, 1004);
      context.fillStyle = "#496068";
      context.font = "600 16px 'Hind Siliguri', sans-serif";
      context.fillText(label, x, 1035);
    });
    context.textAlign = "left";

    context.fillStyle = "rgba(152,227,194,.18)";
    drawRoundedRect(context, 76, 1090, 928, 100, 18);
    context.fill();
    context.strokeStyle = "#167c79";
    context.setLineDash([8, 7]);
    context.stroke();
    context.setLineDash([]);
    context.fillStyle = "#167c79";
    context.font = "800 17px 'Hind Siliguri', sans-serif";
    context.fillText("ভুয়া ডাক্তারের আসল পরামর্শ", 98, 1123);
    context.fillStyle = ink;
    context.font = "600 18px 'Hind Siliguri', sans-serif";
    drawWrappedText(context, report.prescription, 98, 1155, 860, 25, 2);

    context.fillStyle = ink;
    context.font = "700 18px 'Hind Siliguri', sans-serif";
    context.fillText("এই মানসিক অত্যাচারের কারিগর: Rafiul Islam", 76, 1242);
    context.textAlign = "right";
    context.fillStyle = coral;
    context.fillText("tinyurl.com/aboutrafi", 1004, 1242);
    context.textAlign = "left";
    context.fillStyle = "#496068";
    context.font = "500 15px 'Hind Siliguri', sans-serif";
    context.fillText("চাপ নিস না ভাই • ছবিটি শেয়ার করলে বন্ধুত্বের দায় আপনার", 76, 1278);

    return new Promise((resolve) => canvas.toBlob(resolve, "image/png", .95));
  }

  async function downloadReportImage() {
    const blob = await createReportImageBlob();
    if (!blob) {
      showToast("ছবি বানাতে গিয়ে ক্যানভাস নিজেই ওভারথিংক করেছে। আবার চেষ্টা করুন।");
      return;
    }
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `chap-nis-na-report-${state.seed}.png`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 1200);
    showToast("রিপোর্টের ছবি তৈরি হয়েছে। এখন প্রমাণ লুকানোর উপায় নেই।");
  }

  async function shareReportImage() {
    const blob = await createReportImageBlob();
    if (!blob) return;
    const file = new File([blob], `চাপ-নিস-না-${state.seed}.png`, { type: "image/png" });
    try {
      if (navigator.share && (!navigator.canShare || navigator.canShare({ files: [file] }))) {
        await navigator.share({ title: "আমার চাপ-নিস-না রিপোর্ট", text: reportSummary(), files: [file] });
        showToast("রিপোর্ট শেয়ার হয়েছে। আত্মসম্মান এখন পাবলিক সম্পত্তি।");
      } else {
        await downloadReportImage();
        showToast("শেয়ার সুবিধা নেই, তাই ছবিটি নামিয়ে দিলাম। এখন হাতে হাতে ছড়ান।");
      }
    } catch (error) {
      if (!error || error.name !== "AbortError") showToast("শেয়ার হলো না। রিপোর্ট আপাতত পরিবারের সম্মান রক্ষা করেছে।");
    }
  }

  function resetGame() {
    clearGameTimers();
    Object.assign(state, {
      clicks: 0,
      misses: 0,
      hesitations: 0,
      rapidClicks: 0,
      rageBursts: 0,
      decoyClicks: 0,
      tiltMoves: 0,
      slowClicks: 0,
      stage: 1,
      startedAt: Date.now(),
      lastActionAt: Date.now(),
      lastHesitationAt: 0,
      lastClickAt: 0,
      lastRageAlertAt: 0,
      recentClicks: [],
      dodgeCount: 0,
      lastDodgeAt: 0,
      undoAttempts: 0,
      roastIndex: -1,
      hiddenAt: 0,
      phoneShakes: 0,
      lastShakeAt: 0,
      lastMotion: null,
      motionOriginalLabel: null,
      orientationBaseline: null,
      lastTiltAt: 0,
      lastTiltCalloutAt: 0,
      rngState: hashString(state.seed),
      fxRngState: hashString(`${state.seed}-দৃশ্য`),
      runPath: [],
      playerType: "কৌতূহলী ভাই",
      directorScores: { rage: 0, thinker: 0, explorer: 0, earthquake: 0 },
      lastDirectorAt: 0,
      achievements: new Set(),
      ended: false,
      report: null
    });
    ui.reportOverlay.classList.remove("show");
    ui.reportOverlay.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    ui.fakeAlert.classList.remove("show");
    ui.toast.classList.remove("show");
    hideMotionInvite();
    ui.achievement.classList.remove("show");
    ui.heckler.classList.remove("show");
    ui.heckler.setAttribute("aria-hidden", "true");
    ui.undoBait.className = "undo-bait";
    ui.undoTitle.textContent = "সব ক্লিক ফেরত নিন";
    ui.undoHint.textContent = "১০০% ভুয়া সুবিধা";
    ui.extraRoastButton.textContent = "↻ আরেকটা রোস্ট";
    ui.joyLayer.innerHTML = "";
    ui.crackOverlay.classList.remove("show");
    ui.scanner.classList.remove("show");
    clearDecoys();
    ui.particleLayer.innerHTML = "";
    ui.ghostButton.classList.remove("show");
    ui.buttonHome.className = "button-home";
    ui.mainButton.className = "overthink-button";
    ui.mainButton.removeAttribute("style");
    ui.playfield.className = "playfield";
    ui.playfield.style.setProperty("--field-tilt", "0deg");
    centerButton();
    setLabel("চাপ নিস না ভাই");
    say("ভাই, গোল জিনিস দেখলেই চাপতে হয় নাকি?");
    setAlibi(alibis[0]);
    setMood(1, "শান্ত 😊");
    updateConscience(0);
    document.title = "চাপ নিস না ভাই";
    ui.chapterNumber.textContent = chapters[1].number;
    ui.chapterName.textContent = chapters[1].name;
    ui.clickCount.textContent = "০";
    ui.missCount.textContent = "০";
    ui.thinkCount.textContent = "০";
    ui.finalShakes.textContent = "০";
    ui.curiosityBar.style.width = "0";
    ui.patienceBar.style.width = "0";
    ui.impulseBar.style.width = "0";
    ui.excuseBar.style.width = "0";
    initDailyChallenge();
    renderAchievementCabinet();
    ui.replayButton.focus({ preventScroll: true });
    later(() => ui.mainButton.focus({ preventScroll: true }), 120);
    later(startGhostReplay, 500);
  }

  function toggleSound() {
    state.soundEnabled = !state.soundEnabled;
    ui.soundToggle.classList.toggle("muted", !state.soundEnabled);
    ui.soundToggle.setAttribute("aria-pressed", String(!state.soundEnabled));
    ui.soundToggle.setAttribute("aria-label", state.soundEnabled ? "শব্দ বন্ধ করুন" : "শব্দ চালু করুন");
    ui.soundText.textContent = state.soundEnabled ? "শব্দ চালু" : "শব্দ বন্ধ";
    if (state.soundEnabled) {
      audio.ensure();
      audio.chime();
      showToast("শব্দ চালু। বাটনের নাটক এখন শোনাও যাবে।");
    } else {
      showToast("শব্দ বন্ধ। বাটন এখন নিঃশব্দে নাটক করবে।");
    }
  }

  ui.mainButton.addEventListener("click", handleMainClick);
  ui.mainButton.addEventListener("pointerleave", () => {
    if (!state.ended && state.stage < 4) ui.mainButton.classList.remove("panic");
  });
  ui.playfield.addEventListener("pointermove", handlePointerMove, { passive: true });
  ui.playfield.addEventListener("pointerdown", handleMiss);
  ui.undoBait.addEventListener("pointerdown", (event) => event.stopPropagation());
  ui.undoBait.addEventListener("click", handleFakeUndo);
  ui.alertClose.addEventListener("click", () => ui.fakeAlert.classList.remove("show"));
  ui.motionToggle.addEventListener("click", toggleMotionMode);
  ui.hapticToggle.addEventListener("click", toggleHaptics);
  ui.enableMotion.addEventListener("click", enableMotionMode);
  ui.dismissMotion.addEventListener("click", () => {
    hideMotionInvite();
    showToast("ঠিক আছে ভাই। বাটন আজকের মতো বেঁচে গেল। উপরের 〰 চিহ্ন থেকে পরে চালাতে পারিস।", 3200);
  });
  ui.soundToggle.addEventListener("click", toggleSound);
  ui.replayButton.addEventListener("click", resetGame);
  ui.copyButton.addEventListener("click", copySummary);
  ui.downloadReportButton.addEventListener("click", downloadReportImage);
  ui.shareReportButton.addEventListener("click", shareReportImage);
  ui.extraRoastButton.addEventListener("click", cycleExtraRoast);
  ui.cabinetButton.addEventListener("click", openCabinet);
  ui.cabinetClose.addEventListener("click", closeCabinet);
  ui.cabinetBackdrop.addEventListener("click", closeCabinet);
  ui.friendChallengeButton.addEventListener("click", shareFriendChallenge);
  ui.calmModeButton.addEventListener("click", toggleCalmMode);
  ui.installButton.addEventListener("click", installApp);
  window.addEventListener("resize", () => {
    if (state.stage === 2) centerButton();
    state.orientationBaseline = null;
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && ui.cabinetOverlay.classList.contains("show")) closeCabinet();
  });
  $(".brand").addEventListener("click", () => {
    if (state.clicks > 0 && !state.ended) {
      audio.pop();
      showToast("লোগোকেও চাপলেন! আপনার আঙুল সত্যিই সবার সঙ্গে মিশুক।");
      setAlibi("ওটা বাটন না জানতাম। তবু গোল ছিল।");
    }
  });
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      state.hiddenAt = Date.now();
      document.title = "এই যে ভাই! পালালি নাকি? 👀";
      return;
    }
    document.title = "চাপ নিস না ভাই";
    if (!state.ended) {
      const awayFor = state.hiddenAt ? Date.now() - state.hiddenAt : 0;
      state.lastActionAt = Date.now();
      if (awayFor > 3500 && state.clicks > 0) {
        say("ফিরে এলেন? বাটন কাউকে বলেনি। প্রায় কাউকেই না।", "whisper");
        setAlibi("আমি পালাইনি—অন্য ট্যাবে জরুরি সভা ছিল।");
        showToast("ট্যাব বদলালেও কৌতূহলের রেকর্ড বদলায় না। দুঃখিত।");
      }
    }
  });
  initializeSmartFeatures();
  startBootSequence();
  window.setInterval(registerHesitation, 1100);
})();
