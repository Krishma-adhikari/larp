/**
 * FOUR DAYS — Multilingual Female Voice Narration Service
 *
 * Uses the browser's built-in Web Speech API with smart female voice matching
 * across English, Hindi, and Nepali, plus a strict speech watchdog so talking
 * animations never remain stuck if a browser drops `onend`.
 */

const FEMALE_HINTS = [
  'female', 'woman', 'girl', 'zira', 'heera', 'kalpana', 'swara', 'neerja',
  'priya', 'kavya', 'lekha', 'veena', 'aditi', 'raveena', 'aria', 'samantha',
  'karen', 'moira', 'tessa', 'fiona', 'susan', 'hazel', 'sonia', 'libby',
  'natasha', 'sangeeta', 'ananya', 'meera', 'maya', 'google हिन्दी',
  'google uk english female', 'google us english', 'hem', 'neha',
];

const MALE_HINTS = [
  'male', 'david', 'mark', 'ravi', 'hemant', 'prabhat', 'madhur', 'richard',
  'george', 'daniel', 'alex', 'fred', 'thomas', 'oliver', 'guy', 'ryan',
];

const LANG_LOCALES = {
  en: ['en-IN', 'en-GB', 'en-US', 'en'],
  hi: ['hi-IN', 'hi'],
  ne: ['ne-NP', 'ne', 'hi-IN', 'hi'],
};

const ROLE_PROSODY = {
  meera: { rate: 0.96, pitch: 1.08 },
  yukta: { rate: 1.01, pitch: 1.16 },
  ananya: { rate: 1.04, pitch: 1.2 },
  maa: { rate: 0.9, pitch: 0.97 },
  shalini: { rate: 0.94, pitch: 1.03 },
  riya: { rate: 1.04, pitch: 1.24 },
  dadi: { rate: 0.84, pitch: 0.9 },
  shopkeeper: { rate: 0.94, pitch: 0.96 },
  narrator: { rate: 0.93, pitch: 1.04 },
};

class VoiceService {
  constructor() {
    this.voices = [];
    this.supported = typeof window !== 'undefined' && 'speechSynthesis' in window;
    this.activeCallbacks = null;
    this.currentId = 0;
    this.watchdogTimer = null;
    this.maxTimer = null;
    this.startTimer = null;

    if (this.supported) {
      this.refreshVoices();
      window.speechSynthesis.addEventListener?.('voiceschanged', () => this.refreshVoices());
    }
  }

  clearTimers() {
    if (this.watchdogTimer) clearInterval(this.watchdogTimer);
    if (this.maxTimer) clearTimeout(this.maxTimer);
    if (this.startTimer) clearTimeout(this.startTimer);
    this.watchdogTimer = null;
    this.maxTimer = null;
    this.startTimer = null;
  }

  refreshVoices() {
    if (!this.supported) return [];
    try {
      this.voices = window.speechSynthesis.getVoices() || [];
    } catch {
      this.voices = [];
    }
    return this.voices;
  }

  scoreVoice(voice, targetLocale) {
    const lang = (voice.lang || '').toLowerCase();
    const name = (voice.name || '').toLowerCase();
    const target = targetLocale.toLowerCase();

    let score = 0;
    if (lang === target) score += 100;
    else if (lang.startsWith(target.split('-')[0])) score += 60;
    else return -1000;

    if (FEMALE_HINTS.some((h) => name.includes(h))) score += 45;
    if (MALE_HINTS.some((h) => name.includes(h))) score -= 60;
    if (name.includes('natural') || name.includes('neural') || name.includes('online')) score += 25;
    if (name.includes('google')) score += 12;
    return score;
  }

  pickVoice(lang = 'en') {
    const voices = this.voices.length ? this.voices : this.refreshVoices();
    if (!voices.length) return { voice: null, exactLang: false };

    const locales = LANG_LOCALES[lang] || LANG_LOCALES.en;
    for (let i = 0; i < locales.length; i += 1) {
      const locale = locales[i];
      const ranked = voices
        .map((v) => ({ v, score: this.scoreVoice(v, locale) }))
        .filter((x) => x.score > -500)
        .sort((a, b) => b.score - a.score);
      if (ranked.length > 0) {
        const isExact = locale.startsWith(lang);
        return { voice: ranked[0].v, exactLang: isExact };
      }
    }
    return { voice: null, exactLang: false };
  }

  getLanguageVoiceStatus(lang = 'en') {
    if (!this.supported) return { available: false, label: 'Unsupported browser', exact: false };
    const { voice, exactLang } = this.pickVoice(lang);
    if (!voice) return { available: false, label: 'Subtitle mode', exact: false };
    return {
      available: true,
      exact: exactLang,
      label: voice.name,
      lang: voice.lang,
    };
  }

  finishToken(token) {
    if (this.currentId !== token) return;
    this.currentId += 1;
    this.clearTimers();
    const cb = this.activeCallbacks;
    this.activeCallbacks = null;
    if (cb?.onEnd) cb.onEnd();
  }

  stop() {
    this.currentId += 1;
    this.clearTimers();
    if (this.supported) {
      try {
        window.speechSynthesis.cancel();
      } catch {
        // ignore cancel errors
      }
    }
    const cb = this.activeCallbacks;
    this.activeCallbacks = null;
    if (cb?.onEnd) cb.onEnd();
  }

  speak(text, { lang = 'en', speaker = 'narrator', volume = 0.9, muted = false, onStart, onEnd } = {}) {
    this.stop();
    if (!text || muted || !this.supported || volume <= 0.01) {
      if (onEnd) onEnd();
      return;
    }

    const token = this.currentId;
    const { voice } = this.pickVoice(lang);
    const prosody = ROLE_PROSODY[speaker] || ROLE_PROSODY.narrator;
    const wordCount = Math.max(1, text.trim().split(/\s+/).length);
    const maxExpectedMs = Math.max(15000, wordCount * 1200);

    try {
      const utter = new SpeechSynthesisUtterance(text);
      const targetLocales = LANG_LOCALES[lang] || LANG_LOCALES.en;
      utter.lang = voice?.lang || targetLocales[0];
      if (voice) utter.voice = voice;
      utter.volume = Math.max(0, Math.min(1, volume));
      utter.rate = prosody.rate;
      utter.pitch = prosody.pitch;

      this.activeCallbacks = { onEnd };
      let started = false;

      utter.onstart = () => {
        if (this.currentId !== token) return;
        started = true;
        if (onStart) onStart();

        // Watchdog guards against Chromium's dropped-onend bug so character
        // talking animations never stay stuck during silence.
        this.watchdogTimer = setInterval(() => {
          if (this.currentId !== token) return;
          if (!window.speechSynthesis.speaking && !window.speechSynthesis.pending) {
            this.finishToken(token);
          }
        }, 90);
      };

      utter.onpause = () => {
        if (this.currentId === token) onEnd?.();
      };
      utter.onresume = () => { if(this.currentId === token) onStart?.() };
      utter.onend = () => this.finishToken(token);
      utter.onerror = () => this.finishToken(token);

      // Absolute safety timeout if browser synthesis stalls silently
      this.maxTimer = setTimeout(() => {
        if(this.currentId===token)this.stop();
      }, maxExpectedMs);

      // Small delay after cancel prevents Chrome/Edge swallowed utterances
      this.startTimer = setTimeout(() => {
        if (this.currentId !== token) return;
        try { window.speechSynthesis.speak(utter); } catch { this.finishToken(token); return; }
        // If browser doesn't start speaking within 900ms (e.g. blocked), clean up
        setTimeout(() => {
          if (this.currentId === token && !started && !window.speechSynthesis.speaking) {
            this.stop();
          }
        }, 4000);
      }, 45);
    } catch {
      this.finishToken(token);
    }
  }
}

export const voiceService = new VoiceService();
