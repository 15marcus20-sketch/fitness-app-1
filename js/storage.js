/* ---------------- Data Storage & Persistence ---------------- */
function uid(){ 
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 7); 
}

async function loadData(){
  // 1. Exercises
  try {
    const raw = localStorage.getItem('on_track_exercises');
    if (raw) {
      exercises = JSON.parse(raw);
      // Seamlessly merge any new default exercises missing from stored list
      const existingNames = new Set(exercises.map(e => e.name.toLowerCase().trim()));
      let added = false;
      DEFAULT_EXERCISES.forEach(def => {
        if (!existingNames.has(def.name.toLowerCase().trim())) {
          exercises.push({ ...def, id: uid() });
          existingNames.add(def.name.toLowerCase().trim());
          added = true;
        }
      });
      if (added) saveExercises();
    } else {
      exercises = DEFAULT_EXERCISES.map(x => ({...x, id: uid()}));
      saveExercises();
    }
    // Migrate legacy string equipment -> array, remove yoga category & verify patterns
    let exMigrated = false;
    exercises.forEach(e => {
      if (typeof e.equipment === 'string') { e.equipment = e.equipment ? [e.equipment] : []; exMigrated = true; }
      if (!Array.isArray(e.equipment)) { e.equipment = []; exMigrated = true; }
      if (e.category === 'yoga') { e.category = 'mobility'; exMigrated = true; }
      if (!e.pattern || e.pattern === 'warrior' || e.pattern === 'tree' || e.pattern === 'sunflow') {
        e.pattern = (typeof PATTERN_FALLBACK_BY_CATEGORY !== 'undefined' ? PATTERN_FALLBACK_BY_CATEGORY[e.category] : 'squat') || 'squat';
        exMigrated = true;
      }
      if (typeof PATTERN_MIGRATE_BY_NAME !== 'undefined') {
        const mig = PATTERN_MIGRATE_BY_NAME[e.name];
        if (mig && e.pattern === mig[0]) { e.pattern = mig[1]; exMigrated = true; }
      }
    });
    if (exMigrated) saveExercises();
  } catch(e) {
    console.warn('Loading exercises fell back to defaults:', e);
    exercises = DEFAULT_EXERCISES.map(x => ({...x, id: uid()}));
    saveExercises();
  }

  // 2. History
  try {
    const h = localStorage.getItem('on_track_history');
    history = h ? JSON.parse(h) : [];
  } catch(e) {
    history = [];
  }

  // 3. Profiles
  try {
    const p = localStorage.getItem('on_track_profiles');
    if (p) {
      profiles = JSON.parse(p);
      let profMigrated = false;
      profiles.forEach(pr => {
        if (Array.isArray(pr.categories) && pr.categories.includes('yoga')) {
          pr.categories = pr.categories.filter(c => c !== 'yoga');
          profMigrated = true;
        }
        if (pr.mode === 'fixed' && Array.isArray(pr.exerciseIds) && !pr.targetCount) {
          pr.targetCount = pr.exerciseIds.length || 6;
          profMigrated = true;
        }
      });
      if (profMigrated) saveProfiles();
    } else {
      // Seed built-in 7-Minute Workout profile
      const ids = (typeof SEVEN_MIN_ORDER !== 'undefined' ? SEVEN_MIN_ORDER : [])
        .map(n => { const f = exercises.find(x => x.name === n); return f ? f.id : null; })
        .filter(Boolean);
      profiles = ids.length === 12 ? [{
        id: uid(), 
        name: "7 Minute Workout", 
        mode: "fixed",
        targetMinutes: 12, 
        targetCount: 12,
        categories: [], 
        exerciseIds: ids,
        note: "Classic 12-station bodyweight circuit. ~7 min of work at 30s/station with brief rests."
      }] : [];
      saveProfiles();
    }
  } catch(e) {
    profiles = [];
  }

  // 4. User Equipment
  try {
    const ue = localStorage.getItem('on_track_userEquipment');
    if (ue) {
      userEquipment = JSON.parse(ue);
    } else {
      // Default to Bodyweight so workouts generate out-of-the-box
      userEquipment = ["Bodyweight"];
      saveUserEquipment();
    }
  } catch(e) {
    userEquipment = ["Bodyweight"];
    saveUserEquipment();
  }

  // 5. User Settings (Audio & Voice)
  try {
    const rawSettings = localStorage.getItem('on_track_settings');
    if (rawSettings) {
      const parsed = JSON.parse(rawSettings);
      if (typeof audioSettings !== 'undefined') {
        if (typeof parsed.voice === 'boolean') audioSettings.voice = parsed.voice;
        if (typeof parsed.beeps === 'boolean') audioSettings.beeps = parsed.beeps;
        if (typeof parsed.haptics === 'boolean') audioSettings.haptics = parsed.haptics;
        if (parsed.gender === 'female' || parsed.gender === 'male') audioSettings.gender = parsed.gender;
        if (typeof parsed.voiceURI === 'string') audioSettings.voiceURI = parsed.voiceURI;
      }
    }
  } catch(e) {}

  // 6. Active Session State
  try {
    const rawSession = localStorage.getItem('on_track_session');
    if (rawSession && typeof session !== 'undefined') {
      const saved = JSON.parse(rawSession);
      if (saved && typeof saved === 'object') {
        Object.assign(session, saved);
        if (Array.isArray(session.categories)) {
          session.categories = session.categories.filter(c => c !== 'yoga');
        }
      }
    }
  } catch(e) {}
}

function saveSession(){
  try {
    if (typeof session !== 'undefined') {
      localStorage.setItem('on_track_session', JSON.stringify(session));
    }
  } catch(e) {
    console.error('Save session failed:', e);
  }
}

function saveSettings(){
  try {
    const data = {
      voice: typeof audioSettings !== 'undefined' ? audioSettings.voice : true,
      beeps: typeof audioSettings !== 'undefined' ? audioSettings.beeps : true,
      haptics: typeof audioSettings !== 'undefined' ? audioSettings.haptics : true,
      gender: typeof audioSettings !== 'undefined' ? audioSettings.gender : 'female',
      voiceURI: typeof audioSettings !== 'undefined' ? audioSettings.voiceURI : ''
    };
    localStorage.setItem('on_track_settings', JSON.stringify(data));
  } catch(e) {
    console.error('Save settings failed:', e);
  }
}

function saveExercises(){
  try { 
    localStorage.setItem('on_track_exercises', JSON.stringify(exercises)); 
  } catch(e) { 
    console.error('Save exercises failed:', e); 
    if (typeof showToast === 'function') showToast('Could not save — storage error'); 
  }
}

function saveHistory(){
  try { 
    localStorage.setItem('on_track_history', JSON.stringify(history)); 
  } catch(e) { 
    console.error('Save history failed:', e); 
    if (typeof showToast === 'function') showToast('Could not save — storage error'); 
  }
}

function saveProfiles(){
  try { 
    localStorage.setItem('on_track_profiles', JSON.stringify(profiles)); 
  } catch(e) { 
    console.error('Save profiles failed:', e); 
    if (typeof showToast === 'function') showToast('Could not save — storage error'); 
  }
}

function saveUserEquipment(){
  try { 
    localStorage.setItem('on_track_userEquipment', JSON.stringify(userEquipment)); 
  } catch(e) { 
    console.error('Save equipment failed:', e); 
    if (typeof showToast === 'function') showToast('Could not save — storage error'); 
  }
}
