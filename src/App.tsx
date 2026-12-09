import React, { useState, useEffect, useMemo, useCallback, useRef } from 'react';
import { levels } from './data/levels.ts';
import { Level, ThemePreset, UserProgressData, CheckResult } from './types.ts';
import { loadProgress, saveProgress, resetAllProgress } from './utils/storage.ts';
import { sound } from './utils/audio.ts';
import {
  validateCssSyntax,
  validateJsSyntax,
  runLevelSelfTests,
} from './utils/sandboxHarness.ts';
import { InstructionPane } from './components/InstructionPane.tsx';
import { CodeEditor } from './components/CodeEditor.tsx';
import { PreviewPane } from './components/PreviewPane.tsx';
import { LevelMapModal } from './components/LevelMapModal.tsx';
import { IntroModal } from './components/IntroModal.tsx';
import { CelebrationModal } from './components/CelebrationModal.tsx';
import { VictoryModal } from './components/VictoryModal.tsx';
import { ThemePicker } from './components/ThemePicker.tsx';
import {
  Volume2,
  VolumeX,
  Sun,
  Moon,
  Map,
  HelpCircle,
  ChevronLeft,
  ChevronRight,
  Star,
  Flame,
} from 'lucide-react';

export default function App() {
  const [progress, setProgress] = useState<UserProgressData>(() => loadProgress());

  const maxUnlockedOnInit = useMemo(() => {
    const completed = Object.keys(progress.levels)
      .map(Number)
      .filter((id) => Boolean(progress.levels[id]?.completed));
    const maxDone = completed.length > 0 ? Math.max(...completed) : 0;
    return Math.min(levels.length, maxDone + 1);
  }, [progress.levels]);

  const [currentLevelId, setCurrentLevelId] = useState<number>(() => {
    const saved = progress.currentLevelId || 1;
    const completed = Object.keys(progress.levels)
      .map(Number)
      .filter((id) => Boolean(progress.levels[id]?.completed));
    const maxDone = completed.length > 0 ? Math.max(...completed) : 0;
    const maxUnlocked = Math.min(levels.length, maxDone + 1);
    return Math.max(1, Math.min(saved, maxUnlocked));
  });

  const [showLevelMap, setShowLevelMap] = useState<boolean>(false);
  const [showIntro, setShowIntro] = useState<boolean>(() => !progress.hasSeenIntro);
  const [celebrationData, setCelebrationData] = useState<{
    stars: number;
    feedback: string;
    streak?: number;
  } | null>(null);
  const [showVictory, setShowVictory] = useState<boolean>(false);
  const [failedTries, setFailedTries] = useState<number>(0);
  const [syntaxError, setSyntaxError] = useState<{ line: number; message: string } | null>(null);
  const [runtimeError, setRuntimeError] = useState<{ line: number; message: string } | null>(null);
  const [runTrigger, setRunTrigger] = useState<number>(0);
  const [levelStartTime, setLevelStartTime] = useState<number>(() => Date.now());

  const currentLevel: Level = useMemo(() => {
    return levels.find((l) => l.id === currentLevelId) || levels[0];
  }, [currentLevelId]);

  const savedLevelProgress = progress.levels[currentLevel.id];
  const [playerCode, setPlayerCode] = useState<string>(() => {
    return savedLevelProgress?.savedCode ?? currentLevel.starterEditable;
  });

  const [hintsUsed, setHintsUsed] = useState<number>(() => {
    return savedLevelProgress?.hintsUsed ?? 0;
  });

  const isSolved = Boolean(savedLevelProgress?.completed);
  const progressLevelsRef = useRef(progress.levels);
  progressLevelsRef.current = progress.levels;

  // Apply active theme preset and mode attributes to document root
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', progress.themePreset);
    document.documentElement.setAttribute('data-mode', progress.theme);
  }, [progress.theme, progress.themePreset]);

  // Expose self-test runner for verification & development diagnostics
  useEffect(() => {
    const win = window as unknown as Record<string, unknown>;
    win.__runLevelSelfTests = () => runLevelSelfTests(levels);
    return () => {
      delete win.__runLevelSelfTests;
    };
  }, []);

  // Sync code and reset per-level failedTries whenever level changes
  useEffect(() => {
    const lvlProg = progressLevelsRef.current[currentLevel.id];
    setPlayerCode(lvlProg?.savedCode ?? currentLevel.starterEditable);
    setHintsUsed(lvlProg?.hintsUsed ?? 0);
    setFailedTries(0);
    setSyntaxError(null);
    setRuntimeError(null);
    setLevelStartTime(Date.now());
  }, [currentLevel.id, currentLevel.starterEditable]);

  // Persist progress to localStorage whenever it changes
  useEffect(() => {
    saveProgress(progress);
  }, [progress]);

  // Validate syntax whenever playerCode or currentLevel changes
  useEffect(() => {
    if (currentLevel.section === 'js') {
      setSyntaxError(
        validateJsSyntax(currentLevel.starterPrefix, playerCode, currentLevel.starterSuffix)
      );
    } else {
      setSyntaxError(
        validateCssSyntax(currentLevel.starterPrefix, playerCode, currentLevel.starterSuffix)
      );
    }
  }, [currentLevel.section, currentLevel.starterPrefix, currentLevel.starterSuffix, playerCode]);

  // Handle code change
  const handleCodeChange = (newCode: string) => {
    setPlayerCode(newCode);
    setRuntimeError(null);
    sound.click(progress.soundEnabled);

    setProgress((prev) => ({
      ...prev,
      levels: {
        ...prev.levels,
        [currentLevel.id]: {
          completed: prev.levels[currentLevel.id]?.completed || false,
          stars: prev.levels[currentLevel.id]?.stars || 0,
          savedCode: newCode,
          hintsUsed: hintsUsed,
          failedTries: failedTries,
          bestTimeSeconds: prev.levels[currentLevel.id]?.bestTimeSeconds,
        },
      },
    }));
  };

  // Handle using a hint
  const handleUseHint = () => {
    if (hintsUsed < 3) {
      const nextHints = hintsUsed + 1;
      setHintsUsed(nextHints);
      sound.click(progress.soundEnabled);

      setProgress((prev) => ({
        ...prev,
        hintlessStreak: 0,
        levels: {
          ...prev.levels,
          [currentLevel.id]: {
            completed: prev.levels[currentLevel.id]?.completed || false,
            stars: prev.levels[currentLevel.id]?.stars || 0,
            savedCode: playerCode,
            hintsUsed: nextHints,
            failedTries: failedTries,
            bestTimeSeconds: prev.levels[currentLevel.id]?.bestTimeSeconds,
          },
        },
      }));
    }
  };

  // Apply solution directly (counts as using all 3 hints for stars -> 1 star)
  const handleApplySolution = () => {
    setPlayerCode(currentLevel.solution);
    setHintsUsed(3);
    setRuntimeError(null);
    sound.click(progress.soundEnabled);
    setProgress((prev) => ({
      ...prev,
      hintlessStreak: 0,
      levels: {
        ...prev.levels,
        [currentLevel.id]: {
          completed: prev.levels[currentLevel.id]?.completed || false,
          stars: prev.levels[currentLevel.id]?.stars || 0,
          savedCode: currentLevel.solution,
          hintsUsed: 3,
          failedTries: failedTries,
          bestTimeSeconds: prev.levels[currentLevel.id]?.bestTimeSeconds,
        },
      },
    }));
  };

  // Reset current level code
  const handleResetCode = () => {
    setPlayerCode(currentLevel.starterEditable);
    setRuntimeError(null);
    sound.click(progress.soundEnabled);
  };

  // When a check fails on an explicit run
  const handleFail = useCallback(() => {
    setFailedTries((prev) => prev + 1);
  }, []);

  // When check succeeds
  const handleSolve = useCallback(
    (result: CheckResult) => {
      sound.success(progress.soundEnabled);

      // Star calculation: 3 stars no hints, 2 stars 1 hint, 1 star 2+ hints or Show Solution
      const isHintless = hintsUsed === 0;
      const starsEarned = isHintless ? 3 : hintsUsed === 1 ? 2 : 1;
      const existingStars = progress.levels[currentLevel.id]?.stars || 0;
      const finalStars = Math.max(existingStars, starsEarned);

      // Hintless streak tracking
      const currentStreak = progress.hintlessStreak || 0;
      const nextStreak = isHintless ? currentStreak + 1 : 0;
      const nextBestStreak = Math.max(progress.bestStreak || 0, nextStreak);

      // Level time tracking
      const timeTaken = Math.max(1, Math.round((Date.now() - levelStartTime) / 1000));
      const prevBest = progress.levels[currentLevel.id]?.bestTimeSeconds;
      const finalBestTime = prevBest !== undefined ? Math.min(prevBest, timeTaken) : timeTaken;

      setProgress((prev) => ({
        ...prev,
        hintlessStreak: nextStreak,
        bestStreak: nextBestStreak,
        levels: {
          ...prev.levels,
          [currentLevel.id]: {
            completed: true,
            stars: finalStars,
            savedCode: playerCode,
            hintsUsed: hintsUsed,
            failedTries: failedTries,
            bestTimeSeconds: finalBestTime,
          },
        },
      }));

      setCelebrationData({
        stars: finalStars,
        feedback: result.feedback,
        streak: nextStreak,
      });
    },
    [
      currentLevel.id,
      failedTries,
      hintsUsed,
      levelStartTime,
      playerCode,
      progress.bestStreak,
      progress.hintlessStreak,
      progress.levels,
      progress.soundEnabled,
    ]
  );

  // Navigate to Next Level (only allowed if current level is solved or next level is already unlocked)
  const handleNextLevel = useCallback(() => {
    const canAdvance = isSolved || Boolean(celebrationData) || currentLevel.id < maxUnlockedOnInit;
    if (!canAdvance) return;

    setCelebrationData(null);
    sound.click(progress.soundEnabled);

    if (currentLevel.id < levels.length) {
      const nextId = currentLevel.id + 1;
      setCurrentLevelId(nextId);
      setProgress((prev) => ({
        ...prev,
        currentLevelId: nextId,
      }));
    } else {
      setShowVictory(true);
    }
  }, [celebrationData, currentLevel.id, isSolved, maxUnlockedOnInit, progress.soundEnabled]);

  // Global Keyboard Shortcuts:
  // - Ctrl+Enter (or Cmd+Enter): Trigger Run/Check
  // - Alt+N: Advance to Next Level when unlocked
  useEffect(() => {
    const handleGlobalKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
        e.preventDefault();
        setRunTrigger((prev) => prev + 1);
        return;
      }

      if (e.altKey && (e.key === 'n' || e.key === 'N')) {
        e.preventDefault();
        if (isSolved || currentLevel.id < maxUnlockedOnInit) {
          handleNextLevel();
        }
        return;
      }

      if (isSolved && e.key === 'Enter' && !e.ctrlKey && !e.metaKey && !e.altKey) {
        const isEditing =
          document.activeElement?.tagName === 'TEXTAREA' ||
          document.activeElement?.tagName === 'INPUT';
        if (!isEditing) {
          e.preventDefault();
          handleNextLevel();
          return;
        }
      }
    };

    window.addEventListener('keydown', handleGlobalKeyDown);
    return () => window.removeEventListener('keydown', handleGlobalKeyDown);
  }, [currentLevel.id, handleNextLevel, isSolved, maxUnlockedOnInit]);

  // Jump to specific unlocked level
  const handleSelectLevel = (levelId: number) => {
    if (levelId < 1 || levelId > maxUnlockedOnInit) return;
    sound.click(progress.soundEnabled);
    setCurrentLevelId(levelId);
    setProgress((prev) => ({
      ...prev,
      currentLevelId: levelId,
    }));
  };

  // Reset entire progress
  const handleResetAllProgress = () => {
    const fresh = resetAllProgress();
    setProgress(fresh);
    setCurrentLevelId(1);
    setPlayerCode(levels[0].starterEditable);
    setHintsUsed(0);
    setFailedTries(0);
    setSyntaxError(null);
    setRuntimeError(null);
    setCelebrationData(null);
    setShowVictory(false);
    sound.click(fresh.soundEnabled);
  };

  // Toggle Sound
  const toggleSound = () => {
    const nextSound = !progress.soundEnabled;
    setProgress((prev) => ({ ...prev, soundEnabled: nextSound }));
    if (nextSound) {
      sound.click(true);
    }
  };

  // Toggle Theme Mode (light / dark)
  const toggleTheme = () => {
    const nextTheme = progress.theme === 'dark' ? 'light' : 'dark';
    setProgress((prev) => ({ ...prev, theme: nextTheme }));
  };

  const handleSelectThemeMode = (nextMode: 'light' | 'dark') => {
    sound.click(progress.soundEnabled);
    setProgress((prev) => ({ ...prev, theme: nextMode }));
  };

  const handleSelectThemePreset = (nextPreset: ThemePreset) => {
    sound.click(progress.soundEnabled);
    setProgress((prev) => ({ ...prev, themePreset: nextPreset }));
  };

  // Close Intro
  const handleStartFromIntro = () => {
    setShowIntro(false);
    setProgress((prev) => ({ ...prev, hasSeenIntro: true }));
    sound.click(progress.soundEnabled);
  };

  const totalEarnedStars = Object.values(progress.levels).reduce(
    (acc, lvl) => acc + (lvl.stars || 0),
    0
  );

  const canGoNext = currentLevel.id < maxUnlockedOnInit && currentLevel.id < levels.length;

  return (
    <div className="min-h-screen flex flex-col font-sans bg-[var(--bg-app)] text-[var(--text-primary)] transition-colors duration-150">
      {/* Top Bar */}
      <header className="relative flex flex-wrap items-center justify-between gap-2 sm:gap-6 px-2.5 sm:px-5 py-2 sm:py-3 border-b border-[var(--border-subtle)] bg-[var(--bg-header)] shrink-0 select-none transition-colors duration-150">
        {/* Brand wordmark */}
        <div className="flex items-center gap-2 sm:gap-3 whitespace-nowrap shrink-0">
          <div className="w-8 h-8 rounded-lg bg-[var(--accent)] text-[var(--accent-on)] flex items-center justify-center font-bold shadow-xs font-mono text-sm">
            B
          </div>
          <span className="font-display text-sm sm:text-base font-bold tracking-tight text-[var(--text-primary)]">
            Bit by Bit
          </span>
        </div>

        {/* Navigation Links / Stepper */}
        <nav className="hidden md:flex items-center gap-5 text-xs font-medium text-[var(--text-muted)]">
          <button
            onClick={() => handleSelectLevel(1)}
            className={`whitespace-nowrap shrink-0 transition-colors cursor-pointer rounded focus-visible:outline-2 focus-visible:outline-[var(--focus-ring)] ${
              currentLevel.section === 'css'
                ? 'text-[var(--accent-text)] font-semibold'
                : 'hover:text-[var(--text-primary)]'
            }`}
          >
            Sector 1: CSS (1 to 20)
          </button>
          <span className="text-[var(--border-strong)]">/</span>
          <button
            onClick={() => handleSelectLevel(21)}
            disabled={maxUnlockedOnInit < 21}
            title={maxUnlockedOnInit < 21 ? 'Complete Level 20 to unlock Sector 2' : 'Jump to Level 21'}
            className={`whitespace-nowrap shrink-0 transition-colors rounded focus-visible:outline-2 focus-visible:outline-[var(--focus-ring)] ${
              maxUnlockedOnInit < 21
                ? 'opacity-45 cursor-not-allowed'
                : currentLevel.section === 'js'
                ? 'text-[var(--accent-text)] font-semibold cursor-pointer'
                : 'hover:text-[var(--text-primary)] cursor-pointer'
            }`}
          >
            Sector 2: JavaScript (21 to 40)
          </button>
          <span className="text-[var(--border-strong)]">/</span>
          <div className="flex items-center gap-1.5 font-mono tabular-nums text-[var(--warning-text)] whitespace-nowrap shrink-0">
            <Star className="w-3.5 h-3.5 fill-current" />
            <span>{totalEarnedStars} / 120 Stars</span>
          </div>
          <span className="text-[var(--border-strong)]">/</span>
          <div
            className={`flex items-center gap-1.5 font-mono tabular-nums whitespace-nowrap shrink-0 transition-colors ${
              progress.hintlessStreak > 0 ? 'text-[var(--warning-text)] font-semibold' : 'text-[var(--text-faint)]'
            }`}
            title="Hintless Streak: Levels solved in a row without using hints"
          >
            <Flame
              className={`w-3.5 h-3.5 ${
                progress.hintlessStreak > 0 ? 'fill-current' : 'text-[var(--text-faint)]'
              }`}
            />
            <span>{progress.hintlessStreak} Streak</span>
          </div>

          <span className="text-[var(--border-strong)]">/</span>

          {/* Desktop Level Quick Stepper */}
          <div className="flex items-center gap-1 bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-lg p-0.5 font-mono tabular-nums text-xs">
            <button
              onClick={() => currentLevel.id > 1 && handleSelectLevel(currentLevel.id - 1)}
              disabled={currentLevel.id <= 1}
              className="p-1 text-[var(--text-muted)] hover:text-[var(--text-primary)] disabled:opacity-30 rounded transition-colors cursor-pointer disabled:cursor-not-allowed focus-visible:outline-2 focus-visible:outline-[var(--focus-ring)]"
              title="Previous Level"
              aria-label="Previous Level"
            >
              <ChevronLeft className="w-3.5 h-3.5" />
            </button>
            <span className="px-1.5 text-[11px] font-semibold text-[var(--text-secondary)]">
              Lvl {currentLevel.id}/40
            </span>
            <button
              onClick={() => canGoNext && handleSelectLevel(currentLevel.id + 1)}
              disabled={!canGoNext}
              className="p-1 text-[var(--accent-text)] hover:opacity-80 disabled:opacity-30 rounded transition-colors cursor-pointer disabled:cursor-not-allowed focus-visible:outline-2 focus-visible:outline-[var(--focus-ring)]"
              title={canGoNext ? 'Next Unlocked Level' : 'Solve current level to unlock next'}
              aria-label="Next Unlocked Level"
            >
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </nav>

        {/* Primary Action & Controls */}
        <div className="flex items-center gap-1.5 sm:gap-2 flex-wrap min-w-0">
          <button
            onClick={() => setShowLevelMap(true)}
            aria-label={`Level Map (${currentLevel.id} of 40)`}
            className="flex items-center gap-1.5 px-2.5 sm:px-3 min-h-[40px] text-xs font-semibold tabular-nums text-[var(--text-primary)] bg-[var(--bg-surface-soft)] hover:bg-[var(--bg-elevated)] border border-[var(--border-subtle)] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[var(--focus-ring)]"
          >
            <Map className="w-3.5 h-3.5 text-[var(--accent-text)] shrink-0" />
            <span className="min-[600px]:hidden">{currentLevel.id}/40</span>
            <span className="hidden min-[600px]:inline">Level Map ({currentLevel.id}/40)</span>
          </button>

          <ThemePicker
            preset={progress.themePreset}
            mode={progress.theme}
            onSelectPreset={handleSelectThemePreset}
            onSelectMode={handleSelectThemeMode}
          />

          <button
            onClick={toggleSound}
            className="min-w-[40px] min-h-[40px] flex items-center justify-center p-2 text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-elevated)] rounded-lg transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[var(--focus-ring)]"
            title={progress.soundEnabled ? 'Mute Sound' : 'Enable Sound'}
            aria-label={progress.soundEnabled ? 'Mute Sound' : 'Enable Sound'}
          >
            {progress.soundEnabled ? (
              <Volume2 className="w-4 h-4 text-[var(--success-text)]" />
            ) : (
              <VolumeX className="w-4 h-4 text-[var(--text-faint)]" />
            )}
          </button>

          <button
            onClick={toggleTheme}
            className="min-w-[40px] min-h-[40px] flex items-center justify-center p-2 text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-elevated)] rounded-lg transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[var(--focus-ring)]"
            title={progress.theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            aria-label="Toggle Theme"
          >
            {progress.theme === 'dark' ? (
              <Sun className="w-4 h-4 text-[var(--warning-text)]" />
            ) : (
              <Moon className="w-4 h-4 text-[var(--accent-text)]" />
            )}
          </button>

          <button
            onClick={() => setShowIntro(true)}
            className="min-w-[40px] min-h-[40px] flex items-center justify-center p-2 text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-elevated)] rounded-lg transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[var(--focus-ring)]"
            title="How to Play"
            aria-label="How to Play"
          >
            <HelpCircle className="w-4 h-4" />
          </button>
        </div>
      </header>

      {/* Level Quick Nav Strip on Mobile / Tablet */}
      <div className="flex md:hidden items-center justify-between gap-2 px-3 py-1 bg-[var(--bg-panel-header)] border-b border-[var(--border-subtle)] text-xs">
        <button
          onClick={() => currentLevel.id > 1 && handleSelectLevel(currentLevel.id - 1)}
          disabled={currentLevel.id <= 1}
          className="flex items-center gap-1 px-2 min-h-[40px] text-[var(--text-muted)] hover:text-[var(--text-primary)] disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed rounded focus-visible:outline-2 focus-visible:outline-[var(--focus-ring)]"
        >
          <ChevronLeft className="w-3.5 h-3.5" /> Prev
        </button>
        <div className="flex items-center gap-2 min-w-0">
          <span className="font-semibold text-[var(--text-primary)] font-mono tabular-nums truncate">
            Level {currentLevel.id} of 40
          </span>
          <div
            className={`flex items-center gap-1 font-mono tabular-nums text-[11px] shrink-0 ${
              progress.hintlessStreak > 0 ? 'text-[var(--warning-text)] font-semibold' : 'text-[var(--text-faint)]'
            }`}
            title="Hintless Streak"
          >
            <Flame
              className={`w-3 h-3 ${
                progress.hintlessStreak > 0 ? 'fill-current' : 'text-[var(--text-faint)]'
              }`}
            />
            <span>{progress.hintlessStreak}</span>
          </div>
        </div>
        <button
          onClick={() => canGoNext && handleSelectLevel(currentLevel.id + 1)}
          disabled={!canGoNext}
          className="flex items-center gap-1 px-2 min-h-[40px] text-[var(--text-muted)] hover:text-[var(--text-primary)] disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed rounded focus-visible:outline-2 focus-visible:outline-[var(--focus-ring)]"
        >
          Next <ChevronRight className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* 3-Panel Main Game Arena */}
      <main className="flex-1 p-2.5 sm:p-4 grid grid-cols-1 lg:grid-cols-12 gap-3 sm:gap-4 overflow-y-auto lg:overflow-hidden max-w-[1720px] mx-auto w-full">
        {/* Left Panel: Level Info & Tasks */}
        <div className="lg:col-span-4 min-h-[340px] min-w-0 lg:h-full flex flex-col">
          <InstructionPane
            level={currentLevel}
            hintsUsed={hintsUsed}
            failedTries={failedTries}
            onUseHint={handleUseHint}
            onApplySolution={handleApplySolution}
            isSolved={isSolved}
            earnedStars={savedLevelProgress?.stars}
            bestTimeSeconds={savedLevelProgress?.bestTimeSeconds}
          />
        </div>

        {/* Middle Panel: Code Editor */}
        <div className="lg:col-span-4 min-h-[340px] min-w-0 lg:h-full flex flex-col">
          <CodeEditor
            prefix={currentLevel.starterPrefix}
            code={playerCode}
            suffix={currentLevel.starterSuffix}
            language={currentLevel.language}
            onChange={handleCodeChange}
            syntaxError={syntaxError || runtimeError}
            onRun={() => setRunTrigger((prev) => prev + 1)}
          />
        </div>

        {/* Right Panel: Live Preview & Verification */}
        <div className="lg:col-span-4 min-h-[380px] min-w-0 lg:h-full flex flex-col">
          <PreviewPane
            level={currentLevel}
            playerCode={playerCode}
            isSolved={isSolved}
            onSolve={handleSolve}
            onFail={handleFail}
            onNextLevel={handleNextLevel}
            onResetCode={handleResetCode}
            onRuntimeError={setRuntimeError}
            soundEnabled={progress.soundEnabled}
            runTrigger={runTrigger}
          />
        </div>
      </main>

      {/* Modals & Overlays */}
      {showLevelMap && (
        <LevelMapModal
          levels={levels}
          progress={progress}
          currentLevelId={currentLevel.id}
          themePreset={progress.themePreset}
          themeMode={progress.theme}
          onSelectLevel={handleSelectLevel}
          onResetProgress={handleResetAllProgress}
          onClose={() => setShowLevelMap(false)}
        />
      )}

      {showIntro && <IntroModal onStart={handleStartFromIntro} />}

      {celebrationData && (
        <CelebrationModal
          levelId={currentLevel.id}
          levelTitle={currentLevel.title}
          stars={celebrationData.stars}
          streak={celebrationData.streak}
          feedback={celebrationData.feedback}
          onNextLevel={handleNextLevel}
          onClose={() => setCelebrationData(null)}
        />
      )}

      {showVictory && (
        <VictoryModal
          progress={progress}
          onRestart={handleResetAllProgress}
          onClose={() => setShowVictory(false)}
        />
      )}
    </div>
  );
}
