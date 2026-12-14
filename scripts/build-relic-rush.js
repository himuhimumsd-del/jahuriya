const fs = require('fs');
const path = require('path');

const srcPath = path.join(__dirname, '..', 'relic_rush_3d_temple_runner.html');
const rawHtml = fs.readFileSync(srcPath, 'utf8');

// 1. Extract CSS rules
const styleStart = rawHtml.indexOf('<style>') + '<style>'.length;
const styleEnd = rawHtml.indexOf('</style>');
let rawCss = rawHtml.slice(styleStart, styleEnd);

// Scope global rules
rawCss = rawCss.replace(/\*\s*\{[^}]*\}/g, '');
rawCss = rawCss.replace(/body,\s*html\s*\{[^}]*\}/g, `
#relicrush-root {
  position: relative;
  width: 100%;
  height: calc(100vh - 45px);
  height: calc(100dvh - 45px);
  min-height: 480px;
  overflow: hidden;
  background-color: #090d16;
  font-family: 'Plus Jakarta Sans', sans-serif;
  user-select: none;
  -webkit-user-select: none;
  touch-action: none;
}
`);

// 2. Extract Body HTML
const bodyTagRegex = /<body[^>]*>/i;
const bodyMatch = rawHtml.match(bodyTagRegex);
const bodyStart = bodyMatch.index + bodyMatch[0].length;
const moduleScriptStart = rawHtml.indexOf('<script type="module">');
let rawBodyHtml = rawHtml.slice(bodyStart, moduleScriptStart).trim();

// Update Title to Cyber Runner 2088 in HTML
rawBodyHtml = rawBodyHtml.replace('RELIC RUSH: RIVAL RACE', 'CYBER RUNNER 2088: TEMPLE RACE');
rawBodyHtml = rawBodyHtml.replace('Edition 3.0 • 2-Player Multiplayer Race & 15s Dynamic Camera', 'Cyber Runner 2088 • 3D Temple Race & 15s Dynamic Camera');

// Add exit button into the top HUD
const topHudTarget = '<div class="flex items-center gap-2.5 sm:gap-3.5 bg-slate-900/90 backdrop-blur-md border-2 border-amber-500/60 px-3 py-1.5 rounded-2xl shadow-xl">';
const topHudReplacement = `
  <div class="flex items-center gap-1.5">
    <button id="btn-exit-relicrush" class="p-2 sm:p-2.5 rounded-2xl bg-slate-900/90 hover:bg-slate-800 text-slate-300 hover:text-amber-300 border border-amber-500/40 shadow-xl pointer-events-auto transition active:scale-95 flex items-center justify-center shrink-0" title="Exit to Games Arena">
      <i class="fa-solid fa-arrow-left text-xs sm:text-sm"></i>
    </button>
    <div class="flex items-center gap-2.5 sm:gap-3.5 bg-slate-900/90 backdrop-blur-md border-2 border-amber-500/60 px-3 py-1.5 rounded-2xl shadow-xl">
`;
rawBodyHtml = rawBodyHtml.replace(topHudTarget, topHudReplacement);

// Add exit button into the podium results overlay
const resultsBtnsTarget = '<button id="btn-change-mode"';
const resultsBtnsReplacement = `
  <button id="btn-exit-results" class="py-3 px-3 rounded-2xl bg-slate-800/80 hover:bg-slate-700 border border-slate-600 text-rose-300 font-bold text-xs sm:text-sm uppercase tracking-wider flex items-center justify-center gap-1">
    <i class="fa-solid fa-door-open"></i> Exit
  </button>
  <button id="btn-change-mode"`;
rawBodyHtml = rawBodyHtml.replace(resultsBtnsTarget, resultsBtnsReplacement);

// 3. Extract Main Game Engine script content
const moduleScriptEnd = rawHtml.indexOf('</script>', moduleScriptStart);
const mainScriptStart = rawHtml.indexOf('<script>', moduleScriptEnd) + '<script>'.length;
const mainScriptEnd = rawHtml.lastIndexOf('</script>');
let rawMainScript = rawHtml.slice(mainScriptStart, mainScriptEnd);

// Replace window.onload at the end of the script
rawMainScript = rawMainScript.replace(/window\.onload\s*=\s*function\s*\(\)\s*\{[\s\S]*?\};?\s*$/m, `
        // Initial setup on launch
        initScene();
        animate();

        // Auto-configure & launch if initiated from Arena modal
        if (mode && (mode.startsWith('ai_') || mode === 'ai')) {
            raceMode = 'BOT';
            if (mode === 'ai_medium') {
                currentSpeed = BASE_SPEED + 6;
            }
            startGame();
        } else if (mode === 'global' || mode === 'online') {
            raceMode = 'ONLINE';
            const modeOnlineBtn = document.getElementById('mode-btn-online');
            if (modeOnlineBtn) modeOnlineBtn.click();
            startGame();
        } else if (mode === 'local' || mode === 'local_2p') {
            raceMode = 'LOCAL_2P';
            const modeLocalBtn = document.getElementById('mode-btn-local');
            if (modeLocalBtn) modeLocalBtn.click();
            startGame();
        }
`);

// Ensure animate stores animationFrameId
rawMainScript = rawMainScript.replace(/function animate\(\)\s*\{[\s\S]*?requestAnimationFrame\(animate\);/, `let animationFrameId = null;
        function animate() {
            animationFrameId = requestAnimationFrame(animate);`);

// In setupControls(), bind the exit buttons
rawMainScript = rawMainScript.replace(`document.getElementById('btn-restart').addEventListener('click', startGame);`, `document.getElementById('btn-restart').addEventListener('click', startGame);
            
            const exitBtn = document.getElementById('btn-exit-relicrush');
            if (exitBtn) {
                exitBtn.addEventListener('click', () => {
                    exitGame(context.source || 'arena', context.opponentId || '');
                });
            }
            const exitResultsBtn = document.getElementById('btn-exit-results');
            if (exitResultsBtn) {
                exitResultsBtn.addEventListener('click', () => {
                    exitGame(context.source || 'arena', context.opponentId || '');
                });
            }`);

// Create the complete js/games/relic_rush_3d.js
const fullJsCode = `/**
 * Jahuriya 3D Cyber Runner 2088 (Relic Rush 3D Temple Runner & Rival Race Three.js Engine)
 * Complete 2-Player Multiplayer & AI Race Edition
 */
function renderRelicRush3DFullscreen(container, mode, context = {}) {
  // 1. Check Three.js availability
  if (typeof THREE === 'undefined') {
    container.innerHTML = \`
      <div class="flex-1 flex flex-col items-center justify-center min-h-[60vh] p-8 text-center bg-slate-950 text-amber-50">
        <div class="w-14 h-14 rounded-2xl bg-gradient-to-br from-amber-400 to-orange-600 flex items-center justify-center text-slate-950 shadow-lg animate-bounce mb-4">
          <i class="fa-solid fa-person-running text-2xl"></i>
        </div>
        <h2 class="text-lg font-bold text-amber-300 mb-1">Loading Cyber Runner 2088...</h2>
        <p class="text-xs text-slate-400 max-w-xs mx-auto mb-4">Generating procedural 3D temple bridge shaders, lighting & racer models.</p>
        <div class="w-48 h-1.5 bg-slate-800 rounded-full overflow-hidden">
          <div class="h-full bg-amber-400 animate-pulse w-full"></div>
        </div>
      </div>
    \`;

    const existing = document.getElementById('three-js-cdn');
    if (existing) {
      existing.addEventListener('load', () => renderRelicRush3DFullscreen(container, mode, context));
      return;
    }
    const script = document.createElement('script');
    script.id = 'three-js-cdn';
    script.src = 'https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js';
    script.onload = () => {
      renderRelicRush3DFullscreen(container, mode, context);
    };
    document.head.appendChild(script);
    return;
  }

  // 2. Clean up any previous instance
  if (window.relicRush3DInstance && window.relicRush3DInstance.cleanup) {
    window.relicRush3DInstance.cleanup();
  }

  // 3. Render HTML structure
  container.innerHTML = \`
    <div class="relative w-full h-[calc(100vh-45px)] h-[calc(100dvh-45px)] flex flex-col overflow-hidden select-none bg-slate-950 text-amber-50" id="relicrush-root">
      \${${JSON.stringify(rawBodyHtml)}}
    </div>
  \`;

  // 4. Initialize Multiplayer Sync helper
  window.RelicMultiplayer = {
    ready: false,
    db: null,
    auth: null,
    user: null,
    appId: typeof __app_id !== 'undefined' ? __app_id : 'relic-rush-3d',
    roomCode: null,
    role: 'host',
    unsub: null,
    remoteState: null,
    lastPushTime: 0,
    async init() {
      try {
        if (typeof __firebase_config === 'undefined' || !__firebase_config) return false;
        const { initializeApp } = await import("https://www.gstatic.com/firebasejs/11.6.1/firebase-app.js");
        const { getAuth, signInAnonymously, signInWithCustomToken } = await import("https://www.gstatic.com/firebasejs/11.6.1/firebase-auth.js");
        const { getFirestore, doc, setDoc, getDoc, onSnapshot } = await import("https://www.gstatic.com/firebasejs/11.6.1/firebase-firestore.js");
        const firebaseConfig = JSON.parse(__firebase_config);
        const app = initializeApp(firebaseConfig);
        this.auth = getAuth(app);
        this.db = getFirestore(app);
        if (typeof __initial_auth_token !== 'undefined' && __initial_auth_token) {
          await signInWithCustomToken(this.auth, __initial_auth_token);
        } else {
          await signInAnonymously(this.auth);
        }
        this.user = this.auth.currentUser;
        this.ready = !!this.user;
        return this.ready;
      } catch (e) {
        console.warn("Online room sync running in local/demo mode:", e);
        return false;
      }
    },
    async createRoom() {
      const statusEl = document.getElementById('online-room-status');
      if (!this.ready) await this.init();
      const code = String(Math.floor(1000 + Math.random() * 9000));
      this.roomCode = code;
      this.role = 'host';
      const inputEl = document.getElementById('input-room-code');
      if (inputEl) inputEl.value = code;
      if (!this.ready || !this.user) {
        if (statusEl) statusEl.textContent = \`Room #\${code} Ready (Simulated Partner Connected!)\`;
        return code;
      }
      try {
        const { doc, setDoc } = await import("https://www.gstatic.com/firebasejs/11.6.1/firebase-firestore.js");
        const roomRef = doc(this.db, 'artifacts', this.appId, 'public', 'data', 'raceRooms', code);
        await setDoc(roomRef, {
          roomCode: code,
          hostId: this.user.uid,
          updatedAt: Date.now(),
          host: { lane: 0, y: 0, zOffset: 0, sliding: false, score: 0, coins: 0, hearts: 3 },
          guest: { lane: 2, y: 0, zOffset: 0, sliding: false, score: 0, coins: 0, hearts: 3 }
        });
        this.subscribeRoom(code);
        if (statusEl) statusEl.textContent = \`Room #\${code} Created! Share code with Player 2.\`;
      } catch(err) {
        if (statusEl) statusEl.textContent = \`Room #\${code} Ready (Local Match active).\`;
      }
      return code;
    },
    async joinRoom(codeInput) {
      const statusEl = document.getElementById('online-room-status');
      const code = (codeInput || '').trim().toUpperCase();
      if (code.length < 4) {
        if (statusEl) statusEl.textContent = 'Enter a valid 4-digit room code!';
        return;
      }
      if (!this.ready) await this.init();
      this.roomCode = code;
      this.role = 'guest';
      if (!this.ready || !this.user) {
        if (statusEl) statusEl.textContent = \`Joined Room #\${code}! Ready to Race.\`;
        return;
      }
      try {
        const { doc, getDoc } = await import("https://www.gstatic.com/firebasejs/11.6.1/firebase-firestore.js");
        const roomRef = doc(this.db, 'artifacts', this.appId, 'public', 'data', 'raceRooms', code);
        const snap = await getDoc(roomRef);
        if (!snap.exists()) {
          if (statusEl) statusEl.textContent = \`Room #\${code} not found! Creating it instead...\`;
          await this.createRoom();
          return;
        }
        this.subscribeRoom(code);
        if (statusEl) statusEl.textContent = \`Connected to Room #\${code}! Click Start Race.\`;
      } catch(err) {
        if (statusEl) statusEl.textContent = \`Joined Room #\${code}! Ready to Race.\`;
      }
    },
    subscribeRoom(code) {
      if (this.unsub) this.unsub();
      if (!this.ready || !this.user) return;
      import("https://www.gstatic.com/firebasejs/11.6.1/firebase-firestore.js").then(({ doc, onSnapshot }) => {
        const roomRef = doc(this.db, 'artifacts', this.appId, 'public', 'data', 'raceRooms', code);
        this.unsub = onSnapshot(roomRef, (snap) => {
          if (!snap.exists()) return;
          const data = snap.data();
          this.remoteState = this.role === 'host' ? data.guest : data.host;
        }, (err) => console.warn("Room snapshot error:", err));
      }).catch(() => {});
    },
    pushLocalState(stateObj) {
      if (!this.ready || !this.user || !this.roomCode) return;
      const now = performance.now();
      if (now - this.lastPushTime < 140) return;
      this.lastPushTime = now;
      import("https://www.gstatic.com/firebasejs/11.6.1/firebase-firestore.js").then(({ doc, setDoc }) => {
        const roomRef = doc(this.db, 'artifacts', this.appId, 'public', 'data', 'raceRooms', this.roomCode);
        const payload = this.role === 'host' ? { host: stateObj, updatedAt: Date.now() } : { guest: stateObj, updatedAt: Date.now() };
        setDoc(roomRef, payload, { merge: true }).catch(() => {});
      }).catch(() => {});
    }
  };

  // 5. Execute Relic Rush 3D Engine inside closure
  (function runRelicRushEngine() {
    ${rawMainScript}

    // Set opponent name from context if available
    const rivalName = context.opponentName || (context.opponentId ? (window.state && window.state.profiles && window.state.profiles.find(p => p.id === context.opponentId)?.name) : null);
    if (rivalName) {
      const p2Label = document.getElementById('p2-name-label');
      if (p2Label) p2Label.textContent = rivalName;
      const p2Title = document.getElementById('final-p2-title');
      if (p2Title) p2Title.textContent = rivalName + ' • Rival';
    }

    // Register instance for clean unmounting
    window.relicRush3DInstance = {
      cleanup: () => {
        if (typeof animationFrameId !== 'undefined' && animationFrameId) {
          cancelAnimationFrame(animationFrameId);
        }
        if (typeof sfx !== 'undefined' && sfx.ctx) {
          try { sfx.ctx.close(); } catch(e) {}
        }
        window.removeEventListener('resize', onWindowResize);
        if (renderer && renderer.domElement && renderer.domElement.parentNode) {
          renderer.domElement.parentNode.removeChild(renderer.domElement);
        }
      }
    };
  })();
}

// Global window registration
window.renderRelicRush3DFullscreen = renderRelicRush3DFullscreen;
`;

fs.writeFileSync(path.join(__dirname, '..', 'js', 'games', 'relic_rush_3d.js'), fullJsCode, 'utf8');
console.log('Successfully created js/games/relic_rush_3d.js!');
