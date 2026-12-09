import { ThemePreset, UserProgressData } from '../types.ts';

const STORAGE_KEY = 'bit_by_bit_save_v1';
const VALID_PRESETS: ThemePreset[] = ['cobalt', 'terracotta', 'amber', 'pine'];

const defaultProgress: UserProgressData = {
  currentLevelId: 1,
  levels: {},
  soundEnabled: false,
  theme: 'dark',
  themePreset: 'cobalt',
  hasSeenIntro: false,
  hintlessStreak: 0,
  bestStreak: 0,
};

export function loadProgress(): UserProgressData {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultProgress;
    const parsed = JSON.parse(raw);
    const themePreset: ThemePreset = VALID_PRESETS.includes(parsed?.themePreset)
      ? parsed.themePreset
      : 'cobalt';
    return {
      ...defaultProgress,
      ...parsed,
      theme: parsed?.theme === 'light' ? 'light' : 'dark',
      themePreset,
      levels: parsed?.levels || {},
    };
  } catch {
    return defaultProgress;
  }
}

export function saveProgress(data: UserProgressData): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch {
    // Storage quota or disabled safeguard
  }
}

export function resetAllProgress(): UserProgressData {
  const existing = loadProgress();
  const resetData: UserProgressData = {
    ...defaultProgress,
    theme: existing.theme,
    themePreset: existing.themePreset,
    soundEnabled: existing.soundEnabled,
    hasSeenIntro: true,
  };
  saveProgress(resetData);
  return resetData;
}
