import {loadCloudSlot,saveCloudSlot} from './cloud.js'
/**
 * FOUR DAYS — Local-First Progress & Session Adapter
 *
 * Designed with clean boundaries so a backend (e.g. Supabase) can be plugged
 * in later without changing game components.
 *
 * Strictly isolates:
 *   - Guest / Demo progress:     `four_days_guest_save_v1`
 *   - Registered local accounts: `four_days_account_save_v1:<email>`
 *
 * Guest / Demo data never overwrites a signed-in player's saved game.
 */

const GUEST_SAVE_KEY = 'four_days_guest_save_v1';
const ACCOUNT_SAVE_PREFIX = 'four_days_account_save_v1:';
const PREFS_KEY = 'four_days_preferences_v1';
const SESSION_KEY = 'four_days_local_session_v1';
const ACCOUNTS_KEY = 'four_days_local_accounts_v1';

export const DEFAULT_PREFERENCES = {
  language: 'en',
  musicVolume: 0.42,
  sfxVolume: 0.62,
  musicMuted: false,
  sfxMuted: false,
  reducedMotion: false,
  highContrast: false,
  fontScale: 1,
  tutorVisible: true,
};

function safeReadJSON(key, fallback = null) {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function safeWriteJSON(key, value) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}

function safeRemove(key) {
  try {
    window.localStorage.removeItem(key);
  } catch {
    // ignore storage errors in private browsing
  }
}

/* Preferences (shared across device) */
export function loadPreferences() {
  const saved = safeReadJSON(PREFS_KEY, {});
  return { ...DEFAULT_PREFERENCES, ...(saved || {}) };
}

export function savePreferences(prefs) {
  return safeWriteJSON(PREFS_KEY, prefs);
}

/* Local preview account session (ready to swap for Supabase Auth later) */
export function getLocalSession() {
  return safeReadJSON(SESSION_KEY, null);
}

function normalizeEmail(email) {
  return String(email || '').trim().toLowerCase();
}

export function signUpLocal({ name, email, password }) {
  const cleanEmail = normalizeEmail(email);
  const cleanName = String(name || '').trim();
  if (!cleanName || cleanName.length < 2) {
    return { error: 'Please enter your name (at least 2 characters).' };
  }
  if (!cleanEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
    return { error: 'Please enter a valid email address.' };
  }
  if (!password || password.length < 6) {
    return { error: 'Password must be at least 6 characters.' };
  }
  const accounts = safeReadJSON(ACCOUNTS_KEY, {});
  if (accounts[cleanEmail]) {
    return { error: 'An account with this email already exists on this device. Please log in.' };
  }
  const user = {
    id: `local_${Date.now().toString(36)}`,
    email: cleanEmail,
    displayName: cleanName,
    createdAt: new Date().toISOString(),
  };
  // Note: Local-only preview stores a simple obfuscated check; real auth will
  // be handled by Supabase Auth when backend integration is enabled.
  accounts[cleanEmail] = { user, passHash: btoa(unescape(encodeURIComponent(password))) };
  safeWriteJSON(ACCOUNTS_KEY, accounts);
  safeWriteJSON(SESSION_KEY, user);
  return { user };
}

export function loginLocal({ email, password }) {
  const cleanEmail = normalizeEmail(email);
  if (!cleanEmail || !password) {
    return { error: 'Please enter both email and password.' };
  }
  const accounts = safeReadJSON(ACCOUNTS_KEY, {});
  const record = accounts[cleanEmail];
  if (!record) {
    return { error: 'No account found for this email on this device.' };
  }
  const encoded = btoa(unescape(encodeURIComponent(password)));
  if (record.passHash !== encoded) {
    return { error: 'Incorrect password. Please try again.' };
  }
  safeWriteJSON(SESSION_KEY, record.user);
  return { user: record.user };
}

export function logoutLocal() {
  safeRemove(SESSION_KEY);
}

/* Save slots — strictly separated between guest and signed-in player */
export function loadGuestSave() {
  return safeReadJSON(GUEST_SAVE_KEY, null);
}

export function saveGuestProgress(saveState) {
  return safeWriteJSON(GUEST_SAVE_KEY, {
    ...saveState,
    scope: 'guest',
    updatedAt: new Date().toISOString(),
  });
}

export function clearGuestSave() {
  safeRemove(GUEST_SAVE_KEY);
}

export function loadAccountSave(user) {
  if(user?.cloud)return loadCloudSlot(user)
  if (!user?.email) return null;
  return safeReadJSON(`${ACCOUNT_SAVE_PREFIX}${normalizeEmail(user.email)}`, null);
}

export function saveAccountProgress(user, saveState) {
  if(user?.cloud)return saveCloudSlot(user,saveState)
  if (!user?.email) return false;
  return safeWriteJSON(`${ACCOUNT_SAVE_PREFIX}${normalizeEmail(user.email)}`, {
    ...saveState,
    scope: 'account',
    userId: user.id,
    updatedAt: new Date().toISOString(),
  });
}

export function clearAccountSave(user) {
  if (!user?.email) return;
  safeRemove(`${ACCOUNT_SAVE_PREFIX}${normalizeEmail(user.email)}`);
}

// Chapter runs never replace a campaign or a different player's checkpoint.
function daySlot(user,day){
  return user?.email && [1,2,3,4].includes(day)
    ? 'four_days_jump_v1:'+day+':'+normalizeEmail(user.email) : null
}
export function loadDaySave(user,day){
  if(user?.cloud)return loadCloudSlot(user,day)
  const key=daySlot(user,day)
  return key ? safeReadJSON(key,null) : null
}
export function saveDayProgress(user,state){
  if(user?.cloud)return saveCloudSlot(user,state)
  const key=daySlot(user,state.startDay)
  return key ? safeWriteJSON(key,state) : false
}
