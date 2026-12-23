import { STORAGE_KEY } from '../config.js';

// Everything is kept in this browser for now. The shape is meant to move to
// a database later without changes:
//   seen    - ids of situations this device has been dealt
//   players - running totals per player name
//   counts   - per situation id: times played, and first choices per category
//   profiles - names of everyone who has played on this device
//   history  - one entry per finished game: date, names, topics, scores,
//              check-in answers and the thing each person picked to do
const EMPTY = { seen: [], players: {}, names: ['', ''], counts: {}, profiles: [], history: [] };

export function load() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? { ...EMPTY, ...JSON.parse(raw) } : { ...EMPTY };
  } catch {
    return { ...EMPTY };
  }
}
export function save(data) {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(data)); } catch { /* private mode: play without saving */ }
}
export function clearAll() {
  try { localStorage.removeItem(STORAGE_KEY); } catch { /* nothing to clear */ }
}
export const keyFor = (name) => name.trim().toLowerCase();

// The game in progress, so a refresh does not lose it.
const SESSION_KEY = `${STORAGE_KEY}:session`;
export function loadSession() {
  try { return JSON.parse(localStorage.getItem(SESSION_KEY)); } catch { return null; }
}
export function saveSession(data) {
  try { localStorage.setItem(SESSION_KEY, JSON.stringify(data)); } catch { /* play without saving */ }
}
export function clearSession() {
  try { localStorage.removeItem(SESSION_KEY); } catch { /* nothing to clear */ }
}
