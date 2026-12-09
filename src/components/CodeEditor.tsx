import React, { useRef, useId, useMemo, useState } from 'react';
import { Lock, FileCode2 } from 'lucide-react';

interface CodeEditorProps {
  prefix: string;
  code: string;
  suffix: string;
  language: 'css' | 'js';
  onChange: (value: string) => void;
  syntaxError?: { line: number; message: string } | null;
  onRun?: () => void;
}

interface SyntaxToken {
  text: string;
  color: string;
}

const JS_KEYWORDS = new Set([
  'const',
  'let',
  'var',
  'function',
  'return',
  'if',
  'else',
  'for',
  'while',
  'do',
  'switch',
  'case',
  'break',
  'continue',
  'true',
  'false',
  'null',
  'undefined',
  'new',
  'typeof',
  'in',
  'of',
]);

const JS_GLOBALS = new Set([
  'document',
  'window',
  'console',
  'Math',
  'Array',
  'Number',
  'String',
  'Boolean',
  'Object',
]);

const CSS_VALUE_KEYWORDS = new Set([
  'flex',
  'grid',
  'block',
  'inline',
  'inline-block',
  'inline-flex',
  'none',
  'center',
  'space-between',
  'space-around',
  'space-evenly',
  'flex-start',
  'flex-end',
  'stretch',
  'row',
  'column',
  'absolute',
  'relative',
  'fixed',
  'solid',
  'dashed',
  'dotted',
  'pointer',
  'auto',
  'inherit',
  'all',
  'ease',
  'ease-in',
  'ease-out',
  'ease-in-out',
  'linear',
  'bold',
  'normal',
  'hidden',
  'visible',
]);

function tokenizeLine(line: string, language: 'css' | 'js'): SyntaxToken[] {
  const tokens: SyntaxToken[] = [];
  let i = 0;
  const n = line.length;

  const push = (text: string, color: string) => {
    if (!text) return;
    if (tokens.length > 0 && tokens[tokens.length - 1].color === color) {
      tokens[tokens.length - 1].text += text;
    } else {
      tokens.push({ text, color });
    }
  };

  if (language === 'js') {
    while (i < n) {
      const ch = line[i];

      // Single-line comment
      if (ch === '/' && line[i + 1] === '/') {
        push(line.slice(i), 'var(--syntax-comment)');
        break;
      }

      // Block comment on same line
      if (ch === '/' && line[i + 1] === '*') {
        const end = line.indexOf('*/', i + 2);
        const stop = end === -1 ? n : end + 2;
        push(line.slice(i, stop), 'var(--syntax-comment)');
        i = stop;
        continue;
      }

      // Strings and template literals
      if (ch === '"' || ch === "'" || ch === '`') {
        let j = i + 1;
        while (j < n) {
          if (line[j] === '\\') {
            j += 2;
            continue;
          }
          if (line[j] === ch) {
            j++;
            break;
          }
          j++;
        }
        push(line.slice(i, j), 'var(--syntax-string)');
        i = j;
        continue;
      }

      // Numbers
      if (/[0-9]/.test(ch) && (i === 0 || !/[A-Za-z0-9_$]/.test(line[i - 1]))) {
        let j = i;
        while (j < n && /[0-9.]/.test(line[j])) j++;
        push(line.slice(i, j), 'var(--syntax-number)');
        i = j;
        continue;
      }

      // Identifiers & keywords
      if (/[A-Za-z_$]/.test(ch)) {
        let j = i;
        while (j < n && /[A-Za-z0-9_$]/.test(line[j])) j++;
        const word = line.slice(i, j);
        const prevIsDot = i > 0 && line[i - 1] === '.';
        if (!prevIsDot && JS_KEYWORDS.has(word)) {
          push(word, 'var(--syntax-keyword)');
        } else if (!prevIsDot && JS_GLOBALS.has(word)) {
          push(word, 'var(--syntax-selector)');
        } else if (prevIsDot || line[j] === '(') {
          push(word, 'var(--syntax-prop)');
        } else {
          push(word, 'var(--syntax-plain)');
        }
        i = j;
        continue;
      }

      // Punctuation
      if (/[{}()[\];,.:=+\-*/<>!&|?%]/.test(ch)) {
        push(ch, 'var(--syntax-punct)');
        i++;
        continue;
      }

      push(ch, 'var(--syntax-plain)');
      i++;
    }
  } else {
    // CSS tokenizer
    const colonIdx = line.indexOf(':');
    const openBraceIdx = line.indexOf('{');
    const hasDeclaration = colonIdx !== -1 && (openBraceIdx === -1 || colonIdx < openBraceIdx);

    while (i < n) {
      const ch = line[i];

      // CSS Comment
      if (ch === '/' && line[i + 1] === '*') {
        const end = line.indexOf('*/', i + 2);
        const stop = end === -1 ? n : end + 2;
        push(line.slice(i, stop), 'var(--syntax-comment)');
        i = stop;
        continue;
      }

      // Strings
      if (ch === '"' || ch === "'") {
        let j = i + 1;
        while (j < n && line[j] !== ch) {
          if (line[j] === '\\') j += 2;
          else j++;
        }
        if (j < n) j++;
        push(line.slice(i, j), 'var(--syntax-string)');
        i = j;
        continue;
      }

      // Hex colors (#10b981) or ID selectors (#bit)
      if (ch === '#') {
        let j = i + 1;
        while (j < n && /[A-Za-z0-9_-]/.test(line[j])) j++;
        const tok = line.slice(i, j);
        const isHex = hasDeclaration && i > colonIdx && /^#[0-9a-fA-F]{3,8}$/.test(tok);
        push(tok, isHex ? 'var(--syntax-number)' : 'var(--syntax-selector)');
        i = j;
        continue;
      }

      // Class selectors (.pad) or pseudo-selectors (:hover) when not in a property value
      if ((ch === '.' || ch === ':') && (!hasDeclaration || i < colonIdx)) {
        if (ch === ':' && i === colonIdx) {
          push(ch, 'var(--syntax-punct)');
          i++;
          continue;
        }
        let j = i + 1;
        while (j < n && /[A-Za-z0-9_-]/.test(line[j])) j++;
        push(line.slice(i, j), 'var(--syntax-selector)');
        i = j;
        continue;
      }

      // Numbers and CSS units (10px, 50%, 1.2s, 250ms)
      if (/[0-9]/.test(ch) && (i === 0 || !/[A-Za-z_-]/.test(line[i - 1]))) {
        let j = i;
        while (j < n && /[0-9.%A-Za-z]/.test(line[j])) j++;
        push(line.slice(i, j), 'var(--syntax-number)');
        i = j;
        continue;
      }

      // Words: property name vs value keyword vs selector tag
      if (/[A-Za-z_-]/.test(ch)) {
        let j = i;
        while (j < n && /[A-Za-z0-9_-]/.test(line[j])) j++;
        const word = line.slice(i, j);
        if (hasDeclaration && i < colonIdx) {
          push(word, 'var(--syntax-prop)');
        } else if (hasDeclaration && i > colonIdx) {
          push(word, CSS_VALUE_KEYWORDS.has(word) ? 'var(--syntax-keyword)' : 'var(--syntax-string)');
        } else {
          push(word, 'var(--syntax-selector)');
        }
        i = j;
        continue;
      }

      if (/[{}()[\];,.:=+\-*/!]/.test(ch)) {
        push(ch, 'var(--syntax-punct)');
        i++;
        continue;
      }

      push(ch, 'var(--syntax-plain)');
      i++;
    }
  }

  return tokens;
}

export function CodeEditor({
  prefix,
  code,
  suffix,
  language,
  onChange,
  syntaxError,
  onRun,
}: CodeEditorProps) {
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const highlightRef = useRef<HTMLPreElement>(null);
  const escapeTargetRef = useRef<HTMLDivElement>(null);
  const savedSelectionRef = useRef<{ start: number; end: number } | null>(null);
  const [isExited, setIsExited] = useState(false);
  const textareaId = useId();

  const prefixLines = prefix ? prefix.split('\n') : [];
  const codeLines = code.split('\n');
  const suffixLines = suffix ? suffix.split('\n') : [];

  const highlightedLines = useMemo(() => {
    return codeLines.map((line) => tokenizeLine(line, language));
  }, [codeLines, language]);

  const syncScroll = () => {
    if (textareaRef.current && highlightRef.current) {
      highlightRef.current.scrollLeft = textareaRef.current.scrollLeft;
    }
  };

  const enterTextarea = () => {
    setIsExited(false);
    if (escapeTargetRef.current) {
      escapeTargetRef.current.tabIndex = -1;
    }
    if (textareaRef.current) {
      textareaRef.current.tabIndex = 0;
      textareaRef.current.focus();
      const sel = savedSelectionRef.current;
      if (sel) {
        try {
          textareaRef.current.setSelectionRange(sel.start, sel.end);
        } catch {
          // ignore if value length changed
        }
      }
    }
  };

  const handleWrapperKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.target === escapeTargetRef.current && (e.key === 'Enter' || e.key === ' ')) {
      e.preventDefault();
      enterTextarea();
    }
  };

  // Handle Tab, Shift+Tab, Escape, and Ctrl+Enter shortcuts
  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Tab' && !e.shiftKey) {
      e.preventDefault();
      const target = e.currentTarget;
      const start = target.selectionStart;
      const end = target.selectionEnd;

      const newValue = code.substring(0, start) + '  ' + code.substring(end);
      onChange(newValue);

      setTimeout(() => {
        target.selectionStart = target.selectionEnd = start + 2;
      }, 0);
    } else if (e.key === 'Tab' && e.shiftKey) {
      // Allow Shift+Tab to move backwards out of the editor cleanly
      return;
    } else if (e.key === 'Escape') {
      e.preventDefault();
      const target = e.currentTarget;
      savedSelectionRef.current = {
        start: target.selectionStart,
        end: target.selectionEnd,
      };
      setIsExited(true);
      target.tabIndex = -1;
      if (escapeTargetRef.current) {
        escapeTargetRef.current.tabIndex = 0;
        escapeTargetRef.current.focus();
      } else {
        target.blur();
      }
    } else if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
      e.preventDefault();
      if (onRun) {
        onRun();
      }
    }
  };

  return (
    <div
      ref={escapeTargetRef}
      tabIndex={isExited ? 0 : -1}
      onKeyDown={handleWrapperKeyDown}
      aria-label="Code editor container"
      className="flex flex-col h-full bg-[var(--bg-panel)] text-[var(--text-primary)] rounded-xl border border-[var(--border-subtle)] overflow-hidden shadow-xs transition-colors duration-150 focus:outline-2 focus:outline-offset-2 focus:outline-[var(--focus-ring)]"
    >
      {/* Editor Header Bar */}
      <div className="flex items-center justify-between px-4 py-2.5 bg-[var(--bg-panel-header)] border-b border-[var(--border-subtle)] text-xs font-mono text-[var(--text-muted)]">
        <div className="flex items-center gap-2">
          <FileCode2 className="w-3.5 h-3.5 text-[var(--accent-text)]" />
          <span className="font-medium text-[var(--text-primary)]">
            {language === 'css' ? 'style.css' : 'script.js'}
          </span>
        </div>
        <span className="text-[11px] text-[var(--text-faint)] font-sans">
          Only highlighted lines are editable
        </span>
      </div>

      {/* Editor Canvas */}
      <div className="flex-1 overflow-auto p-3 bg-[var(--bg-surface)] font-mono text-sm leading-6 flex">
        {/* Line Numbers Column */}
        <div className="select-none text-right pr-3 pl-1 text-[var(--text-faint)] border-r border-[var(--border-subtle)] font-mono tabular-nums text-xs leading-6 min-w-[2.5rem] shrink-0">
          {/* Prefix Line Numbers */}
          {prefixLines.map((_, i) => (
            <div key={`pre-${i}`} className="flex items-center justify-end gap-1 opacity-60 h-6 leading-6">
              <Lock className="w-2.5 h-2.5 text-[var(--text-faint)]" />
              <span>{i + 1}</span>
            </div>
          ))}

          {/* Editable Code Line Numbers (matching 1-based editable error line numbers) */}
          {codeLines.map((_, i) => {
            const displayLineNum = prefixLines.length + i + 1;
            const editableLineNum = i + 1;
            const hasError = Boolean(syntaxError && syntaxError.line === editableLineNum);
            return (
              <div
                key={`code-${i}`}
                className={`h-6 leading-6 ${
                  hasError
                    ? 'text-[var(--danger-text)] font-bold bg-[var(--danger-soft)] -mr-3 pr-3 rounded-l'
                    : 'text-[var(--accent-text)] font-medium'
                }`}
              >
                {displayLineNum}
              </div>
            );
          })}

          {/* Suffix Line Numbers */}
          {suffixLines.map((_, i) => {
            const lineNum = prefixLines.length + codeLines.length + i + 1;
            return (
              <div key={`suf-${i}`} className="flex items-center justify-end gap-1 opacity-60 h-6 leading-6">
                <Lock className="w-2.5 h-2.5 text-[var(--text-faint)]" />
                <span>{lineNum}</span>
              </div>
            );
          })}
        </div>

        {/* Code Content Column */}
        <div className="flex-1 pl-3 font-mono text-xs sm:text-sm leading-6 flex flex-col min-w-0">
          {/* Locked Prefix */}
          {prefix && (
            <pre className="text-[var(--text-faint)] select-none whitespace-pre opacity-80 pointer-events-none leading-6 m-0">
              {prefix}
            </pre>
          )}

          {/* Active Editable Area with Syntax Colouring Overlay */}
          <div
            className="relative rounded transition-shadow"
            style={{
              backgroundColor: 'var(--bg-editor-active)',
              boxShadow: 'inset 0 0 0 1px var(--accent-border)',
            }}
          >
            <label htmlFor={textareaId} className="sr-only">
              Editable code area
            </label>

            {/* Syntax Highlighted Visual Layer */}
            <pre
              ref={highlightRef}
              aria-hidden="true"
              data-testid="syntax-overlay"
              className="pointer-events-none select-none font-mono text-xs sm:text-sm leading-6 px-1.5 py-0.5 whitespace-pre overflow-hidden m-0"
              style={{ tabSize: 2 }}
            >
              {highlightedLines.map((lineTokens, lineIdx) => (
                <div key={lineIdx} className="h-6 leading-6">
                  {lineTokens.length === 0 ? (
                    <span> </span>
                  ) : (
                    lineTokens.map((tok, tokIdx) => (
                      <span key={tokIdx} style={{ color: tok.color }}>
                        {tok.text}
                      </span>
                    ))
                  )}
                </div>
              ))}
            </pre>

            {/* Transparent Interactive Textarea */}
            <textarea
              id={textareaId}
              ref={textareaRef}
              tabIndex={isExited ? -1 : 0}
              value={code}
              onChange={(e) => onChange(e.target.value)}
              onMouseDown={() => setIsExited(false)}
              onFocus={() => setIsExited(false)}
              onKeyDown={handleKeyDown}
              onScroll={syncScroll}
              spellCheck={false}
              autoCapitalize="off"
              autoComplete="off"
              autoCorrect="off"
              wrap="off"
              rows={Math.max(codeLines.length, 2)}
              style={{
                caretColor: 'var(--caret-color)',
                tabSize: 2,
              }}
              className="absolute inset-0 w-full h-full bg-transparent text-transparent resize-none font-mono text-xs sm:text-sm leading-6 px-1.5 py-0.5 whitespace-pre overflow-x-auto overflow-y-hidden rounded focus:outline-2 focus:outline-offset-2 focus:outline-[var(--focus-ring)] block"
              aria-label="Code editor input"
            />
          </div>

          {/* Locked Suffix */}
          {suffix && (
            <pre className="text-[var(--text-faint)] select-none whitespace-pre opacity-80 pointer-events-none leading-6 m-0">
              {suffix}
            </pre>
          )}
        </div>
      </div>

      {/* Syntax / Runtime Error Callout */}
      {syntaxError && (
        <div
          data-testid="syntax-error-banner"
          className="px-4 py-2 bg-[var(--danger-soft)] border-t border-[var(--danger-border)] text-[var(--text-primary)] text-xs flex items-center justify-between"
        >
          <div className="flex items-center gap-2">
            <span className="font-semibold text-[var(--danger-text)]">Line {syntaxError.line}:</span>
            <span>{syntaxError.message}</span>
          </div>
        </div>
      )}

      {/* Keyboard Accessibility Helper Note */}
      <div className="px-3 sm:px-4 py-1.5 bg-[var(--bg-panel-header)] border-t border-[var(--border-subtle)] text-[11px] text-[var(--text-muted)] flex items-center justify-between gap-2">
        <span>Press Esc to leave the editor, then Tab to move on. Press Enter to come back.</span>
        <span className="font-mono hidden sm:inline shrink-0">Tab: 2 spaces</span>
      </div>
    </div>
  );
}
