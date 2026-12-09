import React, { useState, useMemo, useRef, useEffect } from 'react';
import { Level, ThemePreset, UserProgressData } from '../types.ts';
import { achievements } from '../data/achievements.ts';
import { getThemePresetMeta } from '../data/themes.ts';
import { useModalFocusTrap } from '../utils/useModalFocusTrap.ts';
import {
  X,
  Lock,
  CheckCircle2,
  Star,
  RotateCcw,
  AlertTriangle,
  Flame,
  Timer,
  ArrowRight,
  BarChart3,
  Trophy,
  Award,
  Zap,
  Sparkles,
  Play,
  Layout,
  Code2,
  Cpu,
  Layers,
} from 'lucide-react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Cell,
} from 'recharts';

interface LevelMapModalProps {
  levels: Level[];
  progress: UserProgressData;
  currentLevelId: number;
  themePreset: ThemePreset;
  themeMode: 'light' | 'dark';
  onSelectLevel: (id: number) => void;
  onResetProgress: () => void;
  onClose: () => void;
}

// Map icon string names to Lucide icons
function getAchievementIcon(iconName: string) {
  const iconProps = { className: 'w-5 h-5' };
  switch (iconName) {
    case 'Play':
      return <Play {...iconProps} />;
    case 'CheckCircle2':
      return <CheckCircle2 {...iconProps} />;
    case 'Layout':
      return <Layout {...iconProps} />;
    case 'Code2':
      return <Code2 {...iconProps} />;
    case 'Cpu':
      return <Cpu {...iconProps} />;
    case 'Trophy':
      return <Trophy {...iconProps} />;
    case 'Flame':
      return <Flame {...iconProps} />;
    case 'Zap':
      return <Zap {...iconProps} />;
    case 'Timer':
      return <Timer {...iconProps} />;
    case 'Sparkles':
      return <Sparkles {...iconProps} />;
    case 'Star':
      return <Star {...iconProps} />;
    case 'Award':
    default:
      return <Award {...iconProps} />;
  }
}

export function LevelMapModal({
  levels,
  progress,
  currentLevelId,
  themePreset,
  themeMode,
  onSelectLevel,
  onResetProgress,
  onClose,
}: LevelMapModalProps) {
  const [mainTab, setMainTab] = useState<'levels' | 'achievements'>('levels');
  const [levelFilter, setLevelFilter] = useState<'all' | 'css' | 'js'>('all');
  const [chartMode, setChartMode] = useState<'distribution' | 'sectors'>('distribution');
  const [achievementCategory, setAchievementCategory] = useState<
    'all' | 'progress' | 'mastery' | 'streak' | 'speed'
  >('all');
  const [showResetConfirm, setShowResetConfirm] = useState(false);
  const modalRef = useRef<HTMLDivElement>(null);

  useModalFocusTrap(modalRef, 'header button');

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        if (showResetConfirm) {
          setShowResetConfirm(false);
        } else {
          onClose();
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose, showResetConfirm]);

  const chartColors = useMemo(
    () => getThemePresetMeta(themePreset).chartColors[themeMode],
    [themePreset, themeMode]
  );

  // Highest unlocked level: completed levels + 1
  const completedIds = useMemo(() => {
    return Object.keys(progress.levels)
      .map(Number)
      .filter((id) => progress.levels[id]?.completed);
  }, [progress.levels]);

  const maxCompletedId = completedIds.length > 0 ? Math.max(...completedIds) : 0;
  const maxUnlockedId = Math.min(levels.length, maxCompletedId + 1);
  const nextTargetLevelId = maxUnlockedId;

  const totalStars = Object.values(progress.levels).reduce((sum, p) => sum + (p.stars || 0), 0);

  // Star distribution calculations for Recharts
  const {
    stars3Count,
    stars2Count,
    stars1Count,
    completedCount,
    unsolvedCount,
    cssStars,
    jsStars,
    cssCompleted,
    jsCompleted,
  } = useMemo(() => {
    let s3 = 0;
    let s2 = 0;
    let s1 = 0;
    let cssS = 0;
    let jsS = 0;
    let cssDone = 0;
    let jsDone = 0;

    levels.forEach((l) => {
      const p = progress.levels[l.id];
      const s = p?.stars || 0;
      if (s === 3) s3++;
      else if (s === 2) s2++;
      else if (s === 1) s1++;

      if (l.section === 'css') {
        cssS += s;
        if (p?.completed) cssDone++;
      } else {
        jsS += s;
        if (p?.completed) jsDone++;
      }
    });

    const done = s3 + s2 + s1;
    const unsolved = Math.max(0, levels.length - done);

    return {
      stars3Count: s3,
      stars2Count: s2,
      stars1Count: s1,
      completedCount: done,
      unsolvedCount: unsolved,
      cssStars: cssS,
      jsStars: jsS,
      cssCompleted: cssDone,
      jsCompleted: jsDone,
    };
  }, [levels, progress.levels]);

  // Chart data 1: Star tier breakdown
  const starChartData = useMemo(
    () => [
      { name: '3 Stars', label: '3 Stars (No hints)', count: stars3Count, color: chartColors.star3 },
      { name: '2 Stars', label: '2 Stars (1 hint)', count: stars2Count, color: chartColors.star2 },
      { name: '1 Star', label: '1 Star (2+ hints)', count: stars1Count, color: chartColors.star1 },
      { name: 'Unsolved', label: 'Remaining to solve', count: unsolvedCount, color: chartColors.unsolved },
    ],
    [stars3Count, stars2Count, stars1Count, unsolvedCount, chartColors]
  );

  // Chart data 2: Sector progress comparison
  const sectorChartData = useMemo(
    () => [
      {
        name: 'Sector 1 (CSS)',
        completed: cssCompleted,
        total: 20,
        stars: cssStars,
        maxStars: 60,
        color: chartColors.cssSector,
      },
      {
        name: 'Sector 2 (JS)',
        completed: jsCompleted,
        total: 20,
        stars: jsStars,
        maxStars: 60,
        color: chartColors.jsSector,
      },
    ],
    [cssCompleted, cssStars, jsCompleted, jsStars, chartColors]
  );

  // Filtered levels list
  const filteredLevels = levels.filter((l) => {
    if (levelFilter === 'css') return l.section === 'css';
    if (levelFilter === 'js') return l.section === 'js';
    return true;
  });

  // Achievements metrics
  const achievementStats = useMemo(() => {
    let unlocked = 0;
    achievements.forEach((ach) => {
      if (ach.isUnlocked(progress)) unlocked++;
    });
    return {
      unlocked,
      total: achievements.length,
      percentage: Math.round((unlocked / achievements.length) * 100),
    };
  }, [progress]);

  const filteredAchievements = achievements.filter((ach) => {
    if (achievementCategory === 'all') return true;
    return ach.category === achievementCategory;
  });

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-black/75 backdrop-blur-sm animate-fadeIn"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
    >
      <div
        ref={modalRef}
        role="dialog"
        aria-modal="true"
        aria-label="Level Map and Achievements"
        className="bg-[var(--bg-panel)] border border-[var(--border-subtle)] rounded-2xl w-full max-w-4xl max-h-[92vh] flex flex-col shadow-2xl overflow-hidden"
      >
        {/* Top Header */}
        <div className="px-3 sm:px-5 py-3 bg-[var(--bg-panel-header)] border-b border-[var(--border-subtle)] flex flex-wrap items-center justify-between gap-2.5 sm:gap-3">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs font-semibold uppercase tracking-wider text-[var(--accent-text)]">
              <span>Bit Academy Hub</span>
              <span className="text-[var(--text-faint)]">·</span>
              <span className="text-[var(--warning-text)] flex items-center gap-1 font-mono tabular-nums">
                <Star className="w-3.5 h-3.5 fill-current" />
                {totalStars} / 120 Stars
              </span>
              <span className="text-[var(--text-faint)]">·</span>
              <span className="text-[var(--warning-text)] flex items-center gap-1 font-mono tabular-nums">
                <Flame className="w-3.5 h-3.5 fill-current" />
                {progress.hintlessStreak} Streak (Best: {progress.bestStreak || 0})
              </span>
            </div>
            <h2 className="font-display text-base sm:text-xl font-bold text-[var(--text-primary)] tracking-tight truncate">
              {mainTab === 'levels' ? 'Training Levels & Progress' : 'Academy Achievements & Badges'}
            </h2>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {/* Jump to latest unlocked level */}
            <button
              onClick={() => {
                onSelectLevel(nextTargetLevelId);
                onClose();
              }}
              className="flex items-center gap-1.5 px-3 min-h-[40px] bg-[var(--success)] hover:bg-[var(--success-hover)] text-[var(--success-on)] rounded-lg text-xs font-semibold shadow-sm transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[var(--focus-ring)]"
              title={`Open unlocked Level ${nextTargetLevelId}`}
            >
              <span>Open Level {nextTargetLevelId}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>

            <button
              onClick={onClose}
              className="min-w-[40px] min-h-[40px] flex items-center justify-center p-2 text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-elevated)] rounded-lg transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[var(--focus-ring)]"
              aria-label="Close Modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Tab Navigation: Level Map vs Achievements */}
        <div className="px-3 sm:px-5 py-2.5 bg-[var(--bg-panel-header)] border-b border-[var(--border-subtle)] flex items-center justify-between gap-2 sm:gap-4 flex-wrap">
          <div className="flex flex-wrap items-center gap-1.5 p-1 bg-[var(--bg-surface)] rounded-lg border border-[var(--border-subtle)] text-xs font-medium">
            <button
              onClick={() => setMainTab('levels')}
              className={`flex items-center gap-1.5 px-3 min-h-[40px] rounded-md transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[var(--focus-ring)] ${
                mainTab === 'levels'
                  ? 'bg-[var(--accent)] text-[var(--accent-on)] shadow-sm'
                  : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
              }`}
            >
              <Layers className="w-3.5 h-3.5" />
              <span>Level Map (40)</span>
            </button>
            <button
              onClick={() => setMainTab('achievements')}
              className={`flex items-center gap-1.5 px-3 min-h-[40px] rounded-md transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[var(--focus-ring)] ${
                mainTab === 'achievements'
                  ? 'bg-[var(--accent)] text-[var(--accent-on)] shadow-sm'
                  : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
              }`}
            >
              <Trophy className={`w-3.5 h-3.5 ${mainTab === 'achievements' ? '' : 'text-[var(--warning-text)]'}`} />
              <span>
                Achievements ({achievementStats.unlocked}/{achievementStats.total})
              </span>
            </button>
          </div>

          {mainTab === 'levels' && (
            <div className="flex items-center gap-2 sm:gap-3">
              {/* Chart Mode Toggle */}
              <div className="flex items-center gap-1 text-[11px] font-mono text-[var(--text-muted)]">
                <span className="hidden sm:inline">Chart:</span>
                <button
                  onClick={() => setChartMode('distribution')}
                  className={`px-2 min-h-[40px] rounded cursor-pointer focus-visible:outline-2 focus-visible:outline-[var(--focus-ring)] ${
                    chartMode === 'distribution'
                      ? 'bg-[var(--bg-elevated)] text-[var(--accent-text)] font-bold'
                      : 'hover:text-[var(--text-primary)]'
                  }`}
                >
                  Stars
                </button>
                <span className="text-[var(--text-faint)]">/</span>
                <button
                  onClick={() => setChartMode('sectors')}
                  className={`px-2 min-h-[40px] rounded cursor-pointer focus-visible:outline-2 focus-visible:outline-[var(--focus-ring)] ${
                    chartMode === 'sectors'
                      ? 'bg-[var(--bg-elevated)] text-[var(--accent-text)] font-bold'
                      : 'hover:text-[var(--text-primary)]'
                  }`}
                >
                  Sectors
                </button>
              </div>

              <button
                onClick={() => setShowResetConfirm(true)}
                className="flex items-center gap-1 px-2 min-h-[40px] text-xs text-[var(--danger-text)] hover:bg-[var(--danger-soft)] transition-colors cursor-pointer rounded focus-visible:outline-2 focus-visible:outline-[var(--focus-ring)]"
                aria-label="Reset progress"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Reset</span>
              </button>
            </div>
          )}
        </div>

        {/* Reset Confirmation Overlay */}
        {showResetConfirm && (
          <div className="p-3.5 bg-[var(--danger-soft)] border-b border-[var(--danger-border)] text-[var(--danger-text)] text-xs flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 shrink-0" />
              <span>Reset all completed levels, stars, best times, and achievements?</span>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <button
                onClick={() => {
                  onResetProgress();
                  setShowResetConfirm(false);
                }}
                className="px-3 min-h-[40px] bg-[var(--danger)] hover:bg-[var(--danger-hover)] text-[var(--danger-on)] rounded-lg font-semibold text-xs cursor-pointer focus-visible:outline-2 focus-visible:outline-[var(--focus-ring)]"
              >
                Yes, Reset All
              </button>
              <button
                onClick={() => setShowResetConfirm(false)}
                className="px-3 min-h-[40px] bg-[var(--bg-elevated)] text-[var(--text-primary)] border border-[var(--border-subtle)] rounded-lg text-xs cursor-pointer focus-visible:outline-2 focus-visible:outline-[var(--focus-ring)]"
              >
                Cancel
              </button>
            </div>
          </div>
        )}

        {/* ======================================================== */}
        {/* TAB 1: LEVELS & RECHARTS PROGRESS CHART */}
        {/* ======================================================== */}
        {mainTab === 'levels' && (
          <>
            {/* Recharts Star Distribution & Progress Section */}
            <div className="px-3 sm:px-5 py-3 bg-[var(--bg-surface)] border-b border-[var(--border-subtle)] flex flex-col sm:flex-row items-center gap-3 sm:gap-4">
              <div className="shrink-0 space-y-0.5 w-full sm:w-52 text-center sm:text-left">
                <div className="flex items-center justify-center sm:justify-start gap-1.5 text-xs font-semibold text-[var(--text-primary)]">
                  <BarChart3 className="w-3.5 h-3.5 text-[var(--accent-text)]" />
                  <span>{chartMode === 'distribution' ? 'Star Distribution' : 'Sector Completion'}</span>
                </div>
                <div className="text-[11px] text-[var(--text-muted)] tabular-nums">
                  {completedCount} of 40 completed ({Math.round((completedCount / levels.length) * 100)}%)
                </div>
                {chartMode === 'distribution' ? (
                  <div className="flex items-center justify-center sm:justify-start gap-2 text-[10px] font-mono tabular-nums text-[var(--text-muted)] pt-0.5">
                    <span className="font-semibold" style={{ color: chartColors.star3 }}>
                      3s: {stars3Count}
                    </span>
                    <span className="text-[var(--text-faint)]">·</span>
                    <span className="font-semibold" style={{ color: chartColors.star2 }}>
                      2s: {stars2Count}
                    </span>
                    <span className="text-[var(--text-faint)]">·</span>
                    <span className="font-semibold" style={{ color: chartColors.star1 }}>
                      1s: {stars1Count}
                    </span>
                  </div>
                ) : (
                  <div className="flex items-center justify-center sm:justify-start gap-2 text-[10px] font-mono tabular-nums text-[var(--text-muted)] pt-0.5">
                    <span className="font-semibold" style={{ color: chartColors.cssSector }}>
                      CSS: {cssCompleted}/20
                    </span>
                    <span className="text-[var(--text-faint)]">·</span>
                    <span className="font-semibold" style={{ color: chartColors.jsSector }}>
                      JS: {jsCompleted}/20
                    </span>
                  </div>
                )}
              </div>

              {/* ResponsiveContainer with Recharts */}
              <div className="flex-1 w-full min-w-0 h-20 min-h-[80px]">
                <ResponsiveContainer width="100%" height="100%">
                  {chartMode === 'distribution' ? (
                    <BarChart
                      data={starChartData}
                      layout="vertical"
                      margin={{ top: 2, right: 14, bottom: 2, left: 4 }}
                    >
                      <XAxis type="number" domain={[0, levels.length]} hide />
                      <YAxis
                        type="category"
                        dataKey="name"
                        tick={{ fill: chartColors.axis, fontSize: 10, fontFamily: 'monospace' }}
                        width={64}
                        axisLine={false}
                        tickLine={false}
                      />
                      <Tooltip
                        cursor={{
                          fill: themeMode === 'dark' ? 'rgba(255, 255, 255, 0.05)' : 'rgba(15, 23, 42, 0.06)',
                        }}
                        content={({ active, payload }) => {
                          if (active && payload && payload.length) {
                            const data = payload[0].payload as { label: string; count: number };
                            return (
                              <div className="p-2 bg-[var(--bg-panel)] border border-[var(--border-strong)] rounded-lg shadow-xl text-xs font-mono">
                                <div className="font-semibold text-[var(--text-primary)]">{data.label}</div>
                                <div className="text-[var(--accent-text)] mt-0.5 tabular-nums">
                                  {data.count} levels ({Math.round((data.count / levels.length) * 100)}%)
                                </div>
                              </div>
                            );
                          }
                          return null;
                        }}
                      />
                      <Bar dataKey="count" radius={[0, 4, 4, 0]} barSize={10}>
                        {starChartData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Bar>
                    </BarChart>
                  ) : (
                    <BarChart
                      data={sectorChartData}
                      layout="vertical"
                      margin={{ top: 2, right: 14, bottom: 2, left: 0 }}
                    >
                      <XAxis type="number" domain={[0, 20]} hide />
                      <YAxis
                        type="category"
                        dataKey="name"
                        tick={{ fill: chartColors.axis, fontSize: 10, fontFamily: 'monospace' }}
                        width={92}
                        axisLine={false}
                        tickLine={false}
                      />
                      <Tooltip
                        cursor={{
                          fill: themeMode === 'dark' ? 'rgba(255, 255, 255, 0.05)' : 'rgba(15, 23, 42, 0.06)',
                        }}
                        content={({ active, payload }) => {
                          if (active && payload && payload.length) {
                            const data = payload[0].payload as {
                              name: string;
                              completed: number;
                              total: number;
                              stars: number;
                              maxStars: number;
                            };
                            return (
                              <div className="p-2 bg-[var(--bg-panel)] border border-[var(--border-strong)] rounded-lg shadow-xl text-xs font-mono">
                                <div className="font-semibold text-[var(--text-primary)]">{data.name}</div>
                                <div className="text-[var(--accent-text)] mt-0.5 tabular-nums">
                                  {data.completed} of {data.total} completed ({Math.round((data.completed / data.total) * 100)}%)
                                </div>
                                <div className="text-[var(--warning-text)] mt-0.5 tabular-nums">
                                  {data.stars} of {data.maxStars} Stars earned
                                </div>
                              </div>
                            );
                          }
                          return null;
                        }}
                      />
                      <Bar dataKey="completed" radius={[0, 4, 4, 0]} barSize={12}>
                        {sectorChartData.map((entry, index) => (
                          <Cell key={`cell-sector-${index}`} fill={entry.color} />
                        ))}
                      </Bar>
                    </BarChart>
                  )}
                </ResponsiveContainer>
              </div>
            </div>

            {/* Filter bar */}
            <div className="px-3 sm:px-5 py-2 bg-[var(--bg-surface-soft)] border-b border-[var(--border-subtle)] flex items-center justify-between gap-2 sm:gap-3 flex-wrap">
              <div className="flex flex-wrap items-center gap-1 p-0.5 bg-[var(--bg-surface)] rounded-lg border border-[var(--border-subtle)] max-w-full">
                <button
                  onClick={() => setLevelFilter('all')}
                  className={`px-2.5 min-h-[40px] text-xs font-medium rounded-md transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[var(--focus-ring)] ${
                    levelFilter === 'all'
                      ? 'bg-[var(--accent)] text-[var(--accent-on)] shadow-sm'
                      : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  All (40)
                </button>
                <button
                  onClick={() => setLevelFilter('css')}
                  className={`px-2.5 min-h-[40px] text-xs font-medium rounded-md transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[var(--focus-ring)] ${
                    levelFilter === 'css'
                      ? 'bg-[var(--accent)] text-[var(--accent-on)] shadow-sm'
                      : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  Sector 1: CSS (1 to 20)
                </button>
                <button
                  onClick={() => setLevelFilter('js')}
                  className={`px-2.5 min-h-[40px] text-xs font-medium rounded-md transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[var(--focus-ring)] ${
                    levelFilter === 'js'
                      ? 'bg-[var(--accent)] text-[var(--accent-on)] shadow-sm'
                      : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  Sector 2: JS (21 to 40)
                </button>
              </div>

              <div className="text-[11px] text-[var(--text-muted)] flex items-center gap-1.5">
                <span>Solve levels in order to unlock the next challenge</span>
              </div>
            </div>

            {/* Levels Grid */}
            <div className="flex-1 overflow-y-auto p-3 sm:p-5 grid grid-cols-2 sm:grid-cols-4 md:grid-cols-5 gap-2.5 sm:gap-3 bg-[var(--bg-panel)]">
              {filteredLevels.map((lvl) => {
                const isCompleted = Boolean(progress.levels[lvl.id]?.completed);
                const isUnlocked = lvl.id <= maxUnlockedId;
                const isLocked = !isUnlocked;
                const isCurrent = lvl.id === currentLevelId;
                const stars = progress.levels[lvl.id]?.stars || 0;
                const bestTime = progress.levels[lvl.id]?.bestTimeSeconds;

                return (
                  <button
                    key={lvl.id}
                    type="button"
                    disabled={isLocked}
                    data-level-state={isLocked ? 'locked' : isCompleted ? 'completed' : 'open'}
                    onClick={() => {
                      if (isLocked) return;
                      onSelectLevel(lvl.id);
                      onClose();
                    }}
                    className={`relative p-3 rounded-xl border text-left flex flex-col justify-between transition-all focus-visible:outline-2 focus-visible:outline-[var(--focus-ring)] ${
                      isLocked
                        ? 'bg-[var(--bg-surface)] border-[var(--border-subtle)] opacity-55 cursor-not-allowed'
                        : isCurrent
                        ? 'bg-[var(--accent-soft)] border-[var(--accent)] ring-2 ring-[var(--accent-border)] cursor-pointer'
                        : isCompleted
                        ? 'bg-[var(--bg-surface)] border-[var(--success-border)] hover:border-[var(--success)] cursor-pointer'
                        : 'bg-[var(--bg-surface)] border-[var(--border-strong)] hover:border-[var(--accent)] cursor-pointer'
                    }`}
                    title={
                      isLocked
                        ? `Complete Level ${lvl.id - 1} to unlock`
                        : isCompleted
                        ? `Level ${lvl.id} completed (${stars} stars)`
                        : `Level ${lvl.id} open`
                    }
                  >
                    {/* Level number and status icon */}
                    <div className="flex items-center justify-between mb-1.5">
                      <span
                        className={`font-mono tabular-nums text-xs font-bold ${
                          isLocked
                            ? 'text-[var(--text-faint)]'
                            : isCurrent
                            ? 'text-[var(--accent-text)]'
                            : isCompleted
                            ? 'text-[var(--success-text)]'
                            : 'text-[var(--text-primary)]'
                        }`}
                      >
                        #{lvl.id}
                      </span>

                      {isLocked ? (
                        <Lock className="w-3.5 h-3.5 text-[var(--text-faint)]" aria-label="Locked" />
                      ) : isCompleted ? (
                        <CheckCircle2 className="w-3.5 h-3.5 text-[var(--success-text)]" aria-label="Completed" />
                      ) : (
                        <span className="text-[10px] font-mono font-semibold text-[var(--accent-text)] uppercase">
                          {isCurrent ? 'Current' : 'Open'}
                        </span>
                      )}
                    </div>

                    {/* Level Title */}
                    <div className="text-xs font-semibold text-[var(--text-primary)] line-clamp-2 mb-2 leading-snug">
                      {lvl.title}
                    </div>

                    {/* Stars and Best Time */}
                    <div className="flex items-center justify-between gap-1 mt-auto pt-1">
                      <div className="flex items-center gap-0.5">
                        {[1, 2, 3].map((starIdx) => (
                          <Star
                            key={starIdx}
                            className={`w-3 h-3 ${
                              isCompleted && starIdx <= stars
                                ? 'fill-[var(--warning-text)] text-[var(--warning-text)]'
                                : 'text-[var(--border-strong)]'
                            }`}
                          />
                        ))}
                      </div>

                      {bestTime !== undefined && (
                        <span
                          className="font-mono tabular-nums text-[10px] text-[var(--success-text)] flex items-center gap-0.5"
                          title={`Best Time: ${bestTime}s`}
                        >
                          <Timer className="w-2.5 h-2.5" />
                          {bestTime}s
                        </span>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          </>
        )}

        {/* ======================================================== */}
        {/* TAB 2: ACHIEVEMENTS SYSTEM */}
        {/* ======================================================== */}
        {mainTab === 'achievements' && (
          <div className="flex-1 flex flex-col min-h-0 overflow-hidden bg-[var(--bg-panel)]">
            {/* Achievement Summary Banner */}
            <div className="px-3 sm:px-5 py-3.5 bg-[var(--bg-surface)] border-b border-[var(--border-subtle)] flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-4">
              <div className="flex items-center gap-3 min-w-0">
                <div className="p-2.5 rounded-xl bg-[var(--warning-soft)] border border-[var(--warning-border)] text-[var(--warning-text)] shrink-0">
                  <Trophy className="w-6 h-6" />
                </div>
                <div className="min-w-0">
                  <div className="text-sm font-bold text-[var(--text-primary)] flex flex-wrap items-center gap-2">
                    <span className="font-display">Academy Hall of Fame</span>
                    <span className="px-2 py-0.5 rounded-full bg-[var(--warning-soft)] text-[var(--warning-text)] font-mono tabular-nums text-[11px] font-semibold border border-[var(--warning-border)]">
                      {achievementStats.unlocked} of {achievementStats.total} Unlocked
                    </span>
                  </div>
                  <div className="text-xs text-[var(--text-muted)] mt-0.5">
                    Complete milestone challenges across speed, accuracy, streaks, and curriculum mastery.
                  </div>
                </div>
              </div>

              {/* Progress bar */}
              <div className="w-full sm:w-48 space-y-1">
                <div className="flex justify-between text-[11px] font-mono tabular-nums text-[var(--text-muted)]">
                  <span>Overall Mastery</span>
                  <span className="text-[var(--warning-text)] font-bold">{achievementStats.percentage}%</span>
                </div>
                <div className="w-full h-2 rounded-full bg-[var(--bg-elevated)] overflow-hidden">
                  <div
                    className="h-full bg-[var(--warning)] rounded-full transition-all duration-500"
                    style={{ width: `${achievementStats.percentage}%` }}
                  />
                </div>
              </div>
            </div>

            {/* Category Filter Pills */}
            <div className="px-3 sm:px-5 py-2 bg-[var(--bg-surface-soft)] border-b border-[var(--border-subtle)] flex flex-wrap items-center gap-1.5 text-xs">
              {(['all', 'progress', 'mastery', 'streak', 'speed'] as const).map((cat) => (
                <button
                  key={cat}
                  onClick={() => setAchievementCategory(cat)}
                  className={`px-3 min-h-[40px] rounded-md capitalize font-medium transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-[var(--focus-ring)] ${
                    achievementCategory === cat
                      ? 'bg-[var(--accent)] text-[var(--accent-on)] shadow-sm'
                      : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {cat === 'all' ? 'All Milestones' : cat}
                </button>
              ))}
            </div>

            {/* Achievements Grid */}
            <div className="flex-1 overflow-y-auto p-3 sm:p-5 grid grid-cols-1 md:grid-cols-2 gap-3.5">
              {filteredAchievements.map((ach) => {
                const isUnlocked = ach.isUnlocked(progress);
                const { current, max } = ach.getProgress(progress);
                const percent = Math.min(100, Math.round((current / max) * 100));

                return (
                  <div
                    key={ach.id}
                    className={`p-4 rounded-xl border flex items-start gap-3.5 transition-all ${
                      isUnlocked
                        ? 'bg-[var(--warning-soft)] border-[var(--warning-border)] shadow-sm'
                        : 'bg-[var(--bg-surface)] border-[var(--border-subtle)]'
                    }`}
                  >
                    {/* Achievement Icon */}
                    <div
                      className={`p-2.5 rounded-xl border shrink-0 transition-transform ${
                        isUnlocked
                          ? 'bg-[var(--warning)] text-white border-[var(--warning-border)] shadow-sm'
                          : 'bg-[var(--bg-surface-soft)] text-[var(--text-faint)] border-[var(--border-subtle)]'
                      }`}
                    >
                      {getAchievementIcon(ach.icon)}
                    </div>

                    {/* Achievement Body */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2 mb-1">
                        <div className="font-semibold text-xs sm:text-sm text-[var(--text-primary)] flex items-center gap-2 truncate">
                          <span className="truncate">{ach.title}</span>
                          <span className="text-[10px] font-mono uppercase px-1.5 py-0.5 rounded bg-[var(--bg-elevated)] text-[var(--text-muted)] font-normal shrink-0">
                            {ach.category}
                          </span>
                        </div>

                        {isUnlocked ? (
                          <span className="px-2 py-0.5 rounded text-[10px] font-semibold font-mono bg-[var(--success-soft)] text-[var(--success-text)] border border-[var(--success-border)] shrink-0 flex items-center gap-1">
                            <CheckCircle2 className="w-3 h-3" />
                            <span>Unlocked</span>
                          </span>
                        ) : (
                          <span className="px-2 py-0.5 rounded text-[10px] font-mono tabular-nums text-[var(--text-muted)] bg-[var(--bg-surface-soft)] border border-[var(--border-subtle)] shrink-0">
                            {current}/{max}
                          </span>
                        )}
                      </div>

                      <div className="text-xs text-[var(--text-secondary)] leading-relaxed mb-2.5">
                        {ach.description}
                      </div>

                      {/* Mini Progress Bar */}
                      <div className="space-y-1">
                        <div className="w-full h-1.5 rounded-full bg-[var(--bg-elevated)] overflow-hidden">
                          <div
                            className={`h-full rounded-full transition-all duration-300 ${
                              isUnlocked ? 'bg-[var(--warning)]' : 'bg-[var(--accent)]'
                            }`}
                            style={{ width: `${percent}%` }}
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Modal Footer */}
        <div className="px-3 sm:px-5 py-2 bg-[var(--bg-panel-header)] border-t border-[var(--border-subtle)] text-xs text-[var(--text-muted)] flex items-center justify-between flex-wrap gap-2">
          <span className="tabular-nums">
            {completedIds.length} of 40 levels completed · {totalStars} stars earned
          </span>
          <div className="flex items-center gap-3">
            <button
              onClick={() => {
                onSelectLevel(nextTargetLevelId);
                onClose();
              }}
              className="min-h-[40px] px-2 text-xs font-semibold text-[var(--success-text)] hover:underline flex items-center gap-1 cursor-pointer rounded focus-visible:outline-2 focus-visible:outline-[var(--focus-ring)]"
            >
              <span>Open Level {nextTargetLevelId}</span>
              <ArrowRight className="w-3 h-3" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
