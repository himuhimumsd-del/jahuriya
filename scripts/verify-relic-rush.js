const fs = require('fs');
const js = fs.readFileSync('js/games/relic_rush_3d.js', 'utf8');

const marker = 'id="relicrush-root">';
const strStart = js.indexOf(marker);
const strEnd = js.indexOf('`;\n\n  // 4. Initialize Multiplayer Sync helper');
console.log('strStart:', strStart, 'strEnd:', strEnd);
const templateStr = js.slice(strStart, strEnd);
console.log('Template length:', templateStr.length);
console.log('Includes canvas-container:', templateStr.includes('canvas-container'));
console.log('Includes btn-start:', templateStr.includes('btn-start'));
console.log('Includes mode-btn-bot:', templateStr.includes('mode-btn-bot'));
console.log('Includes btn-exit-relicrush:', templateStr.includes('btn-exit-relicrush'));
