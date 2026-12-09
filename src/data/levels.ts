import { Level, CheckContext, CheckResult } from '../types.ts';

export const levels: Level[] = [
  // ==========================================
  // LEVEL 1: color
  // ==========================================
  {
    id: 1,
    section: 'css',
    title: 'Text Colour',
    concept: 'The color property sets the colour of text. You can use standard colour names like cyan, white, or hex values like #00f0ff.',
    example: 'color: cyan;',
    task: 'Change the text colour of the sign so Bit can read it in the dark. Make it a bright cyan colour.',
    starterHtml: `
<div class="arena">
  <div id="sign" class="sign-board">ENERGY RECHARGE DOCK</div>
  <div id="bit" class="robot-unit">BIT</div>
</div>`,
    starterPrefix: `/* CSS applied to the sign */\n#sign {\n  font-size: 16px;\n  `,
    starterEditable: `color: #1e293b;`,
    starterSuffix: `\n}`,
    language: 'css',
    targetDescription: 'Bright readable cyan text on the dark sign board.',
    targetLookHtml: `<span style="color:#00f0ff;font-family:monospace;font-weight:600;background:#0f172a;padding:3px 8px;border-radius:4px;">ENERGY RECHARGE DOCK</span>`,
    hints: [
      'Look at the color property on the sign. Right now it is set to a dark grey #1e293b.',
      'Change the color property value to cyan or #00f0ff.',
      'Type: color: #00f0ff;'
    ],
    solution: 'color: #00f0ff;',
    check: (ctx: CheckContext): CheckResult => {
      const sign = ctx.document.getElementById('sign');
      if (!sign) return { success: false, feedback: 'Could not find the #sign element.' };
      const comp = ctx.window.getComputedStyle(sign);
      const m = comp.color.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)/i);
      if (!m) return { success: false, feedback: 'Unable to read text colour.' };
      const rgb = [parseInt(m[1], 10), parseInt(m[2], 10), parseInt(m[3], 10)];
      const isCyan = rgb[1] > 200 && rgb[2] > 200 && rgb[0] < 100;
      const isLight = rgb[0] > 180 && rgb[1] > 180 && rgb[2] > 180;
      if (isCyan || isLight) {
        return { success: true, feedback: 'Great job! The sign glows brightly now and Bit can clearly read the docking station name.' };
      }
      return {
        success: false,
        feedback: `Your sign text is too dark (rgb(${rgb.join(', ')})). The sign needs a bright cyan or white colour.`
      };
    }
  },

  // ==========================================
  // LEVEL 2: background-color
  // ==========================================
  {
    id: 2,
    section: 'css',
    title: 'Background Colour',
    concept: 'The background-color property fills the area behind an element with colour. This helps highlight buttons, panels and charging pads.',
    example: 'background-color: #22c55e;',
    task: 'Paint the charging pad green using background-color so Bit knows it has live power.',
    starterHtml: `
<div class="arena">
  <div id="pad" class="target-pad">
    <span class="pad-label">CHARGER ALPHA</span>
  </div>
</div>`,
    starterPrefix: `/* Power up the charging pad */\n#pad {\n  width: 140px;\n  height: 140px;\n  `,
    starterEditable: `/* Add background-color here */`,
    starterSuffix: `\n}`,
    language: 'css',
    targetDescription: 'A vivid green background filling the charging pad.',
    targetLookHtml: `<span style="display:inline-block;padding:4px 10px;border-radius:6px;background:#22c55e;color:#052e16;font-weight:700;font-family:monospace;">CHARGER ALPHA</span>`,
    hints: [
      'You need to add a property inside the #pad block to fill its background.',
      'Use the background-color property with a green value such as #22c55e or lime.',
      'Type: background-color: #22c55e;'
    ],
    solution: 'background-color: #22c55e;',
    check: (ctx: CheckContext): CheckResult => {
      const pad = ctx.document.getElementById('pad');
      if (!pad) return { success: false, feedback: 'Could not find the #pad element.' };
      const comp = ctx.window.getComputedStyle(pad);
      const m = comp.backgroundColor.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)/i);
      if (!m) return { success: false, feedback: 'The pad does not have a valid background colour yet.' };
      const rgb = [parseInt(m[1], 10), parseInt(m[2], 10), parseInt(m[3], 10)];
      const isGreen = rgb[1] > 160 && rgb[1] > rgb[0] + 40 && rgb[1] > rgb[2] + 40;
      const isPureGreen = rgb[1] >= 128 && rgb[0] === 0 && rgb[2] === 0;
      if (isGreen || isPureGreen) {
        return { success: true, feedback: 'Pad energized! The glowing green background signals that power is online.' };
      }
      return {
        success: false,
        feedback: `The pad background is rgb(${rgb.join(', ')}). It needs a bright green colour.`
      };
    }
  },

  // ==========================================
  // LEVEL 3: font-size
  // ==========================================
  {
    id: 3,
    section: 'css',
    title: 'Font Size',
    concept: 'The font-size property specifies how large text looks. The most common unit on the web is pixels (px).',
    example: 'font-size: 24px;',
    task: 'Make the warning sign text 24px so Bit can read the safety warning from far away.',
    starterHtml: `
<div class="arena">
  <div id="sign" class="sign-board warning-sign">HIGH VOLTAGE ZONE</div>
</div>`,
    starterPrefix: `#sign {\n  color: #fbbf24;\n  `,
    starterEditable: `font-size: 13px;`,
    starterSuffix: `\n}`,
    language: 'css',
    targetDescription: 'Large 24px warning text on the caution board.',
    targetLookHtml: `<span style="color:#fbbf24;font-size:18px;font-weight:600;">HIGH VOLTAGE (24px)</span>`,
    hints: [
      'Find the font-size property on the sign.',
      'Change the 13px value to 24px.',
      'Type: font-size: 24px;'
    ],
    solution: 'font-size: 24px;',
    check: (ctx: CheckContext): CheckResult => {
      const sign = ctx.document.getElementById('sign');
      if (!sign) return { success: false, feedback: 'Could not find the #sign element.' };
      const fs = ctx.window.getComputedStyle(sign).fontSize;
      if (fs === '24px') {
        return { success: true, feedback: 'The sign is now 24px tall. Bit can clearly see the warning from across the room!' };
      }
      return {
        success: false,
        feedback: `Your sign text is ${fs}. The task requires 24px.`
      };
    }
  },

  // ==========================================
  // LEVEL 4: font-weight and font-family
  // ==========================================
  {
    id: 4,
    section: 'css',
    title: 'Font Weight and Family',
    concept: 'font-weight: bold; makes letters thicker. font-family: monospace; switches to an even typewriter-style font where every letter has the same width.',
    example: 'font-weight: bold;\nfont-family: monospace;',
    task: 'Make the terminal title bold and switch its font to monospace so it looks like a real robot console.',
    starterHtml: `
<div class="arena">
  <div id="terminal" class="terminal-box">
    <div id="title">BIT SYSTEM MONITOR</div>
    <div class="terminal-body">BATTERY: 42%</div>
  </div>
</div>`,
    starterPrefix: `#title {\n  color: #38bdf8;\n  `,
    starterEditable: `font-weight: normal;\n  font-family: sans-serif;`,
    starterSuffix: `\n}`,
    language: 'css',
    targetDescription: 'Bold monospace font on the terminal header.',
    targetLookHtml: `<span style="color:#38bdf8;font-weight:bold;font-family:monospace;">BIT SYSTEM MONITOR</span>`,
    hints: [
      'You need to change two properties: font-weight and font-family.',
      'Change font-weight to bold and font-family to monospace.',
      'Type:\nfont-weight: bold;\nfont-family: monospace;'
    ],
    solution: 'font-weight: bold;\nfont-family: monospace;',
    check: (ctx: CheckContext): CheckResult => {
      const title = ctx.document.getElementById('title');
      if (!title) return { success: false, feedback: 'Could not find the #title element.' };
      const s = ctx.window.getComputedStyle(title);
      const isBold = s.fontWeight === 'bold' || parseInt(s.fontWeight, 10) >= 700;
      const isMono = s.fontFamily.toLowerCase().includes('monospace') || s.fontFamily.toLowerCase().includes('courier');
      if (isBold && isMono) {
        return { success: true, feedback: 'Perfect! The console title is bold and styled with monospace characters.' };
      }
      if (!isBold) {
        return { success: false, feedback: `The title font-weight is ${s.fontWeight}. It needs to be bold.` };
      }
      return { success: false, feedback: `The title font-family is ${s.fontFamily}. Switch it to monospace.` };
    }
  },

  // ==========================================
  // LEVEL 5: text-align
  // ==========================================
  {
    id: 5,
    section: 'css',
    title: 'Text Alignment',
    concept: 'The text-align property positions inline text inside its container. Setting it to center positions the words right in the middle horizontally.',
    example: 'text-align: center;',
    task: 'Centre the text inside the dock sign so it balances neatly over the charging bay.',
    starterHtml: `
<div class="arena">
  <div id="sign" class="dock-sign">BAY 07 READY</div>
</div>`,
    starterPrefix: `#sign {\n  width: 240px;\n  padding: 10px;\n  background: #1e293b;\n  color: #38bdf8;\n  `,
    starterEditable: `text-align: left;`,
    starterSuffix: `\n}`,
    language: 'css',
    targetDescription: 'Horizontally centred text inside the docking banner.',
    targetLookHtml: `<div style="width:160px;background:#1e293b;color:#38bdf8;text-align:center;padding:3px 6px;border-radius:4px;font-family:monospace;">BAY 07 READY</div>`,
    hints: [
      'Change text-align from left to the middle alignment.',
      'Use the text-align property with the value center.',
      'Type: text-align: center;'
    ],
    solution: 'text-align: center;',
    check: (ctx: CheckContext): CheckResult => {
      const sign = ctx.document.getElementById('sign');
      if (!sign) return { success: false, feedback: 'Could not find the #sign element.' };
      const align = ctx.window.getComputedStyle(sign).textAlign;
      if (align === 'center') {
        return { success: true, feedback: 'Centered! The sign text is balanced right in the middle.' };
      }
      return { success: false, feedback: `The text is aligned to "${align}". It needs to be centered.` };
    }
  },

  // ==========================================
  // LEVEL 6: width and height
  // ==========================================
  {
    id: 6,
    section: 'css',
    title: 'Width and Height',
    concept: 'width sets the horizontal size of an element, and height sets the vertical size. Pixels (px) give exact dimensions.',
    example: 'width: 200px;\nheight: 100px;',
    task: 'Size the blue shield box to 200px wide and 100px tall so it covers the charging pad target.',
    starterHtml: `
<div class="arena">
  <div class="pad-ghost" style="top: 16px; left: 16px; width: 200px; height: 100px;"></div>
  <div id="shield" class="shield-box">ENERGY SHIELD</div>
</div>`,
    starterPrefix: `#shield {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-family: monospace;\n  font-size: 12px;\n  color: #7dd3fc;\n  background: rgba(56, 189, 248, 0.2);\n  border: 2px solid #38bdf8;\n  border-radius: 8px;\n  `,
    starterEditable: `width: 90px;\n  height: 50px;`,
    starterSuffix: `\n}`,
    language: 'css',
    targetDescription: 'A 200px wide by 100px tall shield box matching the dashed outline.',
    hints: [
      'Change width to 200px and height to 100px.',
      'Update both width and height properties inside #shield.',
      'Type:\nwidth: 200px;\nheight: 100px;'
    ],
    solution: 'width: 200px;\nheight: 100px;',
    check: (ctx: CheckContext): CheckResult => {
      const shield = ctx.document.getElementById('shield');
      if (!shield) return { success: false, feedback: 'Could not find the #shield element.' };
      const rect = shield.getBoundingClientRect();
      const w = Math.round(rect.width);
      const h = Math.round(rect.height);
      if (Math.abs(w - 200) <= 2 && Math.abs(h - 100) <= 2) {
        return { success: true, feedback: 'Shield deployed! It covers the 200px by 100px target pad.' };
      }
      return {
        success: false,
        feedback: `Your box is ${w}px wide and ${h}px high. The pad needs 200px width and 100px height.`
      };
    }
  },

  // ==========================================
  // LEVEL 7: margin
  // ==========================================
  {
    id: 7,
    section: 'css',
    title: 'Margins',
    concept: 'margin adds space outside an element, pushing it away from neighbouring items or borders. margin-left pushes it to the right.',
    example: 'margin-left: 40px;',
    task: 'Push the robot pod 40px away from the left edge so it lines up with the socket.',
    starterHtml: `
<div class="arena">
  <div class="socket-ghost" style="top: 16px; left: 56px; width: 70px; height: 70px;"></div>
  <div id="pod" class="robot-pod">BIT</div>
</div>`,
    starterPrefix: `#pod {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  width: 70px;\n  height: 70px;\n  background: #1e293b;\n  border: 2px solid #0284c7;\n  border-radius: 12px;\n  `,
    starterEditable: `/* Add margin-left here */`,
    starterSuffix: `\n}`,
    language: 'css',
    targetDescription: 'Bit pushed 40px to the right into the socket outline.',
    hints: [
      'You want blank space on the left outside of the element.',
      'Use margin-left (or the margin shorthand) with 40px on the left.',
      'Type: margin-left: 40px;'
    ],
    solution: 'margin-left: 40px;',
    check: (ctx: CheckContext): CheckResult => {
      const pod = ctx.document.getElementById('pod');
      if (!pod) return { success: false, feedback: 'Could not find the #pod element.' };
      const s = ctx.window.getComputedStyle(pod);
      const ml = Math.round(parseFloat(s.marginLeft));
      if (ml === 40) {
        return { success: true, feedback: 'Aligned! Bit pushed 40px from the left and slotted cleanly into the socket.' };
      }
      return {
        success: false,
        feedback: `Bit currently has ${s.marginLeft} of left margin. It needs 40px.`
      };
    }
  },

  // ==========================================
  // LEVEL 8: padding
  // ==========================================
  {
    id: 8,
    section: 'css',
    title: 'Padding',
    concept: 'Unlike margin (which is outside), padding adds breathing space inside the element, between its border and its inner contents.',
    example: 'padding: 20px;',
    task: 'Add 20px of padding inside the sign box so the text stops touching the border.',
    starterHtml: `
<div class="arena">
  <div id="sign" class="border-box">DOCKING PROTOCOL</div>
</div>`,
    starterPrefix: `#sign {\n  background: #0f172a;\n  border: 2px solid #38bdf8;\n  color: #f8fafc;\n  `,
    starterEditable: `padding: 0px;`,
    starterSuffix: `\n}`,
    language: 'css',
    targetDescription: '20px of breathing room all around inside the border.',
    targetLookHtml: `<span style="display:inline-block;padding:8px 14px;border:2px solid #38bdf8;background:#0f172a;color:#f8fafc;font-size:10px;">20px inner space</span>`,
    hints: [
      'Change padding: 0px; to add space inside all four sides.',
      'Use the padding property set to 20px.',
      'Type: padding: 20px;'
    ],
    solution: 'padding: 20px;',
    check: (ctx: CheckContext): CheckResult => {
      const sign = ctx.document.getElementById('sign');
      if (!sign) return { success: false, feedback: 'Could not find the #sign element.' };
      const s = ctx.window.getComputedStyle(sign);
      const pt = Math.round(parseFloat(s.paddingTop));
      const pr = Math.round(parseFloat(s.paddingRight));
      const pb = Math.round(parseFloat(s.paddingBottom));
      const pl = Math.round(parseFloat(s.paddingLeft));
      if (pt === 20 && pr === 20 && pb === 20 && pl === 20) {
        return { success: true, feedback: 'Spacious! The 20px of internal padding gives the text plenty of room.' };
      }
      return {
        success: false,
        feedback: `Your box has ${s.paddingTop} top and ${s.paddingLeft} left padding. It needs 20px on all four sides.`
      };
    }
  },

  // ==========================================
  // LEVEL 9: border
  // ==========================================
  {
    id: 9,
    section: 'css',
    title: 'Borders',
    concept: 'The border shorthand takes width, line style, and colour all in one declaration.',
    example: 'border: 3px solid #3b82f6;',
    task: 'Give the charging pad a 3px solid blue border.',
    starterHtml: `
<div class="arena">
  <div id="pad" class="pad-box">CHARGING PLATFORM</div>
</div>`,
    starterPrefix: `#pad {\n  width: 150px;\n  height: 100px;\n  background: #1e293b;\n  `,
    starterEditable: `/* Add your 3px solid blue border here */`,
    starterSuffix: `\n}`,
    language: 'css',
    targetDescription: 'A crisp 3px solid blue line framing the platform.',
    targetLookHtml: `<span style="display:inline-block;padding:4px 10px;background:#1e293b;border:3px solid #3b82f6;border-radius:6px;color:#cbd5e1;">3px solid blue</span>`,
    hints: [
      'The border property needs three parts: width, style, and colour.',
      'Use border: 3px solid blue; (or #3b82f6).',
      'Type: border: 3px solid #3b82f6;'
    ],
    solution: 'border: 3px solid #3b82f6;',
    check: (ctx: CheckContext): CheckResult => {
      const pad = ctx.document.getElementById('pad');
      if (!pad) return { success: false, feedback: 'Could not find the #pad element.' };
      const s = ctx.window.getComputedStyle(pad);
      const m = s.borderTopColor.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)/i);
      const rgb = m ? [parseInt(m[1], 10), parseInt(m[2], 10), parseInt(m[3], 10)] : null;
      const is3px = s.borderTopWidth === '3px';
      const isSolid = s.borderTopStyle === 'solid';
      const isBlue = rgb ? rgb[2] > 180 && rgb[2] > rgb[0] : false;
      if (is3px && isSolid && isBlue) {
        return { success: true, feedback: 'Solid protection! The 3px blue border shields the platform.' };
      }
      if (!is3px) return { success: false, feedback: `Your border width is ${s.borderTopWidth}. It needs to be 3px.` };
      if (!isSolid) return { success: false, feedback: `Your border style is ${s.borderTopStyle}. It needs to be solid.` };
      return { success: false, feedback: 'Your border colour is not blue yet. Pick a blue border colour.' };
    }
  },

  // ==========================================
  // LEVEL 10: border-radius
  // ==========================================
  {
    id: 10,
    section: 'css',
    title: 'Border Radius',
    concept: 'border-radius rounds the corners of elements. Applying border-radius: 50%; to a square element turns it into a perfect circle.',
    example: 'border-radius: 50%;',
    task: 'Turn the square charging pad into a circle using border-radius.',
    starterHtml: `
<div class="arena">
  <div class="pad-ghost round-ghost" style="top: 16px; left: 16px; width: 120px; height: 120px; border-radius: 50%;"></div>
  <div id="pad" class="square-pad">CORE</div>
</div>`,
    starterPrefix: `#pad {\n  width: 120px;\n  height: 120px;\n  background: #0284c7;\n  `,
    starterEditable: `border-radius: 0px;`,
    starterSuffix: `\n}`,
    language: 'css',
    targetDescription: 'A smooth round circular energy core matching the dashed circle.',
    hints: [
      'Use border-radius with a percentage value.',
      'Set border-radius to 50%.',
      'Type: border-radius: 50%;'
    ],
    solution: 'border-radius: 50%;',
    check: (ctx: CheckContext): CheckResult => {
      const pad = ctx.document.getElementById('pad');
      if (!pad) return { success: false, feedback: 'Could not find the #pad element.' };
      const s = ctx.window.getComputedStyle(pad);
      const r = s.borderTopLeftRadius;
      if (r === '50%' || parseFloat(r) >= 60) {
        return { success: true, feedback: 'Smooth curve! The square pad is now a round charging pad.' };
      }
      return { success: false, feedback: `The corners are curved to ${r}. Use a 50% radius for a full circle.` };
    }
  },

  // ==========================================
  // LEVEL 11: display (block, inline, none)
  // ==========================================
  {
    id: 11,
    section: 'css',
    title: 'Display Modes',
    concept: 'display controls how elements sit on a page. block takes a full line, inline sits side-by-side on the same line, and none hides an element completely.',
    example: '#banner { display: block; }\n.chip { display: inline; }\n.hazard { display: none; }',
    task: 'Make #beacon a block element, make .tag-chip items sit inline on one row, and hide .hazard using display: none;.',
    starterHtml: `
<div class="arena">
  <div class="pad-ghost" style="top: 16px; left: 16px; width: 140px; height: 28px; border-radius: 6px;"></div>
  <span id="beacon" class="tag-chip">BEACON ONLINE</span>
  <div id="tag-a" class="tag-chip">PAD A</div>
  <div id="tag-b" class="tag-chip">PAD B</div>
  <div id="hazard-pad" class="pad hazard">BROKEN PAD</div>
</div>`,
    starterPrefix: `/* Fix display modes */\n#beacon {\n  background: #064e3b;\n  border-color: #10b981;\n  color: #6ee7b7;\n}\n#hazard-pad {\n  width: 110px;\n  height: 42px;\n  margin-top: 8px;\n}\n`,
    starterEditable: `#beacon {\n  display: inline;\n}\n.tag-chip {\n  display: block;\n}\n.hazard {\n  display: block;\n}`,
    starterSuffix: ``,
    language: 'css',
    targetDescription: 'Beacon on its own line, tags side-by-side inline, broken pad hidden.',
    hints: [
      'Set #beacon to block, .tag-chip to inline, and .hazard to none.',
      'Use display: block; on #beacon, display: inline; on .tag-chip, and display: none; on .hazard.',
      'Type:\n#beacon {\n  display: block;\n}\n.tag-chip {\n  display: inline;\n}\n.hazard {\n  display: none;\n}'
    ],
    solution: `#beacon {\n  display: block;\n}\n.tag-chip {\n  display: inline;\n}\n.hazard {\n  display: none;\n}`,
    check: (ctx: CheckContext): CheckResult => {
      const beacon = ctx.document.getElementById('beacon');
      const tagA = ctx.document.getElementById('tag-a');
      const tagB = ctx.document.getElementById('tag-b');
      const hazard = ctx.document.getElementById('hazard-pad');
      if (!beacon || !tagA || !tagB || !hazard) {
        return { success: false, feedback: 'Could not find all layout elements.' };
      }
      const bDisp = ctx.window.getComputedStyle(beacon).display;
      const aDisp = ctx.window.getComputedStyle(tagA).display;
      const bTagDisp = ctx.window.getComputedStyle(tagB).display;
      const hDisp = ctx.window.getComputedStyle(hazard).display;
      if (bDisp === 'block' && aDisp === 'inline' && bTagDisp === 'inline' && hDisp === 'none') {
        return { success: true, feedback: 'Layout fixed! Beacon is block, tags sit inline, and the broken pad is hidden.' };
      }
      if (bDisp !== 'block') return { success: false, feedback: `#beacon has display: ${bDisp}. It needs display: block.` };
      if (aDisp !== 'inline' || bTagDisp !== 'inline') return { success: false, feedback: `The .tag-chip elements have display: ${aDisp}. Set them to inline.` };
      return { success: false, feedback: `The hazard pad has display: ${hDisp}. Hide it with display: none.` };
    }
  },

  // ==========================================
  // LEVEL 12: position relative
  // ==========================================
  {
    id: 12,
    section: 'css',
    title: 'Relative Positioning',
    concept: 'position: relative; keeps an element in the normal layout, and lets you nudge it from its starting spot using top and left.',
    example: 'position: relative;\nleft: 50px;\ntop: 30px;',
    task: 'Nudge Bit 50px right and 30px down with position: relative;, left: 50px;, and top: 30px;.',
    starterHtml: `
<div class="arena">
  <div class="pad-ghost" style="left: 66px; top: 46px; width: 54px; height: 54px;"></div>
  <div id="bit" class="robot-unit">BIT</div>
</div>`,
    starterPrefix: `#bit {\n  `,
    starterEditable: `/* Position Bit relatively and nudge */`,
    starterSuffix: `\n}`,
    language: 'css',
    targetDescription: 'Bit moved 50px right and 30px down onto the dashed pad.',
    hints: [
      'You need three declarations: position, left, and top.',
      'Set position: relative; left: 50px; top: 30px;',
      'Type:\nposition: relative;\nleft: 50px;\ntop: 30px;'
    ],
    solution: 'position: relative;\nleft: 50px;\ntop: 30px;',
    check: (ctx: CheckContext): CheckResult => {
      const bit = ctx.document.getElementById('bit');
      if (!bit) return { success: false, feedback: 'Could not find #bit element.' };
      const s = ctx.window.getComputedStyle(bit);
      const isRel = s.position === 'relative';
      const left = Math.round(parseFloat(s.left));
      const top = Math.round(parseFloat(s.top));
      if (isRel && left === 50 && top === 30) {
        return { success: true, feedback: 'Direct hit! Bit nudged right onto the charging socket.' };
      }
      if (!isRel) return { success: false, feedback: `Bit has position: ${s.position}. It needs position: relative.` };
      return { success: false, feedback: `Bit is at left: ${s.left} and top: ${s.top}. It needs left: 50px and top: 30px.` };
    }
  },

  // ==========================================
  // LEVEL 13: position absolute
  // ==========================================
  {
    id: 13,
    section: 'css',
    title: 'Absolute Positioning',
    concept: 'position: absolute; places an element relative to its positioned container. Setting bottom: 0; right: 0; pins it to the bottom-right corner.',
    example: 'position: absolute;\nbottom: 0;\nright: 0;',
    task: 'Pin Bit to the bottom-right corner of the arena using position: absolute;, bottom: 0;, and right: 0;.',
    starterHtml: `
<div class="arena relative-arena">
  <div class="pad-ghost corner-pad" style="bottom: 0px; right: 0px;"></div>
  <div id="bit" class="robot-unit">BIT</div>
</div>`,
    starterPrefix: `#bit {\n  `,
    starterEditable: `/* Pin Bit to the bottom-right corner */`,
    starterSuffix: `\n}`,
    language: 'css',
    targetDescription: 'Bit locked in the bottom-right corner of the arena box.',
    hints: [
      'Set position to absolute first.',
      'Add bottom: 0; and right: 0;',
      'Type:\nposition: absolute;\nbottom: 0;\nright: 0;'
    ],
    solution: 'position: absolute;\nbottom: 0;\nright: 0;',
    check: (ctx: CheckContext): CheckResult => {
      const bit = ctx.document.getElementById('bit');
      if (!bit) return { success: false, feedback: 'Could not find #bit element.' };
      const s = ctx.window.getComputedStyle(bit);
      const isAbs = s.position === 'absolute';
      const b = Math.round(parseFloat(s.bottom));
      const r = Math.round(parseFloat(s.right));
      if (isAbs && b === 0 && r === 0) {
        return { success: true, feedback: 'Locked in! Bit is anchored in the bottom-right charging station.' };
      }
      if (!isAbs) return { success: false, feedback: `Bit has position: ${s.position}. It needs position: absolute.` };
      return { success: false, feedback: `Bit has bottom: ${s.bottom} and right: ${s.right}. Pin it with 0 on both.` };
    }
  },

  // ==========================================
  // LEVEL 14: z-index
  // ==========================================
  {
    id: 14,
    section: 'css',
    title: 'Stacking with Z-Index',
    concept: 'z-index sets which element appears on top when elements overlap. Elements with higher z-index numbers sit above those with lower numbers.',
    example: 'z-index: 10;',
    task: 'Bring the green charging pad (#target-pad) in front of the overlapping obstacle (z-index: 1) by giving it z-index: 10;.',
    starterHtml: `
<div class="arena relative-arena">
  <div class="pad-ghost" style="top: 40px; left: 40px; width: 120px; height: 120px;"></div>
  <div id="target-pad" class="pad pad-layer">TARGET PAD</div>
  <div id="obstacle" class="obstacle-layer">OBSTACLE SHADOW</div>
</div>`,
    starterPrefix: `#target-pad {\n  position: relative;\n  background: #10b981;\n  color: #ecfdf5;\n  `,
    starterEditable: `z-index: 0;`,
    starterSuffix: `\n}`,
    language: 'css',
    targetDescription: 'The green charging pad brought in front of the dark obstacle.',
    hints: [
      'Increase the z-index on the target pad.',
      'Set z-index higher than 1, such as 10.',
      'Type: z-index: 10;'
    ],
    solution: 'z-index: 10;',
    check: (ctx: CheckContext): CheckResult => {
      const pad = ctx.document.getElementById('target-pad');
      if (!pad) return { success: false, feedback: 'Could not find #target-pad element.' };
      const s = ctx.window.getComputedStyle(pad);
      const z = parseInt(s.zIndex, 10);
      if (!Number.isNaN(z) && z >= 10) {
        return { success: true, feedback: 'Layer raised! The charging pad is now in front and ready for Bit.' };
      }
      return { success: false, feedback: `Current z-index is ${s.zIndex}. The obstacle is at 1, so raise it to at least 10.` };
    }
  },

  // ==========================================
  // LEVEL 15: flexbox part 1
  // ==========================================
  {
    id: 15,
    section: 'css',
    title: 'Flexbox Row Alignment',
    concept: 'display: flex; turns a container into a flexible row. justify-content aligns items along that row. flex-end pushes items to the right edge.',
    example: 'display: flex;\njustify-content: flex-end;',
    task: 'Use display: flex; and justify-content: flex-end; on the arena to line up the pads on the right edge.',
    starterHtml: `
<div id="arena" class="arena">
  <div class="pad-ghost" style="top: 16px; right: 16px; width: 270px; height: 90px;"></div>
  <div class="pad">PAD 1</div>
  <div class="pad">PAD 2</div>
  <div class="pad">PAD 3</div>
</div>`,
    starterPrefix: `#arena {\n  `,
    starterEditable: `/* Turn on flexbox and align pads to the right */`,
    starterSuffix: `\n}`,
    language: 'css',
    targetDescription: 'All three pads lined up in a row along the right edge.',
    hints: [
      'First set display: flex; to turn on flexbox.',
      'Then add justify-content: flex-end; to push items to the right.',
      'Type:\ndisplay: flex;\njustify-content: flex-end;'
    ],
    solution: 'display: flex;\njustify-content: flex-end;',
    check: (ctx: CheckContext): CheckResult => {
      const a = ctx.document.getElementById('arena');
      if (!a) return { success: false, feedback: 'Could not find #arena element.' };
      const s = ctx.window.getComputedStyle(a);
      const isFlex = s.display === 'flex';
      const isEnd = s.justifyContent === 'flex-end' || s.justifyContent === 'end';
      if (isFlex && isEnd) {
        return { success: true, feedback: 'Lined up! The charging pads are grouped at the right edge.' };
      }
      if (!isFlex) return { success: false, feedback: `The arena has display: ${s.display}. Switch it to flex.` };
      return { success: false, feedback: `justify-content is "${s.justifyContent}". Push the row to flex-end.` };
    }
  },

  // ==========================================
  // LEVEL 16: flexbox part 2
  // ==========================================
  {
    id: 16,
    section: 'css',
    title: 'Flex Direction and Align Items',
    concept: 'flex-direction: column; stacks items vertically. align-items: center; centers items horizontally in a column layout.',
    example: 'display: flex;\nflex-direction: column;\nalign-items: center;',
    task: 'Stack the pads in a centered vertical column using flex-direction: column; and align-items: center;.',
    starterHtml: `
<div id="arena" class="arena">
  <div class="pad-ghost" style="top: 16px; left: 50%; transform: translateX(-50%); width: 94px; height: 184px;"></div>
  <div class="pad">ALPHA</div>
  <div class="pad">BETA</div>
</div>`,
    starterPrefix: `#arena {\n  display: flex;\n  `,
    starterEditable: `/* Stack in column and center */`,
    starterSuffix: `\n}`,
    language: 'css',
    targetDescription: 'Pads stacked top-to-bottom and centered horizontally.',
    hints: [
      'Set flex-direction to column.',
      'Then add align-items: center;',
      'Type:\nflex-direction: column;\nalign-items: center;'
    ],
    solution: 'flex-direction: column;\nalign-items: center;',
    check: (ctx: CheckContext): CheckResult => {
      const a = ctx.document.getElementById('arena');
      if (!a) return { success: false, feedback: 'Could not find #arena element.' };
      const s = ctx.window.getComputedStyle(a);
      const isCol = s.flexDirection === 'column';
      const isCenter = s.alignItems === 'center';
      if (isCol && isCenter) {
        return { success: true, feedback: 'Stacked and centered! The charging towers stand cleanly in the middle.' };
      }
      if (!isCol) return { success: false, feedback: `flex-direction is "${s.flexDirection}". Stack them in a column.` };
      return { success: false, feedback: `align-items is "${s.alignItems}". Center them horizontally.` };
    }
  },

  // ==========================================
  // LEVEL 17: flexbox part 3
  // ==========================================
  {
    id: 17,
    section: 'css',
    title: 'Flex Wrap and Gap',
    concept: 'flex-wrap: wrap; lets items wrap onto a second line instead of squishing together. gap: 20px; adds clean space between them.',
    example: 'flex-wrap: wrap;\ngap: 20px;',
    task: 'Use flex-wrap: wrap; and gap: 20px; so the pads sit neatly across two rows with spacing.',
    starterHtml: `
<div id="arena" class="arena wrap-arena">
  <div class="pad-ghost" style="top: 16px; left: 16px; width: 228px; height: 200px;"></div>
  <div class="pad half-w">PAD 1</div>
  <div class="pad half-w">PAD 2</div>
  <div class="pad half-w">PAD 3</div>
  <div class="pad half-w">PAD 4</div>
</div>`,
    starterPrefix: `#arena {\n  display: flex;\n  width: 260px;\n  `,
    starterEditable: `/* Enable wrapping and add gap */`,
    starterSuffix: `\n}`,
    language: 'css',
    targetDescription: 'Four pads in two rows with a 20px gap between them.',
    hints: [
      'Add flex-wrap: wrap; to let items drop to the next line.',
      'Add gap: 20px; to space the pads apart.',
      'Type:\nflex-wrap: wrap;\ngap: 20px;'
    ],
    solution: 'flex-wrap: wrap;\ngap: 20px;',
    check: (ctx: CheckContext): CheckResult => {
      const a = ctx.document.getElementById('arena');
      if (!a) return { success: false, feedback: 'Could not find #arena element.' };
      const s = ctx.window.getComputedStyle(a);
      const isWrap = s.flexWrap === 'wrap';
      const gapVal = Math.round(parseFloat(s.rowGap || s.gap || '0'));
      if (isWrap && gapVal === 20) {
        return { success: true, feedback: 'Neat grid! The pads wrap onto two rows with a clean 20px gap.' };
      }
      if (!isWrap) return { success: false, feedback: `flex-wrap is "${s.flexWrap}". Allow wrapping onto two rows.` };
      return { success: false, feedback: `Gap is currently ${s.gap || '0px'}. Set it to 20px.` };
    }
  },

  // ==========================================
  // LEVEL 18: grid
  // ==========================================
  {
    id: 18,
    section: 'css',
    title: 'CSS Grid Columns',
    concept: 'display: grid; creates a two-dimensional grid layout. grid-template-columns: 1fr 1fr 1fr; divides the container into 3 equal columns.',
    example: 'display: grid;\ngrid-template-columns: 1fr 1fr 1fr;\ngap: 15px;',
    task: 'Build a 3-column charging board with display: grid;, grid-template-columns: 1fr 1fr 1fr; (or repeat(3, 1fr)), and gap: 15px;.',
    starterHtml: `
<div class="arena">
  <div class="pad-ghost" style="top: 16px; left: 16px; width: calc(100% - 32px); height: calc(100% - 32px);"></div>
  <div id="board" class="board-box">
    <div class="cell">1</div>
    <div class="cell">2</div>
    <div class="cell">3</div>
    <div class="cell">4</div>
    <div class="cell">5</div>
    <div class="cell">6</div>
  </div>
</div>`,
    starterPrefix: `#board {\n  position: relative;\n  z-index: 1;\n  `,
    starterEditable: `/* Set display, grid-template-columns, and gap */`,
    starterSuffix: `\n}`,
    language: 'css',
    targetDescription: 'A 3-column grid board with 15px spacing between cells.',
    hints: [
      'Start with display: grid;',
      'Add grid-template-columns: 1fr 1fr 1fr; and gap: 15px;',
      'Type:\ndisplay: grid;\ngrid-template-columns: 1fr 1fr 1fr;\ngap: 15px;'
    ],
    solution: 'display: grid;\ngrid-template-columns: 1fr 1fr 1fr;\ngap: 15px;',
    check: (ctx: CheckContext): CheckResult => {
      const b = ctx.document.getElementById('board');
      if (!b) return { success: false, feedback: 'Could not find #board element.' };
      const s = ctx.window.getComputedStyle(b);
      const isGrid = s.display === 'grid';
      const cols = s.gridTemplateColumns ? s.gridTemplateColumns.trim().split(/\s+/).length : 0;
      const gapVal = Math.round(parseFloat(s.columnGap || s.gap || '0'));
      if (isGrid && cols === 3 && gapVal === 15) {
        return { success: true, feedback: 'Grid activated! All 6 cells are arranged across 3 equal columns.' };
      }
      if (!isGrid) return { success: false, feedback: `Display is "${s.display}". Enable grid layout.` };
      if (cols !== 3) return { success: false, feedback: `Your grid has ${cols} column(s). It needs 3 columns.` };
      return { success: false, feedback: `Gap is ${s.gap}. Set the gap to 15px.` };
    }
  },

  // ==========================================
  // LEVEL 19: selectors (class, id, :hover)
  // ==========================================
  {
    id: 19,
    section: 'css',
    title: 'Classes, IDs and Hover',
    concept: 'In CSS, .name targets a class, #name targets an ID, and :hover targets an element when the cursor rests over it.',
    example: '.pad { border-color: #38bdf8; }\n#special-pad { background-color: #0284c7; }\n#special-pad:hover { background-color: #10b981; }',
    task: 'Target .pad to set border-color: #38bdf8;, target #special-pad to set background-color: #0284c7;, and add #special-pad:hover with background-color: #10b981;.',
    starterHtml: `
<div class="arena flex-row">
  <div id="regular-pad" class="pad">PAD A</div>
  <div id="special-pad" class="pad">HOVER PAD</div>
</div>`,
    starterPrefix: `/* Style the class, the ID, and the hover state */\n`,
    starterEditable: `.pad {\n  /* Add border-color */\n}\n#special-pad {\n  /* Add background-color */\n}`,
    starterSuffix: ``,
    language: 'css',
    targetDescription: 'Sky-blue borders on .pad, blue background on #special-pad, green on hover.',
    targetLookHtml: `<span style="display:inline-block;padding:3px 8px;border:2px solid #38bdf8;background:#0284c7;color:#fff;border-radius:6px;margin-right:4px;">Base</span><span style="display:inline-block;padding:3px 8px;border:2px solid #38bdf8;background:#10b981;color:#fff;border-radius:6px;">Hover</span>`,
    hints: [
      'Write three rules: .pad, #special-pad, and #special-pad:hover.',
      'Set border-color on .pad, background-color on #special-pad, and a green background-color on #special-pad:hover.',
      'Type:\n.pad {\n  border-color: #38bdf8;\n}\n#special-pad {\n  background-color: #0284c7;\n}\n#special-pad:hover {\n  background-color: #10b981;\n}'
    ],
    solution: `.pad {\n  border-color: #38bdf8;\n}\n#special-pad {\n  background-color: #0284c7;\n}\n#special-pad:hover {\n  background-color: #10b981;\n}`,
    check: (ctx: CheckContext): CheckResult => {
      const regPad = ctx.document.getElementById('regular-pad');
      const specPad = ctx.document.getElementById('special-pad');
      if (!regPad || !specPad) return { success: false, feedback: 'Could not find the pad elements.' };

      const regStyle = ctx.window.getComputedStyle(regPad);
      const borderMatch = regStyle.borderTopColor.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)/i);
      const borderRgb = borderMatch ? [parseInt(borderMatch[1], 10), parseInt(borderMatch[2], 10), parseInt(borderMatch[3], 10)] : null;
      const hasClassBorder = borderRgb ? borderRgb[2] > 200 && borderRgb[1] > 140 : false;

      const specStyle = ctx.window.getComputedStyle(specPad);
      const bgMatch = specStyle.backgroundColor.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)/i);
      const bgRgb = bgMatch ? [parseInt(bgMatch[1], 10), parseInt(bgMatch[2], 10), parseInt(bgMatch[3], 10)] : null;
      const isBlue = bgRgb ? bgRgb[2] > 180 && bgRgb[2] > bgRgb[0] : false;

      const styleSheets = Array.from(ctx.document.styleSheets);
      let hasHoverRule = false;
      for (const sheet of styleSheets) {
        try {
          const rules = Array.from(sheet.cssRules || []);
          for (const rawRule of rules) {
            const rule = rawRule as { selectorText?: string; style?: CSSStyleDeclaration };
            if (rule && typeof rule.selectorText === 'string' && rule.selectorText.includes(':hover')) {
              if (rule.style && rule.style.backgroundColor) {
                hasHoverRule = true;
              }
            }
          }
        } catch {
          // ignore sheet access errors
        }
      }

      if (hasClassBorder && isBlue && hasHoverRule) {
        return { success: true, feedback: 'Interactive styles ready! Class, ID, and hover selectors all work together.' };
      }
      if (!hasClassBorder) return { success: false, feedback: 'Make sure .pad gives both pads a sky-blue border-color.' };
      if (!isBlue) return { success: false, feedback: 'Give #special-pad a blue background-color.' };
      return { success: false, feedback: 'Add a #special-pad:hover rule with a green background-color.' };
    }
  },

  // ==========================================
  // LEVEL 20: transition, transform, colour, opacity, box-shadow
  // ==========================================
  {
    id: 20,
    section: 'css',
    title: 'Transitions and Transforms',
    concept: 'transition animates property changes smoothly. On :hover, transform: scale(1.2); grows the pad, while background-color, opacity, and box-shadow make it glow.',
    example: '#hover-pad {\n  opacity: 0.7;\n  transition: all 0.3s ease;\n}\n#hover-pad:hover {\n  transform: scale(1.2);\n  background-color: #10b981;\n  opacity: 1;\n  box-shadow: 0 0 20px #10b981;\n}',
    task: 'Set opacity: 0.7; and transition: all 0.3s ease; on #hover-pad. On #hover-pad:hover, scale it up to 1.2, change background-color to #10b981, set opacity: 1;, and add a box-shadow.',
    starterHtml: `
<div class="arena flex-row">
  <div id="hover-pad" class="pad">CHARGER</div>
</div>`,
    starterPrefix: `/* Animate #hover-pad smoothly on hover */\n`,
    starterEditable: `#hover-pad {\n  opacity: 0.7;\n  /* Add transition here */\n}\n#hover-pad:hover {\n  /* Add transform, background-color, opacity, and box-shadow */\n}`,
    starterSuffix: ``,
    language: 'css',
    targetDescription: 'Pad grows smoothly, turns green, reaches full opacity, and glows on hover.',
    targetLookHtml: `<span style="display:inline-block;padding:4px 10px;background:#10b981;color:#fff;border-radius:8px;box-shadow:0 0 12px #10b981;transform:scale(1.05);">Hover Glow</span>`,
    hints: [
      'Add transition: all 0.3s ease; inside #hover-pad.',
      'Inside #hover-pad:hover, set transform: scale(1.2);, background-color: #10b981;, opacity: 1;, and box-shadow: 0 0 20px #10b981;.',
      'Type:\n#hover-pad {\n  opacity: 0.7;\n  transition: all 0.3s ease;\n}\n#hover-pad:hover {\n  transform: scale(1.2);\n  background-color: #10b981;\n  opacity: 1;\n  box-shadow: 0 0 20px #10b981;\n}'
    ],
    solution: `#hover-pad {\n  opacity: 0.7;\n  transition: all 0.3s ease;\n}\n#hover-pad:hover {\n  transform: scale(1.2);\n  background-color: #10b981;\n  opacity: 1;\n  box-shadow: 0 0 20px #10b981;\n}`,
    check: (ctx: CheckContext): CheckResult => {
      const pad = ctx.document.getElementById('hover-pad');
      if (!pad) return { success: false, feedback: 'Could not find #hover-pad element.' };
      const s = ctx.window.getComputedStyle(pad);
      const hasTransition =
        parseFloat(s.transitionDuration) > 0 &&
        (s.transitionProperty === 'all' || s.transitionProperty.includes('transform'));
      const baseOpacity = parseFloat(s.opacity);

      const styleSheets = Array.from(ctx.document.styleSheets);
      let hasScale = false;
      let hasHoverBg = false;
      let hasHoverOpacity = false;
      let hasHoverShadow = false;

      for (const sheet of styleSheets) {
        try {
          const rules = Array.from(sheet.cssRules || []);
          for (const rawRule of rules) {
            const rule = rawRule as { selectorText?: string; style?: CSSStyleDeclaration };
            if (rule && typeof rule.selectorText === 'string' && rule.selectorText.includes(':hover') && rule.style) {
              if (rule.style.transform && rule.style.transform.includes('scale')) hasScale = true;
              if (rule.style.backgroundColor) hasHoverBg = true;
              if (rule.style.opacity === '1') hasHoverOpacity = true;
              if (rule.style.boxShadow && rule.style.boxShadow !== 'none') hasHoverShadow = true;
            }
          }
        } catch {
          // ignore
        }
      }

      if (hasTransition && baseOpacity < 0.99 && hasScale && hasHoverBg && hasHoverOpacity && hasHoverShadow) {
        return { success: true, feedback: 'Smooth animation! Hovering scales, lights up, and glows the pad. CSS Sector complete!' };
      }
      if (!hasTransition) return { success: false, feedback: 'Add a transition duration on #hover-pad so changes animate smoothly.' };
      if (!hasScale) return { success: false, feedback: 'Add transform: scale(1.2); inside #hover-pad:hover.' };
      if (!hasHoverBg) return { success: false, feedback: 'Change background-color inside #hover-pad:hover.' };
      if (!hasHoverOpacity) return { success: false, feedback: 'Set opacity: 1; inside #hover-pad:hover.' };
      return { success: false, feedback: 'Add a glowing box-shadow inside #hover-pad:hover.' };
    }
  },

  // ==========================================
  // LEVEL 21: console.log and let
  // ==========================================
  {
    id: 21,
    section: 'js',
    title: 'Variables and Console Log',
    concept: 'let declares a variable that holds a value. console.log() prints messages to the console so you can inspect values.',
    example: 'let speed = 5;\nconsole.log(speed);',
    task: 'Create a variable named statusMessage with the value "Bit is online", then log it using console.log(statusMessage);.',
    starterHtml: `
<div class="arena terminal-arena">
  <div class="screen-header">ROBOT TELEMETRY</div>
  <div id="display" class="console-box">System standby...</div>
</div>`,
    starterPrefix: `// Level 21: Declare statusMessage and log it\n`,
    starterEditable: `let statusMessage = "";\n// Log statusMessage below\n`,
    starterSuffix: ``,
    language: 'js',
    checkBindings: ['statusMessage'],
    hints: [
      'Set statusMessage to "Bit is online".',
      'Then call console.log(statusMessage); on the next line.',
      'Type:\nlet statusMessage = "Bit is online";\nconsole.log(statusMessage);'
    ],
    solution: `let statusMessage = "Bit is online";\nconsole.log(statusMessage);`,
    check: (ctx: CheckContext): CheckResult => {
      const vars = ctx.vars || (ctx.window as unknown as Record<string, unknown>);
      const val = vars.statusMessage;
      const hasLog = ctx.logs.some((l) => l.includes('Bit is online'));
      if (val === 'Bit is online' && hasLog) {
        return { success: true, feedback: 'Signal received! "Bit is online" appeared in the console.' };
      }
      if (val !== 'Bit is online') {
        return { success: false, feedback: `statusMessage is "${String(val)}". Set it to "Bit is online".` };
      }
      return { success: false, feedback: `statusMessage is set, but nothing was logged. Call console.log(statusMessage);.` };
    }
  },

  // ==========================================
  // LEVEL 22: const and strings
  // ==========================================
  {
    id: 22,
    section: 'js',
    title: 'Constants and String Joining',
    concept: 'const declares a variable that cannot be reassigned. You can join two strings together using the + operator.',
    example: 'const full = "Hello " + "World";',
    task: 'Join const greeting and const robot into const welcome = greeting + robot;, then log welcome.',
    starterHtml: `
<div class="arena terminal-arena">
  <div class="screen-header">VOICE SYNTHESIZER</div>
  <div id="display" class="console-box">Awaiting speech buffer...</div>
</div>`,
    starterPrefix: `const greeting = "Hello ";\nconst robot = "Bit";\n`,
    starterEditable: `const welcome = "";\nconsole.log(welcome);`,
    starterSuffix: ``,
    language: 'js',
    checkBindings: ['welcome'],
    hints: [
      'Join greeting and robot using the + symbol.',
      'Write const welcome = greeting + robot; and log welcome.',
      'Type:\nconst welcome = greeting + robot;\nconsole.log(welcome);'
    ],
    solution: `const welcome = greeting + robot;\nconsole.log(welcome);`,
    check: (ctx: CheckContext): CheckResult => {
      const vars = ctx.vars || (ctx.window as unknown as Record<string, unknown>);
      const welcomeVal = vars.welcome;
      const hasLog = ctx.logs.some((l) => l.includes('Hello Bit'));
      if (welcomeVal === 'Hello Bit' && hasLog) {
        return { success: true, feedback: 'Audio generated! Bit greets you with "Hello Bit".' };
      }
      return {
        success: false,
        feedback: `welcome holds "${String(welcomeVal)}". Join greeting and robot to get "Hello Bit".`
      };
    }
  },

  // ==========================================
  // LEVEL 23: numbers and arithmetic (+, -, *, /)
  // ==========================================
  {
    id: 23,
    section: 'js',
    title: 'Numbers and Arithmetic',
    concept: 'JavaScript does math with + (add), - (subtract), * (multiply), and / (divide). Parentheses () control what gets calculated first.',
    example: 'const total = (10 + 6) * 2 - 12 / 3;',
    task: 'Use +, -, *, and / together to compute (10 + 6) * 2 - 12 / 3 (which equals 28). Store the result in const steps and log it.',
    starterHtml: `
<div class="arena terminal-arena">
  <div class="screen-header">PATH CALCULATOR</div>
  <div id="display" class="console-box">Calculating distance...</div>
</div>`,
    starterPrefix: `// Calculate required steps using +, -, *, and /\n`,
    starterEditable: `const steps = 0;\nconsole.log(steps);`,
    starterSuffix: ``,
    language: 'js',
    checkBindings: ['steps'],
    hints: [
      'Combine all four math operators (+, -, *, /) in one formula.',
      'Assign const steps = (10 + 6) * 2 - 12 / 3; and log steps.',
      'Type:\nconst steps = (10 + 6) * 2 - 12 / 3;\nconsole.log(steps);'
    ],
    solution: `const steps = (10 + 6) * 2 - 12 / 3;\nconsole.log(steps);`,
    check: (ctx: CheckContext): CheckResult => {
      const vars = ctx.vars || (ctx.window as unknown as Record<string, unknown>);
      const val = vars.steps;
      const hasLog = ctx.logs.some((l) => l.includes('28'));
      const raw = (ctx.playerCode || '').replace(/\/\/.*$/gm, '');
      const hasAllOps = raw.includes('+') && raw.includes('-') && raw.includes('*') && raw.includes('/');
      if (val === 28 && hasLog && hasAllOps) {
        return { success: true, feedback: 'Calculations correct! Bit takes 28 steps using all four operators.' };
      }
      if (!hasAllOps) {
        return { success: false, feedback: 'Make sure your calculation uses all four operators: +, -, *, and /.' };
      }
      return { success: false, feedback: `steps is ${String(val)}. The formula should evaluate to 28 and be logged.` };
    }
  },

  // ==========================================
  // LEVEL 24: booleans and comparison (===, >, <)
  // ==========================================
  {
    id: 24,
    section: 'js',
    title: 'Booleans and Comparisons',
    concept: 'Comparison operators evaluate to true or false. > checks greater than, < checks less than, and === checks exact equality.',
    example: 'const isReady = battery > 80;',
    task: 'Using >, <, and ===: set isCharged = battery > 80;, isLow = battery < 20;, and isEco = mode === "eco";. Log all three.',
    starterHtml: `
<div class="arena terminal-arena">
  <div class="screen-header">POWER THRESHOLD</div>
  <div id="display" class="console-box">Reading sensor 85% (eco)...</div>
</div>`,
    starterPrefix: `const battery = 85;\nconst mode = "eco";\n`,
    starterEditable: `const isCharged = false;\nconst isLow = true;\nconst isEco = false;\nconsole.log(isCharged, isLow, isEco);`,
    starterSuffix: ``,
    language: 'js',
    checkBindings: ['isCharged', 'isLow', 'isEco'],
    hints: [
      'Replace false/true with comparison expressions using >, <, and ===.',
      'Write battery > 80, battery < 20, and mode === "eco".',
      'Type:\nconst isCharged = battery > 80;\nconst isLow = battery < 20;\nconst isEco = mode === "eco";\nconsole.log(isCharged, isLow, isEco);'
    ],
    solution: `const isCharged = battery > 80;\nconst isLow = battery < 20;\nconst isEco = mode === "eco";\nconsole.log(isCharged, isLow, isEco);`,
    check: (ctx: CheckContext): CheckResult => {
      const vars = ctx.vars || (ctx.window as unknown as Record<string, unknown>);
      const c = vars.isCharged;
      const l = vars.isLow;
      const e = vars.isEco;
      const raw = (ctx.playerCode || '').replace(/\/\/.*$/gm, '');
      const usesOps = raw.includes('>') && raw.includes('<') && raw.includes('===');
      if (!usesOps) {
        return { success: false, feedback: 'Use all three comparison operators: >, <, and ===.' };
      }
      if (c === true && l === false && e === true && ctx.logs.length > 0) {
        return { success: true, feedback: 'Thresholds verified! You evaluated true, false, and true.' };
      }
      return {
        success: false,
        feedback: `Got isCharged=${String(c)}, isLow=${String(l)}, isEco=${String(e)}. Expected true, false, true.`
      };
    }
  },

  // ==========================================
  // LEVEL 25: if and else
  // ==========================================
  {
    id: 25,
    section: 'js',
    title: 'If and Else Decisions',
    concept: 'An if/else statement tests a condition. If true, the first block runs. If false, the else block runs.',
    example: 'if (battery > 20) {\n  action = "move";\n} else {\n  action = "recharge";\n}',
    task: 'Write an if/else check: if battery > 20, set action = "move", otherwise set action = "recharge". Log action.',
    starterHtml: `
<div class="arena terminal-arena">
  <div class="screen-header">AUTONOMOUS NAVIGATION</div>
  <div id="display" class="console-box">Evaluating power supply...</div>
</div>`,
    starterPrefix: `let battery = 75;\nlet action;\n`,
    starterEditable: `// Write your if / else check here\naction = "";\nconsole.log(action);`,
    starterSuffix: ``,
    language: 'js',
    checkBindings: ['action'],
    hints: [
      'Write if (battery > 20) to check the battery level.',
      'Inside if set action = "move"; inside else set action = "recharge";.',
      'Type:\nif (battery > 20) {\n  action = "move";\n} else {\n  action = "recharge";\n}\nconsole.log(action);'
    ],
    solution: `if (battery > 20) {\n  action = "move";\n} else {\n  action = "recharge";\n}\nconsole.log(action);`,
    check: (ctx: CheckContext): CheckResult => {
      const vars = ctx.vars || (ctx.window as unknown as Record<string, unknown>);
      const val = vars.action;
      if (val === 'move') {
        return { success: true, feedback: 'Decision confirmed! With 75% battery, Bit chooses to "move".' };
      }
      return { success: false, feedback: `action is "${String(val)}". For 75% battery it should be "move".` };
    }
  },

  // ==========================================
  // LEVEL 26: else if and logical operators
  // ==========================================
  {
    id: 26,
    section: 'js',
    title: 'Else If and Logical Operators',
    concept: '&& requires both sides to be true. || requires at least one side to be true. else if tests another condition when the first was false.',
    example: 'if (hasKey && energy >= 50) {\n  path = "door";\n} else if (energy >= 50 || hasLaser) {\n  path = "vent";\n} else {\n  path = "wait";\n}',
    task: 'Set path: if hasKey && energy >= 50 set path = "door"; else if energy >= 50 || hasLaser set path = "vent"; else set path = "wait". Log path.',
    starterHtml: `
<div class="arena terminal-arena">
  <div class="screen-header">ESCAPE ROUTE PLANNER</div>
  <div id="display" class="console-box">Checking keys and lasers...</div>
</div>`,
    starterPrefix: `const hasKey = true;\nconst energy = 60;\nconst hasLaser = false;\nlet path;\n`,
    starterEditable: `// Choose between "door", "vent", and "wait"\npath = "";\nconsole.log(path);`,
    starterSuffix: ``,
    language: 'js',
    checkBindings: ['path'],
    hints: [
      'Check if (hasKey && energy >= 50) first.',
      'Add else if (energy >= 50 || hasLaser) for "vent", and else for "wait".',
      'Type:\nif (hasKey && energy >= 50) {\n  path = "door";\n} else if (energy >= 50 || hasLaser) {\n  path = "vent";\n} else {\n  path = "wait";\n}\nconsole.log(path);'
    ],
    solution: `if (hasKey && energy >= 50) {\n  path = "door";\n} else if (energy >= 50 || hasLaser) {\n  path = "vent";\n} else {\n  path = "wait";\n}\nconsole.log(path);`,
    check: (ctx: CheckContext): CheckResult => {
      const vars = ctx.vars || (ctx.window as unknown as Record<string, unknown>);
      const p = vars.path;
      const raw = (ctx.playerCode || '').replace(/\/\/.*$/gm, '');
      const hasOps = raw.includes('&&') && raw.includes('||') && raw.includes('else if');
      if (p === 'door' && hasOps) {
        return { success: true, feedback: 'Route unlocked! Because hasKey is true and energy is 60, Bit takes the "door".' };
      }
      if (!hasOps) {
        return { success: false, feedback: 'Use if, else if, &&, and || to handle all three paths.' };
      }
      return { success: false, feedback: `path was set to "${String(p)}". It should be "door".` };
    }
  },

  // ==========================================
  // LEVEL 27: for loop (place 5 pads on screen)
  // ==========================================
  {
    id: 27,
    section: 'js',
    title: 'For Loops',
    concept: 'A for loop repeats a block of code multiple times. You can create new elements inside the loop and add them to the page.',
    example: 'for (let i = 1; i <= 5; i++) {\n  const pad = document.createElement("div");\n  pad.className = "pad";\n  pad.textContent = "Pad " + i;\n  board.appendChild(pad);\n}',
    task: 'Write a for loop that runs 5 times, creates a <div> with className = "pad" and text "Pad " + i, and appends each one to board.',
    starterHtml: `
<div class="arena">
  <div id="pad-board" class="pad-list"></div>
</div>`,
    starterPrefix: `const board = document.getElementById("pad-board");\n`,
    starterEditable: `// Use a for loop to place 5 pads inside board\n`,
    starterSuffix: ``,
    language: 'js',
    hints: [
      'Write for (let i = 1; i <= 5; i++) { ... }',
      'Inside the loop, call document.createElement("div"), set className = "pad", and call board.appendChild(pad).',
      'Type:\nfor (let i = 1; i <= 5; i++) {\n  const pad = document.createElement("div");\n  pad.className = "pad";\n  pad.textContent = "Pad " + i;\n  board.appendChild(pad);\n}'
    ],
    solution: `for (let i = 1; i <= 5; i++) {\n  const pad = document.createElement("div");\n  pad.className = "pad";\n  pad.textContent = "Pad " + i;\n  board.appendChild(pad);\n}`,
    check: (ctx: CheckContext): CheckResult => {
      const board = ctx.document.getElementById('pad-board');
      if (!board) return { success: false, feedback: 'Could not find #pad-board.' };
      const pads = board.querySelectorAll('.pad');
      const raw = (ctx.playerCode || '').replace(/\/\/.*$/gm, '');
      if (!/\bfor\s*\(/.test(raw)) {
        return { success: false, feedback: 'Use a for loop to build the pads.' };
      }
      if (pads.length === 5) {
        return { success: true, feedback: 'Loop completed! Five charging pads appeared on the board.' };
      }
      return {
        success: false,
        feedback: `Found ${pads.length} pad(s) on the board. The loop needs to place 5 pads.`
      };
    }
  },

  // ==========================================
  // LEVEL 28: while loop
  // ==========================================
  {
    id: 28,
    section: 'js',
    title: 'While Loops',
    concept: 'A while loop keeps repeating as long as its condition stays true. Always update the counter inside the loop so it eventually stops.',
    example: 'while (power > 0) {\n  power--;\n  stepsTaken++;\n}',
    task: 'Given let power = 5; and let stepsTaken = 0;, write a while loop: while power > 0, decrease power-- and increase stepsTaken++.',
    starterHtml: `
<div class="arena terminal-arena">
  <div class="screen-header">BATTERY DISCHARGE MOTOR</div>
  <div id="display" class="console-box">Stepping until battery is zero...</div>
</div>`,
    starterPrefix: `let power = 5;\nlet stepsTaken = 0;\n`,
    starterEditable: `// Write a while loop that runs while power > 0\nconsole.log(stepsTaken);`,
    starterSuffix: ``,
    language: 'js',
    checkBindings: ['power', 'stepsTaken'],
    hints: [
      'Write while (power > 0) { ... }',
      'Inside the loop, decrease power with power-- and increase steps with stepsTaken++.',
      'Type:\nwhile (power > 0) {\n  power--;\n  stepsTaken++;\n}\nconsole.log(stepsTaken);'
    ],
    solution: `while (power > 0) {\n  power--;\n  stepsTaken++;\n}\nconsole.log(stepsTaken);`,
    check: (ctx: CheckContext): CheckResult => {
      const vars = ctx.vars || (ctx.window as unknown as Record<string, unknown>);
      const p = vars.power;
      const s = vars.stepsTaken;
      if (p === 0 && s === 5) {
        return { success: true, feedback: 'Bit walked 5 steps until power reached 0.' };
      }
      return { success: false, feedback: `power is ${String(p)} and stepsTaken is ${String(s)}. Expected power: 0 and stepsTaken: 5.` };
    }
  },

  // ==========================================
  // LEVEL 29: functions
  // ==========================================
  {
    id: 29,
    section: 'js',
    title: 'Writing and Calling Functions',
    concept: 'A function packages reusable steps under a name. Use return to give back a result, and call the function with parentheses ().',
    example: 'function chargeBit() {\n  return "Bit is fully charged!";\n}\nconst message = chargeBit();',
    task: 'Write a function named chargeBit that returns "Bit is fully charged!". Call it and store the result in const message.',
    starterHtml: `
<div class="arena terminal-arena">
  <div class="screen-header">ROBOT COMMAND CORE</div>
  <div id="display" class="console-box">Awaiting charge command...</div>
</div>`,
    starterPrefix: `// Define chargeBit and call it\n`,
    starterEditable: `function chargeBit() {\n  // return the message\n}\nconst message = "";\nconsole.log(message);`,
    starterSuffix: ``,
    language: 'js',
    checkBindings: ['chargeBit', 'message'],
    hints: [
      'Inside chargeBit(), return "Bit is fully charged!";.',
      'Call chargeBit() and store the result in const message.',
      'Type:\nfunction chargeBit() {\n  return "Bit is fully charged!";\n}\nconst message = chargeBit();\nconsole.log(message);'
    ],
    solution: `function chargeBit() {\n  return "Bit is fully charged!";\n}\nconst message = chargeBit();\nconsole.log(message);`,
    check: (ctx: CheckContext): CheckResult => {
      const vars = ctx.vars || (ctx.window as unknown as Record<string, unknown>);
      const fn = vars.chargeBit as (() => string) | undefined;
      const msg = vars.message;
      if (typeof fn === 'function' && fn() === 'Bit is fully charged!' && msg === 'Bit is fully charged!') {
        return { success: true, feedback: 'Function executed! Bit reported: "Bit is fully charged!".' };
      }
      if (typeof fn !== 'function') return { success: false, feedback: 'chargeBit must be declared as a function.' };
      if (fn() !== 'Bit is fully charged!') return { success: false, feedback: `chargeBit() returned "${String(fn())}". Return "Bit is fully charged!".` };
      return { success: false, feedback: `message holds "${String(msg)}". Call chargeBit() and assign it to message.` };
    }
  },

  // ==========================================
  // LEVEL 30: parameters and return
  // ==========================================
  {
    id: 30,
    section: 'js',
    title: 'Parameters and Return Values',
    concept: 'Parameters let functions take input values. The function uses them and gives back a result with return.',
    example: 'function calculateSteps(pads, distance) {\n  return pads * distance;\n}\nconst total = calculateSteps(4, 5);',
    task: 'Write a function calculateSteps(pads, distance) that returns pads * distance. Call calculateSteps(4, 5) and store the result in const totalSteps.',
    starterHtml: `
<div class="arena terminal-arena">
  <div class="screen-header">TELEPORT CALCULATOR</div>
  <div id="display" class="console-box">Calculating travel coordinates...</div>
</div>`,
    starterPrefix: `// Write calculateSteps and calculate totalSteps\n`,
    starterEditable: `function calculateSteps(pads, distance) {\n  return 0;\n}\nconst totalSteps = 0;\nconsole.log(totalSteps);`,
    starterSuffix: ``,
    language: 'js',
    checkBindings: ['calculateSteps', 'totalSteps'],
    hints: [
      'Return pads * distance inside calculateSteps.',
      'Call calculateSteps(4, 5) and assign it to const totalSteps.',
      'Type:\nfunction calculateSteps(pads, distance) {\n  return pads * distance;\n}\nconst totalSteps = calculateSteps(4, 5);\nconsole.log(totalSteps);'
    ],
    solution: `function calculateSteps(pads, distance) {\n  return pads * distance;\n}\nconst totalSteps = calculateSteps(4, 5);\nconsole.log(totalSteps);`,
    check: (ctx: CheckContext): CheckResult => {
      const vars = ctx.vars || (ctx.window as unknown as Record<string, unknown>);
      const fn = vars.calculateSteps as ((a: number, b: number) => number) | undefined;
      const total = vars.totalSteps;
      if (typeof fn === 'function' && fn(4, 5) === 20 && fn(3, 7) === 21 && total === 20) {
        return { success: true, feedback: 'Math verified! calculateSteps(4, 5) returned 20 total steps.' };
      }
      if (typeof fn !== 'function') return { success: false, feedback: 'calculateSteps must be declared as a function.' };
      if (fn(3, 7) !== 21) return { success: false, feedback: `calculateSteps(3, 7) returned ${String(fn(3, 7))}. It should multiply pads * distance.` };
      return { success: false, feedback: `totalSteps is ${String(total)}. Call calculateSteps(4, 5) to get 20.` };
    }
  },

  // ==========================================
  // LEVEL 31: arrays
  // ==========================================
  {
    id: 31,
    section: 'js',
    title: 'Array Index and Length',
    concept: 'Arrays store lists of items. The first item sits at index 0 (pads[0]). The total count is found with pads.length.',
    example: 'const first = pads[0];\nconst count = pads.length;',
    task: 'Given const pads = [100, 250, 400];, store the first pad in const firstPad and the total count in const padCount.',
    starterHtml: `
<div class="arena terminal-arena">
  <div class="screen-header">POWER MATRIX</div>
  <div id="display" class="console-box">Inspecting pad list...</div>
</div>`,
    starterPrefix: `const pads = [100, 250, 400];\n`,
    starterEditable: `const firstPad = 0;\nconst padCount = 0;\nconsole.log(firstPad, padCount);`,
    starterSuffix: ``,
    language: 'js',
    checkBindings: ['firstPad', 'padCount'],
    hints: [
      'Use pads[0] to read the first item in the array.',
      'Use pads.length to get the total number of items.',
      'Type:\nconst firstPad = pads[0];\nconst padCount = pads.length;\nconsole.log(firstPad, padCount);'
    ],
    solution: `const firstPad = pads[0];\nconst padCount = pads.length;\nconsole.log(firstPad, padCount);`,
    check: (ctx: CheckContext): CheckResult => {
      const vars = ctx.vars || (ctx.window as unknown as Record<string, unknown>);
      const f = vars.firstPad;
      const c = vars.padCount;
      if (f === 100 && c === 3) {
        return { success: true, feedback: 'Array indexed! firstPad is 100 and padCount is 3.' };
      }
      return { success: false, feedback: `firstPad is ${String(f)} and padCount is ${String(c)}. Expected 100 and 3.` };
    }
  },

  // ==========================================
  // LEVEL 32: array methods
  // ==========================================
  {
    id: 32,
    section: 'js',
    title: 'Array Push and Pop',
    concept: '.push() adds an item to the end of an array. .pop() removes and returns the last item from the array.',
    example: 'inventory.push("chip");\nconst usedItem = inventory.pop();',
    task: 'Given const inventory = ["battery", "wire"];: push "chip" onto it, then pop the last item and store it in const usedItem.',
    starterHtml: `
<div class="arena terminal-arena">
  <div class="screen-header">ROBOT TOOLBELT</div>
  <div id="display" class="console-box">Inventory: battery, wire</div>
</div>`,
    starterPrefix: `const inventory = ["battery", "wire"];\n`,
    starterEditable: `// Push "chip", then pop into usedItem\nconst usedItem = "";\nconsole.log(inventory, usedItem);`,
    starterSuffix: ``,
    language: 'js',
    checkBindings: ['inventory', 'usedItem'],
    hints: [
      'First push the chip: inventory.push("chip");',
      'Then pop it off: const usedItem = inventory.pop();',
      'Type:\ninventory.push("chip");\nconst usedItem = inventory.pop();\nconsole.log(inventory, usedItem);'
    ],
    solution: `inventory.push("chip");\nconst usedItem = inventory.pop();\nconsole.log(inventory, usedItem);`,
    check: (ctx: CheckContext): CheckResult => {
      const vars = ctx.vars || (ctx.window as unknown as Record<string, unknown>);
      const inv = vars.inventory as string[] | undefined;
      const used = vars.usedItem;
      if (used === 'chip' && Array.isArray(inv) && inv.length === 2 && inv[0] === 'battery') {
        return { success: true, feedback: 'Tools managed! You pushed the chip and retrieved it with pop.' };
      }
      return { success: false, feedback: `usedItem is "${String(used)}". Push "chip" and pop it so usedItem equals "chip".` };
    }
  },

  // ==========================================
  // LEVEL 33: looping over arrays
  // ==========================================
  {
    id: 33,
    section: 'js',
    title: 'Filtering Arrays',
    concept: 'The .filter() method runs a test on each element and returns a new array containing only the elements that pass.',
    example: 'const activePads = pads.filter(power => power >= 80);',
    task: 'Given const pads = [20, 85, 40, 95, 10];, use .filter() to create const activePads containing only values >= 80.',
    starterHtml: `
<div class="arena terminal-arena">
  <div class="screen-header">POWER GRID SCANNER</div>
  <div id="display" class="console-box">Scanning pad voltages...</div>
</div>`,
    starterPrefix: `const pads = [20, 85, 40, 95, 10];\n`,
    starterEditable: `const activePads = [];\nconsole.log(activePads);`,
    starterSuffix: ``,
    language: 'js',
    checkBindings: ['activePads'],
    hints: [
      'Call pads.filter(...) with a check function.',
      'Check if power >= 80 inside the filter callback.',
      'Type:\nconst activePads = pads.filter(power => power >= 80);\nconsole.log(activePads);'
    ],
    solution: `const activePads = pads.filter(power => power >= 80);\nconsole.log(activePads);`,
    check: (ctx: CheckContext): CheckResult => {
      const vars = ctx.vars || (ctx.window as unknown as Record<string, unknown>);
      const active = vars.activePads as number[] | undefined;
      if (Array.isArray(active) && active.length === 2 && active[0] === 85 && active[1] === 95) {
        return { success: true, feedback: 'Filter complete! Only pads with voltage 85 and 95 remain active.' };
      }
      return { success: false, feedback: `activePads contains ${JSON.stringify(active)}. Expected [85, 95].` };
    }
  },

  // ==========================================
  // LEVEL 34: objects
  // ==========================================
  {
    id: 34,
    section: 'js',
    title: 'Objects and Dot Notation',
    concept: 'Objects store key-value pairs inside curly braces {}. You read and change properties using dot notation like robot.energy.',
    example: 'const robot = { name: "Bit", energy: 100 };\nrobot.energy = 80;',
    task: 'Create an object named robot with name: "Bit", energy: 100, and status: "ready". Then change robot.energy to 80.',
    starterHtml: `
<div class="arena terminal-arena">
  <div class="screen-header">ROBOT FIRMWARE CONFIG</div>
  <div id="display" class="console-box">Reading robot telemetry object...</div>
</div>`,
    starterPrefix: `// Define and update the robot object\n`,
    starterEditable: `const robot = {\n  name: "Bit",\n  energy: 100,\n  status: "ready"\n};\n// Update robot.energy below\nconsole.log(robot);`,
    starterSuffix: ``,
    language: 'js',
    checkBindings: ['robot'],
    hints: [
      'robot already starts with energy: 100.',
      'Add a line after the object: robot.energy = 80;',
      'Type:\nconst robot = {\n  name: "Bit",\n  energy: 100,\n  status: "ready"\n};\nrobot.energy = 80;\nconsole.log(robot);'
    ],
    solution: `const robot = {\n  name: "Bit",\n  energy: 100,\n  status: "ready"\n};\nrobot.energy = 80;\nconsole.log(robot);`,
    check: (ctx: CheckContext): CheckResult => {
      const vars = ctx.vars || (ctx.window as unknown as Record<string, unknown>);
      const r = vars.robot as { name?: string; energy?: number; status?: string } | undefined;
      if (r && r.name === 'Bit' && r.energy === 80 && r.status === 'ready') {
        return { success: true, feedback: 'Configuration saved! robot.energy was updated to 80.' };
      }
      if (!r || !r.name) return { success: false, feedback: 'robot object needs name: "Bit", energy, and status: "ready".' };
      return { success: false, feedback: `robot.energy is ${String(r.energy)}. Change it to 80.` };
    }
  },

  // ==========================================
  // LEVEL 35: DOM part 1
  // ==========================================
  {
    id: 35,
    section: 'js',
    title: 'Finding Elements and textContent',
    concept: 'document.getElementById() retrieves an element from the page. Setting .textContent changes the words displayed inside it.',
    example: 'document.getElementById("sign").textContent = "Charging Complete!";',
    task: 'Find the element with id "sign" and change its textContent to "Charging Complete!".',
    starterHtml: `
<div class="arena">
  <div id="sign" class="sign-board">AWAITING DOCKING...</div>
</div>`,
    starterPrefix: `// Update the sign text in the DOM\n`,
    starterEditable: `const sign = document.getElementById("sign");\n// Set sign.textContent below\n`,
    starterSuffix: ``,
    language: 'js',
    hints: [
      'You already have the sign element selected.',
      'Set sign.textContent = "Charging Complete!";',
      'Type:\nconst sign = document.getElementById("sign");\nsign.textContent = "Charging Complete!";'
    ],
    solution: `const sign = document.getElementById("sign");\nsign.textContent = "Charging Complete!";`,
    check: (ctx: CheckContext): CheckResult => {
      const sign = ctx.document.getElementById('sign');
      const text = sign ? sign.textContent?.trim() : '';
      if (text === 'Charging Complete!') {
        return { success: true, feedback: 'DOM updated! The sign now displays "Charging Complete!".' };
      }
      return { success: false, feedback: `The sign currently says "${text}". Change it to "Charging Complete!".` };
    }
  },

  // ==========================================
  // LEVEL 36: DOM part 2 (style, classList add/remove/toggle)
  // ==========================================
  {
    id: 36,
    section: 'js',
    title: 'Styling and ClassList',
    concept: 'element.style changes inline styles directly. classList.add(), classList.remove(), and classList.toggle() let you switch CSS classes on and off.',
    example: 'pad.style.backgroundColor = "#22c55e";\npad.classList.remove("unpowered");\npad.classList.add("powered");\npad.classList.toggle("highlight");',
    task: 'Select #pad. Set style.backgroundColor to "#22c55e", remove "unpowered", add "powered", and toggle "highlight".',
    starterHtml: `
<div class="arena">
  <div id="pad" class="pad unpowered">PAD</div>
</div>`,
    starterPrefix: `// Energize and highlight the pad\n`,
    starterEditable: `const pad = document.getElementById("pad");\n// Update pad.style and pad.classList below\n`,
    starterSuffix: ``,
    language: 'js',
    hints: [
      'Use pad.style.backgroundColor = "#22c55e"; to paint the pad green.',
      'Call pad.classList.remove("unpowered"), pad.classList.add("powered"), and pad.classList.toggle("highlight").',
      'Type:\nconst pad = document.getElementById("pad");\npad.style.backgroundColor = "#22c55e";\npad.classList.remove("unpowered");\npad.classList.add("powered");\npad.classList.toggle("highlight");'
    ],
    solution: `const pad = document.getElementById("pad");\npad.style.backgroundColor = "#22c55e";\npad.classList.remove("unpowered");\npad.classList.add("powered");\npad.classList.toggle("highlight");`,
    check: (ctx: CheckContext): CheckResult => {
      const pad = ctx.document.getElementById('pad');
      if (!pad) return { success: false, feedback: 'Could not find #pad element.' };
      const raw = (ctx.playerCode || '').replace(/\/\/.*$/gm, '');
      const hasStyle = raw.includes('.style.');
      const hasRemove = raw.includes('classList.remove');
      const hasAdd = raw.includes('classList.add');
      const hasToggle = raw.includes('classList.toggle');
      const stillUnpowered = pad.classList.contains('unpowered');
      const hasPowered = pad.classList.contains('powered');
      const hasHighlight = pad.classList.contains('highlight');
      const m = ctx.window.getComputedStyle(pad).backgroundColor.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)/i);
      const rgb = m ? [parseInt(m[1], 10), parseInt(m[2], 10), parseInt(m[3], 10)] : null;
      const isGreen = rgb ? rgb[1] > 160 && rgb[1] > rgb[0] && rgb[1] > rgb[2] : false;

      if (hasStyle && hasRemove && hasAdd && hasToggle && !stillUnpowered && hasPowered && hasHighlight && isGreen) {
        return { success: true, feedback: 'Pad electrified! Inline style and all three classList methods worked.' };
      }
      if (!isGreen) return { success: false, feedback: 'Set pad.style.backgroundColor to a green colour.' };
      if (stillUnpowered || !hasRemove) return { success: false, feedback: 'Remove the "unpowered" class using classList.remove.' };
      if (!hasPowered || !hasAdd) return { success: false, feedback: 'Add the "powered" class using classList.add.' };
      return { success: false, feedback: 'Toggle the "highlight" class using classList.toggle.' };
    }
  },

  // ==========================================
  // LEVEL 37: events
  // ==========================================
  {
    id: 37,
    section: 'js',
    title: 'Event Listeners',
    concept: 'addEventListener("click", callback) runs a function when the user clicks an element.',
    example: 'btn.addEventListener("click", () => {\n  bit.classList.add("at-pad");\n});',
    task: 'Attach a click event listener to #move-btn that adds the class "at-pad" to #bit when clicked.',
    starterHtml: `
<div class="arena">
  <div id="bit" class="robot-unit">BIT</div>
  <button id="move-btn" class="game-btn">Engage Thrusters</button>
</div>`,
    starterPrefix: `// Connect click listener to move Bit\n`,
    starterEditable: `const btn = document.getElementById("move-btn");\nconst bit = document.getElementById("bit");\n// Add your click event listener below\n`,
    starterSuffix: ``,
    language: 'js',
    hints: [
      'Call btn.addEventListener("click", () => { ... }).',
      'Inside the listener callback, call bit.classList.add("at-pad");.',
      'Type:\nconst btn = document.getElementById("move-btn");\nconst bit = document.getElementById("bit");\nbtn.addEventListener("click", () => {\n  bit.classList.add("at-pad");\n});'
    ],
    solution: `const btn = document.getElementById("move-btn");\nconst bit = document.getElementById("bit");\nbtn.addEventListener("click", () => {\n  bit.classList.add("at-pad");\n});`,
    check: (ctx: CheckContext): CheckResult => {
      const btn = ctx.document.getElementById('move-btn');
      const bit = ctx.document.getElementById('bit');
      if (!btn || !bit) return { success: false, feedback: 'Missing required elements.' };
      btn.click();
      if (bit.classList.contains('at-pad')) {
        return { success: true, feedback: 'Thrusters fired! Clicking the button added "at-pad" to Bit.' };
      }
      return { success: false, feedback: 'Clicking #move-btn did not add the "at-pad" class to #bit.' };
    }
  },

  // ==========================================
  // LEVEL 38: creating elements
  // ==========================================
  {
    id: 38,
    section: 'js',
    title: 'Creating DOM Elements',
    concept: 'document.createElement("div") makes a new HTML tag in memory. parent.appendChild(child) inserts it into the page.',
    example: 'const newPad = document.createElement("div");\nnewPad.className = "pad";\nnewPad.textContent = "Pad 4";\ncontainer.appendChild(newPad);',
    task: 'Create a div element, give it className = "pad", set textContent = "Pad 4", and append it to #pad-container.',
    starterHtml: `
<div class="arena">
  <div id="pad-container" class="pad-list">
    <div class="pad">Pad 1</div>
    <div class="pad">Pad 2</div>
    <div class="pad">Pad 3</div>
  </div>
</div>`,
    starterPrefix: `// Create and append Pad 4\n`,
    starterEditable: `const container = document.getElementById("pad-container");\n// Create newPad and append it to container\n`,
    starterSuffix: ``,
    language: 'js',
    hints: [
      'Create the div with document.createElement("div").',
      'Set newPad.className = "pad"; and newPad.textContent = "Pad 4";, then call container.appendChild(newPad).',
      'Type:\nconst container = document.getElementById("pad-container");\nconst newPad = document.createElement("div");\nnewPad.className = "pad";\nnewPad.textContent = "Pad 4";\ncontainer.appendChild(newPad);'
    ],
    solution: `const container = document.getElementById("pad-container");\nconst newPad = document.createElement("div");\nnewPad.className = "pad";\nnewPad.textContent = "Pad 4";\ncontainer.appendChild(newPad);`,
    check: (ctx: CheckContext): CheckResult => {
      const container = ctx.document.getElementById('pad-container');
      if (!container) return { success: false, feedback: 'Could not find #pad-container.' };
      const pads = container.querySelectorAll('.pad');
      if (pads.length >= 4) {
        const last = pads[pads.length - 1];
        if (last.textContent?.trim() === 'Pad 4') {
          return { success: true, feedback: 'New charging pad built! Pad 4 is live on the page.' };
        }
      }
      return { success: false, feedback: `Found ${pads.length} pad(s) in container. It needs 4 pads ending with "Pad 4".` };
    }
  },

  // ==========================================
  // LEVEL 39: timing and template literals
  // ==========================================
  {
    id: 39,
    section: 'js',
    title: 'Template Literals and Timers',
    concept: 'Backticks (`Launch in ${seconds}s`) embed variables in strings. setTimeout(fn, ms) delays an action by a given number of milliseconds.',
    example: 'function announceLaunch(seconds) {\n  console.log(`Launch in ${seconds}s`);\n  setTimeout(() => console.log("Liftoff!"), 500);\n}\nannounceLaunch(3);',
    task: 'Write a function announceLaunch(seconds) that logs `Launch in ${seconds}s` right away, then logs "Liftoff!" after a 500ms setTimeout. Call announceLaunch(3).',
    starterHtml: `
<div class="arena terminal-arena">
  <div class="screen-header">MISSION CONTROL TIMER</div>
  <div id="display" class="console-box">Standing by for liftoff sequence...</div>
</div>`,
    starterPrefix: `// Announce countdown and trigger delayed liftoff\n`,
    starterEditable: `function announceLaunch(seconds) {\n  // Log countdown and set up setTimeout\n}\nannounceLaunch(3);`,
    starterSuffix: ``,
    language: 'js',
    checkBindings: ['announceLaunch'],
    hints: [
      'Use backticks for the countdown message: `Launch in ${seconds}s`',
      'Call setTimeout(() => { console.log("Liftoff!"); }, 500); inside announceLaunch.',
      'Type:\nfunction announceLaunch(seconds) {\n  console.log(`Launch in ${seconds}s`);\n  setTimeout(() => {\n    console.log("Liftoff!");\n  }, 500);\n}\nannounceLaunch(3);'
    ],
    solution: `function announceLaunch(seconds) {\n  console.log(\`Launch in \${seconds}s\`);\n  setTimeout(() => {\n    console.log("Liftoff!");\n  }, 500);\n}\nannounceLaunch(3);`,
    check: async (ctx: CheckContext): Promise<CheckResult> => {
      const hasLaunchMsg = ctx.logs.some((l) => l.includes('Launch in 3s'));
      if (!hasLaunchMsg) {
        return { success: false, feedback: 'Did not find "Launch in 3s" in the console. Check your template literal.' };
      }
      await new Promise((res) => setTimeout(res, 600));
      const hasLiftoff = ctx.logs.some((l) => l.includes('Liftoff!'));
      if (hasLiftoff) {
        return { success: true, feedback: 'Countdown complete and liftoff confirmed! Bit is flying high.' };
      }
      return { success: false, feedback: 'Did not find "Liftoff!" after the 500ms timer.' };
    }
  },

  // ==========================================
  // LEVEL 40: final level mini app
  // ==========================================
  {
    id: 40,
    section: 'js',
    title: 'The Grand Terminal App',
    concept: 'Combine variables, a named function, an array, events, and DOM updates to build a working recharge counter with cycle history.',
    example: 'Clicking charge increments count. Reset pushes count into scores, adds an <li> to #history, and resets count to 0.',
    task: 'Build the app using count, const scores = [], a named function updateCounter(), and click listeners:\n1. Clicking #charge-btn increments count and calls updateCounter() to show count in #counter.\n2. Clicking #reset-btn (when count > 0) pushes count into scores, appends an <li> `Cycle: ${count}` to #history, resets count to 0, and calls updateCounter().',
    starterHtml: `
<div class="arena terminal-app">
  <div class="counter-display">Recharges: <span id="counter">0</span></div>
  <div class="actions">
    <button id="charge-btn" class="game-btn">Charge Core</button>
    <button id="reset-btn" class="game-btn reset-btn">Save Cycle & Reset</button>
  </div>
  <div class="history-label">Past Cycles:</div>
  <ul id="history" class="history-list"></ul>
</div>`,
    starterPrefix: `// Level 40: Build the Recharge Station App\n`,
    starterEditable: `let count = 0;\nconst scores = [];\nconst counterEl = document.getElementById("counter");\nconst chargeBtn = document.getElementById("charge-btn");\nconst resetBtn = document.getElementById("reset-btn");\nconst historyEl = document.getElementById("history");\n\nfunction updateCounter() {\n  // Update counterEl.textContent\n}\n\n// Add click listeners to chargeBtn and resetBtn\n`,
    starterSuffix: ``,
    language: 'js',
    checkBindings: ['count', 'scores', 'updateCounter'],
    hints: [
      'Inside updateCounter(), set counterEl.textContent = String(count);.',
      'Add click listeners on chargeBtn (count++; updateCounter();) and resetBtn (push count to scores, append <li>, reset count = 0, call updateCounter()).',
      'Type:\nlet count = 0;\nconst scores = [];\nconst counterEl = document.getElementById("counter");\nconst chargeBtn = document.getElementById("charge-btn");\nconst resetBtn = document.getElementById("reset-btn");\nconst historyEl = document.getElementById("history");\n\nfunction updateCounter() {\n  counterEl.textContent = String(count);\n}\n\nchargeBtn.addEventListener("click", () => {\n  count++;\n  updateCounter();\n});\n\nresetBtn.addEventListener("click", () => {\n  if (count > 0) {\n    scores.push(count);\n    const li = document.createElement("li");\n    li.textContent = `Cycle: ${count}`;\n    historyEl.appendChild(li);\n    count = 0;\n    updateCounter();\n  }\n});'
    ],
    solution: `let count = 0;\nconst scores = [];\nconst counterEl = document.getElementById("counter");\nconst chargeBtn = document.getElementById("charge-btn");\nconst resetBtn = document.getElementById("reset-btn");\nconst historyEl = document.getElementById("history");\n\nfunction updateCounter() {\n  counterEl.textContent = String(count);\n}\n\nchargeBtn.addEventListener("click", () => {\n  count++;\n  updateCounter();\n});\n\nresetBtn.addEventListener("click", () => {\n  if (count > 0) {\n    scores.push(count);\n    const li = document.createElement("li");\n    li.textContent = \`Cycle: \${count}\`;\n    historyEl.appendChild(li);\n    count = 0;\n    updateCounter();\n  }\n});`,
    check: (ctx: CheckContext): CheckResult => {
      const vars = ctx.vars || (ctx.window as unknown as Record<string, unknown>);
      const chargeBtn = ctx.document.getElementById('charge-btn');
      const resetBtn = ctx.document.getElementById('reset-btn');
      const counterEl = ctx.document.getElementById('counter');
      const historyEl = ctx.document.getElementById('history');

      if (!chargeBtn || !resetBtn || !counterEl || !historyEl) {
        return { success: false, feedback: 'Missing elements in the station app.' };
      }

      if (typeof vars.updateCounter !== 'function') {
        return { success: false, feedback: 'Keep the named function updateCounter() to update the display.' };
      }
      if (!Array.isArray(vars.scores)) {
        return { success: false, feedback: 'Keep the scores array to store past cycles.' };
      }
      const scoresArr = vars.scores as number[];
      const startLen = scoresArr.length;

      // Test cycle 1: Click charge 3 times
      chargeBtn.click();
      chargeBtn.click();
      chargeBtn.click();
      if (counterEl.textContent?.trim() !== '3') {
        return {
          success: false,
          feedback: `Counter displayed "${counterEl.textContent}" after 3 clicks. It should display "3".`
        };
      }

      // Click reset
      resetBtn.click();
      if (counterEl.textContent?.trim() !== '0') {
        return {
          success: false,
          feedback: `Counter did not reset to "0". Displayed "${counterEl.textContent}".`
        };
      }

      const itemsAfterOne = historyEl.querySelectorAll('li');
      if (itemsAfterOne.length < 1 || !itemsAfterOne[itemsAfterOne.length - 1].textContent?.includes('3')) {
        return {
          success: false,
          feedback: 'History list did not grow with the saved cycle when reset was clicked.'
        };
      }

      if (scoresArr.length !== startLen + 1 || scoresArr[scoresArr.length - 1] !== 3) {
        return {
          success: false,
          feedback: 'Push the count into the scores array before resetting it to 0.'
        };
      }

      // Test cycle 2: Click charge twice and reset again
      chargeBtn.click();
      chargeBtn.click();
      resetBtn.click();
      const itemsAfterTwo = historyEl.querySelectorAll('li');
      if (counterEl.textContent?.trim() !== '0' || itemsAfterTwo.length < 2 || scoresArr.length !== startLen + 2) {
        return {
          success: false,
          feedback: 'Second cycle check failed: make sure history and scores grow on each reset.'
        };
      }

      return {
        success: true,
        feedback: 'Awesome work! Your mini app tracks clicks, resets cleanly, and saves past scores across all 40 levels.'
      };
    }
  }
];
