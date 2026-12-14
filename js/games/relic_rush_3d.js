/**
 * Jahuriya 3D Cyber Runner 2088 (Relic Rush 3D Temple Runner & Rival Race Three.js Engine)
 * Complete 2-Player Multiplayer & AI Race Edition
 */
function renderRelicRush3DFullscreen(container, mode, context = {}) {
  // 1. Check Three.js availability
  if (typeof THREE === 'undefined') {
    container.innerHTML = `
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
    `;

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
  container.classList.add("bg-slate-950");
  container.style.backgroundColor = "#020617";
  container.innerHTML = `
    <div class="relative w-full h-full min-h-[100dvh] flex flex-col overflow-hidden select-none bg-slate-950 text-amber-50" id="relicrush-root">
      ${"<!-- Main 3D Viewport Area -->\n    <div id=\"canvas-container\" class=\"flex-1 relative\">\n        \n        <!-- Crash / Shield Flash Overlay -->\n        <div id=\"flash-overlay\" class=\"absolute inset-0 bg-red-600 opacity-0 z-10\"></div>\n\n        <!-- Floating Combat Popups Container -->\n        <div id=\"combat-text-layer\" class=\"absolute inset-0 pointer-events-none overflow-hidden z-25\"></div>\n\n        <!-- Top HUD Bar: P1 vs P2 Race Telemetry & 15s Camera Perspective Widget -->\n        <div class=\"absolute top-0 left-0 right-0 p-2 sm:p-3.5 flex flex-col gap-2 pointer-events-none z-20\">\n            <div class=\"flex flex-wrap justify-between items-start gap-2 w-full\">\n                \n                <!-- Left: Player 1 (Golden Explorer) Card -->\n                <div class=\"flex flex-col gap-1.5\">\n                    \n  <div class=\"flex items-center gap-1.5\">\n    <button id=\"btn-exit-relicrush\" class=\"p-2 sm:p-2.5 rounded-2xl bg-slate-900/90 hover:bg-slate-800 text-slate-300 hover:text-amber-300 border border-amber-500/40 shadow-xl pointer-events-auto transition active:scale-95 flex items-center justify-center shrink-0\" title=\"Exit to Games Arena\">\n      <i class=\"fa-solid fa-arrow-left text-xs sm:text-sm\"></i>\n    </button>\n    <div class=\"flex items-center gap-2.5 sm:gap-3.5 bg-slate-900/90 backdrop-blur-md border-2 border-amber-500/60 px-3 py-1.5 rounded-2xl shadow-xl\">\n\n                        <div class=\"w-8 h-8 rounded-xl bg-gradient-to-br from-amber-400 to-orange-600 flex items-center justify-center text-slate-950 font-black text-xs shadow\">\n                            P1\n                        </div>\n                        <div>\n                            <div class=\"flex items-center gap-2\">\n                                <span class=\"text-[10px] uppercase tracking-wider text-amber-300 font-extrabold\">Golden Explorer</span>\n                                <span id=\"p1-hearts\" class=\"text-rose-400 text-xs tracking-tighter\">❤️❤️❤️</span>\n                            </div>\n                            <div class=\"flex items-baseline gap-2.5\">\n                                <span id=\"hud-score\" class=\"text-lg sm:text-2xl font-black text-white tabular-nums\">0000m</span>\n                                <span class=\"text-xs text-amber-300 font-bold\"><i class=\"fa-solid fa-coins mr-0.5\"></i><span id=\"hud-coins\">0</span></span>\n                                <span class=\"text-xs text-rose-300 font-bold\"><i class=\"fa-solid fa-skull mr-0.5\"></i><span id=\"hud-kills\">0</span></span>\n                            </div>\n                        </div>\n                    </div>\n\n                    <!-- Active Biome & P1 Powerup Badges -->\n                    <div class=\"flex items-center gap-1.5 flex-wrap\">\n                        <div id=\"biome-badge\" class=\"inline-flex items-center gap-1.5 bg-slate-900/85 border border-amber-400/35 px-2.5 py-0.5 rounded-full text-[10px] font-bold text-amber-200 shadow\">\n                            <i id=\"biome-icon\" class=\"fa-solid fa-sun text-amber-400\"></i>\n                            <span id=\"biome-name\">Golden Twilight</span>\n                        </div>\n                        <div id=\"hud-shield\" class=\"hidden items-center gap-1 bg-cyan-950/90 border border-cyan-400 px-2 py-0.5 rounded-full text-[10px] font-extrabold text-cyan-200\">\n                            <i class=\"fa-solid fa-shield-halved text-cyan-400 animate-pulse\"></i> SHIELD\n                        </div>\n                        <div id=\"hud-magnet\" class=\"hidden items-center gap-1 bg-purple-950/90 border border-purple-400 px-2 py-0.5 rounded-full text-[10px] font-extrabold text-purple-200\">\n                            <i class=\"fa-solid fa-magnet text-purple-400\"></i> <span id=\"hud-magnet-time\">8.0s</span>\n                        </div>\n                    </div>\n                </div>\n\n                <!-- Center: Live Head-to-Head Lead Tracker & 15s Camera Cycle Widget -->\n                <div class=\"flex flex-col items-center gap-1.5 mx-auto pointer-events-auto\">\n                    <!-- Race Lead Pill & Mini Progress Track -->\n                    <div class=\"bg-slate-900/90 backdrop-blur-md border border-slate-700 px-3.5 py-1.5 rounded-2xl shadow-xl flex flex-col items-center min-w-[210px] sm:min-w-[260px]\">\n                        <div class=\"flex items-center justify-between w-full text-[10px] font-black uppercase tracking-wider mb-1\">\n                            <span id=\"race-lead-badge\" class=\"text-amber-300\">🏁 P1 LEADING (+0.0m)</span>\n                            <span id=\"hud-speed\" class=\"text-emerald-400\">1.0x PACE</span>\n                        </div>\n                        <!-- Relative Position Bar -->\n                        <div class=\"w-full h-2.5 bg-slate-800 rounded-full relative overflow-hidden border border-slate-700\">\n                            <div class=\"absolute inset-y-0 left-1/2 w-[2px] bg-slate-500/60\"></div>\n                            <!-- P2 Marker -->\n                            <div id=\"race-bar-p2\" class=\"absolute top-0.5 w-3.5 h-1.5 rounded-full bg-rose-500 transition-all duration-150\" style=\"left: 48%;\"></div>\n                            <!-- P1 Marker -->\n                            <div id=\"race-bar-p1\" class=\"absolute top-0.5 w-3.5 h-1.5 rounded-full bg-amber-400 shadow-[0_0_8px_#fbbf24] transition-all duration-150\" style=\"left: 52%;\"></div>\n                        </div>\n                    </div>\n\n                    <!-- 15-Second Dynamic Camera Perspective Widget -->\n                    <div class=\"flex items-center gap-2 bg-slate-900/90 backdrop-blur-md border border-cyan-500/45 px-3 py-1 rounded-full shadow-lg\">\n                        <i class=\"fa-solid fa-video text-cyan-400 text-xs animate-pulse\"></i>\n                        <span id=\"cam-angle-label\" class=\"text-[10px] sm:text-xs font-extrabold text-cyan-200 tracking-wide\">CAM: CENTER CHASE</span>\n                        <div class=\"w-12 h-1.5 bg-slate-800 rounded-full overflow-hidden\">\n                            <div id=\"cam-timer-bar\" class=\"h-full bg-cyan-400 transition-all duration-100\" style=\"width: 100%;\"></div>\n                        </div>\n                        <span id=\"cam-timer-text\" class=\"text-[10px] font-black text-amber-300 tabular-nums\">15s</span>\n                        <button id=\"btn-switch-cam\" title=\"Switch Camera Perspective Now (Key: C)\" class=\"bg-cyan-500/20 hover:bg-cyan-500/35 border border-cyan-400/50 text-cyan-200 text-[10px] font-black px-2 py-0.5 rounded-full transition active:scale-95\">\n                            NEXT [C]\n                        </button>\n                        <button id=\"btn-lock-cam\" title=\"Toggle 15s Auto Camera Cycle\" class=\"text-slate-300 hover:text-amber-300 text-xs px-1 transition\">\n                            <i id=\"icon-cam-lock\" class=\"fa-solid fa-rotate\"></i>\n                        </button>\n                    </div>\n                </div>\n\n                <!-- Right: Player 2 / AI Rival Card & Utility Controls -->\n                <div class=\"flex items-center gap-2 pointer-events-auto\">\n                    <div class=\"flex items-center gap-2.5 sm:gap-3 bg-slate-900/90 backdrop-blur-md border-2 border-rose-500/60 px-3 py-1.5 rounded-2xl shadow-xl\">\n                        <div class=\"text-right\">\n                            <div class=\"flex items-center justify-end gap-2\">\n                                <span id=\"p2-hearts\" class=\"text-rose-400 text-xs tracking-tighter\">❤️❤️❤️</span>\n                                <span id=\"p2-name-label\" class=\"text-[10px] uppercase tracking-wider text-rose-300 font-extrabold\">Shadow Bot</span>\n                            </div>\n                            <div class=\"flex items-baseline justify-end gap-2.5\">\n                                <span class=\"text-xs text-amber-300 font-bold\"><i class=\"fa-solid fa-coins mr-0.5\"></i><span id=\"p2-coins\">0</span></span>\n                                <span id=\"p2-score\" class=\"text-lg sm:text-2xl font-black text-white tabular-nums\">0000m</span>\n                            </div>\n                        </div>\n                        <div id=\"p2-badge-icon\" class=\"w-8 h-8 rounded-xl bg-gradient-to-br from-rose-500 to-red-800 flex items-center justify-center text-white font-black text-xs shadow\">\n                            AI\n                        </div>\n                    </div>\n\n                    <div class=\"flex flex-col gap-1\">\n                        <button id=\"btn-sound\" title=\"Toggle Audio\" class=\"w-9 h-9 rounded-xl bg-slate-900/90 hover:bg-slate-800 border border-amber-500/30 flex items-center justify-center text-amber-300 shadow transition active:scale-95\">\n                            <i id=\"icon-sound\" class=\"fa-solid fa-volume-high text-xs\"></i>\n                        </button>\n                        <button id=\"btn-menu-open\" title=\"Change Race Mode\" class=\"w-9 h-9 rounded-xl bg-slate-900/90 hover:bg-slate-800 border border-amber-500/30 flex items-center justify-center text-amber-300 shadow transition active:scale-95\">\n                            <i class=\"fa-solid fa-users-gear text-xs\"></i>\n                        </button>\n                    </div>\n                </div>\n\n            </div>\n\n            <!-- Center Aerial Threat Lock-On Warning Banner -->\n            <div id=\"aerial-warning\" class=\"hidden self-center warning-banner-anim bg-red-950/95 border-2 border-red-500 text-red-100 px-4 py-1 rounded-2xl shadow-2xl items-center gap-2.5 z-30 whitespace-nowrap\">\n                <i class=\"fa-solid fa-triangle-exclamation text-red-400 text-sm sm:text-base\"></i>\n                <div class=\"text-left\">\n                    <div class=\"text-[9px] uppercase tracking-widest text-red-300 font-black\">Aerial Swoop Lock-On!</div>\n                    <div class=\"text-xs font-extrabold text-white\">DUCK [S / ↓] OR WHIP [F / ENTER]!</div>\n                </div>\n            </div>\n        </div>\n\n        <!-- Action Status Pill -->\n        <div id=\"action-pill\" class=\"absolute top-28 sm:top-24 left-1/2 -translate-x-1/2 pointer-events-none opacity-0 transition-all duration-200 transform scale-90 z-20\">\n            <div class=\"bg-amber-500/25 backdrop-blur-md border border-amber-400/60 text-amber-100 px-4 py-1 rounded-full text-xs sm:text-sm font-extrabold tracking-wider uppercase shadow-lg\">\n                SLIDING!\n            </div>\n        </div>\n\n        <!-- Start / Mode Selection Overlay -->\n        <div id=\"start-overlay\" class=\"absolute inset-0 bg-slate-950/88 backdrop-blur-md flex items-center justify-center p-3 sm:p-4 z-30 overflow-y-auto\">\n            <div class=\"max-w-2xl w-full bg-gradient-to-b from-slate-900 via-slate-900 to-slate-950 border-2 border-amber-500/50 rounded-3xl p-4 sm:p-6 text-center shadow-2xl relative overflow-hidden my-auto\">\n                <div class=\"inline-block bg-amber-500/20 border border-amber-400/40 text-amber-300 text-[10px] font-extrabold uppercase tracking-widest px-3 py-0.5 rounded-full mb-1\">\n                    Cyber Runner 2088 • 3D Temple Race & 15s Dynamic Camera\n                </div>\n\n                <h1 class=\"temple-font text-2xl sm:text-4xl font-black tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-yellow-400 to-orange-500 mb-1\">\n                    CYBER RUNNER 2088: TEMPLE RACE\n                </h1>\n                <p class=\"text-slate-300 text-xs sm:text-sm mb-4\">\n                    Race head-to-head across the temple bridge! Both racers have <strong>3 Hearts</strong>—hitting obstacles stumbles you backward while whipping Gargoyles & grabbing Gold surges you into the lead. Every <strong>15 seconds</strong>, the camera shifts between <strong>Center</strong>, <strong>Left Corner</strong>, and <strong>Right Corner</strong>!\n                </p>\n\n                <!-- 3 Selectable Race Modes -->\n                <div class=\"grid grid-cols-1 sm:grid-cols-3 gap-2.5 mb-4 text-left\">\n                    <button id=\"mode-btn-bot\" type=\"button\" class=\"mode-card selected bg-slate-800/80 border-2 border-slate-700 rounded-2xl p-3 flex flex-col justify-between cursor-pointer\">\n                        <div>\n                            <div class=\"flex items-center justify-between text-amber-400 font-black text-xs mb-1\">\n                                <span><i class=\"fa-solid fa-robot mr-1\"></i> VS SMART AI BOT</span>\n                                <span class=\"text-[9px] bg-amber-500/20 text-amber-300 px-1.5 py-0.5 rounded\">SOLO RACE</span>\n                            </div>\n                            <p class=\"text-[11px] text-slate-300 leading-tight\">Race against the Crimson Shadow Bot that dodges, jumps, slides & whips autonomously!</p>\n                        </div>\n                        <div class=\"text-[10px] text-emerald-300 font-bold mt-2\">Controls: WASD / Arrows + F</div>\n                    </button>\n\n                    <button id=\"mode-btn-local\" type=\"button\" class=\"mode-card bg-slate-800/80 border-2 border-slate-700 rounded-2xl p-3 flex flex-col justify-between cursor-pointer\">\n                        <div>\n                            <div class=\"flex items-center justify-between text-rose-400 font-black text-xs mb-1\">\n                                <span><i class=\"fa-solid fa-keyboard mr-1\"></i> 2P SAME DEVICE</span>\n                                <span class=\"text-[9px] bg-rose-500/20 text-rose-300 px-1.5 py-0.5 rounded\">LOCAL VS</span>\n                            </div>\n                            <p class=\"text-[11px] text-slate-300 leading-tight\">Two players side-by-side on one keyboard! Battle for the lead & survive 3 hearts.</p>\n                        </div>\n                        <div class=\"text-[10px] text-amber-200 font-bold mt-2\">P1: WASD+F | P2: Arrows+Enter</div>\n                    </button>\n\n                    <button id=\"mode-btn-online\" type=\"button\" class=\"mode-card bg-slate-800/80 border-2 border-slate-700 rounded-2xl p-3 flex flex-col justify-between cursor-pointer\">\n                        <div>\n                            <div class=\"flex items-center justify-between text-cyan-400 font-black text-xs mb-1\">\n                                <span><i class=\"fa-solid fa-globe mr-1\"></i> ONLINE ROOM</span>\n                                <span class=\"text-[9px] bg-cyan-500/20 text-cyan-300 px-1.5 py-0.5 rounded\">LIVE SYNC</span>\n                            </div>\n                            <p class=\"text-[11px] text-slate-300 leading-tight\">Create or join a 4-digit Room Code to race a friend live across devices!</p>\n                        </div>\n                        <div class=\"text-[10px] text-cyan-300 font-bold mt-2\">Real-Time Cloud Sync</div>\n                    </button>\n                </div>\n\n                <!-- Online Room Lobby Box (Shown when Online Mode is selected) -->\n                <div id=\"online-lobby-panel\" class=\"hidden bg-slate-950/90 border border-cyan-500/40 rounded-2xl p-3 mb-4 text-left\">\n                    <div class=\"flex flex-wrap items-center justify-between gap-2\">\n                        <div class=\"flex items-center gap-2\">\n                            <button id=\"btn-create-room\" type=\"button\" class=\"bg-cyan-600 hover:bg-cyan-500 text-slate-950 font-black text-xs px-3 py-2 rounded-xl transition\">\n                                <i class=\"fa-solid fa-plus mr-1\"></i> Create Room\n                            </button>\n                            <span class=\"text-xs text-slate-400\">or</span>\n                            <input id=\"input-room-code\" type=\"text\" maxlength=\"4\" placeholder=\"CODE\" class=\"w-20 bg-slate-900 border border-slate-700 rounded-xl px-2.5 py-1.5 text-center font-black text-sm text-cyan-300 uppercase tracking-widest focus:outline-none focus:border-cyan-400\">\n                            <button id=\"btn-join-room\" type=\"button\" class=\"bg-slate-800 hover:bg-slate-700 border border-cyan-500/40 text-cyan-300 font-bold text-xs px-3 py-2 rounded-xl transition\">\n                                Join Room\n                            </button>\n                        </div>\n                        <div id=\"online-room-status\" class=\"text-xs font-bold text-amber-300\">\n                            Select Create or Join to link up!\n                        </div>\n                    </div>\n                </div>\n\n                <!-- Controls & Camera Info Bar -->\n                <div class=\"bg-slate-950/75 border border-slate-800 rounded-2xl p-2.5 mb-4 text-[11px] text-slate-300 flex flex-wrap justify-around gap-2\">\n                    <span><strong class=\"text-amber-300\">P1 (Gold):</strong> WASD + [F] Whip</span>\n                    <span><strong class=\"text-rose-300\">P2 (Crimson):</strong> Arrow Keys + [Enter/Shift] Whip</span>\n                    <span><strong class=\"text-cyan-300\">15s Auto Camera:</strong> Center ➔ Left Corner ➔ Right Corner ([C] to switch)</span>\n                </div>\n\n                <button id=\"btn-start\" class=\"gold-btn w-full py-3 sm:py-3.5 rounded-2xl text-slate-950 font-black text-base sm:text-xl tracking-wider uppercase temple-font flex items-center justify-center gap-3\">\n                    <i class=\"fa-solid fa-flag-checkered\"></i> START TEMPLE RACE\n                </button>\n            </div>\n        </div>\n\n        <!-- Race Results / Podium Overlay -->\n        <div id=\"gameover-overlay\" class=\"hidden fixed inset-0 bg-slate-950/92 backdrop-blur-md flex items-center justify-center p-3 sm:p-4 z-50 overflow-y-auto pointer-events-auto\">\n            <div class=\"max-w-md w-full max-h-[92vh] overflow-y-auto my-auto bg-gradient-to-b from-slate-900 via-slate-900 to-slate-950 border-2 border-amber-500/60 rounded-3xl p-4 sm:p-6 text-center shadow-2xl relative flex flex-col justify-between shrink-0\">\n                <div class=\"inline-flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-amber-500/20 border-2 border-amber-400 text-amber-300 mb-2 mx-auto shrink-0\">\n                    <i id=\"winner-trophy-icon\" class=\"fa-solid fa-trophy text-xl sm:text-2xl\"></i>\n                </div>\n\n                <div id=\"winner-banner\" class=\"temple-font text-xl sm:text-3xl font-black text-amber-300 mb-1 leading-tight\">\n                    PLAYER 1 WINS THE RACE!\n                </div>\n                <p id=\"crash-reason\" class=\"text-rose-300 text-xs sm:text-sm font-medium mb-3 sm:mb-4\">Your rival ran out of hearts on the temple bridge!</p>\n\n                <!-- Head-to-Head Podium Comparison -->\n                <div class=\"grid grid-cols-2 gap-2.5 sm:gap-3 mb-4 text-left\">\n                    <div class=\"bg-slate-800/85 border border-amber-500/40 rounded-2xl p-2.5 sm:p-3\">\n                        <div class=\"text-xs font-black text-amber-300 uppercase mb-1\">P1 • Golden Explorer</div>\n                        <div class=\"text-xs text-slate-300\">Distance: <strong id=\"final-score\" class=\"text-white\">0m</strong></div>\n                        <div class=\"text-xs text-slate-300\">Relic Gold: <strong id=\"final-coins\" class=\"text-amber-300\">0</strong></div>\n                        <div class=\"text-xs text-slate-300\">Slain: <strong id=\"final-kills\" class=\"text-rose-300\">0</strong></div>\n                    </div>\n                    <div class=\"bg-slate-800/85 border border-rose-500/40 rounded-2xl p-2.5 sm:p-3\">\n                        <div id=\"final-p2-title\" class=\"text-xs font-black text-rose-300 uppercase mb-1\">P2 • Shadow Rival</div>\n                        <div class=\"text-xs text-slate-300\">Distance: <strong id=\"final-p2-score\" class=\"text-white\">0m</strong></div>\n                        <div class=\"text-xs text-slate-300\">Relic Gold: <strong id=\"final-p2-coins\" class=\"text-amber-300\">0</strong></div>\n                        <div class=\"text-xs text-slate-300\">Best Record: <strong id=\"final-best\" class=\"text-emerald-300\">0m</strong></div>\n                    </div>\n                </div>\n\n                <div class=\"flex items-center gap-2 sm:gap-2.5 pt-1\">\n                    <button id=\"btn-exit-results\" onclick=\"window.relicRushExit && window.relicRushExit()\" type=\"button\" class=\"py-2.5 sm:py-3 px-3 sm:px-4 rounded-2xl bg-slate-800/90 hover:bg-slate-700 active:scale-95 border border-slate-600 text-rose-300 font-bold text-xs sm:text-sm uppercase tracking-wider flex items-center justify-center gap-1.5 cursor-pointer transition select-none\">\n                        <i class=\"fa-solid fa-door-open\"></i> <span>Exit</span>\n                    </button>\n                    <button id=\"btn-change-mode\" onclick=\"window.relicRushChangeMode && window.relicRushChangeMode()\" type=\"button\" class=\"flex-1 py-2.5 sm:py-3 rounded-2xl bg-slate-800/90 hover:bg-slate-700 active:scale-95 border border-slate-600 text-slate-200 font-bold text-xs sm:text-sm uppercase tracking-wider cursor-pointer transition select-none\">\n                        Change Mode\n                    </button>\n                    <button id=\"btn-restart\" onclick=\"window.relicRushRestart && window.relicRushRestart()\" type=\"button\" class=\"gold-btn flex-[1.6] sm:flex-[2] py-2.5 sm:py-3 rounded-2xl text-slate-950 font-black text-xs sm:text-base tracking-wider uppercase temple-font flex items-center justify-center gap-2 cursor-pointer transition active:scale-95 select-none shadow-lg\">\n                        <i class=\"fa-solid fa-rotate-right\"></i> REMATCH NOW\n                    </button>\n                </div>\n            </div>\n        </div>\n    </div>\n\n    <!-- Bottom Control Deck -->\n    <div class=\"w-full bg-slate-900 border-t-2 border-amber-500/30 px-2.5 py-2 sm:py-2.5 flex items-center justify-center z-20 shadow-2xl\">\n        <div class=\"max-w-3xl w-full flex items-center justify-between gap-1.5 sm:gap-2.5\">\n            \n            <!-- Left Lane Button -->\n            <button id=\"ctrl-left\" class=\"ctrl-btn flex-1 py-2 rounded-2xl flex flex-col items-center justify-center text-amber-300 active:scale-95\" aria-label=\"Move Left Lane\">\n                <i class=\"fa-solid fa-chevron-left text-base sm:text-lg\"></i>\n                <span class=\"text-[10px] font-extrabold uppercase tracking-wider text-slate-300 mt-0.5\">Left (A)</span>\n            </button>\n\n            <!-- Jump Button -->\n            <button id=\"ctrl-jump\" class=\"ctrl-btn flex-1 py-2 rounded-2xl flex flex-col items-center justify-center text-emerald-300 active:scale-95\" aria-label=\"Jump\">\n                <i class=\"fa-solid fa-angles-up text-base sm:text-lg\"></i>\n                <span class=\"text-[10px] font-extrabold uppercase tracking-wider text-slate-300 mt-0.5\">Jump (W)</span>\n            </button>\n\n            <!-- Center Golden Whip Strike Button -->\n            <button id=\"ctrl-whip\" class=\"whip-btn flex-1 py-2 rounded-2xl flex flex-col items-center justify-center text-yellow-200 active:scale-95\" aria-label=\"Whip Strike\">\n                <i class=\"fa-solid fa-bolt text-base sm:text-lg text-yellow-300\"></i>\n                <span class=\"text-[10px] font-black uppercase tracking-wider text-white mt-0.5\">Whip (F)</span>\n            </button>\n\n            <!-- Slide / Duck Button -->\n            <button id=\"ctrl-slide\" class=\"ctrl-btn flex-1 py-2 rounded-2xl flex flex-col items-center justify-center text-cyan-300 active:scale-95\" aria-label=\"Slide\">\n                <i class=\"fa-solid fa-angles-down text-base sm:text-lg\"></i>\n                <span class=\"text-[10px] font-extrabold uppercase tracking-wider text-slate-300 mt-0.5\">Duck (S)</span>\n            </button>\n\n            <!-- Right Lane Button -->\n            <button id=\"ctrl-right\" class=\"ctrl-btn flex-1 py-2 rounded-2xl flex flex-col items-center justify-center text-amber-300 active:scale-95\" aria-label=\"Move Right Lane\">\n                <i class=\"fa-solid fa-chevron-right text-base sm:text-lg\"></i>\n                <span class=\"text-[10px] font-extrabold uppercase tracking-wider text-slate-300 mt-0.5\">Right (D)</span>\n            </button>\n\n        </div>\n    </div>\n\n    <!-- Optional Firebase Realtime Room Multiplayer Module -->"}
    </div>
  `;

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
        if (statusEl) statusEl.textContent = `Room #${code} Ready (Simulated Partner Connected!)`;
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
        if (statusEl) statusEl.textContent = `Room #${code} Created! Share code with Player 2.`;
      } catch(err) {
        if (statusEl) statusEl.textContent = `Room #${code} Ready (Local Match active).`;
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
        if (statusEl) statusEl.textContent = `Joined Room #${code}! Ready to Race.`;
        return;
      }
      try {
        const { doc, getDoc } = await import("https://www.gstatic.com/firebasejs/11.6.1/firebase-firestore.js");
        const roomRef = doc(this.db, 'artifacts', this.appId, 'public', 'data', 'raceRooms', code);
        const snap = await getDoc(roomRef);
        if (!snap.exists()) {
          if (statusEl) statusEl.textContent = `Room #${code} not found! Creating it instead...`;
          await this.createRoom();
          return;
        }
        this.subscribeRoom(code);
        if (statusEl) statusEl.textContent = `Connected to Room #${code}! Click Start Race.`;
      } catch(err) {
        if (statusEl) statusEl.textContent = `Joined Room #${code}! Ready to Race.`;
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
    
        /**
         * ============================================================================
         * RELIC RUSH 3.0: 2-PLAYER MULTIPLAYER & AI RACE EDITION
         * - 2-Player Head-to-Head Racing (VS Smart AI Bot, 2P Same Keyboard, Online Room)
         * - 3-Heart Stamina, Knockback Stumble & Speed-Surge Lead System
         * - Automatic 15-Second Dynamic Camera Perspective Cycle:
         *   [0-15s: CENTER CHASE] -> [15-30s: LEFT CORNER] -> [30-45s: RIGHT CORNER]
         * ============================================================================
         */

        // --- Web Audio API Synthesizer (Zero External Audio Dependencies) ---
        class SoundEffects {
            constructor() {
                this.ctx = null;
                this.enabled = true;
            }

            init() {
                if (!this.ctx) {
                    const AudioCtx = window.AudioContext || window.webkitAudioContext;
                    if (AudioCtx) this.ctx = new AudioCtx();
                }
                if (this.ctx && this.ctx.state === 'suspended') {
                    this.ctx.resume();
                }
            }

            toggle() {
                this.enabled = !this.enabled;
                return this.enabled;
            }

            playWhoosh() {
                if (!this.enabled) return;
                this.init();
                if (!this.ctx) return;
                const now = this.ctx.currentTime;
                const osc = this.ctx.createOscillator();
                const gain = this.ctx.createGain();
                osc.type = 'sine';
                osc.frequency.setValueAtTime(240, now);
                osc.frequency.exponentialRampToValueAtTime(85, now + 0.12);
                gain.gain.setValueAtTime(0.14, now);
                gain.gain.linearRampToValueAtTime(0.01, now + 0.12);
                osc.connect(gain);
                gain.connect(this.ctx.destination);
                osc.start(now);
                osc.stop(now + 0.12);
            }

            playFootstep() {
                if (!this.enabled || !this.ctx) return;
                const now = this.ctx.currentTime;
                const osc = this.ctx.createOscillator();
                const gain = this.ctx.createGain();
                osc.type = 'triangle';
                osc.frequency.setValueAtTime(95, now);
                osc.frequency.exponentialRampToValueAtTime(38, now + 0.055);
                gain.gain.setValueAtTime(0.06, now);
                gain.gain.linearRampToValueAtTime(0.005, now + 0.055);
                osc.connect(gain);
                gain.connect(this.ctx.destination);
                osc.start(now);
                osc.stop(now + 0.055);
            }

            playJump() {
                if (!this.enabled) return;
                this.init();
                if (!this.ctx) return;
                const now = this.ctx.currentTime;
                const osc = this.ctx.createOscillator();
                const gain = this.ctx.createGain();
                osc.type = 'triangle';
                osc.frequency.setValueAtTime(230, now);
                osc.frequency.exponentialRampToValueAtTime(590, now + 0.22);
                gain.gain.setValueAtTime(0.22, now);
                gain.gain.linearRampToValueAtTime(0.01, now + 0.22);
                osc.connect(gain);
                gain.connect(this.ctx.destination);
                osc.start(now);
                osc.stop(now + 0.22);
            }

            playSlide() {
                if (!this.enabled) return;
                this.init();
                if (!this.ctx) return;
                const now = this.ctx.currentTime;
                const osc = this.ctx.createOscillator();
                const gain = this.ctx.createGain();
                osc.type = 'sawtooth';
                osc.frequency.setValueAtTime(310, now);
                osc.frequency.exponentialRampToValueAtTime(95, now + 0.2);
                gain.gain.setValueAtTime(0.13, now);
                gain.gain.linearRampToValueAtTime(0.01, now + 0.2);
                osc.connect(gain);
                gain.connect(this.ctx.destination);
                osc.start(now);
                osc.stop(now + 0.2);
            }

            playWhipCrack() {
                if (!this.enabled) return;
                this.init();
                if (!this.ctx) return;
                const now = this.ctx.currentTime;
                // High-velocity snap + supersonic crack
                const osc = this.ctx.createOscillator();
                const gain = this.ctx.createGain();
                osc.type = 'sawtooth';
                osc.frequency.setValueAtTime(180, now);
                osc.frequency.exponentialRampToValueAtTime(1450, now + 0.06);
                osc.frequency.exponentialRampToValueAtTime(220, now + 0.16);
                gain.gain.setValueAtTime(0.28, now);
                gain.gain.exponentialRampToValueAtTime(0.01, now + 0.17);
                osc.connect(gain);
                gain.connect(this.ctx.destination);
                osc.start(now);
                osc.stop(now + 0.17);
            }

            playShatter() {
                if (!this.enabled) return;
                this.init();
                if (!this.ctx) return;
                const now = this.ctx.currentTime;
                [420, 290, 165].forEach((freq, idx) => {
                    const osc = this.ctx.createOscillator();
                    const gain = this.ctx.createGain();
                    osc.type = 'square';
                    osc.frequency.setValueAtTime(freq, now + idx * 0.03);
                    osc.frequency.exponentialRampToValueAtTime(55, now + idx * 0.03 + 0.18);
                    gain.gain.setValueAtTime(0.16, now + idx * 0.03);
                    gain.gain.exponentialRampToValueAtTime(0.008, now + idx * 0.03 + 0.18);
                    osc.connect(gain);
                    gain.connect(this.ctx.destination);
                    osc.start(now + idx * 0.03);
                    osc.stop(now + idx * 0.03 + 0.18);
                });
            }

            playWarningScreech() {
                if (!this.enabled) return;
                this.init();
                if (!this.ctx) return;
                const now = this.ctx.currentTime;
                const osc = this.ctx.createOscillator();
                const gain = this.ctx.createGain();
                osc.type = 'sawtooth';
                osc.frequency.setValueAtTime(780, now);
                osc.frequency.linearRampToValueAtTime(1120, now + 0.09);
                osc.frequency.linearRampToValueAtTime(640, now + 0.25);
                gain.gain.setValueAtTime(0.11, now);
                gain.gain.exponentialRampToValueAtTime(0.008, now + 0.26);
                osc.connect(gain);
                gain.connect(this.ctx.destination);
                osc.start(now);
                osc.stop(now + 0.26);
            }

            playCoin() {
                if (!this.enabled) return;
                this.init();
                if (!this.ctx) return;
                const now = this.ctx.currentTime;
                const osc = this.ctx.createOscillator();
                const gain = this.ctx.createGain();
                osc.type = 'sine';
                osc.frequency.setValueAtTime(987.77, now);
                osc.frequency.setValueAtTime(1318.51, now + 0.055);
                gain.gain.setValueAtTime(0.16, now);
                gain.gain.exponentialRampToValueAtTime(0.008, now + 0.2);
                osc.connect(gain);
                gain.connect(this.ctx.destination);
                osc.start(now);
                osc.stop(now + 0.2);
            }

            playPowerup() {
                if (!this.enabled) return;
                this.init();
                if (!this.ctx) return;
                const now = this.ctx.currentTime;
                [523.25, 659.25, 783.99, 1046.5].forEach((freq, i) => {
                    const osc = this.ctx.createOscillator();
                    const gain = this.ctx.createGain();
                    osc.type = 'triangle';
                    osc.frequency.setValueAtTime(freq, now + i * 0.055);
                    gain.gain.setValueAtTime(0.16, now + i * 0.055);
                    gain.gain.exponentialRampToValueAtTime(0.008, now + i * 0.055 + 0.22);
                    osc.connect(gain);
                    gain.connect(this.ctx.destination);
                    osc.start(now + i * 0.055);
                    osc.stop(now + i * 0.055 + 0.22);
                });
            }

            playCrash() {
                if (!this.enabled) return;
                this.init();
                if (!this.ctx) return;
                const now = this.ctx.currentTime;
                const osc = this.ctx.createOscillator();
                const gain = this.ctx.createGain();
                osc.type = 'sawtooth';
                osc.frequency.setValueAtTime(155, now);
                osc.frequency.exponentialRampToValueAtTime(34, now + 0.5);
                gain.gain.setValueAtTime(0.32, now);
                gain.gain.linearRampToValueAtTime(0.01, now + 0.5);
                osc.connect(gain);
                gain.connect(this.ctx.destination);
                osc.start(now);
                osc.stop(now + 0.5);
            }
        }

        const sfx = new SoundEffects();

        // --- Game Constants ---
        const LANE_WIDTH = 3.2;
        const LANES = [-LANE_WIDTH, 0, LANE_WIDTH];
        const SEGMENT_LENGTH = 20;
        const NUM_SEGMENTS = 14;
        const BASE_SPEED = 24;
        const MAX_SPEED = 56;
        const SPEED_ACCELERATION = 0.55;
        const GRAVITY = -58;
        const JUMP_VELOCITY = 22.0;
        const SLIDE_DURATION = 0.72;

        // --- Core Game State ---
        let scene, camera, renderer, clock;
        let hemiLight, dirLight;
        let gameState = 'MENU'; // MENU | PLAYING | CRASHING | GAMEOVER
        let raceMode = 'BOT'; // 'BOT' | 'LOCAL_2P' | 'ONLINE'
        let score = 0; // P1 Distance in meters
        let coins = 0; // P1 Gold
        let aerialKills = 0;
        let highScore = 0;
        let currentSpeed = BASE_SPEED;
        let runCycleTime = 0;
        let lastStepPhase = 0;
        let globalTime = 0;
        let cameraShake = 0;

        // --- 15-Second Dynamic Camera Perspective State ---
        const CAMERA_ANGLES = [
            { id: 'CENTER', name: 'CENTER CHASE', offsetX: 0, offsetY: 6.4, offsetZ: 12.2, lookOffsetX: 0 },
            { id: 'LEFT_CORNER', name: 'LEFT CORNER', offsetX: -5.8, offsetY: 6.8, offsetZ: 11.2, lookOffsetX: 0.9 },
            { id: 'RIGHT_CORNER', name: 'RIGHT CORNER', offsetX: 5.8, offsetY: 6.8, offsetZ: 11.2, lookOffsetX: -0.9 }
        ];
        const CAM_CYCLE_INTERVAL = 15.0; // Every 15 seconds!
        let currentCamIndex = 0;
        let camCycleTimer = CAM_CYCLE_INTERVAL;
        let autoRotateCamera = true;

        // Player 1 (Golden Explorer) State
        let playerGroup, playerTorsoGroup, playerHead, fedoraGroup, packGroup, shieldAuraMesh;
        let leftArm, rightArm, leftForeArm, rightForeArm;
        let leftLeg, rightLeg, leftShin, rightShin;
        let currentLaneIndex = 0;
        let playerY = 0;
        let playerVelocityY = 0;
        let isJumping = false;
        let isSliding = false;
        let slideTimer = 0;
        let p1Hearts = 3;
        let p1InvulnTimer = 0;
        let p1RaceZOffset = 0; // Relative forward/back race lead in meters

        // Player 2 / AI Rival (Crimson Shadow Explorer) State
        let rivalObj = {
            group: null,
            torsoGroup: null,
            head: null,
            fedora: null,
            pack: null,
            shieldAura: null,
            leftArm: null, rightArm: null, leftForeArm: null, rightForeArm: null,
            leftLeg: null, rightLeg: null, leftShin: null, rightShin: null,
            laneIndex: 2,
            y: 0,
            vy: 0,
            isJumping: false,
            isSliding: false,
            slideTimer: 0,
            whipCooldown: 0,
            whipAnimTimer: 0,
            activeWhipMesh: null,
            hearts: 3,
            invulnTimer: 0,
            raceZOffset: 0,
            score: 0,
            coins: 0,
            aiDecisionCooldown: 0,
            runCycle: 1.5
        };

        // Whip Combat State (P1)
        let whipCooldown = 0;
        let whipAnimTimer = 0;
        let activeWhipMesh = null;

        // Power-Up State
        let hasShield = false;
        let magnetTimer = 0;

        // Crash Ragdoll & Flying Fedora State
        let crashTimer = 0;
        let crashVelZ = 0;
        let crashVelY = 0;
        let crashingWho = 'P1'; // 'P1' or 'P2'
        let raceWinnerText = 'PLAYER 1 WINS THE RACE!';
        let pendingCrashReason = '';
        let flyingHatMesh = null;
        let flyingHatVel = new THREE.Vector3();

        // World Object Pools
        const trackSegments = [];
        const obstacles = [];
        const aerialThreats = [];
        const crumblingTiles = [];
        const activeCoins = [];
        const powerups = [];
        const particles = [];
        const torchEmbers = [];
        const torchLights = [];
        const swayingFoliage = [];

        let mistParticles = null;
        let riverMesh = null;
        let riverTexture = null;
        let sunMesh = null;
        let spawnDistanceCounter = 0;
        let aerialSpawnCounter = 0;

        // Interactive Camera Orbit
        let isDraggingCamera = false;
        let prevMousePos = { x: 0, y: 0 };
        let camYawOffset = 0;
        let camPitchOffset = 0;

        // Touch Swipe Tracking
        let touchStartX = 0;
        let touchStartY = 0;

        const materials = {};
        const textures = {};

        // --- Procedural HTML5 Canvas Textures & Bump Maps ---
        function generateProceduralTextures() {
            // 1. Cracked Mossy Temple Cobblestone
            const stoneColorCanvas = document.createElement('canvas');
            const stoneBumpCanvas = document.createElement('canvas');
            stoneColorCanvas.width = stoneBumpCanvas.width = 512;
            stoneColorCanvas.height = stoneBumpCanvas.height = 512;
            const sCtx = stoneColorCanvas.getContext('2d');
            const bCtx = stoneBumpCanvas.getContext('2d');

            sCtx.fillStyle = '#334155';
            sCtx.fillRect(0, 0, 512, 512);
            bCtx.fillStyle = '#808080';
            bCtx.fillRect(0, 0, 512, 512);

            for (let i = 0; i < 6000; i++) {
                const x = Math.random() * 512;
                const y = Math.random() * 512;
                const sz = Math.random() * 3 + 1;
                const shade = Math.floor(Math.random() * 50 - 25);
                sCtx.fillStyle = shade > 0 ? 'rgba(148,163,184,0.16)' : 'rgba(15,23,42,0.22)';
                sCtx.fillRect(x, y, sz, sz);
                const bVal = 128 + shade * 2;
                bCtx.fillStyle = `rgb(${bVal},${bVal},${bVal})`;
                bCtx.fillRect(x, y, sz, sz);
            }

            const rows = 4, cols = 4;
            const rH = 512 / rows, cW = 512 / cols;
            sCtx.strokeStyle = '#0f172a';
            sCtx.lineWidth = 5;
            bCtx.strokeStyle = '#181818';
            bCtx.lineWidth = 7;

            for (let r = 0; r < rows; r++) {
                const y = r * rH;
                sCtx.beginPath(); sCtx.moveTo(0, y); sCtx.lineTo(512, y); sCtx.stroke();
                bCtx.beginPath(); bCtx.moveTo(0, y); bCtx.lineTo(512, y); bCtx.stroke();

                const offset = (r % 2) * (cW / 2);
                for (let c = 0; c <= cols; c++) {
                    const x = (c * cW + offset) % 512;
                    sCtx.beginPath(); sCtx.moveTo(x, y); sCtx.lineTo(x, y + rH); sCtx.stroke();
                    bCtx.beginPath(); bCtx.moveTo(x, y); bCtx.lineTo(x, y + rH); bCtx.stroke();

                    if (Math.random() < 0.7) {
                        const grad = sCtx.createRadialGradient(x, y, 2, x, y, 36);
                        grad.addColorStop(0, 'rgba(34, 84, 61, 0.75)');
                        grad.addColorStop(1, 'rgba(34, 84, 61, 0)');
                        sCtx.fillStyle = grad;
                        sCtx.beginPath();
                        sCtx.arc(x, y, 36, 0, Math.PI * 2);
                        sCtx.fill();
                    }
                }
            }

            textures.stoneMap = new THREE.CanvasTexture(stoneColorCanvas);
            textures.stoneMap.wrapS = textures.stoneMap.wrapT = THREE.RepeatWrapping;
            textures.stoneMap.repeat.set(2, 4);

            textures.stoneBump = new THREE.CanvasTexture(stoneBumpCanvas);
            textures.stoneBump.wrapS = textures.stoneBump.wrapT = THREE.RepeatWrapping;
            textures.stoneBump.repeat.set(2, 4);

            // 2. Glowing Magma Cracked Stone (for Crumbling Chasm Tiles)
            const magmaCanvas = document.createElement('canvas');
            magmaCanvas.width = 256;
            magmaCanvas.height = 256;
            const mCtx = magmaCanvas.getContext('2d');
            mCtx.fillStyle = '#1e1b18';
            mCtx.fillRect(0, 0, 256, 256);
            mCtx.strokeStyle = '#f97316';
            mCtx.lineWidth = 5;
            mCtx.shadowColor = '#ef4444';
            mCtx.shadowBlur = 12;
            for (let i = 0; i < 10; i++) {
                mCtx.beginPath();
                let x = Math.random() * 256, y = Math.random() * 256;
                mCtx.moveTo(x, y);
                for (let s = 0; s < 4; s++) {
                    x += (Math.random() - 0.5) * 80;
                    y += (Math.random() - 0.5) * 80;
                    mCtx.lineTo(x, y);
                }
                mCtx.stroke();
            }
            textures.magmaCrackMap = new THREE.CanvasTexture(magmaCanvas);

            // 3. Timber Wood Bark Texture + Bump
            const woodCanvas = document.createElement('canvas');
            const woodBumpCanvas = document.createElement('canvas');
            woodCanvas.width = woodBumpCanvas.width = 256;
            woodCanvas.height = woodBumpCanvas.height = 256;
            const wCtx = woodCanvas.getContext('2d');
            const wbCtx = woodBumpCanvas.getContext('2d');
            wCtx.fillStyle = '#5c2810';
            wCtx.fillRect(0, 0, 256, 256);
            wbCtx.fillStyle = '#808080';
            wbCtx.fillRect(0, 0, 256, 256);
            for (let i = 0; i < 220; i++) {
                const y = Math.random() * 256;
                const h = Math.random() * 5 + 2;
                wCtx.fillStyle = Math.random() > 0.5 ? 'rgba(40,15,5,0.45)' : 'rgba(120,58,24,0.35)';
                wCtx.fillRect(0, y, 256, h);
                wbCtx.fillStyle = Math.random() > 0.5 ? '#353535' : '#c8c8c8';
                wbCtx.fillRect(0, y, 256, h);
            }
            textures.woodMap = new THREE.CanvasTexture(woodCanvas);
            textures.woodBump = new THREE.CanvasTexture(woodBumpCanvas);

            // 4. Brushed Ancient Gold
            const goldCanvas = document.createElement('canvas');
            goldCanvas.width = 256;
            goldCanvas.height = 256;
            const gCtx = goldCanvas.getContext('2d');
            const gGrad = gCtx.createLinearGradient(0, 0, 256, 256);
            gGrad.addColorStop(0, '#f59e0b');
            gGrad.addColorStop(0.5, '#fde047');
            gGrad.addColorStop(1, '#b45309');
            gCtx.fillStyle = gGrad;
            gCtx.fillRect(0, 0, 256, 256);
            gCtx.strokeStyle = 'rgba(120, 53, 15, 0.4)';
            gCtx.lineWidth = 3;
            for (let i = 16; i < 256; i += 32) {
                gCtx.strokeRect(i, i, 256 - i * 2, 256 - i * 2);
            }
            textures.goldMap = new THREE.CanvasTexture(goldCanvas);

            // 5. Woven Cloth & Leather Bump
            const fabricCanvas = document.createElement('canvas');
            fabricCanvas.width = 128;
            fabricCanvas.height = 128;
            const fCtx = fabricCanvas.getContext('2d');
            fCtx.fillStyle = '#808080';
            fCtx.fillRect(0, 0, 128, 128);
            fCtx.fillStyle = '#999999';
            for (let y = 0; y < 128; y += 4) {
                for (let x = (y % 8 === 0 ? 0 : 2); x < 128; x += 4) {
                    fCtx.fillRect(x, y, 2, 2);
                }
            }
            textures.fabricBump = new THREE.CanvasTexture(fabricCanvas);
            textures.fabricBump.wrapS = textures.fabricBump.wrapT = THREE.RepeatWrapping;
            textures.fabricBump.repeat.set(4, 4);

            // 6. Shimmering Jungle River Abyss
            const waterCanvas = document.createElement('canvas');
            waterCanvas.width = 256;
            waterCanvas.height = 256;
            const wtCtx = waterCanvas.getContext('2d');
            wtCtx.fillStyle = '#042f2e';
            wtCtx.fillRect(0, 0, 256, 256);
            for (let i = 0; i < 160; i++) {
                wtCtx.fillStyle = Math.random() > 0.3 ? 'rgba(20, 184, 166, 0.25)' : 'rgba(245, 158, 11, 0.2)';
                wtCtx.fillRect(Math.random() * 256, Math.random() * 256, Math.random() * 45 + 10, 4);
            }
            riverTexture = new THREE.CanvasTexture(waterCanvas);
            riverTexture.wrapS = riverTexture.wrapT = THREE.RepeatWrapping;
            riverTexture.repeat.set(16, 24);
        }

        function initMaterials() {
            generateProceduralTextures();

            materials.stoneFloor = new THREE.MeshStandardMaterial({
                map: textures.stoneMap,
                bumpMap: textures.stoneBump,
                bumpScale: 0.18,
                roughnessMap: textures.stoneBump,
                roughness: 0.85,
                metalness: 0.1
            });
            materials.crumblingTile = new THREE.MeshStandardMaterial({
                map: textures.magmaCrackMap,
                bumpMap: textures.stoneBump,
                bumpScale: 0.22,
                emissive: 0xdc2626,
                emissiveIntensity: 0.35,
                roughness: 0.75
            });
            materials.chasmVoid = new THREE.MeshBasicMaterial({
                color: 0x020617
            });
            materials.stoneTrim = new THREE.MeshStandardMaterial({
                map: textures.stoneMap,
                bumpMap: textures.stoneBump,
                bumpScale: 0.15,
                color: 0x94a3b8,
                roughness: 0.78,
                metalness: 0.15
            });
            materials.mossStone = new THREE.MeshStandardMaterial({
                map: textures.stoneMap,
                bumpMap: textures.stoneBump,
                bumpScale: 0.2,
                color: 0x3f6212,
                roughness: 0.9
            });
            materials.goldTrim = new THREE.MeshStandardMaterial({
                map: textures.goldMap,
                bumpMap: textures.goldMap,
                bumpScale: 0.06,
                roughness: 0.25,
                metalness: 0.88
            });
            materials.flame = new THREE.MeshBasicMaterial({ color: 0xff8800 });
            materials.ember = new THREE.MeshBasicMaterial({ color: 0xfef08a });
            materials.dust = new THREE.MeshBasicMaterial({
                color: 0xd6d3d1,
                transparent: true,
                opacity: 0.65
            });
            materials.obstacleWood = new THREE.MeshStandardMaterial({
                map: textures.woodMap,
                bumpMap: textures.woodBump,
                bumpScale: 0.22,
                roughness: 0.82
            });
            materials.ironBand = new THREE.MeshStandardMaterial({
                color: 0x334155,
                roughness: 0.38,
                metalness: 0.86
            });
            materials.obstacleSpike = new THREE.MeshStandardMaterial({
                color: 0xe2e8f0,
                roughness: 0.18,
                metalness: 0.92
            });
            materials.runeGlow = new THREE.MeshStandardMaterial({
                color: 0x22d3ee,
                emissive: 0x06b6d4,
                emissiveIntensity: 1.5,
                roughness: 0.2
            });
            materials.totemStone = new THREE.MeshStandardMaterial({
                map: textures.stoneMap,
                bumpMap: textures.stoneBump,
                bumpScale: 0.24,
                color: 0x7f1d1d,
                roughness: 0.65,
                metalness: 0.2
            });
            materials.gargoyleBody = new THREE.MeshStandardMaterial({
                map: textures.stoneMap,
                bumpMap: textures.stoneBump,
                bumpScale: 0.18,
                color: 0x451a03,
                emissive: 0x450a0a,
                emissiveIntensity: 0.35,
                roughness: 0.55
            });
            materials.crimsonGlow = new THREE.MeshBasicMaterial({
                color: 0xff2a2a
            });
            materials.warningReticle = new THREE.MeshBasicMaterial({
                color: 0xef4444,
                side: THREE.DoubleSide,
                transparent: true,
                opacity: 0.82
            });
            materials.whipEnergy = new THREE.MeshBasicMaterial({
                color: 0xfef08a
            });
            materials.rivalWhipEnergy = new THREE.MeshBasicMaterial({
                color: 0x38bdf8
            });
            materials.totemEyes = new THREE.MeshBasicMaterial({ color: 0xfef08a });
            materials.foliageDark = new THREE.MeshStandardMaterial({
                color: 0x14532d,
                bumpMap: textures.stoneBump,
                bumpScale: 0.08,
                roughness: 0.85
            });
            materials.foliageLight = new THREE.MeshStandardMaterial({
                color: 0x15803d,
                bumpMap: textures.stoneBump,
                bumpScale: 0.08,
                roughness: 0.8
            });
            materials.coinGold = new THREE.MeshStandardMaterial({
                map: textures.goldMap,
                color: 0xfacc15,
                emissive: 0x854d0e,
                emissiveIntensity: 0.45,
                roughness: 0.18,
                metalness: 0.95
            });
            materials.shieldOrb = new THREE.MeshStandardMaterial({
                color: 0x38bdf8,
                emissive: 0x0284c7,
                emissiveIntensity: 0.9,
                wireframe: true
            });
            materials.magnetOrb = new THREE.MeshStandardMaterial({
                color: 0xc084fc,
                emissive: 0x9333ea,
                emissiveIntensity: 0.85,
                roughness: 0.2,
                metalness: 0.8
            });
        }

        // --- Scene Initialization ---
        function initScene() {
            const container = document.getElementById('canvas-container');

            scene = new THREE.Scene();
            scene.background = new THREE.Color(0x09131c);
            scene.fog = new THREE.FogExp2(0x0c1926, 0.0072);

            camera = new THREE.PerspectiveCamera(
                60,
                container.clientWidth / container.clientHeight,
                0.1,
                290
            );
            camera.position.set(0, 6.2, 11.5);
            camera.lookAt(0, 2.2, -12);

            renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
            renderer.setSize(container.clientWidth, container.clientHeight);
            renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
            renderer.shadowMap.enabled = true;
            renderer.shadowMap.type = THREE.PCFSoftShadowMap;
            renderer.toneMapping = THREE.ACESFilmicToneMapping;
            renderer.toneMappingExposure = 1.12;
            container.appendChild(renderer.domElement);

            clock = new THREE.Clock();

            initMaterials();
            setupLighting();
            createEnvironmentBackdrop();
            createPlayerCharacter();
            createRivalCharacter();
            createInitialTrack();
            setupControls();

            window.addEventListener('resize', onWindowResize);
        }

        function setupLighting() {
            hemiLight = new THREE.HemisphereLight(0xfde68a, 0x0f291e, 0.72);
            hemiLight.position.set(0, 60, 0);
            scene.add(hemiLight);

            dirLight = new THREE.DirectionalLight(0xffedd5, 1.25);
            dirLight.position.set(26, 48, 28);
            dirLight.castShadow = true;
            dirLight.shadow.mapSize.width = 1024;
            dirLight.shadow.mapSize.height = 1024;
            dirLight.shadow.camera.near = 1;
            dirLight.shadow.camera.far = 140;
            const d = 30;
            dirLight.shadow.camera.left = -d;
            dirLight.shadow.camera.right = d;
            dirLight.shadow.camera.top = d;
            dirLight.shadow.camera.bottom = -d;
            scene.add(dirLight);

            for (let i = 0; i < 2; i++) {
                const tLight = new THREE.PointLight(0xff7b00, 1.35, 24);
                tLight.position.set(i === 0 ? -5.5 : 5.5, 5.8, -6 - i * 12);
                scene.add(tLight);
                torchLights.push(tLight);
            }
        }

        function createEnvironmentBackdrop() {
            // Glowing Solar / Lunar Disc (Changes color with Biome!)
            const sunGeo = new THREE.SphereGeometry(28, 32, 32);
            const sunMat = new THREE.MeshBasicMaterial({ color: 0xfbbf24, fog: false });
            sunMesh = new THREE.Mesh(sunGeo, sunMat);
            sunMesh.position.set(0, 44, -225);
            scene.add(sunMesh);

            // Stepped Ancient Temple Ziggurat Silhouette
            const zigguratGroup = new THREE.Group();
            const tierMat = new THREE.MeshStandardMaterial({ color: 0x181826, roughness: 0.9 });
            for (let t = 0; t < 5; t++) {
                const size = 92 - t * 15;
                const tierGeo = new THREE.BoxGeometry(size, 11, size);
                const tierMesh = new THREE.Mesh(tierGeo, tierMat);
                tierMesh.position.y = t * 11;
                zigguratGroup.add(tierMesh);
            }
            zigguratGroup.position.set(0, -10, -210);
            scene.add(zigguratGroup);

            // Shimmering Jungle River Abyss
            const riverGeo = new THREE.PlaneGeometry(240, 340);
            riverGeo.rotateX(-Math.PI / 2);
            const riverMat = new THREE.MeshStandardMaterial({
                map: riverTexture,
                bumpMap: riverTexture,
                bumpScale: 0.35,
                color: 0x0d9488,
                roughness: 0.2,
                metalness: 0.65
            });
            riverMesh = new THREE.Mesh(riverGeo, riverMat);
            riverMesh.position.set(0, -9.5, -110);
            scene.add(riverMesh);

            // Floating Jungle Fireflies / Spores
            const mistCount = 190;
            const mistGeo = new THREE.BufferGeometry();
            const mistPositions = new Float32Array(mistCount * 3);
            for (let i = 0; i < mistCount; i++) {
                mistPositions[i * 3] = (Math.random() - 0.5) * 46;
                mistPositions[i * 3 + 1] = Math.random() * 14 - 2;
                mistPositions[i * 3 + 2] = -Math.random() * 220 + 20;
            }
            mistGeo.setAttribute('position', new THREE.BufferAttribute(mistPositions, 3));
            const mistMat = new THREE.PointsMaterial({
                color: 0xfde68a,
                size: 0.34,
                transparent: true,
                opacity: 0.6
            });
            mistParticles = new THREE.Points(mistGeo, mistMat);
            scene.add(mistParticles);
        }

        function createSculptedLimb(radiusTop, radiusBottom, length, mat, jointRadius) {
            const group = new THREE.Group();
            const jointGeo = new THREE.SphereGeometry(jointRadius, 12, 12);
            const jointMesh = new THREE.Mesh(jointGeo, mat);
            jointMesh.castShadow = true;
            group.add(jointMesh);

            const cylGeo = new THREE.CylinderGeometry(radiusTop, radiusBottom, length, 12);
            cylGeo.translate(0, -length / 2, 0);
            const cylMesh = new THREE.Mesh(cylGeo, mat);
            cylMesh.castShadow = true;
            group.add(cylMesh);

            return group;
        }

        function buildFedoraHatMesh(leatherMat) {
            const hatGroup = new THREE.Group();
            const brimGeo = new THREE.CylinderGeometry(0.68, 0.72, 0.06, 20);
            brimGeo.scale(1.0, 1.0, 1.12);
            const brimMesh = new THREE.Mesh(brimGeo, leatherMat || materials.obstacleWood);
            brimMesh.castShadow = true;
            hatGroup.add(brimMesh);

            const ribbonMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.41, 0.43, 0.1, 16), materials.goldTrim);
            ribbonMesh.position.y = 0.08;
            hatGroup.add(ribbonMesh);

            const crownMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.41, 0.34, 16), leatherMat || materials.obstacleWood);
            crownMesh.position.y = 0.2;
            crownMesh.castShadow = true;
            hatGroup.add(crownMesh);

            return hatGroup;
        }

        // --- Sculpted Multi-Jointed Explorer + Secondary Physics Gear + Shield Aura ---
        function createPlayerCharacter() {
            playerGroup = new THREE.Group();
            playerGroup.position.set(0, 0, 0);
            scene.add(playerGroup);

            playerTorsoGroup = new THREE.Group();
            playerGroup.add(playerTorsoGroup);

            const skinMat = new THREE.MeshStandardMaterial({ color: 0xfdba74, roughness: 0.55 });
            const vestMat = new THREE.MeshStandardMaterial({
                color: 0xb45309,
                bumpMap: textures.fabricBump,
                bumpScale: 0.04,
                roughness: 0.65
            });
            const shirtMat = new THREE.MeshStandardMaterial({
                color: 0xfef3c7,
                bumpMap: textures.fabricBump,
                bumpScale: 0.03,
                roughness: 0.75
            });
            const pantsMat = new THREE.MeshStandardMaterial({
                color: 0x1e3a8a,
                bumpMap: textures.fabricBump,
                bumpScale: 0.04,
                roughness: 0.7
            });
            const leatherMat = new THREE.MeshStandardMaterial({
                map: textures.woodMap,
                bumpMap: textures.fabricBump,
                bumpScale: 0.05,
                color: 0x5c2810,
                roughness: 0.45
            });
            materials.explorerLeather = leatherMat;

            // Pelvis & Belt
            const pelvisMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.44, 0.38, 0.36, 14), pantsMat);
            pelvisMesh.position.y = 1.32;
            pelvisMesh.castShadow = true;
            playerTorsoGroup.add(pelvisMesh);

            const beltMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.46, 0.46, 0.14, 16), leatherMat);
            beltMesh.position.y = 1.46;
            playerTorsoGroup.add(beltMesh);

            // Coiled Bullwhip at Right Hip
            const coiledWhipGeo = new THREE.TorusGeometry(0.18, 0.045, 8, 16);
            coiledWhipGeo.rotateY(Math.PI / 2);
            const coiledWhip = new THREE.Mesh(coiledWhipGeo, leatherMat);
            coiledWhip.position.set(0.46, 1.38, 0);
            playerTorsoGroup.add(coiledWhip);

            // Upper Chest & Adventurer Vest
            const torsoMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.52, 0.43, 1.05, 16), vestMat);
            torsoMesh.position.y = 2.02;
            torsoMesh.castShadow = true;
            playerTorsoGroup.add(torsoMesh);

            // Rounded Shoulders
            const shoulderBridgeGeo = new THREE.CylinderGeometry(0.24, 0.24, 1.18, 12);
            shoulderBridgeGeo.rotateZ(Math.PI / 2);
            const shoulderBridge = new THREE.Mesh(shoulderBridgeGeo, shirtMat);
            shoulderBridge.position.set(0, 2.45, 0);
            shoulderBridge.castShadow = true;
            playerTorsoGroup.add(shoulderBridge);

            // Cross-body Leather Satchel Strap
            const strapGeo = new THREE.TorusGeometry(0.56, 0.06, 8, 20);
            strapGeo.scale(0.85, 1.25, 0.65);
            const strapMesh = new THREE.Mesh(strapGeo, leatherMat);
            strapMesh.position.set(0, 2.02, 0);
            strapMesh.rotation.z = 0.55;
            playerTorsoGroup.add(strapMesh);

            // Backpack with Secondary Bounce Physics
            packGroup = new THREE.Group();
            packGroup.position.set(0, 2.02, 0.44);
            playerTorsoGroup.add(packGroup);

            const packMain = new THREE.Mesh(new THREE.BoxGeometry(0.72, 0.82, 0.36), leatherMat);
            packMain.castShadow = true;
            packGroup.add(packMain);

            const bedrollGeo = new THREE.CylinderGeometry(0.14, 0.14, 0.78, 12);
            bedrollGeo.rotateZ(Math.PI / 2);
            const bedroll = new THREE.Mesh(bedrollGeo, materials.goldTrim);
            bedroll.position.set(0, 0.48, 0);
            packGroup.add(bedroll);

            // Head & Neck
            playerHead = new THREE.Group();
            playerHead.position.set(0, 2.92, 0);
            playerTorsoGroup.add(playerHead);

            const neckMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.21, 0.28, 12), skinMat);
            neckMesh.position.y = -0.22;
            playerHead.add(neckMesh);

            const headGeo = new THREE.SphereGeometry(0.38, 16, 16);
            headGeo.scale(0.95, 1.08, 0.95);
            const headMesh = new THREE.Mesh(headGeo, skinMat);
            headMesh.castShadow = true;
            playerHead.add(headMesh);

            // Detachable Fedora Hat Group (for Secondary Bounce & Crash Knock-Off)
            fedoraGroup = buildFedoraHatMesh(leatherMat);
            fedoraGroup.position.y = 0.26;
            playerHead.add(fedoraGroup);

            // Articulated Arms
            leftArm = createSculptedLimb(0.16, 0.14, 0.52, shirtMat, 0.18);
            leftArm.position.set(-0.66, 2.44, 0);
            playerTorsoGroup.add(leftArm);

            leftForeArm = createSculptedLimb(0.13, 0.11, 0.48, skinMat, 0.14);
            leftForeArm.position.set(0, -0.52, 0);
            leftArm.add(leftForeArm);

            rightArm = createSculptedLimb(0.16, 0.14, 0.52, shirtMat, 0.18);
            rightArm.position.set(0.66, 2.44, 0);
            playerTorsoGroup.add(rightArm);

            rightForeArm = createSculptedLimb(0.13, 0.11, 0.48, skinMat, 0.14);
            rightForeArm.position.set(0, -0.52, 0);
            rightArm.add(rightForeArm);

            // Articulated Legs
            leftLeg = createSculptedLimb(0.21, 0.17, 0.62, pantsMat, 0.21);
            leftLeg.position.set(-0.26, 1.28, 0);
            playerGroup.add(leftLeg);

            leftShin = createSculptedLimb(0.16, 0.13, 0.58, pantsMat, 0.17);
            leftShin.position.set(0, -0.62, 0);
            leftLeg.add(leftShin);

            const bootGeo = new THREE.BoxGeometry(0.28, 0.24, 0.46);
            const leftBoot = new THREE.Mesh(bootGeo, leatherMat);
            leftBoot.position.set(0, -0.56, -0.08);
            leftBoot.castShadow = true;
            leftShin.add(leftBoot);

            rightLeg = createSculptedLimb(0.21, 0.17, 0.62, pantsMat, 0.21);
            rightLeg.position.set(0.26, 1.28, 0);
            playerGroup.add(rightLeg);

            rightShin = createSculptedLimb(0.16, 0.13, 0.58, pantsMat, 0.17);
            rightShin.position.set(0, -0.62, 0);
            rightLeg.add(rightShin);

            const rightBoot = new THREE.Mesh(bootGeo, leatherMat);
            rightBoot.position.set(0, -0.56, -0.08);
            rightBoot.castShadow = true;
            rightShin.add(rightBoot);

            // Runic Shield Geodesic Aura (Hidden until Shield Power-Up collected)
            const shieldGeo = new THREE.IcosahedronGeometry(2.05, 1);
            shieldAuraMesh = new THREE.Mesh(shieldGeo, materials.shieldOrb);
            shieldAuraMesh.position.set(0, 1.75, 0);
            shieldAuraMesh.visible = false;
            playerGroup.add(shieldAuraMesh);
        }

        // --- Create Player 2 / AI Rival Character (Crimson & Obsidian Outfit) ---
        function createRivalCharacter() {
            rivalObj.group = new THREE.Group();
            rivalObj.group.position.set(LANES[2], 0, 0);
            scene.add(rivalObj.group);

            rivalObj.torsoGroup = new THREE.Group();
            rivalObj.group.add(rivalObj.torsoGroup);

            const skinMat = new THREE.MeshStandardMaterial({ color: 0xfdba74, roughness: 0.55 });
            const crimsonVestMat = new THREE.MeshStandardMaterial({
                color: 0x991b1b,
                bumpMap: textures.fabricBump,
                bumpScale: 0.04,
                roughness: 0.55
            });
            const darkShirtMat = new THREE.MeshStandardMaterial({
                color: 0x1e293b,
                bumpMap: textures.fabricBump,
                bumpScale: 0.03,
                roughness: 0.75
            });
            const obsidianPantsMat = new THREE.MeshStandardMaterial({
                color: 0x0f172a,
                bumpMap: textures.fabricBump,
                bumpScale: 0.04,
                roughness: 0.7
            });
            const rivalLeatherMat = new THREE.MeshStandardMaterial({
                map: textures.woodMap,
                bumpMap: textures.fabricBump,
                bumpScale: 0.05,
                color: 0x3b0764,
                roughness: 0.45
            });

            const pelvisMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.44, 0.38, 0.36, 14), obsidianPantsMat);
            pelvisMesh.position.y = 1.32;
            pelvisMesh.castShadow = true;
            rivalObj.torsoGroup.add(pelvisMesh);

            const beltMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.46, 0.46, 0.14, 16), rivalLeatherMat);
            beltMesh.position.y = 1.46;
            rivalObj.torsoGroup.add(beltMesh);

            const torsoMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.52, 0.43, 1.05, 16), crimsonVestMat);
            torsoMesh.position.y = 2.02;
            torsoMesh.castShadow = true;
            rivalObj.torsoGroup.add(torsoMesh);

            const shoulderBridgeGeo = new THREE.CylinderGeometry(0.24, 0.24, 1.18, 12);
            shoulderBridgeGeo.rotateZ(Math.PI / 2);
            const shoulderBridge = new THREE.Mesh(shoulderBridgeGeo, darkShirtMat);
            shoulderBridge.position.set(0, 2.45, 0);
            rivalObj.torsoGroup.add(shoulderBridge);

            rivalObj.pack = new THREE.Group();
            rivalObj.pack.position.set(0, 2.02, 0.44);
            rivalObj.torsoGroup.add(rivalObj.pack);

            const packMain = new THREE.Mesh(new THREE.BoxGeometry(0.72, 0.82, 0.36), rivalLeatherMat);
            packMain.castShadow = true;
            rivalObj.pack.add(packMain);

            const bedrollGeo = new THREE.CylinderGeometry(0.14, 0.14, 0.78, 12);
            bedrollGeo.rotateZ(Math.PI / 2);
            const bedroll = new THREE.Mesh(bedrollGeo, crimsonVestMat);
            bedroll.position.set(0, 0.48, 0);
            rivalObj.pack.add(bedroll);

            rivalObj.head = new THREE.Group();
            rivalObj.head.position.set(0, 2.92, 0);
            rivalObj.torsoGroup.add(rivalObj.head);

            const neckMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.21, 0.28, 12), skinMat);
            neckMesh.position.y = -0.22;
            rivalObj.head.add(neckMesh);

            const headGeo = new THREE.SphereGeometry(0.38, 16, 16);
            headGeo.scale(0.95, 1.08, 0.95);
            const headMesh = new THREE.Mesh(headGeo, skinMat);
            headMesh.castShadow = true;
            rivalObj.head.add(headMesh);

            rivalObj.fedora = buildFedoraHatMesh(crimsonVestMat);
            rivalObj.fedora.position.y = 0.26;
            rivalObj.head.add(rivalObj.fedora);

            rivalObj.leftArm = createSculptedLimb(0.16, 0.14, 0.52, darkShirtMat, 0.18);
            rivalObj.leftArm.position.set(-0.66, 2.44, 0);
            rivalObj.torsoGroup.add(rivalObj.leftArm);

            rivalObj.leftForeArm = createSculptedLimb(0.13, 0.11, 0.48, skinMat, 0.14);
            rivalObj.leftForeArm.position.set(0, -0.52, 0);
            rivalObj.leftArm.add(rivalObj.leftForeArm);

            rivalObj.rightArm = createSculptedLimb(0.16, 0.14, 0.52, darkShirtMat, 0.18);
            rivalObj.rightArm.position.set(0.66, 2.44, 0);
            rivalObj.torsoGroup.add(rivalObj.rightArm);

            rivalObj.rightForeArm = createSculptedLimb(0.13, 0.11, 0.48, skinMat, 0.14);
            rivalObj.rightForeArm.position.set(0, -0.52, 0);
            rivalObj.rightArm.add(rivalObj.rightForeArm);

            rivalObj.leftLeg = createSculptedLimb(0.21, 0.17, 0.62, obsidianPantsMat, 0.21);
            rivalObj.leftLeg.position.set(-0.26, 1.28, 0);
            rivalObj.group.add(rivalObj.leftLeg);

            rivalObj.leftShin = createSculptedLimb(0.16, 0.13, 0.58, obsidianPantsMat, 0.17);
            rivalObj.leftShin.position.set(0, -0.62, 0);
            rivalObj.leftLeg.add(rivalObj.leftShin);

            const bootGeo = new THREE.BoxGeometry(0.28, 0.24, 0.46);
            const leftBoot = new THREE.Mesh(bootGeo, rivalLeatherMat);
            leftBoot.position.set(0, -0.56, -0.08);
            rivalObj.leftShin.add(leftBoot);

            rivalObj.rightLeg = createSculptedLimb(0.21, 0.17, 0.62, obsidianPantsMat, 0.21);
            rivalObj.rightLeg.position.set(0.26, 1.28, 0);
            rivalObj.group.add(rivalObj.rightLeg);

            rivalObj.rightShin = createSculptedLimb(0.16, 0.13, 0.58, obsidianPantsMat, 0.17);
            rivalObj.rightShin.position.set(0, -0.62, 0);
            rivalObj.rightLeg.add(rivalObj.rightShin);

            const rightBoot = new THREE.Mesh(bootGeo, rivalLeatherMat);
            rightBoot.position.set(0, -0.56, -0.08);
            rivalObj.rightShin.add(rightBoot);
        }

        // --- Living Jungle Trees & Swaying Vines ---
        function createJungleTree() {
            const treeGroup = new THREE.Group();

            const trunkGeo = new THREE.CylinderGeometry(0.55, 0.95, 9.5, 7);
            const trunkMesh = new THREE.Mesh(trunkGeo, materials.obstacleWood);
            trunkMesh.position.y = 3.2;
            trunkMesh.rotation.z = (Math.random() - 0.5) * 0.18;
            trunkMesh.castShadow = true;
            treeGroup.add(trunkMesh);

            const canopyGroup = new THREE.Group();
            const canopyPositions = [
                { x: 0, y: 8.5, z: 0, r: 3.2, mat: materials.foliageDark },
                { x: -1.6, y: 7.4, z: 0.8, r: 2.4, mat: materials.foliageLight },
                { x: 1.6, y: 7.6, z: -0.7, r: 2.5, mat: materials.foliageLight },
                { x: 0, y: 9.8, z: 0.4, r: 2.3, mat: materials.foliageLight }
            ];
            canopyPositions.forEach(cp => {
                const leafGeo = new THREE.DodecahedronGeometry(cp.r, 1);
                leafGeo.scale(1.1, 0.72, 1.1);
                const leafMesh = new THREE.Mesh(leafGeo, cp.mat);
                leafMesh.position.set(cp.x, cp.y, cp.z);
                leafMesh.castShadow = true;
                canopyGroup.add(leafMesh);
            });
            treeGroup.add(canopyGroup);
            swayingFoliage.push({ mesh: canopyGroup, phase: Math.random() * Math.PI * 2, amp: 0.045 });

            return treeGroup;
        }

        function createTrackSegment(zPos) {
            const segGroup = new THREE.Group();
            segGroup.position.z = zPos;

            // Main Cracked Stone Bridge Deck
            const floorGeo = new THREE.BoxGeometry(11.4, 1.2, SEGMENT_LENGTH);
            const floorMesh = new THREE.Mesh(floorGeo, materials.stoneFloor);
            floorMesh.position.y = -0.6;
            floorMesh.receiveShadow = true;
            segGroup.add(floorMesh);

            // Golden Engraved Lane Dividers
            const dividerGeo = new THREE.BoxGeometry(0.16, 0.05, SEGMENT_LENGTH);
            const divLeft = new THREE.Mesh(dividerGeo, materials.goldTrim);
            divLeft.position.set(-LANE_WIDTH / 2, 0.025, 0);
            segGroup.add(divLeft);

            const divRight = new THREE.Mesh(dividerGeo, materials.goldTrim);
            divRight.position.set(LANE_WIDTH / 2, 0.025, 0);
            segGroup.add(divRight);

            // Weathered Side Curbs
            const curbGeo = new THREE.BoxGeometry(0.85, 0.7, SEGMENT_LENGTH);
            const leftCurb = new THREE.Mesh(curbGeo, materials.stoneTrim);
            leftCurb.position.set(-5.55, 0.35, 0);
            leftCurb.receiveShadow = true;
            segGroup.add(leftCurb);

            const rightCurb = new THREE.Mesh(curbGeo, materials.stoneTrim);
            rightCurb.position.set(5.55, 0.35, 0);
            rightCurb.receiveShadow = true;
            segGroup.add(rightCurb);

            const colBaseGeo = new THREE.BoxGeometry(1.3, 1.1, 1.3);
            const colShaftGeo = new THREE.CylinderGeometry(0.46, 0.54, 4.6, 8);
            const brazierGeo = new THREE.CylinderGeometry(0.68, 0.35, 0.5, 8);
            const flameGeo = new THREE.OctahedronGeometry(0.48, 0);

            segGroup.flames = [];

            [-1, 1].forEach(side => {
                const xPos = side * 5.65;

                const colBase = new THREE.Mesh(colBaseGeo, materials.mossStone);
                colBase.position.set(xPos, 0.55, 0);
                segGroup.add(colBase);

                const colShaft = new THREE.Mesh(colShaftGeo, materials.stoneTrim);
                colShaft.position.set(xPos, 3.1, 0);
                colShaft.castShadow = true;
                colShaft.receiveShadow = true;
                segGroup.add(colShaft);

                const brazier = new THREE.Mesh(brazierGeo, materials.ironBand);
                brazier.position.set(xPos, 5.5, 0);
                segGroup.add(brazier);

                const flame = new THREE.Mesh(flameGeo, materials.flame);
                flame.position.set(xPos, 6.0, 0);
                segGroup.add(flame);
                segGroup.flames.push(flame);

                // Hanging Vines with Wind Sway Physics
                for (let v = 0; v < 2; v++) {
                    const vineLen = 1.8 + Math.random() * 1.8;
                    const vineGeo = new THREE.CylinderGeometry(0.05, 0.02, vineLen, 5);
                    vineGeo.translate(0, -vineLen / 2, 0);
                    const vine = new THREE.Mesh(vineGeo, materials.foliageLight);
                    vine.position.set(xPos - side * 0.4, 4.6, (v - 0.5) * 1.2);
                    segGroup.add(vine);
                    swayingFoliage.push({ mesh: vine, phase: Math.random() * Math.PI * 2, amp: 0.14 });
                }

                const tree = createJungleTree();
                tree.position.set(side * (10.5 + Math.random() * 4.5), -3.5, (Math.random() - 0.5) * 12);
                tree.rotation.y = Math.random() * Math.PI * 2;
                segGroup.add(tree);
            });

            scene.add(segGroup);
            return segGroup;
        }

        function createInitialTrack() {
            for (let i = 0; i < NUM_SEGMENTS; i++) {
                const zPos = 10 - i * SEGMENT_LENGTH;
                trackSegments.push(createTrackSegment(zPos));
            }
        }

        // --- Ground Obstacles & Crumbling Chasm Tiles ---
        function buildObstacleMesh(type) {
            const group = new THREE.Group();

            if (type === 'LOW') {
                const rollerGroup = new THREE.Group();
                rollerGroup.position.y = 0.65;
                group.add(rollerGroup);
                group.roller = rollerGroup;

                const logGeo = new THREE.CylinderGeometry(0.54, 0.54, 2.8, 16);
                logGeo.rotateZ(Math.PI / 2);
                const logMesh = new THREE.Mesh(logGeo, materials.obstacleWood);
                logMesh.castShadow = true;
                rollerGroup.add(logMesh);

                const bandGeo = new THREE.CylinderGeometry(0.57, 0.57, 0.22, 16);
                bandGeo.rotateZ(Math.PI / 2);
                [-1.05, 0, 1.05].forEach(bx => {
                    const band = new THREE.Mesh(bandGeo, materials.ironBand);
                    band.position.x = bx;
                    rollerGroup.add(band);
                });

                const spikeGeo = new THREE.ConeGeometry(0.14, 0.44, 6);
                for (let sx = -0.85; sx <= 0.85; sx += 0.55) {
                    for (let angle = 0; angle < Math.PI * 2; angle += Math.PI / 2) {
                        const spike = new THREE.Mesh(spikeGeo, materials.obstacleSpike);
                        spike.position.set(sx, Math.cos(angle) * 0.65, Math.sin(angle) * 0.65);
                        spike.rotation.x = angle;
                        rollerGroup.add(spike);
                    }
                }

            } else if (type === 'HIGH') {
                const postGeo = new THREE.BoxGeometry(0.45, 4.6, 0.55);
                [-1.28, 1.28].forEach(px => {
                    const post = new THREE.Mesh(postGeo, materials.stoneTrim);
                    post.position.set(px, 2.3, 0);
                    post.castShadow = true;
                    group.add(post);
                });

                const headerGeo = new THREE.BoxGeometry(3.05, 2.35, 0.72);
                const header = new THREE.Mesh(headerGeo, materials.mossStone);
                header.position.y = 3.05;
                header.castShadow = true;
                group.add(header);

                const runeBarGeo = new THREE.BoxGeometry(2.6, 0.16, 0.78);
                const runeBar = new THREE.Mesh(runeBarGeo, materials.runeGlow);
                runeBar.position.y = 2.05;
                group.add(runeBar);

                for (let rx = -0.9; rx <= 0.9; rx += 0.45) {
                    const glyphGeo = new THREE.OctahedronGeometry(0.22, 0);
                    const glyph = new THREE.Mesh(glyphGeo, materials.runeGlow);
                    glyph.position.set(rx, 2.85, 0.35);
                    group.add(glyph);
                }

            } else if (type === 'FULL') {
                const pedestalGeo = new THREE.BoxGeometry(2.45, 1.2, 1.7);
                const pedestal = new THREE.Mesh(pedestalGeo, materials.stoneTrim);
                pedestal.position.y = 0.6;
                pedestal.castShadow = true;
                group.add(pedestal);

                const bodyGeo = new THREE.BoxGeometry(2.15, 4.2, 1.45);
                const body = new THREE.Mesh(bodyGeo, materials.totemStone);
                body.position.y = 3.3;
                body.castShadow = true;
                group.add(body);

                const browGeo = new THREE.BoxGeometry(2.35, 0.42, 1.65);
                const brow = new THREE.Mesh(browGeo, materials.goldTrim);
                brow.position.set(0, 4.35, 0.08);
                group.add(brow);

                const eyeGeo = new THREE.SphereGeometry(0.22, 8, 8);
                [-0.52, 0.52].forEach(ex => {
                    const eye = new THREE.Mesh(eyeGeo, materials.totemEyes);
                    eye.position.set(ex, 3.9, 0.72);
                    group.add(eye);
                });

                const hornGeo = new THREE.ConeGeometry(0.45, 1.3, 4);
                [-0.85, 0, 0.85].forEach(hx => {
                    const horn = new THREE.Mesh(hornGeo, materials.goldTrim);
                    horn.position.set(hx, 6.0, 0);
                    horn.rotation.y = Math.PI / 4;
                    group.add(horn);
                });
            }

            return group;
        }

        // --- Phase 1: Winged Temple Gargoyles & Spinning Chakram Aerial Threats ---
        function buildAerialThreatMesh(kind) {
            const root = new THREE.Group();

            if (kind === 'GARGOYLE') {
                // Articulated Horned Gargoyle with Flapping Wings
                const torso = new THREE.Mesh(new THREE.DodecahedronGeometry(0.62, 0), materials.gargoyleBody);
                torso.castShadow = true;
                root.add(torso);

                const head = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.55, 0.65), materials.gargoyleBody);
                head.position.set(0, 0.35, 0.45);
                root.add(head);

                // Glowing Red Eyes
                const eyeGeo = new THREE.SphereGeometry(0.11, 8, 8);
                [-0.16, 0.16].forEach(ex => {
                    const eye = new THREE.Mesh(eyeGeo, materials.crimsonGlow);
                    eye.position.set(ex, 0.42, 0.76);
                    root.add(eye);
                });

                // Curved Stone Horns
                const hornGeo = new THREE.ConeGeometry(0.12, 0.55, 5);
                [-0.22, 0.22].forEach(hx => {
                    const horn = new THREE.Mesh(hornGeo, materials.goldTrim);
                    horn.position.set(hx, 0.78, 0.38);
                    horn.rotation.x = -0.35;
                    root.add(horn);
                });

                // Articulated Left & Right Wings
                const wingShapeGeo = new THREE.BoxGeometry(1.65, 0.08, 0.85);
                wingShapeGeo.translate(0.82, 0, 0);
                const rightWing = new THREE.Mesh(wingShapeGeo, materials.totemStone);
                rightWing.position.set(0.35, 0.15, 0);
                root.add(rightWing);

                const leftWingGeo = new THREE.BoxGeometry(1.65, 0.08, 0.85);
                leftWingGeo.translate(-0.82, 0, 0);
                const leftWing = new THREE.Mesh(leftWingGeo, materials.totemStone);
                leftWing.position.set(-0.35, 0.15, 0);
                root.add(leftWing);

                root.leftWing = leftWing;
                root.rightWing = rightWing;

            } else {
                // Spinning Metallic Dart Chakram
                const spinner = new THREE.Group();
                root.add(spinner);
                root.spinner = spinner;

                const ring = new THREE.Mesh(new THREE.TorusGeometry(0.95, 0.12, 8, 24), materials.obstacleSpike);
                ring.rotation.x = Math.PI / 2;
                spinner.add(ring);

                const core = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.42, 0.16, 12), materials.crimsonGlow);
                spinner.add(core);

                const bladeGeo = new THREE.ConeGeometry(0.18, 0.48, 4);
                for (let i = 0; i < 8; i++) {
                    const angle = (i / 8) * Math.PI * 2;
                    const tooth = new THREE.Mesh(bladeGeo, materials.goldTrim);
                    tooth.position.set(Math.cos(angle) * 1.12, 0, Math.sin(angle) * 1.12);
                    tooth.rotation.z = -Math.PI / 2;
                    tooth.rotation.y = -angle;
                    spinner.add(tooth);
                }
            }

            return root;
        }

        function spawnAerialThreat(zPos) {
            const lane = Math.floor(Math.random() * 3);
            const kind = Math.random() < 0.62 ? 'GARGOYLE' : 'CHAKRAM';
            const mesh = buildAerialThreatMesh(kind);

            const startY = 8.2;
            const targetSwoopY = 1.72; // Dives right at Explorer's head/chest height -> Slide under or Whip!
            mesh.position.set(LANES[lane], startY, zPos);
            scene.add(mesh);

            // Lock-on Warning Reticle on the Bridge Floor
            const reticleGroup = new THREE.Group();
            const outerRing = new THREE.Mesh(new THREE.RingGeometry(0.95, 1.25, 24), materials.warningReticle);
            outerRing.rotation.x = -Math.PI / 2;
            const innerCross = new THREE.Mesh(new THREE.RingGeometry(0.2, 0.42, 16), materials.warningReticle);
            innerCross.rotation.x = -Math.PI / 2;
            reticleGroup.add(outerRing, innerCross);
            reticleGroup.position.set(LANES[lane], 0.06, zPos + 15);
            scene.add(reticleGroup);

            aerialThreats.push({
                mesh,
                reticle: reticleGroup,
                lane,
                kind,
                startY,
                targetSwoopY,
                speedMultiplier: 1.52,
                warned: false,
                nearMissAwarded: false
            });
        }

        // --- Crumbling Magma Chasm Tile Spawner ---
        function spawnCrumblingTile(lane, zPos) {
            const group = new THREE.Group();
            group.position.set(LANES[lane], 0, zPos);

            // Dark Pit Void underneath
            const pitMesh = new THREE.Mesh(new THREE.PlaneGeometry(2.9, 5.2), materials.chasmVoid);
            pitMesh.rotation.x = -Math.PI / 2;
            pitMesh.position.y = 0.02;
            group.add(pitMesh);

            // Unstable Cracked Magma Slab on top
            const slabMesh = new THREE.Mesh(new THREE.BoxGeometry(2.85, 0.35, 5.0), materials.crumblingTile);
            slabMesh.position.y = 0.05;
            group.add(slabMesh);

            scene.add(group);
            crumblingTiles.push({
                group,
                slabMesh,
                lane,
                falling: false,
                fallY: 0.05,
                vy: 0
            });
        }

        function buildSunRelicMesh() {
            const relicGroup = new THREE.Group();
            const ringMesh = new THREE.Mesh(new THREE.TorusGeometry(0.48, 0.09, 8, 16), materials.coinGold);
            relicGroup.add(ringMesh);
            const coreMesh = new THREE.Mesh(new THREE.OctahedronGeometry(0.32, 0), materials.coinGold);
            relicGroup.add(coreMesh);
            return relicGroup;
        }

        function spawnPowerupOrb(lane, zPos) {
            const pType = Math.random() < 0.5 ? 'SHIELD' : 'MAGNET';
            const group = new THREE.Group();

            if (pType === 'SHIELD') {
                const outer = new THREE.Mesh(new THREE.IcosahedronGeometry(0.68, 1), materials.shieldOrb);
                const inner = new THREE.Mesh(new THREE.OctahedronGeometry(0.42, 0), materials.runeGlow);
                group.add(outer, inner);
            } else {
                const ring = new THREE.Mesh(new THREE.TorusGeometry(0.55, 0.16, 10, 20), materials.magnetOrb);
                const core = new THREE.Mesh(new THREE.OctahedronGeometry(0.35, 0), materials.goldTrim);
                group.add(ring, core);
            }

            group.position.set(LANES[lane], 1.65, zPos);
            scene.add(group);
            powerups.push({ mesh: group, lane, type: pType });
        }

        function spawnRow(zPos) {
            const laneIndices = [0, 1, 2];
            laneIndices.sort(() => Math.random() - 0.5);

            // 22% chance to spawn a Crumbling Magma Chasm Tile in one lane
            if (Math.random() < 0.22 && zPos < -70) {
                const chasmLane = laneIndices.pop();
                spawnCrumblingTile(chasmLane, zPos);
            }

            const obstacleCount = Math.min(laneIndices.length - 1, Math.random() < 0.55 ? 2 : 1);
            const obstacleTypes = ['LOW', 'HIGH', 'FULL'];
            const usedLanes = new Set();

            for (let i = 0; i < obstacleCount; i++) {
                const lane = laneIndices[i];
                const type = obstacleTypes[Math.floor(Math.random() * obstacleTypes.length)];
                const mesh = buildObstacleMesh(type);
                mesh.position.set(LANES[lane], 0, zPos);
                scene.add(mesh);

                obstacles.push({
                    mesh,
                    lane,
                    type
                });
                usedLanes.add(lane);
            }

            const freeLane = laneIndices[obstacleCount] !== undefined ? laneIndices[obstacleCount] : 1;

            // 16% chance to spawn a Shield or Magnet Power-Up in the free lane
            if (Math.random() < 0.16 && zPos < -80) {
                spawnPowerupOrb(freeLane, zPos);
                return;
            }

            const isCoinOverLowHurdle = usedLanes.has(freeLane);
            for (let c = 0; c < 5; c++) {
                const coinMesh = buildSunRelicMesh();
                const coinZ = zPos + (c - 2) * 2.4;
                let coinY = 1.4;
                if (isCoinOverLowHurdle && Math.abs(c - 2) <= 1) {
                    coinY = 3.25;
                }
                coinMesh.position.set(LANES[freeLane], coinY, coinZ);
                scene.add(coinMesh);

                activeCoins.push({
                    mesh: coinMesh,
                    lane: freeLane,
                    collected: false
                });
            }
        }

        // --- Floating 2D/3D Combat Popup Text ---
        function spawnCombatPopup(text, colorClass = 'text-amber-300') {
            const container = document.getElementById('combat-text-layer');
            const el = document.createElement('div');
            el.className = `floating-combat-text temple-font font-black text-base sm:text-xl tracking-wider ${colorClass}`;
            el.style.left = '50%';
            el.style.top = '42%';
            el.textContent = text;
            container.appendChild(el);
            setTimeout(() => el.remove(), 1050);
        }

        // --- Particle Systems: Shatter Debris, Footstep Dust, Sparks & Coin Burst ---
        function createShatterExplosion(position, colorMat = materials.totemStone) {
            const shardGeo = new THREE.DodecahedronGeometry(0.28, 0);
            for (let i = 0; i < 15; i++) {
                const mat = i % 3 === 0 ? materials.ember : colorMat;
                const shard = new THREE.Mesh(shardGeo, mat);
                shard.position.copy(position);
                shard.position.y += 1.2;
                const vel = new THREE.Vector3(
                    (Math.random() - 0.5) * 18,
                    Math.random() * 12 + 4,
                    (Math.random() - 0.5) * 16
                );
                scene.add(shard);
                particles.push({
                    mesh: shard,
                    vel,
                    gravity: true,
                    rotSpeed: (Math.random() - 0.5) * 14,
                    life: 0.75
                });
            }
        }

        function createFootstepDust(x, y, z, count = 3) {
            const dustGeo = new THREE.DodecahedronGeometry(0.16, 0);
            for (let i = 0; i < count; i++) {
                const puff = new THREE.Mesh(dustGeo, materials.dust);
                puff.position.set(
                    x + (Math.random() - 0.5) * 0.45,
                    y + 0.12,
                    z + 0.35 + Math.random() * 0.3
                );
                const vel = new THREE.Vector3(
                    (Math.random() - 0.5) * 2.4,
                    Math.random() * 2.2 + 0.6,
                    Math.random() * 4 + 2
                );
                scene.add(puff);
                particles.push({ mesh: puff, vel, gravity: false, rotSpeed: 3, life: 0.35 });
            }
        }

        function createCoinBurst(position) {
            const geo = new THREE.OctahedronGeometry(0.16, 0);
            for (let i = 0; i < 8; i++) {
                const p = new THREE.Mesh(geo, materials.coinGold);
                p.position.copy(position);
                const vel = new THREE.Vector3(
                    (Math.random() - 0.5) * 8,
                    Math.random() * 6 + 2,
                    (Math.random() - 0.5) * 8
                );
                scene.add(p);
                particles.push({ mesh: p, vel, gravity: false, rotSpeed: 6, life: 0.45 });
            }
        }

        function updateTorchParticles(dt, moveDist) {
            if (Math.random() < 0.65) {
                const seg = trackSegments[Math.floor(Math.random() * trackSegments.length)];
                if (seg && seg.position.z > -90 && seg.position.z < 10) {
                    const side = Math.random() > 0.5 ? 1 : -1;
                    const emberGeo = new THREE.BoxGeometry(0.14, 0.14, 0.14);
                    const emberMesh = new THREE.Mesh(emberGeo, materials.ember);
                    emberMesh.position.set(
                        side * 5.65 + (Math.random() - 0.5) * 0.4,
                        6.1,
                        seg.position.z + (Math.random() - 0.5) * 0.4
                    );
                    scene.add(emberMesh);
                    torchEmbers.push({
                        mesh: emberMesh,
                        vy: 2.2 + Math.random() * 2.0,
                        vx: (Math.random() - 0.5) * 1.2,
                        life: 0.65
                    });
                }
            }

            for (let i = torchEmbers.length - 1; i >= 0; i--) {
                const e = torchEmbers[i];
                e.life -= dt;
                e.mesh.position.y += e.vy * dt;
                e.mesh.position.x += e.vx * dt;
                e.mesh.position.z += moveDist;
                e.mesh.scale.setScalar(Math.max(0.01, e.life * 1.5));
                if (e.life <= 0) {
                    scene.remove(e.mesh);
                    torchEmbers.splice(i, 1);
                }
            }
        }

        // --- Phase 1B: Explorer's Golden Energy Whip Strike ---
        function triggerWhipStrike() {
            if (gameState !== 'PLAYING' || whipCooldown > 0) return;

            whipCooldown = 0.36;
            whipAnimTimer = 0.25;
            sfx.playWhipCrack();
            highlightButton('ctrl-whip');

            if (activeWhipMesh) {
                playerGroup.remove(activeWhipMesh);
            }

            // Build 3D Curved Golden Energy Whip Arc in front of Explorer
            const curve = new THREE.QuadraticBezierCurve3(
                new THREE.Vector3(0.6, 1.85, -0.2),
                new THREE.Vector3(1.6, 2.5, -7.5),
                new THREE.Vector3(0.0, 1.55, -16.5)
            );
            const whipGeo = new THREE.TubeGeometry(curve, 16, 0.11, 8, false);
            activeWhipMesh = new THREE.Mesh(whipGeo, materials.whipEnergy);
            playerGroup.add(activeWhipMesh);

            let hitSomething = false;
            const p1Z = playerGroup.position.z;

            // 1. Check Aerial Swooping Threats in Whip Range
            for (let i = aerialThreats.length - 1; i >= 0; i--) {
                const threat = aerialThreats[i];
                const distZ = threat.mesh.position.z - p1Z;
                const distX = Math.abs(threat.mesh.position.x - playerGroup.position.x);

                if (distZ < 2.5 && distZ > -24.0 && distX < 3.6) {
                    createShatterExplosion(threat.mesh.position, materials.gargoyleBody);
                    scene.remove(threat.mesh);
                    scene.remove(threat.reticle);
                    aerialThreats.splice(i, 1);

                    aerialKills++;
                    coins += 5;
                    score += 50;
                    p1RaceZOffset = Math.max(-5.5, p1RaceZOffset - 0.85); // Speed surge forward!
                    cameraShake = 0.45;
                    hitSomething = true;
                    sfx.playShatter();
                    spawnCombatPopup('⚡ P1 +50 WHIP SHATTER! (SPEED SURGE)', 'text-yellow-300');
                }
            }

            // 2. Check Ground Obstacles in Current Lane within Whip Range
            for (let i = obstacles.length - 1; i >= 0; i--) {
                const obs = obstacles[i];
                const distZ = obs.mesh.position.z - p1Z;
                const distX = Math.abs(obs.mesh.position.x - playerGroup.position.x);

                if (distZ < 2.0 && distZ > -17.5 && distX < 2.0) {
                    createShatterExplosion(obs.mesh.position, materials.totemStone);
                    scene.remove(obs.mesh);
                    obstacles.splice(i, 1);

                    aerialKills++;
                    coins += 3;
                    score += 35;
                    p1RaceZOffset = Math.max(-5.5, p1RaceZOffset - 0.55);
                    cameraShake = 0.35;
                    hitSomething = true;
                    sfx.playShatter();
                    spawnCombatPopup('💥 P1 OBSTACLE SHATTERED! (+3 GOLD)', 'text-amber-300');
                    break;
                }
            }

            if (!hitSomething) {
                showActionPill('WHIP CRACK!');
            }
        }

        // --- Player 2 / AI Rival Whip Strike ---
        function triggerRivalWhip() {
            if (gameState !== 'PLAYING' || rivalObj.whipCooldown > 0) return;

            rivalObj.whipCooldown = 0.42;
            rivalObj.whipAnimTimer = 0.25;
            sfx.playWhipCrack();

            if (rivalObj.activeWhipMesh) {
                rivalObj.group.remove(rivalObj.activeWhipMesh);
            }

            const curve = new THREE.QuadraticBezierCurve3(
                new THREE.Vector3(0.6, 1.85, -0.2),
                new THREE.Vector3(1.6, 2.5, -7.5),
                new THREE.Vector3(0.0, 1.55, -16.5)
            );
            const whipGeo = new THREE.TubeGeometry(curve, 16, 0.11, 8, false);
            rivalObj.activeWhipMesh = new THREE.Mesh(whipGeo, materials.rivalWhipEnergy);
            rivalObj.group.add(rivalObj.activeWhipMesh);

            const p2Z = rivalObj.group.position.z;

            for (let i = aerialThreats.length - 1; i >= 0; i--) {
                const threat = aerialThreats[i];
                const distZ = threat.mesh.position.z - p2Z;
                const distX = Math.abs(threat.mesh.position.x - rivalObj.group.position.x);
                if (distZ < 2.5 && distZ > -22.0 && distX < 3.4) {
                    createShatterExplosion(threat.mesh.position, materials.gargoyleBody);
                    scene.remove(threat.mesh);
                    scene.remove(threat.reticle);
                    aerialThreats.splice(i, 1);
                    rivalObj.coins += 5;
                    rivalObj.score += 50;
                    rivalObj.raceZOffset = Math.max(-5.5, rivalObj.raceZOffset - 0.8);
                    sfx.playShatter();
                    spawnCombatPopup('⚡ P2 SHATTERED GARGOYLE!', 'text-rose-300');
                    return;
                }
            }

            for (let i = obstacles.length - 1; i >= 0; i--) {
                const obs = obstacles[i];
                const distZ = obs.mesh.position.z - p2Z;
                const distX = Math.abs(obs.mesh.position.x - rivalObj.group.position.x);
                if (distZ < 2.0 && distZ > -16.0 && distX < 2.0) {
                    createShatterExplosion(obs.mesh.position, materials.totemStone);
                    scene.remove(obs.mesh);
                    obstacles.splice(i, 1);
                    rivalObj.coins += 3;
                    rivalObj.score += 35;
                    sfx.playShatter();
                    break;
                }
            }
        }

        // --- Player 1 Movement & UI Helpers ---
        function highlightButton(btnId) {
            const btn = document.getElementById(btnId);
            if (!btn) return;
            btn.classList.add('active-press');
            setTimeout(() => btn.classList.remove('active-press'), 130);
        }

        let actionPillTimeout = null;
        function showActionPill(text) {
            const pill = document.getElementById('action-pill');
            if (!pill) return;
            pill.firstElementChild.textContent = text;
            pill.style.opacity = '1';
            pill.style.transform = 'translate(-50%, 0) scale(1)';
            if (actionPillTimeout) clearTimeout(actionPillTimeout);
            actionPillTimeout = setTimeout(() => {
                pill.style.opacity = '0';
                pill.style.transform = 'translate(-50%, 0) scale(0.9)';
            }, 650);
        }

        function moveLeft() {
            if (gameState !== 'PLAYING') return;
            if (currentLaneIndex > 0) {
                currentLaneIndex--;
                sfx.playWhoosh();
            }
        }

        function moveRight() {
            if (gameState !== 'PLAYING') return;
            if (currentLaneIndex < 2) {
                currentLaneIndex++;
                sfx.playWhoosh();
            }
        }

        function triggerJump() {
            if (gameState !== 'PLAYING') return;
            if (!isJumping) {
                isSliding = false;
                slideTimer = 0;
                isJumping = true;
                playerVelocityY = JUMP_VELOCITY;
                sfx.playJump();
                createFootstepDust(playerGroup.position.x, 0, playerGroup.position.z, 5);
                showActionPill('JUMP!');
            }
        }

        function triggerSlide() {
            if (gameState !== 'PLAYING') return;
            if (isJumping) {
                playerVelocityY = -40;
            }
            isSliding = true;
            slideTimer = SLIDE_DURATION;
            sfx.playSlide();
            showActionPill('PARKOUR SLIDE!');
        }

        function updateBiomeAtmosphere(dt) {
            const stage = Math.floor(score / 300) % 3;
            const badgeName = document.getElementById('biome-name');
            const badgeIcon = document.getElementById('biome-icon');

            if (stage === 0) {
                if (badgeName && badgeName.textContent !== 'Golden Twilight') {
                    badgeName.textContent = 'Golden Twilight';
                    badgeIcon.className = 'fa-solid fa-sun text-amber-400';
                    spawnCombatPopup('🌅 BIOME: GOLDEN TWILIGHT', 'text-amber-300');
                }
                scene.fog.color.lerp(new THREE.Color(0x0c1926), dt * 1.5);
                scene.background.lerp(new THREE.Color(0x09131c), dt * 1.5);
                if (sunMesh) sunMesh.material.color.lerp(new THREE.Color(0xfbbf24), dt * 1.5);
            } else if (stage === 1) {
                if (badgeName && badgeName.textContent !== 'Bioluminescent Night') {
                    badgeName.textContent = 'Bioluminescent Night';
                    badgeIcon.className = 'fa-solid fa-moon text-cyan-400';
                    spawnCombatPopup('🌙 BIOME: BIOLUMINESCENT NIGHT', 'text-cyan-300');
                }
                scene.fog.color.lerp(new THREE.Color(0x06152d), dt * 1.5);
                scene.background.lerp(new THREE.Color(0x030914), dt * 1.5);
                if (sunMesh) sunMesh.material.color.lerp(new THREE.Color(0x38bdf8), dt * 1.5);
            } else {
                if (badgeName && badgeName.textContent !== 'Cursed Blood Moon') {
                    badgeName.textContent = 'Cursed Blood Moon';
                    badgeIcon.className = 'fa-solid fa-skull text-rose-500';
                    spawnCombatPopup('🩸 BIOME: CURSED BLOOD MOON', 'text-rose-400');
                }
                scene.fog.color.lerp(new THREE.Color(0x280911), dt * 1.5);
                scene.background.lerp(new THREE.Color(0x1a050a), dt * 1.5);
                if (sunMesh) sunMesh.material.color.lerp(new THREE.Color(0xef4444), dt * 1.5);
            }
        }

        // --- Player 2 Movement Helpers ---
        function rivalMoveLeft() {
            if (gameState !== 'PLAYING') return;
            if (rivalObj.laneIndex > 0) {
                rivalObj.laneIndex--;
                sfx.playWhoosh();
            }
        }

        function rivalMoveRight() {
            if (gameState !== 'PLAYING') return;
            if (rivalObj.laneIndex < 2) {
                rivalObj.laneIndex++;
                sfx.playWhoosh();
            }
        }

        function rivalTriggerJump() {
            if (gameState !== 'PLAYING') return;
            if (!rivalObj.isJumping) {
                rivalObj.isSliding = false;
                rivalObj.slideTimer = 0;
                rivalObj.isJumping = true;
                rivalObj.vy = JUMP_VELOCITY;
                sfx.playJump();
                createFootstepDust(rivalObj.group.position.x, 0, rivalObj.group.position.z, 4);
            }
        }

        function rivalTriggerSlide() {
            if (gameState !== 'PLAYING') return;
            if (rivalObj.isJumping) {
                rivalObj.vy = -38;
            }
            rivalObj.isSliding = true;
            rivalObj.slideTimer = SLIDE_DURATION;
            sfx.playSlide();
        }

        // --- Smart AI Bot Decision Brain (When raceMode === 'BOT') ---
        function updateSmartAIBot(dt) {
            rivalObj.aiDecisionCooldown -= dt;
            if (rivalObj.aiDecisionCooldown > 0) return;

            const botZ = rivalObj.group.position.z;
            const botLane = rivalObj.laneIndex;

            // 1. Check Incoming Aerial Threats in Bot's Lane
            for (let i = 0; i < aerialThreats.length; i++) {
                const threat = aerialThreats[i];
                const relZ = threat.mesh.position.z - botZ;
                if (threat.lane === botLane && relZ > -22 && relZ < -2) {
                    rivalObj.aiDecisionCooldown = 0.28;
                    if (Math.random() < 0.45 && rivalObj.whipCooldown <= 0) {
                        triggerRivalWhip();
                    } else {
                        rivalTriggerSlide();
                    }
                    return;
                }
            }

            // 2. Check Incoming Crumbling Chasm Tiles in Bot's Lane
            for (let i = 0; i < crumblingTiles.length; i++) {
                const ct = crumblingTiles[i];
                const relZ = ct.group.position.z - botZ;
                if (ct.lane === botLane && relZ > -18 && relZ < -2) {
                    rivalObj.aiDecisionCooldown = 0.26;
                    if (!rivalObj.isJumping && Math.random() < 0.85) {
                        rivalTriggerJump();
                    } else {
                        findSafeAILane(botZ);
                    }
                    return;
                }
            }

            // 3. Check Incoming Ground Obstacles in Bot's Lane
            for (let i = 0; i < obstacles.length; i++) {
                const obs = obstacles[i];
                const relZ = obs.mesh.position.z - botZ;
                if (obs.lane === botLane && relZ > -20 && relZ < -2) {
                    rivalObj.aiDecisionCooldown = 0.25;
                    // Small 7% human-like chance to react late so races stay dramatic!
                    if (Math.random() < 0.07) return;

                    if (obs.type === 'LOW') {
                        if (Math.random() < 0.8) rivalTriggerJump();
                        else findSafeAILane(botZ);
                    } else if (obs.type === 'HIGH') {
                        if (Math.random() < 0.82) rivalTriggerSlide();
                        else findSafeAILane(botZ);
                    } else if (obs.type === 'FULL') {
                        if (!findSafeAILane(botZ) && rivalObj.whipCooldown <= 0) {
                            triggerRivalWhip();
                        }
                    }
                    return;
                }
            }

            // 4. Opportunistically steer toward Gold Coins if safe
            for (let i = 0; i < activeCoins.length; i++) {
                const c = activeCoins[i];
                const relZ = c.mesh.position.z - botZ;
                if (relZ > -18 && relZ < -6 && c.lane !== botLane) {
                    if (isLaneSafeForAI(c.lane, botZ)) {
                        rivalObj.laneIndex = c.lane;
                        rivalObj.aiDecisionCooldown = 0.35;
                        break;
                    }
                }
            }
        }

        function isLaneSafeForAI(candidateLane, botZ) {
            for (let i = 0; i < obstacles.length; i++) {
                const o = obstacles[i];
                const relZ = o.mesh.position.z - botZ;
                if (o.lane === candidateLane && relZ > -24 && relZ < 3) return false;
            }
            for (let i = 0; i < crumblingTiles.length; i++) {
                const ct = crumblingTiles[i];
                const relZ = ct.group.position.z - botZ;
                if (ct.lane === candidateLane && relZ > -22 && relZ < 3) return false;
            }
            return true;
        }

        function findSafeAILane(botZ) {
            const candidates = [0, 1, 2].filter(l => l !== rivalObj.laneIndex);
            candidates.sort((a, b) => Math.abs(a - rivalObj.laneIndex) - Math.abs(b - rivalObj.laneIndex));
            for (const cLane of candidates) {
                if (isLaneSafeForAI(cLane, botZ)) {
                    rivalObj.laneIndex = cLane;
                    sfx.playWhoosh();
                    return true;
                }
            }
            return false;
        }
        // --- 15-Second Camera Perspective Switcher ---
        function cycleCameraPerspective(manual = false) {
            currentCamIndex = (currentCamIndex + 1) % CAMERA_ANGLES.length;
            camCycleTimer = CAM_CYCLE_INTERVAL;
            const camCfg = CAMERA_ANGLES[currentCamIndex];
            document.getElementById('cam-angle-label').textContent = `CAM: ${camCfg.name}`;
            sfx.playWhoosh();
            spawnCombatPopup(`🎥 CAMERA: ${camCfg.name}`, 'text-cyan-300');
        }

        // --- Input & Controls ---
        function setupControls() {
            // Mode Selection Cards on Start Modal
            const modeBotBtn = document.getElementById('mode-btn-bot');
            const modeLocalBtn = document.getElementById('mode-btn-local');
            const modeOnlineBtn = document.getElementById('mode-btn-online');
            const onlinePanel = document.getElementById('online-lobby-panel');

            const selectMode = (mode) => {
                raceMode = mode;
                modeBotBtn.classList.toggle('selected', mode === 'BOT');
                modeLocalBtn.classList.toggle('selected', mode === 'LOCAL_2P');
                modeOnlineBtn.classList.toggle('selected', mode === 'ONLINE');
                onlinePanel.classList.toggle('hidden', mode !== 'ONLINE');

                const p2Label = document.getElementById('p2-name-label');
                const p2Badge = document.getElementById('p2-badge-icon');
                if (mode === 'BOT') {
                    p2Label.textContent = 'Shadow Bot';
                    p2Badge.textContent = 'AI';
                } else if (mode === 'LOCAL_2P') {
                    p2Label.textContent = 'Player 2 (Keys)';
                    p2Badge.textContent = 'P2';
                } else {
                    p2Label.textContent = 'Online Rival';
                    p2Badge.textContent = 'NET';
                }
            };

            modeBotBtn.addEventListener('click', () => selectMode('BOT'));
            modeLocalBtn.addEventListener('click', () => selectMode('LOCAL_2P'));
            modeOnlineBtn.addEventListener('click', () => selectMode('ONLINE'));

            document.getElementById('btn-create-room').addEventListener('click', () => {
                if (window.RelicMultiplayer) window.RelicMultiplayer.createRoom();
            });
            document.getElementById('btn-join-room').addEventListener('click', () => {
                const code = document.getElementById('input-room-code').value;
                if (window.RelicMultiplayer) window.RelicMultiplayer.joinRoom(code);
            });

            document.getElementById('btn-menu-open').addEventListener('click', () => {
                gameState = 'MENU';
                document.getElementById('start-overlay').classList.remove('hidden');
                document.getElementById('gameover-overlay').classList.add('hidden');
            });

            const handleExitGame = () => {
                if (typeof window.exitGame === 'function') {
                    window.exitGame(context.source || 'arena', context.opponentId || '');
                } else if (typeof exitGame === 'function') {
                    exitGame(context.source || 'arena', context.opponentId || '');
                } else if (typeof navigateTo === 'function') {
                    navigateTo('games');
                } else {
                    window.location.hash = '#/app/games';
                }
            };

            const handleChangeMode = () => {
                gameState = 'MENU';
                const goOverlay = document.getElementById('gameover-overlay');
                const startOverlay = document.getElementById('start-overlay');
                if (goOverlay) goOverlay.classList.add('hidden');
                if (startOverlay) startOverlay.classList.remove('hidden');
            };

            const handleRestartGame = () => {
                const goOverlay = document.getElementById('gameover-overlay');
                if (goOverlay) goOverlay.classList.add('hidden');
                startGame();
            };

            window.relicRushExit = handleExitGame;
            window.relicRushChangeMode = handleChangeMode;
            window.relicRushRestart = handleRestartGame;

            const changeModeBtn = document.getElementById('btn-change-mode');
            if (changeModeBtn) {
                changeModeBtn.addEventListener('click', handleChangeMode);
                changeModeBtn.addEventListener('touchend', (e) => {
                    e.preventDefault();
                    handleChangeMode();
                });
            }

            document.getElementById('btn-switch-cam').addEventListener('click', () => {
                cycleCameraPerspective(true);
            });

            document.getElementById('btn-lock-cam').addEventListener('click', () => {
                autoRotateCamera = !autoRotateCamera;
                const icon = document.getElementById('icon-cam-lock');
                icon.className = autoRotateCamera ? 'fa-solid fa-rotate text-cyan-300' : 'fa-solid fa-lock text-amber-400';
                spawnCombatPopup(autoRotateCamera ? '🎥 15s AUTO-CAMERA ON' : '🔒 CAMERA ANGLE LOCKED', 'text-cyan-200');
            });

            window.addEventListener('keydown', (e) => {
                // Ignore keybinds while typing a room code
                if (document.activeElement && document.activeElement.tagName === 'INPUT') return;

                if (e.code === 'KeyC') {
                    e.preventDefault();
                    cycleCameraPerspective(true);
                    return;
                }

                if (gameState === 'MENU' || gameState === 'GAMEOVER') {
                    if (e.code === 'Space' || e.code === 'Enter') {
                        startGame();
                    }
                    return;
                }
                if (gameState !== 'PLAYING') return;

                // In LOCAL_2P Mode: WASD+F/Space controls P1, Arrow Keys + Enter/Shift/Slash controls P2!
                if (raceMode === 'LOCAL_2P') {
                    switch (e.code) {
                        // Player 1 Controls
                        case 'KeyA': e.preventDefault(); moveLeft(); highlightButton('ctrl-left'); break;
                        case 'KeyD': e.preventDefault(); moveRight(); highlightButton('ctrl-right'); break;
                        case 'KeyW':
                        case 'Space': e.preventDefault(); triggerJump(); highlightButton('ctrl-jump'); break;
                        case 'KeyS': e.preventDefault(); triggerSlide(); highlightButton('ctrl-slide'); break;
                        case 'KeyF':
                        case 'KeyE': e.preventDefault(); triggerWhipStrike(); break;

                        // Player 2 Controls (Arrow Keys + Enter/Shift)
                        case 'ArrowLeft': e.preventDefault(); rivalMoveLeft(); break;
                        case 'ArrowRight': e.preventDefault(); rivalMoveRight(); break;
                        case 'ArrowUp': e.preventDefault(); rivalTriggerJump(); break;
                        case 'ArrowDown': e.preventDefault(); rivalTriggerSlide(); break;
                        case 'Enter':
                        case 'ShiftRight':
                        case 'Slash': e.preventDefault(); triggerRivalWhip(); break;
                    }
                    return;
                }

                // In BOT or ONLINE Mode: Both WASD and Arrow Keys control Player 1
                switch (e.code) {
                    case 'ArrowLeft':
                    case 'KeyA':
                        e.preventDefault();
                        moveLeft();
                        highlightButton('ctrl-left');
                        break;
                    case 'ArrowRight':
                    case 'KeyD':
                        e.preventDefault();
                        moveRight();
                        highlightButton('ctrl-right');
                        break;
                    case 'ArrowUp':
                    case 'KeyW':
                    case 'Space':
                        e.preventDefault();
                        triggerJump();
                        highlightButton('ctrl-jump');
                        break;
                    case 'ArrowDown':
                    case 'KeyS':
                        e.preventDefault();
                        triggerSlide();
                        highlightButton('ctrl-slide');
                        break;
                    case 'KeyF':
                    case 'KeyE':
                    case 'Enter':
                        e.preventDefault();
                        triggerWhipStrike();
                        break;
                }
            });

            const bindBtn = (id, fn) => {
                const btn = document.getElementById(id);
                btn.addEventListener('pointerdown', (e) => {
                    e.preventDefault();
                    fn();
                });
            };
            bindBtn('ctrl-left', moveLeft);
            bindBtn('ctrl-right', moveRight);
            bindBtn('ctrl-jump', triggerJump);
            bindBtn('ctrl-slide', triggerSlide);
            bindBtn('ctrl-whip', triggerWhipStrike);

            const container = document.getElementById('canvas-container');
            container.addEventListener('touchstart', (e) => {
                if (e.touches.length === 1) {
                    touchStartX = e.touches[0].clientX;
                    touchStartY = e.touches[0].clientY;
                }
            }, { passive: true });

            container.addEventListener('touchend', (e) => {
                if (gameState !== 'PLAYING' || e.changedTouches.length === 0) return;
                const dx = e.changedTouches[0].clientX - touchStartX;
                const dy = e.changedTouches[0].clientY - touchStartY;
                const absX = Math.abs(dx);
                const absY = Math.abs(dy);

                if (Math.max(absX, absY) > 26) {
                    if (absX > absY) {
                        if (dx > 0) moveRight();
                        else moveLeft();
                    } else {
                        if (dy < 0) triggerJump();
                        else triggerSlide();
                    }
                }
            }, { passive: true });

            container.addEventListener('mousedown', (e) => {
                if (e.target.closest('button') || e.target.closest('input')) return;
                isDraggingCamera = true;
                prevMousePos = { x: e.clientX, y: e.clientY };
            });

            window.addEventListener('mousemove', (e) => {
                if (!isDraggingCamera) return;
                const dx = e.clientX - prevMousePos.x;
                const dy = e.clientY - prevMousePos.y;
                prevMousePos = { x: e.clientX, y: e.clientY };

                camYawOffset = Math.max(-0.85, Math.min(0.85, camYawOffset - dx * 0.0045));
                camPitchOffset = Math.max(-0.35, Math.min(0.55, camPitchOffset + dy * 0.0035));
            });

            window.addEventListener('mouseup', () => {
                isDraggingCamera = false;
            });

            document.getElementById('btn-sound').addEventListener('click', () => {
                const enabled = sfx.toggle();
                const icon = document.getElementById('icon-sound');
                icon.className = enabled ? 'fa-solid fa-volume-high text-xs' : 'fa-solid fa-volume-xmark text-xs text-slate-500';
            });

            document.getElementById('btn-start').addEventListener('click', startGame);
            const restartBtn = document.getElementById('btn-restart');
            if (restartBtn) {
                restartBtn.addEventListener('click', handleRestartGame);
                restartBtn.addEventListener('touchend', (e) => {
                    e.preventDefault();
                    handleRestartGame();
                });
            }
            
            const exitBtn = document.getElementById('btn-exit-relicrush');
            if (exitBtn) {
                exitBtn.addEventListener('click', handleExitGame);
                exitBtn.addEventListener('touchend', (e) => {
                    e.preventDefault();
                    handleExitGame();
                });
            }
            const exitResultsBtn = document.getElementById('btn-exit-results');
            if (exitResultsBtn) {
                exitResultsBtn.addEventListener('click', handleExitGame);
                exitResultsBtn.addEventListener('touchend', (e) => {
                    e.preventDefault();
                    handleExitGame();
                });
            }
        }
        // --- Start / Reset Game ---
        function startGame() {
            sfx.init();

            obstacles.forEach(o => scene.remove(o.mesh));
            obstacles.length = 0;

            aerialThreats.forEach(a => {
                scene.remove(a.mesh);
                scene.remove(a.reticle);
            });
            aerialThreats.length = 0;

            crumblingTiles.forEach(t => scene.remove(t.group));
            crumblingTiles.length = 0;

            activeCoins.forEach(c => scene.remove(c.mesh));
            activeCoins.length = 0;

            powerups.forEach(p => scene.remove(p.mesh));
            powerups.length = 0;

            particles.forEach(p => scene.remove(p.mesh));
            particles.length = 0;

            if (flyingHatMesh) {
                scene.remove(flyingHatMesh);
                flyingHatMesh = null;
            }
            fedoraGroup.visible = true;
            rivalObj.fedora.visible = true;

            // Reset Player 1 (Left-Center Lane 0)
            currentLaneIndex = 0;
            playerY = 0;
            playerVelocityY = 0;
            isJumping = false;
            isSliding = false;
            slideTimer = 0;
            whipCooldown = 0;
            whipAnimTimer = 0;
            hasShield = false;
            magnetTimer = 0;
            p1Hearts = 3;
            p1InvulnTimer = 0;
            p1RaceZOffset = 0;
            shieldAuraMesh.visible = false;

            playerGroup.position.set(LANES[0], 0, 0);
            playerGroup.rotation.set(0, 0, 0);
            playerGroup.visible = true;
            playerTorsoGroup.scale.set(1, 1, 1);
            playerTorsoGroup.position.set(0, 0, 0);
            playerTorsoGroup.rotation.set(0, 0, 0);

            // Reset Player 2 / AI Rival (Right Lane 2)
            rivalObj.laneIndex = 2;
            rivalObj.y = 0;
            rivalObj.vy = 0;
            rivalObj.isJumping = false;
            rivalObj.isSliding = false;
            rivalObj.slideTimer = 0;
            rivalObj.whipCooldown = 0;
            rivalObj.whipAnimTimer = 0;
            rivalObj.hearts = 3;
            rivalObj.invulnTimer = 0;
            rivalObj.raceZOffset = 0;
            rivalObj.score = 0;
            rivalObj.coins = 0;
            rivalObj.aiDecisionCooldown = 0;
            rivalObj.group.position.set(LANES[2], 0, 0);
            rivalObj.group.rotation.set(0, 0, 0);
            rivalObj.group.visible = true;
            rivalObj.torsoGroup.position.set(0, 0, 0);
            rivalObj.torsoGroup.rotation.set(0, 0, 0);

            // Reset 15-Second Dynamic Camera Cycle
            currentCamIndex = 0;
            camCycleTimer = CAM_CYCLE_INTERVAL;
            camYawOffset = 0;
            camPitchOffset = 0;
            document.getElementById('cam-angle-label').textContent = `CAM: ${CAMERA_ANGLES[0].name}`;

            score = 0;
            coins = 0;
            aerialKills = 0;
            currentSpeed = BASE_SPEED;
            spawnDistanceCounter = 0;
            aerialSpawnCounter = 0;
            cameraShake = 0;

            document.getElementById('aerial-warning').classList.add('hidden');
            document.getElementById('aerial-warning').classList.remove('flex');
            document.getElementById('hud-shield').classList.add('hidden');
            document.getElementById('hud-magnet').classList.add('hidden');
            updateHUD();

            for (let z = -48; z >= -220; z -= 36) {
                spawnRow(z);
            }

            document.getElementById('start-overlay').classList.add('hidden');
            document.getElementById('gameover-overlay').classList.add('hidden');

            gameState = 'PLAYING';
            clock.getDelta();
        }

        // --- Player 1 Stumble, Shield Save or Knockout ---
        function handleHazardImpact(reasonText, hazardPosition) {
            if (p1InvulnTimer > 0) return true;

            if (hasShield) {
                hasShield = false;
                shieldAuraMesh.visible = false;
                document.getElementById('hud-shield').classList.add('hidden');
                document.getElementById('hud-shield').classList.remove('inline-flex');

                sfx.playShatter();
                cameraShake = 0.55;
                if (hazardPosition) {
                    createShatterExplosion(hazardPosition, materials.runeGlow);
                }

                const flash = document.getElementById('flash-overlay');
                flash.className = 'absolute inset-0 bg-cyan-400 opacity-0 z-10';
                flash.style.opacity = '0.45';
                setTimeout(() => { flash.style.opacity = '0'; }, 240);

                spawnCombatPopup('🛡️ P1 RUNIC SHIELD SAVED YOU!', 'text-cyan-300');
                return true;
            }

            p1Hearts = Math.max(0, p1Hearts - 1);
            p1InvulnTimer = 1.65;
            p1RaceZOffset = Math.min(6.5, p1RaceZOffset + 2.8); // Knockback stumble behind P2!
            cameraShake = 0.55;
            sfx.playCrash();

            if (hazardPosition) {
                createShatterExplosion(hazardPosition, materials.totemStone);
            }

            const flash = document.getElementById('flash-overlay');
            flash.className = 'absolute inset-0 bg-red-600 opacity-0 z-10';
            flash.style.opacity = '0.42';
            setTimeout(() => { flash.style.opacity = '0'; }, 220);

            if (p1Hearts > 0) {
                spawnCombatPopup(`💥 P1 STUMBLED! (${p1Hearts} ❤️ LEFT)`, 'text-rose-400');
                updateHUD();
                return true;
            }

            // All 3 Hearts Lost -> Trigger Ragdoll Knockout & Rival Victory!
            gameState = 'CRASHING';
            crashingWho = 'P1';
            raceWinnerText = raceMode === 'BOT' ? 'SHADOW BOT WINS THE RACE!' : 'PLAYER 2 WINS THE RACE!';
            crashTimer = 0.92;
            crashVelZ = 16;
            crashVelY = 14;
            pendingCrashReason = reasonText;

            document.getElementById('aerial-warning').classList.add('hidden');
            document.getElementById('aerial-warning').classList.remove('flex');

            fedoraGroup.visible = false;
            flyingHatMesh = buildFedoraHatMesh(materials.explorerLeather);
            flyingHatMesh.position.set(playerGroup.position.x, playerGroup.position.y + 3.1, playerGroup.position.z);
            scene.add(flyingHatMesh);
            flyingHatVel.set((Math.random() - 0.5) * 6, 11, 9);

            return false;
        }

        // --- Player 2 / AI Rival Stumble or Knockout ---
        function handleRivalImpact(reasonText, hazardPosition) {
            if (rivalObj.invulnTimer > 0) return true;

            rivalObj.hearts = Math.max(0, rivalObj.hearts - 1);
            rivalObj.invulnTimer = 1.65;
            rivalObj.raceZOffset = Math.min(6.5, rivalObj.raceZOffset + 2.8); // Knocked back behind P1!
            sfx.playShatter();

            if (hazardPosition) {
                createShatterExplosion(hazardPosition, materials.totemStone);
            }

            if (rivalObj.hearts > 0) {
                spawnCombatPopup(`🔥 RIVAL STUMBLED! P1 SURGES AHEAD!`, 'text-amber-300');
                updateHUD();
                return true;
            }

            // Rival lost all 3 hearts -> Player 1 Wins the Race!
            gameState = 'CRASHING';
            crashingWho = 'P2';
            raceWinnerText = '🏆 PLAYER 1 WINS THE RACE!';
            crashTimer = 0.92;
            crashVelZ = 16;
            crashVelY = 14;
            pendingCrashReason = reasonText;

            rivalObj.fedora.visible = false;
            flyingHatMesh = buildFedoraHatMesh(materials.totemStone);
            flyingHatMesh.position.set(rivalObj.group.position.x, rivalObj.group.position.y + 3.1, rivalObj.group.position.z);
            scene.add(flyingHatMesh);
            flyingHatVel.set((Math.random() - 0.5) * 6, 11, 9);

            spawnCombatPopup('🏆 RIVAL KNOCKED OUT! P1 VICTORY!', 'text-yellow-300');
            return false;
        }

        function showGameOverModal() {
            gameState = 'GAMEOVER';
            const totalScore = Math.floor(score);
            if (totalScore > highScore) {
                highScore = totalScore;
            }

            document.getElementById('winner-banner').textContent = raceWinnerText;
            document.getElementById('crash-reason').textContent = pendingCrashReason;
            document.getElementById('final-score').textContent = `${totalScore}m`;
            document.getElementById('final-coins').textContent = coins.toLocaleString();
            document.getElementById('final-kills').textContent = aerialKills.toLocaleString();
            document.getElementById('final-p2-score').textContent = `${Math.floor(rivalObj.score)}m`;
            document.getElementById('final-p2-coins').textContent = rivalObj.coins.toLocaleString();
            document.getElementById('final-best').textContent = `${highScore}m`;
            document.getElementById('gameover-overlay').classList.remove('hidden');
        }

        function updateHUD() {
            document.getElementById('hud-score').textContent = `${String(Math.floor(score)).padStart(4, '0')}m`;
            document.getElementById('hud-coins').textContent = coins;
            document.getElementById('hud-kills').textContent = aerialKills;

            document.getElementById('p2-score').textContent = `${String(Math.floor(rivalObj.score)).padStart(4, '0')}m`;
            document.getElementById('p2-coins').textContent = rivalObj.coins;

            document.getElementById('p1-hearts').textContent = '❤️'.repeat(p1Hearts) + '🖤'.repeat(Math.max(0, 3 - p1Hearts));
            document.getElementById('p2-hearts').textContent = '❤️'.repeat(rivalObj.hearts) + '🖤'.repeat(Math.max(0, 3 - rivalObj.hearts));

            const paceMultiplier = (currentSpeed / BASE_SPEED).toFixed(1);
            document.getElementById('hud-speed').textContent = `${paceMultiplier}x PACE`;

            // Lead Calculation (Negative Z is further ahead down the temple bridge!)
            const leadMeters = (rivalObj.group.position.z - playerGroup.position.z) * 1.8;
            const leadBadge = document.getElementById('race-lead-badge');
            if (Math.abs(leadMeters) < 0.4) {
                leadBadge.textContent = '⚔️ NECK & NECK TIE!';
                leadBadge.className = 'text-amber-200';
            } else if (leadMeters > 0) {
                leadBadge.textContent = `🏁 P1 LEADING (+${leadMeters.toFixed(1)}m)`;
                leadBadge.className = 'text-amber-300';
            } else {
                const rName = raceMode === 'BOT' ? 'BOT' : 'P2';
                leadBadge.textContent = `🔥 ${rName} LEADING (+${Math.abs(leadMeters).toFixed(1)}m)`;
                leadBadge.className = 'text-rose-400';
            }

            // Update Mini Race Progress Bar Markers
            const p1BarPercent = THREE.MathUtils.clamp(50 + leadMeters * 3.5, 10, 88);
            const p2BarPercent = THREE.MathUtils.clamp(50 - leadMeters * 3.5, 10, 88);
            document.getElementById('race-bar-p1').style.left = `${p1BarPercent}%`;
            document.getElementById('race-bar-p2').style.left = `${p2BarPercent}%`;

            if (magnetTimer > 0) {
                document.getElementById('hud-magnet-time').textContent = `${magnetTimer.toFixed(1)}s`;
            }
        }

        // --- Core Gameplay Loop ---
        function updateGame(dt) {
            currentSpeed = Math.min(MAX_SPEED, currentSpeed + SPEED_ACCELERATION * dt);
            const moveDist = currentSpeed * dt;

            // --- Automatic 15-Second Camera Perspective Timer ---
            if (autoRotateCamera) {
                camCycleTimer -= dt;
                if (camCycleTimer <= 0) {
                    cycleCameraPerspective(false);
                }
                const pct = Math.max(0, (camCycleTimer / CAM_CYCLE_INTERVAL) * 100);
                document.getElementById('cam-timer-bar').style.width = `${pct}%`;
                document.getElementById('cam-timer-text').textContent = `${Math.ceil(camCycleTimer)}s`;
            } else {
                document.getElementById('cam-timer-text').textContent = 'LOCK';
            }

            // Gradually spring both racers toward baseline Z = 0 while preserving competitive lead
            p1RaceZOffset = THREE.MathUtils.lerp(p1RaceZOffset, 0, dt * 0.28);
            rivalObj.raceZOffset = THREE.MathUtils.lerp(rivalObj.raceZOffset, 0, dt * 0.28);

            score += moveDist * 0.45 * (1 - p1RaceZOffset * 0.015);
            rivalObj.score += moveDist * 0.45 * (1 - rivalObj.raceZOffset * 0.015);

            spawnDistanceCounter += moveDist;
            aerialSpawnCounter += moveDist;

            if (p1InvulnTimer > 0) {
                p1InvulnTimer -= dt;
                playerGroup.visible = Math.floor(p1InvulnTimer * 16) % 2 === 0;
            } else {
                playerGroup.visible = true;
            }

            if (rivalObj.invulnTimer > 0) {
                rivalObj.invulnTimer -= dt;
                rivalObj.group.visible = Math.floor(rivalObj.invulnTimer * 16) % 2 === 0;
            } else {
                rivalObj.group.visible = true;
            }

            updateBiomeAtmosphere(dt);

            if (riverTexture) {
                riverTexture.offset.y -= dt * (currentSpeed * 0.045);
            }

            updateTorchParticles(dt, moveDist);

            // Spawn Ground Rows
            const dynamicSpawnSpacing = Math.max(26, 36 - (currentSpeed - BASE_SPEED) * 0.22);
            if (spawnDistanceCounter >= dynamicSpawnSpacing) {
                spawnDistanceCounter = 0;
                spawnRow(-235);
            }

            // Spawn Aerial Swooping Gargoyles / Chakrams
            if (aerialSpawnCounter >= 52) {
                aerialSpawnCounter = 0;
                if (Math.random() < 0.78) {
                    spawnAerialThreat(-115);
                }
            }

            // Whip Cooldown & Visual Arc Fade (P1 & P2)
            if (whipCooldown > 0) whipCooldown -= dt;
            if (whipAnimTimer > 0) {
                whipAnimTimer -= dt;
                if (activeWhipMesh) {
                    activeWhipMesh.scale.y = 0.6 + Math.sin(whipAnimTimer * 25) * 0.5;
                    if (whipAnimTimer <= 0) {
                        playerGroup.remove(activeWhipMesh);
                        activeWhipMesh = null;
                    }
                }
            }

            if (rivalObj.whipCooldown > 0) rivalObj.whipCooldown -= dt;
            if (rivalObj.whipAnimTimer > 0) {
                rivalObj.whipAnimTimer -= dt;
                if (rivalObj.activeWhipMesh) {
                    rivalObj.activeWhipMesh.scale.y = 0.6 + Math.sin(rivalObj.whipAnimTimer * 25) * 0.5;
                    if (rivalObj.whipAnimTimer <= 0) {
                        rivalObj.group.remove(rivalObj.activeWhipMesh);
                        rivalObj.activeWhipMesh = null;
                    }
                }
            }

            // Magnet Timer
            if (magnetTimer > 0) {
                magnetTimer -= dt;
                if (magnetTimer <= 0) {
                    document.getElementById('hud-magnet').classList.add('hidden');
                    document.getElementById('hud-magnet').classList.remove('inline-flex');
                }
            }

            if (hasShield && shieldAuraMesh) {
                shieldAuraMesh.rotation.y += dt * 2.5;
                shieldAuraMesh.rotation.x += dt * 1.2;
            }

            // --- Update Player 1 Position & Pose ---
            let targetX = LANES[currentLaneIndex];
            // If P1 and P2 share the exact same lane, offset slightly side-by-side so both are clearly visible
            if (currentLaneIndex === rivalObj.laneIndex) {
                targetX -= 0.52;
            }
            const prevX = playerGroup.position.x;
            playerGroup.position.x = THREE.MathUtils.lerp(prevX, targetX, Math.min(1, dt * 14));
            playerGroup.position.z = THREE.MathUtils.lerp(playerGroup.position.z, p1RaceZOffset, dt * 6);
            const lateralDelta = targetX - playerGroup.position.x;
            playerGroup.rotation.z = -lateralDelta * 0.13;
            playerHead.rotation.y = -lateralDelta * 0.25;

            if (isJumping) {
                playerY += playerVelocityY * dt;
                playerVelocityY += GRAVITY * dt;
                if (playerY <= 0) {
                    playerY = 0;
                    playerVelocityY = 0;
                    isJumping = false;
                    cameraShake = Math.max(cameraShake, 0.22);
                    createFootstepDust(playerGroup.position.x, 0, playerGroup.position.z, 6);
                    sfx.playFootstep();
                }
            }
            playerGroup.position.y = playerY;

            if (isSliding) {
                slideTimer -= dt;
                if (Math.random() < 0.55) {
                    createFootstepDust(playerGroup.position.x, 0, playerGroup.position.z + 0.4, 1);
                }
                if (slideTimer <= 0) {
                    isSliding = false;
                }
            }

            runCycleTime += dt * (currentSpeed * 0.65);

            if (!isJumping && !isSliding) {
                const stepPhase = Math.floor(runCycleTime / Math.PI);
                if (stepPhase !== lastStepPhase) {
                    lastStepPhase = stepPhase;
                    sfx.playFootstep();
                    createFootstepDust(playerGroup.position.x, 0, playerGroup.position.z, 2);
                }
            }

            const stepBounce = Math.abs(Math.sin(runCycleTime));
            fedoraGroup.position.y = 0.26 + stepBounce * 0.035 + Math.max(0, -playerVelocityY * 0.004);
            packGroup.position.y = 2.02 + stepBounce * 0.05;
            packGroup.rotation.x = Math.sin(runCycleTime * 2) * 0.06;

            if (isSliding) {
                playerTorsoGroup.rotation.x = THREE.MathUtils.lerp(playerTorsoGroup.rotation.x, -1.05, dt * 18);
                playerTorsoGroup.position.y = THREE.MathUtils.lerp(playerTorsoGroup.position.y, -0.78, dt * 18);
                playerTorsoGroup.position.z = THREE.MathUtils.lerp(playerTorsoGroup.position.z, 0.55, dt * 18);

                leftLeg.position.y = 0.55;
                leftLeg.rotation.x = 1.42;
                leftShin.rotation.x = 0.12;

                rightLeg.position.y = 0.55;
                rightLeg.rotation.x = -0.35;
                rightShin.rotation.x = 1.45;

                leftArm.rotation.x = 0.85;
                leftForeArm.rotation.x = -0.4;
                rightArm.rotation.x = -2.1;
                rightForeArm.rotation.x = -1.1;
            } else {
                playerTorsoGroup.rotation.x = THREE.MathUtils.lerp(playerTorsoGroup.rotation.x, 0.12, dt * 15);
                playerTorsoGroup.position.y = THREE.MathUtils.lerp(playerTorsoGroup.position.y, 0.0, dt * 15);
                playerTorsoGroup.position.z = THREE.MathUtils.lerp(playerTorsoGroup.position.z, 0.0, dt * 15);
                leftLeg.position.y = 1.28;
                rightLeg.position.y = 1.28;

                if (isJumping) {
                    leftLeg.rotation.x = 0.65;
                    leftShin.rotation.x = 0.85;
                    rightLeg.rotation.x = -0.5;
                    rightShin.rotation.x = 0.45;
                    leftArm.rotation.x = -2.1;
                    leftForeArm.rotation.x = -0.5;
                    rightArm.rotation.x = whipAnimTimer > 0 ? -1.4 : -2.1;
                    rightForeArm.rotation.x = -0.5;
                } else {
                    const stride = Math.sin(runCycleTime);
                    leftLeg.rotation.x = stride * 0.95;
                    leftShin.rotation.x = Math.max(0, -stride * 1.15);
                    rightLeg.rotation.x = -stride * 0.95;
                    rightShin.rotation.x = Math.max(0, stride * 1.15);

                    leftArm.rotation.x = -stride * 0.85;
                    leftForeArm.rotation.x = -0.55 - Math.max(0, stride * 0.4);

                    if (whipAnimTimer > 0) {
                        rightArm.rotation.x = -1.65 + Math.sin(whipAnimTimer * 25) * 0.9;
                        rightForeArm.rotation.x = -0.2;
                    } else {
                        rightArm.rotation.x = stride * 0.85;
                        rightForeArm.rotation.x = -0.55 - Math.max(0, -stride * 0.4);
                    }
                }
            }

            // --- Update Player 2 / AI Rival Logic, Pose & Sync ---
            if (raceMode === 'BOT') {
                updateSmartAIBot(dt);
            } else if (raceMode === 'ONLINE' && window.RelicMultiplayer) {
                window.RelicMultiplayer.pushLocalState({
                    lane: currentLaneIndex,
                    y: playerY,
                    zOffset: p1RaceZOffset,
                    sliding: isSliding,
                    score: Math.floor(score),
                    coins: coins,
                    hearts: p1Hearts
                });
                const rem = window.RelicMultiplayer.remoteState;
                if (rem) {
                    rivalObj.laneIndex = rem.lane ?? rivalObj.laneIndex;
                    rivalObj.y = rem.y ?? rivalObj.y;
                    rivalObj.raceZOffset = rem.zOffset ?? rivalObj.raceZOffset;
                    rivalObj.isSliding = !!rem.sliding;
                    rivalObj.score = rem.score ?? rivalObj.score;
                    rivalObj.coins = rem.coins ?? rivalObj.coins;
                    rivalObj.hearts = rem.hearts ?? rivalObj.hearts;
                } else {
                    updateSmartAIBot(dt); // Fallback if partner hasn't joined yet
                }
            }

            let rTargetX = LANES[rivalObj.laneIndex];
            if (currentLaneIndex === rivalObj.laneIndex) {
                rTargetX += 0.52;
            }
            rivalObj.group.position.x = THREE.MathUtils.lerp(rivalObj.group.position.x, rTargetX, Math.min(1, dt * 13));
            rivalObj.group.position.z = THREE.MathUtils.lerp(rivalObj.group.position.z, rivalObj.raceZOffset, dt * 6);
            const rLat = rTargetX - rivalObj.group.position.x;
            rivalObj.group.rotation.z = -rLat * 0.13;

            if (rivalObj.isJumping) {
                rivalObj.y += rivalObj.vy * dt;
                rivalObj.vy += GRAVITY * dt;
                if (rivalObj.y <= 0) {
                    rivalObj.y = 0;
                    rivalObj.vy = 0;
                    rivalObj.isJumping = false;
                }
            }
            rivalObj.group.position.y = rivalObj.y;

            if (rivalObj.isSliding) {
                rivalObj.slideTimer -= dt;
                if (rivalObj.slideTimer <= 0) rivalObj.isSliding = false;
            }

            rivalObj.runCycle += dt * (currentSpeed * 0.65);
            if (rivalObj.isSliding) {
                rivalObj.torsoGroup.rotation.x = THREE.MathUtils.lerp(rivalObj.torsoGroup.rotation.x, -1.05, dt * 18);
                rivalObj.torsoGroup.position.y = THREE.MathUtils.lerp(rivalObj.torsoGroup.position.y, -0.78, dt * 18);
                rivalObj.leftLeg.position.y = 0.55;
                rivalObj.leftLeg.rotation.x = 1.42;
                rivalObj.rightLeg.position.y = 0.55;
                rivalObj.rightLeg.rotation.x = -0.35;
            } else {
                rivalObj.torsoGroup.rotation.x = THREE.MathUtils.lerp(rivalObj.torsoGroup.rotation.x, 0.12, dt * 15);
                rivalObj.torsoGroup.position.y = THREE.MathUtils.lerp(rivalObj.torsoGroup.position.y, 0.0, dt * 15);
                rivalObj.leftLeg.position.y = 1.28;
                rivalObj.rightLeg.position.y = 1.28;
                const rStride = Math.sin(rivalObj.runCycle);
                rivalObj.leftLeg.rotation.x = rStride * 0.95;
                rivalObj.leftShin.rotation.x = Math.max(0, -rStride * 1.15);
                rivalObj.rightLeg.rotation.x = -rStride * 0.95;
                rivalObj.rightShin.rotation.x = Math.max(0, rStride * 1.15);
                rivalObj.leftArm.rotation.x = -rStride * 0.85;
                rivalObj.rightArm.rotation.x = rStride * 0.85;
            }

            // Recycle Track Segments
            for (let i = 0; i < trackSegments.length; i++) {
                const seg = trackSegments[i];
                seg.position.z += moveDist;
                if (seg.flames) {
                    seg.flames.forEach((fl, idx) => {
                        fl.rotation.y += dt * 5;
                        fl.scale.y = 0.9 + Math.sin(globalTime * 16 + i + idx) * 0.25;
                    });
                }
                if (seg.position.z > 25) {
                    seg.position.z -= NUM_SEGMENTS * SEGMENT_LENGTH;
                }
            }

            // Update Crumbling Magma Chasm Tiles
            for (let i = crumblingTiles.length - 1; i >= 0; i--) {
                const ct = crumblingTiles[i];
                ct.group.position.z += moveDist;

                if (!ct.falling && ct.group.position.z > -38) {
                    ct.falling = true;
                }
                if (ct.falling) {
                    ct.slabMesh.position.x = (Math.random() - 0.5) * 0.16;
                    ct.vy -= 26 * dt;
                    ct.slabMesh.position.y += ct.vy * dt;
                    ct.slabMesh.rotation.x += dt * 1.5;
                }

                // Check Player 1 Chasm Collision
                if (Math.abs(ct.group.position.z - playerGroup.position.z) < 2.0 && currentLaneIndex === ct.lane) {
                    if (playerY < 0.45 && ct.slabMesh.position.y < -0.5) {
                        if (!handleHazardImpact('P1 plunged into a crumbling magma chasm!', ct.group.position)) return;
                    }
                }

                // Check Player 2 / AI Rival Chasm Collision
                if (Math.abs(ct.group.position.z - rivalObj.group.position.z) < 2.0 && rivalObj.laneIndex === ct.lane) {
                    if (rivalObj.y < 0.45 && ct.slabMesh.position.y < -0.5) {
                        if (!handleRivalImpact('Your rival plunged into a crumbling magma chasm!', ct.group.position)) return;
                    }
                }

                if (ct.group.position.z > 18) {
                    scene.remove(ct.group);
                    crumblingTiles.splice(i, 1);
                }
            }

            // Update Aerial Swooping Threats (Gargoyles & Chakrams)
            let anyAerialWarningActive = false;
            for (let i = aerialThreats.length - 1; i >= 0; i--) {
                const threat = aerialThreats[i];
                const threatMove = moveDist * threat.speedMultiplier;
                threat.mesh.position.z += threatMove;
                threat.reticle.position.z = threat.mesh.position.z + 10;

                const progress = THREE.MathUtils.clamp((threat.mesh.position.z + 95) / 85, 0, 1);
                threat.mesh.position.y = THREE.MathUtils.lerp(threat.startY, threat.targetSwoopY, Math.sin(progress * Math.PI * 0.5));

                if (threat.kind === 'GARGOYLE' && threat.mesh.leftWing) {
                    const flap = Math.sin(globalTime * 22 + i) * 0.68;
                    threat.mesh.leftWing.rotation.z = -flap;
                    threat.mesh.rightWing.rotation.z = flap;
                } else if (threat.mesh.spinner) {
                    threat.mesh.spinner.rotation.y += dt * 18;
                }

                threat.reticle.rotation.z += dt * 4;

                if (threat.mesh.position.z > -72 && threat.mesh.position.z < -2) {
                    anyAerialWarningActive = true;
                    if (!threat.warned) {
                        threat.warned = true;
                        sfx.playWarningScreech();
                    }
                }

                // Check Player 1 Aerial Collision or Near-Miss Duck
                if (Math.abs(threat.mesh.position.z - playerGroup.position.z) < 1.25 && currentLaneIndex === threat.lane) {
                    if (isSliding && playerY < 0.5) {
                        if (!threat.nearMissAwarded) {
                            threat.nearMissAwarded = true;
                            score += 25;
                            p1RaceZOffset = Math.max(-5.5, p1RaceZOffset - 0.65);
                            cameraShake = 0.28;
                            sfx.playWhoosh();
                            spawnCombatPopup('🔥 P1 +25 NEAR MISS DUCK! (BOOST)', 'text-cyan-300');
                        }
                    } else {
                        const label = 'A swooping Winged Gargoyle knocked out Player 1!';
                        if (!handleHazardImpact(label, threat.mesh.position)) return;
                        scene.remove(threat.mesh);
                        scene.remove(threat.reticle);
                        aerialThreats.splice(i, 1);
                        continue;
                    }
                }

                // Check Player 2 / AI Rival Aerial Collision
                if (Math.abs(threat.mesh.position.z - rivalObj.group.position.z) < 1.25 && rivalObj.laneIndex === threat.lane) {
                    if (!(rivalObj.isSliding && rivalObj.y < 0.5)) {
                        if (!handleRivalImpact('A swooping Temple Gargoyle knocked out your rival!', threat.mesh.position)) return;
                        scene.remove(threat.mesh);
                        scene.remove(threat.reticle);
                        aerialThreats.splice(i, 1);
                        continue;
                    }
                }

                if (threat.mesh.position.z > 16) {
                    scene.remove(threat.mesh);
                    scene.remove(threat.reticle);
                    aerialThreats.splice(i, 1);
                }
            }

            const warnBanner = document.getElementById('aerial-warning');
            if (anyAerialWarningActive) {
                warnBanner.classList.remove('hidden');
                warnBanner.classList.add('flex');
            } else {
                warnBanner.classList.add('hidden');
                warnBanner.classList.remove('flex');
            }

            // Move & Check Ground Obstacles for Both Racers
            for (let i = obstacles.length - 1; i >= 0; i--) {
                const obs = obstacles[i];
                obs.mesh.position.z += moveDist;

                if (obs.type === 'LOW' && obs.mesh.roller) {
                    obs.mesh.roller.rotation.x += dt * 4.5;
                }

                // Player 1 Collision Check
                if (Math.abs(obs.mesh.position.z - playerGroup.position.z) < 1.05 && currentLaneIndex === obs.lane) {
                    let crashed = false;
                    let reason = '';
                    if (obs.type === 'LOW' && playerY < 1.12) {
                        crashed = true;
                        reason = 'Player 1 tripped over a spiked timber log!';
                    } else if (obs.type === 'HIGH' && (!isSliding || playerY > 0.6)) {
                        crashed = true;
                        reason = 'Player 1 hit a rune-carved temple archway!';
                    } else if (obs.type === 'FULL') {
                        crashed = true;
                        reason = 'Player 1 collided with an ancient Gargoyle Totem!';
                    }

                    if (crashed) {
                        if (!handleHazardImpact(reason, obs.mesh.position)) return;
                        scene.remove(obs.mesh);
                        obstacles.splice(i, 1);
                        continue;
                    }
                }

                // Player 2 / AI Rival Collision Check
                if (Math.abs(obs.mesh.position.z - rivalObj.group.position.z) < 1.05 && rivalObj.laneIndex === obs.lane) {
                    let rCrashed = false;
                    if (obs.type === 'LOW' && rivalObj.y < 1.12) rCrashed = true;
                    else if (obs.type === 'HIGH' && (!rivalObj.isSliding || rivalObj.y > 0.6)) rCrashed = true;
                    else if (obs.type === 'FULL') rCrashed = true;

                    if (rCrashed) {
                        if (!handleRivalImpact('Your rival crashed into a temple obstacle!', obs.mesh.position)) return;
                        scene.remove(obs.mesh);
                        obstacles.splice(i, 1);
                        continue;
                    }
                }

                if (obs.mesh.position.z > 18) {
                    scene.remove(obs.mesh);
                    obstacles.splice(i, 1);
                }
            }

            // Update Power-Up Orbs
            for (let i = powerups.length - 1; i >= 0; i--) {
                const p = powerups[i];
                p.mesh.position.z += moveDist;
                p.mesh.rotation.y += dt * 3.5;

                if (Math.abs(p.mesh.position.z - playerGroup.position.z) < 1.4 && currentLaneIndex === p.lane) {
                    sfx.playPowerup();
                    if (p.type === 'SHIELD') {
                        hasShield = true;
                        shieldAuraMesh.visible = true;
                        document.getElementById('hud-shield').classList.remove('hidden');
                        document.getElementById('hud-shield').classList.add('inline-flex');
                        spawnCombatPopup('🛡️ P1 RUNIC SHIELD ACTIVATED!', 'text-cyan-300');
                    } else {
                        magnetTimer = 8.0;
                        document.getElementById('hud-magnet').classList.remove('hidden');
                        document.getElementById('hud-magnet').classList.add('inline-flex');
                        spawnCombatPopup('🧲 P1 RELIC MAGNET (8s)!', 'text-purple-300');
                    }
                    scene.remove(p.mesh);
                    powerups.splice(i, 1);
                    continue;
                }

                if (p.mesh.position.z > 16) {
                    scene.remove(p.mesh);
                    powerups.splice(i, 1);
                }
            }

            // Update & Collect Sun-Idol Relics for P1 & P2
            for (let i = activeCoins.length - 1; i >= 0; i--) {
                const c = activeCoins[i];
                c.mesh.position.z += moveDist;
                c.mesh.rotation.y += dt * 4.2;

                if (magnetTimer > 0 && c.mesh.position.z > -28 && c.mesh.position.z < 4) {
                    c.mesh.position.x = THREE.MathUtils.lerp(c.mesh.position.x, playerGroup.position.x, dt * 11);
                    c.mesh.position.y = THREE.MathUtils.lerp(c.mesh.position.y, playerY + 1.5, dt * 11);
                }

                // P1 Coin Pickup
                if (!c.collected && Math.abs(c.mesh.position.z - playerGroup.position.z) < 1.45) {
                    const dx = Math.abs(playerGroup.position.x - c.mesh.position.x);
                    const playerCenterY = playerY + (isSliding ? 0.9 : 1.7);
                    const dy = Math.abs(playerCenterY - c.mesh.position.y);

                    if (dx < 1.45 && dy < 1.7) {
                        c.collected = true;
                        coins++;
                        score += 10;
                        p1RaceZOffset = Math.max(-5.5, p1RaceZOffset - 0.14); // Slight speed boost per gold idol!
                        sfx.playCoin();
                        createCoinBurst(c.mesh.position);
                        scene.remove(c.mesh);
                        activeCoins.splice(i, 1);
                        continue;
                    }
                }

                // P2 / AI Rival Coin Pickup
                if (!c.collected && Math.abs(c.mesh.position.z - rivalObj.group.position.z) < 1.45) {
                    const rdx = Math.abs(rivalObj.group.position.x - c.mesh.position.x);
                    if (rdx < 1.35) {
                        c.collected = true;
                        rivalObj.coins++;
                        rivalObj.score += 10;
                        rivalObj.raceZOffset = Math.max(-5.5, rivalObj.raceZOffset - 0.14);
                        createCoinBurst(c.mesh.position);
                        scene.remove(c.mesh);
                        activeCoins.splice(i, 1);
                        continue;
                    }
                }

                if (c.mesh.position.z > 16) {
                    scene.remove(c.mesh);
                    activeCoins.splice(i, 1);
                }
            }

            updateParticles(dt);
            updateHUD();
        }

        function updateParticles(dt) {
            for (let i = particles.length - 1; i >= 0; i--) {
                const p = particles[i];
                p.life -= dt;
                if (p.gravity) {
                    p.vel.y -= 34 * dt;
                }
                p.mesh.position.addScaledVector(p.vel, dt);
                if (p.rotSpeed) {
                    p.mesh.rotation.x += p.rotSpeed * dt;
                    p.mesh.rotation.y += p.rotSpeed * dt;
                }
                p.mesh.scale.setScalar(Math.max(0.01, p.life * 1.6));
                if (p.life <= 0) {
                    scene.remove(p.mesh);
                    particles.splice(i, 1);
                }
            }
        }

        // --- Phase 2: Ragdoll Crash Update Loop ---
        function updateCrashingState(dt) {
            crashTimer -= dt;

            const targetGroup = crashingWho === 'P1' ? playerGroup : rivalObj.group;
            targetGroup.position.z += crashVelZ * dt;
            targetGroup.position.y = Math.max(0.35, targetGroup.position.y + crashVelY * dt);
            crashVelY -= 42 * dt;
            targetGroup.rotation.x += dt * 7.5;
            targetGroup.rotation.y += dt * 3.2;

            if (flyingHatMesh) {
                flyingHatMesh.position.addScaledVector(flyingHatVel, dt);
                flyingHatVel.y -= 28 * dt;
                flyingHatMesh.rotation.x += dt * 11;
                flyingHatMesh.rotation.z += dt * 8;
            }

            updateParticles(dt);

            if (crashTimer <= 0) {
                showGameOverModal();
            }
        }

        // --- Dynamic Speed FOV, 15s Perspective Cycle & Smooth Camera Follow ---
        function updateCamera(dt) {
            const speedRatio = THREE.MathUtils.clamp((currentSpeed - BASE_SPEED) / (MAX_SPEED - BASE_SPEED), 0, 1);
            const targetFov = 60 + speedRatio * 13;
            if (Math.abs(camera.fov - targetFov) > 0.05) {
                camera.fov = THREE.MathUtils.lerp(camera.fov, targetFov, dt * 5);
                camera.updateProjectionMatrix();
            }

            let shakeX = 0, shakeY = 0;
            if (cameraShake > 0) {
                shakeX = (Math.random() - 0.5) * cameraShake * 1.4;
                shakeY = (Math.random() - 0.5) * cameraShake * 1.4;
                cameraShake = Math.max(0, cameraShake - dt * 2.2);
            }

            // Active 15-Second Camera Perspective Preset (CENTER, LEFT_CORNER, RIGHT_CORNER)
            const camPreset = CAMERA_ANGLES[currentCamIndex];
            const midRunnerX = playerGroup && rivalObj.group
                ? (playerGroup.position.x + rivalObj.group.position.x) * 0.22
                : 0;
            const maxRunnerZ = playerGroup && rivalObj.group
                ? Math.max(playerGroup.position.z, rivalObj.group.position.z) * 0.45
                : 0;

            const targetCamX = camPreset.offsetX + midRunnerX + Math.sin(camYawOffset) * 9 + shakeX;
            const targetCamY = camPreset.offsetY + camPitchOffset * 6 + (playerGroup ? playerGroup.position.y * 0.2 : 0) + shakeY;
            const targetCamZ = camPreset.offsetZ + maxRunnerZ + (Math.cos(camYawOffset) - 1) * 6;

            camera.position.x = THREE.MathUtils.lerp(camera.position.x, targetCamX, Math.min(1, dt * 4.2));
            camera.position.y = THREE.MathUtils.lerp(camera.position.y, targetCamY, Math.min(1, dt * 4.2));
            camera.position.z = THREE.MathUtils.lerp(camera.position.z, targetCamZ, Math.min(1, dt * 4.2));

            const lookX = midRunnerX + camPreset.lookOffsetX + shakeX * 0.5;
            camera.lookAt(lookX, 2.0 + shakeY * 0.5, -10.5);
        }

        function onWindowResize() {
            const container = document.getElementById('canvas-container');
            if (!container || !renderer || !camera) return;
            camera.aspect = container.clientWidth / container.clientHeight;
            camera.updateProjectionMatrix();
            renderer.setSize(container.clientWidth, container.clientHeight);
        }

        // --- Main Animation Loop ---
        let animationFrameId = null;
        function animate() {
            animationFrameId = requestAnimationFrame(animate);

            const dt = Math.min(clock.getDelta(), 0.1);
            globalTime += dt;

            // Flicker Torch PointLights
            torchLights.forEach((light, idx) => {
                light.intensity = 1.25 + Math.sin(globalTime * 18 + idx * 3) * 0.28;
            });

            // Phase 3: Wind Sway on Jungle Vines & Tree Canopies
            for (let i = 0; i < swayingFoliage.length; i++) {
                const item = swayingFoliage[i];
                item.mesh.rotation.z = Math.sin(globalTime * 2.6 + item.phase) * item.amp;
            }

            if (mistParticles) {
                mistParticles.position.z = ((globalTime * 8) % 40);
            }

            if (gameState === 'PLAYING') {
                updateGame(dt);
            } else if (gameState === 'CRASHING') {
                updateCrashingState(dt);
            } else if (gameState === 'MENU') {
                runCycleTime += dt * 4;
                if (playerGroup) {
                    playerGroup.position.y = Math.abs(Math.sin(runCycleTime)) * 0.12;
                    leftArm.rotation.x = -Math.sin(runCycleTime) * 0.25;
                    rightArm.rotation.x = Math.sin(runCycleTime) * 0.25;
                }
                if (rivalObj.group) {
                    rivalObj.group.position.y = Math.abs(Math.cos(runCycleTime)) * 0.12;
                    rivalObj.leftArm.rotation.x = -Math.cos(runCycleTime) * 0.25;
                    rivalObj.rightArm.rotation.x = Math.cos(runCycleTime) * 0.25;
                }
            }

            updateCamera(dt);
            renderer.render(scene, camera);
        }

        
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
