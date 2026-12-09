import React, { useEffect, useRef, useState, useCallback } from 'react';
import { Level, CheckResult } from '../types.ts';
import {
  ARENA_BASE_CSS,
  buildSandboxSrcdoc,
  friendlyJsError,
  getEditableStartLineInSrcdoc,
} from '../utils/sandboxHarness.ts';
import { Play, ArrowRight, RotateCcw, AlertTriangle, CheckCircle2, Terminal } from 'lucide-react';

interface PreviewPaneProps {
  level: Level;
  playerCode: string;
  isSolved: boolean;
  onSolve: (result: CheckResult) => void;
  onFail: () => void;
  onNextLevel: () => void;
  onResetCode: () => void;
  onRuntimeError?: (err: { line: number; message: string } | null) => void;
  soundEnabled: boolean;
  runTrigger?: number;
}

function buildIdleJsSrcdoc(level: Level): string {
  return `<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <style>${ARENA_BASE_CSS}</style>
</head>
<body>
${level.starterHtml}
</body>
</html>`;
}

export function PreviewPane({
  level,
  playerCode,
  isSolved,
  onSolve,
  onFail,
  onNextLevel,
  onResetCode,
  onRuntimeError,
  soundEnabled,
  runTrigger,
}: PreviewPaneProps) {
  void soundEnabled;
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const [iframeKey, setIframeKey] = useState(0);
  const [srcdoc, setSrcdoc] = useState<string>(() =>
    level.section === 'js' ? buildIdleJsSrcdoc(level) : ''
  );
  const [logs, setLogs] = useState<string[]>([]);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [isExecuting, setIsExecuting] = useState(false);
  const [lastCheckSuccess, setLastCheckSuccess] = useState<boolean | null>(null);
  const [isFlashing, setIsFlashing] = useState(false);

  const activeTokenRef = useRef<string>('');
  const activeRunMetaRef = useRef<{
    token: string;
    isAutoPreview: boolean;
    code: string;
    levelSnapshot: Level;
  } | null>(null);
  const watchdogRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const autoPreviewTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Keep latest callbacks in refs so message listener and effects stay stable
  const onSolveRef = useRef(onSolve);
  const onFailRef = useRef(onFail);
  const onRuntimeErrorRef = useRef(onRuntimeError);
  const isSolvedRef = useRef(isSolved);
  onSolveRef.current = onSolve;
  onFailRef.current = onFail;
  onRuntimeErrorRef.current = onRuntimeError;
  isSolvedRef.current = isSolved;

  const clearWatchdog = useCallback(() => {
    if (watchdogRef.current !== null) {
      clearTimeout(watchdogRef.current);
      watchdogRef.current = null;
    }
  }, []);

  // Listen to postMessage from sandboxed iframe
  useEffect(() => {
    const handleMessage = (ev: MessageEvent) => {
      if (!iframeRef.current || ev.source !== iframeRef.current.contentWindow) {
        return;
      }
      const data = ev.data;
      if (!data || data.type !== 'bit-sandbox-result') {
        return;
      }
      const meta = activeRunMetaRef.current;
      if (!meta || data.token !== activeTokenRef.current || data.token !== meta.token) {
        return;
      }

      clearWatchdog();
      activeRunMetaRef.current = null;
      setIsExecuting(false);

      const nextLogs: string[] = Array.isArray(data.consoleLines) ? data.consoleLines : [];
      setLogs(nextLogs);

      if (data.error) {
        const rawErrMsg = String(data.error.message || 'Runtime error');
        const friendly = friendlyJsError(rawErrMsg);
        const rawLine = Number(data.error.lineno || 0);
        const isLoopPause = /Your loop never stopped/i.test(friendly);

        let displayMsg = friendly;
        if (!isLoopPause && meta.levelSnapshot.section === 'js' && rawLine > 0) {
          const startLine = getEditableStartLineInSrcdoc(
            meta.levelSnapshot,
            meta.code,
            meta.token
          );
          const editableLine = Math.max(1, rawLine - startLine + 1);
          displayMsg = `Line ${editableLine}: ${friendly}`;
          if (onRuntimeErrorRef.current) {
            onRuntimeErrorRef.current({ line: editableLine, message: friendly });
          }
        } else if (onRuntimeErrorRef.current) {
          onRuntimeErrorRef.current(null);
        }

        setFeedback(displayMsg);
        setLastCheckSuccess(false);
        if (!meta.isAutoPreview) {
          onFailRef.current();
        }
        return;
      }

      if (onRuntimeErrorRef.current) {
        onRuntimeErrorRef.current(null);
      }

      const passed = Boolean(data.passed);
      const msg = String(data.message || '');
      setFeedback(msg);
      setLastCheckSuccess(passed);

      if (passed) {
        if (!meta.isAutoPreview || !isSolvedRef.current) {
          onSolveRef.current({ success: true, feedback: msg });
        }
      } else if (!meta.isAutoPreview) {
        onFailRef.current();
      }
    };

    window.addEventListener('message', handleMessage);
    return () => {
      window.removeEventListener('message', handleMessage);
    };
  }, [clearWatchdog]);

  // Execute code inside sandbox="allow-scripts" iframe via srcdoc + postMessage
  const executeInSandbox = useCallback(
    (isAutoPreview: boolean) => {
      clearWatchdog();

      const token = `bit_${level.id}_${Date.now()}_${Math.random().toString(36).slice(2)}`;
      activeTokenRef.current = token;
      activeRunMetaRef.current = {
        token,
        isAutoPreview,
        code: playerCode,
        levelSnapshot: level,
      };

      if (!isAutoPreview) {
        setIsExecuting(true);
        if (onRuntimeErrorRef.current) {
          onRuntimeErrorRef.current(null);
        }
      }

      const docHtml = buildSandboxSrcdoc(level, playerCode, token);
      setSrcdoc(docHtml);
      // Force fresh iframe context on explicit run or JS runs so state resets cleanly
      if (!isAutoPreview || level.section === 'js') {
        setIframeKey((k) => k + 1);
      }

      // Parent watchdog of 2 seconds: recover page cleanly if iframe hangs
      watchdogRef.current = setTimeout(() => {
        if (activeTokenRef.current !== token) return;
        activeTokenRef.current = '';
        activeRunMetaRef.current = null;
        setIsExecuting(false);
        // Tear down stuck iframe and replace with clean idle frame
        setSrcdoc(
          level.section === 'js'
            ? buildIdleJsSrcdoc(level)
            : buildSandboxSrcdoc(level, level.starterEditable, 'reset')
        );
        setIframeKey((k) => k + 1);
        setFeedback('Your loop never stopped, so I paused it. Check the condition that ends it.');
        setLastCheckSuccess(false);
        if (!isAutoPreview) {
          onFailRef.current();
        }
      }, 2000);
    },
    [clearWatchdog, level, playerCode]
  );

  // Explicit run button or Ctrl+Enter
  const handleManualRun = useCallback(() => {
    if (autoPreviewTimerRef.current !== null) {
      clearTimeout(autoPreviewTimerRef.current);
      autoPreviewTimerRef.current = null;
    }
    executeInSandbox(false);
  }, [executeInSandbox]);

  // Reset state when switching levels
  useEffect(() => {
    clearWatchdog();
    if (autoPreviewTimerRef.current !== null) {
      clearTimeout(autoPreviewTimerRef.current);
      autoPreviewTimerRef.current = null;
    }
    activeTokenRef.current = '';
    activeRunMetaRef.current = null;
    setLogs([]);
    setFeedback(null);
    setLastCheckSuccess(null);
    setIsExecuting(false);
    if (level.section === 'js') {
      setSrcdoc(buildIdleJsSrcdoc(level));
      setIframeKey((k) => k + 1);
    }
  }, [clearWatchdog, level]);

  // Trigger run verification and visual button flash when external runTrigger increments
  useEffect(() => {
    if (runTrigger !== undefined && runTrigger > 0) {
      setIsFlashing(true);
      const flashTimer = setTimeout(() => setIsFlashing(false), 350);
      handleManualRun();
      return () => clearTimeout(flashTimer);
    }
  }, [runTrigger, handleManualRun]);

  // CSS levels: live preview on edit (debounced 150ms) without counting against failedTries
  useEffect(() => {
    if (level.section !== 'css') return;
    if (autoPreviewTimerRef.current !== null) {
      clearTimeout(autoPreviewTimerRef.current);
    }
    autoPreviewTimerRef.current = setTimeout(() => {
      autoPreviewTimerRef.current = null;
      executeInSandbox(true);
    }, 150);
    return () => {
      if (autoPreviewTimerRef.current !== null) {
        clearTimeout(autoPreviewTimerRef.current);
        autoPreviewTimerRef.current = null;
      }
    };
  }, [executeInSandbox, level.section, playerCode]);

  // Cleanup watchdog on unmount
  useEffect(() => {
    return () => {
      clearWatchdog();
      if (autoPreviewTimerRef.current !== null) {
        clearTimeout(autoPreviewTimerRef.current);
      }
    };
  }, [clearWatchdog]);

  return (
    <div className="flex flex-col h-full bg-[var(--bg-panel)] rounded-xl border border-[var(--border-subtle)] overflow-hidden shadow-xs transition-colors duration-150">
      {/* Top Preview Header */}
      <div className="flex items-center justify-between gap-2 px-3 sm:px-4 py-1.5 bg-[var(--bg-panel-header)] border-b border-[var(--border-subtle)] text-xs text-[var(--text-muted)]">
        <div className="flex items-center gap-2 min-w-0">
          <span className="font-semibold text-[var(--text-primary)] uppercase tracking-wide shrink-0">
            Live Preview
          </span>
          {level.targetDescription && (
            <span className="hidden sm:inline text-[var(--text-faint)] truncate">
              · {level.targetDescription}
            </span>
          )}
        </div>
        <button
          onClick={onResetCode}
          className="flex items-center gap-1 min-h-[40px] px-2 text-[11px] text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors cursor-pointer rounded shrink-0 focus-visible:outline-2 focus-visible:outline-[var(--focus-ring)]"
          title="Reset code to starter template"
        >
          <RotateCcw className="w-3 h-3" />
          <span>Reset Code</span>
        </button>
      </div>

      {/* Main Preview Iframe (sandbox stage keeps dark contrast for puzzle visibility) */}
      <div className="flex-1 bg-[var(--bg-surface)] p-2 sm:p-4 flex items-center justify-center min-h-[220px] overflow-hidden relative">
        <iframe
          key={iframeKey}
          ref={iframeRef}
          srcDoc={srcdoc}
          title="Sandbox Preview"
          sandbox="allow-scripts"
          className="w-full h-full max-h-[360px] rounded-lg border border-[var(--border-strong)] shadow-inner bg-[#090d16]"
        />
      </div>

      {/* Console output drawer for JS levels */}
      {level.section === 'js' && (
        <div
          data-testid="js-console"
          className="bg-[var(--bg-surface)] border-t border-[var(--border-subtle)] p-3 max-h-36 overflow-y-auto font-mono text-xs text-[var(--text-secondary)]"
        >
          <div className="flex items-center gap-1.5 text-[var(--text-muted)] mb-1.5 text-[11px]">
            <Terminal className="w-3 h-3 text-[var(--accent-text)]" />
            <span>Console Output</span>
          </div>
          {logs.length === 0 ? (
            <div className="text-[var(--text-faint)] italic">
              No output yet. Click "Run Code" to run your script.
            </div>
          ) : (
            logs.map((log, idx) => (
              <div
                key={idx}
                className="text-[var(--accent-text)] py-0.5 border-b border-[var(--border-subtle)] last:border-0"
              >
                &gt; {log}
              </div>
            ))
          )}
        </div>
      )}

      {/* Feedback Bar */}
      {feedback && (
        <div
          data-testid="feedback-bar"
          className={`px-4 py-3 border-t text-xs flex items-start gap-2.5 transition-colors ${
            lastCheckSuccess
              ? 'bg-[var(--success-soft)] border-[var(--success-border)] text-[var(--text-primary)]'
              : 'bg-[var(--warning-soft)] border-[var(--warning-border)] text-[var(--text-primary)]'
          }`}
        >
          {lastCheckSuccess ? (
            <CheckCircle2 className="w-4 h-4 text-[var(--success-text)] shrink-0 mt-0.5" />
          ) : (
            <AlertTriangle className="w-4 h-4 text-[var(--warning-text)] shrink-0 mt-0.5" />
          )}
          <div className="flex-1 leading-relaxed">{feedback}</div>
        </div>
      )}

      {/* Actions Toolbar */}
      <div className="p-3 bg-[var(--bg-panel-header)] border-t border-[var(--border-subtle)] flex flex-wrap items-center justify-between gap-2 sm:gap-3">
        {level.section === 'js' ? (
          <button
            key={`run-btn-${runTrigger || 0}`}
            onClick={handleManualRun}
            onAnimationEnd={() => setIsFlashing(false)}
            disabled={isExecuting}
            className={`flex items-center gap-2 px-4 min-h-[40px] rounded-lg text-xs font-semibold transition-all duration-150 disabled:opacity-50 shadow-xs cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)] ${
              isFlashing
                ? 'animate-run-flash bg-[var(--accent-hover)] text-[var(--accent-on)] ring-2 ring-[var(--focus-ring)]'
                : 'bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-[var(--accent-on)]'
            }`}
          >
            <Play className={`w-3.5 h-3.5 fill-current transition-transform duration-150 ${isFlashing ? 'scale-125' : ''}`} />
            <span>{isExecuting ? 'Running...' : 'Run Code'}</span>
            <kbd className="hidden sm:inline-block ml-1 px-1 py-0.5 text-[10px] rounded border border-current/25 bg-black/15 font-mono">
              Ctrl+Enter
            </kbd>
          </button>
        ) : (
          <button
            key={`check-btn-${runTrigger || 0}`}
            onClick={handleManualRun}
            onAnimationEnd={() => setIsFlashing(false)}
            disabled={isExecuting}
            className={`flex items-center gap-2 px-3 min-h-[40px] rounded-lg text-xs font-medium transition-all duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)] ${
              isFlashing
                ? 'animate-run-flash bg-[var(--accent)] text-[var(--accent-on)] ring-2 ring-[var(--focus-ring)]'
                : 'bg-[var(--bg-elevated)] hover:opacity-90 border border-[var(--border-subtle)] text-[var(--text-primary)]'
            }`}
          >
            <CheckCircle2 className={`w-3.5 h-3.5 transition-transform duration-150 ${isFlashing ? 'scale-125' : ''}`} />
            <span>Check Layout</span>
            <kbd className="hidden sm:inline-block ml-1 px-1 py-0.5 text-[10px] rounded border border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--text-muted)] font-mono">
              Ctrl+Enter
            </kbd>
          </button>
        )}

        <button
          onClick={onNextLevel}
          disabled={!isSolved}
          className={`flex items-center gap-2 px-4 min-h-[40px] rounded-lg text-xs font-semibold transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)] ${
            isSolved
              ? 'bg-[var(--success)] hover:bg-[var(--success-hover)] text-[var(--success-on)] shadow-xs cursor-pointer'
              : 'bg-[var(--bg-elevated)] text-[var(--text-faint)] border border-[var(--border-subtle)] opacity-55 cursor-not-allowed'
          }`}
          title={isSolved ? 'Proceed to next level' : 'Solve this level first to unlock'}
        >
          <span>{level.id === 40 && isSolved ? 'See Results' : 'Next Level'}</span>
          <ArrowRight className="w-3.5 h-3.5" />
          {isSolved && (
            <kbd className="hidden sm:inline-block ml-0.5 px-1 py-0.5 text-[10px] font-mono rounded border border-current/25 bg-black/15">
              Enter / Alt+N
            </kbd>
          )}
        </button>
      </div>
    </div>
  );
}
