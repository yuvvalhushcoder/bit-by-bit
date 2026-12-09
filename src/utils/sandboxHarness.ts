import { CheckResult, Level } from '../types.ts';

export const ARENA_BASE_CSS = `
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body {
    background: #090d16;
    color: #f1f5f9;
    font-family: 'Plus Jakarta Sans', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
    padding: 16px;
    min-height: 100vh;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    overflow: hidden;
    gap: 10px;
  }
  .arena {
    position: relative;
    width: 100%;
    max-width: 380px;
    height: 260px;
    background: radial-gradient(circle at 50% 50%, #0f172a 0%, #020617 100%);
    border: 1.5px solid #1e293b;
    border-radius: 16px;
    padding: 16px;
    overflow: hidden;
    box-shadow: inset 0 0 40px rgba(0,0,0,0.6);
  }
  .relative-arena, .relative-container {
    position: relative !important;
  }
  .flex-row {
    display: flex;
    gap: 16px;
    align-items: center;
    justify-content: center;
  }
  /* Robot styles */
  .robot-unit, .robot-pod, #bit {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 54px;
    height: 54px;
    background: #1e293b;
    border: 2px solid #38bdf8;
    border-radius: 12px;
    font-family: 'JetBrains Mono', ui-monospace, monospace;
    font-weight: bold;
    font-size: 11px;
    color: #38bdf8;
    box-shadow: 0 4px 12px rgba(56, 189, 248, 0.2);
    transition: transform 0.2s ease;
  }
  .robot-unit.at-pad {
    transform: scale(1.15);
    border-color: #34d399;
    color: #34d399;
    box-shadow: 0 0 16px #34d399;
  }
  /* Pad styles */
  .pad, .target-pad, .pad-box, .square-pad, #pad {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 90px;
    height: 90px;
    background: #0f172a;
    border: 2px solid #334155;
    border-radius: 12px;
    font-family: 'JetBrains Mono', ui-monospace, monospace;
    font-size: 11px;
    font-weight: 600;
    color: #94a3b8;
    text-align: center;
    user-select: none;
    padding: 8px;
  }
  .pad.safe {
    background: #064e3b;
    border-color: #10b981;
    color: #6ee7b7;
  }
  .pad.hazard {
    background: #450a0a;
    border-color: #ef4444;
    color: #fca5a5;
  }
  .pad.unpowered {
    border-style: dashed;
    opacity: 0.7;
  }
  .pad.powered {
    border-color: #10b981;
    box-shadow: 0 0 20px rgba(16, 185, 129, 0.4);
  }
  .pad.highlight {
    outline: 3px solid #38bdf8;
    outline-offset: 2px;
  }
  /* Ghost targets */
  .pad-ghost, .socket-ghost, .target-ghost {
    position: absolute;
    width: 90px;
    height: 90px;
    border: 2px dashed rgba(56, 189, 248, 0.45);
    border-radius: 12px;
    background: rgba(56, 189, 248, 0.06);
    pointer-events: none;
    z-index: 0;
  }
  .pad-ghost.round-ghost {
    border-radius: 50% !important;
  }
  .pad-ghost.corner-pad {
    bottom: 16px;
    right: 16px;
    width: 54px;
    height: 54px;
  }
  /* Target look preview badge for non-spatial CSS levels */
  .target-look-bar {
    width: 100%;
    max-width: 380px;
    padding: 8px 12px;
    border-radius: 10px;
    border: 1px dashed rgba(56, 189, 248, 0.4);
    background: rgba(15, 23, 42, 0.85);
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
    font-size: 11px;
    color: #94a3b8;
  }
  .target-look-label {
    font-family: 'JetBrains Mono', ui-monospace, monospace;
    font-size: 10px;
    text-transform: uppercase;
    letter-spacing: 0.06em;
    color: #38bdf8;
    shrink: 0;
  }
  /* Signs */
  .sign-board, .dock-sign, #sign {
    padding: 10px 14px;
    background: #0f172a;
    border: 1px solid #1e293b;
    border-radius: 8px;
    color: #64748b;
    font-size: 13px;
    font-weight: 500;
    text-align: left;
    margin-bottom: 12px;
  }
  .tag-chip {
    padding: 4px 8px;
    background: #1e293b;
    border: 1px solid #334155;
    border-radius: 6px;
    font-size: 11px;
    color: #cbd5e1;
    margin: 4px;
  }
  /* Buttons */
  .game-btn {
    padding: 8px 16px;
    background: #0284c7;
    color: #ffffff;
    border: none;
    border-radius: 8px;
    font-size: 12px;
    font-weight: 600;
    cursor: pointer;
    font-family: inherit;
  }
  .game-btn:hover {
    background: #0369a1;
  }
  .game-btn.reset-btn {
    background: #334155;
  }
  .terminal-arena {
    display: flex;
    flex-direction: column;
    justify-content: flex-start;
    gap: 12px;
  }
  .screen-header {
    font-size: 10px;
    font-family: 'JetBrains Mono', ui-monospace, monospace;
    color: #64748b;
    letter-spacing: 0.08em;
    border-bottom: 1px solid #1e293b;
    padding-bottom: 4px;
  }
  .console-box {
    font-family: 'JetBrains Mono', ui-monospace, monospace;
    font-size: 12px;
    color: #38bdf8;
    background: #020617;
    border: 1px solid #1e293b;
    padding: 12px;
    border-radius: 8px;
  }
  .history-list {
    list-style: none;
    font-family: 'JetBrains Mono', ui-monospace, monospace;
    font-size: 11px;
    color: #94a3b8;
    display: flex;
    flex-direction: column;
    gap: 4px;
    max-height: 80px;
    overflow-y: auto;
  }
  .history-list li {
    background: #1e293b;
    padding: 4px 8px;
    border-radius: 4px;
  }
  .history-label {
    font-size: 10px;
    font-family: 'JetBrains Mono', ui-monospace, monospace;
    color: #64748b;
    margin-top: 4px;
  }
  .counter-display {
    font-size: 14px;
    font-weight: 600;
    color: #38bdf8;
    margin-bottom: 8px;
  }
  .actions {
    display: flex;
    gap: 8px;
    margin-bottom: 8px;
  }
  .pad-list {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
  }
  .half-w {
    width: calc(50% - 10px);
  }
  .grid-board, #grid-board, #board {
    display: block;
    width: 100%;
    height: 100%;
  }
  .cell {
    background: #1e293b;
    border: 1px solid #334155;
    border-radius: 6px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-family: 'JetBrains Mono', ui-monospace, monospace;
    font-size: 12px;
    color: #94a3b8;
    min-height: 48px;
  }
  .obstacle-z, .obstacle-layer {
    position: absolute;
    top: 20px;
    left: 20px;
    width: 120px;
    height: 120px;
    background: #020617;
    border: 1px solid #334155;
    z-index: 1;
    border-radius: 12px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 10px;
    color: #475569;
  }
  .target-z, .pad-layer {
    position: absolute;
    top: 40px;
    left: 40px;
    width: 120px;
    height: 120px;
    display: flex;
    align-items: center;
    justify-content: center;
  }
`;

export function parseRgbColor(colorStr: string): [number, number, number] | null {
  const match = colorStr.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)/i);
  if (match) {
    return [parseInt(match[1], 10), parseInt(match[2], 10), parseInt(match[3], 10)];
  }
  return null;
}

/**
 * Translate raw JS syntax/runtime errors into plain English.
 */
export function friendlyJsError(rawMessage: string): string {
  const msg = rawMessage.replace(/^Uncaught\s+/i, '').replace(/^(SyntaxError|ReferenceError|TypeError|RangeError):\s*/i, '');
  if (/Your loop ran too many times|Maximum call stack size exceeded/i.test(msg)) {
    return 'Your loop never stopped, so I paused it. Check the condition that ends it.';
  }
  const tokenMatch = msg.match(/Unexpected token ['"]?(.+?)['"]?$/i);
  if (tokenMatch) {
    return `Something is missing or unexpected near '${tokenMatch[1]}'.`;
  }
  if (/Unexpected end of input/i.test(msg)) {
    return 'A closing bracket }, parenthesis ), or quote is missing.';
  }
  if (/Unexpected identifier/i.test(msg)) {
    return 'Something looks out of place here. Check for a missing semicolon or operator.';
  }
  const notDefMatch = msg.match(/^(\w+) is not defined/i);
  if (notDefMatch) {
    return `"${notDefMatch[1]}" has not been created yet. Check its spelling or declare it first.`;
  }
  if (/Assignment to constant variable/i.test(msg)) {
    return 'You tried to change a const variable. Use let if a value needs to change.';
  }
  return msg;
}

/**
 * Validate JS syntax and report the 1-based line number within the editable area.
 */
export function validateJsSyntax(
  prefix: string,
  playerCode: string,
  suffix: string
): { line: number; message: string } | null {
  const fullScript = `${prefix}\n${playerCode}\n${suffix}`;
  try {
    new Function(fullScript);
    return null;
  } catch (err: unknown) {
    if (!(err instanceof SyntaxError)) return null;
    const rawMsg = err.message;
    const editableLines = playerCode.split('\n');
    let detectedLine = editableLines.length;

    // Incrementally test lines 1..N to find the first line that introduces a non-EOF syntax error
    for (let k = 1; k <= editableLines.length; k++) {
      const partial = `${prefix}\n${editableLines.slice(0, k).join('\n')}`;
      try {
        new Function(partial);
      } catch (partialErr: unknown) {
        if (partialErr instanceof SyntaxError) {
          const pMsg = partialErr.message;
          if (!/Unexpected end of input/i.test(pMsg)) {
            detectedLine = k;
            return {
              line: detectedLine,
              message: friendlyJsError(pMsg),
            };
          }
        }
      }
    }

    // If only EOF error (e.g. unclosed '{' or '('), find first unclosed opener line
    let braceDepth = 0;
    let parenDepth = 0;
    let firstUnclosedLine = 1;
    let recorded = false;
    for (let i = 0; i < editableLines.length; i++) {
      const line = editableLines[i];
      for (let j = 0; j < line.length; j++) {
        const ch = line[j];
        if (ch === '{') {
          if (braceDepth === 0 && !recorded) {
            firstUnclosedLine = i + 1;
            recorded = true;
          }
          braceDepth++;
        } else if (ch === '}') {
          braceDepth = Math.max(0, braceDepth - 1);
        } else if (ch === '(') {
          if (parenDepth === 0 && !recorded) {
            firstUnclosedLine = i + 1;
            recorded = true;
          }
          parenDepth++;
        } else if (ch === ')') {
          parenDepth = Math.max(0, parenDepth - 1);
        }
      }
    }
    if (braceDepth > 0 || parenDepth > 0) {
      detectedLine = firstUnclosedLine;
    }

    return {
      line: Math.max(1, detectedLine),
      message: friendlyJsError(rawMsg),
    };
  }
}

/**
 * Validate CSS syntax line by line: unmatched braces, missing ':', missing ';', and unknown properties via CSS.supports.
 */
export function validateCssSyntax(
  prefix: string,
  playerCode: string,
  suffix: string
): { line: number; message: string } | null {
  const countBraces = (text: string) => {
    let open = 0;
    let close = 0;
    let inComment = false;
    for (let i = 0; i < text.length; i++) {
      if (!inComment && text[i] === '/' && text[i + 1] === '*') {
        inComment = true;
        i++;
      } else if (inComment && text[i] === '*' && text[i + 1] === '/') {
        inComment = false;
        i++;
      } else if (!inComment) {
        if (text[i] === '{') open++;
        else if (text[i] === '}') close++;
      }
    }
    return open - close;
  };

  let depth = countBraces(prefix);
  const lines = playerCode.split('\n');
  let inComment = false;
  let lastOpenLine = 1;

  for (let i = 0; i < lines.length; i++) {
    const lineNum = i + 1;
    const rawLine = lines[i];

    // Strip block comments on this line while preserving comment state
    let clean = '';
    for (let j = 0; j < rawLine.length; j++) {
      if (!inComment && rawLine[j] === '/' && rawLine[j + 1] === '*') {
        inComment = true;
        j++;
      } else if (inComment && rawLine[j] === '*' && rawLine[j + 1] === '/') {
        inComment = false;
        j++;
      } else if (!inComment) {
        clean += rawLine[j];
      }
    }

    const trimmed = clean.trim();
    if (!trimmed) continue;

    // Track braces on this line
    let openOnLine = 0;
    let closeOnLine = 0;
    for (const ch of trimmed) {
      if (ch === '{') openOnLine++;
      else if (ch === '}') closeOnLine++;
    }

    if (openOnLine > 0 || closeOnLine > 0) {
      // Handle lines with braces (e.g. ".pad {" or "}" or "#a { color: red; }")
      for (const ch of trimmed) {
        if (ch === '{') {
          if (depth === 0) lastOpenLine = lineNum;
          depth++;
        } else if (ch === '}') {
          depth--;
          if (depth < 0) {
            return {
              line: lineNum,
              message: "Extra closing '}' found with no matching '{'.",
            };
          }
        }
      }
      continue;
    }

    // Inside a rule block: expect a CSS property declaration
    if (depth > 0) {
      const colonIdx = trimmed.indexOf(':');
      if (colonIdx === -1) {
        return {
          line: lineNum,
          message: "Missing ':' between the CSS property name and its value.",
        };
      }

      const propName = trimmed.slice(0, colonIdx).trim();
      const propVal = trimmed.slice(colonIdx + 1).replace(/;$/, '').trim();

      if (!propName) {
        return {
          line: lineNum,
          message: "Missing property name before ':'.",
        };
      }

      if (typeof CSS !== 'undefined' && typeof CSS.supports === 'function') {
        const isKnownProp =
          CSS.supports(propName, 'inherit') ||
          (propVal.length > 0 && CSS.supports(propName, propVal));
        if (!isKnownProp) {
          return {
            line: lineNum,
            message: `Unknown CSS property "${propName}". Check the spelling.`,
          };
        }
      }

      if (!trimmed.endsWith(';')) {
        return {
          line: lineNum,
          message: "Missing ';' at the end of this line.",
        };
      }
    }
  }

  const finalDepth = depth + countBraces(suffix);
  if (finalDepth > 0) {
    return {
      line: lastOpenLine,
      message: "Missing closing '}' for this rule block.",
    };
  }
  if (finalDepth < 0) {
    return {
      line: lines.length,
      message: "Extra closing '}' found with no matching '{'.",
    };
  }

  return null;
}

/**
 * Instruments while, for, do-while, and function bodies with __bitStep() calls
 * on the exact same lines (zero added newlines) to stop infinite loops safely.
 */
export function instrumentLoops(code: string): string {
  const n = code.length;
  let out = '';
  let i = 0;

  const isIdentChar = (c: string) => /[A-Za-z0-9_$]/.test(c);

  const skipSpacesAndComments = (pos: number): number => {
    let p = pos;
    while (p < n) {
      if (/\s/.test(code[p])) {
        p++;
      } else if (code[p] === '/' && code[p + 1] === '/') {
        while (p < n && code[p] !== '\n') p++;
      } else if (code[p] === '/' && code[p + 1] === '*') {
        p += 2;
        while (p < n && !(code[p] === '*' && code[p + 1] === '/')) p++;
        p += 2;
      } else {
        break;
      }
    }
    return p;
  };

  const findMatchingParen = (openIdx: number): number => {
    let depth = 0;
    let p = openIdx;
    while (p < n) {
      const ch = code[p];
      if (ch === '"' || ch === "'" || ch === '`') {
        p = skipString(p);
        continue;
      }
      if (ch === '/' && code[p + 1] === '/') {
        while (p < n && code[p] !== '\n') p++;
        continue;
      }
      if (ch === '/' && code[p + 1] === '*') {
        p += 2;
        while (p < n && !(code[p] === '*' && code[p + 1] === '/')) p++;
        p += 2;
        continue;
      }
      if (ch === '(') depth++;
      else if (ch === ')') {
        depth--;
        if (depth === 0) return p;
      }
      p++;
    }
    return -1;
  };

  const skipString = (startIdx: number): number => {
    const quote = code[startIdx];
    let p = startIdx + 1;
    while (p < n) {
      if (code[p] === '\\') {
        p += 2;
        continue;
      }
      if (quote === '`' && code[p] === '$' && code[p + 1] === '{') {
        p += 2;
        let braceD = 1;
        while (p < n && braceD > 0) {
          if (code[p] === '"' || code[p] === "'" || code[p] === '`') {
            p = skipString(p);
            continue;
          }
          if (code[p] === '{') braceD++;
          else if (code[p] === '}') braceD--;
          p++;
        }
        continue;
      }
      if (code[p] === quote) return p + 1;
      p++;
    }
    return n;
  };

  while (i < n) {
    const ch = code[i];

    // Copy strings verbatim
    if (ch === '"' || ch === "'" || ch === '`') {
      const end = skipString(i);
      out += code.slice(i, end);
      i = end;
      continue;
    }

    // Copy comments verbatim
    if (ch === '/' && code[i + 1] === '/') {
      const start = i;
      while (i < n && code[i] !== '\n') i++;
      out += code.slice(start, i);
      continue;
    }
    if (ch === '/' && code[i + 1] === '*') {
      const start = i;
      i += 2;
      while (i < n && !(code[i] === '*' && code[i + 1] === '/')) i++;
      i += 2;
      out += code.slice(start, i);
      continue;
    }

    // Arrow function "=> {"
    if (ch === '=' && code[i + 1] === '>') {
      const afterArrow = skipSpacesAndComments(i + 2);
      if (code[afterArrow] === '{') {
        out += code.slice(i, afterArrow + 1) + '__bitStep();';
        i = afterArrow + 1;
        continue;
      }
    }

    // Identifier keywords: while, for, do, function
    if (isIdentChar(ch) && (i === 0 || !isIdentChar(code[i - 1]))) {
      let j = i;
      while (j < n && isIdentChar(code[j])) j++;
      const word = code.slice(i, j);

      if (word === 'while' || word === 'for') {
        // Ensure it isn't preceded by '.' (like obj.for)
        const prevCharIdx = i - 1;
        if (prevCharIdx >= 0 && code[prevCharIdx] === '.') {
          out += word;
          i = j;
          continue;
        }
        const openParen = skipSpacesAndComments(j);
        if (code[openParen] === '(') {
          const closeParen = findMatchingParen(openParen);
          if (closeParen !== -1) {
            const bodyStart = skipSpacesAndComments(closeParen + 1);
            if (code[bodyStart] === '{') {
              out += code.slice(i, bodyStart + 1) + '__bitStep();';
              i = bodyStart + 1;
              continue;
            } else {
              // Single-statement loop without braces (e.g. while(true); or while(true) x++;)
              out += code.slice(i, bodyStart);
              let stmtEnd = bodyStart;
              let parenD = 0;
              while (stmtEnd < n) {
                const sc = code[stmtEnd];
                if (sc === '"' || sc === "'" || sc === '`') {
                  stmtEnd = skipString(stmtEnd);
                  continue;
                }
                if (sc === '(') parenD++;
                else if (sc === ')') parenD = Math.max(0, parenD - 1);
                else if (sc === ';' && parenD === 0) {
                  stmtEnd++;
                  break;
                } else if (sc === '\n' && parenD === 0 && stmtEnd > bodyStart) {
                  break;
                }
                stmtEnd++;
              }
              const stmt = code.slice(bodyStart, stmtEnd);
              out += `{__bitStep();${stmt}}`;
              i = stmtEnd;
              continue;
            }
          }
        }
      } else if (word === 'do') {
        const bodyStart = skipSpacesAndComments(j);
        if (code[bodyStart] === '{') {
          out += code.slice(i, bodyStart + 1) + '__bitStep();';
          i = bodyStart + 1;
          continue;
        }
      } else if (word === 'function') {
        let p = skipSpacesAndComments(j);
        if (code[p] === '*') p = skipSpacesAndComments(p + 1);
        if (isIdentChar(code[p])) {
          while (p < n && isIdentChar(code[p])) p++;
          p = skipSpacesAndComments(p);
        }
        if (code[p] === '(') {
          const closeParen = findMatchingParen(p);
          if (closeParen !== -1) {
            const bodyStart = skipSpacesAndComments(closeParen + 1);
            if (code[bodyStart] === '{') {
              out += code.slice(i, bodyStart + 1) + '__bitStep();';
              i = bodyStart + 1;
              continue;
            }
          }
        }
      }

      out += word;
      i = j;
      continue;
    }

    out += ch;
    i++;
  }

  return out;
}

/**
 * Generates a full srcdoc HTML document that runs player code and the level's check
 * completely inside the sandbox="allow-scripts" iframe, then posts the result back.
 */
export function buildSandboxSrcdoc(
  level: Level,
  playerCode: string,
  token: string
): string {
  const fullCss =
    level.section === 'css'
      ? `${level.starterPrefix}\n${playerCode}\n${level.starterSuffix}`
      : '';

  const safePlayerCodeLiteral = JSON.stringify(playerCode).replace(/<\/script/gi, '<\\/script');
  const checkFnSource = level.check.toString().replace(/<\/script/gi, '<\\/script');
  const bindings = level.checkBindings || [];

  // For JS levels, prepare top-level player script (NOT wrapped in try/catch or a function)
  let jsPlayerScript = '';
  let playerScriptLineOffset = 0;

  // Build <head> harness script (self-removing IIFE so player JS cannot inspect token)
  const bindingsCheckScript =
    level.section === 'js'
      ? `<script>
(function() {
  var __vars = window.__bitVars || {};
  ${bindings
    .map(
      (b) =>
        `if (typeof ${b} !== "undefined") { __vars[${JSON.stringify(b)}] = ${b}; try { window[${JSON.stringify(b)}] = ${b}; } catch(e) {} }`
    )
    .join('\n  ')}
  window.__bitVars = __vars;
})();
</script>`
      : '';

  const targetLookBlock =
    level.section === 'css' && level.targetLookHtml
      ? `<div class="target-look-bar"><span class="target-look-label">Target Look</span><div>${level.targetLookHtml}</div></div>`
      : '';

  const safeFullCss = fullCss.replace(/<\/style/gi, '<\\/style');

  const headPart = `<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <style>${ARENA_BASE_CSS}</style>
  <style>${safeFullCss}</style>
  <script>
(function() {
  if (document.currentScript) document.currentScript.remove();
  var __TOKEN = ${JSON.stringify(token)};
  var __post = window.parent.postMessage.bind(window.parent);
  var __logs = [];
  var __errors = [];
  var __capturedError = null;
  var __ops = 0;
  var __playerCodeStr = ${safePlayerCodeLiteral};
  var __parseRgb = ${parseRgbColor.toString()};

  Object.defineProperty(window, '__bitStep', {
    value: function() {
      if (++__ops > 100000) {
        throw new Error('Your loop ran too many times');
      }
    },
    writable: false,
    configurable: false
  });

  var __origLog = console.log;
  console.log = function() {
    var args = Array.prototype.slice.call(arguments);
    try { __origLog.apply(console, args); } catch (e) {}
    var line = args.map(function(a) {
      if (typeof a === 'object' && a !== null) {
        try { return JSON.stringify(a); } catch (e) { return String(a); }
      }
      return String(a);
    }).join(' ');
    __logs.push(line);
  };

  var __origErr = console.error;
  console.error = function() {
    var args = Array.prototype.slice.call(arguments);
    try { __origErr.apply(console, args); } catch (e) {}
    var line = args.map(function(a) { return String(a); }).join(' ');
    __errors.push(line);
  };

  window.onerror = function(msg, src, lineno, colno, err) {
    if (!__capturedError) {
      var errText = (err && err.message) ? err.message : String(msg || 'Runtime error');
      __capturedError = {
        message: errText,
        lineno: lineno || 0
      };
    }
    return true;
  };

  var __levelCheck = (${checkFnSource});

  window.addEventListener('DOMContentLoaded', function() {
    if (__capturedError) {
      __post({
        type: 'bit-sandbox-result',
        token: __TOKEN,
        passed: false,
        message: '',
        consoleLines: __logs,
        error: {
          message: __capturedError.message,
          lineno: __capturedError.lineno
        }
      }, '*');
      return;
    }

    var ctx = {
      document: document,
      window: window,
      logs: __logs,
      errors: __errors,
      vars: window.__bitVars || {},
      playerCode: __playerCodeStr,
      parseRgb: __parseRgb
    };

    var finish = function(res) {
      __post({
        type: 'bit-sandbox-result',
        token: __TOKEN,
        passed: Boolean(res && res.success),
        message: (res && res.feedback) ? String(res.feedback) : '',
        consoleLines: __logs,
        error: null
      }, '*');
    };

    var handleCheckError = function(err) {
      var msg = (err && err.message) ? err.message : String(err);
      if (/Your loop ran too many times|Maximum call stack/i.test(msg)) {
        __post({
          type: 'bit-sandbox-result',
          token: __TOKEN,
          passed: false,
          message: '',
          consoleLines: __logs,
          error: { message: msg, lineno: 0 }
        }, '*');
        return;
      }
      __post({
        type: 'bit-sandbox-result',
        token: __TOKEN,
        passed: false,
        message: 'Check error: ' + msg,
        consoleLines: __logs,
        error: null
      }, '*');
    };

    try {
      var maybePromise = __levelCheck(ctx);
      if (maybePromise && typeof maybePromise.then === 'function') {
        maybePromise.then(finish, handleCheckError);
      } else {
        finish(maybePromise);
      }
    } catch (err) {
      handleCheckError(err);
    }
  });
})();
  </script>
</head>
<body>
${level.starterHtml}
${targetLookBlock}
`;

  if (level.section === 'js') {
    const rawFull = `${level.starterPrefix}\n${playerCode}\n${level.starterSuffix}`;
    let hasSyntaxErr = false;
    try {
      new Function(rawFull);
    } catch {
      hasSyntaxErr = true;
    }

    const codeToRun = (hasSyntaxErr ? rawFull : instrumentLoops(rawFull)).replace(/<\/script/gi, '<\\/script');
    const prefixBlock = `${headPart}<script>\n`;
    const prefixLinesCount = level.starterPrefix ? level.starterPrefix.split('\n').length : 0;
    // Exact 1-based line in srcdoc where editable playerCode starts
    playerScriptLineOffset = prefixBlock.split('\n').length + prefixLinesCount;
    jsPlayerScript = `<script>\n${codeToRun}\n</script>\n${bindingsCheckScript}`;

    void playerScriptLineOffset;
  }

  return `${headPart}${jsPlayerScript}
</body>
</html>`;
}

/**
 * Computes the exact 1-based line number in srcdoc where editable playerCode starts for JS levels.
 */
export function getEditableStartLineInSrcdoc(level: Level, playerCode: string, token: string): number {
  const srcdoc = buildSandboxSrcdoc(level, playerCode, token);
  const marker = '<body>\n';
  const bodyIdx = srcdoc.indexOf(marker);
  if (bodyIdx === -1) return 1;
  // Find the <script>\n right after starterHtml
  const scriptTagIdx = srcdoc.indexOf('<script>\n', bodyIdx);
  if (scriptTagIdx === -1) return 1;
  const beforePlayerScript = srcdoc.slice(0, scriptTagIdx + '<script>\n'.length);
  const baseLines = beforePlayerScript.split('\n').length;
  const prefixLines = level.starterPrefix ? level.starterPrefix.split('\n').length : 0;
  return baseLines + prefixLines;
}

export interface SelfTestRow {
  level: number;
  title: string;
  section: string;
  starterFails: boolean;
  solutionPasses: boolean;
  notes: string;
}

/**
 * Development self-test function: runs every level's starter and solution through
 * a real sandbox="allow-scripts" srcdoc iframe and postMessage pipeline.
 */
export async function runLevelSelfTests(allLevels: Level[]): Promise<SelfTestRow[]> {
  const runSingle = (level: Level, code: string): Promise<{ passed: boolean; message: string; error: string | null }> => {
    return new Promise((resolve) => {
      const token = `selftest_${level.id}_${Math.random().toString(36).slice(2)}`;
      const iframe = document.createElement('iframe');
      iframe.setAttribute('sandbox', 'allow-scripts');
      iframe.style.position = 'fixed';
      iframe.style.left = '-9999px';
      iframe.style.top = '-9999px';
      iframe.style.width = '420px';
      iframe.style.height = '380px';

      let settled = false;
      const cleanup = () => {
        window.removeEventListener('message', onMsg);
        clearTimeout(timer);
        if (iframe.parentNode) iframe.parentNode.removeChild(iframe);
      };

      const onMsg = (ev: MessageEvent) => {
        if (ev.source !== iframe.contentWindow) return;
        const data = ev.data;
        if (!data || data.type !== 'bit-sandbox-result' || data.token !== token) return;
        if (settled) return;
        settled = true;
        cleanup();
        resolve({
          passed: Boolean(data.passed),
          message: String(data.message || ''),
          error: data.error ? String(data.error.message || data.error) : null,
        });
      };

      const timer = setTimeout(() => {
        if (settled) return;
        settled = true;
        cleanup();
        resolve({ passed: false, message: 'Timeout after 2000ms', error: 'Timeout' });
      }, 2000);

      window.addEventListener('message', onMsg);
      iframe.srcdoc = buildSandboxSrcdoc(level, code, token);
      document.body.appendChild(iframe);
    });
  };

  const rows: SelfTestRow[] = [];
  for (const lvl of allLevels) {
    const startRes = await runSingle(lvl, lvl.starterEditable);
    const solRes = await runSingle(lvl, lvl.solution);
    const notes: string[] = [];
    if (startRes.passed) notes.push('STARTER_PASSED_FREE_WIN');
    if (!solRes.passed) notes.push(`SOLUTION_FAILED(${solRes.error || solRes.message})`);
    if (notes.length === 0) notes.push('OK');
    rows.push({
      level: lvl.id,
      title: lvl.title,
      section: lvl.section,
      starterFails: !startRes.passed,
      solutionPasses: solRes.passed,
      notes: notes.join('; '),
    });
  }

  console.table(rows);
  return rows;
}
