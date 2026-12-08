let exercises = [];
let history = [];
let profiles = [];
let userEquipment = [];
const EQUIPMENT_ICONS = {
  "Bodyweight": {
    svg: `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="4.5" r="2.2"/><path d="M12 7v6.5M8 9.5l4 2 4-2M9 20.5l3-7 3 7"/></svg>`,
    sub: "Calisthenics"
  },
  "Dumbbells": {
    svg: `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6 5v14M3 7.5v9M9 7.5v9M6 12h12M18 5v14M15 7.5v9M21 7.5v9"/></svg>`,
    sub: "Free weights"
  },
  "Kettlebell": {
    svg: `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M8 8a4 4 0 0 1 8 0M7 8h10a5 5 0 0 1 5 5c0 4-3 7-7 7H9c-4 0-7-3-7-7a5 5 0 0 1 5-5z"/></svg>`,
    sub: "Cast iron"
  },
  "Resistance Band": {
    svg: `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><ellipse cx="12" cy="12" rx="9" ry="4.5" transform="rotate(-25 12 12)"/><ellipse cx="12" cy="12" rx="6" ry="2.5" transform="rotate(-25 12 12)"/></svg>`,
    sub: "Tension bands"
  },
  "Chair/Bench": {
    svg: `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="10" width="18" height="3" rx="1.5"/><line x1="6" y1="13" x2="4" y2="20"/><line x1="18" y1="13" x2="20" y2="20"/><line x1="5" y1="16.5" x2="19" y2="16.5"/></svg>`,
    sub: "Flat bench"
  },
  "Wall": {
    svg: `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="3.5" width="16" height="17" rx="2"/><line x1="4" y1="9" x2="20" y2="9"/><line x1="4" y1="15" x2="20" y2="15"/><line x1="12" y1="3.5" x2="12" y2="9"/><line x1="8" y1="9" x2="8" y2="15"/><line x1="16" y1="9" x2="16" y2="15"/><line x1="12" y1="15" x2="12" y2="20.5"/></svg>`,
    sub: "Vertical plane"
  },
  "Jump rope": {
    svg: `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="3.5" width="3" height="7" rx="1"/><rect x="17" y="3.5" width="3" height="7" rx="1"/><path d="M5.5 10.5c0 7.5 13 7.5 13 0"/></svg>`,
    sub: "Speed rope"
  },
  "Stairs": {
    svg: `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19h4.5v-4h4.5v-4H17.5V7H21"/></svg>`,
    sub: "Step incline"
  },
  "Pull-up Bar": {
    svg: `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><line x1="2" y1="6" x2="22" y2="6"/><line x1="6" y1="6" x2="6" y2="16"/><line x1="18" y1="6" x2="18" y2="16"/><circle cx="6" cy="18" r="1.5"/><circle cx="18" cy="18" r="1.5"/></svg>`,
    sub: "Bar rig"
  }
};
const FOCUS_OPTIONS = [
  { 
    key: "strength", 
    label: "Strength", 
    svg: `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M6 4v16M2 7v10M10 7v10M6 12h12M18 4v16M14 7v10M22 7v10"/></svg>` 
  },
  { 
    key: "cardio", 
    label: "Cardio", 
    svg: `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M19.5 12.572l-7.5 7.428l-7.5 -7.428a5 5 0 1 1 7.5 -6.566a5 5 0 1 1 7.5 6.572"/><path d="M8 12h2.5l1.5 -3l2 6l1.5 -3h2"/></svg>` 
  },
  { 
    key: "core", 
    label: "Core", 
    svg: `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a12 12 0 0 0 8.5 3A12 12 0 0 1 12 21 12 12 0 0 1 3.5 6 12 12 0 0 0 12 3z"/><path d="M12 7.5v9M8.5 11h7M9.5 14.5h5"/></svg>` 
  },
  { 
    key: "mobility", 
    label: "Mobility", 
    svg: `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12c3-4 6-4 9 0s6 4 9 0M2 7c3-3 6-3 9 0s6 3 9 0M2 17c3-3 6-3 9 0s6 3 9 0"/></svg>` 
  }
];
let session = { 
  targetMinutes: 20, 
  targetCount: 6, 
  intensity: 'balanced', // 'steady', 'balanced', 'hiit'
  circuit: false,
  circuitRounds: 2,
  warmup: true,
  warmupSeconds: 60,
  cooldown: true,
  cooldownSeconds: 150,
  categories: ["strength", "cardio", "core", "mobility"], 
  items: [] 
};
let circuitManualOverride = false;
let autoCircuitTriggered = false;
let libraryTab = 'all'; // 'all' or 'back'
let libraryFormOpen = false;
let librarySearch = '';
let libraryCatFilter = 'all';
let backFilter = 'all'; // 'all', 'spine-friendly', 'stabilizer', 'decompression', 'requires-mod'
let editingExerciseId = null;
let exerciseFormEquipment = [];
let editingProfileId = null;
let profileFormOpen = false;
let profileFormMode = 'random';
let profileFormCount = 6;
let profileFormTargetMinutes = 20;
let profileFormIntensity = 'balanced';
let profileFormCircuit = false;
let profileFormCircuitRounds = 3;
let profileFormName = '';
let profileFormCategories = [];
let profileFormExerciseIds = [];

const UI_ICONS = {
  voice: `<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>`,
  beeps: `<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>`,
  muted: `<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="23" y1="9" x2="17" y2="15"/><line x1="17" y1="9" x2="23" y2="15"/></svg>`,
  generate: `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><polyline points="23 4 23 10 17 10"/><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/></svg>`,
  play: `<svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor"><polygon points="6 3 20 12 6 21 6 3"/></svg>`,
  pause: `<svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor"><rect x="6" y="4" width="4" height="16" rx="1"/><rect x="14" y="4" width="4" height="16" rx="1"/></svg>`,
  swap: `<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><polyline points="17 1 21 5 17 9"/><path d="M3 11V9a4 4 0 0 1 4-4h14"/><polyline points="7 23 3 19 7 15"/><path d="M21 13v2a4 4 0 0 1-4 4H3"/></svg>`,
  skip: `<svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor"><polygon points="5 4 15 12 5 20 5 4"/><rect x="17" y="4" width="2.5" height="16" rx="1"/></svg>`,
  droplet: `<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"/></svg>`,
  dropletHero: `<svg viewBox="0 0 24 24" width="64" height="64" fill="rgba(2, 132, 199, 0.1)" stroke="#0284C7" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"/></svg>`,
  exportIcon: `<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>`,
  importIcon: `<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>`
};

/* ---------------- Audio Mode & Studio Modals ---------------- */
function getAudioMode(){
  if (typeof audioSettings === 'undefined') return 'all';
  if (audioSettings.voice) return 'all';
  if (audioSettings.beeps) return 'beeps';
  return 'muted';
}

function syncAudioButtonsUI(){
  const mode = getAudioMode();
  const svg = mode === 'all' ? UI_ICONS.voice : mode === 'beeps' ? UI_ICONS.beeps : UI_ICONS.muted;
  const labelText = mode === 'all' ? 'Voice' : mode === 'beeps' ? 'Beeps' : 'Muted';
  const headerBtn = document.getElementById('soundToggleBtn');
  const headerIcon = document.getElementById('soundToggleIcon');
  if (headerBtn) headerBtn.classList.toggle('muted', mode === 'muted');
  if (headerIcon) headerIcon.innerHTML = svg;
  const playerBtn = document.getElementById('pAudioToggleBtn');
  if (playerBtn) {
    playerBtn.innerHTML = `${svg}<span>${labelText}</span>`;
    playerBtn.classList.toggle('muted', mode === 'muted');
  }
}

function cycleAudioMode(){
  const mode = getAudioMode();
  if (mode === 'all') {
    audioSettings.voice = false;
    audioSettings.beeps = true;
    audioSettings.haptics = true;
    try { window.speechSynthesis.cancel(); } catch(e) {}
    showToast('Audio: Beeps only');
  } else if (mode === 'beeps') {
    audioSettings.voice = false;
    audioSettings.beeps = false;
    audioSettings.haptics = false;
    try { window.speechSynthesis.cancel(); } catch(e) {}
    showToast('Audio: Muted');
  } else {
    audioSettings.voice = true;
    audioSettings.beeps = true;
    audioSettings.haptics = true;
    showToast('Audio: Voice & Beeps ON');
  }
  saveSettings();
  syncAudioButtonsUI();
}

function closeAppModal(){
  const modal = document.getElementById('appModal');
  if (!modal) return;
  modal.classList.remove('show');
  modal.setAttribute('aria-hidden', 'true');
  modal.innerHTML = '';
}

function openSettingsModal(){
  const modal = document.getElementById('appModal');
  if (!modal) return;

  const renderModalContent = () => {
    const mode = getAudioMode();
    const voices = typeof getVoicesForSettings === 'function'
      ? getVoicesForSettings(audioSettings.gender)
      : [];
    const autoMatch = typeof resolveActiveVoice === 'function' ? resolveActiveVoice() : null;
    const autoLabel = autoMatch ? `Auto (${autoMatch.name} · ${autoMatch.lang})` : 'Auto (British Female Default)';

    modal.innerHTML = `
      <div class="app-modal-card" role="dialog" aria-modal="true">
        <div class="app-modal-title" style="margin-bottom:14px;">Voice &amp; Audio Settings</div>

        <div class="settings-group">
          <span class="settings-label">Audio Mode</span>
          <div class="settings-seg">
            <button type="button" class="settings-seg-btn ${mode==='all'?'active':''}" data-smode="all">Voice &amp; Beeps</button>
            <button type="button" class="settings-seg-btn ${mode==='beeps'?'active':''}" data-smode="beeps">Beeps Only</button>
            <button type="button" class="settings-seg-btn ${mode==='muted'?'active':''}" data-smode="muted">Muted</button>
          </div>
        </div>

        <div class="settings-group">
          <span class="settings-label">Voice Style</span>
          <div class="settings-seg cols-2">
            <button type="button" class="settings-seg-btn ${audioSettings.gender==='female'?'active':''}" data-sgender="female">Female (Calming)</button>
            <button type="button" class="settings-seg-btn ${audioSettings.gender==='male'?'active':''}" data-sgender="male">Male</button>
          </div>
        </div>

        <div class="settings-group">
          <span class="settings-label">English Voice</span>
          <div class="settings-voice-row">
            <select id="sVoiceSelect" class="settings-select">
              <option value="" ${!audioSettings.voiceURI ? 'selected' : ''}>${escapeHtml(autoLabel)}</option>
              ${voices.map(v => `<option value="${escapeAttr(v.voiceURI)}" ${audioSettings.voiceURI===v.voiceURI?'selected':''}>${escapeHtml(v.name)} (${escapeHtml(v.lang)})</option>`).join('')}
            </select>
            <button type="button" class="settings-test-btn" id="sTestVoiceBtn">${UI_ICONS.voice}<span>Test</span></button>
          </div>
          <div class="settings-hint">${voices.length ? `${voices.length} English ${audioSettings.gender} voice${voices.length===1?'':'s'} on this device` : 'Using device default speech engine'}</div>
        </div>

        <div class="settings-group" style="padding-top:4px;">
          <label class="discreet-check-label">
            <input type="checkbox" id="sHapticsToggle" ${audioSettings.haptics ? 'checked' : ''}>
            <span>Haptic Vibration Alerts</span>
          </label>
        </div>

        <div class="app-modal-actions">
          <button type="button" class="btn btn-primary" id="mCloseSettingsBtn">Done</button>
        </div>
      </div>
    `;

    modal.querySelectorAll('[data-smode]').forEach(btn => {
      btn.addEventListener('click', () => {
        const m = btn.dataset.smode;
        if (m === 'all') { audioSettings.voice = true; audioSettings.beeps = true; }
        else if (m === 'beeps') { audioSettings.voice = false; audioSettings.beeps = true; try { window.speechSynthesis.cancel(); } catch(e) {} }
        else { audioSettings.voice = false; audioSettings.beeps = false; try { window.speechSynthesis.cancel(); } catch(e) {} }
        saveSettings();
        syncAudioButtonsUI();
        renderModalContent();
      });
    });

    modal.querySelectorAll('[data-sgender]').forEach(btn => {
      btn.addEventListener('click', () => {
        audioSettings.gender = btn.dataset.sgender;
        audioSettings.voiceURI = '';
        saveSettings();
        renderModalContent();
      });
    });

    const vSel = document.getElementById('sVoiceSelect');
    if (vSel) {
      vSel.addEventListener('change', (e) => {
        audioSettings.voiceURI = e.target.value;
        saveSettings();
      });
    }

    const testBtn = document.getElementById('sTestVoiceBtn');
    if (testBtn) {
      testBtn.addEventListener('click', () => {
        if (typeof testCurrentVoice === 'function') testCurrentVoice();
      });
    }

    const hap = document.getElementById('sHapticsToggle');
    if (hap) {
      hap.addEventListener('change', (e) => {
        audioSettings.haptics = e.target.checked;
        saveSettings();
      });
    }

    document.getElementById('mCloseSettingsBtn').addEventListener('click', closeAppModal);
  };

  renderModalContent();
  modal.classList.add('show');
  modal.setAttribute('aria-hidden', 'false');
  modal.onclick = (e) => { if (e.target === modal) closeAppModal(); };
}

function showConfirmModal(title, message, confirmLabel = 'Confirm', isDanger = true){
  return new Promise((resolve) => {
    const modal = document.getElementById('appModal');
    if (!modal) { resolve(window.confirm(message)); return; }
    modal.innerHTML = `
      <div class="app-modal-card" role="dialog" aria-modal="true">
        <div class="app-modal-title">${escapeHtml(title)}</div>
        <div class="app-modal-body">${escapeHtml(message)}</div>
        <div class="app-modal-actions">
          <button type="button" class="btn btn-ghost" id="mCancelBtn">Cancel</button>
          <button type="button" class="btn ${isDanger ? 'btn-danger' : 'btn-primary'}" id="mOkBtn">${escapeHtml(confirmLabel)}</button>
        </div>
      </div>
    `;
    modal.classList.add('show');
    modal.setAttribute('aria-hidden', 'false');
    document.getElementById('mCancelBtn').addEventListener('click', () => { closeAppModal(); resolve(false); });
    document.getElementById('mOkBtn').addEventListener('click', () => { closeAppModal(); resolve(true); });
    modal.onclick = (e) => { if (e.target === modal) { closeAppModal(); resolve(false); } };
  });
}

function showPromptModal(title, message, placeholder = '', defaultVal = ''){
  return new Promise((resolve) => {
    const modal = document.getElementById('appModal');
    if (!modal) { resolve(window.prompt(message, defaultVal)); return; }
    modal.innerHTML = `
      <div class="app-modal-card" role="dialog" aria-modal="true">
        <div class="app-modal-title">${escapeHtml(title)}</div>
        <div class="app-modal-body">${escapeHtml(message)}</div>
        <input type="text" class="builder-input" id="mPromptInput" placeholder="${escapeAttr(placeholder)}" value="${escapeAttr(defaultVal)}">
        <div class="app-modal-actions">
          <button type="button" class="btn btn-ghost" id="mCancelBtn">Cancel</button>
          <button type="button" class="btn btn-primary" id="mOkBtn">Save</button>
        </div>
      </div>
    `;
    modal.classList.add('show');
    modal.setAttribute('aria-hidden', 'false');
    const inp = document.getElementById('mPromptInput');
    setTimeout(() => inp && inp.focus(), 40);
    inp.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') { const v = inp.value; closeAppModal(); resolve(v); }
    });
    document.getElementById('mCancelBtn').addEventListener('click', () => { closeAppModal(); resolve(null); });
    document.getElementById('mOkBtn').addEventListener('click', () => { const v = inp.value; closeAppModal(); resolve(v); });
    modal.onclick = (e) => { if (e.target === modal) { closeAppModal(); resolve(null); } };
  });
}

function showExerciseCueModal(ex){
  const modal = document.getElementById('appModal');
  if (!modal || !ex) return;
  const bInfo = BACK_CLASSES[ex.backClass || 'spine-friendly'];
  const setupTags = getExerciseSetupTags(ex);
  modal.innerHTML = `
    <div class="app-modal-card" role="dialog" aria-modal="true">
      <div style="display:flex; align-items:center; gap:12px; margin-bottom:12px;">
        <div class="prep-preview-fig">${buildFigureSVG(patternForExercise(ex), 'small mini')}</div>
        <div>
          <div class="app-modal-title" style="margin-bottom:2px;">${escapeHtml(ex.name)}</div>
          <div class="prep-preview-tags">
            <span class="prep-preview-tag">${CAT_LABEL[ex.category] || 'Move'}</span>
            ${setupTags.map(t => `<span class="prep-preview-tag gear">${escapeHtml(t)}</span>`).join('')}
          </div>
        </div>
      </div>
      ${bInfo ? `
        <div style="margin-bottom:10px;">
          <span class="tag back-badge" style="color:${bInfo.color}; border-color:${bInfo.color};">${bInfo.label}</span>
        </div>
      ` : ''}
      <div class="back-mod-box" style="margin-top:0; margin-bottom:16px;">
        <strong>Form &amp; Spine Cue:</strong>
        ${escapeHtml(ex.backMod || 'Maintain neutral spine alignment and controlled tempo.')}
      </div>
      <div class="app-modal-actions">
        <button type="button" class="btn btn-primary" id="mOkBtn">Got It</button>
      </div>
    </div>
  `;
  modal.classList.add('show');
  modal.setAttribute('aria-hidden', 'false');
  document.getElementById('mOkBtn').addEventListener('click', closeAppModal);
  modal.onclick = (e) => { if (e.target === modal) closeAppModal(); };
}

function getExerciseSetupTags(ex){
  if (!ex) return ['Bodyweight'];
  const floorPatterns = new Set(['pushup','plank','sideplank','situp','twist','bridge','legraise','catcow','childspose','cobra','downdog','hamstring','mountainclimber','burpee']);
  const pat = patternForExercise(ex);
  const eq = (ex.equipment && ex.equipment.length) ? [...ex.equipment] : ['Bodyweight'];
  const tags = [];
  if (floorPatterns.has(pat)) tags.push('Floor / Mat');
  else if (eq.includes('Chair/Bench')) tags.push('Bench / Chair');
  else if (eq.includes('Wall')) tags.push('Wall Space');
  else if (eq.includes('Pull-up Bar')) tags.push('Bar');
  else tags.push('Standing');
  eq.forEach(item => {
    if (!tags.includes(item)) tags.push(item);
  });
  return tags;
}

function makeWarmupItem(seconds){
  return {
    id: 'warmup-' + uid(),
    baseId: 'warmup',
    name: 'Warm-Up: Jumping Jacks',
    category: 'cardio',
    duration: Math.max(1, Math.round(seconds/60)),
    workSeconds: seconds,
    restSeconds: 10,
    setsReps: `${seconds}s light pace`,
    equipment: ['Bodyweight'],
    pattern: 'jumpingjack',
    backClass: 'spine-friendly',
    backMod: 'Land lightly on balls of feet with knees soft.',
    isWarmup: true,
    done: false
  };
}

const COOLDOWN_STRETCHES = [
  { key: 'shoulder', name: 'Neck & Shoulder Release', area: 'Upper Body', cue: 'Slow backward circles, drop tension from neck & traps', pattern: 'shoulderroll' },
  { key: 'chest', name: 'Chest & Posture Opener', area: 'Chest', cue: 'Hands behind back, draw shoulders back & lift chest', pattern: 'chestopener' },
  { key: 'back', name: 'Lower Back Release', area: 'Spine & Lats', cue: 'Sit hips toward heels, reach forward & breathe deeply', pattern: 'childspose' },
  { key: 'hipflexor', name: 'Hip Flexor Lunge', area: 'Hips', cue: 'Gentle split lean, squeeze rear glute to open front hip', pattern: 'hipflexor' },
  { key: 'quad', name: 'Standing Quad Stretch', area: 'Front Thighs', cue: 'Hold ankle gently behind, knees together, stand tall', pattern: 'quadstretch' },
  { key: 'hamstring', name: 'Hamstring Fold', area: 'Back Thighs', cue: 'Hinge softly at hips with neutral spine, relax neck', pattern: 'hamstring' }
];

function makeCooldownItem(seconds){
  const mins = +(seconds / 60).toFixed(1);
  return {
    id: 'cooldown-' + uid(),
    baseId: 'cooldown',
    name: 'Warm-Down: Full-Body Stretch',
    category: 'mobility',
    duration: Math.max(1, Math.round(seconds/60)),
    workSeconds: seconds,
    restSeconds: 0,
    setsReps: `${mins} min · Pick 4–6 stretches (~20–30s each)`,
    equipment: ['Bodyweight'],
    pattern: 'hamstring',
    backClass: 'decompression',
    backMod: 'Move through 4–6 full-body stretches for 20–30s each. No fixed order — focus on tight areas.',
    isCooldown: true,
    done: false
  };
}

function makeDrinksBreakItem(roundJustCompleted, nextRound, seconds = 45){
  return {
    id: 'drinks-' + roundJustCompleted + '-' + uid(),
    baseId: 'drinks',
    name: 'Drinks Break & Catch Breath',
    category: 'mobility',
    duration: +(seconds / 60).toFixed(2),
    workSeconds: seconds,
    restSeconds: 0,
    setsReps: `${seconds}s hydration pause`,
    equipment: ['Bodyweight'],
    pattern: 'stretch',
    isDrinksBreak: true,
    roundJustCompleted: roundJustCompleted,
    nextRound: nextRound,
    done: false
  };
}

const MAX_WORKOUT_MINUTES = 45;
const MIN_WORKOUT_MINUTES = 5;
const AUTO_CIRCUIT_THRESHOLD_SEC = 90;

function getDrinksBreakSeconds(intensity){
  if(intensity === 'steady') return 60;
  if(intensity === 'hiit') return 30;
  return 45; // balanced
}

function getTimingForSlot(slotSec, intensity){
  let restRatio, minRest, maxRest;
  if(intensity === 'steady'){
    restRatio = 0.35;
    minRest = 15;
    maxRest = 60;
  } else if(intensity === 'hiit'){
    restRatio = 0.12;
    minRest = 8;
    maxRest = 20;
  } else {
    // balanced default
    restRatio = 0.22;
    minRest = 12;
    maxRest = 35;
  }
  const rest = Math.max(minRest, Math.min(maxRest, Math.round(slotSec * restRatio)));
  const work = Math.max(12, slotSec - rest);
  return { work, rest };
}

function getWorkoutFormula(targetMins, targetCount, isCircuit, rounds, intensity, hasWarmup, warmupSec, hasCooldown, cdSec){
  const wSec = hasWarmup ? (warmupSec + 10) : 0;
  const cSec = hasCooldown ? cdSec : 0;
  const drinksSec = getDrinksBreakSeconds(intensity);
  const totalDrinksTime = (isCircuit && rounds > 1) ? ((rounds - 1) * drinksSec) : 0;
  const availSec = Math.max(60, (targetMins * 60) - wSec - cSec - totalDrinksTime);
  const intLabel = intensity === 'steady' ? 'Steady' : intensity === 'hiit' ? 'HIIT' : 'Balanced';

  if(isCircuit){
    const totalSlots = Math.max(1, targetCount * rounds);
    const slotSec = Math.floor(availSec / totalSlots);
    const { work, rest } = getTimingForSlot(slotSec, intensity);
    return `Circuit (${intLabel}): ${rounds} Rounds × ${targetCount} Moves · ~${work}s work / ${rest}s rest · ${drinksSec}s Drinks Break`;
  } else {
    const totalSlots = Math.max(1, targetCount);
    const slotSec = Math.floor(availSec / totalSlots);
    const { work, rest } = getTimingForSlot(slotSec, intensity);
    if(work >= 60){
      const m = Math.floor(work / 60), s = work % 60;
      const timeStr = s > 0 ? `${m}m ${s}s` : `${m}m`;
      return `Standard (${intLabel}): ${targetCount} Moves · ~${timeStr} work / ${rest}s rest each`;
    }
    return `Standard (${intLabel}): ${targetCount} Moves · ~${work}s work / ${rest}s rest each`;
  }
}

/* ---------------- Toast ---------------- */
let toastTimer;
function showToast(msg){
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(()=> t.classList.remove('show'), 2000);
}

/* ---------------- Navigation ---------------- */
function setView(name){
  document.querySelectorAll('.view').forEach(v=>v.classList.remove('active'));
  document.getElementById('view-'+name).classList.add('active');
  document.querySelectorAll('.tab').forEach(t=>t.classList.toggle('active', t.dataset.view===name));
  window.scrollTo(0,0);
}

/* ---------------- Equipment / pool helpers ---------------- */
function equipmentOk(ex){
  return (ex.equipment||[]).every(tag => userEquipment.includes(tag));
}
function poolFor(categories){
  return exercises.filter(e => (categories.length===0 || categories.includes(e.category)) && equipmentOk(e));
}

function fisherYatesShuffle(arr){
  const a = [...arr];
  for(let i = a.length - 1; i > 0; i--){
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// Pick balanced exercises avoiding consecutive identical movement patterns or categories
function pickBalancedExercises(pool, count){
  const remaining = fisherYatesShuffle(pool);
  const picked = [];
  while(picked.length < count && remaining.length > 0){
    const prev = picked[picked.length - 1];
    let bestIdx = 0;
    if(prev){
      const diffBoth = remaining.findIndex(e => e.pattern !== prev.pattern && e.category !== prev.category);
      const diffPat = remaining.findIndex(e => e.pattern !== prev.pattern);
      bestIdx = diffBoth !== -1 ? diffBoth : (diffPat !== -1 ? diffPat : 0);
    }
    picked.push(remaining.splice(bestIdx, 1)[0]);
  }
  return picked;
}

// Shared slot builder for generator, profiles, and custom builder
function buildCoreSessionItems(picked, cfg){
  if(!picked || picked.length === 0) return [];
  const warmupSec = cfg.warmup ? ((cfg.warmupSeconds || 60) + 10) : 0;
  const cooldownSec = cfg.cooldown ? (cfg.cooldownSeconds || 150) : 0;
  const intensity = cfg.intensity || 'balanced';
  const targetMins = cfg.targetMinutes || 20;

  if(cfg.circuit){
    const rounds = Math.min(3, Math.max(1, cfg.circuitRounds || 2));
    const drinksSec = getDrinksBreakSeconds(intensity);
    const totalDrinksTime = (rounds > 1) ? ((rounds - 1) * drinksSec) : 0;
    const availSec = Math.max(60, (targetMins * 60) - warmupSec - cooldownSec - totalDrinksTime);
    const totalSlots = picked.length * rounds;
    const slotSec = Math.floor(availSec / totalSlots);
    const { work, rest } = getTimingForSlot(slotSec, intensity);

    const result = [];
    for(let r = 1; r <= rounds; r++){
      picked.forEach((ex, exIdx) => {
        result.push({
          ...ex,
          id: 'circuit-' + r + '-' + (ex.baseId || ex.id) + '-' + exIdx,
          baseId: ex.baseId || ex.id,
          round: r,
          totalRounds: rounds,
          exerciseIndex: exIdx,
          exerciseTotal: picked.length,
          workSeconds: work,
          restSeconds: rest,
          duration: +(slotSec / 60).toFixed(2),
          setsReps: `Round ${r}/${rounds} · ${work}s work`,
          isCircuit: true,
          done: false
        });
      });
      if(r < rounds){
        result.push(makeDrinksBreakItem(r, r + 1, drinksSec));
      }
    }
    return result;
  } else {
    const totalSlots = picked.length;
    const availSec = Math.max(60, (targetMins * 60) - warmupSec - cooldownSec);
    const slotSec = Math.floor(availSec / totalSlots);
    const { work, rest } = getTimingForSlot(slotSec, intensity);

    return picked.map((ex, exIdx) => ({
      ...ex,
      id: uid(),
      baseId: ex.baseId || ex.id,
      exerciseIndex: exIdx,
      exerciseTotal: picked.length,
      workSeconds: work,
      restSeconds: rest,
      duration: +(slotSec / 60).toFixed(2),
      setsReps: `${work}s work / ${rest}s rest`,
      isCircuit: false,
      done: false
    }));
  }
}

function generateItemsFor(cfg){
  const pool = poolFor(cfg.categories || []);
  if(pool.length === 0) return [];
  const picked = pickBalancedExercises(pool, cfg.targetCount);
  return buildCoreSessionItems(picked, cfg);
}

/* ---------------- Session actions ---------------- */
function generateSession(){
  const coreItems = generateItemsFor(session);
  if(coreItems.length === 0){ 
    session.items = [];
    saveSession();
    renderToday(); 
    showToast('Nothing matches — check your gear, focus, or Spine-Safe filter'); 
    return; 
  }
  const fullSession = [];
  if(session.warmup){
    fullSession.push(makeWarmupItem(session.warmupSeconds));
  }
  fullSession.push(...coreItems);
  if(session.cooldown){
    fullSession.push(makeCooldownItem(session.cooldownSeconds));
  }
  session.items = fullSession;
  saveSession();
  renderToday();
}

function rescaleIfNeeded(){
  if(session.items.length === 0) return;
  const coreItems = session.items.filter(i => !i.isWarmup && !i.isCooldown && !i.isDrinksBreak);
  if(coreItems.length === 0) return;

  const warmupSec = session.items.some(i => i.isWarmup) ? session.warmupSeconds + 10 : 0;
  const cooldownSec = session.items.some(i => i.isCooldown) ? session.cooldownSeconds : 0;
  const drinksBreaks = session.items.filter(i => i.isDrinksBreak);
  const drinksSec = getDrinksBreakSeconds(session.intensity || 'balanced');
  const totalDrinksTime = drinksBreaks.length * drinksSec;

  const availSec = Math.max(60, (session.targetMinutes * 60) - warmupSec - cooldownSec - totalDrinksTime);
  const slotSec = Math.floor(availSec / coreItems.length);
  const { work, rest } = getTimingForSlot(slotSec, session.intensity || 'balanced');

  session.items = session.items.map(item => {
    if(item.isWarmup || item.isCooldown) return item;
    if(item.isDrinksBreak){
      return {
        ...item,
        workSeconds: drinksSec,
        setsReps: `${drinksSec}s hydration pause`,
        duration: +(drinksSec / 60).toFixed(2)
      };
    }
    return {
      ...item,
      workSeconds: work,
      restSeconds: rest,
      duration: +(slotSec / 60).toFixed(2),
      setsReps: item.isCircuit ? `Round ${item.round}/${item.totalRounds} · ${work}s work` : `${work}s work / ${rest}s rest`
    };
  });
  saveSession();
}

function findReplacementCandidate(current){
  const usedBaseIds = new Set(session.items.map(i => i.baseId || i.id));
  const sameCat = exercises.filter(e => e.category === current.category && equipmentOk(e) && !usedBaseIds.has(e.id));
  if(sameCat.length > 0) return sameCat[Math.floor(Math.random() * sameCat.length)];
  const anyCat = exercises.filter(e => equipmentOk(e) && !usedBaseIds.has(e.id));
  if(anyCat.length > 0) return anyCat[Math.floor(Math.random() * anyCat.length)];
  return null;
}

function swapExercise(index, renderAfter = true){
  const current = session.items[index];
  if(!current || current.isDrinksBreak) return null;

  if(current.isWarmup){
    const altWarmups = [
      { name: 'Warm-Up: Jumping Jacks', pattern: 'jumpingjack' },
      { name: 'Warm-Up: High Knees (Light)', pattern: 'highknees' },
      { name: 'Warm-Up: Step-ups (Light)', pattern: 'stepup' }
    ];
    const currIdx = altWarmups.findIndex(w => w.pattern === current.pattern);
    const next = altWarmups[(currIdx + 1) % altWarmups.length];
    current.name = next.name;
    current.pattern = next.pattern;
    saveSession();
    if(renderAfter) renderToday();
    return current;
  }
  if(current.isCooldown){
    const altCooldowns = [
      { name: 'Warm-Down: Full-Body Stretch', pattern: 'hamstring' },
      { name: 'Warm-Down: Cat-Cow Flow', pattern: 'catcow' },
      { name: "Warm-Down: Child's Pose & Breathing", pattern: 'childspose' },
      { name: 'Warm-Down: Cobra & Spinal Extension', pattern: 'cobra' }
    ];
    const currIdx = altCooldowns.findIndex(c => c.pattern === current.pattern);
    const next = altCooldowns[(currIdx + 1) % altCooldowns.length];
    current.name = next.name;
    current.pattern = next.pattern;
    saveSession();
    if(renderAfter) renderToday();
    return current;
  }

  const replacement = findReplacementCandidate(current);
  if(!replacement){ 
    showToast('No alternate exercise available for your gear'); 
    return null; 
  }

  if(current.isCircuit){
    const oldBaseId = current.baseId;
    session.items.forEach(item => {
      if(item.baseId === oldBaseId && !item.isDrinksBreak){
        item.id = 'circuit-' + item.round + '-' + replacement.id + '-' + (item.exerciseIndex || 0);
        item.baseId = replacement.id;
        item.name = replacement.name;
        item.category = replacement.category;
        item.equipment = replacement.equipment;
        item.pattern = replacement.pattern;
        item.backClass = replacement.backClass;
        item.backMod = replacement.backMod;
      }
    });
  } else {
    session.items[index] = {
      ...replacement,
      id: uid(),
      baseId: replacement.id,
      workSeconds: current.workSeconds,
      restSeconds: current.restSeconds,
      duration: current.duration,
      setsReps: current.setsReps,
      done: false
    };
  }
  rescaleIfNeeded();
  if(renderAfter) renderToday();
  return session.items[index];
}

function removeSessionItem(index){
  const current = session.items[index];
  if(!current) return;

  if(current.isDrinksBreak){
    session.items.splice(index, 1);
  } else if(current.isCircuit && current.baseId){
    session.items = session.items.filter(i => i.baseId !== current.baseId);
    session.targetCount = Math.max(2, session.items.filter(i => i.round === 1 && !i.isDrinksBreak).length || (session.targetCount - 1));
  } else {
    session.items.splice(index, 1);
    if(!current.isWarmup && !current.isCooldown){
      session.targetCount = Math.max(2, session.items.filter(i => !i.isWarmup && !i.isCooldown && !i.isDrinksBreak).length || (session.targetCount - 1));
    }
  }
  rescaleIfNeeded();
  renderToday();
}

function addToSession(exId){
  const ex = exercises.find(e => e.id === exId);
  if(!ex) return;

  if(session.circuit){
    const rounds = Math.min(3, Math.max(1, session.circuitRounds || 2));
    const cooldownItem = session.items.find(i => i.isCooldown);
    let items = session.items.filter(i => !i.isCooldown);

    // Insert the new exercise at the end of each round, right before its Drinks Break
    for(let r = 1; r <= rounds; r++){
      const roundMoves = items.filter(i => i.isCircuit && i.round === r && !i.isDrinksBreak);
      const newItem = {
        ...ex,
        id: 'circuit-' + r + '-' + ex.id + '-' + roundMoves.length,
        baseId: ex.id,
        round: r,
        totalRounds: rounds,
        exerciseIndex: roundMoves.length,
        exerciseTotal: roundMoves.length + 1,
        setsReps: `Round ${r}/${rounds}`,
        isCircuit: true,
        done: false
      };
      const drinksIdx = items.findIndex(i => i.isDrinksBreak && i.roundJustCompleted === r);
      if(drinksIdx !== -1){
        items.splice(drinksIdx, 0, newItem);
      } else {
        const lastInRound = items.reduce((acc, it, idx) => (it.isCircuit && it.round === r ? idx : acc), -1);
        if(lastInRound !== -1) items.splice(lastInRound + 1, 0, newItem);
        else items.push(newItem);
      }
      // Refresh exerciseTotal for that round
      const updatedCount = items.filter(i => i.isCircuit && i.round === r && !i.isDrinksBreak).length;
      items.forEach(i => { if(i.isCircuit && i.round === r) i.exerciseTotal = updatedCount; });
    }
    if(cooldownItem) items.push(cooldownItem);
    session.items = items;
    session.targetCount++;
  } else {
    const cooldownItem = session.items.find(i => i.isCooldown);
    session.items = session.items.filter(i => !i.isCooldown);
    session.items.push({ ...ex, id: uid(), baseId: ex.id, done: false });
    if(cooldownItem) session.items.push(cooldownItem);
    session.targetCount++;
  }
  rescaleIfNeeded();
  renderToday();
  showToast(ex.name + ' added to today');
}

function addRandomToSession(){
  const pool = poolFor(session.categories);
  const usedBaseIds = new Set(session.items.map(i => i.baseId || i.id));
  const candidates = pool.filter(e => !usedBaseIds.has(e.id));
  if(candidates.length === 0){ 
    showToast('No more matching exercises to add'); 
    return; 
  }
  const pick = candidates[Math.floor(Math.random() * candidates.length)];
  addToSession(pick.id);
}

function toggleDone(index){ 
  session.items[index].done = !session.items[index].done; 
  saveSession();
  renderToday(); 
}

async function finishSession(){
  if(session.items.length === 0){ showToast('Generate or add exercises first'); return; }
  const actual = session.items.reduce((s,e)=>s+e.duration,0);
  const completed = session.items.filter(e=>e.done).length;
  history.unshift({
    id: uid(), 
    date: new Date().toISOString(),
    targetMinutes: session.targetMinutes, 
    actualMinutes: Math.max(1, Math.round(actual)),
    categories: [...session.categories],
    circuit: session.circuit,
    circuitRounds: session.circuitRounds,
    intensity: session.intensity,
    completedCount: completed, 
    totalCount: session.items.length,
    exercises: session.items.map(e=>({
      baseId: e.baseId || null,
      name: e.name,
      category: e.category,
      duration: e.duration,
      setsReps: e.setsReps,
      isWarmup: !!e.isWarmup,
      isCooldown: !!e.isCooldown,
      isDrinksBreak: !!e.isDrinksBreak,
      done: e.done
    }))
  });
  await saveHistory();
  session.items = [];
  saveSession();
  renderToday(); renderHistory();
  showToast('Session logged');
  setView('history');
}

async function saveCurrentAsProfile(){
  if(session.items.length === 0){ showToast('Generate a session first'); return; }
  const name = await showPromptModal('Save Profile', 'Name this workout profile to re-run anytime:', 'e.g. Morning Circuit');
  if(!name || !name.trim()) return;
  const coreIds = [];
  const seenRound = session.circuit ? 1 : null;
  session.items.forEach(i => {
    if(i.isWarmup || i.isCooldown || i.isDrinksBreak) return;
    if(seenRound && i.round && i.round !== seenRound) return;
    coreIds.push(i.baseId || i.id);
  });
  profiles.push({
    id: uid(), 
    name: name.trim(), 
    mode: 'fixed',
    targetMinutes: session.targetMinutes,
    targetCount: coreIds.length || session.targetCount,
    intensity: session.intensity,
    circuit: session.circuit,
    circuitRounds: session.circuitRounds,
    categories: [...session.categories],
    exerciseIds: coreIds
  });
  await saveProfiles();
  renderProfiles();
  showToast('Saved profile "' + name.trim() + '"');
}

/* ---------------- Profiles: run / edit / delete ---------------- */
function runProfile(id){
  const p = profiles.find(x=>x.id===id);
  if(!p) return;
  session.targetMinutes = p.targetMinutes || 20;
  session.intensity = p.intensity || 'balanced';
  session.circuit = !!p.circuit;
  session.circuitRounds = Math.min(3, Math.max(1, p.circuitRounds || 3));
  session.categories = [...(p.categories || [])].filter(c => c !== 'yoga');

  if(p.mode === 'fixed'){
    const picked = (p.exerciseIds || []).map(eid => exercises.find(e => e.id === eid)).filter(Boolean);
    if(picked.length === 0){
      showToast('Exercises in this profile could not be found');
      return;
    }
    session.targetCount = picked.length;
    const fullSession = [];
    if(session.warmup) fullSession.push(makeWarmupItem(session.warmupSeconds));
    fullSession.push(...buildCoreSessionItems(picked, session));
    if(session.cooldown) fullSession.push(makeCooldownItem(session.cooldownSeconds));
    session.items = fullSession;
    saveSession();
  } else {
    session.targetCount = p.targetCount || 6;
    generateSession();
  }
  renderToday();
  setView('today');
}

async function deleteProfile(id){
  const ok = await showConfirmModal('Delete Profile', 'Remove this saved workout profile?', 'Delete', true);
  if(!ok) return;
  profiles = profiles.filter(p=>p.id!==id);
  await saveProfiles();
  renderProfiles();
}

function startEditProfile(id){
  const p = profiles.find(x=>x.id===id);
  editingProfileId = id;
  profileFormOpen = true;
  profileFormMode = p.mode || 'random';
  profileFormCount = p.targetCount || 6;
  profileFormTargetMinutes = p.targetMinutes || 20;
  profileFormIntensity = p.intensity || 'balanced';
  profileFormCircuit = !!p.circuit;
  profileFormCircuitRounds = p.circuitRounds || 3;
  profileFormName = p.name || '';
  profileFormCategories = [...(p.categories || [])];
  profileFormExerciseIds = [...(p.exerciseIds || [])];
  renderProfiles();
  window.scrollTo(0,0);
}

function startNewProfile(){
  editingProfileId = null;
  profileFormOpen = true;
  profileFormMode = 'random';
  profileFormCount = 6;
  profileFormTargetMinutes = 20;
  profileFormIntensity = 'balanced';
  profileFormCircuit = false;
  profileFormCircuitRounds = 3;
  profileFormName = '';
  profileFormCategories = [];
  profileFormExerciseIds = [];
  renderProfiles();
  window.scrollTo(0,0);
}

function cancelProfileForm(){
  profileFormOpen = false; 
  editingProfileId = null;
  renderProfiles();
}

async function saveProfileForm(){
  const name = profileFormName.trim();
  if(!name){ showToast('Give the profile a name'); return; }
  if(profileFormMode==='fixed' && profileFormExerciseIds.length===0){ 
    showToast('Pick at least one exercise for a fixed profile'); 
    return; 
  }

  const data = {
    name, 
    mode: profileFormMode, 
    targetMinutes: profileFormTargetMinutes, 
    targetCount: profileFormCount, 
    intensity: profileFormIntensity,
    circuit: profileFormCircuit,
    circuitRounds: profileFormCircuitRounds,
    categories: [...profileFormCategories], 
    exerciseIds: [...profileFormExerciseIds]
  };
  if(editingProfileId){
    const p = profiles.find(x=>x.id===editingProfileId);
    if(p && p.note && !data.note) data.note = p.note;
    Object.assign(p, data);
    showToast('Profile updated');
  }else{
    profiles.push({id:uid(), ...data});
    showToast('Profile saved');
  }
  await saveProfiles();
  profileFormOpen = false; editingProfileId = null;
  renderProfiles();
}

/* ---------------- Render: Today ---------------- */
function estimateSingleMoveWorkSec(){
  const wSec = session.warmup ? (session.warmupSeconds + 10) : 0;
  const cSec = session.cooldown ? session.cooldownSeconds : 0;
  const availSec = Math.max(60, (session.targetMinutes * 60) - wSec - cSec);
  const slotSec = Math.max(20, Math.round(availSec / Math.max(1, session.targetCount)));
  return getTimingForSlot(slotSec, session.intensity || 'balanced').work;
}

function renderToday(){
  const root = document.getElementById('view-today');
  if(!root) return;

  const minMins = MIN_WORKOUT_MINUTES;
  const maxMins = MAX_WORKOUT_MINUTES;
  const minEx = 2;
  const maxEx = 15;
  const thresholdSec = AUTO_CIRCUIT_THRESHOLD_SEC;

  session.targetMinutes = Math.min(maxMins, Math.max(minMins, session.targetMinutes));
  session.targetCount = Math.min(maxEx, Math.max(minEx, session.targetCount));

  const coreCount = session.items.filter(i => !i.isWarmup && !i.isCooldown && !i.isDrinksBreak).length;
  const totalDuration = session.items.reduce((s,e) => s + e.duration, 0);
  const estWorkSec = estimateSingleMoveWorkSec();
  const isOverThreshold = estWorkSec > thresholdSec;

  root.innerHTML = `
    <!-- 1. Equipment Selection at the Top -->
    <div class="section-title">Equipment Available</div>
    <div class="equipment-grid" id="gearGrid">
      ${EQUIPMENT_OPTIONS.map(eq => {
        const isSelected = userEquipment.includes(eq);
        const meta = EQUIPMENT_ICONS[eq] || { svg: "", sub: "" };
        return `
          <button type="button" class="equipment-tile ${isSelected ? 'active' : ''}" data-geq="${escapeAttr(eq)}">
            <span class="tile-dot"></span>
            <div class="tile-icon-svg">${meta.svg}</div>
            <span class="tile-label">${escapeHtml(eq)}</span>
          </button>
        `;
      }).join('')}
    </div>

    <!-- 2. Focus Area: Prominent 4-Tile Selection -->
    <div class="section-title">Focus Area</div>
    <div class="focus-grid" id="focusGrid">
      ${FOCUS_OPTIONS.map(f => {
        const isActive = session.categories.includes(f.key);
        return `
          <button type="button" class="focus-card ${isActive ? 'active' : ''}" data-cat="${f.key}">
            <div class="focus-icon-wrap">${f.svg}</div>
            <div class="focus-name">${f.label}</div>
            <div class="focus-check">✓</div>
          </button>
        `;
      }).join('')}
    </div>

    <!-- 3. Main Adjusters: Time, Exercises & Circuit Rounds directly under Exercises -->
    <div class="section-title">Workout Adjusters</div>
    <div class="slider-metric-card">
      <div class="slider-metric-header">
        <span class="slider-metric-label">Total Time</span>
        <span class="slider-metric-value"><span id="timeValDisplay">${session.targetMinutes}</span><small>min</small></span>
      </div>
      <div class="slider-stepper-row">
        <button type="button" class="stepper-btn" id="timeDecBtn" aria-label="Decrease time">−</button>
        <input type="range" min="${minMins}" max="${maxMins}" step="1" value="${session.targetMinutes}" id="timeSlider" class="studio-slider">
        <button type="button" class="stepper-btn" id="timeIncBtn" aria-label="Increase time">+</button>
      </div>
    </div>

    <div class="slider-metric-card">
      <div class="slider-metric-header">
        <span class="slider-metric-label">Exercises</span>
        <span class="slider-metric-value"><span id="countValDisplay">${session.targetCount}</span><small>moves</small></span>
      </div>
      <div class="slider-stepper-row">
        <button type="button" class="stepper-btn" id="countDecBtn" aria-label="Decrease exercises">−</button>
        <input type="range" min="${minEx}" max="${maxEx}" step="1" value="${session.targetCount}" id="countSlider" class="studio-slider">
        <button type="button" class="stepper-btn" id="countIncBtn" aria-label="Increase exercises">+</button>
      </div>
    </div>

    <!-- Circuit Mode & 1-3 Rounds directly under Exercises -->
    <div class="options-row-card circuit-under-ex">
      <div class="circuit-toggle-wrap">
        <span class="circuit-label">
          Circuit Mode
          <span class="auto-circuit-pill" id="autoCircuitBadge" style="${autoCircuitTriggered && session.circuit ? '' : 'display:none;'}">AUTO</span>
          <button type="button" class="manual-override-pill" id="resetAutoCircuitBtn" style="${circuitManualOverride && isOverThreshold && !session.circuit ? '' : 'display:none;'}" title="Tap to re-enable auto-circuit">RESET AUTO</button>
        </span>
        <label class="circuit-switch">
          <input type="checkbox" id="circuitToggle" ${session.circuit ? 'checked' : ''}>
          <span class="circuit-slider-ui"></span>
        </label>
      </div>
      <div class="circuit-rounds-selector" id="circuitRoundsChips" style="${session.circuit ? '' : 'display:none;'}">
        ${[1, 2, 3].map(r => `<button type="button" class="round-chip ${session.circuitRounds===r?'active':''}" data-crounds="${r}">${r} ${r===1?'Round':'Rounds'}</button>`).join('')}
      </div>
    </div>

    <!-- 4. Workout Intensity: 3 Clean Interactive Stops -->
    <div class="intensity-card">
      <div class="intensity-header">
        <span class="intensity-label">Intensity</span>
        <span class="intensity-tag" id="intensityLabel">${session.intensity.toUpperCase()}</span>
      </div>
      <div class="intensity-stops" id="intensityStops">
        <button type="button" class="intensity-stop-btn ${session.intensity==='steady'?'active':''}" data-intensity="steady">
          <div class="stop-name">Steady</div>
          <div class="stop-rest">Longer Rest</div>
        </button>
        <button type="button" class="intensity-stop-btn ${session.intensity==='balanced'?'active':''}" data-intensity="balanced">
          <div class="stop-name">Balanced</div>
          <div class="stop-rest">Moderate Pace</div>
        </button>
        <button type="button" class="intensity-stop-btn ${session.intensity==='hiit'?'active':''}" data-intensity="hiit">
          <div class="stop-name">HIIT</div>
          <div class="stop-rest">Max Burn</div>
        </button>
      </div>
    </div>

    <!-- Discreet Warm-Up / Warm-Down -->
    <div class="options-row-card options-warmup-card">
      <div class="warmup-discreet-row" style="margin-top:0; padding-top:0; border-top:none;">
        <label class="discreet-check-label">
          <input type="checkbox" id="warmupToggle" ${session.warmup ? 'checked' : ''}>
          <span>Warm-Up</span>
        </label>
        <label class="discreet-check-label">
          <input type="checkbox" id="cooldownToggle" ${session.cooldown ? 'checked' : ''}>
          <span>Warm-Down</span>
        </label>
      </div>
    </div>

    <!-- 5. Summary Bar + Generate Workout Execution Button (Deep Teal) -->
    <div class="summary-bar" id="summaryBar">
      <span id="sumTime">${session.targetMinutes} MIN</span>
      <span class="summary-dot"></span>
      <span id="sumMoves">${session.circuit ? `${session.circuitRounds} ${session.circuitRounds===1?'ROUND':'ROUNDS'}` : `${session.targetCount} MOVES`}</span>
      <span class="summary-dot"></span>
      <span id="sumIntensity">${session.intensity.toUpperCase()}</span>
    </div>
    <button type="button" class="btn-generate-pill" id="genBtn">${UI_ICONS.generate}<span>Generate Workout</span></button>
    <div style="text-align:center; margin:8px 0 4px;">
      <button type="button" class="btn-link-builder" id="openBuilderLink">Or build custom routine &rarr;</button>
    </div>

    <!-- 6. Generated Workout + Start Workout Execution Button -->
    ${session.items.length > 0 ? `
      <div class="session-summary-card">
        <div class="session-summary-title">Today's Workout</div>
        <div class="session-summary-meta">${Math.round(totalDuration)} MIN · ${coreCount} MOVES</div>
      </div>
      <div id="sessionList"></div>
      <button type="button" class="btn-start-pill" id="startWorkoutBtn" style="margin-top:14px;">${UI_ICONS.play}<span>Start Workout</span></button>
      <button type="button" class="btn-ghost-pill" id="addRandomBtn">+ Add Exercise</button>
      <button type="button" class="btn-ghost-pill" id="finishBtn">Finish &amp; Log Session</button>
      <button type="button" class="btn-ghost-pill" id="saveProfileBtn">Save As Profile</button>
    ` : `
      <div style="text-align:center; padding:32px 16px; color:var(--ink-secondary); font-size:14px; font-weight:500;">
        Set your workout parameters above and tap Generate Workout.
      </div>
    `}
  `;

  // Render Workout List Items (Figure + Name/Meta + Cue Tap + Swap + Remove + Check)
  if(session.items.length > 0){
    const list = document.getElementById('sessionList');
    if(list){
      let currentRenderRound = 0;
      list.innerHTML = session.items.map((e, i) => {
        let roundBanner = '';
        if(e.isCircuit && e.round !== currentRenderRound && !e.isDrinksBreak){
          currentRenderRound = e.round;
          roundBanner = `<div class="circuit-round-badge">ROUND ${e.round} OF ${e.totalRounds}</div>`;
        }

        if(e.isDrinksBreak){
          return `
            <div class="drinks-break-row">
              <span class="drinks-break-icon">${UI_ICONS.droplet}</span>
              <div class="drinks-break-text">Drinks Break · ${e.workSeconds}s</div>
              <button type="button" class="check-circle-clean ${e.done ? 'done' : ''}" data-toggle="${i}" aria-label="Mark done" style="margin-left:auto;">✓</button>
            </div>
          `;
        }

        const timeLabel = e.workSeconds ? `${e.workSeconds}s` : `${e.duration}m`;
        const eqLabel = (e.equipment && e.equipment.length) ? e.equipment.join(', ') : 'Bodyweight';
        const isMod = e.backClass === 'requires-mod';
        return roundBanner + `
          <div class="ex-row-clean">
            <div class="ex-fig-clean">${buildFigureSVG(patternForExercise(e), 'small mini')}</div>
            <div class="ex-info-clean" data-cue="${i}" title="Tap for form & spine cues">
              <div class="ex-name-clean ${e.done ? 'done' : ''}">${escapeHtml(e.name)}</div>
              <div class="ex-sub-clean">
                <span>${timeLabel}</span>
                <span>·</span>
                <span>${escapeHtml(eqLabel)}</span>
                ${isMod ? `<span class="prep-preview-tag mod" style="padding:1px 6px; font-size:10px;">MOD</span>` : ''}
              </div>
            </div>
            <div class="ex-controls-clean">
              <button type="button" class="btn-swap-clean" data-swap="${i}" title="Swap exercise" aria-label="Swap exercise">↻</button>
              <button type="button" class="btn-del-clean" data-delitem="${i}" title="Remove exercise" aria-label="Remove exercise">✕</button>
              <button type="button" class="check-circle-clean ${e.done ? 'done' : ''}" data-toggle="${i}" aria-label="Mark exercise done">✓</button>
            </div>
          </div>
        `;
      }).join('');
    }
  }

  // Sync circuit UI helper
  const syncCircuitUI = () => {
    const work = estimateSingleMoveWorkSec();
    const over = work > thresholdSec;
    const cToggle = document.getElementById('circuitToggle');
    if(cToggle) cToggle.checked = session.circuit;
    const rWrap = document.getElementById('circuitRoundsChips');
    if(rWrap){
      rWrap.style.display = session.circuit ? 'flex' : 'none';
      rWrap.querySelectorAll('.round-chip').forEach(c => {
        c.classList.toggle('active', parseInt(c.dataset.crounds, 10) === session.circuitRounds);
      });
    }
    const badge = document.getElementById('autoCircuitBadge');
    if(badge) badge.style.display = (autoCircuitTriggered && session.circuit) ? 'inline-block' : 'none';
    const overrideBtn = document.getElementById('resetAutoCircuitBtn');
    if(overrideBtn) overrideBtn.style.display = (circuitManualOverride && over && !session.circuit) ? 'inline-block' : 'none';
  };

  // Auto-trigger Circuit Mode (to 2 rounds) if single-move work exceeds 1:30 threshold
  let autoCircuitToastTimer = null;
  const maybeAutoCircuit = () => {
    const work = estimateSingleMoveWorkSec();

    if(work <= thresholdSec){
      // Below threshold: clear manual override so auto-circuit works next time user goes above 1:30
      circuitManualOverride = false;
      if(autoCircuitTriggered && session.circuit){
        session.circuit = false;
        autoCircuitTriggered = false;
      }
      syncCircuitUI();
      return;
    }

    if(!circuitManualOverride && !session.circuit && work > thresholdSec){
      session.circuit = true;
      session.circuitRounds = 2;
      autoCircuitTriggered = true;
      syncCircuitUI();

      clearTimeout(autoCircuitToastTimer);
      autoCircuitToastTimer = setTimeout(() => {
        showToast(`Auto-Circuit ON (2 rounds — >${fmtClock(thresholdSec)}/move)`);
      }, 220);
    } else {
      syncCircuitUI();
    }
  };

  // Summary Bar live updater
  const updateSummaryBar = () => {
    const sumTime = document.getElementById('sumTime');
    const sumMoves = document.getElementById('sumMoves');
    const sumIntensity = document.getElementById('sumIntensity');
    if(sumTime) sumTime.textContent = `${session.targetMinutes} MIN`;
    if(sumMoves) sumMoves.textContent = session.circuit ? `${session.circuitRounds} ${session.circuitRounds===1?'ROUND':'ROUNDS'}` : `${session.targetCount} MOVES`;
    if(sumIntensity) sumIntensity.textContent = session.intensity.toUpperCase();
  };

  // 1. Equipment Selection
  root.querySelectorAll('#gearGrid .equipment-tile').forEach(tile => {
    tile.addEventListener('click', async () => {
      const eq = tile.dataset.geq;
      const idx = userEquipment.indexOf(eq);
      if(idx > -1) userEquipment.splice(idx, 1);
      else userEquipment.push(eq);
      tile.classList.toggle('active');
      await saveUserEquipment();
    });
  });

  // 2. Focus Area Selection
  root.querySelectorAll('#focusGrid .focus-card').forEach(card => {
    card.addEventListener('click', () => {
      const cat = card.dataset.cat;
      const idx = session.categories.indexOf(cat);
      if(idx > -1){
        session.categories.splice(idx, 1);
      } else {
        session.categories.push(cat);
      }
      card.classList.toggle('active');
      saveSession();
    });
  });

  const updateSliderFill = (el) => {
    if(!el) return;
    const min = parseFloat(el.min) || 0;
    const max = parseFloat(el.max) || 100;
    const val = parseFloat(el.value) || 0;
    const pct = Math.max(0, Math.min(100, ((val - min) / Math.max(1, max - min)) * 100));
    el.style.setProperty('--pct', pct + '%');
  };

  // 3. Time Slider & Steppers
  const onTimeChange = (isSliderInput = false) => {
    const wasCircuit = session.circuit;
    maybeAutoCircuit();
    updateSummaryBar();
    if(session.items.length > 0){
      if(wasCircuit !== session.circuit && !isSliderInput) generateSession();
      else rescaleIfNeeded();
    } else {
      saveSession();
    }
  };
  const timeSlider = document.getElementById('timeSlider');
  if(timeSlider){
    updateSliderFill(timeSlider);
    timeSlider.addEventListener('input', (e) => {
      session.targetMinutes = parseInt(e.target.value, 10);
      updateSliderFill(timeSlider);
      const valDisp = document.getElementById('timeValDisplay');
      if(valDisp) valDisp.textContent = session.targetMinutes;
      onTimeChange(true);
    });
    timeSlider.addEventListener('change', () => {
      if(session.items.length > 0 && autoCircuitTriggered) generateSession();
      else saveSession();
    });
  }
  const timeDecBtn = document.getElementById('timeDecBtn');
  if(timeDecBtn){
    timeDecBtn.addEventListener('click', () => {
      session.targetMinutes = Math.max(minMins, session.targetMinutes - 1);
      const s = document.getElementById('timeSlider');
      if(s) { s.value = session.targetMinutes; updateSliderFill(s); }
      const valDisp = document.getElementById('timeValDisplay');
      if(valDisp) valDisp.textContent = session.targetMinutes;
      onTimeChange(false);
    });
  }
  const timeIncBtn = document.getElementById('timeIncBtn');
  if(timeIncBtn){
    timeIncBtn.addEventListener('click', () => {
      session.targetMinutes = Math.min(maxMins, session.targetMinutes + 1);
      const s = document.getElementById('timeSlider');
      if(s) { s.value = session.targetMinutes; updateSliderFill(s); }
      const valDisp = document.getElementById('timeValDisplay');
      if(valDisp) valDisp.textContent = session.targetMinutes;
      onTimeChange(false);
    });
  }

  // 4. Exercise Count Slider & Steppers
  const countSlider = document.getElementById('countSlider');
  if(countSlider){
    updateSliderFill(countSlider);
    countSlider.addEventListener('input', (e) => {
      session.targetCount = parseInt(e.target.value, 10);
      updateSliderFill(countSlider);
      const valDisp = document.getElementById('countValDisplay');
      if(valDisp) valDisp.textContent = session.targetCount;
      maybeAutoCircuit();
      updateSummaryBar();
    });
    countSlider.addEventListener('change', () => {
      if(session.items.length > 0) generateSession();
      else saveSession();
    });
  }
  const countDecBtn = document.getElementById('countDecBtn');
  if(countDecBtn){
    countDecBtn.addEventListener('click', () => {
      session.targetCount = Math.max(minEx, session.targetCount - 1);
      const s = document.getElementById('countSlider');
      if(s) { s.value = session.targetCount; updateSliderFill(s); }
      const valDisp = document.getElementById('countValDisplay');
      if(valDisp) valDisp.textContent = session.targetCount;
      maybeAutoCircuit();
      updateSummaryBar();
      if(session.items.length > 0) generateSession();
      else saveSession();
    });
  }
  const countIncBtn = document.getElementById('countIncBtn');
  if(countIncBtn){
    countIncBtn.addEventListener('click', () => {
      session.targetCount = Math.min(maxEx, session.targetCount + 1);
      const s = document.getElementById('countSlider');
      if(s) { s.value = session.targetCount; updateSliderFill(s); }
      const valDisp = document.getElementById('countValDisplay');
      if(valDisp) valDisp.textContent = session.targetCount;
      maybeAutoCircuit();
      updateSummaryBar();
      if(session.items.length > 0) generateSession();
      else saveSession();
    });
  }

  // 5. Workout Intensity (3 Clean Stop Buttons)
  root.querySelectorAll('.intensity-stop-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      session.intensity = btn.dataset.intensity;
      const label = document.getElementById('intensityLabel');
      if(label) label.textContent = session.intensity.toUpperCase();
      root.querySelectorAll('.intensity-stop-btn').forEach(b => {
        b.classList.toggle('active', b.dataset.intensity === session.intensity);
      });
      const wasCircuit = session.circuit;
      maybeAutoCircuit();
      updateSummaryBar();
      if(session.items.length > 0){
        if(wasCircuit !== session.circuit) generateSession();
        else rescaleIfNeeded();
      } else {
        saveSession();
      }
    });
  });

  // 6. Circuit Mode & Rounds (1-3) + Override
  const circuitToggle = document.getElementById('circuitToggle');
  if(circuitToggle){
    circuitToggle.addEventListener('change', (e) => {
      session.circuit = e.target.checked;
      circuitManualOverride = !e.target.checked;
      autoCircuitTriggered = false;
      syncCircuitUI();
      updateSummaryBar();
      if(session.items.length > 0) generateSession();
      else saveSession();
    });
  }
  const resetAutoCircuitBtn = document.getElementById('resetAutoCircuitBtn');
  if(resetAutoCircuitBtn){
    resetAutoCircuitBtn.addEventListener('click', () => {
      circuitManualOverride = false;
      maybeAutoCircuit();
      updateSummaryBar();
      if(session.items.length > 0) generateSession();
      else saveSession();
    });
  }
  root.querySelectorAll('#circuitRoundsChips .round-chip').forEach(chip => {
    chip.addEventListener('click', () => {
      session.circuitRounds = parseInt(chip.dataset.crounds, 10);
      autoCircuitTriggered = false;
      syncCircuitUI();
      updateSummaryBar();
      if(session.items.length > 0) generateSession();
      else saveSession();
    });
  });

  // Discreet Warm-Up / Cool-Down / Spine-Safe
  const warmupToggle = document.getElementById('warmupToggle');
  if(warmupToggle){
    warmupToggle.addEventListener('change', (e) => {
      session.warmup = e.target.checked;
      maybeAutoCircuit();
      if(session.items.length > 0) generateSession();
      else saveSession();
    });
  }
  const cooldownToggle = document.getElementById('cooldownToggle');
  if(cooldownToggle){
    cooldownToggle.addEventListener('change', (e) => {
      session.cooldown = e.target.checked;
      maybeAutoCircuit();
      if(session.items.length > 0) generateSession();
      else saveSession();
    });
  }

  // Generate Button & Builder link
  const genBtn = document.getElementById('genBtn');
  if(genBtn) genBtn.addEventListener('click', generateSession);
  const openBLink = document.getElementById('openBuilderLink');
  if(openBLink) openBLink.addEventListener('click', openBuilder);

  // Bottom action buttons
  const finishBtn = document.getElementById('finishBtn');
  if(finishBtn) finishBtn.addEventListener('click', finishSession);
  const saveProfileBtn = document.getElementById('saveProfileBtn');
  if(saveProfileBtn) saveProfileBtn.addEventListener('click', saveCurrentAsProfile);
  const addRandomBtn = document.getElementById('addRandomBtn');
  if(addRandomBtn) addRandomBtn.addEventListener('click', addRandomToSession);
  const startWorkoutBtn = document.getElementById('startWorkoutBtn');
  if(startWorkoutBtn) startWorkoutBtn.addEventListener('click', startWorkout);

  // List row item interactions (cue, check, swap, remove)
  root.querySelectorAll('[data-cue]').forEach(el => {
    el.addEventListener('click', () => {
      const item = session.items[parseInt(el.dataset.cue, 10)];
      if(item) showExerciseCueModal(item);
    });
  });
  root.querySelectorAll('[data-toggle]').forEach(el => {
    el.addEventListener('click', () => toggleDone(parseInt(el.dataset.toggle, 10)));
  });
  root.querySelectorAll('[data-swap]').forEach(el => {
    el.addEventListener('click', () => swapExercise(parseInt(el.dataset.swap, 10)));
  });
  root.querySelectorAll('[data-delitem]').forEach(el => {
    el.addEventListener('click', () => removeSessionItem(parseInt(el.dataset.delitem, 10)));
  });
}

/* ---------------- Render: Library ---------------- */
function renderLibraryCardsHTML(items){
  if(items.length === 0){
    return `<div class="empty"><div class="glyph">&#9776;</div><p>No exercises match your search or filter.</p></div>`;
  }
  const renderCard = (e) => {
    const bInfo = BACK_CLASSES[e.backClass || 'spine-friendly'];
    return `
      <div class="ex-card">
        <div class="ex-illustration">${buildFigureSVG(patternForExercise(e), 'small mini')}</div>
        <div class="ex-body">
          <div class="ex-name">${escapeHtml(e.name)}</div>
          <div class="ex-meta">
            <span class="tag cat-tag">${CAT_LABEL[e.category]||'Exercise'}</span>
            ${bInfo ? `<span class="tag back-pill" style="color:${bInfo.color}; border-color:${bInfo.color};">${bInfo.label}</span>` : ''}
            ${(e.equipment||[]).map(eq=>`<span class="tag gear">${escapeHtml(eq)}</span>`).join('')}
          </div>
        </div>
        <div class="ex-actions">
          <button type="button" class="icon-btn icon-btn-add" data-add="${e.id}" title="Add to today">+</button>
          <button type="button" class="icon-btn" data-edit="${e.id}" title="Edit">&#9998;</button>
          <button type="button" class="icon-btn icon-btn-del" data-del="${e.id}" title="Delete">&#10005;</button>
        </div>
      </div>
    `;
  };

  if(libraryCatFilter !== 'all' || librarySearch.trim() !== ''){
    return items.map(renderCard).join('');
  }
  return CATEGORIES.map(cat => {
    const catItems = items.filter(e => e.category === cat);
    if(catItems.length === 0) return '';
    return `<div class="cat-group-title">${CAT_LABEL[cat]} <span class="cat-group-count">${catItems.length}</span></div>` + catItems.map(renderCard).join('');
  }).join('');
}

function getFilteredLibraryExercises(){
  const q = librarySearch.trim().toLowerCase();
  return exercises.filter(e => {
    const catOk = libraryCatFilter === 'all' || e.category === libraryCatFilter;
    const searchOk = !q ||
      e.name.toLowerCase().includes(q) ||
      (e.equipment || []).some(eq => eq.toLowerCase().includes(q)) ||
      (e.backMod || '').toLowerCase().includes(q);
    return catOk && searchOk;
  });
}

function renderLibrary(){
  const root = document.getElementById('view-library');
  const editing = editingExerciseId ? exercises.find(e=>e.id===editingExerciseId) : null;
  const showForm = !!(libraryFormOpen || editing);

  root.innerHTML = `
    <div class="dir-selector">
      <button type="button" class="dir-tab ${libraryTab==='all'?'active':''}" data-dtab="all">All Exercises</button>
      <button type="button" class="dir-tab ${libraryTab==='back'?'active':''}" data-dtab="back">Back &amp; Spine</button>
    </div>

    ${libraryTab==='back' ? `
      <div class="panel">
        <div class="eyebrow">Back Health &amp; Spine Classifications</div>
        <div class="panel-sub">Targeted directory detailing spine-safe alternatives, core stabilization, and modification cues for lower back protection.</div>
        
        <div class="chip-grid" id="backFilterChips" style="margin-top:12px;">
          <button type="button" class="chip ${backFilter==='all'?'on':''}" data-bfilter="all">All Movements</button>
          <button type="button" class="chip ${backFilter==='spine-friendly'?'on':''}" data-bfilter="spine-friendly" data-bcolor="green">Spine Friendly</button>
          <button type="button" class="chip ${backFilter==='stabilizer'?'on':''}" data-bfilter="stabilizer" data-bcolor="blue">Core Stabilizer</button>
          <button type="button" class="chip ${backFilter==='decompression'?'on':''}" data-bfilter="decompression" data-bcolor="sky">Decompression</button>
          <button type="button" class="chip ${backFilter==='requires-mod'?'on':''}" data-bfilter="requires-mod" data-bcolor="amber">Needs Mod</button>
        </div>
      </div>
      <div id="backList"></div>
    ` : `
      <div class="lib-toolbar">
        <div class="lib-count-meta">${exercises.length} MOVEMENTS IN LIBRARY</div>
        <button type="button" class="btn-lib-new ${showForm ? 'open' : ''}" id="toggleLibFormBtn">
          ${showForm ? '✕ Close Form' : '+ New Exercise'}
        </button>
      </div>

      ${showForm ? `
        <div class="panel lib-form-panel">
          <div class="eyebrow">${editing ? 'Edit Exercise' : 'Add New Exercise'}</div>
          <div class="field" style="margin-top:12px;">
            <label>Name</label>
            <input type="text" id="f-name" placeholder="e.g. Kettlebell Swings" value="${editing?escapeAttr(editing.name):''}">
          </div>
          <div class="field-row">
            <div class="field">
              <label>Category</label>
              <select id="f-cat">
                ${CATEGORIES.map(c=>`<option value="${c}" ${editing&&editing.category===c?'selected':''}>${CAT_LABEL[c]}</option>`).join('')}
              </select>
            </div>
            <div class="field">
              <label>Duration (min)</label>
              <input type="number" id="f-dur" min="1" max="45" value="${editing?editing.duration:5}">
            </div>
          </div>
          <div class="field">
            <label>Sets / reps (optional)</label>
            <input type="text" id="f-sr" placeholder="e.g. 3 x 12" value="${editing?escapeAttr(editing.setsReps||''):''}">
          </div>
          <div class="field">
            <label>Movement style (for animation)</label>
            <select id="f-pattern">
              ${PATTERN_OPTIONS.map(p=>`<option value="${p.key}" ${editing?(editing.pattern===p.key?'selected':''):(p.key===PATTERN_FALLBACK_BY_CATEGORY[editing?editing.category:'strength']?'selected':'')}>${p.label}</option>`).join('')}
            </select>
          </div>
          <div class="field">
            <label>Back Classification</label>
            <select id="f-backClass">
              <option value="spine-friendly" ${editing&&editing.backClass==='spine-friendly'?'selected':''}>Spine Friendly</option>
              <option value="stabilizer" ${editing&&editing.backClass==='stabilizer'?'selected':''}>Core Stabilizer</option>
              <option value="decompression" ${editing&&editing.backClass==='decompression'?'selected':''}>Decompression</option>
              <option value="requires-mod" ${editing&&editing.backClass==='requires-mod'?'selected':''}>Caution / Requires Mod</option>
            </select>
          </div>
          <div class="field">
            <label>Back Modification &amp; Safety Cue</label>
            <input type="text" id="f-backMod" placeholder="e.g. Keep spine neutral, avoid rounding lower back" value="${editing?escapeAttr(editing.backMod||''):''}">
          </div>
          <div class="field">
            <label>Equipment needed (tap all that apply)</label>
            <div class="chip-grid" id="f-equip-grid">
              ${EQUIPMENT_OPTIONS.map(eq=>`<button type="button" class="chip teal ${exerciseFormEquipment.includes(eq)?'on':''}" data-eq="${escapeAttr(eq)}">${eq}</button>`).join('')}
            </div>
          </div>
          <button type="button" class="btn btn-primary" id="saveExBtn" style="margin-top:8px;">${editing?'Update Exercise':'Add to Library'}</button>
          <button type="button" class="btn btn-ghost" id="cancelEditBtn" style="margin-top:8px;">Cancel</button>
        </div>
      ` : ''}

      <div class="lib-search-wrap">
        <input type="search" id="libSearchInput" class="builder-search-input" placeholder="Search exercises or equipment..." value="${escapeAttr(librarySearch)}">
      </div>

      <div class="builder-filter-chips" id="libCatChips">
        ${['all', ...CATEGORIES].map(c => {
          const cnt = c === 'all' ? exercises.length : exercises.filter(e => e.category === c).length;
          return `<button type="button" class="builder-filter-chip ${libraryCatFilter===c?'active':''}" data-lcat="${c}">${c==='all'?'All':CAT_LABEL[c]} (${cnt})</button>`;
        }).join('')}
      </div>

      <div id="libList"></div>
    `}
  `;

  // Directory switcher tab listeners
  root.querySelectorAll('.dir-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      libraryTab = tab.dataset.dtab;
      renderLibrary();
    });
  });

  if(libraryTab === 'back'){
    root.querySelectorAll('#backFilterChips .chip').forEach(chip => {
      chip.addEventListener('click', () => {
        backFilter = chip.dataset.bfilter;
        renderLibrary();
      });
    });

    const backListRoot = document.getElementById('backList');
    let filtered = exercises;
    if(backFilter !== 'all'){
      filtered = exercises.filter(e => e.backClass === backFilter);
    }

    if(filtered.length === 0){
      backListRoot.innerHTML = `<div class="empty"><p>No exercises match this back classification filter.</p></div>`;
    }else{
      const classesToRender = backFilter === 'all' ? Object.keys(BACK_CLASSES) : [backFilter];
      backListRoot.innerHTML = classesToRender.map(clsKey => {
        const bInfo = BACK_CLASSES[clsKey];
        const groupExercises = filtered.filter(e => (e.backClass || 'spine-friendly') === clsKey);
        if(groupExercises.length === 0) return '';
        return `
          <div class="back-group-header">
            <span class="tag back-badge" style="border-color:${bInfo.color}; color:${bInfo.color};">
              ${bInfo.label}
            </span>
            <div class="panel-sub" style="margin-top:4px;">${bInfo.desc}</div>
          </div>
          ${groupExercises.map(e => `
            <div class="ex-card back-ex-card">
              <div class="ex-illustration">${buildFigureSVG(patternForExercise(e), 'small mini')}</div>
              <div class="ex-body">
                <div class="ex-name">${escapeHtml(e.name)}</div>
                <div class="ex-meta">
                  <span class="tag cat-tag">${CAT_LABEL[e.category]||'Exercise'}</span>
                  ${(e.equipment||[]).map(eq=>`<span class="tag gear">${escapeHtml(eq)}</span>`).join('')}
                </div>
                <div class="back-mod-box">
                  <strong>Spine Cue:</strong>
                  ${escapeHtml(e.backMod || 'Maintain neutral spine alignment throughout the set.')}
                </div>
              </div>
              <div class="ex-actions">
                <button type="button" class="icon-btn icon-btn-add" data-add="${e.id}" title="Add to today">+</button>
              </div>
            </div>
          `).join('')}
        `;
      }).join('');
    }

    backListRoot.querySelectorAll('[data-add]').forEach(el => el.addEventListener('click', () => addToSession(el.dataset.add)));
    return;
  }

  // All Exercises view handlers
  const toggleFormBtn = document.getElementById('toggleLibFormBtn');
  if(toggleFormBtn){
    toggleFormBtn.addEventListener('click', () => {
      if(showForm){
        libraryFormOpen = false;
        editingExerciseId = null;
        exerciseFormEquipment = [];
      } else {
        libraryFormOpen = true;
        editingExerciseId = null;
        exerciseFormEquipment = [];
      }
      renderLibrary();
    });
  }

  root.querySelectorAll('#f-equip-grid .chip').forEach(chip=>{
    chip.addEventListener('click', ()=>{
      const eq = chip.dataset.eq;
      const idx = exerciseFormEquipment.indexOf(eq);
      if(idx>-1) exerciseFormEquipment.splice(idx,1); else exerciseFormEquipment.push(eq);
      chip.classList.toggle('on');
    });
  });

  const bindLibListEvents = () => {
    const listRoot = document.getElementById('libList');
    if(!listRoot) return;
    listRoot.querySelectorAll('[data-add]').forEach(el=>el.addEventListener('click', ()=>addToSession(el.dataset.add)));
    listRoot.querySelectorAll('[data-edit]').forEach(el=>el.addEventListener('click', ()=>{
      editingExerciseId = el.dataset.edit;
      libraryFormOpen = true;
      const ex = exercises.find(e=>e.id===editingExerciseId);
      exerciseFormEquipment = ex ? [...ex.equipment] : [];
      renderLibrary();
      window.scrollTo(0,0);
    }));
    listRoot.querySelectorAll('[data-del]').forEach(el=>el.addEventListener('click', ()=>deleteExercise(el.dataset.del)));
  };

  const refreshLibList = () => {
    const listRoot = document.getElementById('libList');
    if(!listRoot) return;
    listRoot.innerHTML = renderLibraryCardsHTML(getFilteredLibraryExercises());
    bindLibListEvents();
  };

  refreshLibList();

  const searchInput = document.getElementById('libSearchInput');
  if(searchInput){
    searchInput.addEventListener('input', (e) => {
      librarySearch = e.target.value;
      refreshLibList();
    });
  }

  root.querySelectorAll('#libCatChips .builder-filter-chip').forEach(chip => {
    chip.addEventListener('click', () => {
      libraryCatFilter = chip.dataset.lcat;
      root.querySelectorAll('#libCatChips .builder-filter-chip').forEach(c => c.classList.toggle('active', c === chip));
      refreshLibList();
    });
  });

  const saveExBtn = document.getElementById('saveExBtn');
  if(saveExBtn) saveExBtn.addEventListener('click', saveExerciseForm);
  const cancelBtn = document.getElementById('cancelEditBtn');
  if(cancelBtn) cancelBtn.addEventListener('click', ()=>{ editingExerciseId=null; libraryFormOpen=false; exerciseFormEquipment=[]; renderLibrary(); });
}

async function saveExerciseForm(){
  const name = document.getElementById('f-name').value.trim();
  const category = document.getElementById('f-cat').value;
  const duration = parseInt(document.getElementById('f-dur').value) || 5;
  const setsReps = document.getElementById('f-sr').value.trim();
  const pattern = document.getElementById('f-pattern').value;
  const backClass = document.getElementById('f-backClass').value;
  const backMod = document.getElementById('f-backMod').value.trim();
  const equipment = [...exerciseFormEquipment];
  if(!name){ showToast('Give it a name first'); return; }

  if(editingExerciseId){
    const ex = exercises.find(e=>e.id===editingExerciseId);
    if(ex){
      ex.name = name;
      ex.category = category;
      ex.duration = duration;
      ex.setsReps = setsReps;
      ex.pattern = pattern;
      ex.backClass = backClass;
      ex.backMod = backMod;
      ex.equipment = equipment;
      showToast('Updated "'+name+'"');
    }
    editingExerciseId = null;
  }else{
    exercises.push({
      id: uid(),
      name,
      category,
      duration,
      setsReps,
      pattern,
      backClass,
      backMod,
      equipment
    });
    showToast('Added "'+name+'" to library');
  }
  await saveExercises();
  libraryFormOpen = false;
  exerciseFormEquipment = [];
  renderLibrary();
}

async function deleteExercise(id){
  const ok = await showConfirmModal('Remove Exercise', 'Remove this exercise from your library?', 'Remove', true);
  if(!ok) return;
  exercises = exercises.filter(e=>e.id!==id);
  await saveExercises();
  renderLibrary();
}

/* ---------------- Render: Profiles ---------------- */
function renderProfiles(){
  const root = document.getElementById('view-profiles');
  const editing = editingProfileId ? profiles.find(p=>p.id===editingProfileId) : null;

  let html = `<div class="eyebrow" style="margin-bottom:12px;">Saved Profiles</div>`;

  if(!profileFormOpen){
    if(profiles.length===0){
      html += `<div class="empty"><div class="glyph">&#9881;</div><p>No profiles yet.<br>Save today's workout as a profile or create one below.</p></div>`;
    }else{
      html += profiles.map(p=>{
        const catText = (p.categories&&p.categories.length) ? p.categories.map(c=>CAT_LABEL[c]).join(', ') : 'All focuses';
        const exCount = p.mode==='fixed' ? (p.exerciseIds||[]).length + ' exercises' : 'Random selection';
        const circuitText = p.circuit ? ` · Circuit (${p.circuitRounds || 3} Rnds)` : '';
        const intBadge = p.intensity === 'steady' ? 'Steady' : p.intensity === 'hiit' ? 'HIIT' : 'Balanced';
        return `
        <div class="profile-card">
          <div class="profile-top">
            <div class="profile-name">${escapeHtml(p.name)}</div>
            <div class="mode-badge ${p.mode}">${p.mode==='fixed'?'Fixed':'Random'}</div>
          </div>
          <div class="profile-sub">${p.targetMinutes} min · ${intBadge} · ${catText} · ${exCount}${circuitText}</div>
          ${p.note?`<div class="panel-sub">${escapeHtml(p.note)}</div>`:''}
          <div class="profile-actions">
            <button class="btn btn-primary btn-sm" data-run="${p.id}">Start</button>
            <button class="btn btn-ghost btn-sm" data-editp="${p.id}">Edit</button>
            <button class="btn btn-danger btn-sm" data-delp="${p.id}">Delete</button>
          </div>
        </div>`;
      }).join('');
    }
    html += `<button class="btn btn-primary" id="newProfileBtn" style="margin-top:12px;">+ New Profile</button>`;
  }else{
    const fixedDisplay = profileFormMode==='fixed' ? 'block' : 'none';
    html += `
    <div class="panel">
      <div class="eyebrow">${editing?'Edit Profile':'New Profile'}</div>
      <div class="field" style="margin-top:12px;">
        <label>Name</label>
        <input type="text" id="pf-name" placeholder="e.g. Morning Circuit" value="${escapeAttr(profileFormName)}">
      </div>
      <div class="field">
        <label>Mode</label>
        <div class="chip-grid">
          <div class="chip ${profileFormMode==='random'?'on':''}" id="pf-mode-random">Random Each Time</div>
          <div class="chip ${profileFormMode==='fixed'?'on':''}" id="pf-mode-fixed">Fixed List</div>
        </div>
      </div>
      <div class="field-row">
        <div class="field">
          <label>Target Time (min)</label>
          <input type="number" id="pf-target" min="5" max="45" value="${profileFormTargetMinutes}">
        </div>
        <div class="field">
          <label>Exercises</label>
          <input type="number" id="pf-count" min="2" max="15" value="${profileFormCount}">
        </div>
      </div>
      <div class="field">
        <label>Intensity</label>
        <div class="chip-grid" id="pf-intensity-grid">
          <div class="chip ${profileFormIntensity==='steady'?'on':''}" data-pintensity="steady">Steady</div>
          <div class="chip ${profileFormIntensity==='balanced'?'on':''}" data-pintensity="balanced">Balanced</div>
          <div class="chip ${profileFormIntensity==='hiit'?'on':''}" data-pintensity="hiit">HIIT</div>
        </div>
      </div>
      <div class="field">
        <label class="toggle-label">
          <input type="checkbox" id="pf-circuit" ${profileFormCircuit?'checked':''}>
          <span>Circuit Mode</span>
        </label>
        <div class="circuit-rounds-selector" id="pf-rounds-wrap" style="${profileFormCircuit?'':'display:none;'} margin-top:10px; padding-top:10px;">
          ${[1, 2, 3].map(r => `<button type="button" class="round-chip ${profileFormCircuitRounds===r?'active':''}" data-pfrounds="${r}">${r} ${r===1?'Round':'Rounds'}</button>`).join('')}
        </div>
      </div>

      <div class="field" id="pf-fixed-wrap" style="display:${fixedDisplay}; margin-top:14px;">
        <label>Pick Exercises <span id="pf-fixed-total" style="color:var(--accent);"></span></label>
        ${CATEGORIES.map(cat=>{
          const items = exercises.filter(e=>e.category===cat);
          if(items.length===0) return '';
          return `<div class="cat-group-title" style="font-size:14px; margin:14px 0 6px;">${CAT_LABEL[cat]}</div>` +
            items.map(e=>`
              <div class="pick-row">
                <input type="checkbox" data-pickex="${e.id}" ${profileFormExerciseIds.includes(e.id)?'checked':''}>
                <div class="pick-name">${escapeHtml(e.name)}</div>
                <div class="pick-dur">${e.duration} min</div>
              </div>
            `).join('');
        }).join('')}
      </div>
      <button class="btn btn-primary" id="saveProfileFormBtn" style="margin-top:16px;">${editing?'Update Profile':'Save Profile'}</button>
      <button class="btn btn-ghost" id="cancelProfileFormBtn">Cancel</button>
    </div>
    `;
  }

  root.innerHTML = html;

  if(!profileFormOpen){
    const newBtn = document.getElementById('newProfileBtn');
    if(newBtn) newBtn.addEventListener('click', startNewProfile);
    root.querySelectorAll('[data-run]').forEach(el=>el.addEventListener('click', ()=>runProfile(el.dataset.run)));
    root.querySelectorAll('[data-editp]').forEach(el=>el.addEventListener('click', ()=>startEditProfile(el.dataset.editp)));
    root.querySelectorAll('[data-delp]').forEach(el=>el.addEventListener('click', ()=>deleteProfile(el.dataset.delp)));
  }else{
    const updateFixedTotal = ()=>{
      const total = profileFormExerciseIds.reduce((s,id)=>{ const e=exercises.find(x=>x.id===id); return s+(e?e.duration:0); },0);
      const el = document.getElementById('pf-fixed-total');
      if(el) el.textContent = profileFormExerciseIds.length ? `(${total} min total)` : '';
    };
    updateFixedTotal();

    document.getElementById('pf-name').addEventListener('input', (e)=>{ profileFormName = e.target.value; });
    const pfTarget = document.getElementById('pf-target');
    if(pfTarget) pfTarget.addEventListener('input', (e)=>{ profileFormTargetMinutes = Math.min(MAX_WORKOUT_MINUTES, Math.max(MIN_WORKOUT_MINUTES, parseInt(e.target.value)||20)); });
    const pfCount = document.getElementById('pf-count');
    if(pfCount) pfCount.addEventListener('input', (e)=>{ profileFormCount = parseInt(e.target.value)||6; });
    const pfCircuit = document.getElementById('pf-circuit');
    if(pfCircuit) pfCircuit.addEventListener('change', (e)=>{
      profileFormCircuit = e.target.checked;
      const rw = document.getElementById('pf-rounds-wrap');
      if(rw) rw.style.display = profileFormCircuit ? 'flex' : 'none';
    });
    root.querySelectorAll('#pf-rounds-wrap .round-chip').forEach(chip => {
      chip.addEventListener('click', () => {
        profileFormCircuitRounds = parseInt(chip.dataset.pfrounds, 10);
        root.querySelectorAll('#pf-rounds-wrap .round-chip').forEach(c => c.classList.toggle('active', c === chip));
      });
    });

    root.querySelectorAll('#pf-intensity-grid .chip').forEach(chip => {
      chip.addEventListener('click', () => {
        profileFormIntensity = chip.dataset.pintensity;
        root.querySelectorAll('#pf-intensity-grid .chip').forEach(c => c.classList.toggle('on', c.dataset.pintensity === profileFormIntensity));
      });
    });

    document.getElementById('pf-mode-random').addEventListener('click', ()=>{
      profileFormMode='random';
      document.getElementById('pf-mode-random').classList.add('on');
      document.getElementById('pf-mode-fixed').classList.remove('on');
      document.getElementById('pf-fixed-wrap').style.display='none';
    });
    document.getElementById('pf-mode-fixed').addEventListener('click', ()=>{
      profileFormMode='fixed';
      document.getElementById('pf-mode-fixed').classList.add('on');
      document.getElementById('pf-mode-random').classList.remove('on');
      document.getElementById('pf-fixed-wrap').style.display='block';
    });
    root.querySelectorAll('[data-pickex]').forEach(cb=>{
      cb.addEventListener('change', ()=>{
        const id = cb.dataset.pickex;
        if(cb.checked){ if(!profileFormExerciseIds.includes(id)) profileFormExerciseIds.push(id); }
        else{ profileFormExerciseIds = profileFormExerciseIds.filter(x=>x!==id); }
        updateFixedTotal();
      });
    });
    document.getElementById('saveProfileFormBtn').addEventListener('click', saveProfileForm);
    document.getElementById('cancelProfileFormBtn').addEventListener('click', cancelProfileForm);
  }
}

/* ---------------- Render: History ---------------- */
function exportAppBackup(){
  const payload = {
    version: 1,
    exportedAt: new Date().toISOString(),
    exercises,
    profiles,
    history,
    userEquipment
  };
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `ontrack-backup-${new Date().toISOString().slice(0,10)}.json`;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  showToast('Backup exported');
}

function importAppBackup(file){
  if(!file) return;
  const reader = new FileReader();
  reader.onload = async (ev) => {
    try {
      const data = JSON.parse(ev.target.result);
      if(!data || typeof data !== 'object') throw new Error('Invalid file');
      if(Array.isArray(data.exercises)) { exercises = data.exercises; await saveExercises(); }
      if(Array.isArray(data.profiles)) { profiles = data.profiles; await saveProfiles(); }
      if(Array.isArray(data.history)) { history = data.history; await saveHistory(); }
      if(Array.isArray(data.userEquipment)) { userEquipment = data.userEquipment; await saveUserEquipment(); }
      renderToday(); renderLibrary(); renderProfiles(); renderHistory();
      showToast('Backup restored!');
    } catch(err) {
      showToast('Could not read backup file');
    }
  };
  reader.readAsText(file);
}

function repeatHistorySession(id){
  const h = history.find(x => x.id === id);
  if(!h) return;
  const coreNames = [];
  const seen = new Set();
  (h.exercises || []).forEach(item => {
    if(item.isWarmup || item.isCooldown || item.isDrinksBreak) return;
    if(item.name && item.name.startsWith('Warm-Up:') || item.name && item.name.startsWith('Warm-Down:') || item.name === 'Drinks Break & Catch Breath') return;
    const key = item.baseId || item.name;
    if(h.circuit && seen.has(key)) return;
    seen.add(key);
    const found = (item.baseId && exercises.find(e => e.id === item.baseId)) || exercises.find(e => e.name === item.name);
    if(found) coreNames.push(found);
  });
  if(coreNames.length === 0){
    showToast('Matching exercises no longer in library');
    return;
  }
  session.targetMinutes = h.targetMinutes || 20;
  session.intensity = h.intensity || 'balanced';
  session.circuit = !!h.circuit;
  session.circuitRounds = Math.min(3, Math.max(1, h.circuitRounds || 2));
  session.targetCount = coreNames.length;
  const full = [];
  if(session.warmup) full.push(makeWarmupItem(session.warmupSeconds));
  full.push(...buildCoreSessionItems(coreNames, session));
  if(session.cooldown) full.push(makeCooldownItem(session.cooldownSeconds));
  session.items = full;
  saveSession();
  renderToday();
  setView('today');
  showToast('Workout loaded into Today');
}

function renderHistory(){
  const root = document.getElementById('view-history');
  const totalSessions = history.length;
  const totalMins = history.reduce((s, h) => s + (h.actualMinutes || 0), 0);
  const weekAgo = Date.now() - 7 * 24 * 60 * 60 * 1000;
  const thisWeek = history.filter(h => new Date(h.date).getTime() >= weekAgo).length;

  const statsAndBackup = `
    <div class="hist-stats-grid">
      <div class="hist-stat-card">
        <div class="hist-stat-val">${totalSessions}</div>
        <div class="hist-stat-lbl">Workouts</div>
      </div>
      <div class="hist-stat-card">
        <div class="hist-stat-val">${totalMins}</div>
        <div class="hist-stat-lbl">Total Min</div>
      </div>
      <div class="hist-stat-card">
        <div class="hist-stat-val">${thisWeek}</div>
        <div class="hist-stat-lbl">This Week</div>
      </div>
    </div>
    <div class="hist-backup-row">
      <button type="button" class="btn btn-ghost btn-sm" id="exportBackupBtn" style="gap:6px;">${UI_ICONS.exportIcon}<span>Export Data</span></button>
      <button type="button" class="btn btn-ghost btn-sm" id="importBackupBtn" style="gap:6px;">${UI_ICONS.importIcon}<span>Restore Data</span></button>
      <input type="file" id="importBackupInput" accept="application/json" style="display:none;">
    </div>
  `;

  if(history.length===0){
    root.innerHTML = statsAndBackup + `<div class="empty"><div class="glyph">&#9202;</div><p>No sessions logged yet.<br>Finish a workout to see your history here.</p></div>`;
  } else {
    root.innerHTML = statsAndBackup + history.map(h=>{
      const d = new Date(h.date);
      const dateStr = d.toLocaleDateString(undefined, {weekday:'short', month:'short', day:'numeric'});
      const timeStr = d.toLocaleTimeString(undefined, {hour:'numeric', minute:'2-digit'});
      const circuitTag = h.circuit ? ' · CIRCUIT' : '';
      const intBadge = h.intensity === 'steady' ? ' · STEADY' : h.intensity === 'hiit' ? ' · HIIT' : ' · BALANCED';
      return `
      <div class="hist-card">
        <div class="hist-head" data-toggle-hist="${h.id}">
          <div>
            <div class="hist-date">${dateStr}</div>
            <div class="hist-sub">${timeStr} &middot; ${h.actualMinutes} MIN &middot; ${h.completedCount}/${h.totalCount} DONE${intBadge}${circuitTag}</div>
          </div>
          <div style="display:flex; gap:6px; align-items:center;">
            <button type="button" class="icon-btn" data-delhist="${h.id}" title="Delete">&#10005;</button>
            <div class="icon-btn" style="border:none;">&#9662;</div>
          </div>
        </div>
        <div class="hist-body" id="hb-${h.id}">
          ${h.exercises.map(e=>`
            <div class="hist-ex ${e.done?'was-done':''}">
              <span>${e.done?'&#10003; ':''}${escapeHtml(e.name)}</span>
              <span>${e.duration} min</span>
            </div>
          `).join('')}
          <button type="button" class="hist-repeat-btn" data-repeat="${h.id}">${UI_ICONS.swap}<span>Load &amp; Repeat Workout</span></button>
        </div>
      </div>`;
    }).join('');
  }

  const expBtn = document.getElementById('exportBackupBtn');
  if(expBtn) expBtn.addEventListener('click', exportAppBackup);
  const impBtn = document.getElementById('importBackupBtn');
  const impInput = document.getElementById('importBackupInput');
  if(impBtn && impInput){
    impBtn.addEventListener('click', () => impInput.click());
    impInput.addEventListener('change', (e) => {
      if(e.target.files && e.target.files[0]) importAppBackup(e.target.files[0]);
      e.target.value = '';
    });
  }

  root.querySelectorAll('[data-toggle-hist]').forEach(el=>{
    el.addEventListener('click', ()=>{
      document.getElementById('hb-'+el.dataset.toggleHist).classList.toggle('open');
    });
  });
  root.querySelectorAll('[data-delhist]').forEach(el=>{
    el.addEventListener('click', (ev)=>{
      ev.stopPropagation();
      deleteHistoryEntry(el.dataset.delhist);
    });
  });
  root.querySelectorAll('[data-repeat]').forEach(el=>{
    el.addEventListener('click', (ev)=>{
      ev.stopPropagation();
      repeatHistorySession(el.dataset.repeat);
    });
  });
}
async function deleteHistoryEntry(id){
  const ok = await showConfirmModal('Delete Log Entry', 'Delete this logged workout session?', 'Delete', true);
  if(!ok) return;
  history = history.filter(h=>h.id!==id);
  await saveHistory();
  renderHistory();
}

/* ---------------- Workout Player (Wall-Clock Timer + Voice + Swap + Preview) ---------------- */
const PREP_SECONDS = 5;
let player = {
  active: false,
  index: 0,
  phase: 'idle',
  remaining: 0,
  totalPhaseSec: 0,
  endMs: 0,
  paused: false,
  pausedRemainingMs: 0,
  timerId: null,
  rafId: null,
  selectedStretchKey: COOLDOWN_STRETCHES[0].key,
  visitedStretches: new Set(),
  lastSpokenSec: null
};
let lastIllustrationKey = '';

function fmtClock(totalSeconds){
  const m = Math.floor(totalSeconds/60), s = totalSeconds%60;
  return m + ':' + String(s).padStart(2,'0');
}

function startWorkout(){
  if(session.items.length===0){ showToast('Generate a session first'); return; }
  session.items.forEach(e=> e.done=false);
  saveSession();
  player.active = true;
  player.index = 0;
  player.paused = false;
  player.pausedRemainingMs = 0;
  player.selectedStretchKey = COOLDOWN_STRETCHES[0].key;
  player.visitedStretches = new Set([COOLDOWN_STRETCHES[0].key]);
  player.lastSpokenSec = null;
  lastIllustrationKey = '';
  syncAudioButtonsUI();
  requestScreenWakeLock();
  playBeep(880, 0.15);
  document.getElementById('playerOverlay').classList.add('show');
  beginPrep();
}

function closePlayerOverlay(){
  clearInterval(player.timerId);
  player.timerId = null;
  stopRingLoop();
  try{ window.speechSynthesis.cancel(); }catch(e){}
  releaseScreenWakeLock();
  player.active = false;
  const overlay = document.getElementById('playerOverlay');
  if(overlay){
    overlay.classList.remove('show', 'is-rest', 'is-drinks');
  }
  const ill = document.getElementById('pIllustration');
  if(ill) ill.classList.remove('rest-mode');
  saveSession();
  renderToday();
}

async function endWorkoutEarly(){
  const ok = await showConfirmModal('End Workout', 'End this workout session now?', 'End Workout', true);
  if(!ok) return;
  closePlayerOverlay();
}

async function finishAndClosePlayer(){
  closePlayerOverlay();
  await finishSession();
}

function updateRingProgress(){
  const ringFg = document.getElementById('pTimerRingFg');
  if(!ringFg || player.phase === 'done') return;
  const totalMs = Math.max(1000, (player.totalPhaseSec || 1) * 1000);
  const msLeft = player.paused
    ? Math.max(0, player.pausedRemainingMs)
    : Math.max(0, player.endMs - Date.now());
  const frac = Math.max(0, Math.min(1, msLeft / totalMs));
  ringFg.style.strokeDasharray = String(RING_CIRCUMFERENCE.toFixed(2));
  ringFg.style.strokeDashoffset = String((RING_CIRCUMFERENCE * (1 - frac)).toFixed(2));
}

function stopRingLoop(){
  if(player.rafId && typeof cancelAnimationFrame === 'function'){
    cancelAnimationFrame(player.rafId);
  }
  player.rafId = null;
}

function startRingLoop(){
  stopRingLoop();
  if(typeof requestAnimationFrame !== 'function') return;
  const step = () => {
    if(!player.active || player.paused || player.phase === 'done') return;
    updateRingProgress();
    player.rafId = requestAnimationFrame(step);
  };
  player.rafId = requestAnimationFrame(step);
}

function startCountdownLoop(){
  clearInterval(player.timerId);
  player.timerId = setInterval(playerTick, 200);
  startRingLoop();
}

function beginPrep(){
  if(!player.active) return;
  const ex = session.items[player.index];
  player.lastSpokenSec = null;

  if(ex.isDrinksBreak){
    const dur = ex.workSeconds || 45;
    player.phase = 'work';
    player.totalPhaseSec = dur;
    player.remaining = dur;
    player.endMs = Date.now() + dur * 1000;
    speak(`Drinks break, Round ${ex.roundJustCompleted} complete. Take a sip of water.`);
    renderPlayerState();
    updatePlayerClock();
    startCountdownLoop();
    return;
  }

  const prepSec = player.index === 0 ? PREP_SECONDS : (ex.restSeconds || PREP_SECONDS);
  player.phase = 'prep';
  player.totalPhaseSec = prepSec;
  player.remaining = prepSec;
  player.endMs = Date.now() + prepSec * 1000;

  if(ex.isCircuit && ex.exerciseIndex === 0 && ex.round > 1){
    speak(`Round ${ex.round}. First up, ${ex.name}`);
  } else if(player.index === 0){
    speak(`First up, ${ex.name}`);
  } else {
    speak(`Rest. Next up, ${ex.name}`);
  }

  renderPlayerState();
  updatePlayerClock();
  startCountdownLoop();
}

function beginWork(){
  if(!player.active) return;
  const ex = session.items[player.index];
  const dur = ex.workSeconds || (Math.max(ex.duration, 1) * 60);
  player.phase = 'work';
  player.totalPhaseSec = dur;
  player.remaining = dur;
  player.endMs = Date.now() + dur * 1000;
  player.lastSpokenSec = null;

  if(ex.isCooldown){
    player.visitedStretches = new Set([player.selectedStretchKey]);
    speak('Warm-down stretch. Pick 4 to 6 full-body stretches, holding each for 20 to 30 seconds.');
  }

  renderPlayerState();
  updatePlayerClock();
  startCountdownLoop();
}

function playerTick(){
  if(!player.active || player.paused) return;
  const secLeft = Math.max(0, Math.ceil((player.endMs - Date.now()) / 1000));
  if(secLeft === player.remaining) return;

  player.remaining = secLeft;
  updatePlayerClock();

  const ex = session.items[player.index];
  if(!ex) return;

  if(player.phase === 'prep'){
    if(secLeft === 0){
      speak('Go');
      playBeep(1100, 0.25, 'triangle');
      vibrateDevice([200]);
      beginWork();
      return;
    }
    if(secLeft === 10 && player.totalPhaseSec >= 20){
      speak('Ten seconds');
      playBeep(900, 0.14);
      vibrateDevice([70]);
    } else if(secLeft <= 3 && secLeft >= 1){
      speak(String(secLeft));
      playBeep(750, 0.12);
      vibrateDevice([60]);
    }
    return;
  }

  // Work / Drinks Break / Cooldown phase
  if(secLeft === 0){
    playBeep(1150, 0.3, 'triangle');
    vibrateDevice([250, 80, 250]);
    finishCurrentExercise();
    return;
  }

  const totalWork = player.totalPhaseSec || ex.workSeconds || 30;
  if(ex.isDrinksBreak){
    if(secLeft === 10){
      speak(`Ten seconds, get ready for Round ${ex.nextRound}`);
      playBeep(920, 0.18);
      vibrateDevice([100, 50, 100]);
    } else if(secLeft <= 3){
      speak(String(secLeft));
      playBeep(800, 0.12);
      vibrateDevice([60]);
    }
  } else if(ex.isCooldown){
    const elapsed = totalWork - secLeft;
    if(secLeft === 10){
      speak('Ten seconds');
      playBeep(880, 0.14);
    } else if(secLeft <= 3){
      speak(String(secLeft));
      playBeep(780, 0.11);
    } else if(elapsed > 0 && elapsed % 25 === 0 && secLeft >= 18){
      playBeep(660, 0.12, 'sine');
      speak('Switch stretch whenever you are ready');
    }
  } else {
    const halfway = Math.floor(totalWork / 2);
    const isUnilateral = /\/side|each way/i.test(ex.setsReps || '');
    if(totalWork >= 20 && secLeft === halfway){
      speak(isUnilateral ? 'Halfway, switch sides' : 'Halfway through');
      playBeep(880, 0.14, 'sine');
      vibrateDevice([90, 50, 90]);
    } else if(secLeft === 30 && totalWork >= 45 && halfway !== 30){
      speak('Thirty seconds left');
      playBeep(880, 0.18);
      vibrateDevice([100, 50, 100]);
    } else if(secLeft === 10 && totalWork >= 15){
      speak('Ten seconds');
      playBeep(920, 0.16);
      vibrateDevice([90]);
    } else if(secLeft <= 3){
      speak(String(secLeft));
      playBeep(800, 0.12);
      vibrateDevice([60]);
    }
  }
}

function finishCurrentExercise(){
  clearInterval(player.timerId);
  stopRingLoop();
  session.items[player.index].done = true;
  saveSession();
  if(player.index < session.items.length - 1){
    player.index++;
    beginPrep();
  }else{
    completeWorkout();
  }
}

function skipExercise(){
  clearInterval(player.timerId);
  stopRingLoop();
  if(player.index < session.items.length - 1){
    player.index++;
    beginPrep();
  }else{
    completeWorkout();
  }
}

function swapInPlayer(){
  if(!player.active) return;
  const current = session.items[player.index];
  if(!current || current.isDrinksBreak || current.isCooldown) return;

  const swapped = swapExercise(player.index, false);
  if(!swapped) return;

  const updated = session.items[player.index];
  lastIllustrationKey = '';
  player.paused = false;
  showToast('Switched to ' + updated.name);
  speak('Switched to ' + updated.name);

  if(player.phase === 'prep'){
    const prepSec = player.index === 0 ? PREP_SECONDS : (updated.restSeconds || PREP_SECONDS);
    player.totalPhaseSec = prepSec;
    player.remaining = prepSec;
    player.endMs = Date.now() + prepSec * 1000;
  } else {
    const dur = updated.workSeconds || (Math.max(updated.duration, 1) * 60);
    player.totalPhaseSec = dur;
    player.remaining = dur;
    player.endMs = Date.now() + dur * 1000;
  }
  renderPlayerState();
  updatePlayerClock();
  startCountdownLoop();
}

function togglePause(){
  if(!player.active || player.phase === 'done') return;
  player.paused = !player.paused;
  if(player.paused){
    player.pausedRemainingMs = Math.max(0, player.endMs - Date.now());
    stopRingLoop();
    try{ window.speechSynthesis.cancel(); }catch(e){}
  } else {
    player.endMs = Date.now() + (player.pausedRemainingMs || (player.remaining * 1000));
    startRingLoop();
    if(player.phase === 'prep') speak('Resuming');
  }
  renderPlayerState();
}

function completeWorkout(){
  player.phase = 'done';
  clearInterval(player.timerId);
  player.timerId = null;
  stopRingLoop();
  releaseScreenWakeLock();
  speak('Workout complete. Well done.');
  playBeep(1200, 0.4, 'sine');
  vibrateDevice([150, 80, 150, 80, 300]);
  renderPlayerState();
}

const RING_CIRCUMFERENCE = 2 * Math.PI * 74;

function updatePlayerClock(){
  const timerLabel = document.getElementById('pTimerLabel');
  const ringSub = document.getElementById('pTimerSub');
  if(!timerLabel || player.phase === 'done') return;
  const ex = session.items[player.index];
  if(!ex) return;
  if(player.phase === 'prep'){
    timerLabel.className = 'player-timer prep';
    timerLabel.textContent = player.remaining > 0 ? player.remaining : 'GO';
    if(ringSub) ringSub.textContent = player.index === 0 ? 'get ready' : 'rest';
  } else if(ex.isDrinksBreak){
    timerLabel.className = 'player-timer prep';
    timerLabel.textContent = fmtClock(player.remaining);
    if(ringSub) ringSub.textContent = 'hydrate';
  } else {
    timerLabel.className = 'player-timer work';
    timerLabel.textContent = fmtClock(player.remaining);
    if(ringSub) ringSub.textContent = ex.isCooldown ? 'stretch' : `${player.totalPhaseSec || ex.workSeconds || 30}s set`;
  }
  updateRingProgress();
}

function buildPrepPreviewHTML(targetEx){
  if(!targetEx) return '';
  return `
    <div class="prep-preview-card">
      <div class="prep-preview-fig">${buildFigureSVG(patternForExercise(targetEx), 'mini')}</div>
      <div class="prep-preview-info">
        <div class="prep-preview-name"><span class="next-prefix">NEXT:</span> ${escapeHtml(targetEx.name)}</div>
      </div>
    </div>
  `;
}

function renderPlayerState(){
  const ex = session.items[player.index];
  const overlay = document.getElementById('playerOverlay');
  const illustrationEl = document.getElementById('pIllustration');
  const stepLabel = document.getElementById('pStepLabel');
  const phaseLabel = document.getElementById('pPhaseLabel');
  const nameLabel = document.getElementById('pNameLabel');
  const timerLabel = document.getElementById('pTimerLabel');
  const timerRing = document.getElementById('pTimerRing');
  const srLabel = document.getElementById('pSetsRepsLabel');
  const nextLabel = document.getElementById('pNextLabel');
  const stretchHost = document.getElementById('pStretchHost');
  const prepPreview = document.getElementById('pPrepPreview');
  const cueBox = document.getElementById('pCueBox');
  const bottom = document.getElementById('pBottomControls');

  syncAudioButtonsUI();

  if(player.phase === 'done'){
    const completed = session.items.filter(e=>e.done).length;
    if(overlay) overlay.classList.remove('is-rest', 'is-drinks');
    if(illustrationEl) illustrationEl.classList.remove('rest-mode');
    stepLabel.textContent = 'WORKOUT COMPLETE';
    phaseLabel.textContent = '';
    phaseLabel.className = 'player-phase done';
    nameLabel.textContent = '';
    illustrationEl.innerHTML = '';
    if(stretchHost) stretchHost.innerHTML = '';
    if(prepPreview) prepPreview.innerHTML = '';
    if(cueBox) cueBox.innerHTML = '';
    if(timerRing){ timerRing.classList.remove('rest-mode'); timerRing.style.display = 'none'; }
    timerLabel.textContent = '';
    srLabel.className = 'player-setsreps';
    srLabel.textContent = '';
    nextLabel.style.display = 'none';
    bottom.innerHTML = `
      <div class="player-done-summary">
        <div class="big">${completed} / ${session.items.length}</div>
        <div class="lbl">EXERCISES COMPLETED</div>
      </div>
      <button type="button" class="btn btn-start-pill" id="pFinishBtn">Finish &amp; Log Session</button>
      <button type="button" class="btn btn-ghost" id="pCloseBtn" style="margin-top:10px;">Close</button>
    `;
    document.getElementById('pFinishBtn').addEventListener('click', finishAndClosePlayer);
    document.getElementById('pCloseBtn').addEventListener('click', closePlayerOverlay);
    return;
  }

  const isPrepRest = player.phase === 'prep';
  const isRestStyle = isPrepRest || !!ex.isDrinksBreak;
  if(overlay){
    overlay.classList.toggle('is-rest', isPrepRest);
    overlay.classList.toggle('is-drinks', !!ex.isDrinksBreak);
  }
  if(illustrationEl){
    illustrationEl.classList.toggle('rest-mode', isPrepRest);
  }
  if(timerRing){
    timerRing.style.display = '';
    timerRing.classList.toggle('rest-mode', isRestStyle);
  }
  if(nextLabel) nextLabel.style.display = '';

  if(ex.isDrinksBreak){
    stepLabel.textContent = `DRINKS BREAK · ROUND ${ex.roundJustCompleted} COMPLETE`;
    phaseLabel.className = 'player-phase break';
    phaseLabel.textContent = 'Hydrate & Recover';
    nameLabel.textContent = 'Drinks Break';
    srLabel.className = 'player-setsreps rest-cue';
    srLabel.textContent = `Take a sip of water`;
    illustrationEl.innerHTML = `
      <div style="display:flex; align-items:center; justify-content:center; height:100%;">${UI_ICONS.dropletHero}</div>
    `;
    if(stretchHost) stretchHost.innerHTML = '';
    if(cueBox) cueBox.innerHTML = '';
    const afterDrinks = session.items[player.index + 1];
    if(prepPreview) prepPreview.innerHTML = buildPrepPreviewHTML(afterDrinks);
    if(nextLabel) nextLabel.style.display = 'none';
    lastIllustrationKey = '';
  } else if(isPrepRest){
    // Dedicated REST PERIOD view with calm breathing stick figure + clean NEXT: preview
    stepLabel.textContent = ex.isCircuit
      ? `ROUND ${ex.round} OF ${ex.totalRounds} · MOVE ${(ex.exerciseIndex || 0) + 1} OF ${ex.exerciseTotal || session.targetCount}`
      : `MOVE ${player.index + 1} OF ${session.items.length}`;
    phaseLabel.className = 'player-phase prep';
    phaseLabel.textContent = player.index === 0 ? 'GET READY' : 'REST PERIOD';
    nameLabel.textContent = player.index === 0 ? 'Get Ready' : 'Rest & Recover';
    srLabel.className = 'player-setsreps rest-cue';
    srLabel.textContent = '';
    if(stretchHost) stretchHost.innerHTML = '';
    if(cueBox) cueBox.innerHTML = '';
    if(prepPreview){
      prepPreview.innerHTML = buildPrepPreviewHTML(ex);
    }
    if(nextLabel) nextLabel.style.display = 'none';

    const illKey = `${player.index}-prep`;
    if(illKey !== lastIllustrationKey){
      illustrationEl.innerHTML = buildRestSVG('small');
      lastIllustrationKey = illKey;
    }
  } else if(ex.isCooldown){
    // Interactive 6-box Full-Body Warm-Down Stretch Grid (4-6 stretches, ~20-30s implied)
    const activeStretch = COOLDOWN_STRETCHES.find(s => s.key === player.selectedStretchKey) || COOLDOWN_STRETCHES[0];
    stepLabel.textContent = `WARM-DOWN · FULL-BODY STRETCH`;
    phaseLabel.className = 'player-phase cooldown';
    phaseLabel.textContent = 'Hold ~20–30s Each';
    nameLabel.textContent = activeStretch.name;
    srLabel.className = 'player-setsreps';
    srLabel.textContent = activeStretch.cue;
    if(prepPreview) prepPreview.innerHTML = '';
    if(cueBox) cueBox.innerHTML = '';

    const illKey = `${player.index}-cooldown-${activeStretch.key}`;
    if(illKey !== lastIllustrationKey){
      illustrationEl.innerHTML = buildFigureSVG(activeStretch.pattern, 'small');
      lastIllustrationKey = illKey;
    }

    if(stretchHost){
      stretchHost.innerHTML = `
        <div class="stretch-prompt-wrap">
          <div class="stretch-prompt-hint">Pick 4–6 full-body stretches (~20–30s each · tap to focus)</div>
          <div class="stretch-prompt-grid">
            ${COOLDOWN_STRETCHES.map(s => {
              const isVisited = player.visitedStretches.has(s.key);
              return `
                <button type="button" class="stretch-prompt-tile ${s.key === activeStretch.key ? 'active' : ''}" data-stretch-key="${s.key}">
                  ${isVisited ? '<span class="stretch-visited-dot" title="Viewed"></span>' : ''}
                  ${buildFigureSVG(s.pattern, 'mini')}
                  <span class="stretch-prompt-name">${escapeHtml(s.name)}</span>
                </button>
              `;
            }).join('')}
          </div>
        </div>
      `;
      stretchHost.querySelectorAll('[data-stretch-key]').forEach(btn => {
        btn.addEventListener('click', () => {
          player.selectedStretchKey = btn.dataset.stretchKey;
          player.visitedStretches.add(btn.dataset.stretchKey);
          renderPlayerState();
        });
      });
    }
  } else {
    if(ex.isCircuit){
      stepLabel.textContent = `ROUND ${ex.round} OF ${ex.totalRounds} · MOVE ${(ex.exerciseIndex || 0) + 1} OF ${ex.exerciseTotal || session.targetCount}`;
      srLabel.textContent = `Round ${ex.round} of ${ex.totalRounds}`;
    } else {
      stepLabel.textContent = `EXERCISE ${player.index+1} OF ${session.items.length}`;
      srLabel.textContent = ex.setsReps || '';
    }
    srLabel.className = 'player-setsreps';
    phaseLabel.className = 'player-phase ' + player.phase;
    phaseLabel.textContent = 'Work';
    nameLabel.textContent = ex.name;
    if(stretchHost) stretchHost.innerHTML = '';
    if(prepPreview) prepPreview.innerHTML = '';

    if(cueBox){
      cueBox.innerHTML = (ex.backClass === 'requires-mod' && ex.backMod)
        ? `<div class="player-cue-box"><strong>Spine Cue:</strong> ${escapeHtml(ex.backMod)}</div>`
        : '';
    }

    const illKey = `${player.index}-work-${patternForExercise(ex)}`;
    if(illKey !== lastIllustrationKey){
      illustrationEl.innerHTML = buildFigureSVG(patternForExercise(ex), 'small');
      lastIllustrationKey = illKey;
    }
  }

  updatePlayerClock();

  const next = session.items[player.index+1];
  if(!isPrepRest && !ex.isDrinksBreak){
    if(next){
      if(next.isDrinksBreak){
        nextLabel.innerHTML = `<span class="next-prefix">Next:</span> ${UI_ICONS.droplet} Drinks Break (${next.workSeconds}s)`;
      } else if(next.isCircuit){
        nextLabel.innerHTML = `<span class="next-prefix">Next:</span> ${escapeHtml(next.name)} (Rnd ${next.round})`;
      } else {
        nextLabel.innerHTML = `<span class="next-prefix">Next:</span> ${escapeHtml(next.name)}`;
      }
    } else {
      nextLabel.innerHTML = '<span class="next-prefix">Final move</span>';
    }
  }

  const canSwap = !ex.isDrinksBreak && !ex.isCooldown;
  bottom.innerHTML = `
    <div class="player-controls">
      <button type="button" class="btn btn-player-pause ${player.paused ? 'is-paused' : ''}" id="pPauseBtn">
        <span class="ctrl-icon">${player.paused ? UI_ICONS.play : UI_ICONS.pause}</span>
        <span>${player.paused ? 'Resume' : 'Pause'}</span>
      </button>
      ${canSwap ? `
        <button type="button" class="btn btn-player-swap" id="pSwapBtn" title="Switch for a different exercise">
          <span class="ctrl-icon">${UI_ICONS.swap}</span>
          <span>Switch</span>
        </button>
      ` : ''}
      <button type="button" class="btn btn-player-skip" id="pSkipBtn">
        <span>Skip</span>
        <span class="ctrl-icon">${UI_ICONS.skip}</span>
      </button>
    </div>
    <button type="button" class="btn btn-danger" id="pEndBtn">End Workout</button>
  `;
  document.getElementById('pPauseBtn').addEventListener('click', togglePause);
  const pSwapBtn = document.getElementById('pSwapBtn');
  if(pSwapBtn) pSwapBtn.addEventListener('click', swapInPlayer);
  document.getElementById('pSkipBtn').addEventListener('click', skipExercise);
  document.getElementById('pEndBtn').addEventListener('click', endWorkoutEarly);
}

/* ---------------- Utils ---------------- */
function escapeHtml(str){
  return String(str).replace(/[&<>"']/g, s=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[s]));
}
function escapeAttr(str){ return escapeHtml(str); }

/* ==========================================================================
   ROUTINE BUILDER MODE
   ========================================================================== */
let builderRoutine = {
  name: '',
  circuit: false,
  circuitRounds: 3,
  intensity: 'balanced',
  activeCategory: 'all',
  searchQuery: '',
  items: []
};

function openBuilder(){
  builderRoutine = {
    name: '',
    circuit: session.circuit || false,
    circuitRounds: session.circuitRounds || 3,
    intensity: session.intensity || 'balanced',
    activeCategory: 'all',
    searchQuery: '',
    items: session.items.filter(i => !i.isWarmup && !i.isCooldown && !i.isDrinksBreak).map(i => ({...i}))
  };
  renderBuilderOverlay();
  const overlay = document.getElementById('builderOverlay');
  if(overlay){
    overlay.classList.add('show');
    overlay.scrollTop = 0;
  }
}

function closeBuilder(){
  const overlay = document.getElementById('builderOverlay');
  if(overlay) overlay.classList.remove('show');
}

function renderBuilderOverlay(){
  const overlay = document.getElementById('builderOverlay');
  if(!overlay) return;

  const totalMoves = builderRoutine.items.length;
  const timing = getTimingForSlot(45, builderRoutine.intensity);
  const totalMins = builderRoutine.circuit 
    ? Math.max(1, Math.round((totalMoves * builderRoutine.circuitRounds * (timing.work + timing.rest)) / 60))
    : Math.max(1, Math.round((totalMoves * (timing.work + timing.rest)) / 60));

  const filteredExercises = exercises.filter(e => {
    const matchesCat = builderRoutine.activeCategory === 'all' || e.category === builderRoutine.activeCategory;
    const matchesSearch = !builderRoutine.searchQuery || e.name.toLowerCase().includes(builderRoutine.searchQuery.toLowerCase()) || (e.equipment||[]).some(eq => eq.toLowerCase().includes(builderRoutine.searchQuery.toLowerCase()));
    return matchesCat && matchesSearch;
  });

  overlay.innerHTML = `
    <!-- Topbar Navigation -->
    <div class="builder-topbar">
      <button type="button" class="builder-back-btn" id="bCloseBtn">
        <span>←</span> Today
      </button>
      <div class="builder-title">Routine Builder</div>
      <button type="button" class="builder-clear-btn" id="bClearBtn">Clear</button>
    </div>

    <!-- Routine Config Shaded Card -->
    <div class="builder-card">
      <input type="text" id="bNameInput" class="builder-input" placeholder="Routine Name (e.g. Morning Full-Body)" value="${escapeAttr(builderRoutine.name)}">

      <div class="circuit-toggle-wrap">
        <span class="circuit-label">Circuit Mode</span>
        <label class="circuit-switch">
          <input type="checkbox" id="bCircuitToggle" ${builderRoutine.circuit ? 'checked' : ''}>
          <span class="circuit-slider-ui"></span>
        </label>
      </div>
      <div class="circuit-rounds-selector" id="bRoundsWrap" style="${builderRoutine.circuit ? '' : 'display:none;'}">
        ${[1, 2, 3].map(r => `<button type="button" class="round-chip ${builderRoutine.circuitRounds===r?'active':''}" data-bcrounds="${r}">${r} ${r===1?'Round':'Rounds'}</button>`).join('')}
      </div>

      <div style="margin-top:14px; padding-top:14px; border-top:1px solid #F1F5F9;">
        <div class="section-title" style="margin:0 0 8px;">Pace &amp; Intensity</div>
        <div class="intensity-stops">
          <button type="button" class="intensity-stop-btn ${builderRoutine.intensity==='steady'?'active':''}" data-bintensity="steady">
            <div class="stop-name">Steady</div>
            <div class="stop-rest">Longer Rest</div>
          </button>
          <button type="button" class="intensity-stop-btn ${builderRoutine.intensity==='balanced'?'active':''}" data-bintensity="balanced">
            <div class="stop-name">Balanced</div>
            <div class="stop-rest">Moderate</div>
          </button>
          <button type="button" class="intensity-stop-btn ${builderRoutine.intensity==='hiit'?'active':''}" data-bintensity="hiit">
            <div class="stop-name">HIIT</div>
            <div class="stop-rest">Max Burn</div>
          </button>
        </div>
      </div>

      <div class="builder-calc-pill">
        ${totalMoves} MOVES · ~${totalMins} MIN ${builderRoutine.circuit ? `(${builderRoutine.circuitRounds} ROUNDS)` : ''} · ${builderRoutine.intensity.toUpperCase()}
      </div>
    </div>

    <!-- Selected Moves List -->
    <div class="section-title">Your Selected Moves (${totalMoves})</div>
    <div class="builder-items-list" id="bSelectedList">
      ${totalMoves > 0 ? builderRoutine.items.map((e, idx) => `
        <div class="builder-item-row">
          <div class="ex-fig-clean">${buildFigureSVG(patternForExercise(e), 'small mini')}</div>
          <div class="builder-item-name">
            <div>${escapeHtml(e.name)}</div>
            <div class="builder-item-sub">${CAT_LABEL[e.category]||'Move'} · ${(e.equipment||[]).join(', ')||'Bodyweight'}</div>
          </div>
          <div class="builder-item-actions">
            <button type="button" class="builder-mini-btn" data-bmoveup="${idx}" title="Move up">▲</button>
            <button type="button" class="builder-mini-btn" data-bmovedown="${idx}" title="Move down">▼</button>
            <button type="button" class="builder-mini-btn del" data-bdel="${idx}" title="Remove">✕</button>
          </div>
        </div>
      `).join('') : `
        <div class="builder-card builder-empty-hint">
          No exercises added yet.<br>Filter and tap <strong>+ Add</strong> below to build your custom routine.
        </div>
      `}
    </div>

    <!-- Bottom Action Controls -->
    ${totalMoves > 0 ? `
      <div style="margin: 16px 0 20px;">
        <button type="button" class="btn-start-pill" id="bStartNowBtn">${UI_ICONS.play}<span>Load &amp; Start Workout</span></button>
        <button type="button" class="btn-ghost-pill" id="bSaveProfileBtn">Save as Profile</button>
      </div>
    ` : ''}

    <!-- Exercise Library Picker -->
    <div class="section-title" style="margin-top:20px;">Add From Exercise Library (${filteredExercises.length})</div>
    <input type="text" id="bSearchInput" class="builder-search-input" placeholder="Search exercises or equipment..." value="${escapeAttr(builderRoutine.searchQuery)}">

    <div class="builder-filter-chips">
      ${['all', 'strength', 'cardio', 'core', 'mobility'].map(c => `
        <button type="button" class="builder-filter-chip ${builderRoutine.activeCategory===c?'active':''}" data-bcat="${c}">
          ${c === 'all' ? 'All Moves' : CAT_LABEL[c]}
        </button>
      `).join('')}
    </div>

    <div id="bLibraryList">
      ${filteredExercises.map(e => `
        <div class="builder-lib-row">
          <div class="ex-fig-clean">${buildFigureSVG(patternForExercise(e), 'small mini')}</div>
          <div class="builder-lib-info">
            <div class="builder-lib-name">${escapeHtml(e.name)}</div>
            <div class="builder-lib-meta">
              <span>${CAT_LABEL[e.category]||'Exercise'}</span>
              <span>·</span>
              <span>${(e.equipment||[]).join(', ')||'Bodyweight'}</span>
            </div>
          </div>
          <button type="button" class="btn-add-lib" data-badd="${e.id}">+ Add</button>
        </div>
      `).join('')}
    </div>
  `;

  // Bind Builder Events
  document.getElementById('bCloseBtn').addEventListener('click', closeBuilder);
  document.getElementById('bClearBtn').addEventListener('click', () => {
    builderRoutine.items = [];
    renderBuilderOverlay();
  });
  document.getElementById('bNameInput').addEventListener('input', (e) => {
    builderRoutine.name = e.target.value;
  });

  const bCircuitToggle = document.getElementById('bCircuitToggle');
  if(bCircuitToggle){
    bCircuitToggle.addEventListener('change', (e) => {
      builderRoutine.circuit = e.target.checked;
      renderBuilderOverlay();
    });
  }

  overlay.querySelectorAll('#bRoundsWrap .round-chip').forEach(chip => {
    chip.addEventListener('click', () => {
      builderRoutine.circuitRounds = parseInt(chip.dataset.bcrounds, 10);
      renderBuilderOverlay();
    });
  });

  overlay.querySelectorAll('.intensity-stops .intensity-stop-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      builderRoutine.intensity = btn.dataset.bintensity;
      renderBuilderOverlay();
    });
  });

  // Reorder & Remove
  overlay.querySelectorAll('[data-bmoveup]').forEach(btn => {
    btn.addEventListener('click', () => {
      const idx = parseInt(btn.dataset.bmoveup, 10);
      if(idx > 0){
        const temp = builderRoutine.items[idx];
        builderRoutine.items[idx] = builderRoutine.items[idx - 1];
        builderRoutine.items[idx - 1] = temp;
        renderBuilderOverlay();
      }
    });
  });

  overlay.querySelectorAll('[data-bmovedown]').forEach(btn => {
    btn.addEventListener('click', () => {
      const idx = parseInt(btn.dataset.bmovedown, 10);
      if(idx < builderRoutine.items.length - 1){
        const temp = builderRoutine.items[idx];
        builderRoutine.items[idx] = builderRoutine.items[idx + 1];
        builderRoutine.items[idx + 1] = temp;
        renderBuilderOverlay();
      }
    });
  });

  overlay.querySelectorAll('[data-bdel]').forEach(btn => {
    btn.addEventListener('click', () => {
      const idx = parseInt(btn.dataset.bdel, 10);
      builderRoutine.items.splice(idx, 1);
      renderBuilderOverlay();
    });
  });

  // Add from Library
  overlay.querySelectorAll('[data-badd]').forEach(btn => {
    btn.addEventListener('click', () => {
      const ex = exercises.find(x => x.id === btn.dataset.badd);
      if(ex){
        builderRoutine.items.push({ ...ex, id: uid(), baseId: ex.id });
        renderBuilderOverlay();
        showToast(ex.name + ' added');
      }
    });
  });

  // Search & Filter
  const bSearch = document.getElementById('bSearchInput');
  if(bSearch){
    bSearch.addEventListener('input', (e) => {
      builderRoutine.searchQuery = e.target.value;
      const bLib = document.getElementById('bLibraryList');
      if(bLib){
        const matches = exercises.filter(x => {
          const matchesCat = builderRoutine.activeCategory === 'all' || x.category === builderRoutine.activeCategory;
          const matchesSearch = !builderRoutine.searchQuery || x.name.toLowerCase().includes(builderRoutine.searchQuery.toLowerCase()) || (x.equipment||[]).some(eq => eq.toLowerCase().includes(builderRoutine.searchQuery.toLowerCase()));
          return matchesCat && matchesSearch;
        });
        bLib.innerHTML = matches.map(e => `
          <div class="builder-lib-row">
            <div class="ex-fig-clean">${buildFigureSVG(patternForExercise(e), 'small mini')}</div>
            <div class="builder-lib-info">
              <div class="builder-lib-name">${escapeHtml(e.name)}</div>
              <div class="builder-lib-meta">
                <span>${CAT_LABEL[e.category]||'Exercise'}</span>
                <span>·</span>
                <span>${(e.equipment||[]).join(', ')||'Bodyweight'}</span>
              </div>
            </div>
            <button type="button" class="btn-add-lib" data-badd="${e.id}">+ Add</button>
          </div>
        `).join('');
        bLib.querySelectorAll('[data-badd]').forEach(b => {
          b.addEventListener('click', () => {
            const ex = exercises.find(x => x.id === b.dataset.badd);
            if(ex){
              builderRoutine.items.push({ ...ex, id: uid(), baseId: ex.id });
              renderBuilderOverlay();
              showToast(ex.name + ' added');
            }
          });
        });
      }
    });
  }

  overlay.querySelectorAll('.builder-filter-chips .builder-filter-chip').forEach(chip => {
    chip.addEventListener('click', () => {
      builderRoutine.activeCategory = chip.dataset.bcat;
      renderBuilderOverlay();
    });
  });

  // Action Buttons: Load & Start, Save as Profile
  const bStartNowBtn = document.getElementById('bStartNowBtn');
  if(bStartNowBtn){
    bStartNowBtn.addEventListener('click', () => {
      loadBuilderRoutineToToday(true);
    });
  }

  const bSaveProfileBtn = document.getElementById('bSaveProfileBtn');
  if(bSaveProfileBtn){
    bSaveProfileBtn.addEventListener('click', async () => {
      const name = (builderRoutine.name || '').trim() || 'Custom Routine ' + new Date().toLocaleDateString(undefined, {month:'short', day:'numeric'});
      profiles.push({
        id: uid(),
        name: name,
        mode: 'fixed',
        targetMinutes: totalMins,
        targetCount: builderRoutine.items.length,
        intensity: builderRoutine.intensity,
        circuit: builderRoutine.circuit,
        circuitRounds: builderRoutine.circuitRounds,
        categories: [...new Set(builderRoutine.items.map(i => i.category))],
        exerciseIds: builderRoutine.items.map(i => i.baseId || i.id)
      });
      await saveProfiles();
      renderProfiles();
      showToast('Profile "' + name + '" saved!');
      closeBuilder();
    });
  }
}

function loadBuilderRoutineToToday(autoStart = false){
  if(builderRoutine.items.length === 0){
    showToast('Add at least one move to your routine');
    return;
  }
  session.circuit = builderRoutine.circuit;
  session.circuitRounds = builderRoutine.circuitRounds;
  session.intensity = builderRoutine.intensity;
  session.targetCount = builderRoutine.items.length;

  const fullSession = [];
  if(session.warmup) fullSession.push(makeWarmupItem(session.warmupSeconds));
  fullSession.push(...buildCoreSessionItems(builderRoutine.items, session));
  if(session.cooldown) fullSession.push(makeCooldownItem(session.cooldownSeconds));

  session.items = fullSession;
  saveSession();
  closeBuilder();
  renderToday();

  if(autoStart){
    startWorkout();
  } else {
    showToast('Loaded custom routine into Today!');
  }
}

/* ---------------- Init ---------------- */
async function init(){
  await loadData();
  document.getElementById('main').innerHTML = `
    <div class="view active" id="view-today"></div>
    <div class="view" id="view-library"></div>
    <div class="view" id="view-profiles"></div>
    <div class="view" id="view-history"></div>
  `;
  document.getElementById('tabbar').style.display = 'flex';
  document.querySelectorAll('.tab').forEach(t=>{
    t.addEventListener('click', ()=>setView(t.dataset.view));
  });

  const openBBtn = document.getElementById('openBuilderBtn');
  if(openBBtn) openBBtn.addEventListener('click', openBuilder);

  const soundBtn = document.getElementById('soundToggleBtn');
  if(soundBtn) soundBtn.addEventListener('click', cycleAudioMode);
  const settingsBtn = document.getElementById('openSettingsBtn');
  if(settingsBtn) settingsBtn.addEventListener('click', openSettingsModal);
  const pAudioBtn = document.getElementById('pAudioToggleBtn');
  if(pAudioBtn) pAudioBtn.addEventListener('click', cycleAudioMode);
  syncAudioButtonsUI();

  renderToday();
  renderLibrary();
  renderProfiles();
  renderHistory();
}
init();
