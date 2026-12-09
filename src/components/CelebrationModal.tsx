import React, { useEffect, useRef } from 'react';
import { BitRobot } from './BitRobot.tsx';
import { useModalFocusTrap } from '../utils/useModalFocusTrap.ts';
import { Star, ArrowRight, X, Sparkles, Flame } from 'lucide-react';

interface CelebrationModalProps {
  levelId: number;
  levelTitle: string;
  stars: number;
  streak?: number;
  feedback: string;
  onNextLevel: () => void;
  onClose: () => void;
}

const CONFETTI_PARTICLES = [
  { id: 1, tx: '-110px', ty: '-105px', rot: '140deg', colorVar: 'var(--confetti-2)', delay: '0ms', shape: 'rect' },
  { id: 2, tx: '105px', ty: '-110px', rot: '-120deg', colorVar: 'var(--confetti-1)', delay: '40ms', shape: 'circle' },
  { id: 3, tx: '-145px', ty: '-60px', rot: '95deg', colorVar: 'var(--confetti-3)', delay: '20ms', shape: 'diamond' },
  { id: 4, tx: '140px', ty: '-55px', rot: '-110deg', colorVar: 'var(--confetti-4)', delay: '60ms', shape: 'rect' },
  { id: 5, tx: '-150px', ty: '10px', rot: '180deg', colorVar: 'var(--confetti-4)', delay: '30ms', shape: 'circle' },
  { id: 6, tx: '155px', ty: '15px', rot: '-160deg', colorVar: 'var(--confetti-3)', delay: '50ms', shape: 'diamond' },
  { id: 7, tx: '-115px', ty: '75px', rot: '220deg', colorVar: 'var(--confetti-1)', delay: '70ms', shape: 'rect' },
  { id: 8, tx: '120px', ty: '80px', rot: '-200deg', colorVar: 'var(--confetti-2)', delay: '10ms', shape: 'circle' },
  { id: 9, tx: '-55px', ty: '-135px', rot: '70deg', colorVar: 'var(--confetti-3)', delay: '50ms', shape: 'circle' },
  { id: 10, tx: '50px', ty: '-140px', rot: '-85deg', colorVar: 'var(--confetti-4)', delay: '30ms', shape: 'rect' },
  { id: 11, tx: '-15px', ty: '-150px', rot: '45deg', colorVar: 'var(--confetti-2)', delay: '80ms', shape: 'diamond' },
  { id: 12, tx: '20px', ty: '-145px', rot: '-45deg', colorVar: 'var(--confetti-1)', delay: '60ms', shape: 'rect' },
  { id: 13, tx: '-65px', ty: '105px', rot: '160deg', colorVar: 'var(--confetti-4)', delay: '40ms', shape: 'diamond' },
  { id: 14, tx: '70px', ty: '110px', rot: '-150deg', colorVar: 'var(--confetti-3)', delay: '90ms', shape: 'rect' },
  { id: 15, tx: '-170px', ty: '-20px', rot: '130deg', colorVar: 'var(--confetti-2)', delay: '20ms', shape: 'circle' },
  { id: 16, tx: '175px', ty: '-25px', rot: '-140deg', colorVar: 'var(--confetti-1)', delay: '50ms', shape: 'diamond' },
  { id: 17, tx: '-80px', ty: '-75px', rot: '60deg', colorVar: 'var(--confetti-3)', delay: '100ms', shape: 'rect' },
  { id: 18, tx: '75px', ty: '-80px', rot: '-75deg', colorVar: 'var(--confetti-4)', delay: '110ms', shape: 'circle' },
  { id: 19, tx: '-115px', ty: '-15px', rot: '115deg', colorVar: 'var(--confetti-1)', delay: '80ms', shape: 'diamond' },
  { id: 20, tx: '110px', ty: '-10px', rot: '-105deg', colorVar: 'var(--confetti-2)', delay: '40ms', shape: 'rect' },
  { id: 21, tx: '-40px', ty: '-100px', rot: '30deg', colorVar: 'var(--confetti-4)', delay: '60ms', shape: 'circle' },
  { id: 22, tx: '40px', ty: '-105px', rot: '-35deg', colorVar: 'var(--confetti-3)', delay: '70ms', shape: 'rect' },
  { id: 23, tx: '-90px', ty: '45px', rot: '190deg', colorVar: 'var(--confetti-2)', delay: '90ms', shape: 'rect' },
  { id: 24, tx: '95px', ty: '50px', rot: '-180deg', colorVar: 'var(--confetti-1)', delay: '30ms', shape: 'diamond' },
];

export function CelebrationModal({
  levelId,
  levelTitle,
  stars,
  streak,
  feedback,
  onNextLevel,
  onClose,
}: CelebrationModalProps) {
  const modalRef = useRef<HTMLDivElement>(null);
  useModalFocusTrap(modalRef, 'header button');

  // Listen for Enter/Escape/Alt+N keys
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Enter' || (e.altKey && (e.key === 'n' || e.key === 'N'))) {
        if (document.activeElement?.getAttribute('aria-label') === 'Close') {
          return;
        }
        e.preventDefault();
        onNextLevel();
      } else if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose, onNextLevel]);

  return (
    <div
      data-testid="celebration-backdrop"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/75 backdrop-blur-xs animate-fadeIn"
    >
      <div
        ref={modalRef}
        role="dialog"
        aria-modal="true"
        aria-label={`Level ${levelId} Complete`}
        className="relative bg-[var(--bg-panel)] border border-[var(--success-border)] rounded-2xl w-full max-w-md shadow-2xl overflow-hidden p-4 sm:p-6 text-center space-y-4"
      >
        {/* Confetti & Fireworks Layer */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden flex items-center justify-center">
          {/* Central expanding energy shockwave ring */}
          <div className="absolute top-[82px] w-24 h-24 rounded-full border-2 border-[var(--success-border)] animate-shockwave" />
          <div className="absolute top-[82px] w-20 h-20 rounded-full border border-[var(--accent-border)] animate-shockwave [animation-delay:100ms]" />

          {/* Bursting confetti particles */}
          {CONFETTI_PARTICLES.map((p) => (
            <div
              key={p.id}
              className="absolute top-[102px] animate-confetti"
              style={
                {
                  '--tx': p.tx,
                  '--ty': p.ty,
                  '--rot': p.rot,
                  animationDelay: p.delay,
                } as React.CSSProperties
              }
            >
              {p.shape === 'circle' && (
                <div
                  className="w-2.5 h-2.5 rounded-full shadow-sm"
                  style={{ backgroundColor: p.colorVar }}
                />
              )}
              {p.shape === 'rect' && (
                <div
                  className="w-3.5 h-1.5 rounded-[1px] shadow-sm"
                  style={{ backgroundColor: p.colorVar }}
                />
              )}
              {p.shape === 'diamond' && (
                <div
                  className="w-2.5 h-2.5 rotate-45 shadow-sm"
                  style={{ backgroundColor: p.colorVar }}
                />
              )}
            </div>
          ))}

          {/* Corner sparkle stars */}
          <Sparkles className="absolute top-6 left-6 w-5 h-5 text-[var(--warning-text)] opacity-80" />
          <Sparkles className="absolute top-6 right-12 w-4 h-4 text-[var(--accent-text)] opacity-80" />
        </div>

        {/* Close/Skip button in corner */}
        <button
          type="button"
          onClick={onClose}
          className="absolute top-3 right-3 z-30 pointer-events-auto text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-elevated)] p-2 rounded-lg min-w-[40px] min-h-[40px] flex items-center justify-center cursor-pointer focus-visible:outline-2 focus-visible:outline-[var(--focus-ring)]"
          aria-label="Close"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Robot cheering */}
        <div className="flex justify-center pt-2 relative z-10 pointer-events-none">
          <div className="relative">
            <BitRobot mood="happy" size={76} powered={true} />
          </div>
        </div>

        {/* Level Complete Title */}
        <div className="relative z-10">
          <span className="text-xs font-semibold uppercase tracking-wider text-[var(--success-text)]">
            Level {levelId} Complete!
          </span>
          <h2 className="font-display text-lg font-bold text-[var(--text-primary)] mt-0.5">
            {levelTitle}
          </h2>
        </div>

        {/* Stars */}
        <div className="flex items-center justify-center gap-1.5 py-1 relative z-10">
          {[1, 2, 3].map((starIdx) => (
            <Star
              key={starIdx}
              className={`w-7 h-7 transition-all duration-300 ${
                starIdx <= stars
                  ? 'fill-[var(--warning-text)] text-[var(--warning-text)] scale-110'
                  : 'text-[var(--border-strong)]'
              }`}
            />
          ))}
        </div>

        {/* Streak Callout if active */}
        {streak !== undefined && streak > 1 && (
          <div className="flex items-center justify-center gap-1.5 font-mono tabular-nums text-xs text-[var(--warning-text)] font-semibold relative z-10">
            <Flame className="w-4 h-4 fill-current" />
            <span>{streak} Levels in a Row Without Hints!</span>
          </div>
        )}

        {/* Feedback message */}
        <p className="text-xs text-[var(--text-secondary)] leading-relaxed max-w-sm mx-auto relative z-10">
          {feedback}
        </p>

        {/* Next level button */}
        <div className="pt-2 relative z-10">
          <button
            onClick={onNextLevel}
            autoFocus
            className="w-full flex items-center justify-center gap-2 py-2.5 px-4 min-h-[40px] bg-[var(--success)] hover:bg-[var(--success-hover)] text-[var(--success-on)] rounded-xl text-sm font-semibold transition-all shadow-md cursor-pointer focus-visible:outline-2 focus-visible:outline-[var(--focus-ring)]"
          >
            <span>{levelId === 40 ? 'See your results' : `Continue to Level ${levelId + 1}`}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
          <div className="text-[11px] text-[var(--text-muted)] mt-2 font-mono">
            Press [Enter] or [Alt+N] to continue
          </div>
        </div>
      </div>
    </div>
  );
}
