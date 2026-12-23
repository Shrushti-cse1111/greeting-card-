/**
 * Merry Christmas — Interactive 3D Greeting Card
 * Standalone ES Module (works with Vite AND directly on any static host with no build step)
 * Made by Shrushti Angadi, Computer Engineering, PCCOER
 */

import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

/* ==========================================================================
   1. Constants, Gifts, Presents & 36 Original Heartfelt Wishes
   ========================================================================== */

const SANTA_GREETING =
  'Ho ho ho! Merry Christmas, my friend! May all your wishes come true!';

const STORAGE_KEYS = {
  presentOrder: 'xmas_pccoer_last_present_order_v1',
  wishOrder: 'xmas_pccoer_last_wish_slice_v1',
};

const GIFT_BOX_THEMES = [
  { name: 'Ruby', box: 0xb91c2c, css: '#b91c2c', ribbon: 0xf6d365, ribbonCss: '#f6d365', inside: 0x5c0e18 },
  { name: 'Emerald', box: 0x047857, css: '#047857', ribbon: 0xfde68a, ribbonCss: '#fde68a', inside: 0x064e3b },
  { name: 'Royal Purple', box: 0x6d28d9, css: '#6d28d9', ribbon: 0xe9d5ff, ribbonCss: '#e9d5ff', inside: 0x3b0764 },
  { name: 'Sapphire', box: 0x1d4ed8, css: '#1d4ed8', ribbon: 0xf5c84c, ribbonCss: '#f5c84c', inside: 0x1e3a8a },
  { name: 'Amber Gold', box: 0xc27803, css: '#c27803', ribbon: 0x991b1b, ribbonCss: '#991b1b', inside: 0x78350f },
  { name: 'Cranberry Rose', box: 0xbe185d, css: '#be185d', ribbon: 0xfef3c7, ribbonCss: '#fef3c7', inside: 0x701a3f },
];

const PRESENTS = [
  { id: 'bouquet', label: 'Flower Bouquet' },
  { id: 'teddy', label: 'Teddy Bear' },
  { id: 'chocolates', label: 'Chocolates' },
  { id: 'lantern', label: 'Glowing Lantern' },
  { id: 'star', label: 'Lucky Star' },
  { id: 'scroll', label: 'Scroll of Blessings' },
];

const WISHES = [
  'May your mornings begin with quiet peace and your evenings glow with laughter shared by people you adore.',
  'Wishing you bold courage for every dream you carry and gentle grace on every step that takes you there.',
  'May the year ahead surprise you with kindness from unexpected corners and reasons to smile without trying.',
  'Here is to warm conversations, cozy cups, and friendships that feel like home no matter the distance.',
  'May your hard work bloom into bright achievements and your curiosity always lead you to wonder.',
  'Wishing you restful nights, energetic mornings, and the freedom to pause and enjoy how far you have come.',
  'May every small act of love you give return to you multiplied in joy, comfort, and good fortune.',
  'May laughter echo through the rooms you love most and silence feel peaceful whenever you need to rest.',
  'Wishing you bright ideas that spark excitement and steady patience to watch your finest plans unfold.',
  'May you find magic in ordinary Tuesdays, beauty in changing seasons, and pride in your own growth.',
  'Here is to new adventures that widen your horizon and cherished memories you will retell for years.',
  'May good health guard every step of your journey and calm wisdom guide every choice you make.',
  'Wishing you heartfelt gratitude for today, joyful anticipation for tomorrow, and deep peace about yesterday.',
  'May your home stay bright with hope, fragrant with joy, and welcoming to everyone you hold dear.',
  'May you always feel deeply valued, genuinely heard, and surrounded by people who cheer for your success.',
  'Wishing you lucky breaks at just the right moments and the strength to turn detours into discoveries.',
  'May music sound sweeter, stories feel richer, and every sunset remind you how much light remains.',
  'Here is to fresh chapters filled with creativity, confidence, and opportunities worthy of your talents.',
  'May gentle patience soften tough days and sparkling celebration crown every milestone ahead.',
  'Wishing you loyal companions, honest laughter, and moments so lovely you wish time would slow down.',
  'May your heart stay light even in busy seasons and your spirit stay brave when trying something new.',
  'May good news find your doorstep often and small wonders catch your eye wherever you wander.',
  'Wishing you clarity of mind, warmth of spirit, and effortless energy for the projects that inspire you.',
  'May you celebrate your small victories proudly and always trust the quiet brilliance inside you.',
  'Here is to starry skies, soft blankets, and a calendar filled with gatherings that lift your soul.',
  'May generosity flow effortlessly around you and kindness always be the language spoken at your table.',
  'Wishing you peaceful travels, safe returns, and a heart that feels grounded wherever you go.',
  'May every challenge ahead reveal a hidden strength and bring you closer to what truly matters.',
  'May your creativity run wild, your curiosity stay young, and your joy outshine every passing cloud.',
  'Wishing you sweet surprises, timeless songs, and quiet moments of pure delight this winter.',
  'May warmth follow you from this festive season into every spring, summer, and autumn to come.',
  'Here is to letting go of yesterday’s worries and welcoming the new year with an open, hopeful heart.',
  'May you always have enough comfort to rest, enough spark to create, and enough love to share freely.',
  'Wishing you radiant confidence, bright friendships, and memories shimmering like fresh snow in sunlight.',
  'May your kindness leave gentle footprints everywhere you go and bring lasting light into the world.',
  'May every sincere wish tucked inside your heart find its own joyful way of coming true this year.',
];

const PRESENT_SVGS = {
  bouquet: `<svg viewBox="0 0 80 80" width="64" height="64">
    <polygon points="24,42 56,42 40,74" fill="#d6b48c" stroke="#92400e" stroke-width="1.8"/>
    <path d="M24,42 Q40,36 56,42" fill="none" stroke="#6d28d9" stroke-width="4" stroke-linecap="round"/>
    <circle cx="30" cy="30" r="9" fill="#dc2626"/><circle cx="30" cy="30" r="3.5" fill="#fde68a"/>
    <circle cx="50" cy="30" r="9" fill="#9333ea"/><circle cx="50" cy="30" r="3.5" fill="#fef08a"/>
    <circle cx="40" cy="20" r="10" fill="#ec4899"/><circle cx="40" cy="20" r="4" fill="#fef3c7"/>
    <circle cx="24" cy="40" r="6" fill="#059669"/><circle cx="56" cy="40" r="6" fill="#047857"/>
    <path d="M35,54 Q40,58 45,54" fill="none" stroke="#b91c2c" stroke-width="2.5"/>
  </svg>`,
  teddy: `<svg viewBox="0 0 80 80" width="64" height="64">
    <circle cx="25" cy="22" r="8" fill="#b4743f"/><circle cx="25" cy="22" r="4" fill="#e6be98"/>
    <circle cx="55" cy="22" r="8" fill="#b4743f"/><circle cx="55" cy="22" r="4" fill="#e6be98"/>
    <ellipse cx="40" cy="54" rx="18" ry="19" fill="#b4743f"/>
    <ellipse cx="40" cy="56" rx="10" ry="11" fill="#e6be98"/>
    <circle cx="40" cy="32" r="16" fill="#c07f48"/>
    <ellipse cx="40" cy="37" rx="7" ry="5.5" fill="#e6be98"/>
    <circle cx="34" cy="29" r="2.2" fill="#1e293b"/><circle cx="46" cy="29" r="2.2" fill="#1e293b"/>
    <ellipse cx="40" cy="35" rx="2.8" ry="2" fill="#3f2414"/>
    <polygon points="40,46 31,42 31,50" fill="#b91c2c"/><polygon points="40,46 49,42 49,50" fill="#b91c2c"/>
    <circle cx="40" cy="46" r="2.5" fill="#f5c84c"/>
  </svg>`,
  chocolates: `<svg viewBox="0 0 80 80" width="64" height="64">
    <rect x="14" y="22" width="52" height="40" rx="8" fill="#701a3f" stroke="#d4af37" stroke-width="2.5"/>
    <rect x="20" y="28" width="40" height="28" rx="4" fill="#4a1029"/>
    <circle cx="30" cy="36" r="6" fill="#5c2d16"/><circle cx="40" cy="36" r="6" fill="#3b1d0d"/>
    <circle cx="50" cy="36" r="6" fill="#f5e6d3"/>
    <circle cx="30" cy="49" r="6" fill="#7c3f1c"/><circle cx="40" cy="49" r="6" fill="#d97706"/>
    <circle cx="50" cy="49" r="6" fill="#4e2612"/>
    <path d="M27,34 Q30,31 33,34" fill="none" stroke="#f6d365" stroke-width="1.3"/>
    <path d="M47,47 Q50,44 53,47" fill="none" stroke="#fde68a" stroke-width="1.3"/>
  </svg>`,
  lantern: `<svg viewBox="0 0 80 80" width="64" height="64">
    <circle cx="40" cy="14" r="5" fill="none" stroke="#d4af37" stroke-width="2.5"/>
    <path d="M24,26 L40,16 L56,26 Z" fill="#b48a28" stroke="#fde68a" stroke-width="1.2"/>
    <rect x="26" y="26" width="28" height="34" rx="4" fill="rgba(253,230,138,0.85)" stroke="#b48a28" stroke-width="3"/>
    <path d="M40,34 C46,42 46,50 40,52 C34,50 34,42 40,34 Z" fill="#f59e0b"/>
    <path d="M40,39 C43,43 43,48 40,50 C37,48 37,43 40,39 Z" fill="#fffbeb"/>
    <rect x="22" y="60" width="36" height="8" rx="3" fill="#926a19" stroke="#fde68a" stroke-width="1.2"/>
  </svg>`,
  star: `<svg viewBox="0 0 80 80" width="64" height="64">
    <polygon points="40,8 49,29 72,31 54,46 60,69 40,56 20,69 26,46 8,31 31,29" fill="#f5c84c" stroke="#fef3c7" stroke-width="2" stroke-linejoin="round"/>
    <polygon points="40,19 45,32 58,33 48,42 51,54 40,47 29,54 32,42 22,33 35,32" fill="#fde68a"/>
    <circle cx="40" cy="40" r="6" fill="#059669" stroke="#fffbeb" stroke-width="1.5"/>
  </svg>`,
  scroll: `<svg viewBox="0 0 80 80" width="64" height="64">
    <rect x="20" y="18" width="40" height="44" rx="4" fill="#fdf6e7" stroke="#d4af37" stroke-width="2"/>
    <rect x="14" y="14" width="52" height="9" rx="4.5" fill="#e9d5b0" stroke="#926a19" stroke-width="1.6"/>
    <rect x="14" y="57" width="52" height="9" rx="4.5" fill="#e9d5b0" stroke="#926a19" stroke-width="1.6"/>
    <line x1="28" y1="30" x2="52" y2="30" stroke="#92400e" stroke-width="1.8" stroke-linecap="round"/>
    <line x1="28" y1="38" x2="52" y2="38" stroke="#92400e" stroke-width="1.8" stroke-linecap="round"/>
    <line x1="28" y1="46" x2="45" y2="46" stroke="#92400e" stroke-width="1.8" stroke-linecap="round"/>
    <circle cx="49" cy="49" r="6" fill="#b91c2c" stroke="#f6d365" stroke-width="1.2"/>
  </svg>`,
};

/* ==========================================================================
   2. Cryptographic Fisher-Yates Shuffle & Non-Repeat localStorage Persistence
   ========================================================================== */

function cryptoRandomInt(maxExclusive) {
  if (maxExclusive <= 1) return 0;
  const buf = new Uint32Array(1);
  const cryptoObj = window.crypto || window.msCrypto;
  if (cryptoObj && typeof cryptoObj.getRandomValues === 'function') {
    const range = 0x100000000;
    const limit = Math.floor(range / maxExclusive) * maxExclusive;
    let value;
    do {
      cryptoObj.getRandomValues(buf);
      value = buf[0];
    } while (value >= limit);
    return value % maxExclusive;
  }
  return Math.floor(Math.random() * maxExclusive);
}

function fisherYatesShuffle(items) {
  const arr = items.slice();
  for (let i = arr.length - 1; i > 0; i--) {
    const j = cryptoRandomInt(i + 1);
    const tmp = arr[i];
    arr[i] = arr[j];
    arr[j] = tmp;
  }
  return arr;
}

function arraysEqual(a, b) {
  if (!Array.isArray(a) || !Array.isArray(b) || a.length !== b.length) return false;
  for (let i = 0; i < a.length; i++) {
    if (a[i] !== b[i]) return false;
  }
  return true;
}

function readStoredArray(key) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : null;
  } catch {
    return null;
  }
}

function saveStoredArray(key, arr) {
  try {
    localStorage.setItem(key, JSON.stringify(arr));
  } catch {
    // Ignore storage quota/private-mode errors gracefully
  }
}

function generateVisitOrders() {
  const lastPresentOrder = readStoredArray(STORAGE_KEYS.presentOrder);
  const basePresents = PRESENTS.map((_, i) => i);
  let presentOrder = fisherYatesShuffle(basePresents);
  for (let attempt = 0; attempt < 12 && arraysEqual(presentOrder, lastPresentOrder); attempt++) {
    presentOrder = fisherYatesShuffle(basePresents);
  }
  if (arraysEqual(presentOrder, lastPresentOrder)) {
    presentOrder = presentOrder.slice(1).concat(presentOrder[0]);
  }

  const lastWishSlice = readStoredArray(STORAGE_KEYS.wishOrder);
  const baseWishes = WISHES.map((_, i) => i);
  let wishPool = fisherYatesShuffle(baseWishes);
  for (let attempt = 0; attempt < 12 && arraysEqual(wishPool.slice(0, 6), lastWishSlice); attempt++) {
    wishPool = fisherYatesShuffle(baseWishes);
  }
  if (arraysEqual(wishPool.slice(0, 6), lastWishSlice)) {
    wishPool = wishPool.slice(1).concat(wishPool[0]);
  }
  const wishSelection = wishPool.slice(0, 6);

  saveStoredArray(STORAGE_KEYS.presentOrder, presentOrder);
  saveStoredArray(STORAGE_KEYS.wishOrder, wishSelection);

  return { presentOrder, wishSelection };
}

/* ==========================================================================
   3. Procedural Web Audio Engine (Carol of the Bells + Chimes + Speech Ducking)
   ========================================================================== */

const NOTE_FREQ = {
  D3: 146.83, Eb3: 155.56, F3: 174.61, G3: 196.0, A3: 220.0, Bb3: 233.08,
  C4: 261.63, D4: 293.66, Eb4: 311.13, F4: 349.23, Fsharp4: 369.99, G4: 392.0, A4: 440.0, Bb4: 466.16,
  C5: 523.25, D5: 587.33, Eb5: 622.25, F5: 698.46, Fsharp5: 739.99, G5: 783.99, A5: 880.0, Bb5: 932.33,
  C6: 1046.5, D6: 1174.66, Eb6: 1244.51, F6: 1396.91, G6: 1567.98,
};

// Classic 3/4 "Carol of the Bells" ostinato & melodic phrases in G minor
// Each event: [beatOffsetFromBarStart, noteName, durationBeats, velocity]
const CAROL_BARS = [
  // Intro ostinato (4 bars)
  { bass: 'G3', notes: [[0, 'Bb5', 0.9, 0.72], [1, 'A5', 0.45, 0.6], [1.5, 'Bb5', 0.45, 0.65], [2, 'G5', 0.9, 0.68]] },
  { bass: 'G3', notes: [[0, 'Bb5', 0.9, 0.72], [1, 'A5', 0.45, 0.6], [1.5, 'Bb5', 0.45, 0.65], [2, 'G5', 0.9, 0.68]] },
  { bass: 'F3', notes: [[0, 'Bb5', 0.9, 0.72], [1, 'A5', 0.45, 0.6], [1.5, 'Bb5', 0.45, 0.65], [2, 'G5', 0.9, 0.68]] },
  { bass: 'Eb3', notes: [[0, 'Bb5', 0.9, 0.72], [1, 'A5', 0.45, 0.6], [1.5, 'Bb5', 0.45, 0.65], [2, 'G5', 0.9, 0.68]] },

  // Descending counter-melody bars
  { bass: 'G3', harmony: 'G4', notes: [[0, 'Bb5', 0.9, 0.78], [1, 'A5', 0.45, 0.62], [1.5, 'Bb5', 0.45, 0.68], [2, 'G5', 0.9, 0.7]] },
  { bass: 'F3', harmony: 'F4', notes: [[0, 'Bb5', 0.9, 0.78], [1, 'A5', 0.45, 0.62], [1.5, 'Bb5', 0.45, 0.68], [2, 'G5', 0.9, 0.7]] },
  { bass: 'Eb3', harmony: 'Eb4', notes: [[0, 'Bb5', 0.9, 0.78], [1, 'A5', 0.45, 0.62], [1.5, 'Bb5', 0.45, 0.68], [2, 'G5', 0.9, 0.7]] },
  { bass: 'D3', harmony: 'D4', notes: [[0, 'Bb5', 0.9, 0.78], [1, 'A5', 0.45, 0.62], [1.5, 'Bb5', 0.45, 0.68], [2, 'G5', 0.9, 0.7]] },

  // Rising upper bell theme (D6 - C6 - D6 - Bb5)
  { bass: 'G3', harmony: 'Bb4', notes: [[0, 'D6', 0.9, 0.85], [1, 'C6', 0.45, 0.68], [1.5, 'D6', 0.45, 0.74], [2, 'Bb5', 0.9, 0.75]] },
  { bass: 'F3', harmony: 'A4', notes: [[0, 'D6', 0.9, 0.85], [1, 'C6', 0.45, 0.68], [1.5, 'D6', 0.45, 0.74], [2, 'Bb5', 0.9, 0.75]] },
  { bass: 'Eb3', harmony: 'G4', notes: [[0, 'D6', 0.9, 0.85], [1, 'C6', 0.45, 0.68], [1.5, 'D6', 0.45, 0.74], [2, 'Bb5', 0.9, 0.75]] },
  { bass: 'D3', harmony: 'Fsharp4', notes: [[0, 'D6', 0.9, 0.85], [1, 'C6', 0.45, 0.68], [1.5, 'D6', 0.45, 0.74], [2, 'Bb5', 0.9, 0.75]] },

  // High cascading bells (G6 - G6 - G6 - F6 - Eb6 - D6)
  { bass: 'G3', harmony: 'Bb4', notes: [[0, 'G6', 0.5, 0.82], [0.5, 'G6', 0.45, 0.74], [1, 'G6', 0.5, 0.8], [1.5, 'F6', 0.45, 0.72], [2, 'Eb6', 0.5, 0.76], [2.5, 'D6', 0.45, 0.74]] },
  { bass: 'C4', harmony: 'G4', notes: [[0, 'D6', 0.5, 0.8], [0.5, 'D6', 0.45, 0.72], [1, 'D6', 0.5, 0.78], [1.5, 'C6', 0.45, 0.7], [2, 'Bb5', 0.5, 0.74], [2.5, 'C6', 0.45, 0.72]] },
  { bass: 'D3', harmony: 'A4', notes: [[0, 'G5', 0.5, 0.7], [0.5, 'A5', 0.45, 0.7], [1, 'Bb5', 0.5, 0.75], [1.5, 'C6', 0.45, 0.76], [2, 'D6', 0.5, 0.8], [2.5, 'Eb6', 0.45, 0.78]] },
  { bass: 'G3', harmony: 'D4', notes: [[0, 'D6', 0.95, 0.84], [1, 'C6', 0.45, 0.68], [1.5, 'Bb5', 0.45, 0.66], [2, 'A5', 0.95, 0.72]] },

  // Gentle resolving motif back to start
  { bass: 'D3', harmony: 'Fsharp4', notes: [[0, 'Bb5', 0.9, 0.76], [1, 'A5', 0.45, 0.64], [1.5, 'Bb5', 0.45, 0.68], [2, 'G5', 0.95, 0.72]] },
  { bass: 'G3', harmony: 'D4', notes: [[0, 'G5', 1.4, 0.72], [1.5, 'A5', 0.45, 0.55], [2, 'Bb5', 0.9, 0.65]] },
  { bass: 'Eb3', harmony: 'G4', notes: [[0, 'Bb5', 0.9, 0.72], [1, 'A5', 0.45, 0.6], [1.5, 'Bb5', 0.45, 0.64], [2, 'G5', 0.9, 0.68]] },
  { bass: 'D3', harmony: 'Fsharp4', notes: [[0, 'A5', 1.35, 0.68], [1.5, 'G5', 0.45, 0.56], [2, 'Fsharp5', 0.9, 0.6]] },
];

class AudioEngine {
  constructor() {
    this.ctx = null;
    this.masterGain = null;
    this.musicGain = null;
    this.sfxGain = null;
    this.delayNode = null;
    this.muted = false;
    this.unlocked = false;
    this.playing = false;
    this.isDucked = false;
    this.barIndex = 0;
    this.nextBarTime = 0;
    this.schedulerTimer = null;
    this.duckFallbackTimer = null;
    this.beatDuration = 0.38; // ~158 BPM in 3/4 feel (lively yet soft music box)
  }

  unlock() {
    try {
      if (!this.ctx) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtx) return false;
        this.ctx = new AudioCtx();

        this.masterGain = this.ctx.createGain();
        this.masterGain.gain.value = this.muted ? 0 : 0.88;
        this.masterGain.connect(this.ctx.destination);

        this.musicGain = this.ctx.createGain();
        this.musicGain.gain.value = 0.34;

        // Warm echo delay bus for luxury atrium music-box ambiance
        this.delayNode = this.ctx.createDelay(1.0);
        this.delayNode.delayTime.value = 0.285;
        const feedback = this.ctx.createGain();
        feedback.gain.value = 0.26;
        const delayFilter = this.ctx.createBiquadFilter();
        delayFilter.type = 'lowpass';
        delayFilter.frequency.value = 2600;

        this.delayNode.connect(delayFilter);
        delayFilter.connect(feedback);
        feedback.connect(this.delayNode);
        delayFilter.connect(this.musicGain);

        this.musicGain.connect(this.masterGain);

        this.sfxGain = this.ctx.createGain();
        this.sfxGain.gain.value = 0.52;
        this.sfxGain.connect(this.masterGain);
      }

      if (this.ctx.state === 'suspended') {
        this.ctx.resume().catch(() => {});
      }
      this.unlocked = true;
      return true;
    } catch {
      return false;
    }
  }

  startMusic() {
    if (!this.unlock() || this.playing) return;
    this.playing = true;
    this.barIndex = 0;
    this.nextBarTime = this.ctx.currentTime + 0.12;
    this.scheduleLoop();
  }

  stopMusic() {
    this.playing = false;
    if (this.schedulerTimer) {
      clearTimeout(this.schedulerTimer);
      this.schedulerTimer = null;
    }
  }

  scheduleLoop() {
    if (!this.playing || !this.ctx) return;
    const lookAhead = 0.5;
    while (this.nextBarTime < this.ctx.currentTime + lookAhead) {
      const bar = CAROL_BARS[this.barIndex % CAROL_BARS.length];
      this.scheduleBar(bar, this.nextBarTime);
      this.nextBarTime += 3 * this.beatDuration;
      this.barIndex = (this.barIndex + 1) % CAROL_BARS.length;
    }
    this.schedulerTimer = window.setTimeout(() => this.scheduleLoop(), 120);
  }

  scheduleBar(bar, startTime) {
    if (bar.bass && NOTE_FREQ[bar.bass]) {
      this.playBellTone(NOTE_FREQ[bar.bass], startTime, 2.5 * this.beatDuration, 0.24, true);
    }
    if (bar.harmony && NOTE_FREQ[bar.harmony]) {
      this.playBellTone(NOTE_FREQ[bar.harmony], startTime, 2.2 * this.beatDuration, 0.16, true);
    }
    for (const [beat, note, dur, vel] of bar.notes) {
      const freq = NOTE_FREQ[note];
      if (!freq) continue;
      this.playBellTone(freq, startTime + beat * this.beatDuration, dur * this.beatDuration * 1.45, vel * 0.24, false);
    }
  }

  playBellTone(freq, time, duration, volume, isWarmBass = false) {
    if (!this.ctx || !this.musicGain) return;

    // Fundamental pure bell sine
    const osc = this.ctx.createOscillator();
    osc.type = isWarmBass ? 'triangle' : 'sine';
    osc.frequency.setValueAtTime(freq, time);

    const env = this.ctx.createGain();
    env.gain.setValueAtTime(0.0001, time);
    env.gain.linearRampToValueAtTime(volume, time + 0.014);
    env.gain.exponentialRampToValueAtTime(0.0001, time + Math.max(0.28, duration * 1.65));

    osc.connect(env);
    env.connect(this.musicGain);
    if (!isWarmBass && this.delayNode) {
      env.connect(this.delayNode);
    }

    osc.start(time);
    osc.stop(time + Math.max(0.32, duration * 1.7));

    // Gentle metallic celesta overtone shimmer
    if (!isWarmBass) {
      const over = this.ctx.createOscillator();
      over.type = 'sine';
      over.frequency.setValueAtTime(freq * 2.0, time);
      const oEnv = this.ctx.createGain();
      oEnv.gain.setValueAtTime(0.0001, time);
      oEnv.gain.linearRampToValueAtTime(volume * 0.26, time + 0.008);
      oEnv.gain.exponentialRampToValueAtTime(0.0001, time + Math.max(0.18, duration * 0.9));
      over.connect(oEnv);
      oEnv.connect(this.musicGain);
      over.start(time);
      over.stop(time + Math.max(0.22, duration * 0.95));
    }
  }

  setDucked(duck) {
    this.isDucked = duck;
    if (!this.ctx || !this.musicGain) return;
    const now = this.ctx.currentTime;
    const target = duck ? 0.09 : 0.34;
    this.musicGain.gain.cancelScheduledValues(now);
    this.musicGain.gain.setTargetAtTime(target, now, duck ? 0.14 : 0.28);
  }

  setMuted(mute) {
    this.muted = mute;
    if (this.ctx && this.masterGain) {
      const now = this.ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setTargetAtTime(mute ? 0 : 0.88, now, 0.05);
    }
    if (mute && 'speechSynthesis' in window) {
      try {
        window.speechSynthesis.cancel();
      } catch {
        // Ignore
      }
      this.setDucked(false);
    }
  }

  playCardOpenChime() {
    if (!this.unlock() || this.muted || !this.sfxGain) return;
    const seq = [523.25, 659.25, 783.99, 1046.5, 1318.51];
    const now = this.ctx.currentTime;
    seq.forEach((f, idx) => this.playSfxBell(f, now + idx * 0.075, 0.85, 0.24));
  }

  playGiftOpenChime() {
    if (!this.unlock() || this.muted || !this.sfxGain) return;
    const seq = [587.33, 739.99, 880.0, 1174.66, 1479.98, 1760.0];
    const now = this.ctx.currentTime;
    seq.forEach((f, idx) => this.playSfxBell(f, now + idx * 0.055, 0.9, 0.22));
  }

  playCheerfulSpeechFallback() {
    if (!this.unlock() || this.muted || !this.sfxGain) return;
    // Cheerful ascending holiday fanfare chime when speech isn't supported
    const notes = [
      [392.0, 0.0],
      [523.25, 0.14],
      [659.25, 0.28],
      [783.99, 0.44],
      [659.25, 0.62],
      [783.99, 0.74],
      [1046.5, 0.9],
    ];
    const now = this.ctx.currentTime;
    notes.forEach(([f, offset]) => this.playSfxBell(f, now + offset, 0.62, 0.26));
  }

  playFireworkBurst() {
    if (!this.unlock() || this.muted || !this.sfxGain) return;
    const now = this.ctx.currentTime;
    const notes = [783.99, 1046.5, 1318.5, 1567.98];
    const pitch = notes[cryptoRandomInt(notes.length)];
    this.playSfxBell(pitch, now, 0.55, 0.12);
    this.playSfxBell(pitch * 1.25, now + 0.05, 0.42, 0.08);
  }

  playSfxBell(freq, time, duration, volume) {
    if (!this.ctx || !this.sfxGain) return;
    const osc = this.ctx.createOscillator();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, time);
    const over = this.ctx.createOscillator();
    over.type = 'triangle';
    over.frequency.setValueAtTime(freq * 2.0, time);

    const env = this.ctx.createGain();
    env.gain.setValueAtTime(0.0001, time);
    env.gain.linearRampToValueAtTime(volume, time + 0.012);
    env.gain.exponentialRampToValueAtTime(0.0001, time + duration);

    const overEnv = this.ctx.createGain();
    overEnv.gain.setValueAtTime(0.0001, time);
    overEnv.gain.linearRampToValueAtTime(volume * 0.22, time + 0.01);
    overEnv.gain.exponentialRampToValueAtTime(0.0001, time + duration * 0.7);

    osc.connect(env);
    over.connect(overEnv);
    env.connect(this.sfxGain);
    overEnv.connect(this.sfxGain);

    osc.start(time);
    over.start(time);
    osc.stop(time + duration + 0.05);
    over.stop(time + duration + 0.05);
  }

  speakSanta(onStart, onEnd) {
    if (this.duckFallbackTimer) {
      clearTimeout(this.duckFallbackTimer);
      this.duckFallbackTimer = null;
    }

    const finish = () => {
      if (this.duckFallbackTimer) {
        clearTimeout(this.duckFallbackTimer);
        this.duckFallbackTimer = null;
      }
      this.setDucked(false);
      if (onEnd) onEnd();
    };

    if (this.muted) {
      if (onStart) onStart();
      this.duckFallbackTimer = window.setTimeout(finish, 2600);
      return;
    }

    const synth = window.speechSynthesis;
    if (!synth || typeof window.SpeechSynthesisUtterance !== 'function') {
      if (onStart) onStart();
      this.setDucked(true);
      this.playCheerfulSpeechFallback();
      this.duckFallbackTimer = window.setTimeout(finish, 2600);
      return;
    }

    try {
      synth.cancel();
      const utter = new SpeechSynthesisUtterance(SANTA_GREETING);
      utter.rate = 0.92;
      utter.pitch = 0.88;
      utter.volume = 1.0;

      const voices = synth.getVoices ? synth.getVoices() : [];
      const preferred =
        voices.find((v) => /en[-_](GB|US|IN)/i.test(v.lang) && /male|daniel|david|google uk english male|alex|oliver|george/i.test(v.name)) ||
        voices.find((v) => /^en/i.test(v.lang));
      if (preferred) utter.voice = preferred;

      let settled = false;
      const doneOnce = () => {
        if (settled) return;
        settled = true;
        finish();
      };

      utter.onstart = () => {
        this.setDucked(true);
        if (onStart) onStart();
      };
      utter.onend = doneOnce;
      utter.onerror = () => {
        this.playCheerfulSpeechFallback();
        window.setTimeout(doneOnce, 1600);
      };

      this.setDucked(true);
      if (onStart) onStart();
      synth.speak(utter);

      // Safety fallback in case mobile browsers swallow onend
      this.duckFallbackTimer = window.setTimeout(doneOnce, 7200);
    } catch {
      if (onStart) onStart();
      this.playCheerfulSpeechFallback();
      this.duckFallbackTimer = window.setTimeout(finish, 2600);
    }
  }
}

/* ==========================================================================
   4. Procedural Canvas Textures (Zero External Assets, SRGBColorSpace)
   ========================================================================== */

function createCardCoverTexture(maxAnisotropy) {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 700;
  const ctx = c.getContext('2d');

  // Rich crimson-to-royal-plum velvet background
  const bg = ctx.createLinearGradient(0, 0, 512, 700);
  bg.addColorStop(0, '#c81e30');
  bg.addColorStop(0.55, '#8c1026');
  bg.addColorStop(1, '#4c0f38');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 512, 700);

  // Subtle embossed diamond damask pattern
  ctx.strokeStyle = 'rgba(246, 211, 101, 0.11)';
  ctx.lineWidth = 1.5;
  for (let y = -40; y < 740; y += 44) {
    for (let x = -40; x < 550; x += 44) {
      ctx.beginPath();
      ctx.moveTo(x + 22, y);
      ctx.lineTo(x + 44, y + 22);
      ctx.lineTo(x + 22, y + 44);
      ctx.lineTo(x, y + 22);
      ctx.closePath();
      ctx.stroke();
    }
  }

  // Outer & inner double gold foil border
  ctx.strokeStyle = '#f6d365';
  ctx.lineWidth = 8;
  ctx.strokeRect(22, 22, 468, 656);
  ctx.strokeStyle = '#fde68a';
  ctx.lineWidth = 2.5;
  ctx.strokeRect(38, 38, 436, 624);

  // Ornamental gold corners
  const corners = [
    [48, 48, 1, 1],
    [464, 48, -1, 1],
    [48, 652, 1, -1],
    [464, 652, -1, -1],
  ];
  ctx.strokeStyle = '#f6d365';
  ctx.lineWidth = 3;
  for (const [cx, cy, sx, sy] of corners) {
    ctx.beginPath();
    ctx.moveTo(cx, cy + sy * 42);
    ctx.quadraticCurveTo(cx + sx * 12, cy + sy * 12, cx + sx * 42, cy);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(cx + sx * 10, cy + sy * 10, 4, 0, Math.PI * 2);
    ctx.fillStyle = '#fde68a';
    ctx.fill();
  }

  // Painted holly & emerald wreath emblem
  ctx.save();
  ctx.translate(256, 206);
  const wreathGrad = ctx.createRadialGradient(0, 0, 12, 0, 0, 92);
  wreathGrad.addColorStop(0, 'rgba(246,211,101,0.22)');
  wreathGrad.addColorStop(1, 'rgba(246,211,101,0)');
  ctx.fillStyle = wreathGrad;
  ctx.beginPath();
  ctx.arc(0, 0, 92, 0, Math.PI * 2);
  ctx.fill();

  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2;
    ctx.save();
    ctx.rotate(a);
    ctx.fillStyle = i % 2 === 0 ? '#059669' : '#065f46';
    ctx.beginPath();
    ctx.ellipse(62, 0, 18, 8.5, 0.35, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#d4af37';
    ctx.lineWidth = 1;
    ctx.stroke();
    ctx.restore();
  }
  // Golden ring inside wreath
  ctx.strokeStyle = '#f6d365';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(0, 0, 48, 0, Math.PI * 2);
  ctx.stroke();

  // Berries & tiny bow
  const berryAngles = [0.2, 1.8, 3.2, 4.9];
  for (const a of berryAngles) {
    const bx = Math.cos(a) * 60;
    const by = Math.sin(a) * 60;
    ctx.fillStyle = '#ef4444';
    ctx.beginPath();
    ctx.arc(bx, by, 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#fef3c7';
    ctx.beginPath();
    ctx.arc(bx - 1.5, by - 1.5, 1.4, 0, Math.PI * 2);
    ctx.fill();
  }

  // Center gold star
  ctx.fillStyle = '#f6d365';
  ctx.beginPath();
  for (let i = 0; i < 10; i++) {
    const r = i % 2 === 0 ? 28 : 11;
    const a = -Math.PI / 2 + (i * Math.PI) / 5;
    if (i === 0) ctx.moveTo(Math.cos(a) * r, Math.sin(a) * r);
    else ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
  }
  ctx.closePath();
  ctx.fill();
  ctx.restore();

  // Title typography on card cover
  ctx.textAlign = 'center';
  ctx.fillStyle = '#fde68a';
  ctx.font = '600 22px Georgia, serif';
  ctx.fillText('SEASON’S GREETINGS', 256, 368);

  ctx.fillStyle = '#fff8dc';
  ctx.shadowColor = 'rgba(0,0,0,0.45)';
  ctx.shadowBlur = 10;
  ctx.font = 'italic 700 84px "Dancing Script", Georgia, serif';
  ctx.fillText('Merry', 256, 466);
  ctx.fillText('Christmas', 256, 548);
  ctx.shadowBlur = 0;

  ctx.fillStyle = 'rgba(253,230,138,0.92)';
  ctx.font = '600 24px "Caveat", Georgia, cursive';
  ctx.fillText('A special surprise awaits inside', 256, 610);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = maxAnisotropy;
  return tex;
}

function createInnerCardTexture(maxAnisotropy) {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 700;
  const ctx = c.getContext('2d');

  const g = ctx.createLinearGradient(0, 0, 512, 700);
  g.addColorStop(0, '#fffdf7');
  g.addColorStop(1, '#f3e7d3');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 512, 700);

  ctx.strokeStyle = '#d4af37';
  ctx.lineWidth = 4;
  ctx.strokeRect(24, 24, 464, 652);
  ctx.strokeStyle = 'rgba(185,28,44,0.35)';
  ctx.lineWidth = 1.5;
  ctx.strokeRect(36, 36, 440, 628);

  ctx.textAlign = 'center';
  ctx.fillStyle = '#065f46';
  ctx.font = '600 20px Georgia, serif';
  ctx.fillText('WARMEST WISHES', 256, 170);

  ctx.fillStyle = '#b91c2c';
  ctx.font = 'italic 700 68px "Dancing Script", Georgia, serif';
  ctx.fillText('Joy & Peace', 256, 268);

  ctx.fillStyle = '#4a2e39';
  ctx.font = '600 32px "Caveat", Georgia, cursive';
  ctx.fillText('May your days be', 256, 355);
  ctx.fillText('merry, bright, and', 256, 398);
  ctx.fillText('filled with magic!', 256, 441);

  // Subtle gold divider
  ctx.strokeStyle = '#d4af37';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(146, 495);
  ctx.lineTo(366, 495);
  ctx.stroke();

  ctx.fillStyle = '#6d28d9';
  ctx.font = '600 26px "Caveat", Georgia, cursive';
  ctx.fillText('With love & cheer', 256, 545);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = maxAnisotropy;
  return tex;
}

function createScrollTexture(maxAnisotropy) {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#fdf4df';
  ctx.fillRect(0, 0, 256, 256);
  ctx.strokeStyle = '#c89e2e';
  ctx.lineWidth = 6;
  ctx.strokeRect(10, 10, 236, 236);
  ctx.strokeStyle = '#7c4d25';
  ctx.lineWidth = 4;
  ctx.lineCap = 'round';
  [68, 98, 128, 158, 188].forEach((y, idx) => {
    ctx.beginPath();
    ctx.moveTo(42, y);
    ctx.lineTo(idx === 4 ? 176 : 214, y);
    ctx.stroke();
  });
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = maxAnisotropy;
  return tex;
}

function createSoftCircleTexture(innerColor, outerColor) {
  const c = document.createElement('canvas');
  c.width = 64;
  c.height = 64;
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(32, 32, 2, 32, 32, 31);
  g.addColorStop(0, innerColor);
  g.addColorStop(0.45, innerColor);
  g.addColorStop(1, outerColor);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 64, 64);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createSparkleTexture() {
  const c = document.createElement('canvas');
  c.width = 64;
  c.height = 64;
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(32, 32, 1, 32, 32, 30);
  g.addColorStop(0, 'rgba(255,255,255,1)');
  g.addColorStop(0.3, 'rgba(255,244,196,0.85)');
  g.addColorStop(1, 'rgba(255,244,196,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 64, 64);

  ctx.fillStyle = 'rgba(255,255,255,0.95)';
  ctx.beginPath();
  ctx.moveTo(32, 6);
  ctx.lineTo(35, 29);
  ctx.lineTo(58, 32);
  ctx.lineTo(35, 35);
  ctx.lineTo(32, 58);
  ctx.lineTo(29, 35);
  ctx.lineTo(6, 32);
  ctx.lineTo(29, 29);
  ctx.closePath();
  ctx.fill();

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createStarShape(outerR, innerR, points = 5) {
  const shape = new THREE.Shape();
  for (let i = 0; i < points * 2; i++) {
    const r = i % 2 === 0 ? outerR : innerR;
    const angle = (i * Math.PI) / points - Math.PI / 2;
    const x = Math.cos(angle) * r;
    const y = Math.sin(angle) * r;
    if (i === 0) shape.moveTo(x, y);
    else shape.lineTo(x, y);
  }
  shape.closePath();
  return shape;
}

/* ==========================================================================
   5. Software WebGL Detector (Per Three.js Performance Guidelines)
   ========================================================================== */

function detectWebGL() {
  try {
    const canvas = document.createElement('canvas');
    const gl =
      canvas.getContext('webgl2') ||
      canvas.getContext('webgl') ||
      canvas.getContext('experimental-webgl');
    if (!gl) return { supported: false, isSoftwareGl: false };
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) || '');
    const lose = gl.getExtension('WEBGL_lose_context');
    if (lose) lose.loseContext();
    const isSoftwareGl = /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
    return { supported: true, isSoftwareGl };
  } catch {
    return { supported: false, isSoftwareGl: false };
  }
}

/* ==========================================================================
   6. Three.js 3D Christmas World
   ========================================================================== */

class ChristmasScene3D {
  constructor(mountEl, callbacks) {
    this.mountEl = mountEl;
    this.cb = callbacks;
    this.width = mountEl.clientWidth || window.innerWidth;
    this.height = mountEl.clientHeight || window.innerHeight;
    this.isSmallScreen = this.width < 640;

    const webgl = detectWebGL();
    if (!webgl.supported) {
      throw new Error('WebGL unavailable');
    }
    this.isSoftwareGl = webgl.isSoftwareGl;

    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0x1f103d);
    this.scene.fog = new THREE.FogExp2(0x1f103d, 0.042);

    this.camera = new THREE.PerspectiveCamera(45, this.width / this.height, 0.1, 80);
    this.camera.position.set(0.3, 2.3, 7.6);
    this.camTarget = new THREE.Vector3(0, 1.4, 0);
    this.camGoalPos = new THREE.Vector3(0.3, 2.3, 7.6);
    this.camGoalTarget = new THREE.Vector3(0, 1.4, 0);

    this.renderer = new THREE.WebGLRenderer({
      antialias: !this.isSoftwareGl,
      powerPreference: 'high-performance',
    });
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.12;
    this.renderer.setPixelRatio(this.isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2));
    this.renderer.setSize(this.width, this.height);
    this.renderer.shadowMap.enabled = !this.isSoftwareGl;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.mountEl.appendChild(this.renderer.domElement);

    const maxAniso = this.renderer.capabilities.getMaxAnisotropy();

    // Procedural Studio Reflections (makes gold foil, brass lanterns, ornaments gleam)
    const pmrem = new THREE.PMREMGenerator(this.renderer);
    this.scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    pmrem.dispose();

    // Reusable temp vectors for GC-free animation loop
    this._vecA = new THREE.Vector3();
    this._vecB = new THREE.Vector3();
    this._mat4 = new THREE.Matrix4();
    this._quat = new THREE.Quaternion();
    this._color = new THREE.Color();

    // Shared procedural textures
    this.texSnow = createSoftCircleTexture('rgba(255,255,255,0.95)', 'rgba(255,255,255,0)');
    this.texSparkle = createSparkleTexture();
    this.texShadow = createSoftCircleTexture('rgba(12,6,24,0.52)', 'rgba(12,6,24,0)');
    this.texCover = createCardCoverTexture(maxAniso);
    this.texInner = createInnerCardTexture(maxAniso);
    this.texScroll = createScrollTexture(maxAniso);

    // State
    this.screen = 'welcome'; // 'welcome' | 'open' | 'gifts'
    this.cardOpenTarget = 0;
    this.cardOpenProgress = 0;
    this.santaPopProgress = 0;
    this.santaJumpVel = 0;
    this.santaJumpY = 0;
    this.santaWaveBoost = 0;
    this.santaSpeaking = false;
    this.blinkTimer = 2.2;
    this.blinkPhase = 0;
    this.fireworksActive = false;
    this.nextFireworkTime = 0;
    this.activeGiftIndex = -1;
    this.elapsed = 0;
    this.lastTimestamp = performance.now();
    this.frameId = 0;
    this.disposed = false;

    // Gentle drag/swipe view offset
    this.userYaw = 0;
    this.userYawTarget = 0;
    this.userPitch = 0;
    this.userPitchTarget = 0;
    this.isPointerDown = false;
    this.pointerMoved = false;
    this.downX = 0;
    this.downY = 0;
    this.lastX = 0;
    this.lastY = 0;

    // Raycasting
    this.raycaster = new THREE.Raycaster();
    this.pointerNdc = new THREE.Vector2();
    this.santaHitMesh = null;
    this.giftBoxes = [];

    // Dynamic particle arrays
    this.confetti = null;
    this.sparkles = [];
    this.fireworks = [];

    // Build scene
    this.setupLighting();
    this.buildBackdropAndGround();
    this.buildFairyArch();
    this.buildGreetingCardAndDiorama();
    this.buildSixGiftDisplay();
    this.buildSnowfall();
    this.buildConfettiSystem();

    this.applyCameraGoal('welcome', true);
    this.bindEvents();

    if (!this.isSoftwareGl) {
      this.renderer.compile(this.scene, this.camera);
    }

    this.lastTimestamp = performance.now();
    this.tick();
  }

  setupLighting() {
    // Cool twilight sky / warm plum-emerald bounce fill
    const hemi = new THREE.HemisphereLight(0xd9ccff, 0x1e4038, 1.05);
    this.scene.add(hemi);

    // Warm golden key directional light
    const key = new THREE.DirectionalLight(0xfff0cc, 2.15);
    key.position.set(4.5, 8.2, 6.2);
    if (!this.isSoftwareGl) {
      key.castShadow = true;
      key.shadow.mapSize.set(1024, 1024);
      key.shadow.camera.left = -7;
      key.shadow.camera.right = 7;
      key.shadow.camera.top = 7;
      key.shadow.camera.bottom = -7;
      key.shadow.camera.near = 1;
      key.shadow.camera.far = 24;
      key.shadow.bias = -0.0005;
      key.shadow.normalBias = 0.025;
    }
    this.scene.add(key);

    // Royal purple/magenta rim backlight for crisp holiday separation
    const rim = new THREE.DirectionalLight(0xb794f4, 1.25);
    rim.position.set(-5.0, 5.2, -5.5);
    this.scene.add(rim);

    // Soft emerald bounce from foreground left
    const fill = new THREE.PointLight(0x34d399, 1.2, 18, 2);
    fill.position.set(-4.2, 2.2, 3.8);
    this.scene.add(fill);
  }

  buildBackdropAndGround() {
    // Extended sky gradient sphere (rich purple-emerald twilight)
    const skyCanvas = document.createElement('canvas');
    skyCanvas.width = 16;
    skyCanvas.height = 256;
    const sCtx = skyCanvas.getContext('2d');
    const grad = sCtx.createLinearGradient(0, 0, 0, 256);
    grad.addColorStop(0.0, '#1e0b3a');
    grad.addColorStop(0.35, '#3b156b');
    grad.addColorStop(0.62, '#24184a');
    grad.addColorStop(0.84, '#0c3b36');
    grad.addColorStop(1.0, '#072724');
    sCtx.fillStyle = grad;
    sCtx.fillRect(0, 0, 16, 256);
    const skyTex = new THREE.CanvasTexture(skyCanvas);
    skyTex.colorSpace = THREE.SRGBColorSpace;
    const skyGeo = new THREE.SphereGeometry(36, 24, 16);
    const skyMat = new THREE.MeshBasicMaterial({ map: skyTex, side: THREE.BackSide, fog: false });
    this.scene.add(new THREE.Mesh(skyGeo, skyMat));

    // Distant twinkling stars dome
    const starCount = this.isSmallScreen ? 110 : 200;
    const starPos = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount; i++) {
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.random() * Math.PI * 0.44;
      const r = 24 + Math.random() * 6;
      starPos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      starPos[i * 3 + 1] = 2 + r * Math.cos(phi);
      starPos[i * 3 + 2] = -Math.abs(r * Math.sin(phi) * Math.sin(theta)) - 4;
    }
    const starGeo = new THREE.BufferGeometry();
    starGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3));
    this.starPoints = new THREE.Points(
      starGeo,
      new THREE.PointsMaterial({
        size: 0.36,
        map: this.texSparkle,
        transparent: true,
        opacity: 0.85,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        color: 0xfff5cf,
      }),
    );
    this.scene.add(this.starPoints);

    // Wide snowy ground plane receding smoothly into fog
    const groundGeo = new THREE.CircleGeometry(30, 48);
    groundGeo.rotateX(-Math.PI / 2);
    const groundMat = new THREE.MeshStandardMaterial({
      color: 0xdfe7f2,
      roughness: 0.88,
      metalness: 0.04,
    });
    const ground = new THREE.Mesh(groundGeo, groundMat);
    ground.receiveShadow = true;
    ground.position.y = 0;
    this.scene.add(ground);

    // Subtle glossy velvet stage mat beneath center diorama
    const matGeo = new THREE.CylinderGeometry(3.7, 3.85, 0.06, 48);
    const matMesh = new THREE.Mesh(
      matGeo,
      new THREE.MeshStandardMaterial({ color: 0xf4f7fb, roughness: 0.78, metalness: 0.05 }),
    );
    matMesh.position.y = 0.03;
    matMesh.receiveShadow = true;
    this.scene.add(matMesh);

    // Gold decorative border trim ring around snowy display plinth
    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(3.76, 0.038, 10, 64),
      new THREE.MeshStandardMaterial({ color: 0xd4af37, roughness: 0.25, metalness: 0.9 }),
    );
    ring.rotation.x = Math.PI / 2;
    ring.position.y = 0.06;
    this.scene.add(ring);

    // Background silhouette pine grove for outdoor depth
    const pineMat = new THREE.MeshStandardMaterial({ color: 0x0b3a2e, roughness: 0.92, metalness: 0.02 });
    const snowCapMat = new THREE.MeshStandardMaterial({ color: 0xeef4fb, roughness: 0.9, metalness: 0.02 });
    const bgCount = 12;
    for (let i = 0; i < bgCount; i++) {
      const angle = Math.PI * 0.1 + (i / (bgCount - 1)) * Math.PI * 0.8;
      const dist = 10.5 + (i % 3) * 2.2;
      const px = Math.cos(angle) * dist;
      const pz = -Math.sin(angle) * dist - 1.2;
      const scale = 0.85 + (i % 4) * 0.22;
      const pine = new THREE.Group();
      const c1 = new THREE.Mesh(new THREE.ConeGeometry(1.15 * scale, 2.2 * scale, 7), pineMat);
      c1.position.y = 1.1 * scale;
      const c2 = new THREE.Mesh(new THREE.ConeGeometry(0.85 * scale, 1.8 * scale, 7), pineMat);
      c2.position.y = 2.15 * scale;
      const cap = new THREE.Mesh(new THREE.ConeGeometry(0.42 * scale, 0.85 * scale, 7), snowCapMat);
      cap.position.y = 2.8 * scale;
      pine.add(c1, c2, cap);
      pine.position.set(px, 0, pz);
      this.scene.add(pine);
    }
  }

  buildFairyArch() {
    this.archLights = [];
    const wirePoints = [];
    for (let i = 0; i <= 20; i++) {
      const t = i / 20;
      const x = THREE.MathUtils.lerp(-5.2, 5.2, t);
      const y = 3.9 - Math.sin(t * Math.PI) * 0.95;
      const z = -3.4 + Math.sin(t * Math.PI) * 0.5;
      wirePoints.push(new THREE.Vector3(x, y, z));
    }
    const curve = new THREE.CatmullRomCurve3(wirePoints);
    const wire = new THREE.Mesh(
      new THREE.TubeGeometry(curve, 32, 0.018, 6, false),
      new THREE.MeshStandardMaterial({ color: 0xd4af37, metalness: 0.85, roughness: 0.3 }),
    );
    this.scene.add(wire);

    const bulbGeo = new THREE.SphereGeometry(0.085, 10, 10);
    const bulbColors = [0xfde68a, 0xff8c8c, 0xa7f3d0, 0xd8b4fe, 0xffffff];
    for (let i = 1; i < 16; i++) {
      const p = curve.getPoint(i / 16);
      const col = bulbColors[i % bulbColors.length];
      const mat = new THREE.MeshStandardMaterial({
        color: col,
        emissive: col,
        emissiveIntensity: 1.4,
        roughness: 0.25,
      });
      const bulb = new THREE.Mesh(bulbGeo, mat);
      bulb.position.copy(p);
      bulb.position.y -= 0.06;
      this.scene.add(bulb);
      this.archLights.push({ mat, phase: i * 0.65 });
    }
  }

  buildGreetingCardAndDiorama() {
    this.cardDiorama = new THREE.Group();
    this.cardDiorama.position.set(0, 0.06, 0);
    this.scene.add(this.cardDiorama);

    // Contact shadow beneath card
    const cardShadow = new THREE.Mesh(
      new THREE.PlaneGeometry(5.8, 3.8),
      new THREE.MeshBasicMaterial({ map: this.texShadow, transparent: true, depthWrite: false, opacity: 0.55 }),
    );
    cardShadow.rotation.x = -Math.PI / 2;
    cardShadow.position.y = 0.012;
    this.cardDiorama.add(cardShadow);

    // Card Dimensions
    const cardW = 2.45;
    const cardH = 3.25;
    const thick = 0.06;

    const velvetRedMat = new THREE.MeshStandardMaterial({ color: 0x8f1224, roughness: 0.72, metalness: 0.08 });
    const goldTrimMat = new THREE.MeshStandardMaterial({ color: 0xd4af37, roughness: 0.22, metalness: 0.92 });
    const creamMat = new THREE.MeshStandardMaterial({ color: 0xfdf7ec, roughness: 0.85, metalness: 0.02 });
    const innerPageMat = new THREE.MeshStandardMaterial({ map: this.texInner, roughness: 0.88, metalness: 0.02 });
    const coverFrontMat = new THREE.MeshStandardMaterial({ map: this.texCover, roughness: 0.42, metalness: 0.28 });

    // Card stand group (tilts slightly upright on Screen 1, lays gracefully open as stage base on Screen 2)
    this.cardGroup = new THREE.Group();
    this.cardGroup.position.set(0, 1.72, 0.2);
    this.cardDiorama.add(this.cardGroup);

    // Back panel of card (always stationary relative to cardGroup)
    const backPanel = new THREE.Mesh(new THREE.BoxGeometry(cardW, cardH, thick), velvetRedMat);
    backPanel.position.set(0, 0, -thick / 2);
    backPanel.castShadow = true;
    backPanel.receiveShadow = true;
    this.cardGroup.add(backPanel);

    // Cream inner right sheet
    const rightInner = new THREE.Mesh(new THREE.PlaneGeometry(cardW - 0.08, cardH - 0.08), innerPageMat);
    rightInner.position.set(0, 0, 0.008);
    this.cardGroup.add(rightInner);

    // Gold spine hinge
    const spine = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, cardH + 0.02, 12), goldTrimMat);
    spine.position.set(-cardW / 2, 0, 0);
    this.cardGroup.add(spine);

    // Front cover hinge pivot at left edge (-cardW / 2)
    this.coverHinge = new THREE.Group();
    this.coverHinge.position.set(-cardW / 2, 0, 0.03);
    this.cardGroup.add(this.coverHinge);

    // Front cover board
    const frontBoard = new THREE.Mesh(new THREE.BoxGeometry(cardW, cardH, thick), velvetRedMat);
    frontBoard.position.set(cardW / 2, 0, 0);
    frontBoard.castShadow = true;
    frontBoard.receiveShadow = true;
    this.coverHinge.add(frontBoard);

    // Gold rim plate around cover
    const goldEdge = new THREE.Mesh(new THREE.BoxGeometry(cardW + 0.04, cardH + 0.04, thick * 0.45), goldTrimMat);
    goldEdge.position.set(cardW / 2, 0, 0);
    this.coverHinge.add(goldEdge);

    // Embossed front artwork plane
    const coverArt = new THREE.Mesh(new THREE.PlaneGeometry(cardW - 0.02, cardH - 0.02), coverFrontMat);
    coverArt.position.set(cardW / 2, 0, thick / 2 + 0.003);
    this.coverHinge.add(coverArt);

    // Inside left page of cover
    const leftInner = new THREE.Mesh(new THREE.PlaneGeometry(cardW - 0.08, cardH - 0.08), creamMat);
    leftInner.rotation.y = Math.PI;
    leftInner.position.set(cardW / 2, 0, -thick / 2 - 0.003);
    this.coverHinge.add(leftInner);

    // Pop-up Stage Characters (Santa, Decorated Tree, Snowman, Under-tree gifts)
    this.popupStage = new THREE.Group();
    this.popupStage.position.set(0, 0, 0.15);
    this.popupStage.scale.set(0.001, 0.001, 0.001);
    this.cardDiorama.add(this.popupStage);

    this.buildSanta();
    this.popupStage.add(this.santaGroup);

    this.buildChristmasTree();
    this.treeGroup.position.set(-1.26, 0, -0.18);
    this.popupStage.add(this.treeGroup);

    this.buildSnowman();
    this.snowmanGroup.position.set(1.26, 0, 0.14);
    this.snowmanGroup.rotation.y = -0.32;
    this.popupStage.add(this.snowmanGroup);

    this.buildDecorMiniGifts();
  }

  buildSanta() {
    this.santaGroup = new THREE.Group();
    this.santaGroup.position.set(0.05, 0, 0.35);

    const redCoat = new THREE.MeshStandardMaterial({ color: 0xcc1f2f, roughness: 0.72, metalness: 0.05 });
    const whiteFur = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.92, metalness: 0.0 });
    const skin = new THREE.MeshStandardMaterial({ color: 0xfcd5b5, roughness: 0.65, metalness: 0.02 });
    const cheekMat = new THREE.MeshStandardMaterial({ color: 0xf38b8b, roughness: 0.75 });
    const bootMat = new THREE.MeshStandardMaterial({ color: 0x1e2430, roughness: 0.36, metalness: 0.15 });
    const beltMat = new THREE.MeshStandardMaterial({ color: 0x1a1a22, roughness: 0.38, metalness: 0.12 });
    const gold = new THREE.MeshStandardMaterial({ color: 0xf5c84c, roughness: 0.2, metalness: 0.92 });
    const eyeMat = new THREE.MeshStandardMaterial({ color: 0x14141f, roughness: 0.2, metalness: 0.2 });

    // Grounded contact shadow
    const shadow = new THREE.Mesh(
      new THREE.PlaneGeometry(1.5, 1.2),
      new THREE.MeshBasicMaterial({ map: this.texShadow, transparent: true, depthWrite: false, opacity: 0.55 }),
    );
    shadow.rotation.x = -Math.PI / 2;
    shadow.position.y = 0.015;
    this.santaGroup.add(shadow);

    // Boots & legs
    for (const side of [-1, 1]) {
      const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.17, 0.34, 14), redCoat);
      leg.position.set(side * 0.22, 0.26, 0);
      leg.castShadow = true;
      this.santaGroup.add(leg);

      const boot = new THREE.Mesh(new THREE.CapsuleGeometry(0.13, 0.18, 6, 12), bootMat);
      boot.rotation.x = Math.PI / 2;
      boot.position.set(side * 0.22, 0.12, 0.07);
      boot.castShadow = true;
      this.santaGroup.add(boot);

      const bootCuff = new THREE.Mesh(new THREE.TorusGeometry(0.155, 0.045, 8, 16), whiteFur);
      bootCuff.rotation.x = Math.PI / 2;
      bootCuff.position.set(side * 0.22, 0.26, 0);
      this.santaGroup.add(bootCuff);
    }

    // Main jolly body (slightly flattened sphere)
    this.santaBody = new THREE.Group();
    this.santaGroup.add(this.santaBody);

    const belly = new THREE.Mesh(new THREE.SphereGeometry(0.56, 22, 18), redCoat);
    belly.scale.set(1.04, 1.06, 0.94);
    belly.position.set(0, 0.86, 0);
    belly.castShadow = true;
    this.santaBody.add(belly);

    // White fur coat bottom hem
    const hem = new THREE.Mesh(new THREE.TorusGeometry(0.51, 0.095, 10, 26), whiteFur);
    hem.rotation.x = Math.PI / 2;
    hem.position.set(0, 0.48, 0);
    this.santaBody.add(hem);

    // Vertical white fur front strip
    const trim = new THREE.Mesh(new THREE.BoxGeometry(0.15, 0.82, 0.1), whiteFur);
    trim.position.set(0, 0.92, 0.51);
    this.santaBody.add(trim);

    // Black leather belt & gleaming gold buckle
    const belt = new THREE.Mesh(new THREE.TorusGeometry(0.565, 0.068, 10, 28), beltMat);
    belt.rotation.x = Math.PI / 2;
    belt.scale.set(1.02, 0.94, 1);
    belt.position.set(0, 0.82, 0);
    this.santaBody.add(belt);

    const buckle = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.2, 0.08), gold);
    buckle.position.set(0, 0.82, 0.56);
    this.santaBody.add(buckle);
    const buckleInner = new THREE.Mesh(new THREE.BoxGeometry(0.13, 0.1, 0.09), beltMat);
    buckleInner.position.set(0, 0.82, 0.565);
    this.santaBody.add(buckleInner);

    // Shoulders collar
    const collar = new THREE.Mesh(new THREE.TorusGeometry(0.36, 0.08, 10, 22), whiteFur);
    collar.rotation.x = Math.PI / 2;
    collar.position.set(0, 1.38, 0);
    this.santaBody.add(collar);

    // Articulated Waving Right Arm
    this.santaRightArm = new THREE.Group();
    this.santaRightArm.position.set(0.49, 1.24, 0.04);
    this.santaBody.add(this.santaRightArm);

    const rSleeve = new THREE.Mesh(new THREE.CapsuleGeometry(0.14, 0.36, 6, 12), redCoat);
    rSleeve.position.set(0.18, 0.12, 0.04);
    rSleeve.rotation.z = -0.78;
    rSleeve.castShadow = true;
    this.santaRightArm.add(rSleeve);

    const rCuff = new THREE.Mesh(new THREE.TorusGeometry(0.135, 0.048, 8, 16), whiteFur);
    rCuff.position.set(0.33, 0.27, 0.04);
    rCuff.rotation.z = -0.78;
    this.santaRightArm.add(rCuff);

    const rMitten = new THREE.Mesh(new THREE.SphereGeometry(0.13, 14, 12), redCoat);
    rMitten.scale.set(1, 1.15, 0.85);
    rMitten.position.set(0.41, 0.35, 0.04);
    this.santaRightArm.add(rMitten);

    // Left Arm (warm welcoming gesture)
    this.santaLeftArm = new THREE.Group();
    this.santaLeftArm.position.set(-0.49, 1.24, 0.04);
    this.santaBody.add(this.santaLeftArm);

    const lSleeve = new THREE.Mesh(new THREE.CapsuleGeometry(0.14, 0.34, 6, 12), redCoat);
    lSleeve.position.set(-0.14, -0.14, 0.06);
    lSleeve.rotation.z = -0.45;
    lSleeve.castShadow = true;
    this.santaLeftArm.add(lSleeve);

    const lCuff = new THREE.Mesh(new THREE.TorusGeometry(0.13, 0.045, 8, 16), whiteFur);
    lCuff.position.set(-0.24, -0.31, 0.08);
    lCuff.rotation.z = -0.45;
    this.santaLeftArm.add(lCuff);

    const lMitten = new THREE.Mesh(new THREE.SphereGeometry(0.12, 12, 12), redCoat);
    lMitten.position.set(-0.28, -0.4, 0.09);
    this.santaLeftArm.add(lMitten);

    // Head Group
    this.santaHead = new THREE.Group();
    this.santaHead.position.set(0, 1.66, 0.04);
    this.santaBody.add(this.santaHead);

    const head = new THREE.Mesh(new THREE.SphereGeometry(0.36, 22, 18), skin);
    head.castShadow = true;
    this.santaHead.add(head);

    // Rosy cheeks
    for (const side of [-1, 1]) {
      const cheek = new THREE.Mesh(new THREE.SphereGeometry(0.075, 10, 10), cheekMat);
      cheek.scale.set(1.2, 0.85, 0.55);
      cheek.position.set(side * 0.19, -0.02, 0.31);
      this.santaHead.add(cheek);
    }

    // Round cheerful nose
    const nose = new THREE.Mesh(new THREE.SphereGeometry(0.072, 12, 12), new THREE.MeshStandardMaterial({ color: 0xe6847c, roughness: 0.55 }));
    nose.position.set(0, 0.02, 0.36);
    this.santaHead.add(nose);

    // Blinking Eyes
    this.santaEyes = [];
    for (const side of [-1, 1]) {
      const eye = new THREE.Mesh(new THREE.SphereGeometry(0.044, 12, 10), eyeMat);
      eye.position.set(side * 0.125, 0.09, 0.325);
      this.santaHead.add(eye);
      this.santaEyes.push(eye);

      // Tiny gold spectacles frame
      const rim = new THREE.Mesh(new THREE.TorusGeometry(0.078, 0.011, 8, 18), gold);
      rim.position.set(side * 0.125, 0.09, 0.345);
      this.santaHead.add(rim);

      // Eyebrow puff
      const brow = new THREE.Mesh(new THREE.CapsuleGeometry(0.028, 0.08, 4, 8), whiteFur);
      brow.rotation.z = Math.PI / 2 - side * 0.18;
      brow.position.set(side * 0.13, 0.185, 0.33);
      this.santaHead.add(brow);
    }

    // Spectacles bridge
    const bridge = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.014, 0.014), gold);
    bridge.position.set(0, 0.09, 0.35);
    this.santaHead.add(bridge);

    // Full fluffy beard (layered spheres)
    const beardCenter = new THREE.Mesh(new THREE.SphereGeometry(0.32, 16, 14), whiteFur);
    beardCenter.scale.set(1.06, 1.0, 0.72);
    beardCenter.position.set(0, -0.25, 0.2);
    this.santaHead.add(beardCenter);

    const beardTip = new THREE.Mesh(new THREE.SphereGeometry(0.22, 14, 12), whiteFur);
    beardTip.position.set(0, -0.44, 0.22);
    this.santaHead.add(beardTip);

    for (const side of [-1, 1]) {
      const sideBeard = new THREE.Mesh(new THREE.SphereGeometry(0.2, 12, 12), whiteFur);
      sideBeard.position.set(side * 0.21, -0.14, 0.18);
      this.santaHead.add(sideBeard);

      // Curled Mustache
      const stache = new THREE.Mesh(new THREE.CapsuleGeometry(0.058, 0.12, 5, 10), whiteFur);
      stache.rotation.z = Math.PI / 2 + side * 0.35;
      stache.position.set(side * 0.11, -0.06, 0.33);
      this.santaHead.add(stache);
    }

    // Laughing Smile Mouth
    this.santaMouth = new THREE.Mesh(
      new THREE.TorusGeometry(0.06, 0.02, 8, 12, Math.PI),
      new THREE.MeshStandardMaterial({ color: 0x8b1e24, roughness: 0.5 }),
    );
    this.santaMouth.rotation.z = Math.PI;
    this.santaMouth.position.set(0, -0.11, 0.335);
    this.santaHead.add(this.santaMouth);

    // Bent Plush Santa Hat
    const hatBrim = new THREE.Mesh(new THREE.TorusGeometry(0.34, 0.088, 10, 24), whiteFur);
    hatBrim.rotation.x = Math.PI / 2 - 0.1;
    hatBrim.position.set(0, 0.24, -0.01);
    this.santaHead.add(hatBrim);

    const hatBase = new THREE.Mesh(new THREE.ConeGeometry(0.34, 0.64, 18), redCoat);
    hatBase.position.set(0.06, 0.52, -0.04);
    hatBase.rotation.z = -0.24;
    hatBase.castShadow = true;
    this.santaHead.add(hatBase);

    const hatTail = new THREE.Mesh(new THREE.ConeGeometry(0.14, 0.42, 12), redCoat);
    hatTail.position.set(0.29, 0.58, -0.04);
    hatTail.rotation.z = -1.78;
    this.santaHead.add(hatTail);

    const pomPom = new THREE.Mesh(new THREE.SphereGeometry(0.115, 14, 12), whiteFur);
    pomPom.position.set(0.49, 0.52, -0.04);
    this.santaHead.add(pomPom);

    // Generous invisible hitbox for effortless mobile tapping
    this.santaHitMesh = new THREE.Mesh(
      new THREE.CylinderGeometry(0.75, 0.75, 2.45, 10),
      new THREE.MeshBasicMaterial({ visible: false }),
    );
    this.santaHitMesh.position.y = 1.25;
    this.santaGroup.add(this.santaHitMesh);
  }

  buildChristmasTree() {
    this.treeGroup = new THREE.Group();
    this.treeLightMats = [];

    const trunk = new THREE.Mesh(
      new THREE.CylinderGeometry(0.16, 0.22, 0.55, 12),
      new THREE.MeshStandardMaterial({ color: 0x5c3a21, roughness: 0.9 }),
    );
    trunk.position.y = 0.275;
    trunk.castShadow = true;
    this.treeGroup.add(trunk);

    const tierColors = [0x065f46, 0x047857, 0x059669, 0x0a8a5f];
    const tiers = [
      { r: 0.95, h: 1.05, y: 0.92 },
      { r: 0.76, h: 0.95, y: 1.54 },
      { r: 0.56, h: 0.85, y: 2.08 },
      { r: 0.36, h: 0.72, y: 2.55 },
    ];
    tiers.forEach((t, idx) => {
      const cone = new THREE.Mesh(
        new THREE.ConeGeometry(t.r, t.h, 12),
        new THREE.MeshStandardMaterial({ color: tierColors[idx], roughness: 0.82, metalness: 0.04 }),
      );
      cone.position.y = t.y;
      cone.castShadow = true;
      cone.receiveShadow = true;
      this.treeGroup.add(cone);
    });

    // Spiral gold garland
    const gPts = [];
    for (let i = 0; i <= 50; i++) {
      const u = i / 50;
      const y = 0.62 + u * 2.15;
      const radius = THREE.MathUtils.lerp(0.92, 0.22, u) + Math.sin(u * 20) * 0.02;
      const angle = u * Math.PI * 6.5;
      gPts.push(new THREE.Vector3(Math.cos(angle) * radius, y, Math.sin(angle) * radius));
    }
    const garland = new THREE.Mesh(
      new THREE.TubeGeometry(new THREE.CatmullRomCurve3(gPts), 56, 0.026, 6, false),
      new THREE.MeshStandardMaterial({ color: 0xf5c84c, metalness: 0.92, roughness: 0.22 }),
    );
    this.treeGroup.add(garland);

    // Metallic ornaments & twinkling lights
    const ornColors = [0xdc2626, 0xf5c84c, 0x7c3aed, 0xf8fafc, 0xe11d48];
    const ornGeo = new THREE.SphereGeometry(0.082, 12, 10);
    for (let i = 0; i < 18; i++) {
      const u = (i + 0.5) / 18;
      const y = 0.68 + u * 1.98;
      const r = THREE.MathUtils.lerp(0.9, 0.28, u);
      const a = i * 2.39996; // Golden angle distribution
      const c = ornColors[i % ornColors.length];
      const m = new THREE.Mesh(
        ornGeo,
        new THREE.MeshStandardMaterial({ color: c, roughness: 0.18, metalness: 0.85 }),
      );
      m.position.set(Math.cos(a) * r, y, Math.sin(a) * r);
      this.treeGroup.add(m);
    }

    const tinyGeo = new THREE.SphereGeometry(0.044, 8, 8);
    const tinyColors = [0xfef08a, 0xfca5a5, 0xa7f3d0, 0xd8b4fe];
    for (let i = 0; i < 16; i++) {
      const u = i / 16;
      const y = 0.72 + u * 1.95;
      const r = THREE.MathUtils.lerp(0.92, 0.29, u);
      const a = i * 2.39996 + 1.1;
      const col = tinyColors[i % tinyColors.length];
      const mat = new THREE.MeshStandardMaterial({
        color: col,
        emissive: col,
        emissiveIntensity: 1.6,
        roughness: 0.2,
      });
      const bulb = new THREE.Mesh(tinyGeo, mat);
      bulb.position.set(Math.cos(a) * r, y, Math.sin(a) * r);
      this.treeGroup.add(bulb);
      this.treeLightMats.push({ mat, phase: i * 0.52 });
    }

    // Glowing beveled 3D star topper
    const starGeo = new THREE.ExtrudeGeometry(createStarShape(0.28, 0.12, 5), {
      depth: 0.08,
      bevelEnabled: true,
      bevelThickness: 0.03,
      bevelSize: 0.025,
      bevelSegments: 2,
    });
    starGeo.center();
    this.treeStar = new THREE.Mesh(
      starGeo,
      new THREE.MeshStandardMaterial({
        color: 0xffe066,
        emissive: 0xf59e0b,
        emissiveIntensity: 1.15,
        metalness: 0.85,
        roughness: 0.18,
      }),
    );
    this.treeStar.position.y = 3.06;
    this.treeGroup.add(this.treeStar);

    const starLight = new THREE.PointLight(0xffd766, 2.2, 6, 2);
    starLight.position.set(0, 3.06, 0.25);
    this.treeGroup.add(starLight);
  }

  buildSnowman() {
    this.snowmanGroup = new THREE.Group();
    const snowMat = new THREE.MeshStandardMaterial({ color: 0xf4f8fc, roughness: 0.86, metalness: 0.02 });
    const coalMat = new THREE.MeshStandardMaterial({ color: 0x1e2430, roughness: 0.45, metalness: 0.1 });
    const scarfMat = new THREE.MeshStandardMaterial({ color: 0x6d28d9, roughness: 0.78 });
    const hatMat = new THREE.MeshStandardMaterial({ color: 0x221c35, roughness: 0.65, metalness: 0.12 });
    const gold = new THREE.MeshStandardMaterial({ color: 0xd4af37, roughness: 0.25, metalness: 0.9 });
    const twigMat = new THREE.MeshStandardMaterial({ color: 0x6b4423, roughness: 0.9 });

    const s1 = new THREE.Mesh(new THREE.SphereGeometry(0.46, 18, 16), snowMat);
    s1.position.y = 0.42;
    s1.castShadow = true;
    const s2 = new THREE.Mesh(new THREE.SphereGeometry(0.34, 18, 16), snowMat);
    s2.position.y = 0.98;
    s2.castShadow = true;
    const s3 = new THREE.Mesh(new THREE.SphereGeometry(0.24, 16, 14), snowMat);
    s3.position.y = 1.44;
    s3.castShadow = true;
    this.snowmanGroup.add(s1, s2, s3);

    // Coal buttons & eyes
    [0.86, 1.0, 1.14].forEach((y) => {
      const btn = new THREE.Mesh(new THREE.SphereGeometry(0.036, 8, 8), coalMat);
      btn.position.set(0, y, 0.32);
      this.snowmanGroup.add(btn);
    });
    for (const side of [-1, 1]) {
      const eye = new THREE.Mesh(new THREE.SphereGeometry(0.028, 8, 8), coalMat);
      eye.position.set(side * 0.085, 1.5, 0.21);
      this.snowmanGroup.add(eye);
    }

    // Carrot nose
    const nose = new THREE.Mesh(
      new THREE.ConeGeometry(0.042, 0.24, 10),
      new THREE.MeshStandardMaterial({ color: 0xf97316, roughness: 0.65 }),
    );
    nose.rotation.x = Math.PI / 2;
    nose.position.set(0, 1.43, 0.32);
    this.snowmanGroup.add(nose);

    // Royal purple scarf & hanging tail
    const scarfRing = new THREE.Mesh(new THREE.TorusGeometry(0.24, 0.06, 8, 20), scarfMat);
    scarfRing.rotation.x = Math.PI / 2;
    scarfRing.position.y = 1.24;
    this.snowmanGroup.add(scarfRing);

    const scarfTail = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.36, 0.045), scarfMat);
    scarfTail.position.set(0.14, 1.07, 0.24);
    scarfTail.rotation.z = -0.22;
    this.snowmanGroup.add(scarfTail);

    // Twig arms
    for (const side of [-1, 1]) {
      const arm = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.032, 0.56, 6), twigMat);
      arm.rotation.z = side * -1.08;
      arm.position.set(side * 0.48, 1.08, 0);
      this.snowmanGroup.add(arm);
    }

    // Classic velvet top hat with gold band
    const brim = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.32, 0.04, 18), hatMat);
    brim.position.y = 1.65;
    const crown = new THREE.Mesh(new THREE.CylinderGeometry(0.19, 0.21, 0.34, 18), hatMat);
    crown.position.y = 1.83;
    const band = new THREE.Mesh(new THREE.CylinderGeometry(0.205, 0.208, 0.065, 18), gold);
    band.position.y = 1.71;
    this.snowmanGroup.add(brim, crown, band);
  }

  buildDecorMiniGifts() {
    const miniDefs = [
      { x: -1.15, z: 0.72, s: 0.44, col: 0xb91c2c, rib: 0xf6d365, ry: 0.3 },
      { x: -1.68, z: 0.58, s: 0.36, col: 0x6d28d9, rib: 0xfef3c7, ry: -0.4 },
      { x: 0.92, z: 0.78, s: 0.38, col: 0x059669, rib: 0xf5c84c, ry: 0.25 },
    ];
    for (const d of miniDefs) {
      const g = new THREE.Group();
      const body = new THREE.Mesh(
        new THREE.BoxGeometry(d.s, d.s * 0.85, d.s),
        new THREE.MeshStandardMaterial({ color: d.col, roughness: 0.48, metalness: 0.14 }),
      );
      body.position.y = d.s * 0.425;
      body.castShadow = true;
      const rMat = new THREE.MeshStandardMaterial({ color: d.rib, roughness: 0.25, metalness: 0.82 });
      const r1 = new THREE.Mesh(new THREE.BoxGeometry(d.s + 0.02, d.s * 0.88, d.s * 0.16), rMat);
      r1.position.y = d.s * 0.43;
      const r2 = new THREE.Mesh(new THREE.BoxGeometry(d.s * 0.16, d.s * 0.88, d.s + 0.02), rMat);
      r2.position.y = d.s * 0.43;
      g.add(body, r1, r2);
      g.position.set(d.x, 0, d.z);
      g.rotation.y = d.ry;
      this.popupStage.add(g);
    }
  }

  /* ----------------------------------------------------------------------
     Screen 3: 6 Wrapped 3D Gift Boxes & 6 Bespoke 3D Presents
     ---------------------------------------------------------------------- */
  buildSixGiftDisplay() {
    this.giftsGroup = new THREE.Group();
    this.giftsGroup.position.set(0, 0.06, 0);
    this.giftsGroup.visible = false;
    this.scene.add(this.giftsGroup);

    // 2 rows x 3 columns arranged harmoniously for narrow portrait phones AND desktops
    const layout = [
      { x: -1.48, z: -0.68 },
      { x: 0.0, z: -0.82 },
      { x: 1.48, z: -0.68 },
      { x: -1.42, z: 0.86 },
      { x: 0.0, z: 0.98 },
      { x: 1.42, z: 0.86 },
    ];

    this.giftBoxes = [];

    for (let i = 0; i < 6; i++) {
      const theme = GIFT_BOX_THEMES[i];
      const pos = layout[i];

      const root = new THREE.Group();
      root.position.set(pos.x, 0, pos.z);
      root.rotation.y = (i % 3 - 1) * -0.14;
      this.giftsGroup.add(root);

      // Soft contact shadow
      const sh = new THREE.Mesh(
        new THREE.PlaneGeometry(1.45, 1.45),
        new THREE.MeshBasicMaterial({ map: this.texShadow, transparent: true, depthWrite: false, opacity: 0.55 }),
      );
      sh.rotation.x = -Math.PI / 2;
      sh.position.y = 0.012;
      root.add(sh);

      const shakePivot = new THREE.Group();
      root.add(shakePivot);

      const boxMat = new THREE.MeshStandardMaterial({ color: theme.box, roughness: 0.42, metalness: 0.16 });
      const ribMat = new THREE.MeshStandardMaterial({ color: theme.ribbon, roughness: 0.22, metalness: 0.86 });
      const inMat = new THREE.MeshStandardMaterial({ color: theme.inside, roughness: 0.9 });

      const size = 0.96;
      const h = 0.78;
      // Box walls built as outer shell + recessed dark velvet interior top
      const body = new THREE.Mesh(new THREE.BoxGeometry(size, h, size), boxMat);
      body.position.y = h / 2;
      body.castShadow = true;
      body.receiveShadow = true;
      shakePivot.add(body);

      const cavity = new THREE.Mesh(new THREE.PlaneGeometry(size - 0.1, size - 0.1), inMat);
      cavity.rotation.x = -Math.PI / 2;
      cavity.position.y = h + 0.004;
      shakePivot.add(cavity);

      // Crossed satin ribbons on box body
      const rA = new THREE.Mesh(new THREE.BoxGeometry(size + 0.03, h + 0.01, 0.15), ribMat);
      rA.position.y = h / 2;
      const rB = new THREE.Mesh(new THREE.BoxGeometry(0.15, h + 0.01, size + 0.03), ribMat);
      rB.position.y = h / 2;
      shakePivot.add(rA, rB);

      // Lifting Lid Group
      const lid = new THREE.Group();
      lid.position.y = h;
      shakePivot.add(lid);

      const lidMesh = new THREE.Mesh(new THREE.BoxGeometry(size + 0.1, 0.19, size + 0.1), boxMat);
      lidMesh.position.y = 0.095;
      lidMesh.castShadow = true;
      lid.add(lidMesh);

      const lrA = new THREE.Mesh(new THREE.BoxGeometry(size + 0.13, 0.205, 0.15), ribMat);
      lrA.position.y = 0.098;
      const lrB = new THREE.Mesh(new THREE.BoxGeometry(0.15, 0.205, size + 0.13), ribMat);
      lrB.position.y = 0.098;
      lid.add(lrA, lrB);

      // Multi-loop 3D satin bow on lid
      const bowKnot = new THREE.Mesh(new THREE.SphereGeometry(0.085, 10, 10), ribMat);
      bowKnot.position.y = 0.24;
      lid.add(bowKnot);
      for (let b = 0; b < 4; b++) {
        const loop = new THREE.Mesh(new THREE.TorusGeometry(0.12, 0.036, 8, 16), ribMat);
        const angle = (b / 4) * Math.PI * 2 + Math.PI / 4;
        loop.position.set(Math.cos(angle) * 0.13, 0.26, Math.sin(angle) * 0.13);
        loop.rotation.y = -angle;
        loop.rotation.z = 0.45;
        lid.add(loop);
      }

      // Container for the rising shuffled 3D present
      const presentAnchor = new THREE.Group();
      presentAnchor.position.y = h - 0.1;
      presentAnchor.scale.set(0.001, 0.001, 0.001);
      presentAnchor.visible = false;
      root.add(presentAnchor);

      // Invisible generous raycast hitbox
      const hitMesh = new THREE.Mesh(
        new THREE.BoxGeometry(1.24, 1.35, 1.24),
        new THREE.MeshBasicMaterial({ visible: false }),
      );
      hitMesh.position.y = 0.65;
      hitMesh.userData.giftIndex = i;
      root.add(hitMesh);

      this.giftBoxes.push({
        index: i,
        theme,
        root,
        shakePivot,
        lid,
        presentAnchor,
        hitMesh,
        state: 'closed', // 'closed' | 'shaking' | 'opened'
        shakeTime: 0,
        openProgress: 0,
        presentMesh: null,
        presentId: null,
      });
    }
  }

  assignPresentsToBoxes(presentOrder) {
    for (let i = 0; i < 6; i++) {
      const box = this.giftBoxes[i];
      if (box.presentMesh) {
        box.presentAnchor.remove(box.presentMesh);
        box.presentMesh = null;
      }
      const presentIdx = presentOrder[i];
      const presentId = PRESENTS[presentIdx].id;
      box.presentId = presentId;
      box.presentMesh = this.createPresentMesh(presentId);
      box.presentAnchor.add(box.presentMesh);

      // Reset animation state
      box.state = 'closed';
      box.shakeTime = 0;
      box.openProgress = 0;
      box.shakePivot.rotation.set(0, 0, 0);
      box.shakePivot.position.set(0, 0, 0);
      box.lid.position.set(0, 0.78, 0);
      box.lid.rotation.set(0, 0, 0);
      box.presentAnchor.visible = false;
      box.presentAnchor.position.set(0, 0.68, 0);
      box.presentAnchor.scale.set(0.001, 0.001, 0.001);
    }
  }

  createPresentMesh(id) {
    const g = new THREE.Group();
    const gold = new THREE.MeshStandardMaterial({ color: 0xf5c84c, roughness: 0.2, metalness: 0.92 });

    if (id === 'bouquet') {
      const wrap = new THREE.Mesh(
        new THREE.ConeGeometry(0.32, 0.56, 14, 1, true),
        new THREE.MeshStandardMaterial({ color: 0xd6b48c, roughness: 0.85, side: THREE.DoubleSide }),
      );
      wrap.rotation.x = Math.PI;
      wrap.position.y = 0.28;
      g.add(wrap);

      const tie = new THREE.Mesh(new THREE.TorusGeometry(0.14, 0.028, 8, 16), new THREE.MeshStandardMaterial({ color: 0x6d28d9, roughness: 0.4 }));
      tie.rotation.x = Math.PI / 2;
      tie.position.y = 0.26;
      g.add(tie);

      const leafMat = new THREE.MeshStandardMaterial({ color: 0x059669, roughness: 0.7 });
      for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2;
        const leaf = new THREE.Mesh(new THREE.SphereGeometry(0.11, 8, 8), leafMat);
        leaf.scale.set(0.6, 1.4, 0.25);
        leaf.position.set(Math.cos(a) * 0.24, 0.54, Math.sin(a) * 0.24);
        leaf.rotation.z = -Math.cos(a) * 0.55;
        g.add(leaf);
      }
      const bloomCols = [0xdc2626, 0xec4899, 0x9333ea, 0xf59e0b, 0xfb7185, 0xfde047];
      const bloomOffsets = [
        [0, 0.68, 0],
        [0.18, 0.62, 0.1],
        [-0.18, 0.62, 0.1],
        [0.14, 0.6, -0.15],
        [-0.14, 0.6, -0.15],
        [0, 0.6, 0.2],
      ];
      bloomOffsets.forEach(([x, y, z], idx) => {
        const petal = new THREE.Mesh(
          new THREE.DodecahedronGeometry(0.115, 0),
          new THREE.MeshStandardMaterial({ color: bloomCols[idx], roughness: 0.55 }),
        );
        petal.position.set(x, y, z);
        const center = new THREE.Mesh(new THREE.SphereGeometry(0.045, 8, 8), gold);
        center.position.set(x, y + 0.06, z + 0.04);
        g.add(petal, center);
      });
    } else if (id === 'teddy') {
      const fur = new THREE.MeshStandardMaterial({ color: 0xb8763e, roughness: 0.88 });
      const pad = new THREE.MeshStandardMaterial({ color: 0xe9c49a, roughness: 0.85 });
      const dark = new THREE.MeshStandardMaterial({ color: 0x1e2430, roughness: 0.25 });
      const bow = new THREE.MeshStandardMaterial({ color: 0xb91c2c, roughness: 0.45 });

      const torso = new THREE.Mesh(new THREE.SphereGeometry(0.24, 16, 14), fur);
      torso.scale.set(1, 1.15, 0.9);
      torso.position.y = 0.28;
      const belly = new THREE.Mesh(new THREE.SphereGeometry(0.15, 12, 10), pad);
      belly.scale.set(0.95, 1.1, 0.5);
      belly.position.set(0, 0.28, 0.17);
      const head = new THREE.Mesh(new THREE.SphereGeometry(0.2, 16, 14), fur);
      head.position.y = 0.6;
      const muzzle = new THREE.Mesh(new THREE.SphereGeometry(0.085, 12, 10), pad);
      muzzle.scale.set(1.2, 0.85, 0.8);
      muzzle.position.set(0, 0.55, 0.17);
      const nose = new THREE.Mesh(new THREE.SphereGeometry(0.032, 8, 8), dark);
      nose.position.set(0, 0.575, 0.235);
      g.add(torso, belly, head, muzzle, nose);

      for (const s of [-1, 1]) {
        const ear = new THREE.Mesh(new THREE.SphereGeometry(0.075, 10, 10), fur);
        ear.position.set(s * 0.15, 0.76, 0);
        const eye = new THREE.Mesh(new THREE.SphereGeometry(0.026, 8, 8), dark);
        eye.position.set(s * 0.075, 0.64, 0.18);
        const arm = new THREE.Mesh(new THREE.CapsuleGeometry(0.068, 0.16, 5, 8), fur);
        arm.position.set(s * 0.25, 0.34, 0.04);
        arm.rotation.z = s * 0.55;
        const leg = new THREE.Mesh(new THREE.CapsuleGeometry(0.075, 0.14, 5, 8), fur);
        leg.position.set(s * 0.14, 0.1, 0.14);
        leg.rotation.x = Math.PI / 2 - 0.3;
        g.add(ear, eye, arm, leg);
      }
      const knot = new THREE.Mesh(new THREE.SphereGeometry(0.042, 8, 8), gold);
      knot.position.set(0, 0.44, 0.2);
      const wingL = new THREE.Mesh(new THREE.ConeGeometry(0.06, 0.12, 6), bow);
      wingL.rotation.z = -Math.PI / 2;
      wingL.position.set(-0.07, 0.44, 0.2);
      const wingR = new THREE.Mesh(new THREE.ConeGeometry(0.06, 0.12, 6), bow);
      wingR.rotation.z = Math.PI / 2;
      wingR.position.set(0.07, 0.44, 0.2);
      g.add(knot, wingL, wingR);
    } else if (id === 'chocolates') {
      const tray = new THREE.Mesh(
        new THREE.BoxGeometry(0.62, 0.14, 0.46),
        new THREE.MeshStandardMaterial({ color: 0x701a3f, roughness: 0.4, metalness: 0.2 }),
      );
      tray.position.y = 0.26;
      tray.rotation.x = 0.42;
      g.add(tray);

      const rim = new THREE.Mesh(new THREE.BoxGeometry(0.65, 0.04, 0.49), gold);
      rim.position.set(0, 0.31, -0.02);
      rim.rotation.x = 0.42;
      g.add(rim);

      const truffles = [
        [-0.18, 0.07, 0x4e2612],
        [0, 0.07, 0x2b1208],
        [0.18, 0.07, 0xf3e5cf],
        [-0.18, -0.09, 0x8b4513],
        [0, -0.09, 0xd97706],
        [0.18, -0.09, 0x3f1d0d],
      ];
      for (const [tx, tz, col] of truffles) {
        const ch = new THREE.Mesh(
          new THREE.SphereGeometry(0.075, 12, 10),
          new THREE.MeshStandardMaterial({ color: col, roughness: 0.28, metalness: 0.08 }),
        );
        ch.position.set(tx, 0.33 + tz * -0.4, tz * 0.9);
        g.add(ch);
      }
    } else if (id === 'lantern') {
      const base = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.28, 0.1, 6), gold);
      base.position.y = 0.14;
      const glass = new THREE.Mesh(
        new THREE.CylinderGeometry(0.18, 0.18, 0.42, 8),
        new THREE.MeshStandardMaterial({
          color: 0xfde68a,
          emissive: 0xf59e0b,
          emissiveIntensity: 1.45,
          transparent: true,
          opacity: 0.88,
          roughness: 0.15,
        }),
      );
      glass.position.y = 0.4;
      const cap = new THREE.Mesh(new THREE.ConeGeometry(0.28, 0.2, 6), gold);
      cap.position.y = 0.7;
      const ring = new THREE.Mesh(new THREE.TorusGeometry(0.08, 0.018, 8, 16), gold);
      ring.position.y = 0.85;
      g.add(base, glass, cap, ring);
      for (let p = 0; p < 4; p++) {
        const a = (p / 4) * Math.PI * 2 + Math.PI / 4;
        const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.44, 6), gold);
        bar.position.set(Math.cos(a) * 0.2, 0.4, Math.sin(a) * 0.2);
        g.add(bar);
      }
      const lGlow = new THREE.PointLight(0xffb703, 1.4, 3.5, 2);
      lGlow.position.y = 0.42;
      g.add(lGlow);
    } else if (id === 'star') {
      const starGeo = new THREE.ExtrudeGeometry(createStarShape(0.36, 0.16, 5), {
        depth: 0.1,
        bevelEnabled: true,
        bevelThickness: 0.04,
        bevelSize: 0.03,
        bevelSegments: 2,
      });
      starGeo.center();
      const star = new THREE.Mesh(
        starGeo,
        new THREE.MeshStandardMaterial({
          color: 0xffdf59,
          emissive: 0xd97706,
          emissiveIntensity: 0.68,
          metalness: 0.9,
          roughness: 0.15,
        }),
      );
      star.position.y = 0.48;
      const gem = new THREE.Mesh(
        new THREE.OctahedronGeometry(0.11, 0),
        new THREE.MeshStandardMaterial({ color: 0x059669, emissive: 0x047857, emissiveIntensity: 0.6, roughness: 0.1, metalness: 0.3 }),
      );
      gem.position.set(0, 0.48, 0.08);
      g.add(star, gem);
    } else if (id === 'scroll') {
      const sheet = new THREE.Mesh(
        new THREE.BoxGeometry(0.46, 0.52, 0.03),
        new THREE.MeshStandardMaterial({ map: this.texScroll, roughness: 0.85 }),
      );
      sheet.position.y = 0.46;
      const topRoll = new THREE.Mesh(
        new THREE.CylinderGeometry(0.065, 0.065, 0.62, 14),
        new THREE.MeshStandardMaterial({ color: 0xe6d2ab, roughness: 0.78 }),
      );
      topRoll.rotation.z = Math.PI / 2;
      topRoll.position.set(0, 0.72, 0.02);
      const botRoll = topRoll.clone();
      botRoll.position.set(0, 0.2, 0.02);
      g.add(sheet, topRoll, botRoll);
      for (const s of [-1, 1]) {
        for (const y of [0.2, 0.72]) {
          const cap = new THREE.Mesh(new THREE.SphereGeometry(0.072, 10, 10), gold);
          cap.position.set(s * 0.32, y, 0.02);
          g.add(cap);
        }
      }
      const seal = new THREE.Mesh(
        new THREE.CylinderGeometry(0.085, 0.085, 0.035, 16),
        new THREE.MeshStandardMaterial({ color: 0xb91c2c, roughness: 0.42 }),
      );
      seal.rotation.x = Math.PI / 2;
      seal.position.set(0.14, 0.3, 0.03);
      g.add(seal);
    }

    return g;
  }

  /* ----------------------------------------------------------------------
     Particle Systems: Layered Snowfall, Confetti, Sparkles & Fireworks
     ---------------------------------------------------------------------- */
  buildSnowfall() {
    this.snowLayers = [];
    const nearCount = this.isSmallScreen ? 150 : 280;
    const farCount = this.isSmallScreen ? 110 : 240;

    const specs = [
      { count: nearCount, size: 0.14, speed: 0.85, spreadX: 16, spreadZ: 12, opacity: 0.92 },
      { count: farCount, size: 0.09, speed: 0.42, spreadX: 24, spreadZ: 18, opacity: 0.6 },
    ];

    for (const s of specs) {
      const positions = new Float32Array(s.count * 3);
      const drifts = new Float32Array(s.count);
      for (let i = 0; i < s.count; i++) {
        positions[i * 3] = (Math.random() - 0.5) * s.spreadX;
        positions[i * 3 + 1] = Math.random() * 11;
        positions[i * 3 + 2] = (Math.random() - 0.5) * s.spreadZ - 1;
        drifts[i] = Math.random() * Math.PI * 2;
      }
      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
      const pts = new THREE.Points(
        geo,
        new THREE.PointsMaterial({
          size: s.size,
          map: this.texSnow,
          transparent: true,
          opacity: s.opacity,
          depthWrite: false,
          color: 0xffffff,
        }),
      );
      pts.frustumCulled = false;
      this.scene.add(pts);
      this.snowLayers.push({ pts, drifts, spec: s });
    }
  }

  buildConfettiSystem() {
    const count = this.isSmallScreen ? 90 : 160;
    const geo = new THREE.PlaneGeometry(0.11, 0.065);
    const mat = new THREE.MeshBasicMaterial({ side: THREE.DoubleSide });
    const mesh = new THREE.InstancedMesh(geo, mat, count);
    mesh.frustumCulled = false;
    mesh.visible = false;

    const palette = [0xdc2626, 0xf5c84c, 0x10b981, 0x8b5cf6, 0xffffff, 0xfb7185];
    const particles = [];
    for (let i = 0; i < count; i++) {
      this._color.setHex(palette[i % palette.length]);
      mesh.setColorAt(i, this._color);
      particles.push({
        pos: new THREE.Vector3(),
        vel: new THREE.Vector3(),
        rot: new THREE.Euler(),
        rVel: new THREE.Vector3(),
        life: 0,
      });
    }
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
    this.scene.add(mesh);
    this.confetti = { mesh, particles, active: false };
  }

  triggerConfetti(originY = 2.6) {
    if (!this.confetti) return;
    this.confetti.active = true;
    this.confetti.mesh.visible = true;
    for (const p of this.confetti.particles) {
      p.pos.set((Math.random() - 0.5) * 1.4, originY + Math.random() * 0.6, (Math.random() - 0.5) * 0.9);
      p.vel.set((Math.random() - 0.5) * 4.5, 2.2 + Math.random() * 3.8, (Math.random() - 0.5) * 3.2);
      p.rot.set(Math.random() * 6, Math.random() * 6, Math.random() * 6);
      p.rVel.set((Math.random() - 0.5) * 7, (Math.random() - 0.5) * 7, (Math.random() - 0.5) * 7);
      p.life = 2.4 + Math.random() * 1.6;
    }
  }

  spawnSparkleBurst(worldPos, accentHex = 0xf5c84c) {
    const count = this.isSmallScreen ? 42 : 68;
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const vels = [];
    const c1 = new THREE.Color(accentHex);
    const c2 = new THREE.Color(0xfff8d6);

    for (let i = 0; i < count; i++) {
      pos[i * 3] = worldPos.x;
      pos[i * 3 + 1] = worldPos.y;
      pos[i * 3 + 2] = worldPos.z;
      const mixed = i % 2 === 0 ? c2 : c1;
      col[i * 3] = mixed.r;
      col[i * 3 + 1] = mixed.g;
      col[i * 3 + 2] = mixed.b;

      const theta = Math.random() * Math.PI * 2;
      const speed = 1.1 + Math.random() * 2.6;
      vels.push({
        x: Math.cos(theta) * speed,
        y: 2.0 + Math.random() * 3.4,
        z: Math.sin(theta) * speed,
      });
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
    const mat = new THREE.PointsMaterial({
      size: 0.24,
      map: this.texSparkle,
      transparent: true,
      opacity: 1,
      vertexColors: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const pts = new THREE.Points(geo, mat);
    pts.frustumCulled = false;
    this.scene.add(pts);
    this.sparkles.push({ pts, geo, mat, vels, life: 1.5, maxLife: 1.5 });
  }

  spawnFireworkBurst() {
    const colors = [0xff4d6d, 0xf6d365, 0x34d399, 0xc084fc, 0x60a5fa, 0xffffff];
    const burstColor = colors[cryptoRandomInt(colors.length)];
    const center = new THREE.Vector3(
      (Math.random() - 0.5) * 6.5,
      3.4 + Math.random() * 2.4,
      -2.2 - Math.random() * 2.4,
    );
    const count = this.isSmallScreen ? 56 : 92;
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const vels = [];
    const base = new THREE.Color(burstColor);
    const gold = new THREE.Color(0xfff3c4);

    for (let i = 0; i < count; i++) {
      pos[i * 3] = center.x;
      pos[i * 3 + 1] = center.y;
      pos[i * 3 + 2] = center.z;
      const c = i % 3 === 0 ? gold : base;
      col[i * 3] = c.r;
      col[i * 3 + 1] = c.g;
      col[i * 3 + 2] = c.b;

      const u = Math.random();
      const v = Math.random();
      const theta = 2 * Math.PI * u;
      const phi = Math.acos(2 * v - 1);
      const speed = 1.6 + Math.random() * 2.8;
      vels.push({
        x: Math.sin(phi) * Math.cos(theta) * speed,
        y: Math.cos(phi) * speed,
        z: Math.sin(phi) * Math.sin(theta) * speed,
      });
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
    const mat = new THREE.PointsMaterial({
      size: 0.28,
      map: this.texSparkle,
      transparent: true,
      opacity: 1,
      vertexColors: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const pts = new THREE.Points(geo, mat);
    pts.frustumCulled = false;
    this.scene.add(pts);
    this.fireworks.push({ pts, geo, mat, vels, life: 1.85, maxLife: 1.85 });

    if (this.cb.onFireworkPop) this.cb.onFireworkPop();
  }

  /* ----------------------------------------------------------------------
     Screen Transitions & Interactions
     ---------------------------------------------------------------------- */
  applyCameraGoal(screenName, instant = false) {
    this.screen = screenName;
    const aspect = this.width / Math.max(1, this.height);
    const tanHalfV = Math.tan(THREE.MathUtils.degToRad(this.camera.fov / 2));
    const isPortrait = aspect < 0.8;

    if (screenName === 'welcome') {
      const z = Math.max(5.9, 1.82 / (tanHalfV * aspect));
      this.camGoalPos.set(0.24, isPortrait ? 2.05 : 2.15, z);
      this.camGoalTarget.set(0, 1.66, 0.18);
    } else if (screenName === 'open') {
      const z = Math.max(6.2, 2.28 / (tanHalfV * aspect));
      this.camGoalPos.set(0.0, isPortrait ? 2.6 : 2.35, z);
      this.camGoalTarget.set(0.0, isPortrait ? 1.42 : 1.48, 0.05);
    } else if (screenName === 'gifts') {
      const z = Math.max(5.6, 2.32 / (tanHalfV * aspect));
      this.camGoalPos.set(0.0, isPortrait ? 4.4 : 3.45, z);
      this.camGoalTarget.set(0.0, isPortrait ? 0.55 : 0.62, 0.15);
    }

    if (instant) {
      this.camera.position.copy(this.camGoalPos);
      this.camTarget.copy(this.camGoalTarget);
      this.camera.lookAt(this.camTarget);
    }
  }

  openCard() {
    this.cardOpenTarget = 1;
    this.giftsGroup.visible = false;
    this.cardDiorama.visible = true;
    this.userYawTarget = 0;
    this.userPitchTarget = 0;
    this.applyCameraGoal('open');
    this.triggerConfetti(2.5);
    this.santaJumpVel = 3.2;
    this.santaWaveBoost = 2.6;
  }

  showGiftsScreen() {
    this.giftsGroup.visible = true;
    this.cardDiorama.visible = false;
    this.fireworksActive = false;
    this.userYawTarget = 0;
    this.userPitchTarget = 0;
    this.applyCameraGoal('gifts');
  }

  showFinaleCelebration() {
    this.fireworksActive = true;
    this.nextFireworkTime = this.elapsed + 0.15;
    this.triggerConfetti(4.2);
    this.spawnFireworkBurst();
    this.applyCameraGoal('gifts');
  }

  setSantaSpeaking(active) {
    this.santaSpeaking = active;
    if (active) {
      this.santaWaveBoost = Math.max(this.santaWaveBoost, 2.0);
    }
  }

  triggerSantaJump() {
    this.santaJumpVel = 4.2;
    this.santaWaveBoost = 3.0;
    this.triggerConfetti(2.7);
  }

  openGiftBox(index, onRevealComplete) {
    const box = this.giftBoxes[index];
    if (!box) return false;
    if (box.state === 'shaking') return false;
    if (box.state === 'opened') {
      // Allow re-viewing already opened gift wish gracefully
      if (onRevealComplete) onRevealComplete(index);
      return true;
    }

    box.state = 'shaking';
    box.shakeTime = 0;
    box.onRevealComplete = onRevealComplete;
    this.activeGiftIndex = index;
    return true;
  }

  bindEvents() {
    const el = this.renderer.domElement;

    this.onPointerDown = (e) => {
      if (e.button && e.button !== 0) return;
      this.isPointerDown = true;
      this.pointerMoved = false;
      this.downX = e.clientX;
      this.downY = e.clientY;
      this.lastX = e.clientX;
      this.lastY = e.clientY;
    };

    this.onPointerMove = (e) => {
      if (!this.isPointerDown) return;
      const dx = e.clientX - this.lastX;
      const dy = e.clientY - this.lastY;
      this.lastX = e.clientX;
      this.lastY = e.clientY;
      if (Math.hypot(e.clientX - this.downX, e.clientY - this.downY) > 7) {
        this.pointerMoved = true;
      }
      this.userYawTarget = THREE.MathUtils.clamp(this.userYawTarget - dx * 0.0045, -0.45, 0.45);
      this.userPitchTarget = THREE.MathUtils.clamp(this.userPitchTarget - dy * 0.0028, -0.18, 0.22);
    };

    this.onPointerUp = (e) => {
      if (!this.isPointerDown) return;
      this.isPointerDown = false;
      if (this.pointerMoved) return;

      // Tap / Click raycasting
      const rect = el.getBoundingClientRect();
      this.pointerNdc.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      this.pointerNdc.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      this.raycaster.setFromCamera(this.pointerNdc, this.camera);

      if (this.screen === 'open' && this.santaHitMesh) {
        const hits = this.raycaster.intersectObject(this.santaHitMesh, false);
        if (hits.length > 0 && this.cb.onSantaTap) {
          this.cb.onSantaTap();
        }
      } else if (this.screen === 'gifts') {
        const hitTargets = this.giftBoxes.map((b) => b.hitMesh);
        const hits = this.raycaster.intersectObjects(hitTargets, false);
        if (hits.length > 0 && this.cb.onGiftTap) {
          const idx = hits[0].object.userData.giftIndex;
          this.cb.onGiftTap(idx);
        }
      }
    };

    this.onResize = () => {
      if (this.disposed) return;
      this.width = this.mountEl.clientWidth || window.innerWidth;
      this.height = this.mountEl.clientHeight || window.innerHeight;
      this.isSmallScreen = this.width < 640;
      this.camera.aspect = this.width / Math.max(1, this.height);
      this.camera.updateProjectionMatrix();
      this.renderer.setPixelRatio(this.isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2));
      this.renderer.setSize(this.width, this.height);
      this.applyCameraGoal(this.screen);
    };

    this.onContextLost = (e) => {
      e.preventDefault();
      if (this.cb.onContextLost) this.cb.onContextLost();
    };

    el.addEventListener('pointerdown', this.onPointerDown);
    window.addEventListener('pointermove', this.onPointerMove);
    window.addEventListener('pointerup', this.onPointerUp);
    window.addEventListener('pointercancel', this.onPointerUp);
    window.addEventListener('resize', this.onResize);
    el.addEventListener('webglcontextlost', this.onContextLost);
  }

  /* ----------------------------------------------------------------------
     Animation Loop (GC-Free, Frame-Rate Independent, Software-WebGL Safe)
     ---------------------------------------------------------------------- */
  afterDraw(cb) {
    const gl = this.renderer.getContext();
    if (!gl || !gl.fenceSync) {
      this.frameId = window.setTimeout(cb, 90);
      return;
    }
    const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
    gl.flush();
    const poll = () => {
      if (this.disposed) {
        if (sync) gl.deleteSync(sync);
        return;
      }
      const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
      if (state === gl.UNSIGNALED) {
        this.frameId = window.setTimeout(poll, 6);
      } else {
        if (sync) gl.deleteSync(sync);
        this.frameId = window.setTimeout(cb, 80);
      }
    };
    this.frameId = window.setTimeout(poll, 6);
  }

  tick() {
    if (this.disposed) return;
    const now = performance.now();
    const dt = Math.min((now - this.lastTimestamp) / 1000, 0.05);
    this.lastTimestamp = now;
    this.elapsed += dt;

    this.updateScene(dt);
    this.renderer.render(this.scene, this.camera);

    if (this.isSoftwareGl) {
      this.afterDraw(() => this.tick());
    } else {
      this.frameId = requestAnimationFrame(() => this.tick());
    }
  }

  updateScene(dt) {
    const t = this.elapsed;

    // Smooth camera orbit + slight drag/swipe rotation
    this.userYaw = THREE.MathUtils.damp(this.userYaw, this.userYawTarget, 5.5, dt);
    this.userPitch = THREE.MathUtils.damp(this.userPitch, this.userPitchTarget, 5.5, dt);

    const dx = this.camGoalPos.x - this.camGoalTarget.x;
    const dz = this.camGoalPos.z - this.camGoalTarget.z;
    const radius = Math.hypot(dx, dz);
    const baseAngle = Math.atan2(dx, dz);
    const rotatedAngle = baseAngle + this.userYaw;

    this._vecA.set(
      this.camGoalTarget.x + Math.sin(rotatedAngle) * radius,
      THREE.MathUtils.clamp(this.camGoalPos.y + this.userPitch * 2.2, 0.9, 6.2),
      this.camGoalTarget.z + Math.cos(rotatedAngle) * radius,
    );

    this.camera.position.x = THREE.MathUtils.damp(this.camera.position.x, this._vecA.x, 4.0, dt);
    this.camera.position.y = THREE.MathUtils.damp(this.camera.position.y, this._vecA.y, 4.0, dt);
    this.camera.position.z = THREE.MathUtils.damp(this.camera.position.z, this._vecA.z, 4.0, dt);
    this.camTarget.x = THREE.MathUtils.damp(this.camTarget.x, this.camGoalTarget.x, 4.5, dt);
    this.camTarget.y = THREE.MathUtils.damp(this.camTarget.y, this.camGoalTarget.y, 4.5, dt);
    this.camTarget.z = THREE.MathUtils.damp(this.camTarget.z, this.camGoalTarget.z, 4.5, dt);
    this.camera.lookAt(this.camTarget);

    // Twinkling fairy arch bulbs & tree bulbs
    for (const l of this.archLights) {
      l.mat.emissiveIntensity = 1.0 + Math.sin(t * 2.6 + l.phase) * 0.65;
    }
    if (this.treeLightMats) {
      for (const l of this.treeLightMats) {
        l.mat.emissiveIntensity = 1.1 + Math.sin(t * 3.4 + l.phase) * 0.72;
      }
    }
    if (this.treeStar) {
      this.treeStar.rotation.y = t * 0.7;
      this.treeStar.scale.setScalar(1 + Math.sin(t * 3.0) * 0.06);
    }

    // Card Hinge Animation & Pop-Up Diorama
    this.cardOpenProgress = THREE.MathUtils.damp(this.cardOpenProgress, this.cardOpenTarget, 3.2, dt);
    const swingAngle = -Math.PI * 0.8 * this.cardOpenProgress;
    this.coverHinge.rotation.y = swingAngle;

    if (this.screen === 'welcome') {
      this.cardGroup.position.y = 1.72 + Math.sin(t * 1.45) * 0.08;
      this.cardGroup.rotation.y = Math.sin(t * 0.7) * 0.14;
      this.cardGroup.position.z = 0.2;
    } else if (this.screen === 'open') {
      this.cardGroup.position.y = THREE.MathUtils.damp(this.cardGroup.position.y, 1.56, 3.2, dt);
      this.cardGroup.position.z = THREE.MathUtils.damp(this.cardGroup.position.z, -1.05, 3.2, dt);
      this.cardGroup.rotation.y = THREE.MathUtils.damp(this.cardGroup.rotation.y, 0, 3.2, dt);
    }

    // Pop-up Santa, tree, snowman scale smoothly out when card opens
    const popGoal = this.cardOpenProgress > 0.25 ? 1 : 0;
    this.santaPopProgress = THREE.MathUtils.damp(this.santaPopProgress, popGoal, 4.2, dt);
    const sp = Math.max(0.001, this.santaPopProgress);
    this.popupStage.scale.set(sp, sp, sp);

    // Santa idle bounce, laugh, wave, jump & blinking
    if (this.santaJumpY > 0 || this.santaJumpVel !== 0) {
      this.santaJumpVel -= 14.5 * dt;
      this.santaJumpY += this.santaJumpVel * dt;
      if (this.santaJumpY <= 0) {
        this.santaJumpY = 0;
        this.santaJumpVel = 0;
      }
    }
    this.santaWaveBoost = Math.max(0, this.santaWaveBoost - dt * 0.85);
    const talkBounce = this.santaSpeaking ? Math.abs(Math.sin(t * 11)) * 0.095 : Math.abs(Math.sin(t * 2.6)) * 0.035;
    this.santaGroup.position.y = this.santaJumpY + talkBounce;
    this.santaBody.rotation.z = this.santaSpeaking ? Math.sin(t * 6.5) * 0.065 : Math.sin(t * 1.9) * 0.03;

    // Waving arm
    const waveSpeed = 4.2 + this.santaWaveBoost * 2.2;
    this.santaRightArm.rotation.z = Math.sin(t * waveSpeed) * (0.28 + Math.min(0.2, this.santaWaveBoost * 0.08));
    this.santaLeftArm.rotation.z = Math.sin(t * 2.2 + 1.0) * 0.09;

    // Mouth laugh animation when speaking
    if (this.santaMouth) {
      const mScale = this.santaSpeaking ? 1.0 + Math.abs(Math.sin(t * 14)) * 0.65 : 1.0;
      this.santaMouth.scale.set(1, mScale, 1);
    }

    // Periodic Eye Blinking
    this.blinkTimer -= dt;
    if (this.blinkTimer <= 0) {
      this.blinkPhase = 0.16;
      this.blinkTimer = 2.6 + Math.random() * 2.4;
    }
    let eyeSy = 1;
    if (this.blinkPhase > 0) {
      this.blinkPhase -= dt;
      eyeSy = Math.max(0.12, Math.abs((this.blinkPhase / 0.16) * 2 - 1));
    }
    for (const eye of this.santaEyes) {
      eye.scale.y = eyeSy;
    }

    // Snowman subtle sway
    this.snowmanGroup.rotation.z = Math.sin(t * 1.6) * 0.04;

    // Six Gift Boxes animation (idle gentle bob, shake, lid lift, rising spinning present)
    for (const box of this.giftBoxes) {
      if (box.state === 'closed') {
        box.shakePivot.position.y = Math.sin(t * 2.1 + box.index * 1.1) * 0.018;
      } else if (box.state === 'shaking') {
        box.shakeTime += dt;
        const wiggle = Math.sin(box.shakeTime * 38) * 0.14 * (1 - box.shakeTime / 0.52);
        box.shakePivot.rotation.z = wiggle;
        box.shakePivot.position.y = Math.abs(Math.sin(box.shakeTime * 16)) * 0.11;
        if (box.shakeTime >= 0.48) {
          box.state = 'opened';
          box.shakePivot.rotation.z = 0;
          box.shakePivot.position.y = 0;
          box.presentAnchor.visible = true;
          box.root.getWorldPosition(this._vecB);
          this._vecB.y += 0.9;
          this.spawnSparkleBurst(this._vecB, box.theme.ribbon);
          if (box.onRevealComplete) {
            const fn = box.onRevealComplete;
            box.onRevealComplete = null;
            window.setTimeout(() => fn(box.index), 420);
          }
        }
      } else if (box.state === 'opened') {
        box.openProgress = THREE.MathUtils.damp(box.openProgress, 1, 3.6, dt);
        const op = box.openProgress;
        box.lid.position.y = 0.78 + op * 0.85;
        box.lid.position.z = -op * 0.42;
        box.lid.rotation.x = -op * 0.72;
        box.lid.scale.setScalar(Math.max(0.001, 1 - op * 0.45));

        box.presentAnchor.position.y = 0.72 + op * 0.45 + Math.sin(t * 2.4 + box.index) * 0.05;
        box.presentAnchor.scale.setScalar(Math.max(0.001, op * 1.05));
        box.presentAnchor.rotation.y += dt * 1.1;
      }
    }

    // Layered Snowfall update
    for (const layer of this.snowLayers) {
      const attr = layer.pts.geometry.attributes.position;
      const arr = attr.array;
      const { count, speed, spreadX, spreadZ } = layer.spec;
      for (let i = 0; i < count; i++) {
        const i3 = i * 3;
        arr[i3 + 1] -= speed * dt;
        arr[i3] += Math.sin(t * 0.9 + layer.drifts[i]) * 0.22 * dt;
        if (arr[i3 + 1] < 0) {
          arr[i3 + 1] = 10.5 + Math.random() * 1.5;
          arr[i3] = (Math.random() - 0.5) * spreadX;
          arr[i3 + 2] = (Math.random() - 0.5) * spreadZ - 1;
        }
      }
      attr.needsUpdate = true;
    }

    // Confetti update
    if (this.confetti && this.confetti.active) {
      let alive = 0;
      for (let i = 0; i < this.confetti.particles.length; i++) {
        const p = this.confetti.particles[i];
        if (p.life <= 0) {
          this._mat4.makeScale(0, 0, 0);
          this.confetti.mesh.setMatrixAt(i, this._mat4);
          continue;
        }
        alive++;
        p.life -= dt;
        p.vel.y -= 4.2 * dt;
        p.vel.x *= 0.99;
        p.pos.addScaledVector(p.vel, dt);
        p.rot.x += p.rVel.x * dt;
        p.rot.y += p.rVel.y * dt;
        p.rot.z += p.rVel.z * dt;
        this._quat.setFromEuler(p.rot);
        this._vecA.setScalar(Math.min(1, p.life));
        this._mat4.compose(p.pos, this._quat, this._vecA);
        this.confetti.mesh.setMatrixAt(i, this._mat4);
      }
      this.confetti.mesh.instanceMatrix.needsUpdate = true;
      if (alive === 0) {
        this.confetti.active = false;
        this.confetti.mesh.visible = false;
      }
    }

    // Gift Sparkles update
    for (let i = this.sparkles.length - 1; i >= 0; i--) {
      const s = this.sparkles[i];
      s.life -= dt;
      if (s.life <= 0) {
        this.scene.remove(s.pts);
        s.geo.dispose();
        s.mat.dispose();
        this.sparkles.splice(i, 1);
        continue;
      }
      const attr = s.geo.attributes.position;
      const arr = attr.array;
      for (let j = 0; j < s.vels.length; j++) {
        const v = s.vels[j];
        v.y -= 4.2 * dt;
        arr[j * 3] += v.x * dt;
        arr[j * 3 + 1] += v.y * dt;
        arr[j * 3 + 2] += v.z * dt;
      }
      attr.needsUpdate = true;
      s.mat.opacity = Math.max(0, s.life / s.maxLife);
    }

    // Grand Fireworks Finale update
    if (this.fireworksActive && this.elapsed >= this.nextFireworkTime) {
      this.spawnFireworkBurst();
      this.nextFireworkTime = this.elapsed + 0.55 + Math.random() * 0.5;
    }
    for (let i = this.fireworks.length - 1; i >= 0; i--) {
      const fw = this.fireworks[i];
      fw.life -= dt;
      if (fw.life <= 0) {
        this.scene.remove(fw.pts);
        fw.geo.dispose();
        fw.mat.dispose();
        this.fireworks.splice(i, 1);
        continue;
      }
      const attr = fw.geo.attributes.position;
      const arr = attr.array;
      for (let j = 0; j < fw.vels.length; j++) {
        const v = fw.vels[j];
        v.x *= 0.985;
        v.z *= 0.985;
        v.y = v.y * 0.985 - 1.75 * dt;
        arr[j * 3] += v.x * dt;
        arr[j * 3 + 1] += v.y * dt;
        arr[j * 3 + 2] += v.z * dt;
      }
      attr.needsUpdate = true;
      fw.mat.opacity = Math.max(0, fw.life / fw.maxLife);
    }
  }

  dispose() {
    this.disposed = true;
    cancelAnimationFrame(this.frameId);
    clearTimeout(this.frameId);
    const el = this.renderer.domElement;
    el.removeEventListener('pointerdown', this.onPointerDown);
    window.removeEventListener('pointermove', this.onPointerMove);
    window.removeEventListener('pointerup', this.onPointerUp);
    window.removeEventListener('pointercancel', this.onPointerUp);
    window.removeEventListener('resize', this.onResize);
    el.removeEventListener('webglcontextlost', this.onContextLost);
    this.renderer.dispose();
    if (el.parentNode) el.parentNode.removeChild(el);
  }
}

/* ==========================================================================
   7. Complete 2D Fallback Renderer (Snow + Fireworks + Interactive Gifts)
   ========================================================================== */

class Fallback2DEngine {
  constructor(callbacks) {
    this.cb = callbacks;
    this.container = document.getElementById('fallback-2d');
    this.canvas = document.getElementById('snow-2d');
    this.ctx = this.canvas ? this.canvas.getContext('2d') : null;
    this.fbWelcome = document.getElementById('fb-welcome');
    this.fbOpen = document.getElementById('fb-open');
    this.fbGifts = document.getElementById('fb-gifts');
    this.fbGiftGrid = document.getElementById('fb-gift-grid');
    this.fbSantaBtn = document.getElementById('fb-santa-btn');
    this.flakes = [];
    this.bursts = [];
    this.fireworksActive = false;
    this.timer = 0;
    this.raf = 0;

    if (this.container) this.container.classList.remove('hidden');
    this.buildGiftGrid();
    this.initCanvas();

    if (this.fbSantaBtn) {
      this.fbSantaBtn.addEventListener('click', () => {
        const g = this.fbSantaBtn.querySelector('.fb-santa-group');
        if (g) {
          g.classList.remove('jumping');
          void g.getBoundingClientRect();
          g.classList.add('jumping');
        }
        if (this.cb.onSantaTap) this.cb.onSantaTap();
      });
    }
  }

  buildGiftGrid() {
    if (!this.fbGiftGrid) return;
    this.fbGiftGrid.innerHTML = '';
    this.boxEls = [];
    for (let i = 0; i < 6; i++) {
      const theme = GIFT_BOX_THEMES[i];
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'fb-gift-box';
      btn.style.background = `linear-gradient(145deg, ${theme.css}, #1c1026)`;
      btn.style.setProperty('--ribbon-color', theme.ribbonCss);
      btn.setAttribute('aria-label', `Open ${theme.name} gift box ${i + 1}`);
      btn.innerHTML = `<span class="fb-gift-label">${i + 1}</span>`;
      btn.addEventListener('click', () => {
        if (this.cb.onGiftTap) this.cb.onGiftTap(i);
      });
      this.fbGiftGrid.appendChild(btn);
      this.boxEls.push(btn);
    }
  }

  markOpened(index) {
    const el = this.boxEls && this.boxEls[index];
    if (!el) return;
    el.classList.remove('shaking');
    void el.offsetWidth;
    el.classList.add('shaking');
    window.setTimeout(() => {
      el.classList.add('opened');
      const label = el.querySelector('.fb-gift-label');
      if (label) label.textContent = '✓';
    }, 320);
  }

  resetGifts() {
    if (!this.boxEls) return;
    this.boxEls.forEach((el, i) => {
      el.classList.remove('opened', 'shaking');
      const label = el.querySelector('.fb-gift-label');
      if (label) label.textContent = String(i + 1);
    });
    this.fireworksActive = false;
  }

  setScreen(name) {
    if (this.fbWelcome) this.fbWelcome.classList.toggle('hidden', name !== 'welcome');
    if (this.fbOpen) this.fbOpen.classList.toggle('hidden', name !== 'open');
    if (this.fbGifts) this.fbGifts.classList.toggle('hidden', name !== 'gifts');
  }

  setFireworks(active) {
    this.fireworksActive = active;
    if (active) this.spawnBurst();
  }

  spawnBurst() {
    if (!this.canvas) return;
    const cols = ['#ff4d6d', '#f6d365', '#34d399', '#c084fc', '#ffffff'];
    const cx = Math.random() * this.canvas.width * 0.8 + this.canvas.width * 0.1;
    const cy = Math.random() * this.canvas.height * 0.4 + this.canvas.height * 0.12;
    const col = cols[cryptoRandomInt(cols.length)];
    for (let i = 0; i < 28; i++) {
      const a = (i / 28) * Math.PI * 2 + Math.random() * 0.2;
      const spd = 1.6 + Math.random() * 3.0;
      this.bursts.push({ x: cx, y: cy, vx: Math.cos(a) * spd, vy: Math.sin(a) * spd, life: 1, col });
    }
  }

  initCanvas() {
    if (!this.canvas || !this.ctx) return;
    const resize = () => {
      this.canvas.width = window.innerWidth;
      this.canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);
    for (let i = 0; i < 70; i++) {
      this.flakes.push({
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        r: 1.5 + Math.random() * 2.8,
        vy: 0.6 + Math.random() * 1.4,
        d: Math.random() * 6,
      });
    }
    const loop = () => {
      const w = this.canvas.width;
      const h = this.canvas.height;
      this.ctx.clearRect(0, 0, w, h);
      this.ctx.fillStyle = 'rgba(255,255,255,0.85)';
      for (const f of this.flakes) {
        f.y += f.vy;
        f.x += Math.sin((this.timer += 0.0005) + f.d) * 0.35;
        if (f.y > h) {
          f.y = -6;
          f.x = Math.random() * w;
        }
        this.ctx.beginPath();
        this.ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        this.ctx.fill();
      }
      if (this.fireworksActive && Math.random() < 0.03) this.spawnBurst();
      for (let i = this.bursts.length - 1; i >= 0; i--) {
        const b = this.bursts[i];
        b.x += b.vx;
        b.y += b.vy;
        b.vy += 0.05;
        b.life -= 0.018;
        if (b.life <= 0) {
          this.bursts.splice(i, 1);
          continue;
        }
        this.ctx.globalAlpha = b.life;
        this.ctx.fillStyle = b.col;
        this.ctx.beginPath();
        this.ctx.arc(b.x, b.y, 2.8, 0, Math.PI * 2);
        this.ctx.fill();
        this.ctx.globalAlpha = 1;
      }
      this.raf = requestAnimationFrame(loop);
    };
    loop();
  }
}

/* ==========================================================================
   8. Main App Controller
   ========================================================================== */

function initApp() {
  const dom = {
    mount: document.getElementById('scene-mount'),
    screenWelcome: document.getElementById('screen-welcome'),
    screenOpen: document.getElementById('screen-open'),
    screenGifts: document.getElementById('screen-gifts'),
    openCardBtn: document.getElementById('open-card-btn'),
    toGiftsBtn: document.getElementById('to-gifts-btn'),
    backToCardBtn: document.getElementById('back-to-card-btn'),
    muteBtn: document.getElementById('mute-btn'),
    iconSoundOn: document.getElementById('icon-sound-on'),
    iconSoundOff: document.getElementById('icon-sound-off'),
    santaSpeech: document.getElementById('santa-speech'),
    giftsCounter: document.getElementById('gifts-counter'),
    giftQuickBar: document.getElementById('gift-quick-bar'),
    wishModal: document.getElementById('wish-modal'),
    wishSvgWrap: document.getElementById('wish-svg-wrap'),
    wishKicker: document.getElementById('wish-kicker'),
    wishTitle: document.getElementById('wish-title'),
    wishText: document.getElementById('wish-text'),
    wishCloseBtn: document.getElementById('wish-close-btn'),
    finaleOverlay: document.getElementById('finale-overlay'),
    playAgainBtn: document.getElementById('play-again-btn'),
    finaleCardBtn: document.getElementById('finale-card-btn'),
  };

  const audio = new AudioEngine();
  let orders = generateVisitOrders();
  let openedSet = new Set();
  let currentScreen = 'welcome';
  let activeModalGift = -1;
  let scene3d = null;
  let fallback2d = null;

  function setScreen(name) {
    currentScreen = name;
    dom.screenWelcome.classList.toggle('active', name === 'welcome');
    dom.screenOpen.classList.toggle('active', name === 'open');
    dom.screenGifts.classList.toggle('active', name === 'gifts');
    if (fallback2d) fallback2d.setScreen(name);
  }

  function buildQuickGiftBar() {
    dom.giftQuickBar.innerHTML = '';
    for (let i = 0; i < 6; i++) {
      const theme = GIFT_BOX_THEMES[i];
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'gift-chip-btn';
      btn.style.background = `linear-gradient(145deg, ${theme.css} 0%, #261233 100%)`;
      btn.setAttribute('aria-label', `Open ${theme.name} gift box ${i + 1}`);
      btn.dataset.giftIndex = String(i);
      btn.innerHTML = `<span>${i + 1}</span>`;
      btn.addEventListener('click', () => handleGiftSelect(i));
      dom.giftQuickBar.appendChild(btn);
    }
    updateGiftUI();
  }

  function updateGiftUI() {
    dom.giftsCounter.textContent = `${openedSet.size} of 6 opened`;
    const chips = dom.giftQuickBar.querySelectorAll('.gift-chip-btn');
    chips.forEach((chip, i) => {
      const isOpen = openedSet.has(i);
      chip.classList.toggle('opened', isOpen);
      chip.innerHTML = isOpen ? '<span class="chip-check" aria-hidden="true">✓</span>' : `<span>${i + 1}</span>`;
    });
  }

  function greetWithSanta() {
    if (scene3d) {
      scene3d.triggerSantaJump();
    }
    audio.speakSanta(
      () => {
        dom.santaSpeech.classList.add('speaking');
        if (scene3d) scene3d.setSantaSpeaking(true);
      },
      () => {
        dom.santaSpeech.classList.remove('speaking');
        if (scene3d) scene3d.setSantaSpeaking(false);
      },
    );
  }

  function showWishModal(boxIndex) {
    activeModalGift = boxIndex;
    const present = PRESENTS[orders.presentOrder[boxIndex]];
    const wishText = WISHES[orders.wishSelection[boxIndex]];
    dom.wishSvgWrap.innerHTML = PRESENT_SVGS[present.id] || '';
    dom.wishKicker.textContent = `${GIFT_BOX_THEMES[boxIndex].name} Gift · ${openedSet.size} of 6`;
    dom.wishTitle.textContent = present.label;
    dom.wishText.textContent = wishText;
    dom.wishModal.classList.remove('hidden');
  }

  function handleGiftSelect(index) {
    if (currentScreen !== 'gifts') return;
    if (!dom.wishModal.classList.contains('hidden')) return;
    if (!dom.finaleOverlay.classList.contains('hidden')) return;

    const alreadyOpen = openedSet.has(index);
    if (!alreadyOpen) {
      audio.playGiftOpenChime();
    }

    const reveal = () => {
      openedSet.add(index);
      updateGiftUI();
      showWishModal(index);
    };

    if (scene3d) {
      scene3d.openGiftBox(index, reveal);
    } else if (fallback2d) {
      if (!alreadyOpen) {
        fallback2d.markOpened(index);
        window.setTimeout(reveal, 380);
      } else {
        reveal();
      }
    }
  }

  function handleWishClose() {
    dom.wishModal.classList.add('hidden');
    if (openedSet.size === 6 && dom.finaleOverlay.classList.contains('hidden')) {
      if (scene3d) scene3d.showFinaleCelebration();
      if (fallback2d) fallback2d.setFireworks(true);
      dom.finaleOverlay.classList.remove('hidden');
    }
  }

  function resetAndPlayAgain() {
    dom.finaleOverlay.classList.add('hidden');
    dom.wishModal.classList.add('hidden');
    openedSet.clear();
    orders = generateVisitOrders();
    if (scene3d) {
      scene3d.assignPresentsToBoxes(orders.presentOrder);
      scene3d.showGiftsScreen();
    }
    if (fallback2d) {
      fallback2d.resetGifts();
      fallback2d.setScreen('gifts');
    }
    updateGiftUI();
    audio.playCardOpenChime();
  }

  function activateFallback() {
    if (scene3d) {
      try {
        scene3d.dispose();
      } catch {
        // Ignore dispose failure
      }
      scene3d = null;
    }
    dom.mount.classList.add('hidden');
    if (!fallback2d) {
      fallback2d = new Fallback2DEngine({
        onSantaTap: greetWithSanta,
        onGiftTap: handleGiftSelect,
      });
    }
    fallback2d.setScreen(currentScreen);
  }

  // Initialize 3D Scene (with seamless fallback if WebGL fails)
  try {
    scene3d = new ChristmasScene3D(dom.mount, {
      onSantaTap: greetWithSanta,
      onGiftTap: handleGiftSelect,
      onFireworkPop: () => audio.playFireworkBurst(),
      onContextLost: activateFallback,
    });
    scene3d.assignPresentsToBoxes(orders.presentOrder);
  } catch {
    activateFallback();
  }

  // Wire UI Events
  dom.openCardBtn.addEventListener('click', () => {
    audio.unlock();
    audio.startMusic();
    audio.playCardOpenChime();
    setScreen('open');
    if (scene3d) scene3d.openCard();
    window.setTimeout(() => {
      greetWithSanta();
    }, 680);
  });

  dom.toGiftsBtn.addEventListener('click', () => {
    setScreen('gifts');
    if (scene3d) scene3d.showGiftsScreen();
    audio.playCardOpenChime();
  });

  dom.backToCardBtn.addEventListener('click', () => {
    dom.wishModal.classList.add('hidden');
    dom.finaleOverlay.classList.add('hidden');
    setScreen('open');
    if (scene3d) scene3d.openCard();
  });

  dom.wishCloseBtn.addEventListener('click', handleWishClose);
  dom.wishModal.addEventListener('click', (e) => {
    if (e.target === dom.wishModal) handleWishClose();
  });

  dom.playAgainBtn.addEventListener('click', resetAndPlayAgain);
  dom.finaleCardBtn.addEventListener('click', () => {
    dom.finaleOverlay.classList.add('hidden');
    setScreen('open');
    if (scene3d) scene3d.openCard();
  });

  dom.muteBtn.addEventListener('click', () => {
    const nextMuted = !audio.muted;
    audio.setMuted(nextMuted);
    dom.muteBtn.setAttribute('aria-pressed', String(nextMuted));
    dom.iconSoundOn.classList.toggle('hidden', nextMuted);
    dom.iconSoundOff.classList.toggle('hidden', !nextMuted);
  });

  buildQuickGiftBar();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initApp);
} else {
  initApp();
}
