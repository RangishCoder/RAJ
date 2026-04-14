const fs = require('fs');

function patchStyle() {
  let css;
  try {
    css = fs.readFileSync('e:/raj/files/style.css', 'utf8');
  } catch(e) {
    console.error("Could not read style.css", e);
    return;
  }

  // 1. Swap the root variables
  css = css.replace(/:root\s*\{[\s\S]*?--nav-h:\s*60px;\s*\}/, `:root {
  --black:  #000000;
  --white:  #ffffff;
  --bg:     #f8f4ec;
  --yellow: #ffde59;
  --blue:   #38b6ff;
  --pink:   #ff66c4;
  --green:  #00bf63;
  --red:    #ff3131;
  --gray:   #e0e0e0;
  --gray2:  #bbbbbb;
  --gray3:  #999999;
  --fd:     'Bebas Neue', sans-serif;
  --fb:     'Space Grotesk', sans-serif;
  --fm:     'IBM Plex Mono', monospace;
  --nav-h:  60px;
}`);

  // 2. Body background and color changes
  css = css.replace(/body\s*\{[\s\S]*?overflow-x: hidden;\s*\}/, `body {
  background: var(--bg);
  color: var(--black);
  font-family: 'Space Grotesk', sans-serif;
  line-height: 1.6;
  overflow-x: hidden;
}`);

  // 3. Fix raw rgba
  css = css.replace(/rgba\(245,240,232,\s*[\.\d]+\)/g, 'var(--black)');
  css = css.replace(/rgba\(245,216,0,\s*[\.\d]+\)/g, 'var(--black)');

  // 4. Update borders and box-shadows
  css = css.replace(/border(-[a-z]+)?:\s*[123]px\s*solid\s*var\(--(yellow|gray2|gray3|black|white)\)/g, 'border$1: 4px solid var(--black)');
  css = css.replace(/box-shadow:\s*\d+px\s+\d+px\s+0\s+(var\(--[a-z]+\))/g, 'box-shadow: 6px 6px 0 var(--black)');

  // 5. Hardcode Backgrounds
  css = css.replace(/\.about\s*\{\s*background:\s*var\(--black\);\s*\}/, '.about { background: var(--pink); border-top: 4px solid var(--black); border-bottom: 4px solid var(--black); }');
  css = css.replace(/\.experience\s*\{\s*background:\s*var\(--gray\);\s*\}/, '.experience { background: var(--blue); border-bottom: 4px solid var(--black); }');
  css = css.replace(/\.skills\s*\{\s*background:\s*var\(--gray\);\s*\}/, '.skills { background: var(--yellow); border-top: 4px solid var(--black); border-bottom: 4px solid var(--black); }');
  css = css.replace(/\.contact\s*\{\s*background:\s*var\(--black\);\s*\}/, '.contact { background: var(--green); }');

  // 6. Hamburger
  css = css.replace(/\.hamburger\s*\{[\s\S]*?padding:\s*6px;\s*\}/, `.hamburger {
  display: flex; flex-direction: column; justify-content: center; gap: 5px; cursor: pointer;
  background: var(--yellow); border: 4px solid var(--black); box-shadow: 4px 4px 0 var(--black);
  padding: 10px; position: absolute; right: 1.2rem; top: 50%; transform: translateY(-50%);
}`);

  // 7. UI elements string
  const uiInject = "/* \u2500\u2500 AMAZING NEO-BRUTALIST UI ELEMENTS \u2500\u2500 */\n" +
".brutal-badge {\n" +
"  position: absolute;\n" +
"  padding: 5px 12px;\n" +
"  background: var(--yellow);\n" +
"  color: var(--black);\n" +
"  font-family: var(--fm);\n" +
"  font-weight: bold;\n" +
"  font-size: 0.9rem;\n" +
"  border: 4px solid var(--black);\n" +
"  box-shadow: 4px 4px 0 var(--black);\n" +
"  z-index: 10;\n" +
"  transform: rotate(-10deg);\n" +
"  animation: floatBadge 4s ease-in-out infinite;\n" +
"}\n" +
".brutal-badge.pos-1 { top: -20px; left: -40px; background: var(--pink); }\n" +
".brutal-badge.pos-2 { top: 50%; right: -50px; background: var(--green); transform: rotate(15deg); font-size: 2rem; border-radius: 50%; padding: 10px; line-height:1; }\n" +
"\n" +
".os-dots {\n" +
"  display: flex; gap: 6px; padding: 10px; background: var(--black); border-bottom: 4px solid var(--black);\n" +
"}\n" +
".os-dots span {\n" +
"  display: block; width: 14px; height: 14px; border-radius: 50%; border: 3px solid var(--black);\n" +
"}\n" +
".os-dots span:nth-child(1) { background: var(--red); }\n" +
".os-dots span:nth-child(2) { background: var(--yellow); }\n" +
".os-dots span:nth-child(3) { background: var(--green); }\n" +
"\n" +
".circuit-box { border-radius: 8px; overflow: hidden; background: var(--white); }\n" +
"\n" +
"@keyframes floatBadge {\n" +
"  0%, 100% { transform: translateY(0) rotate(-10deg); }\n" +
"  50% { transform: translateY(-10px) rotate(-5deg); }\n" +
"}\n";

  if (!css.includes('.brutal-badge')) {
    css += uiInject;
  }

  fs.writeFileSync('e:/raj/files/style.css', css);
  console.log("Patched successfully!");
}

patchStyle();
