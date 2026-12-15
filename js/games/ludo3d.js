/**
 * VYRA 3D Ludo Royal Three.js WebGL Engine
 */
function renderLudo3DFullscreen(container, mode, context) {
      // Lazy load Three.js dynamically to avoid blocking initial landing page performance
      if (typeof THREE === 'undefined') {
        container.innerHTML = `
          <div class="flex-1 flex flex-col items-center justify-center min-h-[60vh] p-8 text-center bg-surface-lilac">
            <div class="w-14 h-14 rounded-2xl bg-gradient-ruby flex items-center justify-center text-white shadow-ruby animate-bounce mb-4">
              <i data-lucide="gamepad-2" class="w-7 h-7"></i>
            </div>
            <h2 class="text-lg font-bold text-ivory mb-1">Loading 3D Ludo Royal Engine...</h2>
            <p class="text-xs text-muted max-w-xs mx-auto mb-4">Preparing WebGL studio shaders and 3D avatar assets.</p>
            <div class="w-48 h-1.5 bg-surface-border rounded-full overflow-hidden">
              <div class="h-full bg-ruby animate-pulse w-full"></div>
            </div>
          </div>
        `;
        if (typeof lucide !== 'undefined' && lucide.createIcons) lucide.createIcons();

        const existing = document.getElementById('three-js-cdn');
        if (existing) {
          existing.addEventListener('load', () => renderLudo3DFullscreen(container, mode, context));
          return;
        }
        const script = document.createElement('script');
        script.id = 'three-js-cdn';
        script.src = 'https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js';
        script.onload = () => {
          renderLudo3DFullscreen(container, mode, context);
        };
        script.onerror = () => {
          container.innerHTML = `
            <div class="p-8 text-center text-xs text-muted">
              <p class="text-ruby font-bold mb-2">Failed to load 3D graphics library. Please check your connection.</p>
              <button onclick="navigateTo('games')" class="px-4 py-2 rounded-xl bg-surface-secondary text-ivory border border-surface-border">Back to Games</button>
            </div>
          `;
        };
        document.head.appendChild(script);
        return;
      }

      const opponentName = context.opponentName || (context.opponentId ? state.profiles.find(p => p.id === context.opponentId)?.name : null);

      container.innerHTML = `
        <div class="relative w-full h-[calc(100vh-45px)] overflow-hidden select-none bg-cover bg-center bg-no-repeat" style="background-image: url('assets/backgrounds/image.png'); background-size: cover; background-position: center; background-repeat: no-repeat; background-color: #1a1024;" id="ludo3d-root">
          <!-- 3D Viewport Container -->
          <div id="canvas-container" class="absolute inset-0 w-full h-full overflow-hidden touch-none" aria-label="3D Ludo Board Viewport"></div>

          <!-- Smartphone-Optimized Top Header Bar -->
          <header class="fixed top-[44px] left-0 right-0 z-20 px-2 pt-1.5 pb-1 sm:px-4 sm:py-2.5 flex flex-col gap-1 pointer-events-none">
            <div class="flex flex-wrap sm:flex-nowrap items-center justify-between gap-1.5 w-full">
              <!-- Brand & Mode Badge with Back Action -->
              <div class="glass-panel rounded-2xl px-2 py-1 sm:px-3 sm:py-1.5 flex items-center gap-1.5 sm:gap-2 pointer-events-auto shrink-0 shadow-card">
                <button id="btn-exit-ludo" class="p-1.5 rounded-xl bg-surface-secondary text-muted hover:text-ivory transition" title="Exit to Me Too">
                  <i data-lucide="arrow-left" class="w-4 h-4"></i>
                </button>
                <div class="w-6 h-6 sm:w-8 sm:h-8 rounded-xl bg-gradient-ruby flex items-center justify-center shadow-ruby font-black text-white text-[10px] sm:text-sm tracking-tight">
                  3D
                </div>
                <div>
                  <div class="flex items-center gap-1">
                    <h1 class="text-[10px] sm:text-sm font-extrabold tracking-tight text-ivory leading-none whitespace-nowrap">LUDO ROYAL</h1>
                    <span id="header-mode-badge" class="hidden min-[400px]:inline text-[9px] sm:text-[10px] font-bold uppercase px-1.5 py-0.5 rounded bg-vyra-selected text-ruby border border-[#E0CFDF] whitespace-nowrap">4P Classic</span>
                  </div>
                  <p id="header-subtitle" class="text-[10px] text-muted hidden md:block mt-0.5">Drone View + Follow Cam • Walking 3D Avatars • Realistic Board</p>
                </div>
              </div>

              <!-- Center Toast / Event Feed -->
              <div id="status-banner" class="hidden sm:block glass-panel rounded-full px-3 py-1 sm:px-4 sm:py-1.5 text-[11px] sm:text-xs font-semibold text-ivory border-ruby-glow shadow-card transition-all duration-300 pointer-events-auto truncate max-w-md text-center">
                Welcome to Ludo 3D! Roll a 6 to launch your avatar.
              </div>

              <!-- Action Controls -->
              <div class="glass-panel rounded-2xl p-1 flex items-center gap-0.5 sm:gap-1 pointer-events-auto shrink-0">
                <button id="btn-camera-view" type="button" title="Switch Drone Camera View" class="px-1.5 py-1 sm:px-2.5 sm:py-1.5 rounded-xl text-[11px] sm:text-xs font-semibold text-ivory hover:bg-surface-secondary active:scale-95 transition flex items-center gap-1">
                  <i data-lucide="video" class="w-3.5 h-3.5 text-ruby-vivid shrink-0"></i>
                  <span id="camera-label" class="hidden sm:inline">Drone 3D</span>
                </button>
                <button id="btn-speed" type="button" title="Toggle Animation Speed" class="px-1.5 py-1 sm:py-1.5 rounded-xl text-[11px] sm:text-xs font-bold text-ruby hover:bg-surface-secondary active:scale-95 transition">
                  1x
                </button>
                <button id="btn-sound" type="button" title="Toggle Sound Effects" class="p-1 sm:p-1.5 rounded-xl text-ivory hover:bg-surface-secondary active:scale-95 transition" aria-label="Toggle Sound">
                  <i data-lucide="volume-2" id="icon-sound-on" class="w-4 h-4 text-ruby"></i>
                  <i data-lucide="volume-x" id="icon-sound-off" class="w-4 h-4 text-muted hidden"></i>
                </button>
                <button id="btn-rules" type="button" title="Game Rules" class="px-1.5 py-1 sm:py-1.5 rounded-xl text-[11px] sm:text-xs font-semibold text-muted hover:text-ivory hover:bg-surface-secondary active:scale-95 transition">
                  Rules
                </button>
                <button id="btn-open-setup" type="button" class="px-2 py-1 sm:px-2.5 sm:py-1.5 rounded-xl text-[11px] sm:text-xs font-extrabold bg-gradient-ruby text-white hover:opacity-95 active:scale-95 transition shadow-ruby-sm">
                  Config
                </button>
              </div>
            </div>
          </header>

          <!-- Player Roster Strip -->
          <aside id="player-roster" class="fixed top-[94px] sm:top-[104px] left-2 right-2 sm:right-auto sm:w-52 z-10 grid grid-cols-4 sm:flex sm:flex-col gap-1 sm:gap-1.5 pointer-events-none"></aside>

          <!-- Right Side Quick Camera & Match Log -->
          <aside class="fixed top-[104px] right-3 z-10 hidden lg:flex flex-col gap-2 pointer-events-none">
            <div class="glass-panel rounded-2xl p-2.5 flex flex-col gap-1.5 pointer-events-auto w-48 shadow-card">
              <div class="flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-muted px-1">
                <span id="cam-mode-indicator">🛸 Drone Cam</span>
                <button id="btn-reset-cam" type="button" class="text-ruby-vivid hover:underline text-[10px] font-semibold">Reset</button>
              </div>
              <div class="grid grid-cols-2 gap-1">
                <button id="cam-preset-iso" type="button" class="px-2 py-1 rounded-lg text-[11px] font-semibold bg-surface-secondary hover:bg-surface-elevated text-ivory transition">3D Tilt</button>
                <button id="cam-preset-top" type="button" class="px-2 py-1 rounded-lg text-[11px] font-semibold bg-surface-secondary hover:bg-surface-elevated text-ivory transition">Top 2D</button>
              </div>
              <label class="flex items-center justify-between px-1 pt-0.5 text-[11px] text-muted cursor-pointer">
                <span>Follow Walking Pawn</span>
                <input id="chk-follow-cam" type="checkbox" checked class="rounded accent-ruby cursor-pointer" />
              </label>
              <label class="flex items-center justify-between px-1 text-[11px] text-muted cursor-pointer">
                <span>Auto-orbit turn</span>
                <input id="chk-auto-rotate" type="checkbox" class="rounded accent-ruby cursor-pointer" />
              </label>
            </div>

            <!-- Recent Log Card -->
            <div class="glass-panel rounded-2xl p-2.5 flex flex-col gap-1 pointer-events-auto w-48 max-h-48 shadow-card">
              <div class="text-[10px] font-bold uppercase tracking-wider text-muted">Match Log</div>
              <div id="move-log" class="text-[11px] text-ivory/90 space-y-1 overflow-y-auto pr-1 max-h-36">
                <div class="text-muted italic">Match ready...</div>
              </div>
            </div>
          </aside>

          <!-- Smartphone-Ergonomic Bottom Thumb Dock -->
          <footer class="fixed bottom-2 sm:bottom-4 left-2 right-2 z-20 flex flex-col items-center pointer-events-none pb-[max(0.25rem,env(safe-area-inset-bottom,0px))]">
            <div id="bottom-dock-card" class="glass-panel rounded-2xl sm:rounded-3xl px-2.5 py-1.5 sm:px-4 sm:py-2.5 w-full max-w-xl flex flex-col gap-1.5 sm:gap-2 pointer-events-auto transition-all duration-300 border border-surface-border shadow-lg">
              
              <!-- Top Row of Dock: Active Player Box + 3D Rounded Dice & Roll Button -->
              <div class="flex items-center justify-between gap-1.5 sm:gap-2">
                <!-- Active Turn Info -->
                <div class="flex items-center gap-1.5 sm:gap-2 min-w-0">
                  <div id="turn-color-dot" class="w-8 h-8 sm:w-10 sm:h-10 rounded-xl sm:rounded-2xl flex items-center justify-center font-black text-white shadow-md text-xs sm:text-base border-2 border-white/80 shrink-0 transition-transform" style="background:#ef4444;">
                    P1
                  </div>
                  <div class="min-w-0">
                    <div class="flex items-center gap-1.5">
                      <span id="turn-player-name" class="font-extrabold text-xs sm:text-sm text-ivory truncate">Ruby Red</span>
                      <span id="turn-player-badge" class="text-[8px] sm:text-[10px] font-bold uppercase px-1.5 py-0.5 rounded bg-surface-secondary text-muted shrink-0">Human</span>
                    </div>
                    <p id="turn-substatus" class="text-[10px] sm:text-xs text-ruby font-medium truncate">Tap Roll Dice or 3D Die</p>
                  </div>
                </div>

                <!-- Sixes streak + Roll Dice Action -->
                <div class="flex items-center gap-1 sm:gap-2 shrink-0">
                  <div id="six-streak-box" class="hidden xs:flex sm:flex items-center gap-1 bg-surface-secondary/75 px-1.5 py-1 rounded-xl border border-surface-border" title="Consecutive 6s rolled this turn">
                    <span class="text-[8px] sm:text-[9px] text-muted font-bold uppercase">6s</span>
                    <span id="six-pip-1" class="w-1.5 h-1.5 rounded-full bg-surface-border"></span>
                    <span id="six-pip-2" class="w-1.5 h-1.5 rounded-full bg-surface-border"></span>
                    <span id="six-pip-3" class="w-1.5 h-1.5 rounded-full bg-surface-border"></span>
                  </div>

                  <div id="dice-face-preview" class="w-8 h-8 sm:w-10 sm:h-10 rounded-xl sm:rounded-2xl bg-white text-slate-900 shadow-md border-2 border-ruby flex items-center justify-center font-black text-sm sm:text-lg select-none shrink-0" title="Current Dice Value (1-6)">
                    🎲
                  </div>

                  <button id="btn-roll-dice" type="button" class="px-3 py-1.5 sm:px-5 sm:py-2.5 rounded-xl sm:rounded-2xl font-black text-xs sm:text-sm bg-gradient-ruby text-white shadow-ruby hover:opacity-95 active:scale-95 transition disabled:opacity-40 disabled:pointer-events-none flex items-center justify-center gap-1 sm:gap-1.5">
                    <span>ROLL DICE</span>
                    <span class="text-[8px] sm:text-[9px] font-black px-1 py-0.5 rounded bg-black/25">1–6</span>
                  </button>
                </div>
              </div>

              <!-- Bottom Row of Dock: 4 Character Avatar Quick-Select Buttons -->
              <div class="grid grid-cols-4 gap-1 sm:gap-1.5 w-full" id="pawn-buttons-container">
                <button id="pawn-btn-0" type="button" data-pawn="0" class="pawn-select-btn py-1 px-1 sm:px-1.5 rounded-lg sm:rounded-xl text-[10px] sm:text-[11px] font-bold bg-surface-secondary text-muted border border-surface-border transition disabled:opacity-45 disabled:cursor-not-allowed flex items-center justify-between">
                  <span>#1</span>
                  <span class="text-[8px] sm:text-[9px] font-semibold opacity-85 truncate ml-0.5" id="pawn-stat-0">Base</span>
                </button>
                <button id="pawn-btn-1" type="button" data-pawn="1" class="pawn-select-btn py-1 px-1 sm:px-1.5 rounded-lg sm:rounded-xl text-[10px] sm:text-[11px] font-bold bg-surface-secondary text-muted border border-surface-border transition disabled:opacity-45 disabled:cursor-not-allowed flex items-center justify-between">
                  <span>#2</span>
                  <span class="text-[8px] sm:text-[9px] font-semibold opacity-85 truncate ml-0.5" id="pawn-stat-1">Base</span>
                </button>
                <button id="pawn-btn-2" type="button" data-pawn="2" class="pawn-select-btn py-1 px-1 sm:px-1.5 rounded-lg sm:rounded-xl text-[10px] sm:text-[11px] font-bold bg-surface-secondary text-muted border border-surface-border transition disabled:opacity-45 disabled:cursor-not-allowed flex items-center justify-between">
                  <span>#3</span>
                  <span class="text-[8px] sm:text-[9px] font-semibold opacity-85 truncate ml-0.5" id="pawn-stat-2">Base</span>
                </button>
                <button id="pawn-btn-3" type="button" data-pawn="3" class="pawn-select-btn py-1 px-1 sm:px-1.5 rounded-lg sm:rounded-xl text-[10px] sm:text-[11px] font-bold bg-surface-secondary text-muted border border-surface-border transition disabled:opacity-45 disabled:cursor-not-allowed flex items-center justify-between">
                  <span>#4</span>
                  <span class="text-[8px] sm:text-[9px] font-semibold opacity-85 truncate ml-0.5" id="pawn-stat-3">Base</span>
                </button>
              </div>

            </div>
          </footer>

          <!-- Game Setup Modal -->
          <div id="setup-modal" class="fixed inset-0 z-40 bg-black/40 backdrop-blur-sm hidden items-center justify-center p-2.5 sm:p-4 overflow-y-auto">
            <div class="bg-surface rounded-3xl max-w-xl w-full p-4 sm:p-6 border border-surface-border shadow-2xl my-auto">
              <div class="flex items-center justify-between pb-3 border-b border-surface-border">
                <div class="flex items-center gap-2.5">
                  <div class="w-9 h-9 sm:w-10 sm:h-10 rounded-2xl bg-gradient-ruby flex items-center justify-center font-black text-white text-base sm:text-lg shadow-ruby">
                    🎲
                  </div>
                  <div>
                    <h2 class="text-base sm:text-xl font-black text-ivory">Configure 3D Ludo Match</h2>
                    <p class="text-[11px] sm:text-xs text-muted">Walking 3D Avatars • Action Follow Cam • Up to 6 Players</p>
                  </div>
                </div>
                <button id="btn-close-setup" type="button" class="p-1.5 rounded-xl text-muted hover:text-ivory hover:bg-surface-secondary transition" aria-label="Close Setup">
                  ✕
                </button>
              </div>

              <!-- Quick Presets -->
              <div class="mt-3.5">
                <label class="block text-[11px] font-bold uppercase tracking-wider text-muted mb-1.5">Quick Match Presets</label>
                <div class="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
                  <button type="button" data-preset="1v1-bot" class="preset-btn px-2.5 py-2 rounded-xl text-xs font-bold bg-vyra-selected hover:bg-[#E5D2E4] border border-[#E0CFDF] text-ruby transition text-center">
                    🤖 1v1 vs Robot
                  </button>
                  <button type="button" data-preset="4p-bots" class="preset-btn px-2.5 py-2 rounded-xl text-xs font-bold bg-surface-secondary hover:bg-surface-elevated border border-surface-border text-ivory transition text-center">
                    👑 1 Human + 3 Bots
                  </button>
                  <button type="button" data-preset="4p-local" class="preset-btn px-2.5 py-2 rounded-xl text-xs font-bold bg-surface-secondary hover:bg-surface-elevated border border-surface-border text-ivory transition text-center">
                    👥 4P Multiplayer
                  </button>
                  <button type="button" data-preset="6p-royal" class="preset-btn px-2.5 py-2 rounded-xl text-xs font-bold bg-vyra-selected hover:bg-[#E5D2E4] border border-[#E0CFDF] text-ruby transition text-center">
                    🌟 6-Player Royal
                  </button>
                </div>
              </div>

              <!-- Total Player Count Selector -->
              <div class="mt-3.5">
                <div class="flex items-center justify-between mb-1.5">
                  <label class="text-[11px] font-bold uppercase tracking-wider text-muted">Number of Players (Max 6)</label>
                  <span id="board-type-hint" class="text-[10px] sm:text-[11px] font-semibold text-ruby">Classic 4-Corner 3D Board</span>
                </div>
                <div class="grid grid-cols-5 gap-1.5" id="player-count-group">
                  <button type="button" data-count="2" class="count-btn py-2 rounded-xl text-xs font-extrabold bg-surface-secondary text-muted border border-surface-border transition">2 Players</button>
                  <button type="button" data-count="3" class="count-btn py-2 rounded-xl text-xs font-extrabold bg-surface-secondary text-muted border border-surface-border transition">3 Players</button>
                  <button type="button" data-count="4" class="count-btn py-2 rounded-xl text-xs font-extrabold bg-ruby text-white border border-ruby transition">4 Players</button>
                  <button type="button" data-count="5" class="count-btn py-2 rounded-xl text-xs font-extrabold bg-surface-secondary text-muted border border-surface-border transition">5 Players</button>
                  <button type="button" data-count="6" class="count-btn py-2 rounded-xl text-xs font-extrabold bg-surface-secondary text-muted border border-surface-border transition">6 Players</button>
                </div>
              </div>

              <!-- Player Slots List -->
              <div class="mt-3.5">
                <label class="block text-[11px] font-bold uppercase tracking-wider text-muted mb-1.5">Player Lineup (Human or Robot AI)</label>
                <div id="setup-players-list" class="space-y-1.5 max-h-48 overflow-y-auto pr-1"></div>
              </div>

              <!-- Game Rules Options -->
              <div class="mt-3.5 pt-3 border-t border-surface-border grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                <label class="flex items-center gap-2.5 bg-surface-secondary/70 px-3 py-2 rounded-xl border border-surface-border cursor-pointer">
                  <input id="opt-quick-start" type="checkbox" checked class="rounded accent-ruby w-4 h-4 cursor-pointer" />
                  <div>
                    <div class="font-bold text-ivory">Quick Start (1 Avatar Out)</div>
                    <div class="text-[10px] text-muted">Start with 1 character ready on Start square</div>
                  </div>
                </label>
                <label class="flex items-center gap-2.5 bg-surface-secondary/70 px-3 py-2 rounded-xl border border-surface-border cursor-pointer">
                  <input id="opt-safe-stars" type="checkbox" checked class="rounded accent-ruby w-4 h-4 cursor-pointer" />
                  <div>
                    <div class="font-bold text-ivory">Safe Star Squares (★)</div>
                    <div class="text-[10px] text-muted">Avatars on ★ and Start tiles cannot be captured</div>
                  </div>
                </label>
              </div>

              <div class="mt-4 flex items-center justify-end gap-2">
                <button id="btn-cancel-setup" type="button" class="px-4 py-2 rounded-xl text-xs font-bold bg-surface-secondary text-muted hover:text-ivory transition">
                  Resume Current
                </button>
                <button id="btn-start-match" type="button" class="px-5 py-2 rounded-xl text-xs sm:text-sm font-black bg-gradient-ruby text-white shadow-ruby hover:opacity-95 transition">
                  LAUNCH 3D MATCH
                </button>
              </div>
            </div>
          </div>

          <!-- Rules & Controls Modal -->
          <div id="rules-modal" class="fixed inset-0 z-40 bg-black/40 backdrop-blur-sm hidden items-center justify-center p-3">
            <div class="bg-surface rounded-3xl max-w-lg w-full p-5 sm:p-6 border border-surface-border shadow-2xl">
              <div class="flex items-center justify-between pb-3 border-b border-surface-border">
                <h2 class="text-lg font-black text-ivory">How to Play Ludo Royal 3D</h2>
                <button id="btn-close-rules" type="button" class="p-1.5 rounded-xl text-muted hover:text-ivory transition">✕</button>
              </div>
              <div class="mt-3 space-y-2.5 text-xs sm:text-sm text-muted leading-relaxed max-h-[65vh] overflow-y-auto pr-1">
                <p><strong class="text-ruby">1. Walking 3D Avatars &amp; Follow Camera:</strong> Every player controls 4 articulated 3D royal avatars. When an avatar walks across the board, the 3D camera &amp; spotlight automatically swoop in to follow it and smoothly return to the overhead Drone View.</p>
                <p><strong class="text-ruby">2. Active Player Box Glow:</strong> Whichever player has the current turn (Red, Green, Gold, Blue, Purple, or Orange), their 3D Home Box on the board and HUD dock light up in their team color.</p>
                <p><strong class="text-ruby">3. Rolling a 6 &amp; Bonus Turns:</strong> Roll a <strong class="text-ivory">6</strong> on the rounded 3D die to deploy an avatar from your yard. Rolling a 6, capturing an opponent, or reaching the center Home Sanctuary awards a <strong class="text-vyra-success">Bonus Roll</strong>!</p>
                <p><strong class="text-ruby">4. Safe Zones (★):</strong> Colored Start squares and golden Star (★) medallions protect avatars from capture.</p>
                <p><strong class="text-ruby">5. Mobile Touch Controls:</strong> Drag with 1 finger to orbit the 3D board, pinch with 2 fingers to zoom, and tap either the 3D avatar or the '#1–#4' buttons at the bottom to move.</p>
              </div>
              <div class="mt-4 flex justify-end">
                <button id="btn-got-it-rules" type="button" class="px-5 py-2 rounded-xl text-xs font-extrabold bg-gradient-ruby text-white shadow-ruby">Got It!</button>
              </div>
            </div>
          </div>

          <!-- Victory Podium Modal -->
          <div id="victory-modal" class="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm hidden items-center justify-center p-3">
            <div class="bg-surface rounded-3xl max-w-md w-full p-6 border border-surface-border shadow-2xl text-center">
              <div class="w-16 h-16 mx-auto rounded-3xl bg-gradient-ruby flex items-center justify-center text-3xl shadow-ruby mb-3">
                🏆
              </div>
              <h2 id="victory-title" class="text-2xl font-black text-ivory">Victory!</h2>
              <p id="victory-subtitle" class="text-xs sm:text-sm text-ruby mt-1 font-semibold">All 4 avatars have reached the Royal Sanctuary!</p>
              <div id="victory-standings" class="mt-4 space-y-2 text-left bg-surface-secondary p-3 rounded-2xl border border-surface-border"></div>
              <div class="mt-5 flex items-center justify-center gap-3">
                <button id="btn-victory-rematch" type="button" class="px-5 py-2.5 rounded-xl text-xs sm:text-sm font-black bg-gradient-ruby text-white shadow-ruby hover:opacity-95 transition">
                  Play Again
                </button>
                <button id="btn-victory-exit" type="button" class="px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold bg-surface-secondary text-ivory hover:bg-surface transition border border-surface-border">
                  ${context.source === 'chat' ? 'Back to Chat' : 'Back to Arena'}
                </button>
              </div>
            </div>
          </div>
        </div>
      `;

      const exitLudoBtn = document.getElementById('btn-exit-ludo');
      if (exitLudoBtn) {
        exitLudoBtn.onclick = () => exitGame(context.source || 'arena', context.opponentId || '');
      }

      const victoryExitBtn = document.getElementById('btn-victory-exit');
      if (victoryExitBtn) {
        victoryExitBtn.onclick = () => exitGame(context.source || 'arena', context.opponentId || '');
      }

      bootLudo3DEngine(mode, opponentName);
    }

    /**
     * 3D LUDO ENGINE IMPLEMENTATION — REALISTIC EDITION WITH WALKING AVATARS
     */
    function bootLudo3DEngine(mode, opponentName) {
      if (ludo3DInstance && ludo3DInstance.cleanup) {
        ludo3DInstance.cleanup();
      }

      const PLAYER_PALETTE = [
        { id: 0, defaultName: 'Ruby Red',      color: '#ef4444', dark: '#991b1b', light: '#fecaca', hex: 0xef4444, badge: 'R' },
        { id: 1, defaultName: 'Emerald Green', color: '#10b981', dark: '#065f46', light: '#a7f3d0', hex: 0x10b981, badge: 'G' },
        { id: 2, defaultName: 'Sunburst Gold', color: '#eab308', dark: '#854d0e', light: '#fef08a', hex: 0xeab308, badge: 'Y' },
        { id: 3, defaultName: 'Sapphire Blue', color: '#3b82f6', dark: '#1e40af', light: '#bfdbfe', hex: 0x3b82f6, badge: 'B' },
        { id: 4, defaultName: 'Royal Purple',  color: '#a855f7', dark: '#581c87', light: '#e9d5ff', hex: 0xa855f7, badge: 'P' },
        { id: 5, defaultName: 'Sunset Orange', color: '#f97316', dark: '#9a3412', light: '#fed7aa', hex: 0xf97316, badge: 'O' }
      ];

      const setupConfig = {
        playerCount: 4,
        quickStart: true,
        safeStars: true,
        slots: [
          { name: state.currentUser.name || 'Ruby Red', type: 'human' },
          { name: opponentName || 'Emerald Bot', type: opponentName ? 'human' : 'bot' },
          { name: 'Sunburst Bot', type: 'bot' },
          { name: 'Sapphire Bot', type: 'bot' },
          { name: 'Purple Bot', type: 'bot' },
          { name: 'Orange Bot', type: 'bot' }
        ]
      };

      if (opponentName) {
        setupConfig.playerCount = 2;
        setupConfig.slots[0] = { name: `${state.currentUser.name} (You)`, type: 'human' };
        setupConfig.slots[1] = { name: opponentName, type: 'bot' };
      }

      class SoundFX {
        constructor() {
          this.enabled = true;
          this.ctx = null;
        }
        init() {
          if (!this.ctx) {
            const AudioCtx = window.AudioContext || window.webkitAudioContext;
            if (AudioCtx) this.ctx = new AudioCtx();
          }
          if (this.ctx && this.ctx.state === 'suspended') {
            this.ctx.resume().catch(() => {});
          }
        }
        tone(freq, duration = 0.09, type = 'sine', gainVal = 0.12, delay = 0) {
          if (!this.enabled) return;
          this.init();
          if (!this.ctx) return;
          try {
            const t0 = this.ctx.currentTime + delay;
            const osc = this.ctx.createOscillator();
            const gain = this.ctx.createGain();
            osc.type = type;
            osc.frequency.setValueAtTime(freq, t0);
            gain.gain.setValueAtTime(gainVal, t0);
            gain.gain.exponentialRampToValueAtTime(0.001, t0 + duration);
            osc.connect(gain);
            gain.connect(this.ctx.destination);
            osc.start(t0);
            osc.stop(t0 + duration);
          } catch (e) {}
        }
        playRoll() {
          for (let i = 0; i < 6; i++) {
            this.tone(220 + Math.random() * 280, 0.045, 'triangle', 0.09, i * 0.04);
          }
        }
        playStep(stepIndex = 0) {
          this.tone(360 + (stepIndex % 6) * 42, 0.08, 'sine', 0.11, 0);
        }
        playSix() {
          this.tone(523.25, 0.1, 'triangle', 0.14, 0);
          this.tone(659.25, 0.12, 'triangle', 0.14, 0.08);
          this.tone(783.99, 0.18, 'triangle', 0.16, 0.16);
        }
        playCapture() {
          this.tone(580, 0.08, 'sawtooth', 0.15, 0);
          this.tone(400, 0.10, 'sawtooth', 0.15, 0.07);
          this.tone(220, 0.22, 'sawtooth', 0.18, 0.15);
        }
        playSafe() {
          this.tone(587.33, 0.1, 'sine', 0.12, 0);
          this.tone(880, 0.18, 'sine', 0.14, 0.08);
        }
        playHome() {
          const notes = [523.25, 659.25, 783.99, 1046.5];
          notes.forEach((n, idx) => this.tone(n, 0.16, 'triangle', 0.15, idx * 0.09));
        }
        playWin() {
          const notes = [523.25, 659.25, 783.99, 1046.5, 783.99, 1046.5];
          notes.forEach((n, idx) => this.tone(n, 0.2, 'triangle', 0.18, idx * 0.12));
        }
      }
      const sfx = new SoundFX();

      const CLASSIC_52_RC = [
        [14,6],[13,6],[12,6],[11,6],[10,6],[9,6],
        [8,5],[8,4],[8,3],[8,2],[8,1],[8,0],
        [7,0],
        [6,0],[6,1],[6,2],[6,3],[6,4],[6,5],
        [5,6],[4,6],[3,6],[2,6],[1,6],[0,6],
        [0,7],
        [0,8],[1,8],[2,8],[3,8],[4,8],[5,8],
        [6,9],[6,10],[6,11],[6,12],[6,13],[6,14],
        [7,14],
        [8,14],[8,13],[8,12],[8,11],[8,10],[8,9],
        [9,8],[10,8],[11,8],[12,8],[13,8],[14,8],
        [14,7]
      ];

      const CLASSIC_HOME_RC = [
        [[13,7],[12,7],[11,7],[10,7],[9,7]],
        [[7,1],[7,2],[7,3],[7,4],[7,5]],
        [[1,7],[2,7],[3,7],[4,7],[5,7]],
        [[7,13],[7,12],[7,11],[7,10],[7,9]]
      ];

      const CLASSIC_FINISH_RC = [
        [8.05, 7.0],
        [7.0, 5.95],
        [5.95, 7.0],
        [7.0, 8.05]
      ];

      const CLASSIC_BASE_CENTERS_RC = [
        [11.5, 2.5],
        [2.5, 2.5],
        [2.5, 11.5],
        [11.5, 11.5]
      ];

      function buildBoardTopology(numArms) {
        if (numArms === 4) {
          const tileSize = 1.0;
          const rcToXZ = (r, c) => ({ x: (c - 7) * tileSize, z: (r - 7) * tileSize, rotY: 0 });
          const mainTrack = CLASSIC_52_RC.map(([r, c], idx) => {
            const pos = rcToXZ(r, c);
            return { index: idx, x: pos.x, z: pos.z, rotY: 0 };
          });
          const startIndices = [1, 14, 27, 40];
          const starIndices = [9, 22, 35, 48];
          const safeSet = new Set([...startIndices, ...starIndices]);

          const homeStretches = CLASSIC_HOME_RC.map(armList =>
            armList.map(([r, c]) => rcToXZ(r, c))
          );
          const finishCenters = CLASSIC_FINISH_RC.map(([r, c]) => rcToXZ(r, c));
          const baseYards = CLASSIC_BASE_CENTERS_RC.map(([r, c]) => {
            const center = rcToXZ(r, c);
            const offsets = [
              { dx: -1.1, dz: -1.1 },
              { dx:  1.1, dz: -1.1 },
              { dx: -1.1, dz:  1.1 },
              { dx:  1.1, dz:  1.1 }
            ];
            return {
              centerX: center.x,
              centerZ: center.z,
              rotY: 0,
              spots: offsets.map(o => ({ x: center.x + o.dx, z: center.z + o.dz }))
            };
          });

          return {
            numArms: 4,
            perimeterLen: 52,
            trackStepsBeforeHome: 51,
            homeLen: 5,
            finishStep: 56,
            mainTrack,
            startIndices,
            starIndices,
            safeSet,
            homeStretches,
            finishCenters,
            baseYards,
            boardRadius: 8.4
          };
        } else {
          const innerR = 3.15;
          const stepR = 0.92;
          const laneSpacing = 0.94;
          const mainTrack = [];
          const startIndices = [];
          const starIndices = [];
          const homeStretches = [];
          const finishCenters = [];
          const baseYards = [];

          const armPose = (k, i, lane) => {
            const alpha = (k * Math.PI) / 3;
            const rx = -Math.sin(alpha);
            const rz =  Math.cos(alpha);
            const px = -Math.cos(alpha);
            const pz = -Math.sin(alpha);
            const dist = innerR + i * stepR;
            const x = rx * dist + px * (lane * laneSpacing);
            const z = rz * dist + pz * (lane * laneSpacing);
            return { x, z, rotY: alpha };
          };

          for (let k = 0; k < 6; k++) {
            const baseIdx = mainTrack.length;
            startIndices.push(baseIdx + 1);
            starIndices.push(baseIdx + 9);

            for (let i = 5; i >= 0; i--) {
              const p = armPose(k, i, +1);
              mainTrack.push({ index: mainTrack.length, x: p.x, z: p.z, rotY: p.rotY, arm: k });
            }
            const nextK = (k + 1) % 6;
            for (let i = 0; i <= 5; i++) {
              const p = armPose(nextK, i, -1);
              mainTrack.push({ index: mainTrack.length, x: p.x, z: p.z, rotY: p.rotY, arm: nextK });
            }
            const tip = armPose(nextK, 5, 0);
            mainTrack.push({ index: mainTrack.length, x: tip.x, z: tip.z, rotY: tip.rotY, arm: nextK });
          }

          for (let k = 0; k < 6; k++) {
            const stretch = [];
            for (let i = 4; i >= 0; i--) {
              stretch.push(armPose(k, i, 0));
            }
            homeStretches.push(stretch);

            const alpha = (k * Math.PI) / 3;
            const fx = -Math.sin(alpha) * 1.45;
            const fz =  Math.cos(alpha) * 1.45;
            finishCenters.push({ x: fx, z: fz, rotY: alpha });

            const yardAlpha = alpha - Math.PI / 6;
            const yardR = 6.35;
            const cx = -Math.sin(yardAlpha) * yardR;
            const cz =  Math.cos(yardAlpha) * yardR;
            const spots = [];
            const spotR = 0.82;
            for (let s = 0; s < 4; s++) {
              const sa = yardAlpha + (s * Math.PI) / 2 + Math.PI / 4;
              spots.push({
                x: cx - Math.sin(sa) * spotR,
                z: cz + Math.cos(sa) * spotR
              });
            }
            baseYards.push({
              centerX: cx,
              centerZ: cz,
              rotY: yardAlpha,
              spots
            });
          }

          const safeSet = new Set([...startIndices, ...starIndices]);
          return {
            numArms: 6,
            perimeterLen: 78,
            trackStepsBeforeHome: 77,
            homeLen: 5,
            finishStep: 82,
            mainTrack,
            startIndices,
            starIndices,
            safeSet,
            homeStretches,
            finishCenters,
            baseYards,
            boardRadius: 9.8
          };
        }
      }

      const ludoState = {
        topology: buildBoardTopology(4),
        players: [],
        turnIndex: 0,
        phase: 'IDLE',
        diceValue: 6,
        sixStreak: 0,
        validPawnIndices: [],
        rankings: [],
        speedMultiplier: 1,
        autoRotateCam: false,
        followCamEnabled: true,
        hoveredPawn: null
      };

      function getPawnBoardLocation(player, pawnIndex, stepOverride = null) {
        const topo = ludoState.topology;
        const step = stepOverride !== null ? stepOverride : player.pawns[pawnIndex].step;
        const arm = player.armIndex;

        if (step === -1) {
          const spot = topo.baseYards[arm].spots[pawnIndex];
          return { type: 'BASE', key: `BASE_${arm}_${pawnIndex}`, x: spot.x, z: spot.z, isSafe: true };
        }
        if (step >= topo.finishStep) {
          const fc = topo.finishCenters[arm];
          const angle = (pawnIndex * Math.PI) / 2 + 0.4;
          return {
            type: 'HOME',
            key: `HOME_${arm}_${pawnIndex}`,
            x: fc.x + Math.cos(angle) * 0.32,
            z: fc.z + Math.sin(angle) * 0.32,
            isSafe: true
          };
        }
        if (step >= topo.trackStepsBeforeHome) {
          const homeIdx = step - topo.trackStepsBeforeHome;
          const pos = topo.homeStretches[arm][homeIdx];
          return {
            type: 'STRETCH',
            key: `STRETCH_${arm}_${homeIdx}`,
            x: pos.x,
            z: pos.z,
            isSafe: true
          };
        }
        const startIdx = topo.startIndices[arm];
        const trackIdx = (startIdx + step) % topo.perimeterLen;
        const tile = topo.mainTrack[trackIdx];
        const isSafe = setupConfig.safeStars ? topo.safeSet.has(trackIdx) : (trackIdx === startIdx);
        return {
          type: 'TRACK',
          trackIdx,
          key: `TRACK_${trackIdx}`,
          x: tile.x,
          z: tile.z,
          isSafe
        };
      }

      function getValidMovesForPlayer(player, roll) {
        const topo = ludoState.topology;
        const valid = [];
        for (let i = 0; i < 4; i++) {
          const step = player.pawns[i].step;
          if (step === -1) {
            if (roll === 6) valid.push(i);
          } else if (step < topo.finishStep) {
            if (step + roll <= topo.finishStep) {
              valid.push(i);
            }
          }
        }
        return valid;
      }

      function chooseBestBotPawn(player, validPawnIndices, roll) {
        if (validPawnIndices.length <= 1) return validPawnIndices[0];
        const topo = ludoState.topology;
        let bestPawn = validPawnIndices[0];
        let bestScore = -99999;

        for (const pIdx of validPawnIndices) {
          let score = 0;
          const curStep = player.pawns[pIdx].step;
          const nextStep = curStep === -1 ? 0 : curStep + roll;
          const curLoc = getPawnBoardLocation(player, pIdx, curStep);
          const nextLoc = getPawnBoardLocation(player, pIdx, nextStep);

          if (nextStep === topo.finishStep) score += 550;
          if (nextLoc.type === 'TRACK' && !nextLoc.isSafe) {
            let captures = 0;
            for (const other of ludoState.players) {
              if (other.slotId === player.slotId) continue;
              for (let oi = 0; oi < 4; oi++) {
                const oLoc = getPawnBoardLocation(other, oi);
                if (oLoc.type === 'TRACK' && oLoc.trackIdx === nextLoc.trackIdx) captures++;
              }
            }
            if (captures > 0) score += 700 * captures;
          }
          if (curStep === -1 && roll === 6) score += 360;
          if (nextLoc.isSafe && !curLoc.isSafe) score += 240;
          if (curLoc.isSafe && curStep >= 0 && !nextLoc.isSafe) score -= 90;
          if (curLoc.type === 'TRACK' && !curLoc.isSafe) {
            for (const other of ludoState.players) {
              if (other.slotId === player.slotId) continue;
              for (let oi = 0; oi < 4; oi++) {
                const oLoc = getPawnBoardLocation(other, oi);
                if (oLoc.type === 'TRACK') {
                  const dist = (curLoc.trackIdx - oLoc.trackIdx + topo.perimeterLen) % topo.perimeterLen;
                  if (dist >= 1 && dist <= 6) score += 180;
                }
              }
            }
          }
          score += Math.max(0, curStep) * 2.5 + Math.random() * 6;
          if (score > bestScore) {
            bestScore = score;
            bestPawn = pIdx;
          }
        }
        return bestPawn;
      }

      const canvasHost = document.getElementById('canvas-container');
      let scene, camera, renderer, raycaster, mouseNDC;
      let boardGroup, pawnsGroup, highlightsGroup, particlesGroup, diceMesh, centerCrownMesh;
      let followSpotLight, activeYardPointLight;
      let pawnMeshes = [];
      let highlightMeshes = [];
      let yardHighlightObjects = {};
      let confettiList = [];
      let animationFrameId = null;

      function getBaseDroneRadius() {
        const w = (canvasHost && canvasHost.clientWidth) || window.innerWidth || 390;
        const h = (canvasHost && canvasHost.clientHeight) || window.innerHeight || 700;
        const aspect = Math.max(0.2, w / Math.max(1, h));
        const isHex = ludoState.topology && ludoState.topology.numArms === 6;
        // Board outer frame width is 16.6 (half-width 8.3).
        // For mobile portrait screens, setting requiredHalfWidth to 8.65 frames the board prominently close to the screen edges (~95-96% width),
        // showing all 4 yards and pawns crisp, close, and fully visible as requested.
        const requiredHalfWidth = isHex ? 10.8 : 8.65;
        
        // Perspective camera vertical FOV = 38 degrees: tan(19 deg) = 0.3443
        // In mobile portrait (aspect < 1.0), horizontal width dictates framing:
        const halfFovTan = Math.tan(19 * Math.PI / 180); // ~0.34433
        if (aspect < 1.0) {
          const fitRadius = requiredHalfWidth / (halfFovTan * aspect);
          return Math.max(20.0, Math.min(75.0, fitRadius));
        }
        
        // Landscape / desktop wide screens:
        const landscapeRadius = requiredHalfWidth / halfFovTan;
        return isHex ? Math.max(25.0, landscapeRadius) : Math.max(22.0, landscapeRadius);
      }

      const camOrbit = {
        theta: 0,
        targetTheta: 0,
        phi: 0.64,
        targetPhi: 0.64,
        radius: getBaseDroneRadius(),
        targetRadius: getBaseDroneRadius(),
        lookX: 0,
        lookY: 0,
        lookZ: 0,
        targetLookX: 0,
        targetLookY: 0,
        targetLookZ: 0,
        isFollowingPawn: false,
        savedDronePhi: 0.64,
        savedDroneTheta: 0,
        isDragging: false,
        dragMoved: false,
        lastX: 0,
        lastY: 0,
        pinchDist: 0,
        presetMode: 'iso'
      };

      const diceTextures = [];
      let woodTexture = null;
      let whiteMarbleTileTex = null;
      let starMarbleTileTex = null;
      let avatarFaceTexture = null;
      const coloredTileTextures = {};
      const startTileTextures = {};

      function createStudioEnvironmentTexture() {
        const c = document.createElement('canvas');
        c.width = 512;
        c.height = 256;
        const ctx = c.getContext('2d');
        const grad = ctx.createLinearGradient(0, 0, 0, 256);
        grad.addColorStop(0, '#090A0F');
        grad.addColorStop(0.25, '#1D1F28');
        grad.addColorStop(0.48, '#F7F5F1');
        grad.addColorStop(0.55, '#14151C');
        grad.addColorStop(1, '#090A0F');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, 512, 256);

        ctx.fillStyle = 'rgba(245, 34, 62, 0.45)';
        ctx.beginPath();
        ctx.ellipse(140, 64, 70, 26, 0, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = 'rgba(200, 16, 46, 0.35)';
        ctx.beginPath();
        ctx.ellipse(370, 78, 85, 30, 0, 0, Math.PI * 2);
        ctx.fill();

        const tex = new THREE.CanvasTexture(c);
        tex.mapping = THREE.EquirectangularReflectionMapping;
        return tex;
      }

      function createWoodGrainTexture() {
        const c = document.createElement('canvas');
        c.width = 512;
        c.height = 512;
        const ctx = c.getContext('2d');
        ctx.fillStyle = '#1D1F28';
        ctx.fillRect(0, 0, 512, 512);

        for (let i = 0; i < 240; i++) {
          const y = (i / 240) * 512;
          ctx.strokeStyle = i % 2 === 0 ? 'rgba(200, 16, 46, 0.15)' : 'rgba(9, 10, 15, 0.45)';
          ctx.lineWidth = 1.5 + Math.random() * 2.5;
          ctx.beginPath();
          ctx.moveTo(0, y);
          for (let x = 0; x <= 512; x += 32) {
            const wave = Math.sin(x * 0.018 + i * 0.25) * 6;
            ctx.lineTo(x, y + wave);
          }
          ctx.stroke();
        }
        const tex = new THREE.CanvasTexture(c);
        tex.wrapS = THREE.RepeatWrapping;
        tex.wrapT = THREE.RepeatWrapping;
        return tex;
      }

      function createMarbleTileTexture(baseHex, borderHex = 'rgba(15,23,42,0.22)', symbol = null, symbolColor = '#ffffff') {
        const c = document.createElement('canvas');
        c.width = 256;
        c.height = 256;
        const ctx = c.getContext('2d');

        ctx.fillStyle = baseHex;
        ctx.fillRect(0, 0, 256, 256);

        ctx.save();
        for (let v = 0; v < 7; v++) {
          ctx.strokeStyle = v % 2 === 0 ? 'rgba(255,255,255,0.22)' : 'rgba(9,10,15,0.12)';
          ctx.lineWidth = 1.2 + (v % 3);
          ctx.beginPath();
          let x = (v * 47) % 256;
          let y = 0;
          ctx.moveTo(x, y);
          while (y < 256) {
            y += 32;
            x += Math.sin(y * 0.05 + v) * 18;
            ctx.lineTo(x, y);
          }
          ctx.stroke();
        }
        ctx.restore();

        const grad = ctx.createRadialGradient(128, 128, 30, 128, 128, 175);
        grad.addColorStop(0, 'rgba(255,255,255,0.12)');
        grad.addColorStop(1, 'rgba(0,0,0,0.22)');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, 256, 256);

        ctx.strokeStyle = borderHex;
        ctx.lineWidth = 10;
        ctx.strokeRect(5, 5, 246, 246);

        ctx.strokeStyle = 'rgba(255,255,255,0.35)';
        ctx.lineWidth = 3;
        ctx.strokeRect(14, 14, 228, 228);

        if (symbol === 'STAR') {
          ctx.save();
          ctx.translate(128, 128);
          ctx.beginPath();
          const spikes = 5, outerR = 72, innerR = 31;
          for (let i = 0; i < spikes * 2; i++) {
            const r = i % 2 === 0 ? outerR : innerR;
            const angle = (i * Math.PI) / spikes - Math.PI / 2;
            const sx = Math.cos(angle) * r;
            const sy = Math.sin(angle) * r;
            if (i === 0) ctx.moveTo(sx, sy);
            else ctx.lineTo(sx, sy);
          }
          ctx.closePath();
          ctx.fillStyle = symbolColor;
          ctx.fill();
          ctx.lineWidth = 6;
          ctx.strokeStyle = '#F5223E';
          ctx.stroke();
          ctx.restore();
        }

        const tex = new THREE.CanvasTexture(c);
        tex.anisotropy = 4;
        return tex;
      }

      function createDiceFaceTexture(value) {
        const c = document.createElement('canvas');
        c.width = 512;
        c.height = 512;
        const ctx = c.getContext('2d');

        const bgGrad = ctx.createRadialGradient(230, 220, 40, 256, 256, 360);
        bgGrad.addColorStop(0, '#ffffff');
        bgGrad.addColorStop(0.72, '#f8fafc');
        bgGrad.addColorStop(1, '#cbd5e1');
        ctx.fillStyle = bgGrad;
        ctx.fillRect(0, 0, 512, 512);

        ctx.strokeStyle = 'rgba(255, 255, 255, 0.85)';
        ctx.lineWidth = 10;
        ctx.strokeRect(24, 24, 464, 464);

        const pipMap = {
          1: [[256, 256]],
          2: [[144, 144], [368, 368]],
          3: [[136, 136], [256, 256], [376, 376]],
          4: [[144, 144], [368, 144], [144, 368], [368, 368]],
          5: [[136, 136], [376, 136], [256, 256], [136, 376], [376, 376]],
          6: [[148, 124], [364, 124], [148, 256], [364, 256], [148, 388], [364, 388]]
        };

        const pips = pipMap[value] || pipMap[6];
        pips.forEach(([px, py]) => {
          const r = value === 1 ? 66 : 45;
          ctx.beginPath();
          ctx.arc(px, py, r + 5, 0, Math.PI * 2);
          ctx.fillStyle = '#cbd5e1';
          ctx.fill();

          const pipGrad = ctx.createRadialGradient(px + r * 0.22, py + r * 0.22, r * 0.1, px, py, r);
          if (value === 1) {
            pipGrad.addColorStop(0, '#f87171');
            pipGrad.addColorStop(0.7, '#C8102E');
            pipGrad.addColorStop(1, '#720019');
          } else if (value === 6) {
            pipGrad.addColorStop(0, '#F5223E');
            pipGrad.addColorStop(0.7, '#C8102E');
            pipGrad.addColorStop(1, '#720019');
          } else {
            pipGrad.addColorStop(0, '#334155');
            pipGrad.addColorStop(0.7, '#14151C');
            pipGrad.addColorStop(1, '#090A0F');
          }
          ctx.beginPath();
          ctx.arc(px, py, r, 0, Math.PI * 2);
          ctx.fillStyle = pipGrad;
          ctx.fill();
        });

        const tex = new THREE.CanvasTexture(c);
        tex.anisotropy = 4;
        return tex;
      }

      function createAvatarFaceTexture() {
        const c = document.createElement('canvas');
        c.width = 256;
        c.height = 128;
        const ctx = c.getContext('2d');

        ctx.fillStyle = '#fde68a';
        ctx.fillRect(0, 0, 256, 128);

        ctx.fillStyle = 'rgba(244, 63, 94, 0.28)';
        ctx.beginPath();
        ctx.arc(104, 74, 10, 0, Math.PI * 2);
        ctx.arc(152, 74, 10, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#0f172a';
        ctx.beginPath();
        ctx.arc(112, 58, 7, 0, Math.PI * 2);
        ctx.arc(144, 58, 7, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(110, 55, 2.5, 0, Math.PI * 2);
        ctx.arc(142, 55, 2.5, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = '#78350f';
        ctx.lineWidth = 4;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.arc(128, 68, 12, 0.15 * Math.PI, 0.85 * Math.PI);
        ctx.stroke();

        return new THREE.CanvasTexture(c);
      }

      function createRoundedDiceGeometry(size = 1.22, radius = 0.21, segs = 12) {
        const geo = new THREE.BoxGeometry(size, size, size, segs, segs, segs);
        const pos = geo.attributes.position;
        const half = size / 2;
        const inner = half - radius;
        const v = new THREE.Vector3();
        const clamped = new THREE.Vector3();
        const dir = new THREE.Vector3();

        for (let i = 0; i < pos.count; i++) {
          v.fromBufferAttribute(pos, i);
          clamped.set(
            Math.max(-inner, Math.min(inner, v.x)),
            Math.max(-inner, Math.min(inner, v.y)),
            Math.max(-inner, Math.min(inner, v.z))
          );
          dir.subVectors(v, clamped);
          if (dir.lengthSq() > 1e-6) {
            dir.normalize().multiplyScalar(radius);
            v.addVectors(clamped, dir);
            pos.setXYZ(i, v.x, v.y, v.z);
          }
        }
        geo.computeVertexNormals();
        return geo;
      }

      function initThreeJS() {
        scene = new THREE.Scene();
        const envTex = createStudioEnvironmentTexture();
        scene.environment = envTex;

        camera = new THREE.PerspectiveCamera(38, (canvasHost.clientWidth || window.innerWidth) / (canvasHost.clientHeight || (window.innerHeight - 50)), 0.1, 200);
        renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
        renderer.setClearColor(0x000000, 0);
        renderer.setSize(canvasHost.clientWidth || window.innerWidth, canvasHost.clientHeight || (window.innerHeight - 50));
        window.__LUDO_DEBUG = {
          canvasHostW: canvasHost.clientWidth,
          canvasHostH: canvasHost.clientHeight,
          winW: window.innerWidth,
          winH: window.innerHeight,
          cameraAspect: camera.aspect,
          rendererW: renderer.domElement.width,
          rendererH: renderer.domElement.height,
          rendererDom: renderer.domElement
        };
        console.log('LUDO_INIT_DEBUG:', window.__LUDO_DEBUG);
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
        renderer.shadowMap.enabled = true;
        renderer.shadowMap.type = THREE.PCFSoftShadowMap;
        renderer.toneMapping = THREE.ACESFilmicToneMapping;
        renderer.toneMappingExposure = 1.12;
        renderer.outputEncoding = THREE.sRGBEncoding;
        canvasHost.innerHTML = '';
        canvasHost.appendChild(renderer.domElement);

        raycaster = new THREE.Raycaster();
        mouseNDC = new THREE.Vector2();

        const hemiLight = new THREE.HemisphereLight(0xfffbeb, 0x14151C, 0.72);
        scene.add(hemiLight);

        const dirLight = new THREE.DirectionalLight(0xfff7ed, 0.95);
        dirLight.position.set(11, 25, 13);
        dirLight.castShadow = true;
        dirLight.shadow.mapSize.width = 2048;
        dirLight.shadow.mapSize.height = 2048;
        dirLight.shadow.camera.near = 4;
        dirLight.shadow.camera.far = 58;
        const d = 13.5;
        dirLight.shadow.camera.left = -d;
        dirLight.shadow.camera.right = d;
        dirLight.shadow.camera.top = d;
        dirLight.shadow.camera.bottom = -d;
        dirLight.shadow.bias = -0.0005;
        scene.add(dirLight);

        const rimLight = new THREE.DirectionalLight(0xF5223E, 0.35);
        rimLight.position.set(-15, 14, -14);
        scene.add(rimLight);

        followSpotLight = new THREE.PointLight(0xfef08a, 0, 9.5, 1.8);
        followSpotLight.position.set(0, 4.2, 0);
        scene.add(followSpotLight);

        activeYardPointLight = new THREE.PointLight(0xef4444, 1.25, 8.5, 1.6);
        activeYardPointLight.position.set(0, 2.6, 0);
        scene.add(activeYardPointLight);

        woodTexture = createWoodGrainTexture();
        whiteMarbleTileTex = createMarbleTileTexture('#F7F5F1', 'rgba(15,23,42,0.22)');
        starMarbleTileTex = createMarbleTileTexture('#fefce8', 'rgba(200,16,46,0.38)', 'STAR', '#C8102E');
        avatarFaceTexture = createAvatarFaceTexture();

        PLAYER_PALETTE.forEach(p => {
          coloredTileTextures[p.id] = createMarbleTileTexture(p.color, 'rgba(255,255,255,0.32)');
          startTileTextures[p.id] = createMarbleTileTexture(p.color, 'rgba(255,255,255,0.45)', 'STAR', '#ffffff');
        });

        for (let v = 1; v <= 6; v++) {
          diceTextures.push(createDiceFaceTexture(v));
        }

        boardGroup = new THREE.Group();
        pawnsGroup = new THREE.Group();
        highlightsGroup = new THREE.Group();
        particlesGroup = new THREE.Group();
        scene.add(boardGroup);
        scene.add(pawnsGroup);
        scene.add(highlightsGroup);
        scene.add(particlesGroup);

        create3DDiceMesh();
        setupViewportInteractions();
      }

      const DICE_FACE_ORDER = [2, 5, 1, 6, 3, 4];
      const DICE_TOP_ROTATIONS = {
        1: { rx: 0,             rz: 0 },
        6: { rx: Math.PI,       rz: 0 },
        2: { rx: 0,             rz: Math.PI / 2 },
        5: { rx: 0,             rz: -Math.PI / 2 },
        3: { rx: -Math.PI / 2,  rz: 0 },
        4: { rx: Math.PI / 2,   rz: 0 }
      };

      const diceAnim = {
        active: false,
        elapsed: 0,
        duration: 0.62,
        targetVal: 6,
        onComplete: null
      };

      function create3DDiceMesh() {
        const mats = DICE_FACE_ORDER.map(val =>
          new THREE.MeshStandardMaterial({
            map: diceTextures[val - 1],
            roughness: 0.16,
            metalness: 0.08
          })
        );
        const geo = createRoundedDiceGeometry(1.22, 0.22, 12);
        diceMesh = new THREE.Mesh(geo, mats);
        diceMesh.castShadow = true;
        diceMesh.receiveShadow = true;
        diceMesh.position.set(0, 1.15, 0);
        scene.add(diceMesh);
      }

      function rebuild3DBoard() {
        while (boardGroup.children.length > 0) {
          boardGroup.remove(boardGroup.children[0]);
        }
        yardHighlightObjects = {};

        const topo = ludoState.topology;
        const armColors = topo.numArms === 4
          ? [PLAYER_PALETTE[0], PLAYER_PALETTE[1], PLAYER_PALETTE[2], PLAYER_PALETTE[3]]
          : PLAYER_PALETTE;

        if (topo.numArms === 4) {
          const frameGeo = new THREE.BoxGeometry(16.6, 0.62, 16.6);
          const frameMat = new THREE.MeshStandardMaterial({
            map: woodTexture,
            roughness: 0.36,
            metalness: 0.12
          });
          const frameMesh = new THREE.Mesh(frameGeo, frameMat);
          frameMesh.position.y = -0.34;
          frameMesh.receiveShadow = true;
          boardGroup.add(frameMesh);

          const trimGeo = new THREE.BoxGeometry(15.48, 0.64, 15.48);
          const trimMat = new THREE.MeshStandardMaterial({
            color: 0xC8102E,
            roughness: 0.22,
            metalness: 0.78
          });
          const trimMesh = new THREE.Mesh(trimGeo, trimMat);
          trimMesh.position.y = -0.32;
          boardGroup.add(trimMesh);

          const plateGeo = new THREE.BoxGeometry(15.1, 0.54, 15.1);
          const plateMat = new THREE.MeshStandardMaterial({ color: 0x090A0F, roughness: 0.65 });
          const plateMesh = new THREE.Mesh(plateGeo, plateMat);
          plateMesh.position.y = -0.26;
          plateMesh.receiveShadow = true;
          boardGroup.add(plateMesh);

          const tileGeo = new THREE.BoxGeometry(0.95, 0.18, 0.95);
          topo.mainTrack.forEach((tile, idx) => {
            const startOwner = topo.startIndices.indexOf(idx);
            const isStar = topo.starIndices.includes(idx);
            let mat;
            if (startOwner !== -1) {
              const c = armColors[startOwner];
              mat = new THREE.MeshStandardMaterial({
                map: startTileTextures[c.id],
                roughness: 0.22,
                metalness: 0.08
              });
            } else if (isStar) {
              mat = new THREE.MeshStandardMaterial({
                map: starMarbleTileTex,
                roughness: 0.22,
                metalness: 0.12
              });
            } else {
              mat = new THREE.MeshStandardMaterial({
                map: whiteMarbleTileTex,
                roughness: 0.24,
                metalness: 0.05
              });
            }
            const m = new THREE.Mesh(tileGeo, mat);
            m.position.set(tile.x, 0.09, tile.z);
            m.receiveShadow = true;
            boardGroup.add(m);
          });

          topo.homeStretches.forEach((stretch, armIdx) => {
            const col = armColors[armIdx];
            const mat = new THREE.MeshStandardMaterial({
              map: coloredTileTextures[col.id],
              roughness: 0.22,
              metalness: 0.1
            });
            stretch.forEach(pos => {
              const m = new THREE.Mesh(tileGeo, mat);
              m.position.set(pos.x, 0.11, pos.z);
              m.receiveShadow = true;
              boardGroup.add(m);
            });
          });

          topo.baseYards.forEach((yard, armIdx) => {
            const col = armColors[armIdx];
            const outerYardGeo = new THREE.BoxGeometry(5.9, 0.24, 5.9);
            const outerYardMat = new THREE.MeshStandardMaterial({
              map: coloredTileTextures[col.id],
              roughness: 0.26,
              metalness: 0.14,
              emissive: new THREE.Color(col.hex),
              emissiveIntensity: 0.04
            });
            const outerYard = new THREE.Mesh(outerYardGeo, outerYardMat);
            outerYard.position.set(yard.centerX, 0.12, yard.centerZ);
            outerYard.receiveShadow = true;
            boardGroup.add(outerYard);

            const innerYardGeo = new THREE.BoxGeometry(4.28, 0.28, 4.28);
            const innerYardMat = new THREE.MeshStandardMaterial({
              map: whiteMarbleTileTex,
              roughness: 0.25,
              emissive: new THREE.Color(col.hex),
              emissiveIntensity: 0.02
            });
            const innerYard = new THREE.Mesh(innerYardGeo, innerYardMat);
            innerYard.position.set(yard.centerX, 0.15, yard.centerZ);
            innerYard.receiveShadow = true;
            boardGroup.add(innerYard);

            const glowFrameGeo = new THREE.BoxGeometry(6.08, 0.34, 6.08);
            const glowFrameMat = new THREE.MeshStandardMaterial({
              color: col.hex,
              emissive: new THREE.Color(col.hex),
              emissiveIntensity: 0.0,
              roughness: 0.15,
              metalness: 0.4,
              transparent: true,
              opacity: 0.0
            });
            const glowFrame = new THREE.Mesh(glowFrameGeo, glowFrameMat);
            glowFrame.position.set(yard.centerX, 0.18, yard.centerZ);
            boardGroup.add(glowFrame);

            const rimRingGeo = new THREE.RingGeometry(2.75, 3.02, 4);
            const rimRingMat = new THREE.MeshBasicMaterial({
              color: 0xffffff,
              side: THREE.DoubleSide,
              transparent: true,
              opacity: 0.0
            });
            const rimRing = new THREE.Mesh(rimRingGeo, rimRingMat);
            rimRing.rotation.x = -Math.PI / 2;
            rimRing.rotation.z = Math.PI / 4;
            rimRing.position.set(yard.centerX, 0.32, yard.centerZ);
            boardGroup.add(rimRing);

            yardHighlightObjects[armIdx] = {
              outerYardMat,
              innerYardMat,
              glowFrameMat,
              rimRingMat,
              rimRing,
              centerX: yard.centerX,
              centerZ: yard.centerZ,
              colorHex: col.hex
            };

            const padRingGeo = new THREE.CylinderGeometry(0.62, 0.66, 0.12, 28);
            const padRingMat = new THREE.MeshStandardMaterial({ color: 0xC8102E, roughness: 0.25, metalness: 0.7 });
            const padTopGeo = new THREE.CylinderGeometry(0.52, 0.52, 0.15, 28);
            const padTopMat = new THREE.MeshStandardMaterial({
              map: coloredTileTextures[col.id],
              roughness: 0.22
            });
            yard.spots.forEach(sp => {
              const pr = new THREE.Mesh(padRingGeo, padRingMat);
              pr.position.set(sp.x, 0.27, sp.z);
              boardGroup.add(pr);
              const pt = new THREE.Mesh(padTopGeo, padTopMat);
              pt.position.set(sp.x, 0.28, sp.z);
              pt.receiveShadow = true;
              boardGroup.add(pt);
            });
          });

          const centerBaseGeo = new THREE.BoxGeometry(2.94, 0.22, 2.94);
          const centerBaseMat = new THREE.MeshStandardMaterial({ color: 0x14151C, roughness: 0.35 });
          const centerBase = new THREE.Mesh(centerBaseGeo, centerBaseMat);
          centerBase.position.set(0, 0.11, 0);
          boardGroup.add(centerBase);

          const triCoords = [
            [[-1.45, 1.45], [1.45, 1.45], [0, 0]],
            [[-1.45, -1.45], [-1.45, 1.45], [0, 0]],
            [[1.45, -1.45], [-1.45, -1.45], [0, 0]],
            [[1.45, 1.45], [1.45, -1.45], [0, 0]]
          ];
          triCoords.forEach((pts, armIdx) => {
            const shape = new THREE.Shape();
            shape.moveTo(pts[0][0], pts[0][1]);
            shape.lineTo(pts[1][0], pts[1][1]);
            shape.lineTo(pts[2][0], pts[2][1]);
            shape.closePath();
            const extrude = new THREE.ExtrudeGeometry(shape, { depth: 0.14, bevelEnabled: false });
            const mat = new THREE.MeshStandardMaterial({
              color: armColors[armIdx].hex,
              roughness: 0.25,
              metalness: 0.18
            });
            const mesh = new THREE.Mesh(extrude, mat);
            mesh.rotation.x = Math.PI / 2;
            mesh.position.y = 0.29;
            mesh.receiveShadow = true;
            boardGroup.add(mesh);
          });
        } else {
          // 6-PLAYER HEXAGONAL ROYAL STAR BOARD
          const baseDiscGeo = new THREE.CylinderGeometry(10.7, 11.0, 0.6, 6);
          const baseDiscMat = new THREE.MeshStandardMaterial({ map: woodTexture, roughness: 0.38, metalness: 0.15 });
          const baseDisc = new THREE.Mesh(baseDiscGeo, baseDiscMat);
          baseDisc.position.y = -0.32;
          baseDisc.receiveShadow = true;
          boardGroup.add(baseDisc);

          const trimRingGeo = new THREE.CylinderGeometry(10.25, 10.25, 0.62, 6);
          const trimRingMat = new THREE.MeshStandardMaterial({ color: 0xC8102E, roughness: 0.24, metalness: 0.72 });
          const trimRing = new THREE.Mesh(trimRingGeo, trimRingMat);
          trimRing.position.y = -0.30;
          boardGroup.add(trimRing);

          const innerHexGeo = new THREE.CylinderGeometry(9.92, 9.92, 0.54, 6);
          const innerHexMat = new THREE.MeshStandardMaterial({ color: 0x090A0F, roughness: 0.65 });
          const innerHex = new THREE.Mesh(innerHexGeo, innerHexMat);
          innerHex.position.y = -0.25;
          boardGroup.add(innerHex);

          const tileGeo = new THREE.BoxGeometry(0.85, 0.18, 0.85);
          topo.mainTrack.forEach((tile, idx) => {
            const startOwner = topo.startIndices.indexOf(idx);
            const isStar = topo.starIndices.includes(idx);
            let mat;
            if (startOwner !== -1) {
              const c = armColors[startOwner];
              mat = new THREE.MeshStandardMaterial({ map: startTileTextures[c.id], roughness: 0.22 });
            } else if (isStar) {
              mat = new THREE.MeshStandardMaterial({ map: starMarbleTileTex, roughness: 0.22 });
            } else {
              mat = new THREE.MeshStandardMaterial({ map: whiteMarbleTileTex, roughness: 0.25 });
            }
            const m = new THREE.Mesh(tileGeo, mat);
            m.position.set(tile.x, 0.09, tile.z);
            m.rotation.y = -tile.rotY;
            m.receiveShadow = true;
            boardGroup.add(m);
          });

          topo.homeStretches.forEach((stretch, armIdx) => {
            const col = armColors[armIdx];
            const mat = new THREE.MeshStandardMaterial({ map: coloredTileTextures[col.id], roughness: 0.22 });
            stretch.forEach(pos => {
              const m = new THREE.Mesh(tileGeo, mat);
              m.position.set(pos.x, 0.11, pos.z);
              m.rotation.y = -pos.rotY;
              m.receiveShadow = true;
              boardGroup.add(m);
            });
          });

          topo.baseYards.forEach((yard, armIdx) => {
            const col = armColors[armIdx];
            const yardOuterGeo = new THREE.CylinderGeometry(2.08, 2.18, 0.24, 6);
            const outerYardMat = new THREE.MeshStandardMaterial({
              map: coloredTileTextures[col.id],
              roughness: 0.26,
              emissive: new THREE.Color(col.hex),
              emissiveIntensity: 0.04
            });
            const yardOuter = new THREE.Mesh(yardOuterGeo, outerYardMat);
            yardOuter.position.set(yard.centerX, 0.12, yard.centerZ);
            yardOuter.rotation.y = -yard.rotY;
            boardGroup.add(yardOuter);

            const yardInnerGeo = new THREE.CylinderGeometry(1.66, 1.66, 0.28, 6);
            const innerYardMat = new THREE.MeshStandardMaterial({
              map: whiteMarbleTileTex,
              roughness: 0.25,
              emissive: new THREE.Color(col.hex),
              emissiveIntensity: 0.02
            });
            const yardInner = new THREE.Mesh(yardInnerGeo, innerYardMat);
            yardInner.position.set(yard.centerX, 0.15, yard.centerZ);
            yardInner.rotation.y = -yard.rotY;
            boardGroup.add(yardInner);

            const glowFrameGeo = new THREE.CylinderGeometry(2.22, 2.26, 0.34, 6);
            const glowFrameMat = new THREE.MeshStandardMaterial({
              color: col.hex,
              emissive: new THREE.Color(col.hex),
              emissiveIntensity: 0.0,
              transparent: true,
              opacity: 0.0
            });
            const glowFrame = new THREE.Mesh(glowFrameGeo, glowFrameMat);
            glowFrame.position.set(yard.centerX, 0.18, yard.centerZ);
            glowFrame.rotation.y = -yard.rotY;
            boardGroup.add(glowFrame);

            const rimRingGeo = new THREE.RingGeometry(1.9, 2.15, 6);
            const rimRingMat = new THREE.MeshBasicMaterial({
              color: 0xffffff,
              side: THREE.DoubleSide,
              transparent: true,
              opacity: 0.0
            });
            const rimRing = new THREE.Mesh(rimRingGeo, rimRingMat);
            rimRing.rotation.x = -Math.PI / 2;
            rimRing.position.set(yard.centerX, 0.33, yard.centerZ);
            boardGroup.add(rimRing);

            yardHighlightObjects[armIdx] = {
              outerYardMat,
              innerYardMat,
              glowFrameMat,
              rimRingMat,
              rimRing,
              centerX: yard.centerX,
              centerZ: yard.centerZ,
              colorHex: col.hex
            };

            const padGeo = new THREE.CylinderGeometry(0.46, 0.5, 0.14, 22);
            const padMat = new THREE.MeshStandardMaterial({ map: coloredTileTextures[col.id], roughness: 0.24 });
            yard.spots.forEach(sp => {
              const pad = new THREE.Mesh(padGeo, padMat);
              pad.position.set(sp.x, 0.27, sp.z);
              boardGroup.add(pad);
            });
          });

          const hexSanctuaryGeo = new THREE.CylinderGeometry(2.65, 2.75, 0.25, 6);
          const hexSanctuaryMat = new THREE.MeshStandardMaterial({ color: 0xC8102E, roughness: 0.26, metalness: 0.55 });
          const hexSanctuary = new THREE.Mesh(hexSanctuaryGeo, hexSanctuaryMat);
          hexSanctuary.position.set(0, 0.12, 0);
          boardGroup.add(hexSanctuary);

          topo.finishCenters.forEach((fc, armIdx) => {
            const finishPadGeo = new THREE.CylinderGeometry(0.68, 0.72, 0.12, 18);
            const finishPadMat = new THREE.MeshStandardMaterial({ color: armColors[armIdx].hex, roughness: 0.25 });
            const finishPad = new THREE.Mesh(finishPadGeo, finishPadMat);
            finishPad.position.set(fc.x, 0.27, fc.z);
            boardGroup.add(finishPad);
          });
        }

        const pedGeo = new THREE.CylinderGeometry(0.98, 1.16, 0.2, 36);
        const pedMat = new THREE.MeshStandardMaterial({ color: 0xF5223E, roughness: 0.2, metalness: 0.78 });
        const ped = new THREE.Mesh(pedGeo, pedMat);
        ped.position.set(0, 0.29, 0);
        boardGroup.add(ped);

        const crownRingGeo = new THREE.TorusGeometry(1.06, 0.05, 12, 36);
        const crownRingMat = new THREE.MeshStandardMaterial({ color: 0xfef08a, roughness: 0.18, metalness: 0.85 });
        centerCrownMesh = new THREE.Mesh(crownRingGeo, crownRingMat);
        centerCrownMesh.rotation.x = Math.PI / 2;
        centerCrownMesh.position.set(0, 0.36, 0);
        boardGroup.add(centerCrownMesh);
      }

      function createPawn3DGroup(player, pawnIndex) {
        const root = new THREE.Group();
        const bodyRig = new THREE.Group();
        root.add(bodyRig);

        const armorMat = new THREE.MeshStandardMaterial({
          color: player.palette.hex,
          roughness: 0.24,
          metalness: 0.22
        });
        const darkArmorMat = new THREE.MeshStandardMaterial({
          color: player.palette.dark,
          roughness: 0.35,
          metalness: 0.18
        });
        const goldMat = new THREE.MeshStandardMaterial({
          color: 0xfacc15,
          roughness: 0.2,
          metalness: 0.82
        });
        const skinMat = new THREE.MeshStandardMaterial({
          color: 0xfde68a,
          roughness: 0.42,
          metalness: 0.05
        });
        const faceMat = new THREE.MeshStandardMaterial({
          map: avatarFaceTexture,
          roughness: 0.38,
          metalness: 0.05
        });

        const baseShadowGeo = new THREE.CylinderGeometry(0.28, 0.31, 0.04, 20);
        const baseShadowMat = new THREE.MeshStandardMaterial({
          color: player.palette.hex,
          roughness: 0.3,
          metalness: 0.5
        });
        const baseDisc = new THREE.Mesh(baseShadowGeo, baseShadowMat);
        baseDisc.position.y = 0.02;
        root.add(baseDisc);

        const leftLegPivot = new THREE.Group();
        leftLegPivot.position.set(-0.095, 0.34, 0);
        const legGeo = new THREE.CylinderGeometry(0.062, 0.055, 0.26, 14);
        const leftLegMesh = new THREE.Mesh(legGeo, darkArmorMat);
        leftLegMesh.position.y = -0.13;
        leftLegMesh.castShadow = true;
        leftLegPivot.add(leftLegMesh);

        const bootGeo = new THREE.BoxGeometry(0.13, 0.09, 0.19);
        const leftBoot = new THREE.Mesh(bootGeo, goldMat);
        leftBoot.position.set(0, -0.26, 0.03);
        leftBoot.castShadow = true;
        leftLegPivot.add(leftBoot);
        bodyRig.add(leftLegPivot);

        const rightLegPivot = new THREE.Group();
        rightLegPivot.position.set(0.095, 0.34, 0);
        const rightLegMesh = new THREE.Mesh(legGeo, darkArmorMat);
        rightLegMesh.position.y = -0.13;
        rightLegMesh.castShadow = true;
        rightLegPivot.add(rightLegMesh);

        const rightBoot = new THREE.Mesh(bootGeo, goldMat);
        rightBoot.position.set(0, -0.26, 0.03);
        rightBoot.castShadow = true;
        rightLegPivot.add(rightBoot);
        bodyRig.add(rightLegPivot);

        const torsoGeo = new THREE.CylinderGeometry(0.16, 0.21, 0.38, 20);
        const torsoMesh = new THREE.Mesh(torsoGeo, armorMat);
        torsoMesh.position.y = 0.52;
        torsoMesh.castShadow = true;
        bodyRig.add(torsoMesh);

        const beltGeo = new THREE.CylinderGeometry(0.205, 0.212, 0.06, 20);
        const beltMesh = new THREE.Mesh(beltGeo, goldMat);
        beltMesh.position.y = 0.39;
        bodyRig.add(beltMesh);

        const collarGeo = new THREE.TorusGeometry(0.16, 0.038, 10, 22);
        const collarMesh = new THREE.Mesh(collarGeo, goldMat);
        collarMesh.rotation.x = Math.PI / 2;
        collarMesh.position.y = 0.70;
        bodyRig.add(collarMesh);

        const leftArmPivot = new THREE.Group();
        leftArmPivot.position.set(-0.21, 0.66, 0);
        const armGeo = new THREE.CylinderGeometry(0.052, 0.045, 0.27, 12);
        const leftArmMesh = new THREE.Mesh(armGeo, armorMat);
        leftArmMesh.position.y = -0.12;
        leftArmMesh.castShadow = true;
        leftArmPivot.add(leftArmMesh);
        const handGeo = new THREE.SphereGeometry(0.058, 12, 12);
        const leftHand = new THREE.Mesh(handGeo, skinMat);
        leftHand.position.y = -0.26;
        leftArmPivot.add(leftHand);
        bodyRig.add(leftArmPivot);

        const rightArmPivot = new THREE.Group();
        rightArmPivot.position.set(0.21, 0.66, 0);
        const rightArmMesh = new THREE.Mesh(armGeo, armorMat);
        rightArmMesh.position.y = -0.12;
        rightArmMesh.castShadow = true;
        rightArmPivot.add(rightArmMesh);
        const rightHand = new THREE.Mesh(handGeo, skinMat);
        rightHand.position.y = -0.26;
        rightArmPivot.add(rightHand);
        bodyRig.add(rightArmPivot);

        const headGroup = new THREE.Group();
        headGroup.position.y = 0.89;
        const headGeo = new THREE.SphereGeometry(0.195, 24, 24);
        const headMesh = new THREE.Mesh(headGeo, faceMat);
        headMesh.rotation.y = -Math.PI / 2;
        headMesh.castShadow = true;
        headGroup.add(headMesh);

        const crownBaseGeo = new THREE.CylinderGeometry(0.17, 0.145, 0.1, 16);
        const crownBase = new THREE.Mesh(crownBaseGeo, goldMat);
        crownBase.position.y = 0.17;
        crownBase.castShadow = true;
        headGroup.add(crownBase);

        const jewelGeo = new THREE.OctahedronGeometry(0.065, 0);
        const jewelMesh = new THREE.Mesh(jewelGeo, armorMat);
        jewelMesh.position.set(0, 0.24, 0.04);
        headGroup.add(jewelMesh);

        bodyRig.add(headGroup);

        const hitGeo = new THREE.CylinderGeometry(0.48, 0.48, 1.35, 12);
        const hitMat = new THREE.MeshBasicMaterial({ visible: false });
        const hitMesh = new THREE.Mesh(hitGeo, hitMat);
        hitMesh.position.y = 0.65;
        hitMesh.userData = { playerSlotId: player.slotId, pawnIndex };
        root.add(hitMesh);
        pawnMeshes.push(hitMesh);

        root.userData.rig = {
          bodyRig,
          leftLegPivot,
          rightLegPivot,
          leftArmPivot,
          rightArmPivot,
          headGroup
        };

        return root;
      }

      function setAvatarWalkPose(meshGroup, walkPhase, strideIntensity = 1.0) {
        const rig = meshGroup && meshGroup.userData ? meshGroup.userData.rig : null;
        if (!rig) return;
        const swing = Math.sin(walkPhase) * 0.85 * strideIntensity;
        rig.leftLegPivot.rotation.x = swing;
        rig.rightLegPivot.rotation.x = -swing;
        rig.leftArmPivot.rotation.x = -swing * 0.9;
        rig.rightArmPivot.rotation.x = swing * 0.9;
        rig.bodyRig.position.y = Math.abs(Math.cos(walkPhase)) * 0.06 * strideIntensity;
        rig.headGroup.rotation.z = Math.sin(walkPhase * 0.5) * 0.05 * strideIntensity;
      }

      function rebuildAllPawns3D() {
        while (pawnsGroup.children.length > 0) {
          pawnsGroup.remove(pawnsGroup.children[0]);
        }
        while (highlightsGroup.children.length > 0) {
          highlightsGroup.remove(highlightsGroup.children[0]);
        }
        pawnMeshes = [];
        highlightMeshes = [];

        ludoState.players.forEach(player => {
          for (let i = 0; i < 4; i++) {
            const meshGroup = createPawn3DGroup(player, i);
            player.pawns[i].mesh = meshGroup;
            pawnsGroup.add(meshGroup);

            const ringGeo = new THREE.RingGeometry(0.36, 0.54, 32);
            const ringMat = new THREE.MeshBasicMaterial({
              color: 0xF5223E,
              side: THREE.DoubleSide,
              transparent: true,
              opacity: 0.92
            });
            const ringMesh = new THREE.Mesh(ringGeo, ringMat);
            ringMesh.rotation.x = -Math.PI / 2;
            ringMesh.visible = false;
            highlightsGroup.add(ringMesh);
            player.pawns[i].ring = ringMesh;
            highlightMeshes.push(ringMesh);
          }
        });

        layoutAllPawnsPositions();
      }

      function layoutAllPawnsPositions() {
        const occupancy = new Map();
        ludoState.players.forEach(player => {
          for (let i = 0; i < 4; i++) {
            const pawn = player.pawns[i];
            if (pawn.isAnimating) continue;
            const loc = getPawnBoardLocation(player, i);
            if (!occupancy.has(loc.key)) occupancy.set(loc.key, []);
            occupancy.get(loc.key).push({ player, pawnIndex: i, loc });
          }
        });

        occupancy.forEach(group => {
          const count = group.length;
          group.forEach((item, idx) => {
            const { player, pawnIndex, loc } = item;
            const pawn = player.pawns[pawnIndex];
            let ox = 0, oz = 0, scale = 1.0;
            if (count > 1 && loc.type !== 'BASE' && loc.type !== 'HOME') {
              const angle = (idx * Math.PI * 2) / count + 0.35;
              const r = count === 2 ? 0.22 : 0.26;
              ox = Math.cos(angle) * r;
              oz = Math.sin(angle) * r;
              scale = count >= 3 ? 0.78 : 0.86;
            }
            pawn.targetX = loc.x + ox;
            pawn.targetZ = loc.z + oz;
            pawn.baseY = loc.type === 'BASE' ? 0.33 : (loc.type === 'HOME' ? 0.30 : 0.18);
            if (!pawn.isAnimating) {
              pawn.mesh.position.set(pawn.targetX, pawn.baseY, pawn.targetZ);
              pawn.mesh.scale.set(scale, scale, scale);
              setAvatarWalkPose(pawn.mesh, 0, 0);
            }
          });
        });
      }

      function spawnBurstParticles(x, y, z, colorHex, count = 28) {
        const geo = new THREE.BoxGeometry(0.16, 0.16, 0.16);
        for (let i = 0; i < count; i++) {
          const mat = new THREE.MeshStandardMaterial({
            color: i % 3 === 0 ? 0xF5223E : colorHex,
            roughness: 0.25
          });
          const m = new THREE.Mesh(geo, mat);
          m.position.set(x, y + 0.4, z);
          const angle = Math.random() * Math.PI * 2;
          const speed = 1.5 + Math.random() * 3.5;
          const vy = 3.0 + Math.random() * 4.5;
          particlesGroup.add(m);
          confettiList.push({
            mesh: m,
            vx: Math.cos(angle) * speed,
            vy,
            vz: Math.sin(angle) * speed,
            life: 1.0
          });
        }
      }

      const activePawnAnims = [];

      function engageFollowCameraForPawn(pawnMesh) {
        if (!ludoState.followCamEnabled || !pawnMesh) return;
        if (!camOrbit.isFollowingPawn) {
          camOrbit.isFollowingPawn = true;
          camOrbit.savedDronePhi = camOrbit.targetPhi;
          camOrbit.savedDroneTheta = camOrbit.targetTheta;
        }
        const camInd = document.getElementById('cam-mode-indicator');
        if (camInd) camInd.textContent = '🎥 Follow Cam';
        const camLbl = document.getElementById('camera-label');
        if (camLbl) camLbl.textContent = 'Follow Cam';
      }

      function returnToDroneView() {
        camOrbit.isFollowingPawn = false;
        camOrbit.targetLookX = 0;
        camOrbit.targetLookY = 0;
        camOrbit.targetLookZ = 0;
        camOrbit.targetRadius = getBaseDroneRadius();
        camOrbit.targetPhi = camOrbit.presetMode === 'top' ? 0.08 : (camOrbit.presetMode === 'low' ? 0.88 : 0.64);
        const camInd = document.getElementById('cam-mode-indicator');
        if (camInd) camInd.textContent = '🛸 Drone Cam';
        const camLbl = document.getElementById('camera-label');
        if (camLbl) {
          camLbl.textContent = camOrbit.presetMode === 'top' ? 'Top View' : (camOrbit.presetMode === 'low' ? 'Tabletop' : 'Drone 3D');
        }
      }

      function startNewMatch() {
        const count = setupConfig.playerCount;
        const numArms = count <= 4 ? 4 : 6;
        ludoState.topology = buildBoardTopology(numArms);

        const badge = document.getElementById('header-mode-badge');
        if (badge) badge.textContent = numArms === 4 ? `${count}P Classic` : `${count}P Royal Hex`;

        const armMapping = (count === 2 && numArms === 4) ? [0, 2] : [0, 1, 2, 3, 4, 5].slice(0, count);

        ludoState.players = armMapping.map((armIdx, idx) => {
          const slot = setupConfig.slots[idx] || { name: `Player ${idx+1}`, type: 'bot' };
          const pal = PLAYER_PALETTE[armIdx];
          const pawns = [0, 1, 2, 3].map(pIdx => ({
            index: pIdx,
            step: (setupConfig.quickStart && pIdx === 0) ? 0 : -1,
            mesh: null,
            ring: null,
            targetX: 0,
            targetZ: 0,
            baseY: 0.2,
            isAnimating: false
          }));
          return {
            slotId: idx,
            armIndex: armIdx,
            name: (slot.name || pal.defaultName).trim() || pal.defaultName,
            type: slot.type,
            palette: pal,
            pawns,
            finishedCount: 0,
            rank: null
          };
        });

        ludoState.turnIndex = 0;
        ludoState.phase = 'WAIT_ROLL';
        ludoState.diceValue = 6;
        ludoState.sixStreak = 0;
        ludoState.validPawnIndices = [];
        ludoState.rankings = [];
        activePawnAnims.length = 0;

        returnToDroneView();
        rebuild3DBoard();
        rebuildAllPawns3D();
        clearMoveLog();
        addMoveLog(`New ${count}-Player 3D match started!`);
        
        const vicModal = document.getElementById('victory-modal');
        if (vicModal) {
          vicModal.classList.add('hidden');
          vicModal.classList.remove('flex');
        }

        beginPlayerTurn(false);
      }

      function getCurrentPlayer() {
        return ludoState.players[ludoState.turnIndex];
      }

      function beginPlayerTurn(isBonusTurn = false) {
        const player = getCurrentPlayer();
        if (!player) return;
        if (!isBonusTurn) {
          ludoState.sixStreak = 0;
        }
        ludoState.phase = 'WAIT_ROLL';
        ludoState.validPawnIndices = [];

        returnToDroneView();

        if (ludoState.autoRotateCam) {
          const armAngle = ludoState.topology.numArms === 4
            ? (player.armIndex * Math.PI) / 2
            : (player.armIndex * Math.PI) / 3;
          camOrbit.targetTheta = -armAngle;
        }

        updateAllHUD();

        if (isBonusTurn) {
          setStatusBanner(`🎉 Bonus Roll for ${player.name}!`);
        } else {
          setStatusBanner(`${player.name}'s turn — Roll the 3D Dice (1–6)!`);
        }

        if (player.type === 'bot') {
          const delay = Math.max(220, 650 / ludoState.speedMultiplier);
          setTimeout(() => {
            if (ludoState.phase === 'WAIT_ROLL' && getCurrentPlayer()?.slotId === player.slotId) {
              triggerDiceRoll();
            }
          }, delay);
        }
      }

      function triggerDiceRoll(forcedValue = null) {
        if (ludoState.phase !== 'WAIT_ROLL') return;
        ludoState.phase = 'ROLLING';
        sfx.playRoll();

        const rolled = forcedValue || (Math.floor(Math.random() * 6) + 1);
        ludoState.diceValue = rolled;

        const dicePreview = document.getElementById('dice-face-preview');
        if (dicePreview) {
          dicePreview.classList.add('rolling-anim');
          dicePreview.textContent = '🎲';
        }
        updateAllHUD();

        diceAnim.active = true;
        diceAnim.elapsed = 0;
        diceAnim.duration = Math.max(0.24, 0.58 / ludoState.speedMultiplier);
        diceAnim.targetVal = rolled;
        diceAnim.onComplete = () => {
          if (dicePreview) {
            dicePreview.classList.remove('rolling-anim');
            dicePreview.textContent = String(rolled);
          }
          onDiceRollComplete(rolled);
        };
      }

      function onDiceRollComplete(rolled) {
        const player = getCurrentPlayer();
        if (!player) return;

        if (rolled === 6) {
          ludoState.sixStreak++;
          sfx.playSix();
        } else {
          ludoState.sixStreak = 0;
        }

        if (ludoState.sixStreak >= 3) {
          addMoveLog(`${player.name} rolled three 6s in a row! Turn forfeited.`);
          setStatusBanner(`⚠️ Three 6s in a row for ${player.name}! Passing turn...`);
          updateAllHUD();
          setTimeout(() => advanceToNextPlayer(), Math.max(450, 950 / ludoState.speedMultiplier));
          return;
        }

        const validMoves = getValidMovesForPlayer(player, rolled);
        ludoState.validPawnIndices = validMoves;

        if (validMoves.length === 0) {
          addMoveLog(`${player.name} rolled ${rolled} (no legal moves).`);
          setStatusBanner(`${player.name} rolled a ${rolled} — no movable avatars.`);
          updateAllHUD();
          setTimeout(() => advanceToNextPlayer(), Math.max(420, 900 / ludoState.speedMultiplier));
          return;
        }

        ludoState.phase = 'WAIT_MOVE';
        updateAllHUD();

        const allInBase = validMoves.every(idx => player.pawns[idx].step === -1);

        if (player.type === 'bot') {
          const chosenPawn = chooseBestBotPawn(player, validMoves, rolled);
          setStatusBanner(`🤖 ${player.name} rolled ${rolled} — walking Avatar #${chosenPawn + 1}...`);
          setTimeout(() => {
            executePawnMove(player, chosenPawn, rolled);
          }, Math.max(200, 480 / ludoState.speedMultiplier));
        } else if (validMoves.length === 1 || allInBase) {
          setStatusBanner(`${player.name} rolled ${rolled} — walking Avatar #${validMoves[0] + 1}!`);
          setTimeout(() => {
            if (ludoState.phase === 'WAIT_MOVE') {
              executePawnMove(player, validMoves[0], rolled);
            }
          }, Math.max(180, 360 / ludoState.speedMultiplier));
        } else {
          setStatusBanner(`${player.name} rolled ${rolled}! Tap a glowing 3D Avatar or #1–#4 button.`);
        }
      }

      function executePawnMove(player, pawnIndex, roll) {
        if (ludoState.phase !== 'WAIT_MOVE') return;
        if (!ludoState.validPawnIndices.includes(pawnIndex)) return;

        ludoState.phase = 'ANIMATING';
        ludoState.validPawnIndices = [];
        updateAllHUD();

        const pawn = player.pawns[pawnIndex];
        const startStep = pawn.step;
        const waypoints = [];

        if (startStep === -1) {
          waypoints.push(0);
        } else {
          for (let s = 1; s <= roll; s++) {
            waypoints.push(startStep + s);
          }
        }

        pawn.isAnimating = true;
        engageFollowCameraForPawn(pawn.mesh);

        animatePawnWaypoints(player, pawnIndex, waypoints, 0, () => {
          pawn.isAnimating = false;
          setAvatarWalkPose(pawn.mesh, 0, 0);
          const finalStep = waypoints[waypoints.length - 1];
          pawn.step = finalStep;
          handlePostMoveResolution(player, pawnIndex);
        });
      }

      function animatePawnWaypoints(player, pawnIndex, waypoints, wpIdx, onDone) {
        if (wpIdx >= waypoints.length) {
          onDone();
          return;
        }
        const pawn = player.pawns[pawnIndex];
        const nextStep = waypoints[wpIdx];
        const nextLoc = getPawnBoardLocation(player, pawnIndex, nextStep);
        const fromX = pawn.mesh.position.x;
        const fromZ = pawn.mesh.position.z;
        const fromY = pawn.mesh.position.y;
        const toY = nextLoc.type === 'HOME' ? 0.30 : 0.18;

        const dx = nextLoc.x - fromX;
        const dz = nextLoc.z - fromZ;
        if (Math.abs(dx) > 0.01 || Math.abs(dz) > 0.01) {
          pawn.mesh.rotation.y = Math.atan2(dx, dz);
        }

        sfx.playStep(wpIdx);

        activePawnAnims.push({
          mesh: pawn.mesh,
          isPrimaryWalk: true,
          stepIdx: wpIdx,
          fromX,
          fromZ,
          fromY,
          toX: nextLoc.x,
          toZ: nextLoc.z,
          toY,
          arcHeight: 0.48,
          elapsed: 0,
          duration: Math.max(0.09, 0.23 / ludoState.speedMultiplier),
          onFinish: () => {
            pawn.step = nextStep;
            animatePawnWaypoints(player, pawnIndex, waypoints, wpIdx + 1, onDone);
          }
        });
      }

      function handlePostMoveResolution(player, pawnIndex) {
        const topo = ludoState.topology;
        const pawn = player.pawns[pawnIndex];
        const loc = getPawnBoardLocation(player, pawnIndex);
        let bonusTurn = (ludoState.diceValue === 6);
        let capturedSomeone = false;

        if (pawn.step === topo.finishStep) {
          sfx.playHome();
          spawnBurstParticles(loc.x, 0.4, loc.z, player.palette.hex, 32);
          player.finishedCount = player.pawns.filter(p => p.step === topo.finishStep).length;
          addMoveLog(`👑 ${player.name}'s Avatar #${pawnIndex + 1} reached HOME! (${player.finishedCount}/4)`);
          bonusTurn = true;

          if (player.finishedCount === 4 && player.rank === null) {
            player.rank = ludoState.rankings.length + 1;
            ludoState.rankings.push(player);
            sfx.playWin();
            setStatusBanner(`🏆 ${player.name} finishes in #${player.rank} Place!`);

            const unfinished = ludoState.players.filter(p => p.rank === null);
            if (unfinished.length <= 1) {
              if (unfinished.length === 1) {
                unfinished[0].rank = ludoState.rankings.length + 1;
                ludoState.rankings.push(unfinished[0]);
              }
              layoutAllPawnsPositions();
              returnToDroneView();
              updateAllHUD();
              showVictoryModal();
              return;
            }
            layoutAllPawnsPositions();
            returnToDroneView();
            updateAllHUD();
            setTimeout(() => advanceToNextPlayer(), 700);
            return;
          }
        } else if (loc.type === 'TRACK') {
          if (!loc.isSafe) {
            const victims = [];
            ludoState.players.forEach(other => {
              if (other.slotId === player.slotId) return;
              other.pawns.forEach((op, oIdx) => {
                if (op.step >= 0 && op.step < topo.trackStepsBeforeHome) {
                  const oLoc = getPawnBoardLocation(other, oIdx);
                  if (oLoc.type === 'TRACK' && oLoc.trackIdx === loc.trackIdx) {
                    victims.push({ other, oIdx });
                  }
                }
              });
            });

            if (victims.length > 0) {
              capturedSomeone = true;
              bonusTurn = true;
              sfx.playCapture();
              spawnBurstParticles(loc.x, 0.4, loc.z, 0xef4444, 28);

              victims.forEach(({ other, oIdx }) => {
                const victimPawn = other.pawns[oIdx];
                const baseLoc = getPawnBoardLocation(other, oIdx, -1);
                victimPawn.step = -1;
                victimPawn.isAnimating = true;
                addMoveLog(`⚔️ ${player.name} captured ${other.name}'s Avatar #${oIdx + 1}!`);
                activePawnAnims.push({
                  mesh: victimPawn.mesh,
                  isPrimaryWalk: false,
                  stepIdx: 0,
                  fromX: victimPawn.mesh.position.x,
                  fromZ: victimPawn.mesh.position.z,
                  fromY: victimPawn.mesh.position.y,
                  toX: baseLoc.x,
                  toZ: baseLoc.z,
                  toY: 0.33,
                  arcHeight: 2.3,
                  elapsed: 0,
                  duration: Math.max(0.24, 0.48 / ludoState.speedMultiplier),
                  onFinish: () => {
                    victimPawn.isAnimating = false;
                    setAvatarWalkPose(victimPawn.mesh, 0, 0);
                    layoutAllPawnsPositions();
                  }
                });
              });
            } else {
              addMoveLog(`${player.name} walked Avatar #${pawnIndex + 1} (${ludoState.diceValue} steps).`);
            }
          } else {
            sfx.playSafe();
            addMoveLog(`★ ${player.name}'s Avatar #${pawnIndex + 1} is safe on a Star tile.`);
          }
        } else {
          addMoveLog(`${player.name} advanced Avatar #${pawnIndex + 1} in Home Stretch.`);
        }

        layoutAllPawnsPositions();
        returnToDroneView();
        updateAllHUD();

        const nextDelay = capturedSomeone ? 520 : 280;
        setTimeout(() => {
          if (bonusTurn && player.rank === null) {
            beginPlayerTurn(true);
          } else {
            advanceToNextPlayer();
          }
        }, nextDelay / ludoState.speedMultiplier);
      }

      function advanceToNextPlayer() {
        const total = ludoState.players.length;
        for (let step = 1; step <= total; step++) {
          const candidateIdx = (ludoState.turnIndex + step) % total;
          if (ludoState.players[candidateIdx].rank === null) {
            ludoState.turnIndex = candidateIdx;
            beginPlayerTurn(false);
            return;
          }
        }
      }

      function setupViewportInteractions() {
        const dom = renderer.domElement;

        dom.addEventListener('pointerdown', e => {
          sfx.init();
          camOrbit.isDragging = true;
          camOrbit.dragMoved = false;
          camOrbit.lastX = e.clientX;
          camOrbit.lastY = e.clientY;
        });

        const onPointerMove = e => {
          if (camOrbit.isDragging) {
            const dx = e.clientX - camOrbit.lastX;
            const dy = e.clientY - camOrbit.lastY;
            if (Math.abs(dx) > 3 || Math.abs(dy) > 3) {
              camOrbit.dragMoved = true;
            }
            camOrbit.targetTheta -= dx * 0.0075;
            camOrbit.targetPhi = Math.max(0.08, Math.min(1.08, camOrbit.targetPhi - dy * 0.0065));
            camOrbit.lastX = e.clientX;
            camOrbit.lastY = e.clientY;
            return;
          }

          const rect = dom.getBoundingClientRect();
          mouseNDC.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
          mouseNDC.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
          raycaster.setFromCamera(mouseNDC, camera);

          const player = getCurrentPlayer();
          if (player && player.type === 'human' && ludoState.phase === 'WAIT_MOVE') {
            const hits = raycaster.intersectObjects(pawnMeshes, false);
            const hit = hits.find(h =>
              h.object.userData.playerSlotId === player.slotId &&
              ludoState.validPawnIndices.includes(h.object.userData.pawnIndex)
            );
            dom.style.cursor = hit ? 'pointer' : 'grab';
          } else if (player && player.type === 'human' && ludoState.phase === 'WAIT_ROLL') {
            const diceHit = raycaster.intersectObject(diceMesh, false);
            dom.style.cursor = diceHit.length > 0 ? 'pointer' : 'grab';
          } else {
            dom.style.cursor = 'grab';
          }
        };

        const onPointerUp = e => {
          if (!camOrbit.isDragging) return;
          const wasClick = !camOrbit.dragMoved;
          camOrbit.isDragging = false;
          if (!wasClick) return;

          const rect = dom.getBoundingClientRect();
          if (e.clientX < rect.left || e.clientX > rect.right || e.clientY < rect.top || e.clientY > rect.bottom) return;

          mouseNDC.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
          mouseNDC.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
          raycaster.setFromCamera(mouseNDC, camera);

          const player = getCurrentPlayer();
          if (!player || player.type !== 'human') return;

          if (ludoState.phase === 'WAIT_ROLL') {
            const diceHit = raycaster.intersectObject(diceMesh, false);
            if (diceHit.length > 0) {
              triggerDiceRoll();
            }
          } else if (ludoState.phase === 'WAIT_MOVE') {
            const hits = raycaster.intersectObjects(pawnMeshes, false);
            for (const h of hits) {
              const { playerSlotId, pawnIndex } = h.object.userData;
              if (playerSlotId === player.slotId && ludoState.validPawnIndices.includes(pawnIndex)) {
                executePawnMove(player, pawnIndex, ludoState.diceValue);
                break;
              }
            }
          }
        };

        dom.addEventListener('touchstart', e => {
          if (e.touches.length === 2) {
            const dx = e.touches[0].clientX - e.touches[1].clientX;
            const dy = e.touches[0].clientY - e.touches[1].clientY;
            camOrbit.pinchDist = Math.hypot(dx, dy);
          }
        }, { passive: true });

        dom.addEventListener('touchmove', e => {
          if (e.touches.length === 2 && camOrbit.pinchDist > 0) {
            const dx = e.touches[0].clientX - e.touches[1].clientX;
            const dy = e.touches[0].clientY - e.touches[1].clientY;
            const dist = Math.hypot(dx, dy);
            const delta = camOrbit.pinchDist - dist;
            camOrbit.targetRadius = Math.max(9.5, Math.min(80, camOrbit.targetRadius + delta * 0.045));
            camOrbit.pinchDist = dist;
          }
        }, { passive: true });

        const onWheel = e => {
          e.preventDefault();
          camOrbit.targetRadius = Math.max(9.5, Math.min(80, camOrbit.targetRadius + e.deltaY * 0.012));
        };

        window.addEventListener('pointermove', onPointerMove);
        window.addEventListener('pointerup', onPointerUp);
        dom.addEventListener('wheel', onWheel, { passive: false });

        ludo3DInstance.removeListeners = () => {
          window.removeEventListener('pointermove', onPointerMove);
          window.removeEventListener('pointerup', onPointerUp);
          dom.removeEventListener('wheel', onWheel);
        };
      }

      function onWindowResize() {
        if (!renderer || !camera || !canvasHost) return;
        const w = canvasHost.clientWidth || window.innerWidth || 390;
        const h = canvasHost.clientHeight || (window.innerHeight - 50) || 700;
        if (w > 0 && h > 0) {
          camera.aspect = w / h;
          camera.updateProjectionMatrix();
          renderer.setSize(w, h);
          if (!camOrbit.isFollowingPawn) {
            camOrbit.targetRadius = getBaseDroneRadius();
          }
        }
      }
      window.addEventListener('resize', onWindowResize);

      let lastFrameTime = performance.now();
      function animateLoop(now) {
        animationFrameId = requestAnimationFrame(animateLoop);
        const dt = Math.min(0.05, (now - lastFrameTime) / 1000);
        lastFrameTime = now;

        // Continuous responsive geometry sync guard
        if (canvasHost && renderer && camera) {
          const w = canvasHost.clientWidth || window.innerWidth || 390;
          const h = canvasHost.clientHeight || (window.innerHeight - 50) || 700;
          if (w > 0 && h > 0) {
            const aspect = w / h;
            if (Math.abs(camera.aspect - aspect) > 0.02 || !isFinite(camera.aspect) || camera.aspect <= 0) {
              camera.aspect = aspect;
              camera.updateProjectionMatrix();
              renderer.setSize(w, h);
              if (!camOrbit.isFollowingPawn) {
                camOrbit.targetRadius = getBaseDroneRadius();
              }
            }
          }
        }

        let trackedMesh = null;
        for (let i = activePawnAnims.length - 1; i >= 0; i--) {
          const anim = activePawnAnims[i];
          anim.elapsed += dt;
          const t = Math.min(1, anim.elapsed / anim.duration);
          const x = anim.fromX + (anim.toX - anim.fromX) * t;
          const z = anim.fromZ + (anim.toZ - anim.fromZ) * t;
          const y = anim.fromY + (anim.toY - anim.fromY) * t + Math.sin(t * Math.PI) * anim.arcHeight;
          anim.mesh.position.set(x, y, z);

          const walkPhase = (anim.stepIdx + t) * Math.PI * 2;
          setAvatarWalkPose(anim.mesh, walkPhase, 1.0);

          if (anim.isPrimaryWalk) {
            trackedMesh = anim.mesh;
          }

          if (t >= 1) {
            activePawnAnims.splice(i, 1);
            if (anim.onFinish) anim.onFinish();
          }
        }

        if (trackedMesh && ludoState.followCamEnabled) {
          camOrbit.targetLookX = trackedMesh.position.x;
          camOrbit.targetLookY = trackedMesh.position.y + 0.45;
          camOrbit.targetLookZ = trackedMesh.position.z;
          camOrbit.targetRadius = 11.2;
          camOrbit.targetPhi = 0.78;
          followSpotLight.position.set(trackedMesh.position.x, trackedMesh.position.y + 3.6, trackedMesh.position.z);
          followSpotLight.intensity += (2.2 - followSpotLight.intensity) * 0.2;
        } else {
          followSpotLight.intensity += (0 - followSpotLight.intensity) * 0.15;
        }

        const lerpSpeed = camOrbit.isFollowingPawn ? 0.14 : 0.09;
        camOrbit.theta += (camOrbit.targetTheta - camOrbit.theta) * lerpSpeed;
        camOrbit.phi += (camOrbit.targetPhi - camOrbit.phi) * lerpSpeed;
        camOrbit.radius += (camOrbit.targetRadius - camOrbit.radius) * lerpSpeed;
        camOrbit.lookX += (camOrbit.targetLookX - camOrbit.lookX) * 0.16;
        camOrbit.lookY += (camOrbit.targetLookY - camOrbit.lookY) * 0.16;
        camOrbit.lookZ += (camOrbit.targetLookZ - camOrbit.lookZ) * 0.16;

        const camX = camOrbit.lookX + camOrbit.radius * Math.sin(camOrbit.phi) * Math.sin(camOrbit.theta);
        const camY = camOrbit.lookY + camOrbit.radius * Math.cos(camOrbit.phi);
        const camZ = camOrbit.lookZ + camOrbit.radius * Math.sin(camOrbit.phi) * Math.cos(camOrbit.theta);
        camera.position.set(camX, camY, camZ);
        camera.lookAt(camOrbit.lookX, camOrbit.lookY, camOrbit.lookZ);

        const curPlayer = getCurrentPlayer();
        const pulseWave = 0.5 + 0.5 * Math.sin(now * 0.0065);
        Object.keys(yardHighlightObjects).forEach(armKey => {
          const armIdx = Number(armKey);
          const yh = yardHighlightObjects[armIdx];
          const isActiveYard = curPlayer && curPlayer.armIndex === armIdx;
          if (isActiveYard) {
            yh.outerYardMat.emissiveIntensity = 0.28 + pulseWave * 0.42;
            yh.innerYardMat.emissiveIntensity = 0.12 + pulseWave * 0.22;
            yh.glowFrameMat.opacity = 0.35 + pulseWave * 0.35;
            yh.glowFrameMat.emissiveIntensity = 0.65 + pulseWave * 0.55;
            yh.rimRingMat.opacity = 0.55 + pulseWave * 0.45;
            const rScale = 1.0 + pulseWave * 0.04;
            yh.rimRing.scale.set(rScale, rScale, 1);

            activeYardPointLight.color.setHex(yh.colorHex);
            activeYardPointLight.position.set(yh.centerX, 2.8, yh.centerZ);
            activeYardPointLight.intensity = 1.1 + pulseWave * 0.9;
          } else {
            yh.outerYardMat.emissiveIntensity = 0.02;
            yh.innerYardMat.emissiveIntensity = 0.0;
            yh.glowFrameMat.opacity = 0.0;
            yh.rimRingMat.opacity = 0.0;
          }
        });

        if (diceAnim.active) {
          diceAnim.elapsed += dt;
          const p = Math.min(1, diceAnim.elapsed / diceAnim.duration);
          const jump = Math.sin(p * Math.PI) * 3.2;
          diceMesh.position.set(0, 1.08 + jump, 0);

          const targetRot = DICE_TOP_ROTATIONS[diceAnim.targetVal] || DICE_TOP_ROTATIONS[6];
          const spin = (1 - p) * Math.PI * 6;
          diceMesh.rotation.x = targetRot.rx + spin;
          diceMesh.rotation.z = targetRot.rz + spin * 0.8;
          diceMesh.rotation.y = (1 - p) * Math.PI * 4;

          if (p >= 1) {
            diceAnim.active = false;
            diceMesh.position.set(0, 0.98, 0);
            diceMesh.rotation.set(targetRot.rx, 0, targetRot.rz);
            if (diceAnim.onComplete) diceAnim.onComplete();
          }
        } else if (diceMesh && ludoState.phase === 'WAIT_ROLL') {
          diceMesh.position.y = 1.0 + Math.sin(now * 0.005) * 0.07;
        }

        if (centerCrownMesh) {
          centerCrownMesh.rotation.z = now * 0.0008;
        }

        ludoState.players.forEach(player => {
          const isTurn = curPlayer && player.slotId === curPlayer.slotId && ludoState.phase === 'WAIT_MOVE';
          for (let i = 0; i < 4; i++) {
            const pawn = player.pawns[i];
            const canMove = isTurn && ludoState.validPawnIndices.includes(i);
            if (pawn.ring) {
              pawn.ring.visible = canMove;
              if (canMove) {
                pawn.ring.position.set(pawn.mesh.position.x, pawn.baseY + 0.02, pawn.mesh.position.z);
                const s = 1 + Math.sin(now * 0.009) * 0.16;
                pawn.ring.scale.set(s, s, 1);
              }
            }
            if (!pawn.isAnimating && pawn.mesh) {
              if (canMove) {
                pawn.mesh.position.y = pawn.baseY + Math.abs(Math.sin(now * 0.007)) * 0.28;
                setAvatarWalkPose(pawn.mesh, now * 0.012, 0.55);
              } else {
                pawn.mesh.position.y += (pawn.baseY - pawn.mesh.position.y) * 0.25;
                setAvatarWalkPose(pawn.mesh, now * 0.003 + i, 0.08);
              }
            }
          }
        });

        for (let i = confettiList.length - 1; i >= 0; i--) {
          const c = confettiList[i];
          c.life -= dt * 1.1;
          if (c.life <= 0) {
            particlesGroup.remove(c.mesh);
            confettiList.splice(i, 1);
            continue;
          }
          c.vy -= 9.8 * dt;
          c.mesh.position.x += c.vx * dt;
          c.mesh.position.y = Math.max(0.15, c.mesh.position.y + c.vy * dt);
          c.mesh.position.z += c.vz * dt;
          c.mesh.rotation.x += 6 * dt;
          c.mesh.rotation.y += 5 * dt;
          c.mesh.scale.setScalar(c.life);
        }

        try {
          renderer.render(scene, camera);
          if (!window.__LUDO_RENDER_OK) {
            window.__LUDO_RENDER_OK = true;
            console.log('LUDO_FIRST_RENDER_OK:', {
              camPos: camera.position,
              camRot: camera.rotation,
              camNear: camera.near,
              camFar: camera.far,
              camAspect: camera.aspect,
              sceneChildren: scene.children.length,
              boardChildren: boardGroup ? boardGroup.children.length : 0,
              pawnsChildren: pawnsGroup ? pawnsGroup.children.length : 0
            });
          }
        } catch (err) {
          console.error('LUDO_RENDER_ERROR:', err);
        }
      }

      function setStatusBanner(text) {
        const el = document.getElementById('status-banner');
        if (el) el.textContent = text;
      }

      function addMoveLog(msg) {
        const box = document.getElementById('move-log');
        if (!box) return;
        const item = document.createElement('div');
        item.className = 'border-l-2 border-ruby-vivid pl-1.5 py-0.5 leading-snug';
        item.textContent = msg;
        box.prepend(item);
        while (box.children.length > 25) {
          box.removeChild(box.lastChild);
        }
      }

      function clearMoveLog() {
        const box = document.getElementById('move-log');
        if (box) box.innerHTML = '';
      }

      function formatPawnLocationLabel(player, pawnIdx) {
        const step = player.pawns[pawnIdx].step;
        const topo = ludoState.topology;
        if (step === -1) return 'Yard';
        if (step >= topo.finishStep) return 'Home ★';
        if (step >= topo.trackStepsBeforeHome) return `Goal -${topo.finishStep - step}`;
        return `Step ${step + 1}`;
      }

      function updateAllHUD() {
        const curPlayer = getCurrentPlayer();
        if (!curPlayer) return;

        const rosterEl = document.getElementById('player-roster');
        if (rosterEl) {
          rosterEl.innerHTML = '';
          ludoState.players.forEach(p => {
            const isCurrent = p.slotId === curPlayer.slotId;
            const card = document.createElement('div');
            card.className = `glass-pill rounded-2xl px-2 py-1.5 sm:px-2.5 sm:py-2 flex items-center justify-between gap-1.5 pointer-events-auto transition-all duration-300 ${
              isCurrent ? 'scale-[1.03]' : 'opacity-65'
            }`;
            if (isCurrent) {
              card.style.borderColor = p.palette.color;
              card.style.boxShadow = `0 0 18px -2px ${p.palette.color}, inset 0 0 12px -4px ${p.palette.color}`;
              card.style.background = `linear-gradient(135deg, ${p.palette.dark}cc 0%, rgba(20, 21, 28, 0.95) 100%)`;
            }

            const homeDots = [0, 1, 2, 3].map(idx => {
              const st = p.pawns[idx].step;
              const done = st >= ludoState.topology.finishStep;
              const out = st >= 0 && !done;
              return `<span class="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full inline-block ${
                done ? 'bg-ruby ring-1 ring-white' : (out ? 'bg-green-400' : 'bg-surface-border')
              }"></span>`;
            }).join('');

            card.innerHTML = `
              <div class="flex items-center gap-1.5 min-w-0">
                <span class="w-5 h-5 sm:w-6 sm:h-6 rounded-lg flex items-center justify-center font-black text-[10px] sm:text-[11px] text-white shrink-0 shadow border border-white/30" style="background:${p.palette.color}">
                  ${p.type === 'bot' ? '🤖' : p.palette.badge}
                </span>
                <div class="truncate">
                  <div class="text-[10px] sm:text-xs font-extrabold text-white truncate flex items-center gap-1">
                    <span class="truncate">${p.name}</span>
                    ${p.rank ? `<span class="text-[9px] text-ruby-vivid font-black">#${p.rank}</span>` : ''}
                  </div>
                  <div class="flex items-center gap-0.5 mt-0.5">${homeDots}</div>
                </div>
              </div>
              <span class="hidden sm:inline-block text-[10px] font-bold px-1.5 py-0.5 rounded bg-surface text-muted shrink-0">${p.finishedCount}/4</span>
            `;
            rosterEl.appendChild(card);
          });
        }

        const dockCard = document.getElementById('bottom-dock-card');
        if (dockCard) {
          dockCard.style.borderColor = curPlayer.palette.color;
          dockCard.style.boxShadow = `0 10px 30px -6px rgba(0,0,0,0.7), 0 0 22px -4px ${curPlayer.palette.color}`;
        }

        const dot = document.getElementById('turn-color-dot');
        if (dot) {
          dot.style.background = curPlayer.palette.color;
          dot.style.boxShadow = `0 0 14px ${curPlayer.palette.color}`;
          dot.textContent = curPlayer.type === 'bot' ? '🤖' : `P${curPlayer.slotId + 1}`;
        }

        const pName = document.getElementById('turn-player-name');
        if (pName) pName.textContent = curPlayer.name;

        const badge = document.getElementById('turn-player-badge');
        if (badge) {
          badge.textContent = curPlayer.type === 'bot' ? 'Robot AI' : 'Your Turn';
          badge.className = `text-[9px] sm:text-[10px] font-bold uppercase px-1.5 py-0.5 rounded shrink-0 ${
            curPlayer.type === 'bot' ? 'bg-surface-secondary text-muted border border-surface-border' : 'bg-ruby/20 text-ruby-vivid border border-ruby/30'
          }`;
        }

        const sub = document.getElementById('turn-substatus');
        if (sub) {
          if (curPlayer.type === 'bot') {
            sub.textContent = ludoState.phase === 'ROLLING' ? 'Robot is rolling 3D die...' : 'Robot AI moving avatar...';
          } else if (ludoState.phase === 'WAIT_ROLL') {
            sub.textContent = 'Tap ROLL or tap the 3D Die!';
          } else if (ludoState.phase === 'WAIT_MOVE') {
            sub.textContent = `Rolled ${ludoState.diceValue} — Pick an Avatar below`;
          } else {
            sub.textContent = 'Camera following walking avatar...';
          }
        }

        for (let s = 1; s <= 3; s++) {
          const pip = document.getElementById(`six-pip-${s}`);
          if (pip) {
            pip.className = `w-1.5 h-1.5 rounded-full ${
              ludoState.sixStreak >= s ? 'bg-ruby shadow-ruby-sm' : 'bg-surface-border'
            }`;
          }
        }

        for (let i = 0; i < 4; i++) {
          const btn = document.getElementById(`pawn-btn-${i}`);
          const stat = document.getElementById(`pawn-stat-${i}`);
          if (stat) stat.textContent = formatPawnLocationLabel(curPlayer, i);
          const canSelect = curPlayer.type === 'human' &&
            ludoState.phase === 'WAIT_MOVE' &&
            ludoState.validPawnIndices.includes(i);
          if (btn) {
            btn.disabled = !canSelect;
            if (canSelect) {
              btn.className = 'pawn-select-btn py-1 sm:py-1.5 px-1 sm:px-2 rounded-lg sm:rounded-xl text-[10px] sm:text-[11px] font-extrabold bg-ruby text-white border border-white shadow-ruby active-turn-glow transition flex items-center justify-between cursor-pointer';
            } else {
              btn.className = 'pawn-select-btn py-1 sm:py-1.5 px-1 sm:px-2 rounded-lg sm:rounded-xl text-[10px] sm:text-[11px] font-bold bg-surface-secondary text-muted border border-surface-border transition disabled:opacity-45 disabled:cursor-not-allowed flex items-center justify-between';
            }
          }
        }

        const rollBtn = document.getElementById('btn-roll-dice');
        if (rollBtn) {
          const canRoll = curPlayer.type === 'human' && ludoState.phase === 'WAIT_ROLL';
          rollBtn.disabled = !canRoll;
          if (canRoll) {
            rollBtn.classList.add('active-turn-glow');
          } else {
            rollBtn.classList.remove('active-turn-glow');
          }
        }
      }

      function showVictoryModal() {
        ludoState.phase = 'GAME_OVER';
        const modal = document.getElementById('victory-modal');
        const list = document.getElementById('victory-standings');
        const winner = ludoState.rankings[0] || ludoState.players[0];

        if (document.getElementById('victory-title')) {
          document.getElementById('victory-title').textContent = `${winner.name} Wins!`;
        }
        if (list) {
          list.innerHTML = '';
          ludoState.rankings.forEach((p, idx) => {
            const row = document.createElement('div');
            row.className = 'flex items-center justify-between px-3 py-2 rounded-xl bg-surface border border-surface-border';
            const medal = idx === 0 ? '🥇' : (idx === 1 ? '🥈' : (idx === 2 ? '🥉' : `#${idx + 1}`));
            row.innerHTML = `
              <div class="flex items-center gap-2.5">
                <span class="text-base font-black">${medal}</span>
                <span class="w-4 h-4 rounded-full inline-block" style="background:${p.palette.color}"></span>
                <span class="text-xs sm:text-sm font-bold text-white">${p.name}</span>
                <span class="text-[10px] uppercase px-1.5 py-0.5 rounded bg-surface-secondary text-muted">${p.type === 'bot' ? 'Robot' : 'Human'}</span>
              </div>
              <span class="text-xs font-extrabold text-ruby-vivid">${p.finishedCount}/4 Home</span>
            `;
            list.appendChild(row);
          });
        }

        if (modal) {
          modal.classList.remove('hidden');
          modal.classList.add('flex');
        }
      }

      function renderSetupModalState() {
        document.querySelectorAll('.count-btn').forEach(btn => {
          const c = Number(btn.getAttribute('data-count'));
          if (c === setupConfig.playerCount) {
            btn.className = 'count-btn py-2 rounded-xl text-xs font-extrabold bg-ruby text-white border border-ruby-vivid shadow transition';
          } else {
            btn.className = 'count-btn py-2 rounded-xl text-xs font-extrabold bg-surface-secondary text-muted border border-surface-border hover:bg-surface-elevated transition';
          }
        });

        const hint = document.getElementById('board-type-hint');
        if (hint) {
          hint.textContent = setupConfig.playerCount <= 4
            ? 'Classic 4-Corner 3D Board (52 Track Tiles)'
            : 'Royal 6-Wing Hexagonal 3D Board (78 Track Tiles)';
        }

        const list = document.getElementById('setup-players-list');
        if (!list) return;
        list.innerHTML = '';
        const count = setupConfig.playerCount;
        const armMapping = (count === 2) ? [0, 2] : [0, 1, 2, 3, 4, 5].slice(0, count);

        armMapping.forEach((armIdx, idx) => {
          const pal = PLAYER_PALETTE[armIdx];
          const slot = setupConfig.slots[idx] || { name: `Player ${idx+1}`, type: 'bot' };
          const row = document.createElement('div');
          row.className = 'flex items-center justify-between gap-2 bg-surface px-3 py-2 rounded-2xl border border-surface-border';
          row.innerHTML = `
            <div class="flex items-center gap-2 flex-1 min-w-0">
              <span class="w-7 h-7 rounded-xl flex items-center justify-center font-black text-xs text-white shrink-0 shadow" style="background:${pal.color}">
                P${idx + 1}
              </span>
              <input type="text" data-slot-name="${idx}" value="${slot.name}" maxlength="18"
                class="bg-surface-secondary text-white text-xs font-bold px-2.5 py-1.5 rounded-xl border border-surface-border focus:outline-none focus:border-ruby-vivid w-full" />
            </div>
            <div class="flex items-center gap-1 bg-surface-secondary p-1 rounded-xl shrink-0 border border-surface-border">
              <button type="button" data-slot-type="${idx}" data-type="human"
                class="px-2 py-1 rounded-lg text-[11px] font-extrabold transition ${
                  slot.type === 'human' ? 'bg-ruby text-white shadow' : 'text-muted hover:text-white'
                }">
                👤 Human
              </button>
              <button type="button" data-slot-type="${idx}" data-type="bot"
                class="px-2 py-1 rounded-lg text-[11px] font-extrabold transition ${
                  slot.type === 'bot' ? 'bg-surface-elevated text-white border border-surface-border shadow' : 'text-muted hover:text-white'
                }">
                🤖 Robot
              </button>
            </div>
          `;
          list.appendChild(row);
        });

        list.querySelectorAll('input[data-slot-name]').forEach(inp => {
          inp.addEventListener('input', e => {
            const i = Number(e.target.getAttribute('data-slot-name'));
            setupConfig.slots[i].name = e.target.value;
          });
        });

        list.querySelectorAll('button[data-slot-type]').forEach(btn => {
          btn.addEventListener('click', () => {
            const i = Number(btn.getAttribute('data-slot-type'));
            const t = btn.getAttribute('data-type');
            setupConfig.slots[i].type = t;
            renderSetupModalState();
          });
        });
      }

      function applySetupPreset(preset) {
        if (preset === '1v1-bot') {
          setupConfig.playerCount = 2;
          setupConfig.slots[0] = { name: `${state.currentUser.name} (You)`, type: 'human' };
          setupConfig.slots[1] = { name: 'Robo-Gold', type: 'bot' };
        } else if (preset === '4p-bots') {
          setupConfig.playerCount = 4;
          setupConfig.slots[0] = { name: `${state.currentUser.name} (You)`, type: 'human' };
          setupConfig.slots[1] = { name: 'Emerald Bot', type: 'bot' };
          setupConfig.slots[2] = { name: 'Sunburst Bot', type: 'bot' };
          setupConfig.slots[3] = { name: 'Sapphire Bot', type: 'bot' };
        } else if (preset === '4p-local') {
          setupConfig.playerCount = 4;
          setupConfig.slots[0] = { name: 'Player 1', type: 'human' };
          setupConfig.slots[1] = { name: 'Player 2', type: 'human' };
          setupConfig.slots[2] = { name: 'Player 3', type: 'human' };
          setupConfig.slots[3] = { name: 'Player 4', type: 'human' };
        } else if (preset === '6p-royal') {
          setupConfig.playerCount = 6;
          setupConfig.slots[0] = { name: `${state.currentUser.name} (You)`, type: 'human' };
          setupConfig.slots[1] = { name: 'Emerald Bot', type: 'bot' };
          setupConfig.slots[2] = { name: 'Gold Bot', type: 'bot' };
          setupConfig.slots[3] = { name: 'Sapphire Bot', type: 'bot' };
          setupConfig.slots[4] = { name: 'Purple Bot', type: 'bot' };
          setupConfig.slots[5] = { name: 'Orange Bot', type: 'bot' };
        }
        renderSetupModalState();
      }

      function bindUIEvents() {
        const rollBtn = document.getElementById('btn-roll-dice');
        if (rollBtn) {
          rollBtn.addEventListener('click', () => {
            sfx.init();
            triggerDiceRoll();
          });
        }

        const onKeyDown = e => {
          const setupModal = document.getElementById('setup-modal');
          if (setupModal && !setupModal.classList.contains('hidden')) return;
          const player = getCurrentPlayer();
          if (!player || player.type !== 'human') return;
          if ((e.code === 'Space' || e.code === 'Enter') && ludoState.phase === 'WAIT_ROLL') {
            e.preventDefault();
            triggerDiceRoll();
          } else if (ludoState.phase === 'WAIT_MOVE' && ['Digit1', 'Digit2', 'Digit3', 'Digit4'].includes(e.code)) {
            const idx = Number(e.code.replace('Digit', '')) - 1;
            if (ludoState.validPawnIndices.includes(idx)) {
              executePawnMove(player, idx, ludoState.diceValue);
            }
          }
        };
        window.addEventListener('keydown', onKeyDown);

        document.querySelectorAll('.pawn-select-btn').forEach(btn => {
          btn.addEventListener('click', () => {
            const idx = Number(btn.getAttribute('data-pawn'));
            const player = getCurrentPlayer();
            if (player && player.type === 'human' && ludoState.phase === 'WAIT_MOVE') {
              executePawnMove(player, idx, ludoState.diceValue);
            }
          });
        });

        const camViewBtn = document.getElementById('btn-camera-view');
        if (camViewBtn) {
          camViewBtn.addEventListener('click', () => {
            const label = document.getElementById('camera-label');
            if (camOrbit.presetMode === 'iso') {
              camOrbit.presetMode = 'top';
              camOrbit.targetPhi = 0.08;
              if (label) label.textContent = 'Top View';
            } else if (camOrbit.presetMode === 'top') {
              camOrbit.presetMode = 'low';
              camOrbit.targetPhi = 0.88;
              if (label) label.textContent = 'Tabletop';
            } else {
              camOrbit.presetMode = 'iso';
              camOrbit.targetPhi = 0.64;
              if (label) label.textContent = 'Drone 3D';
            }
          });
        }

        const isoBtn = document.getElementById('cam-preset-iso');
        if (isoBtn) {
          isoBtn.addEventListener('click', () => {
            camOrbit.presetMode = 'iso';
            camOrbit.targetPhi = 0.64;
            const l = document.getElementById('camera-label');
            if (l) l.textContent = 'Drone 3D';
          });
        }

        const topBtn = document.getElementById('cam-preset-top');
        if (topBtn) {
          topBtn.addEventListener('click', () => {
            camOrbit.presetMode = 'top';
            camOrbit.targetPhi = 0.08;
            const l = document.getElementById('camera-label');
            if (l) l.textContent = 'Top View';
          });
        }

        const resetCamBtn = document.getElementById('btn-reset-cam');
        if (resetCamBtn) {
          resetCamBtn.addEventListener('click', () => {
            camOrbit.targetTheta = 0;
            camOrbit.targetPhi = 0.64;
            returnToDroneView();
          });
        }

        const autoRotChk = document.getElementById('chk-auto-rotate');
        if (autoRotChk) {
          autoRotChk.addEventListener('change', e => {
            ludoState.autoRotateCam = e.target.checked;
          });
        }

        const chkFollow = document.getElementById('chk-follow-cam');
        if (chkFollow) {
          chkFollow.addEventListener('change', e => {
            ludoState.followCamEnabled = e.target.checked;
            if (!ludoState.followCamEnabled) returnToDroneView();
          });
        }

        const speedBtn = document.getElementById('btn-speed');
        if (speedBtn) {
          speedBtn.addEventListener('click', e => {
            ludoState.speedMultiplier = ludoState.speedMultiplier === 1 ? 2 : (ludoState.speedMultiplier === 2 ? 3 : 1);
            e.currentTarget.textContent = `${ludoState.speedMultiplier}x`;
          });
        }

        const soundBtn = document.getElementById('btn-sound');
        if (soundBtn) {
          soundBtn.addEventListener('click', () => {
            sfx.enabled = !sfx.enabled;
            const on = document.getElementById('icon-sound-on');
            const off = document.getElementById('icon-sound-off');
            if (on) on.classList.toggle('hidden', !sfx.enabled);
            if (off) off.classList.toggle('hidden', sfx.enabled);
          });
        }

        const setupModal = document.getElementById('setup-modal');
        const closeSetup = () => {
          if (setupModal) {
            setupModal.classList.add('hidden');
            setupModal.classList.remove('flex');
          }
        };

        const openSetupBtn = document.getElementById('btn-open-setup');
        if (openSetupBtn) {
          openSetupBtn.addEventListener('click', () => {
            renderSetupModalState();
            if (setupModal) {
              setupModal.classList.remove('hidden');
              setupModal.classList.add('flex');
            }
          });
        }

        const closeSetupBtn = document.getElementById('btn-close-setup');
        if (closeSetupBtn) closeSetupBtn.addEventListener('click', closeSetup);
        const cancelSetupBtn = document.getElementById('btn-cancel-setup');
        if (cancelSetupBtn) cancelSetupBtn.addEventListener('click', closeSetup);

        document.querySelectorAll('.preset-btn').forEach(btn => {
          btn.addEventListener('click', () => applySetupPreset(btn.getAttribute('data-preset')));
        });
        document.querySelectorAll('.count-btn').forEach(btn => {
          btn.addEventListener('click', () => {
            setupConfig.playerCount = Number(btn.getAttribute('data-count'));
            renderSetupModalState();
          });
        });

        const startMatchBtn = document.getElementById('btn-start-match');
        if (startMatchBtn) {
          startMatchBtn.addEventListener('click', () => {
            sfx.init();
            setupConfig.quickStart = document.getElementById('opt-quick-start').checked;
            setupConfig.safeStars = document.getElementById('opt-safe-stars').checked;
            closeSetup();
            startNewMatch();
          });
        }

        const rulesModal = document.getElementById('rules-modal');
        const closeRules = () => {
          if (rulesModal) {
            rulesModal.classList.add('hidden');
            rulesModal.classList.remove('flex');
          }
        };
        const rulesBtn = document.getElementById('btn-rules');
        if (rulesBtn) {
          rulesBtn.addEventListener('click', () => {
            if (rulesModal) {
              rulesModal.classList.remove('hidden');
              rulesModal.classList.add('flex');
            }
          });
        }
        const closeRulesBtn = document.getElementById('btn-close-rules');
        if (closeRulesBtn) closeRulesBtn.addEventListener('click', closeRules);
        const gotItRulesBtn = document.getElementById('btn-got-it-rules');
        if (gotItRulesBtn) gotItRulesBtn.addEventListener('click', closeRules);

        const rematchBtn = document.getElementById('btn-victory-rematch');
        if (rematchBtn) {
          rematchBtn.addEventListener('click', () => {
            startNewMatch();
          });
        }

        ludo3DInstance.cleanupKeydown = () => {
          window.removeEventListener('keydown', onKeyDown);
          window.removeEventListener('resize', onWindowResize);
        };
      }

      ludo3DInstance = {
        cleanup: () => {
          if (animationFrameId) cancelAnimationFrame(animationFrameId);
          if (ludo3DInstance.removeListeners) ludo3DInstance.removeListeners();
          if (ludo3DInstance.cleanupKeydown) ludo3DInstance.cleanupKeydown();
          if (renderer && renderer.domElement && renderer.domElement.parentNode) {
            renderer.domElement.parentNode.removeChild(renderer.domElement);
          }
        }
      };

      initThreeJS();
      bindUIEvents();
      renderSetupModalState();
      startNewMatch();
      requestAnimationFrame(animateLoop);
      lucide.createIcons();
    }
