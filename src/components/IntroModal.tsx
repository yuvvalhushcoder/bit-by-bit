import React, { useState, useRef, useEffect } from 'react';
import { BitRobot } from './BitRobot.tsx';
import { useModalFocusTrap } from '../utils/useModalFocusTrap.ts';
import { ArrowRight, Star, Code2, Sparkles, Layout, HelpCircle, ArrowLeft } from 'lucide-react';

interface IntroModalProps {
  onStart: () => void;
}

export function IntroModal({ onStart }: IntroModalProps) {
  const [activeTab, setActiveTab] = useState<'overview' | 'guide'>('overview');
  const modalRef = useRef<HTMLDivElement>(null);
  useModalFocusTrap(modalRef, 'header button');

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onStart();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onStart]);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-black/75 backdrop-blur-sm animate-fadeIn">
      <div
        ref={modalRef}
        role="dialog"
        aria-modal="true"
        aria-label="Welcome to Bit by Bit"
        className="bg-[var(--bg-panel)] border border-[var(--border-subtle)] rounded-2xl w-full max-w-2xl max-h-[94vh] shadow-2xl overflow-hidden flex flex-col"
      >
        {/* Banner with Bit */}
        <div className="p-4 sm:p-5 bg-gradient-to-b from-[var(--accent-soft)] via-[var(--bg-panel)] to-[var(--bg-panel-header)] border-b border-[var(--border-subtle)] flex flex-col items-center text-center relative">
          <div className="mb-2">
            <BitRobot mood="happy" size={64} powered={true} />
          </div>
          <span className="text-xs font-semibold uppercase tracking-wider text-[var(--accent-text)] mb-1">
            Welcome to Bit by Bit
          </span>
          <h2 className="font-display text-2xl font-bold text-[var(--text-primary)] tracking-tight">
            Learn CSS & JavaScript with Bit
          </h2>
          <p className="mt-1 text-xs sm:text-sm text-[var(--text-muted)] max-w-lg leading-relaxed">
            Meet Bit, an energetic little robot who needs your code to recharge. Solve 40 interactive code puzzles to guide Bit to the glowing charging pads.
          </p>

          {/* Navigation Tabs */}
          <div className="flex flex-wrap items-center justify-center gap-1.5 mt-4 p-1 bg-[var(--bg-surface)] rounded-lg border border-[var(--border-subtle)] text-xs font-medium">
            <button
              onClick={() => setActiveTab('overview')}
              className={`px-3 min-h-[40px] rounded-md transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[var(--focus-ring)] ${
                activeTab === 'overview'
                  ? 'bg-[var(--accent)] text-[var(--accent-on)] shadow-sm'
                  : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
              }`}
            >
              1. Academy Overview
            </button>
            <button
              onClick={() => setActiveTab('guide')}
              className={`flex items-center gap-1.5 px-3 min-h-[40px] rounded-md transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[var(--focus-ring)] ${
                activeTab === 'guide'
                  ? 'bg-[var(--accent)] text-[var(--accent-on)] shadow-sm'
                  : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
              }`}
            >
              <HelpCircle className={`w-3.5 h-3.5 ${activeTab === 'guide' ? '' : 'text-[var(--warning-text)]'}`} />
              <span>2. How to Solve Levels</span>
            </button>
          </div>
        </div>

        {/* Tab 1: Overview */}
        {activeTab === 'overview' && (
          <div className="p-5 sm:p-6 space-y-3.5 text-sm max-h-[50vh] overflow-y-auto bg-[var(--bg-panel)]">
            <div className="flex items-start gap-3.5 p-3 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)]">
              <div className="p-2 rounded-lg bg-[var(--accent-soft)] border border-[var(--accent-border)] text-[var(--accent-text)] shrink-0 mt-0.5">
                <Layout className="w-4 h-4" />
              </div>
              <div>
                <div className="font-semibold text-[var(--text-primary)]">Sector 1: CSS (Levels 1 to 20)</div>
                <div className="text-xs text-[var(--text-secondary)] mt-1 leading-relaxed">
                  Write real CSS properties (colors, dimensions, flexbox, grid, positions, and transitions) to align Bit with the target charging pads.
                </div>
              </div>
            </div>

            <div className="flex items-start gap-3.5 p-3 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)]">
              <div className="p-2 rounded-lg bg-[var(--success-soft)] border border-[var(--success-border)] text-[var(--success-text)] shrink-0 mt-0.5">
                <Code2 className="w-4 h-4" />
              </div>
              <div>
                <div className="font-semibold text-[var(--text-primary)]">Sector 2: JavaScript (Levels 21 to 40)</div>
                <div className="text-xs text-[var(--text-secondary)] mt-1 leading-relaxed">
                  Write real JavaScript syntax (variables, conditionals, loops, functions, arrays, DOM queries, events, and dynamic elements) to activate systems.
                </div>
              </div>
            </div>

            <div className="flex items-start gap-3.5 p-3 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)]">
              <div className="p-2 rounded-lg bg-[var(--warning-soft)] border border-[var(--warning-border)] text-[var(--warning-text)] shrink-0 mt-0.5">
                <Star className="w-4 h-4" />
              </div>
              <div>
                <div className="font-semibold text-[var(--text-primary)]">Earn Stars & Unlock Achievements</div>
                <div className="text-xs text-[var(--text-secondary)] mt-1 leading-relaxed">
                  Earn 3 stars by solving without hints. Build streaks, beat par completion times, and unlock milestones in your mission map!
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Tab 2: How to Solve It Guide */}
        {activeTab === 'guide' && (
          <div className="p-5 sm:p-6 space-y-3 text-xs sm:text-sm max-h-[50vh] overflow-y-auto bg-[var(--bg-panel)]">
            <div className="font-semibold text-[var(--accent-text)] text-xs uppercase tracking-wider mb-1 flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Step-by-Step Solving Guide</span>
            </div>

            <div className="flex items-start gap-3 p-3 rounded-lg bg-[var(--bg-surface)] border border-[var(--border-subtle)]">
              <div className="w-6 h-6 rounded-full bg-[var(--accent-soft)] border border-[var(--accent-border)] text-[var(--accent-text)] font-mono font-bold flex items-center justify-center shrink-0 text-xs">
                1
              </div>
              <div>
                <div className="font-semibold text-[var(--text-primary)]">Read Your Mission (Left Panel)</div>
                <div className="text-xs text-[var(--text-secondary)] mt-0.5 leading-relaxed">
                  Check the concept explanation, code example, and exact task instructions.
                </div>
              </div>
            </div>

            <div className="flex items-start gap-3 p-3 rounded-lg bg-[var(--bg-surface)] border border-[var(--border-subtle)]">
              <div className="w-6 h-6 rounded-full bg-[var(--accent-soft)] border border-[var(--accent-border)] text-[var(--accent-text)] font-mono font-bold flex items-center justify-center shrink-0 text-xs">
                2
              </div>
              <div>
                <div className="font-semibold text-[var(--text-primary)]">Type Your Code (Middle Editor)</div>
                <div className="text-xs text-[var(--text-secondary)] mt-0.5 leading-relaxed">
                  Type inside the editable area between the locked lines. Locked lines cannot be edited.
                </div>
              </div>
            </div>

            <div className="flex items-start gap-3 p-3 rounded-lg bg-[var(--bg-surface)] border border-[var(--border-subtle)]">
              <div className="w-6 h-6 rounded-full bg-[var(--accent-soft)] border border-[var(--accent-border)] text-[var(--accent-text)] font-mono font-bold flex items-center justify-center shrink-0 text-xs">
                3
              </div>
              <div>
                <div className="font-semibold text-[var(--text-primary)]">Watch the Live Preview (Right Panel)</div>
                <div className="text-xs text-[var(--text-secondary)] mt-0.5 leading-relaxed">
                  In CSS levels (1 to 20), the preview updates as you type so you can match the faint target outline.
                  <br />
                  In JS levels (21 to 40), click Run Code (or press Ctrl+Enter) to run your script safely.
                </div>
              </div>
            </div>

            <div className="flex items-start gap-3 p-3 rounded-lg bg-[var(--bg-surface)] border border-[var(--border-subtle)]">
              <div className="w-6 h-6 rounded-full bg-[var(--accent-soft)] border border-[var(--accent-border)] text-[var(--accent-text)] font-mono font-bold flex items-center justify-center shrink-0 text-xs">
                4
              </div>
              <div>
                <div className="font-semibold text-[var(--text-primary)]">Read Feedback & Use Hints if Stuck</div>
                <div className="text-xs text-[var(--text-secondary)] mt-0.5 leading-relaxed">
                  Friendly feedback tells you what your code produced and what was expected. If you need help, click Get Hint (3 progressive steps).
                </div>
              </div>
            </div>

            <div className="flex items-start gap-3 p-3 rounded-lg bg-[var(--bg-surface)] border border-[var(--border-subtle)]">
              <div className="w-6 h-6 rounded-full bg-[var(--success-soft)] border border-[var(--success-border)] text-[var(--success-text)] font-mono font-bold flex items-center justify-center shrink-0 text-xs">
                5
              </div>
              <div>
                <div className="font-semibold text-[var(--text-primary)]">Advance to the Next Level</div>
                <div className="text-xs text-[var(--text-secondary)] mt-0.5 leading-relaxed">
                  Solve the level, then click Next Level (or press Enter or Alt+N) to unlock the next challenge.
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Footer CTA */}
        <div className="p-3.5 sm:p-5 bg-[var(--bg-panel-header)] border-t border-[var(--border-subtle)] flex flex-wrap items-center justify-between gap-2">
          {activeTab === 'overview' ? (
            <button
              onClick={() => setActiveTab('guide')}
              className="text-xs font-medium text-[var(--accent-text)] hover:underline transition-colors flex items-center gap-1 cursor-pointer min-h-[40px] px-2 rounded focus-visible:outline-2 focus-visible:outline-[var(--focus-ring)]"
            >
              <span>See How to Solve</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          ) : (
            <button
              onClick={() => setActiveTab('overview')}
              className="text-xs font-medium text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors flex items-center gap-1 cursor-pointer min-h-[40px] px-2 rounded focus-visible:outline-2 focus-visible:outline-[var(--focus-ring)]"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Overview</span>
            </button>
          )}

          <button
            onClick={onStart}
            className="flex items-center gap-2 px-4 sm:px-5 py-2.5 min-h-[40px] bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-[var(--accent-on)] font-semibold rounded-lg text-xs sm:text-sm transition-all shadow-sm cursor-pointer focus-visible:outline-2 focus-visible:outline-[var(--focus-ring)]"
          >
            <span>Start Level 1</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
