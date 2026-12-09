import { Achievement, UserProgressData } from '../types.ts';
import { getParTime } from '../components/InstructionPane.tsx';
import { levels } from './levels.ts';

// Helper to count completed levels in a range
function countCompleted(progress: UserProgressData, startId: number, endId: number): number {
  let count = 0;
  for (let i = startId; i <= endId; i++) {
    if (progress.levels[i]?.completed) count++;
  }
  return count;
}

// Helper to count levels under par
function countUnderPar(progress: UserProgressData): number {
  let count = 0;
  levels.forEach((lvl) => {
    const best = progress.levels[lvl.id]?.bestTimeSeconds;
    const par = getParTime(lvl);
    if (best !== undefined && best <= par) {
      count++;
    }
  });
  return count;
}

// Helper to count total stars
function countTotalStars(progress: UserProgressData): number {
  return Object.values(progress.levels).reduce((sum, p) => sum + (p.stars || 0), 0);
}

// Helper to count 3-star levels
function count3StarLevels(progress: UserProgressData): number {
  let count = 0;
  Object.values(progress.levels).forEach((p) => {
    if (p.stars === 3) count++;
  });
  return count;
}

export const achievements: Achievement[] = [
  {
    id: 'first_steps',
    title: 'First Step',
    description: 'Complete your very first level in the academy.',
    category: 'progress',
    icon: 'Play',
    isUnlocked: (p) => Boolean(p.levels[1]?.completed),
    getProgress: (p) => ({
      current: p.levels[1]?.completed ? 1 : 0,
      max: 1,
    }),
  },
  {
    id: 'first_10_levels',
    title: 'First 10 Levels',
    description: 'Complete the first 10 CSS styling levels.',
    category: 'progress',
    icon: 'CheckCircle2',
    isUnlocked: (p) => countCompleted(p, 1, 10) >= 10,
    getProgress: (p) => ({
      current: Math.min(10, countCompleted(p, 1, 10)),
      max: 10,
    }),
  },
  {
    id: 'master_of_css',
    title: 'Master of CSS',
    description: 'Complete all 20 CSS levels in Sector 1.',
    category: 'mastery',
    icon: 'Layout',
    isUnlocked: (p) => countCompleted(p, 1, 20) >= 20,
    getProgress: (p) => ({
      current: Math.min(20, countCompleted(p, 1, 20)),
      max: 20,
    }),
  },
  {
    id: 'js_pioneer',
    title: 'JavaScript Pioneer',
    description: 'Complete the first 5 JavaScript logic levels (Levels 21 to 25).',
    category: 'progress',
    icon: 'Code2',
    isUnlocked: (p) => countCompleted(p, 21, 25) >= 5,
    getProgress: (p) => ({
      current: Math.min(5, countCompleted(p, 21, 25)),
      max: 5,
    }),
  },
  {
    id: 'master_of_js',
    title: 'Logic Architect',
    description: 'Complete all 20 JavaScript levels in Sector 2.',
    category: 'mastery',
    icon: 'Cpu',
    isUnlocked: (p) => countCompleted(p, 21, 40) >= 20,
    getProgress: (p) => ({
      current: Math.min(20, countCompleted(p, 21, 40)),
      max: 20,
    }),
  },
  {
    id: 'grand_graduate',
    title: 'Grand Graduate',
    description: 'Solve all 40 levels across CSS and JavaScript.',
    category: 'mastery',
    icon: 'Trophy',
    isUnlocked: (p) => countCompleted(p, 1, 40) >= 40,
    getProgress: (p) => ({
      current: Math.min(40, countCompleted(p, 1, 40)),
      max: 40,
    }),
  },
  {
    id: 'perfect_streak',
    title: 'Perfect Streak',
    description: 'Solve 5 levels consecutively without needing a hint.',
    category: 'streak',
    icon: 'Flame',
    isUnlocked: (p) => (p.bestStreak || 0) >= 5,
    getProgress: (p) => ({
      current: Math.min(5, p.bestStreak || 0),
      max: 5,
    }),
  },
  {
    id: 'unstoppable_streak',
    title: 'Unstoppable Mind',
    description: 'Solve 10 levels consecutively without needing a hint.',
    category: 'streak',
    icon: 'Zap',
    isUnlocked: (p) => (p.bestStreak || 0) >= 10,
    getProgress: (p) => ({
      current: Math.min(10, p.bestStreak || 0),
      max: 10,
    }),
  },
  {
    id: 'speedrunner',
    title: 'Speedrunner',
    description: 'Finish under the par time on at least 5 different levels.',
    category: 'speed',
    icon: 'Timer',
    isUnlocked: (p) => countUnderPar(p) >= 5,
    getProgress: (p) => ({
      current: Math.min(5, countUnderPar(p)),
      max: 5,
    }),
  },
  {
    id: 'lightning_reflexes',
    title: 'Lightning Reflexes',
    description: 'Finish under the par time on at least 15 different levels.',
    category: 'speed',
    icon: 'Sparkles',
    isUnlocked: (p) => countUnderPar(p) >= 15,
    getProgress: (p) => ({
      current: Math.min(15, countUnderPar(p)),
      max: 15,
    }),
  },
  {
    id: 'starlight_collection',
    title: 'Constellation',
    description: 'Accumulate at least 50 stars across all levels.',
    category: 'mastery',
    icon: 'Star',
    isUnlocked: (p) => countTotalStars(p) >= 50,
    getProgress: (p) => ({
      current: Math.min(50, countTotalStars(p)),
      max: 50,
    }),
  },
  {
    id: 'flawless_coder',
    title: 'Flawless Coder',
    description: 'Earn a full 3 stars on at least 20 levels.',
    category: 'mastery',
    icon: 'Award',
    isUnlocked: (p) => count3StarLevels(p) >= 20,
    getProgress: (p) => ({
      current: Math.min(20, count3StarLevels(p)),
      max: 20,
    }),
  },
];
