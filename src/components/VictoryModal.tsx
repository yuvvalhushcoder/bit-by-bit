import React, { useRef, useEffect } from 'react';
import { BitRobot } from './BitRobot.tsx';
import { useModalFocusTrap } from '../utils/useModalFocusTrap.ts';
import { Star, RotateCcw, Trophy } from 'lucide-react';
import { UserProgressData } from '../types.ts';

interface VictoryModalProps {
  progress: UserProgressData;
  onRestart: () => void;
  onClose: () => void;
}

export function VictoryModal({ progress, onRestart, onClose }: VictoryModalProps) {
  const modalRef = useRef<HTMLDivElement>(null);
  useModalFocusTrap(modalRef, 'header button');

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  let cssStars = 0;
  let jsStars = 0;

  for (let i = 1; i <= 20; i++) {
    cssStars += progress.levels[i]?.stars || 0;
  }
  for (let i = 21; i <= 40; i++) {
    jsStars += progress.levels[i]?.stars || 0;
  }

  const totalStars = cssStars + jsStars;
  const percentage = Math.round((totalStars / 120) * 100);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-black/80 backdrop-blur-sm animate-fadeIn">
      <div
        ref={modalRef}
        role="dialog"
        aria-modal="true"
        aria-label="Academy Completed"
        className="bg-[var(--bg-panel)] border border-[var(--warning-border)] rounded-2xl w-full max-w-lg max-h-[94vh] overflow-y-auto shadow-2xl p-4 sm:p-6 text-center space-y-5"
      >
        {/* Trophy and Bit */}
        <div className="flex flex-col items-center justify-center pt-2">
          <div className="relative mb-2">
            <BitRobot mood="happy" size={88} powered={true} />
            <div className="absolute -top-3 -right-3 p-2 bg-[var(--warning)] text-white rounded-full shadow-lg">
              <Trophy className="w-5 h-5 fill-current" />
            </div>
          </div>
          <span className="text-xs font-semibold uppercase tracking-wider text-[var(--warning-text)]">
            Academy Completed!
          </span>
          <h2 className="font-display text-2xl font-bold text-[var(--text-primary)] mt-1">
            You Mastered CSS & JavaScript!
          </h2>
          <p className="text-xs text-[var(--text-muted)] mt-1 max-w-md">
            Bit reached all 40 charging stations across the galaxy. You wrote real CSS layout rules and real JavaScript applications from scratch.
          </p>
        </div>

        {/* Scorecard */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 sm:gap-3 p-3 sm:p-4 bg-[var(--bg-surface)] rounded-xl border border-[var(--border-subtle)] text-left">
          <div className="space-y-1">
            <div className="text-[11px] text-[var(--text-muted)] uppercase tracking-wide">CSS Sector</div>
            <div className="text-lg font-bold text-[var(--accent-text)] font-mono tabular-nums flex items-center gap-1">
              <Star className="w-4 h-4 fill-current" />
              <span>{cssStars}/60</span>
            </div>
            <div className="text-[10px] text-[var(--text-faint)]">20 CSS Levels</div>
          </div>

          <div className="space-y-1">
            <div className="text-[11px] text-[var(--text-muted)] uppercase tracking-wide">JS Sector</div>
            <div className="text-lg font-bold text-[var(--success-text)] font-mono tabular-nums flex items-center gap-1">
              <Star className="w-4 h-4 fill-current" />
              <span>{jsStars}/60</span>
            </div>
            <div className="text-[10px] text-[var(--text-faint)]">20 JS Levels</div>
          </div>

          <div className="space-y-1">
            <div className="text-[11px] text-[var(--text-muted)] uppercase tracking-wide">Total Score</div>
            <div className="text-lg font-bold text-[var(--warning-text)] font-mono tabular-nums flex items-center gap-1">
              <Star className="w-4 h-4 fill-current" />
              <span>{totalStars}/120</span>
            </div>
            <div className="text-[10px] text-[var(--text-faint)] tabular-nums">{percentage}% Rating</div>
          </div>
        </div>

        {/* Action buttons */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 sm:gap-3 pt-2">
          <button
            onClick={onRestart}
            className="flex-1 flex items-center justify-center gap-2 py-2.5 px-4 min-h-[40px] bg-[var(--bg-elevated)] hover:bg-[var(--bg-surface-soft)] border border-[var(--border-subtle)] text-[var(--text-primary)] rounded-xl text-xs font-semibold transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[var(--focus-ring)]"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Restart from Level 1</span>
          </button>

          <button
            onClick={onClose}
            className="flex-1 py-2.5 px-4 min-h-[40px] bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-[var(--accent-on)] rounded-xl text-xs font-semibold transition-colors shadow-sm cursor-pointer focus-visible:outline-2 focus-visible:outline-[var(--focus-ring)]"
          >
            View Mission Board
          </button>
        </div>
      </div>
    </div>
  );
}
