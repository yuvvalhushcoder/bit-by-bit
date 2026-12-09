import React, { useState, useRef, useEffect } from 'react';
import { Palette, Check, Sun, Moon } from 'lucide-react';
import { ThemePreset } from '../types.ts';
import { THEME_PRESETS, getThemePresetMeta } from '../data/themes.ts';

interface ThemePickerProps {
  preset: ThemePreset;
  mode: 'light' | 'dark';
  onSelectPreset: (preset: ThemePreset) => void;
  onSelectMode: (mode: 'light' | 'dark') => void;
}

export function ThemePicker({
  preset,
  mode,
  onSelectPreset,
  onSelectMode,
}: ThemePickerProps) {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  const activeMeta = getThemePresetMeta(preset);

  useEffect(() => {
    if (!isOpen) return;

    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        setIsOpen(false);
        triggerRef.current?.focus();
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  return (
    <div ref={containerRef} className="static sm:relative">
      <button
        ref={triggerRef}
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        aria-haspopup="menu"
        aria-label={`Choose color theme (${activeMeta.name}, ${mode})`}
        title="Choose color theme"
        className="flex items-center gap-1.5 px-2.5 sm:px-3 min-w-[40px] min-h-[40px] text-xs font-semibold rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface-soft)] hover:bg-[var(--bg-elevated)] text-[var(--text-secondary)] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[var(--focus-ring)]"
      >
        <Palette className="w-3.5 h-3.5 text-[var(--accent-text)] shrink-0" />
        <span className="hidden min-[600px]:inline">{activeMeta.name}</span>
      </button>

      {isOpen && (
        <div
          role="menu"
          aria-label="Color theme options"
          className="absolute inset-x-2 top-full mt-1.5 sm:inset-x-auto sm:right-0 sm:mt-2 sm:w-72 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-panel)] text-[var(--text-primary)] shadow-2xl z-50 p-3 space-y-3"
        >
          {/* Appearance Mode Switch */}
          <div>
            <div className="text-[11px] font-semibold uppercase tracking-wider text-[var(--text-muted)] mb-1.5 px-0.5">
              Appearance
            </div>
            <div className="grid grid-cols-2 gap-1 p-1 rounded-lg bg-[var(--bg-surface)] border border-[var(--border-subtle)]">
              <button
                type="button"
                role="menuitemradio"
                aria-checked={mode === 'light'}
                onClick={() => onSelectMode('light')}
                className={`flex items-center justify-center gap-1.5 min-h-[40px] px-2.5 rounded-md text-xs font-semibold transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[var(--focus-ring)] ${
                  mode === 'light'
                    ? 'bg-[var(--accent)] text-[var(--accent-on)] shadow-xs'
                    : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                }`}
              >
                <Sun className="w-3.5 h-3.5" />
                <span>Light</span>
              </button>
              <button
                type="button"
                role="menuitemradio"
                aria-checked={mode === 'dark'}
                onClick={() => onSelectMode('dark')}
                className={`flex items-center justify-center gap-1.5 min-h-[40px] px-2.5 rounded-md text-xs font-semibold transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[var(--focus-ring)] ${
                  mode === 'dark'
                    ? 'bg-[var(--accent)] text-[var(--accent-on)] shadow-xs'
                    : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                }`}
              >
                <Moon className="w-3.5 h-3.5" />
                <span>Dark</span>
              </button>
            </div>
          </div>

          {/* Preset List */}
          <div>
            <div className="text-[11px] font-semibold uppercase tracking-wider text-[var(--text-muted)] mb-1.5 px-0.5">
              Color Palette
            </div>
            <div className="space-y-1.5">
              {THEME_PRESETS.map((item) => {
                const isSelected = item.id === preset;
                const colors = item.swatches[mode];
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="menuitemradio"
                    aria-checked={isSelected}
                    onClick={() => {
                      onSelectPreset(item.id);
                    }}
                    className={`w-full flex items-center justify-between gap-2.5 px-2.5 py-2 min-h-[44px] rounded-lg border text-left transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[var(--focus-ring)] ${
                      isSelected
                        ? 'bg-[var(--accent-soft)] border-[var(--accent-border)] text-[var(--text-primary)]'
                        : 'bg-[var(--bg-surface-soft)] border-[var(--border-subtle)] hover:bg-[var(--bg-elevated)] text-[var(--text-secondary)]'
                    }`}
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <div
                        className="flex items-center shrink-0 rounded-md overflow-hidden border border-[var(--border-strong)]"
                        aria-hidden="true"
                      >
                        <span className="w-3.5 h-5" style={{ backgroundColor: colors[0] }} />
                        <span className="w-3.5 h-5" style={{ backgroundColor: colors[1] }} />
                        <span className="w-3.5 h-5" style={{ backgroundColor: colors[2] }} />
                      </div>
                      <div className="min-w-0">
                        <div className="text-xs font-semibold truncate">{item.name}</div>
                        <div className="text-[11px] text-[var(--text-muted)] truncate">
                          {item.tagline}
                        </div>
                      </div>
                    </div>

                    {isSelected && (
                      <Check
                        className="w-4 h-4 text-[var(--accent-text)] shrink-0"
                        aria-label="Selected"
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
