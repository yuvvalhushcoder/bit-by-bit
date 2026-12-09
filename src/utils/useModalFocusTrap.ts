import { useEffect, RefObject } from 'react';

const FOCUSABLE_SELECTOR = [
  'button:not([disabled])',
  '[href]',
  'input:not([disabled])',
  'select:not([disabled])',
  'textarea:not([disabled])',
  '[tabindex]:not([tabindex="-1"])',
].join(', ');

function getVisibleFocusable(container: HTMLElement): HTMLElement[] {
  return Array.from(container.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)).filter(
    (el) => el.offsetParent !== null || getComputedStyle(el).position === 'fixed'
  );
}

/**
 * Traps Tab/Shift+Tab focus inside an open modal and returns focus to the
 * previous element (or fallback control) when the modal closes.
 */
export function useModalFocusTrap(
  containerRef: RefObject<HTMLElement | null>,
  fallbackSelector = 'button:not([disabled])'
) {
  useEffect(() => {
    const previousFocus = document.activeElement as HTMLElement | null;
    const container = containerRef.current;

    if (container && !container.contains(document.activeElement)) {
      const focusables = getVisibleFocusable(container);
      if (focusables.length > 0) {
        focusables[0].focus();
      }
    }

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key !== 'Tab' || !containerRef.current) return;
      const focusables = getVisibleFocusable(containerRef.current);
      if (focusables.length === 0) return;

      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      const active = document.activeElement as HTMLElement | null;

      if (e.shiftKey) {
        if (!active || active === first || !containerRef.current.contains(active)) {
          e.preventDefault();
          last.focus();
        }
      } else {
        if (!active || active === last || !containerRef.current.contains(active)) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown, true);
    return () => {
      window.removeEventListener('keydown', handleKeyDown, true);
      if (
        previousFocus &&
        previousFocus !== document.body &&
        document.contains(previousFocus) &&
        !previousFocus.hasAttribute('disabled') &&
        previousFocus.tabIndex !== -1
      ) {
        previousFocus.focus();
      } else {
        const fallback = document.querySelector<HTMLElement>(fallbackSelector);
        if (fallback) fallback.focus();
      }
    };
  }, [containerRef, fallbackSelector]);
}
