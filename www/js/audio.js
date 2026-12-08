/* ---------------- Audio, Voice & Haptics Engine ---------------- */
let audioCtx = null;
let wakeLockSentinel = null;
let wakeLockDesired = false;
let cachedVoices = [];

let audioSettings = {
  voice: true,
  beeps: true,
  haptics: true,
  gender: 'female',  // 'female', 'male'
  voiceURI: ''       // '' = Auto best match (British female default)
};

const FEMALE_VOICE_HINTS = /\b(female|libby|sonia|maisie|serena|martha|kate|hazel|stephanie|fiona|amy|emma|charlotte|olivia|claire|karen|catherine|hayley|natasha|samantha|victoria|moira|tessa|aria|jenny|ava)\b/i;
const MALE_VOICE_HINTS = /\b(male|ryan|george|oliver|daniel|arthur|thomas|alfie|james|edward|malcolm|gordon|lee|william|alex|fred|aaron|david|mark|guy|christopher|andrew|brian)\b/i;
const NATURAL_VOICE_HINTS = /\b(natural|online|enhanced|premium|neural|google)\b/i;

function refreshVoiceList(){
  if (!('speechSynthesis' in window)) return [];
  cachedVoices = window.speechSynthesis.getVoices() || [];
  return cachedVoices;
}

function scoreVoice(v, gender){
  let s = 0;
  if (/^en[-_]GB\b/i.test(v.lang)) s += 30;
  else if (/^en[-_](AU|IE|NZ)\b/i.test(v.lang)) s += 12;
  if (NATURAL_VOICE_HINTS.test(v.name)) s += 10;
  if (/google/i.test(v.name)) s += 4;
  const isFem = FEMALE_VOICE_HINTS.test(v.name) && !MALE_VOICE_HINTS.test(v.name);
  const isMal = MALE_VOICE_HINTS.test(v.name) && !FEMALE_VOICE_HINTS.test(v.name);
  if (gender === 'female') {
    if (isFem) s += 20;
    else if (!isMal) s += 5;
  } else {
    if (isMal) s += 20;
    else if (!isFem) s += 5;
  }
  return s;
}

function getVoicesForSettings(gender = audioSettings.gender){
  const voices = cachedVoices.length ? cachedVoices : refreshVoiceList();
  const enVoices = voices.filter(v => v && v.lang && /^en\b/i.test(v.lang));
  const filtered = enVoices.filter(v => {
    const isFem = FEMALE_VOICE_HINTS.test(v.name);
    const isMal = MALE_VOICE_HINTS.test(v.name);
    return gender === 'female' ? (!isMal || isFem) : (!isFem || isMal);
  });
  const pool = filtered.length > 0 ? filtered : enVoices;
  return [...pool].sort((a, b) => scoreVoice(b, gender) - scoreVoice(a, gender));
}

function resolveActiveVoice(){
  const voices = cachedVoices.length ? cachedVoices : refreshVoiceList();
  if (voices.length === 0) return null;

  if (audioSettings.voiceURI) {
    const exact = voices.find(v => v.voiceURI === audioSettings.voiceURI);
    if (exact) return exact;
  }

  const candidates = getVoicesForSettings(audioSettings.gender);
  if (candidates.length > 0) return candidates[0];

  return voices[0];
}

function initVoiceSelector(){
  if (!('speechSynthesis' in window)) return;
  refreshVoiceList();
  if (typeof window.speechSynthesis.addEventListener === 'function') {
    window.speechSynthesis.addEventListener('voiceschanged', refreshVoiceList);
  } else {
    window.speechSynthesis.onvoiceschanged = refreshVoiceList;
  }
}
initVoiceSelector();

function getAudioContext(){
  if (!audioCtx && (window.AudioContext || window.webkitAudioContext)) {
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume();
  }
  return audioCtx;
}

// Synthesize clean workout beeps without needing external mp3 files
function playBeep(freq = 880, duration = 0.15, type = 'sine'){
  if (!audioSettings.beeps) return;
  try {
    const ctx = getAudioContext();
    if (!ctx) return;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, ctx.currentTime);
    gain.gain.setValueAtTime(0.14, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + duration);
  } catch(e) {
    // Audio context may be blocked before first user interaction
  }
}

// Android haptic vibration feedback
function vibrateDevice(pattern = [80]){
  if (!audioSettings.haptics) return;
  try {
    if ('vibrate' in navigator) {
      navigator.vibrate(pattern);
    }
  } catch(e) {}
}

// Text-to-speech voice cue (calming British female default, configurable in Settings)
function speak(text, forceSpeak = false){
  if (!audioSettings.voice && !forceSpeak) return;
  try {
    if (!('speechSynthesis' in window)) return;
    const voice = resolveActiveVoice();
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = (voice && voice.lang) ? voice.lang : 'en-GB';
    if (voice) u.voice = voice;
    if (audioSettings.gender === 'male') {
      u.rate = 0.92;
      u.pitch = 0.97;
      u.volume = 0.86;
    } else {
      u.rate = 0.90;
      u.pitch = 0.95;
      u.volume = 0.84;
    }
    window.speechSynthesis.speak(u);
  } catch(e) { 
    console.warn('Speech synthesis failed:', e); 
  }
}

function testCurrentVoice(){
  speak('Next up, Push-ups. Take a steady breath, and begin.', true);
}

// Screen Wake Lock API (keeps screen awake during active workout sets)
async function requestScreenWakeLock(){
  wakeLockDesired = true;
  try {
    if ('wakeLock' in navigator && !wakeLockSentinel) {
      wakeLockSentinel = await navigator.wakeLock.request('screen');
      wakeLockSentinel.addEventListener('release', () => {
        wakeLockSentinel = null;
      });
    }
  } catch(e) {
    console.log('Wake Lock unavailable or permission denied:', e);
  }
}

function releaseScreenWakeLock(){
  wakeLockDesired = false;
  try {
    if (wakeLockSentinel) {
      wakeLockSentinel.release();
      wakeLockSentinel = null;
    }
  } catch(e) {}
}

document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'visible' && wakeLockDesired && !wakeLockSentinel) {
    requestScreenWakeLock();
  }
});
