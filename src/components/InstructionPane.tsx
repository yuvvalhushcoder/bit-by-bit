import React, { useState, useEffect } from 'react';
import { Level } from '../types.ts';
import { BitRobot } from './BitRobot.tsx';
import { Lightbulb, Star, HelpCircle, Check, Eye, Timer } from 'lucide-react';

interface InstructionPaneProps {
  level: Level;
  hintsUsed: number;
  failedTries: number;
  onUseHint: () => void;
  onApplySolution: () => void;
  isSolved: boolean;
  earnedStars?: number;
  bestTimeSeconds?: number;
}

export function getParTime(level: Level): number {
  if (level.parTimeSeconds) return level.parTimeSeconds;
  if (level.id <= 10) return 45;
  if (level.id <= 20) return 60;
  if (level.id <= 34) return 60;
  if (level.id <= 39) return 90;
  return 120;
}

export function formatTime(seconds: number): string {
  if (seconds < 60) return `${seconds}s`;
  const mins = Math.floor(seconds / 60);
  const rem = seconds % 60;
  return rem === 0 ? `${mins}m` : `${mins}m ${rem}s`;
}

export function InstructionPane({
  level,
  hintsUsed,
  failedTries,
  onUseHint,
  onApplySolution,
  isSolved,
  earnedStars,
  bestTimeSeconds,
}: InstructionPaneProps) {
  const [showSolutionConfirm, setShowSolutionConfirm] = useState(false);
  const [showHowToSolve, setShowHowToSolve] = useState(level.id === 1);

  useEffect(() => {
    setShowSolutionConfirm(false);
  }, [level.id]);

  const parTime = getParTime(level);
  const isUnderPar = bestTimeSeconds !== undefined && bestTimeSeconds <= parTime;

  // Bit's mood based on progress
  const robotMood = isSolved
    ? 'happy'
    : failedTries > 1
    ? 'confused'
    : hintsUsed > 0
    ? 'thinking'
    : 'normal';

  // Calculate current star rating potential
  const potentialStars = hintsUsed === 0 ? 3 : hintsUsed === 1 ? 2 : 1;
  const displayStars = isSolved ? (earnedStars ?? potentialStars) : potentialStars;

  return (
    <div className="flex flex-col h-full bg-[var(--bg-panel)] rounded-xl border border-[var(--border-subtle)] overflow-hidden shadow-xs transition-colors duration-150">
      {/* Top Level Banner */}
      <div className="px-3 sm:px-5 py-3.5 sm:py-4 border-b border-[var(--border-subtle)] bg-[var(--bg-panel-header)] flex items-center justify-between gap-2">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs font-semibold tracking-wide text-[var(--accent-text)] mb-1">
            <span>{level.section === 'css' ? 'CSS Fundamentals' : 'JavaScript Logic'}</span>
            <span className="text-[var(--border-strong)]" aria-hidden="true">·</span>
            <span className="text-[var(--text-muted)] tabular-nums">Level {level.id} of 40</span>
          </div>
          <h1 className="font-display text-base sm:text-lg font-bold text-[var(--text-primary)] tracking-tight break-words">
            {level.title}
          </h1>

          {/* Best Time Display if player finished under par time */}
          {isUnderPar && (
            <div className="flex items-center gap-1.5 text-xs text-[var(--success-text)] font-mono tabular-nums mt-1 font-semibold">
              <Timer className="w-3.5 h-3.5" />
              <span>Best Time: {formatTime(bestTimeSeconds)}</span>
              <span className="text-[var(--border-strong)]" aria-hidden="true">·</span>
              <span className="text-[var(--text-faint)] font-normal text-[11px]">Par: {formatTime(parTime)}</span>
            </div>
          )}
        </div>

        {/* Robot Avatar and Stars */}
        <div className="flex flex-col items-end gap-1.5 shrink-0">
          <BitRobot mood={robotMood} size={42} powered={isSolved} />
          <div className="flex items-center gap-0.5 text-[var(--warning-text)]" title={`${displayStars} Stars`}>
            {[1, 2, 3].map((starIndex) => (
              <Star
                key={starIndex}
                className={`w-3.5 h-3.5 ${
                  starIndex <= displayStars
                    ? 'fill-current text-[var(--warning-text)]'
                    : 'text-[var(--border-strong)]'
                }`}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 overflow-y-auto p-3.5 sm:p-5 space-y-5 text-sm">
        {/* Quick How to Solve Assistant */}
        <div className="p-3 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-xs">
          <div className="flex items-center justify-between gap-2">
            <button
              onClick={() => setShowHowToSolve((prev) => !prev)}
              className="flex items-center gap-1.5 min-h-[40px] font-semibold text-[var(--accent-text)] hover:opacity-80 transition-opacity cursor-pointer text-left rounded focus-visible:outline-2 focus-visible:outline-[var(--focus-ring)]"
            >
              <HelpCircle className="w-3.5 h-3.5 shrink-0" />
              <span>How to Solve {level.section === 'css' ? 'CSS' : 'JS'} Levels</span>
            </button>
            <button
              onClick={() => setShowHowToSolve((prev) => !prev)}
              className="min-h-[40px] px-2 text-[11px] text-[var(--text-muted)] hover:text-[var(--text-primary)] cursor-pointer shrink-0 rounded focus-visible:outline-2 focus-visible:outline-[var(--focus-ring)]"
            >
              {showHowToSolve ? 'Hide guide' : 'Show steps'}
            </button>
          </div>

          {showHowToSolve && (
            <div className="mt-2.5 pt-2.5 border-t border-[var(--border-subtle)] space-y-1.5 text-[var(--text-secondary)] leading-relaxed text-[11px]">
              <div>1. Type only between the locked lines in the code editor.</div>
              <div>
                {level.section === 'css'
                  ? '2. CSS updates live. Match your styled box to the faint target outline.'
                  : '2. Click Run Code (or press Ctrl+Enter) to run your JavaScript.'}
              </div>
              <div>3. When solved, click Next Level (or press Enter or Alt+N) to move on.</div>
            </div>
          )}
        </div>

        {/* Concept Explanation */}
        <section className="space-y-2">
          <h2 className="text-xs font-semibold tracking-wider text-[var(--text-muted)] uppercase">Concept</h2>
          <p className="text-[var(--text-secondary)] leading-relaxed">{level.concept}</p>

          {/* Tiny Code Example */}
          {level.example && (
            <div className="mt-2.5 p-3 rounded-lg bg-[var(--bg-surface)] border border-[var(--border-subtle)] font-mono text-xs text-[var(--accent-text)] overflow-x-auto leading-relaxed">
              <pre className="whitespace-pre">{level.example}</pre>
            </div>
          )}
        </section>

        {/* Level Task */}
        <section className="space-y-2">
          <h2 className="text-xs font-semibold tracking-wider text-[var(--text-muted)] uppercase">Your Mission</h2>
          <div className="p-3.5 rounded-lg bg-[var(--accent-soft)] border border-[var(--accent-border)] text-[var(--text-primary)] leading-relaxed font-medium">
            {level.task}
          </div>
        </section>

        {/* Hints Accordion / Cards */}
        <section className="space-y-2.5 pt-1 border-t border-[var(--border-subtle)]">
          <div className="flex items-center justify-between">
            <h2 className="text-xs font-semibold tracking-wider text-[var(--text-muted)] uppercase flex items-center gap-1.5">
              <Lightbulb className="w-3.5 h-3.5 text-[var(--warning-text)]" />
              <span className="tabular-nums">Hints ({hintsUsed}/3)</span>
            </h2>

            {hintsUsed < 3 && (
              <button
                onClick={onUseHint}
                className="min-h-[40px] px-2 text-xs font-semibold text-[var(--warning-text)] hover:opacity-80 transition-opacity flex items-center gap-1 cursor-pointer rounded focus-visible:outline-2 focus-visible:outline-[var(--focus-ring)]"
              >
                <span>{hintsUsed === 0 ? 'Get Hint 1' : hintsUsed === 1 ? 'Get Hint 2' : 'Get Hint 3'}</span>
              </button>
            )}
          </div>

          {/* Render Revealed Hints */}
          {hintsUsed === 0 ? (
            <div className="text-xs text-[var(--text-faint)] italic">
              Solve with no hints to earn 3 stars. Stuck? Ask for a hint above!
            </div>
          ) : (
            <div className="space-y-2">
              {level.hints.slice(0, hintsUsed).map((hintText, idx) => (
                <div
                  key={idx}
                  className="p-3 rounded-lg bg-[var(--warning-soft)] border border-[var(--warning-border)] text-xs text-[var(--text-primary)] leading-relaxed"
                >
                  <span className="font-semibold text-[var(--warning-text)] mr-1.5">Step {idx + 1}:</span>
                  {hintText}
                </div>
              ))}
            </div>
          )}

          {/* Solution Offer after 3 failed tries or 3 hints */}
          {(failedTries >= 3 || hintsUsed >= 3) && (
            <div className="pt-2">
              {!showSolutionConfirm ? (
                <button
                  onClick={() => setShowSolutionConfirm(true)}
                  className="min-h-[40px] px-1 text-xs text-[var(--text-muted)] hover:text-[var(--text-primary)] underline flex items-center gap-1 cursor-pointer rounded focus-visible:outline-2 focus-visible:outline-[var(--focus-ring)]"
                >
                  <Eye className="w-3.5 h-3.5" />
                  <span>Show solution</span>
                </button>
              ) : (
                <div className="p-3 rounded-lg bg-[var(--bg-surface)] border border-[var(--border-subtle)] space-y-2">
                  <div className="text-xs text-[var(--text-secondary)]">
                    Copy the solution into the editor? Using the solution counts as using all 3 hints (1 star).
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      onClick={() => {
                        onApplySolution();
                        setShowSolutionConfirm(false);
                      }}
                      className="px-3 min-h-[40px] bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-[var(--accent-on)] rounded text-xs font-medium transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[var(--focus-ring)]"
                    >
                      Apply Solution
                    </button>
                    <button
                      onClick={() => setShowSolutionConfirm(false)}
                      className="px-3 min-h-[40px] bg-[var(--bg-elevated)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] rounded text-xs font-medium cursor-pointer focus-visible:outline-2 focus-visible:outline-[var(--focus-ring)]"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}
        </section>
      </div>

      {/* Footer Info */}
      <div className="px-5 py-2.5 bg-[var(--bg-panel-header)] border-t border-[var(--border-subtle)] text-[11px] text-[var(--text-faint)] flex items-center justify-between">
        <span>3 Stars: No hints | 2 Stars: 1 hint | 1 Star: 2+ hints</span>
        {isSolved && (
          <span className="text-[var(--success-text)] font-semibold flex items-center gap-1">
            <Check className="w-3 h-3" /> Solved
          </span>
        )}
      </div>
    </div>
  );
}
