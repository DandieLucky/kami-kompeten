import { seedData } from '../data/seed';

const STORAGE_KEY = 'kami-kompeten-demo-v1';

export function loadData() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) return JSON.parse(saved);
  } catch (error) {
    console.warn('Unable to read demo storage', error);
  }
  localStorage.setItem(STORAGE_KEY, JSON.stringify(seedData));
  return structuredClone(seedData);
}

export function saveData(data) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

export function resetData() {
  const fresh = structuredClone(seedData);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(fresh));
  return fresh;
}

export function makeId(prefix) {
  return `${prefix}-${Date.now().toString(36).toUpperCase()}-${Math.random().toString(36).slice(2, 6).toUpperCase()}`;
}
