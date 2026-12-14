/**
 * VYRA Mini-Games Arena, Mode Selectors & 2D Cyber Runner
 */
function renderGamesLibraryScreen(container) {
      const activeGames = state.games.filter(g => g.enabled);

      container.innerHTML = `
        <div class="games-bg-canvas" aria-hidden="true"></div>
        <div class="relative z-10 flex-1 flex flex-col max-w-5xl w-full mx-auto pb-28 sm:pb-32">
          <!-- Floating Curved Top Liquid Glass Arena Header -->
          <div class="sticky top-0 z-30 mx-2.5 sm:mx-4">
            <div class="explore-liquid-dock px-4 sm:px-6 py-3.5 flex items-center justify-between gap-3">
              <div class="relative z-10">
                <div class="flex items-center gap-2 flex-wrap">
                  <h1 class="text-xl sm:text-2xl font-black text-ivory leading-none">Mini-Games Arena</h1>
                  <span class="px-2.5 py-0.5 rounded-full text-[10px] bg-white/80 text-ruby border border-white/85 font-bold shadow-sm">Standalone Play</span>
                </div>
                <p class="text-xs text-[#3D2D3D] mt-1 font-medium">Instant multiplayer or AI challenges. Stealth recreational mode.</p>
              </div>
              <button onclick="toggleHideSocial()" class="relative z-10 px-3 py-1.5 rounded-xl bg-white/75 hover:bg-white/95 border border-white/85 text-xs font-semibold text-ruby flex items-center gap-1.5 transition shadow-sm shrink-0 active:scale-95" title="Return to Social Discovery">
                <i data-lucide="eye" class="w-4 h-4 text-ruby"></i>
                <span class="hidden xs:inline">Show App</span>
              </button>
            </div>
          </div>

          <!-- Games Catalogue Grid -->
          <div class="p-4 sm:p-6 grid grid-cols-1 md:grid-cols-2 gap-4 flex-1">
            ${activeGames.map(g => `
              <div class="liquid-glass bg-white/65 hover:border-ruby/50 rounded-[28px] p-5 shadow-card transition flex flex-col justify-between group relative overflow-hidden">
                <div class="relative z-10">
                  <div class="flex items-start justify-between mb-3">
                    <div class="w-12 h-12 rounded-2xl bg-gradient-ruby flex items-center justify-center text-white shadow-ruby">
                      <i data-lucide="${g.icon}" class="w-6 h-6"></i>
                    </div>
                    <span class="text-[10px] px-2.5 py-1 rounded-full bg-white/80 text-[#3D2D3D] border border-white/85 font-semibold shadow-sm">
                      ${g.sessions} matches played
                    </span>
                  </div>
                  <h3 class="text-lg font-black text-ivory group-hover:text-ruby transition">${g.name}</h3>
                  <span class="text-xs text-ruby font-bold">${g.category}</span>
                  <p class="text-xs text-[#3D2D3D] mt-2 leading-relaxed font-medium">${g.description}</p>
                </div>

                <div class="pt-5 flex gap-2 relative z-10">
                  <button onclick="openGameModeModal('${g.id}')" class="flex-1 py-2.5 rounded-xl bg-gradient-ruby text-white font-semibold text-xs shadow-ruby flex items-center justify-center gap-1.5 hover:opacity-95 transition active:scale-[0.99]">
                    <i data-lucide="play" class="w-3.5 h-3.5 fill-current"></i> Launch Match
                  </button>
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      `;
    }

    function openGameModeModal(gameId) {
      const game = state.games.find(g => g.id === gameId);
      openModal(`
        <div class="space-y-4">
          <div class="text-center">
            <h3 class="text-lg font-bold text-ivory">${game.name}</h3>
            <p class="text-xs text-muted">Choose your preferred gameplay matchmaking mode</p>
          </div>

          <div class="space-y-2 pt-2">
            <!-- Mode 1: Play with AI -->
            <div class="p-3.5 rounded-xl bg-surface-secondary border border-surface-border space-y-2">
              <div class="flex items-center justify-between">
                <span class="text-xs font-bold text-ivory flex items-center gap-1.5">
                  <i data-lucide="bot" class="w-4 h-4 text-ruby-vivid"></i> Play with AI
                </span>
                <span class="text-[10px] text-muted">Offline Practice</span>
              </div>
              <div class="flex gap-2">
                <button onclick="launchAIGame('${gameId}', 'easy')" class="flex-1 py-2 rounded-lg bg-surface hover:border-ruby/40 border border-surface-border text-xs text-ivory font-medium">
                  Easy (Default)
                </button>
                <button onclick="launchAIGame('${gameId}', 'medium')" class="flex-1 py-2 rounded-lg bg-surface hover:border-ruby/40 border border-surface-border text-xs text-ivory font-medium">
                  Medium
                </button>
              </div>
            </div>

            <!-- Mode 2: Play with Players (Simulated Global Matchmaking) -->
            <button onclick="startGlobalMatchmaking('${gameId}')" class="w-full p-3.5 rounded-xl bg-surface-secondary hover:border-ruby/60 border border-surface-border text-left transition flex items-center justify-between group">
              <div>
                <span class="text-xs font-bold text-ivory flex items-center gap-1.5">
                  <i data-lucide="globe" class="w-4 h-4 text-ruby-vivid"></i> Play with Players
                </span>
                <p class="text-[10px] text-muted mt-0.5">Quick random global match against eligible players</p>
              </div>
              <i data-lucide="chevron-right" class="w-4 h-4 text-muted group-hover:text-ruby-vivid transition"></i>
            </button>
          </div>

          <button onclick="closeModal()" class="w-full py-2.5 rounded-xl bg-surface-secondary text-xs text-muted">Cancel</button>
        </div>
      `);
    }

    function launchAIGame(gameId, difficulty) {
      closeModal();
      navigateTo('game-play', { gameId, mode: 'ai_' + difficulty, context: { source: 'arena' } });
    }

    function startGlobalMatchmaking(gameId) {
      const game = state.games.find(g => g.id === gameId);
      // Simulated Global matchmaking loader
      openModal(`
        <div class="text-center py-6 space-y-4">
          <div class="relative w-16 h-16 mx-auto">
            <div class="w-16 h-16 rounded-full border-4 border-surface-secondary border-t-ruby-vivid animate-spin"></div>
            <i data-lucide="globe" class="w-6 h-6 text-ruby-vivid absolute inset-0 m-auto"></i>
          </div>
          <div>
            <h3 class="text-base font-bold text-ivory">Searching Global Opponent...</h3>
            <p class="text-xs text-muted mt-1">Connecting to random player queue in ${game.name}</p>
          </div>
          <div class="flex justify-center gap-2 pt-2">
            <button onclick="closeModal()" class="px-4 py-2 rounded-lg bg-surface-secondary text-xs text-muted">Cancel Search</button>
          </div>
        </div>
      `);

      setTimeout(() => {
        // Randomly pick a global player
        const candidates = [
          { name: 'Kaelen Voss', region: 'Global #982', avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=200' },
          { name: 'Sora Tanaka', region: 'Global #314', avatar: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?auto=format&fit=crop&q=80&w=200' }
        ];
        const match = candidates[Math.floor(Math.random() * candidates.length)];
        
        openModal(`
          <div class="text-center space-y-4 py-3">
            <span class="px-3 py-1 rounded-full bg-vyra-success-bg text-vyra-success text-xs font-semibold border border-[#BCE4CD]">Match Found!</span>
            <div class="flex items-center justify-center gap-4">
              <div class="text-center">
                <img src="${state.currentUser.avatar}" class="w-14 h-14 rounded-2xl object-cover border-2 border-ruby-vivid mx-auto">
                <span class="text-xs font-bold text-ivory mt-1 block">You</span>
              </div>
              <span class="text-lg font-black text-ruby-vivid">VS</span>
              <div class="text-center">
                <img src="${match.avatar}" class="w-14 h-14 rounded-2xl object-cover border-2 border-surface-border mx-auto">
                <span class="text-xs font-bold text-ivory mt-1 block">${match.name}</span>
              </div>
            </div>
            <button id="btn-enter-global-match" class="w-full py-3 rounded-xl bg-gradient-ruby text-white font-bold text-xs shadow-ruby">
              Enter Match Now
            </button>
          </div>
        `);

        const enterBtn = document.getElementById('btn-enter-global-match');
        if (enterBtn) {
          enterBtn.onclick = () => launchGlobalMatch(gameId, match.name);
        }
      }, 1500);
    }

    function launchGlobalMatch(gameId, opponentName) {
      closeModal();
      navigateTo('game-play', { 
        gameId, 
        mode: 'global', 
        context: { source: 'arena', opponentName } 
      });
    }

    /**
     * DEDICATED GAME HOST: LUDO & CYBER RUNNER PROTOTYPES
     */
    let runnerInterval = null;
    let runnerScore = 0;

    // Complete 3D Ludo Runtime State & Instance references
    let ludo3DInstance = null;

    function loadScriptAsync(src) {
      return new Promise((resolve, reject) => {
        const existing = document.querySelector(`script[src="${src}"]`);
        if (existing) return resolve();
        const s = document.createElement('script');
        s.src = src;
        s.async = true;
        s.onload = () => resolve();
        s.onerror = (e) => reject(new Error('Failed to load ' + src));
        document.head.appendChild(s);
      });
    }

    function loadStyleAsync(href) {
      return new Promise((resolve) => {
        const existing = document.querySelector(`link[href="${href}"]`);
        if (existing) return resolve();
        const l = document.createElement('link');
        l.rel = 'stylesheet';
        l.href = href;
        l.onload = () => resolve();
        l.onerror = () => resolve();
        document.head.appendChild(l);
      });
    }

    function ensure3DEngine(needsFontAwesome = false) {
      const promises = [];
      if (typeof THREE === 'undefined') {
        promises.push(loadScriptAsync('https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js'));
      }
      if (needsFontAwesome && !document.querySelector('link[href*="font-awesome"]')) {
        promises.push(loadStyleAsync('https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css'));
      }
      return Promise.all(promises);
    }

    function renderGamePlayHost(container, gameId, mode, context = {}) {
      const game = state.games.find(g => g.id === gameId) || state.games[0];
      const isLudo = gameId === 'ludo';
      const isRunner = gameId === 'runner' || gameId === 'relic-rush' || gameId === 'relicrush';

      if (isLudo) {
        if (typeof THREE === 'undefined') {
          container.innerHTML = `
            <div class="flex-1 flex flex-col items-center justify-center min-h-[50vh] p-6 text-center">
              <div class="w-12 h-12 rounded-2xl bg-surface-secondary flex items-center justify-center text-ruby animate-spin mb-3">
                <i data-lucide="loader-2" class="w-6 h-6"></i>
              </div>
              <h3 class="text-sm font-bold text-ivory">Initializing 3D Royal Arena...</h3>
              <p class="text-xs text-muted mt-1">Loading 3D graphics on-demand to save your data.</p>
            </div>
          `;
          if (window.lucide) lucide.createIcons();
          ensure3DEngine(false).then(() => {
            renderLudo3DFullscreen(container, mode, context);
          }).catch(err => {
            showToast("Failed to load 3D engine. Please check internet connection.", "error");
          });
          return;
        }
        // Embed the 3D Ludo Royal Classic & 6-Player Game
        renderLudo3DFullscreen(container, mode, context);
        return;
      }

      if (isRunner) {
        if (typeof THREE === 'undefined' || !document.querySelector('link[href*="font-awesome"]')) {
          container.innerHTML = `
            <div class="flex-1 flex flex-col items-center justify-center min-h-[50vh] p-6 text-center">
              <div class="w-12 h-12 rounded-2xl bg-surface-secondary flex items-center justify-center text-ruby animate-spin mb-3">
                <i data-lucide="loader-2" class="w-6 h-6"></i>
              </div>
              <h3 class="text-sm font-bold text-ivory">Initializing Relic Rush 3D...</h3>
              <p class="text-xs text-muted mt-1">Loading 3D Temple Runner assets on-demand...</p>
            </div>
          `;
          if (window.lucide) lucide.createIcons();
          ensure3DEngine(true).then(() => {
            if (typeof renderRelicRush3DFullscreen === 'function') {
              renderRelicRush3DFullscreen(container, mode, context);
            }
          }).catch(err => {
            showToast("Failed to load 3D runner. Please check internet connection.", "error");
          });
          return;
        }
        // Embed 3D Cyber Runner 2088 (Relic Rush 3D Temple Runner & Rival Race Engine)
        if (typeof renderRelicRush3DFullscreen === 'function') {
          renderRelicRush3DFullscreen(container, mode, context);
          return;
        }
      }

      container.innerHTML = `
        <div class="flex-1 flex flex-col h-[calc(100vh-45px)] bg-surface-lilac select-none">
          <!-- Game Header -->
          <div class="p-3 bg-surface border-b border-surface-border flex items-center justify-between z-20">
            <div class="flex items-center gap-2">
              <button id="btn-exit-runner" class="px-2.5 py-1.5 rounded-xl bg-surface-secondary text-muted hover:text-ivory text-xs border border-surface-border flex items-center gap-1">
                <i data-lucide="arrow-left" class="w-3.5 h-3.5"></i> Exit Game
              </button>
              <span class="text-xs font-bold text-ivory">${game.name}</span>
              <span class="text-[10px] px-2 py-0.5 rounded bg-surface-secondary text-ruby-vivid uppercase font-mono">${mode}</span>
            </div>

            <div class="text-xs text-muted flex items-center gap-2">
              <span>Opponent: <strong class="text-ivory">${context.opponentName || (context.opponentId ? state.profiles.find(p=>p.id===context.opponentId)?.name : 'AI Bot')}</strong></span>
            </div>
          </div>

          <!-- Canvas / Board Area -->
          <div class="flex-1 flex flex-col items-center justify-center p-4 relative overflow-hidden" id="game-canvas-container">
            ${renderCyberRunnerScreen()}
          </div>
        </div>
      `;

      const exitBtn = document.getElementById('btn-exit-runner');
      if (exitBtn) {
        exitBtn.onclick = () => exitGame(context.source || 'arena', context.opponentId || '');
      }

      startRunnerGame();
    }

    /**
     * FULLSCREEN 3D LUDO ROYAL ENGINE EMBEDDING
     * Realistic Edition with Walking Avatars, Follow Camera, Active Box Glow & PBR Board
     */

function renderCyberRunnerScreen() {
      return `
        <div class="w-full max-w-sm bg-surface border border-surface-border rounded-3xl p-5 shadow-2xl flex flex-col items-center gap-4">
          <div class="flex items-center justify-between w-full px-2">
            <span class="text-xs font-bold text-ivory">Obstacle Sprint</span>
            <span class="text-xs font-mono text-ruby-vivid font-bold">SCORE: <span id="runner-score">0</span></span>
          </div>

          <!-- Canvas Simulation Box -->
          <div class="w-full h-56 bg-charcoal border-2 border-surface-border rounded-2xl relative overflow-hidden flex flex-col justify-end p-4">
            <!-- Grid lines background -->
            <div class="absolute inset-0 opacity-15" style="background-image: linear-gradient(#F5223E 1px, transparent 1px), linear-gradient(to right, #F5223E 1px, transparent 1px); background-size: 20px 20px;"></div>
            
            <!-- Runner Player Avatar -->
            <div id="runner-avatar" class="w-10 h-10 rounded-xl bg-gradient-ruby flex items-center justify-center text-white shadow-ruby z-10 transition-all duration-150 absolute bottom-4 left-8">
              <i data-lucide="zap" class="w-5 h-5 fill-current"></i>
            </div>

            <!-- Moving obstacle -->
            <div id="runner-obstacle" class="w-6 h-10 rounded bg-red-600/80 border border-red-400 absolute bottom-4 right-0 transition-none"></div>

            <div class="w-full h-1 bg-ruby-vivid rounded-full shadow-ruby"></div>
          </div>

          <!-- Controls -->
          <div class="w-full pt-2 flex gap-2">
            <button onclick="runnerJump()" class="w-full py-3 rounded-xl bg-gradient-ruby text-white font-bold text-xs shadow-ruby active:scale-95 transition">
              TAP OR SPACE TO JUMP
            </button>
          </div>
        </div>
      `;
    }

    function startRunnerGame() {
      runnerScore = 0;
      let obsPos = 280;
      let isJumping = false;

      window.onkeydown = (e) => {
        if (e.code === 'Space') runnerJump();
      };

      if (runnerInterval) clearInterval(runnerInterval);
      runnerInterval = setInterval(() => {
        obsPos -= 8;
        const obstacle = document.getElementById('runner-obstacle');
        const scoreEl = document.getElementById('runner-score');

        if (obstacle) {
          obstacle.style.right = (280 - obsPos) + 'px';
        }

        if (obsPos < -20) {
          obsPos = 280;
          runnerScore += 100;
          if (scoreEl) scoreEl.innerText = runnerScore;

          if (runnerScore >= 500) {
            clearInterval(runnerInterval);
            triggerGameCompletion(true, `Sprint Complete! High Score: ${runnerScore}`);
          }
        }
      }, 50);
    }

    function runnerJump() {
      const avatar = document.getElementById('runner-avatar');
      if (!avatar || avatar.style.bottom === '80px') return;
      avatar.style.bottom = '80px';
      setTimeout(() => {
        if (avatar) avatar.style.bottom = '16px';
      }, 350);
    }

    function triggerGameCompletion(isWin, message) {
      if (typeof confetti === 'function') {
        confetti({ particleCount: 75, spread: 70, origin: { y: 0.6 } });
      }

      openModal(`
        <div class="text-center space-y-4 py-2">
          <div class="w-14 h-14 rounded-2xl bg-ruby/20 border border-ruby-vivid text-ruby-vivid flex items-center justify-center mx-auto shadow-ruby">
            <i data-lucide="award" class="w-8 h-8"></i>
          </div>
          <div>
            <h3 class="text-lg font-bold text-ivory">${isWin ? 'Match Concluded!' : 'Game Finished'}</h3>
            <p class="text-xs text-muted mt-1">${message}</p>
          </div>

          <div class="flex gap-2 pt-2">
            <button onclick="closeModal(); renderCurrentRoute()" class="flex-1 py-2.5 rounded-xl bg-surface-secondary text-xs text-ivory hover:bg-surface-elevated">
              Play Again
            </button>
            <button onclick="closeModal(); exitGame('${routeParams.context?.source || 'arena'}', '${routeParams.context?.opponentId || ''}')" class="flex-1 py-2.5 rounded-xl bg-gradient-ruby text-white font-semibold text-xs shadow-ruby">
              ${routeParams.context?.source === 'chat' ? 'Back to Chat' : 'Back to Arena'}
            </button>
          </div>
        </div>
      `);
    }

    function exitGame(source, opponentId) {
      if (ludo3DInstance && ludo3DInstance.cleanup) {
        ludo3DInstance.cleanup();
      }
      if (window.relicRush3DInstance && window.relicRush3DInstance.cleanup) {
        window.relicRush3DInstance.cleanup();
      }
      if (runnerInterval) clearInterval(runnerInterval);
      window.onkeydown = null;
      if (source === 'chat' && opponentId) {
        navigateTo('chat', { id: opponentId });
      } else {
        navigateTo('games');
      }
    }
    window.exitGame = exitGame;

    /**
     * SCREEN: MY PROFILE & SETTINGS
     */
