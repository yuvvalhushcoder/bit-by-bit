export type LevelSection = 'css' | 'js';

export interface CheckContext {
  document: Document;
  window: Window;
  logs: string[];
  errors: string[];
  vars?: Record<string, unknown>;
  playerCode?: string;
  parseRgb?: (colorStr: string) => [number, number, number] | null;
  returnedValue?: unknown;
  timedOut?: boolean;
}

export interface CheckResult {
  success: boolean;
  feedback: string;
  lineError?: {
    line: number;
    message: string;
  };
}

export interface Level {
  id: number;
  section: LevelSection;
  title: string;
  concept: string;
  example: string;
  task: string;
  starterHtml: string;
  starterPrefix: string;
  starterEditable: string;
  starterSuffix: string;
  language: 'css' | 'js';
  targetDescription?: string;
  targetLookHtml?: string;
  checkBindings?: string[];
  parTimeSeconds?: number;
  hints: [string, string, string];
  solution: string;
  check: (ctx: CheckContext) => CheckResult | Promise<CheckResult>;
}

export interface LevelProgress {
  completed: boolean;
  stars: number;
  savedCode?: string;
  hintsUsed: number;
  failedTries: number;
  bestTimeSeconds?: number;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  category: 'progress' | 'mastery' | 'streak' | 'speed';
  icon: string;
  isUnlocked: (progress: UserProgressData) => boolean;
  getProgress: (progress: UserProgressData) => { current: number; max: number };
}

export type ThemePreset = 'cobalt' | 'terracotta' | 'amber' | 'pine';

export interface UserProgressData {
  currentLevelId: number;
  levels: Record<number, LevelProgress>;
  soundEnabled: boolean;
  theme: 'dark' | 'light';
  themePreset: ThemePreset;
  hasSeenIntro: boolean;
  hintlessStreak: number;
  bestStreak: number;
}
