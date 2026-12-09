import { ThemePreset } from '../types.ts';

export interface ThemePresetMeta {
  id: ThemePreset;
  name: string;
  tagline: string;
  swatches: {
    light: [string, string, string];
    dark: [string, string, string];
  };
  chartColors: {
    light: {
      star3: string;
      star2: string;
      star1: string;
      unsolved: string;
      cssSector: string;
      jsSector: string;
      axis: string;
    };
    dark: {
      star3: string;
      star2: string;
      star1: string;
      unsolved: string;
      cssSector: string;
      jsSector: string;
      axis: string;
    };
  };
}

export const THEME_PRESETS: ThemePresetMeta[] = [
  {
    id: 'cobalt',
    name: 'Cobalt Blueprint',
    tagline: 'Crisp paper & electric cobalt',
    swatches: {
      light: ['#f6f8fc', '#ffffff', '#1d4ed8'],
      dark: ['#09101d', '#10192b', '#60a5fa'],
    },
    chartColors: {
      light: {
        star3: '#b45309',
        star2: '#1d4ed8',
        star1: '#6d28d9',
        unsolved: '#94a3b8',
        cssSector: '#1d4ed8',
        jsSector: '#047857',
        axis: '#475569',
      },
      dark: {
        star3: '#fbbf24',
        star2: '#60a5fa',
        star1: '#a78bfa',
        unsolved: '#475569',
        cssSector: '#60a5fa',
        jsSector: '#34d399',
        axis: '#94a3b8',
      },
    },
  },
  {
    id: 'terracotta',
    name: 'Terracotta Atelier',
    tagline: 'Warm stone & burnt coral',
    swatches: {
      light: ['#faf6f0', '#fffdf9', '#c2410c'],
      dark: ['#161210', '#211b18', '#fb923c'],
    },
    chartColors: {
      light: {
        star3: '#b45309',
        star2: '#c2410c',
        star1: '#9f1239',
        unsolved: '#a89f94',
        cssSector: '#c2410c',
        jsSector: '#15803d',
        axis: '#5c4b42',
      },
      dark: {
        star3: '#fbbf24',
        star2: '#fb923c',
        star1: '#fb7185',
        unsolved: '#574a42',
        cssSector: '#fb923c',
        jsSector: '#4ade80',
        axis: '#b39f91',
      },
    },
  },
  {
    id: 'amber',
    name: 'Obsidian & Amber',
    tagline: 'Graphite ink & molten gold',
    swatches: {
      light: ['#f7f5ee', '#fefdf9', '#b45309'],
      dark: ['#11100e', '#1b1916', '#f59e0b'],
    },
    chartColors: {
      light: {
        star3: '#b45309',
        star2: '#0f766e',
        star1: '#6d28d9',
        unsolved: '#a39c8e',
        cssSector: '#b45309',
        jsSector: '#0f766e',
        axis: '#595244',
      },
      dark: {
        star3: '#fbbf24',
        star2: '#2dd4bf',
        star1: '#c084fc',
        unsolved: '#4d463a',
        cssSector: '#f59e0b',
        jsSector: '#2dd4bf',
        axis: '#aba290',
      },
    },
  },
  {
    id: 'pine',
    name: 'Botanical Pine',
    tagline: 'Mineral mist & pine emerald',
    swatches: {
      light: ['#f3f7f4', '#fcfefd', '#15803d'],
      dark: ['#0b1511', '#13211b', '#34d399'],
    },
    chartColors: {
      light: {
        star3: '#b45309',
        star2: '#15803d',
        star1: '#0f766e',
        unsolved: '#91a599',
        cssSector: '#15803d',
        jsSector: '#0284c7',
        axis: '#466151',
      },
      dark: {
        star3: '#fbbf24',
        star2: '#34d399',
        star1: '#2dd4bf',
        unsolved: '#3d5447',
        cssSector: '#34d399',
        jsSector: '#38bdf8',
        axis: '#8fae9b',
      },
    },
  },
];

export function getThemePresetMeta(id: ThemePreset): ThemePresetMeta {
  return THEME_PRESETS.find((t) => t.id === id) || THEME_PRESETS[0];
}
