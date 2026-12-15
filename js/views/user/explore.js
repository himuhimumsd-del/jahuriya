/**
 * Me Too Discovery & Profile Detail Views
 */
let _exploreSyncInFlight = false;

function computeHaversineKm(lat1, lng1, lat2, lng2) {
  if (typeof lat1 !== 'number' || typeof lng1 !== 'number' || typeof lat2 !== 'number' || typeof lng2 !== 'number') {
    return 12.0;
  }
  const toRad = (deg) => deg * (Math.PI / 180);
  const dLat = toRad(lat2 - lat1);
  const dLng = toRad(lng2 - lng1);
  const a = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) *
    Math.sin(dLng / 2) * Math.sin(dLng / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return Math.max(0.2, Math.round(6371 * c * 10) / 10);
}

async function syncGlobalProfilesIntoExplore() {
  if (_exploreSyncInFlight || !window.JahuriyaDB || typeof window.JahuriyaDB.fetchProfiles !== 'function') return;
  _exploreSyncInFlight = true;
  try {
    const remoteRows = await window.JahuriyaDB.fetchProfiles(false);
    if (!Array.isArray(remoteRows) || remoteRows.length === 0) return;

    const myId = state.currentUser ? state.currentUser.id : '';
    const myLat = state.currentUser && typeof state.currentUser.lat === 'number' ? state.currentUser.lat : 19.0760;
    const myLng = state.currentUser && typeof state.currentUser.lng === 'number' ? state.currentUser.lng : 72.8777;

    // Keep all built-in AI bots (with their botScript intact)
    const builtInBots = state.profiles
      .filter(p => p.isBot === true || /^u\d+$/.test(p.id) || !!p.botScript)
      .map(p => ({ ...p, isBot: true }));
    const botIds = new Set(builtInBots.map(b => b.id));

    const realUsers = remoteRows
      .filter(row => row && row.id && row.id !== myId && !botIds.has(row.id))
      .map(row => ({
        id: row.id,
        name: row.name || 'Jahuriya Member',
        age: row.age || 22,
        vibe: (Array.isArray(row.badges) && row.badges[0]) || 'Verified Member',
        bio: row.bio || 'New on Jahuriya. Say hi!',
        avatar: row.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=600',
        city: row.city || 'Mumbai',
        state: row.state || 'India',
        lat: typeof row.lat === 'number' ? row.lat : 19.0760,
        lng: typeof row.lng === 'number' ? row.lng : 72.8777,
        distanceKm: computeHaversineKm(myLat, myLng, row.lat, row.lng),
        languages: Array.isArray(row.interests) && row.interests.length > 0 ? row.interests : ['English', 'Hindi'],
        isOnline: row.is_online !== false,
        status: 'active',
        isBot: false
      }));

    const prevRealIds = state.profiles.filter(p => p.isBot === false).map(p => p.id).join(',');
    const nextRealIds = realUsers.map(u => u.id).join(',');

    state.profiles = [...realUsers, ...builtInBots];
    if (prevRealIds !== nextRealIds && window.currentRoute === 'explore') {
      const root = document.getElementById('app-root');
      if (root) {
        renderExploreScreen(root, true);
        if (window.lucide) lucide.createIcons();
      }
    }
  } finally {
    _exploreSyncInFlight = false;
  }
}

function renderExploreScreen(container, skipRemoteSync = false) {
      if (!skipRemoteSync) {
        syncGlobalProfilesIntoExplore();
      }
      const esc = typeof window.escapeHtml === 'function' ? window.escapeHtml : (s) => String(s || '');

      // Dynamic City & State lists across both global real users and AI bots
      const dynamicCities = [...new Set(state.profiles.map(p => p.city).filter(Boolean))].sort();
      const dynamicStates = [...new Set(state.profiles.map(p => p.state).filter(Boolean))].sort();

      // Filter logic with Progressive Search Fallback
      let filtered = state.profiles.filter(p => !state.blockedUserIds.includes(p.id));

      // Distance radius filter
      let withinRadius = filtered.filter(p => p.distanceKm <= state.currentRadius);
      let activeScopeLabel = `Within ${state.currentRadius} km`;

      // Fallback progression if 0 results
      if (withinRadius.length === 0 && state.appSettings.enableGlobalFallback) {
        // Fallback 1: City
        let inCity = filtered.filter(p => p.city.toLowerCase() === state.currentUser.city.toLowerCase());
        if (inCity.length > 0) {
          withinRadius = inCity;
          activeScopeLabel = `Expanded: In ${state.currentUser.city}`;
        } else {
          // Fallback 2: State
          let inState = filtered.filter(p => p.state.toLowerCase() === state.currentUser.state.toLowerCase());
          if (inState.length > 0) {
            withinRadius = inState;
            activeScopeLabel = `Expanded: In ${state.currentUser.state}`;
          } else {
            // Fallback 3: Chhattisgarh
            let inCG = filtered.filter(p => p.state === 'Chhattisgarh');
            if (inCG.length > 0) {
              withinRadius = inCG;
              activeScopeLabel = 'Expanded: In Chhattisgarh Region';
            } else {
              // Fallback 4: All
              withinRadius = filtered;
              activeScopeLabel = 'Global Discovery';
            }
          }
        }
      }

      // City filter
      if (state.filters.city !== 'All') {
        withinRadius = withinRadius.filter(p => p.city === state.filters.city);
      }
      // State filter
      if (state.filters.state !== 'All') {
        withinRadius = withinRadius.filter(p => p.state === state.filters.state);
      }
      // Language filter
      if (state.filters.language !== 'All') {
        withinRadius = withinRadius.filter(p => p.languages.includes(state.filters.language));
      }

      container.innerHTML = `
        <div class="explore-bg-canvas" aria-hidden="true"></div>
        <div class="relative z-10 flex-1 flex flex-col max-w-6xl w-full mx-auto pb-28 sm:pb-32">
          <!-- Floating Curved Top Liquid Glass Dock (Flush with Top Edge, Auto-Hides on Scroll Down) -->
          <div id="explore-top-dock" class="explore-dock-wrapper sticky top-0 z-40 mx-2.5 sm:mx-4">
            <div class="explore-liquid-dock overflow-hidden">
              <!-- Top Header Row -->
              <header class="relative z-10 px-3.5 sm:px-5 py-2.5 border-b border-white/40">
                <div class="flex items-center justify-between gap-2.5">
                  <!-- Left: Back to Welcome Arrow Button + Explore Title & Tagline -->
                  <div class="flex items-center gap-2.5 min-w-0 flex-1">
                    <button onclick="navigateTo('welcome')" class="p-1.5 rounded-xl bg-white/65 hover:bg-white/90 border border-white/80 text-ruby flex items-center gap-1 transition shadow-sm shrink-0 active:scale-95" title="Back to Welcome" aria-label="Back to Welcome">
                      <i data-lucide="arrow-left" class="w-4 h-4 stroke-[2.5]"></i>
                      <span class="text-[11px] font-bold hidden xs:inline">Welcome</span>
                    </button>
                    <div class="min-w-0 flex-1">
                      <div class="flex items-center gap-2">
                        <h1 class="text-lg sm:text-xl font-black text-ivory tracking-tight leading-none">Explore</h1>
                        <span class="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[10px] sm:text-[11px] font-bold bg-white/75 text-ruby border border-white/85 shrink-0 shadow-sm">
                          <span class="w-1.5 h-1.5 rounded-full bg-ruby animate-pulse"></span>
                          <span>${withinRadius.filter(p => p.isOnline).length} Active Nearby</span>
                        </span>
                      </div>
                      <p class="text-[11px] sm:text-xs text-[#3D2D3D] mt-0.5 font-medium truncate">
                        Find genuine connections &amp; verified matches nearest to you
                      </p>
                    </div>
                  </div>

                  <!-- Right: Quick Guide + Discreet Mode / Hide Action Button -->
                  <div class="flex items-center gap-1.5 shrink-0">
                    <button onclick="openOnboardingTutorial(true)" class="p-1.5 sm:p-2 rounded-xl bg-white/65 hover:bg-white/90 border border-white/80 text-[#3D2D3D] hover:text-ruby transition shadow-sm active:scale-95" title="App Guide" aria-label="App Guide">
                      <i data-lucide="help-circle" class="w-4 h-4"></i>
                    </button>
                    <button onclick="toggleHideSocial()" class="px-2.5 sm:px-3 py-1.5 rounded-xl bg-white/70 hover:bg-white/95 border border-white/85 text-[11px] sm:text-xs font-semibold text-ruby flex items-center gap-1.5 transition shadow-sm active:scale-95" title="Conceal Social Discovery & Enter Games">
                      <i data-lucide="eye-off" class="w-4 h-4 text-ruby"></i>
                      <span class="hidden xs:inline">Hide</span>
                    </button>
                  </div>
                </div>
              </header>

              <!-- Ultra-Compact Single-Row Filter Bar -->
              <div class="relative z-10 px-3 sm:px-5 py-2 space-y-1.5">
                <div class="grid grid-cols-4 gap-1.5 text-[10px] sm:text-xs">
                  <select aria-label="Max Radius" onchange="updateDistanceFilter(this.value)" class="w-full bg-white/70 text-ivory border border-white/85 rounded-xl px-1.5 py-1.5 text-[10px] sm:text-xs font-semibold focus:outline-none truncate shadow-sm">
                    <option value="0.5" ${state.currentRadius == 0.5 ? 'selected' : ''}>500 m</option>
                    <option value="1.5" ${state.currentRadius == 1.5 ? 'selected' : ''}>1.5 km</option>
                    <option value="5" ${state.currentRadius == 5 ? 'selected' : ''}>5 km</option>
                    <option value="10" ${state.currentRadius == 10 ? 'selected' : ''}>10 km</option>
                    <option value="25" ${state.currentRadius == 25 ? 'selected' : ''}>25 km</option>
                    <option value="1500" ${state.currentRadius == 1500 ? 'selected' : ''}>Any Dist</option>
                  </select>

                  <select aria-label="City" onchange="updateCityFilter(this.value)" class="w-full bg-white/70 text-ivory border border-white/85 rounded-xl px-1.5 py-1.5 text-[10px] sm:text-xs font-semibold focus:outline-none truncate shadow-sm">
                    <option value="All">All Cities</option>
                    ${dynamicCities.map(c => `
                      <option value="${esc(c)}" ${state.filters.city === c ? 'selected' : ''}>${esc(c)}</option>
                    `).join('')}
                  </select>

                  <select aria-label="State" onchange="updateStateFilter(this.value)" class="w-full bg-white/70 text-ivory border border-white/85 rounded-xl px-1.5 py-1.5 text-[10px] sm:text-xs font-semibold focus:outline-none truncate shadow-sm">
                    <option value="All">All States</option>
                    ${dynamicStates.map(st => `
                      <option value="${esc(st)}" ${state.filters.state === st ? 'selected' : ''}>${esc(st)}</option>
                    `).join('')}
                  </select>

                  <select aria-label="Language" onchange="updateLanguageFilter(this.value)" class="w-full bg-white/70 text-ivory border border-white/85 rounded-xl px-1.5 py-1.5 text-[10px] sm:text-xs font-semibold focus:outline-none truncate shadow-sm">
                    <option value="All">Language</option>
                    ${state.appSettings.supportedLanguages.map(l => `
                      <option value="${l}" ${state.filters.language === l ? 'selected' : ''}>${l}</option>
                    `).join('')}
                  </select>
                </div>

                <!-- Slim Active Search Scope Indicator -->
                <div class="flex items-center justify-between text-[10px] sm:text-[11px] text-[#3D2D3D] px-0.5">
                  <div class="flex items-center gap-1 truncate">
                    <i data-lucide="radar" class="w-3 h-3 text-ruby shrink-0"></i>
                    <span class="truncate">Scope: <strong class="text-ivory font-semibold">${activeScopeLabel}</strong></span>
                  </div>
                  <button onclick="resetFilters()" class="text-ruby hover:underline font-bold shrink-0 ml-2">Reset</button>
                </div>
              </div>
            </div>
          </div>

          <!-- Profiles Grid (2 Columns on mobile / standard grid) -->
          <div class="p-4 sm:p-6 flex-1">
            ${withinRadius.length === 0 ? `
              <div class="text-center py-16 space-y-3 liquid-glass bg-white/75 rounded-3xl p-8 shadow-sm">
                <div class="w-12 h-12 rounded-2xl bg-surface-secondary flex items-center justify-center mx-auto text-muted">
                  <i data-lucide="users" class="w-6 h-6"></i>
                </div>
                <h3 class="text-base font-semibold text-ivory">No Profiles In Current Scope</h3>
                <p class="text-xs text-muted max-w-sm mx-auto">Try expanding your search radius or resetting specific city/language filters.</p>
                <button onclick="resetFilters()" class="px-5 py-2.5 rounded-2xl bg-gradient-ruby text-xs font-semibold text-white shadow-ruby">
                  Reset Radius &amp; Filters
                </button>
              </div>
            ` : `
              <div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                ${withinRadius.map(p => `
                  <div onclick="navigateTo('profile', { id: '${p.id}' })" class="group liquid-glass overflow-hidden hover:border-ruby/50 hover:shadow-xl hover:-translate-y-0.5 transition duration-300 cursor-pointer flex flex-col relative">
                    <!-- Image Card with Badges -->
                    <div class="relative aspect-[3/4] w-full overflow-hidden bg-surface-secondary">
                      <img src="${p.avatar}" alt="${esc(p.name)}" class="w-full h-full object-cover group-hover:scale-105 transition duration-500" onerror="this.src='https://placehold.co/400x530/F8F2F8/29212A?text=${encodeURIComponent(p.name)}'">
                      <div class="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent"></div>

                      <!-- Distance & Online Status -->
                      <div class="absolute top-2.5 left-2.5 flex items-center gap-1 px-2.5 py-0.5 rounded-full liquid-glass-pill text-[10px] text-ivory font-semibold z-10">
                        <i data-lucide="map-pin" class="w-2.5 h-2.5 text-ruby"></i>
                        <span>${p.distanceKm < 1 ? Math.round(p.distanceKm * 1000) + ' m' : p.distanceKm + ' km'}</span>
                      </div>

                      ${p.isOnline ? `
                        <div class="absolute top-2.5 right-2.5 flex items-center gap-1 px-2.5 py-0.5 rounded-full liquid-glass-pill text-[10px] text-vyra-success font-semibold z-10">
                          <span class="w-1.5 h-1.5 rounded-full bg-vyra-success animate-pulse"></span>
                          <span>Online</span>
                        </div>
                      ` : ''}

                      <!-- Profile Text overlay -->
                      <div class="absolute bottom-2.5 left-2.5 right-2.5 text-left z-10">
                        <div class="flex items-baseline gap-1.5">
                          <h3 class="font-bold text-sm text-white truncate drop-shadow">${esc(p.name)}</h3>
                          <span class="text-xs font-semibold text-pink-200">${p.age}</span>
                        </div>
                        <p class="text-[11px] text-white/90 line-clamp-1 drop-shadow mt-0.5">${esc(p.city)}, ${esc(p.state)}</p>
                      </div>
                    </div>

                    <!-- Card Footer snippet -->
                    <div class="p-3 bg-white/75 backdrop-blur-md flex items-center justify-between border-t border-white/60 text-xs relative z-10">
                      <div class="flex gap-1 overflow-hidden">
                        ${p.languages.slice(0, 2).map(l => `
                          <span class="text-[9px] px-2 py-0.5 rounded-lg bg-white/80 border border-[#E7DCE6] text-[#4A394A] font-semibold">${l}</span>
                        `).join('')}
                      </div>
                      <span class="text-ruby text-[11px] font-bold group-hover:translate-x-0.5 transition flex items-center gap-0.5">
                        View <i data-lucide="chevron-right" class="w-3 h-3"></i>
                      </span>
                    </div>
                  </div>
                `).join('')}
              </div>
            `}
          </div>
        </div>
        ${getUserBottomNav('explore')}
      `;

      if (!skipRemoteSync && !localStorage.getItem('jahuriya_tutorial_seen')) {
        setTimeout(() => openOnboardingTutorial(false), 350);
      }
      attachExploreScrollDockBehavior();
    }

    let _exploreScrollHandler = null;
    function attachExploreScrollDockBehavior() {
      const scroller = document.getElementById('app-root');
      if (!scroller) return;
      if (_exploreScrollHandler) {
        scroller.removeEventListener('scroll', _exploreScrollHandler);
      }
      _exploreScrollHandler = () => {
        const dock = document.getElementById('explore-top-dock');
        if (!dock) return;
        const y = scroller.scrollTop || 0;
        if (y <= 12) {
          dock.classList.remove('explore-dock-hidden');
        } else {
          dock.classList.add('explore-dock-hidden');
        }
      };
      scroller.addEventListener('scroll', _exploreScrollHandler, { passive: true });
    }

    const ONBOARDING_SLIDES = [
      {
        icon: 'radar',
        badge: 'Step 1 of 4',
        title: 'Discover Nearby',
        subtitle: 'Filter verified people by distance, city & language.'
      },
      {
        icon: 'message-circle-heart',
        badge: 'Step 2 of 4',
        title: 'Live 1v1 Chat',
        subtitle: 'Tap any profile to start instant real-time chats.'
      },
      {
        icon: 'gamepad-2',
        badge: 'Step 3 of 4',
        title: '3D Mini-Games',
        subtitle: 'Challenge anyone to 3D Ludo or Cyber Runner.'
      },
      {
        icon: 'eye-off',
        badge: 'Step 4 of 4',
        title: '1-Tap Privacy Hide',
        subtitle: 'Tap Hide anytime to switch to pure games mode.'
      }
    ];

    window.openOnboardingTutorial = function(force = false, stepIdx = 0) {
      if (!force && localStorage.getItem('jahuriya_tutorial_seen')) return;
      if (typeof openModal !== 'function') return;

      const idx = Math.max(0, Math.min(ONBOARDING_SLIDES.length - 1, stepIdx));
      const slide = ONBOARDING_SLIDES[idx];
      const isLast = idx === ONBOARDING_SLIDES.length - 1;

      openModal(`
        <div class="text-center space-y-4 py-1">
          <div class="flex items-center justify-between text-[11px] text-muted">
            <span class="px-2.5 py-0.5 rounded-full bg-vyra-selected text-ruby font-bold border border-[#E0CFDF]">${slide.badge}</span>
            <button type="button" onclick="finishOnboardingTutorial()" class="hover:text-ivory font-semibold transition">Skip</button>
          </div>

          <div class="w-16 h-16 mx-auto rounded-3xl bg-gradient-ruby text-white flex items-center justify-center shadow-ruby">
            <i data-lucide="${slide.icon}" class="w-8 h-8"></i>
          </div>

          <div class="space-y-1 px-2">
            <h3 class="text-xl font-black text-ivory">${slide.title}</h3>
            <p class="text-xs text-muted leading-relaxed">${slide.subtitle}</p>
          </div>

          <div class="flex items-center justify-center gap-1.5 pt-1">
            ${ONBOARDING_SLIDES.map((_, i) => `
              <button type="button" onclick="openOnboardingTutorial(true, ${i})" class="h-1.5 rounded-full transition-all ${i === idx ? 'w-6 bg-ruby' : 'w-1.5 bg-surface-border'}"></button>
            `).join('')}
          </div>

          <div class="flex items-center gap-2 pt-2">
            ${idx > 0 ? `
              <button type="button" onclick="openOnboardingTutorial(true, ${idx - 1})" class="px-4 py-2.5 rounded-xl bg-surface-secondary border border-surface-border text-xs font-semibold text-muted hover:text-ivory transition">
                Back
              </button>
            ` : ''}
            <button type="button" onclick="${isLast ? 'finishOnboardingTutorial()' : `openOnboardingTutorial(true, ${idx + 1})`}" class="flex-1 py-3 rounded-2xl bg-gradient-ruby text-white text-xs font-bold shadow-ruby hover:opacity-95 transition active:scale-[0.98]">
              ${isLast ? "Let's Explore!" : 'Next'}
            </button>
          </div>
        </div>
      `);
    };

    window.finishOnboardingTutorial = function() {
      localStorage.setItem('jahuriya_tutorial_seen', 'true');
      if (typeof closeModal === 'function') closeModal();
    };

    function updateDistanceFilter(val) {
      state.currentRadius = parseFloat(val);
      saveState();
      renderExploreScreen(document.getElementById('app-root'));
      lucide.createIcons();
    }
    function updateCityFilter(val) {
      state.filters.city = val;
      saveState();
      renderExploreScreen(document.getElementById('app-root'));
      lucide.createIcons();
    }
    function updateStateFilter(val) {
      state.filters.state = val;
      saveState();
      renderExploreScreen(document.getElementById('app-root'));
      lucide.createIcons();
    }
    function updateLanguageFilter(val) {
      state.filters.language = val;
      saveState();
      renderExploreScreen(document.getElementById('app-root'));
      lucide.createIcons();
    }
    function resetFilters() {
      state.currentRadius = 10;
      state.filters.city = 'All';
      state.filters.state = 'All';
      state.filters.language = 'All';
      saveState();
      renderExploreScreen(document.getElementById('app-root'));
      lucide.createIcons();
    }

    /**
     * SCREEN: FULL PUBLIC PROFILE VIEW
     */
    function renderProfileDetailScreen(container, userId) {
      const user = state.profiles.find(p => p.id === userId);
      if (!user) {
        navigateTo('explore');
        return;
      }
      const esc = typeof window.escapeHtml === 'function' ? window.escapeHtml : (s) => String(s || '');

      container.innerHTML = `
        <div class="explore-bg-canvas" aria-hidden="true"></div>
        <div class="relative z-10 h-[100dvh] max-h-[100dvh] flex flex-col max-w-xl w-full mx-auto pb-20 sm:pb-24 overflow-hidden">
          <!-- Top Compact Bar -->
          <div class="px-3.5 py-2.5 flex items-center justify-between bg-white/75 backdrop-blur-md z-30 border-b border-white/60 shadow-sm shrink-0">
            <button onclick="navigateTo('explore')" class="p-1.5 rounded-xl bg-surface-secondary border border-surface-border text-muted hover:text-ivory transition">
              <i data-lucide="arrow-left" class="w-4 h-4"></i>
            </button>
            <span class="font-bold text-sm text-ivory truncate px-2">${esc(user.name)}, ${user.age}</span>
            
            <!-- Contextual Menu (Block / Report) -->
            <div class="relative">
              <button onclick="toggleProfileContextMenu()" class="p-1.5 rounded-xl bg-surface-secondary border border-surface-border text-muted hover:text-ivory transition">
                <i data-lucide="more-vertical" class="w-4 h-4"></i>
              </button>
              <div id="profile-context-menu" class="hidden absolute right-0 mt-2 w-44 bg-surface border border-surface-border rounded-2xl shadow-xl z-50 py-1.5">
                <button onclick="blockUser('${user.id}')" class="w-full px-3.5 py-2 text-left text-xs text-ivory hover:bg-surface-secondary flex items-center gap-2">
                  <i data-lucide="user-x" class="w-3.5 h-3.5 text-muted"></i> Block User
                </button>
                <button onclick="openReportModal('${user.id}', '${esc(user.name)}')" class="w-full px-3.5 py-2 text-left text-xs text-vyra-danger hover:bg-vyra-danger-bg flex items-center gap-2">
                  <i data-lucide="flag" class="w-3.5 h-3.5"></i> Report Account
                </button>
              </div>
            </div>
          </div>

          <!-- Viewport-Fitted Profile Content (No Scroll Required) -->
          <div class="flex-1 min-h-0 flex flex-col justify-between p-2.5 sm:p-4 gap-2 sm:gap-3">
            <!-- Flexible Photo Card -->
            <div class="flex-1 min-h-0 rounded-2xl sm:rounded-3xl overflow-hidden bg-surface-secondary border border-surface-border relative shadow-card">
              <img id="main-profile-img" src="${user.avatar}" alt="${esc(user.name)}" class="w-full h-full object-cover object-center">
              <div class="absolute bottom-2.5 left-2.5 liquid-glass-pill px-2.5 py-1 rounded-full text-[11px] text-ivory flex items-center gap-1.5 font-semibold">
                <i data-lucide="map-pin" class="w-3 h-3 text-ruby"></i>
                <span>${esc(user.city)}, ${esc(user.state)} (${user.distanceKm} km)</span>
              </div>
            </div>

            <!-- Compact Profile Info Box -->
            <div class="liquid-glass rounded-2xl sm:rounded-3xl p-3 sm:p-4 space-y-2 shrink-0 bg-white/80">
              <div class="flex items-center justify-between gap-2 flex-wrap">
                <h2 class="text-lg sm:text-xl font-black text-ivory leading-tight">${esc(user.name)}, <span class="text-ruby">${user.age}</span></h2>
                <div class="flex items-center gap-1.5">
                  <span class="inline-flex items-center gap-1 text-[11px] ${user.isOnline ? 'text-vyra-success' : 'text-muted'} font-semibold">
                    <span class="w-1.5 h-1.5 rounded-full ${user.isOnline ? 'bg-vyra-success' : 'bg-muted'}"></span>
                    ${user.isOnline ? 'Online' : 'Recent'}
                  </span>
                  <span class="text-ruby text-[10px] font-semibold bg-vyra-surface-blush px-2 py-0.5 rounded-full border border-[#F2D7E9]">18+ Verified</span>
                </div>
              </div>

              <p class="text-xs sm:text-sm text-ivory/90 leading-snug line-clamp-2">${esc(user.bio)}</p>

              <div class="flex flex-wrap gap-1.5 pt-0.5">
                ${user.languages.slice(0, 4).map(l => `
                  <span class="px-2.5 py-0.5 rounded-lg bg-surface-secondary text-[10px] sm:text-[11px] text-ivory border border-surface-border font-medium">${esc(l)}</span>
                `).join('')}
              </div>
            </div>

            <!-- Primary CTA Button (Always Visible Above Bottom Nav) -->
            <div class="shrink-0">
              <button onclick="startConversationWith('${user.id}')" class="w-full py-3 sm:py-3.5 rounded-2xl bg-gradient-ruby text-white font-bold text-xs sm:text-sm shadow-ruby flex items-center justify-center gap-2 hover:opacity-95 transition active:scale-[0.99]">
                <i data-lucide="message-square" class="w-4 h-4"></i> Initiate Text Conversation
              </button>
            </div>
          </div>
        </div>
        ${getUserBottomNav('explore')}
      `;
    }

    function toggleProfileContextMenu() {
      const menu = document.getElementById('profile-context-menu');
      if (menu) menu.classList.toggle('hidden');
    }

    function blockUser(userId) {
      if (!state.blockedUserIds.includes(userId)) {
        state.blockedUserIds.push(userId);
        saveState();
        showToast("User has been blocked.", "info");
      }
      navigateTo('explore');
    }

    function openReportModal(userId, userName) {
      openModal(`
        <div class="space-y-4">
          <div class="flex items-center gap-2 text-vyra-danger">
            <i data-lucide="flag" class="w-5 h-5"></i>
            <h3 class="font-bold text-base text-ivory">Report Member</h3>
          </div>
          <p class="text-xs text-muted">Reporting <strong>${userName}</strong> to the Me Too moderation team for code of conduct review.</p>
          
          <div>
            <label class="block text-xs font-semibold text-muted uppercase mb-1">Violation Category</label>
            <select id="report-cat" class="w-full bg-surface-secondary border border-surface-border rounded-xl p-2.5 text-xs text-ivory focus:outline-none">
              <option value="Inappropriate Content">Inappropriate Content</option>
              <option value="Harassment or Abuse">Harassment or Abuse</option>
              <option value="Spam or Unsolicited Links">Spam or Unsolicited Links</option>
              <option value="Suspected Underage">Suspected Underage (Under 18)</option>
              <option value="Impersonation">Impersonation</option>
            </select>
          </div>

          <div>
            <label class="block text-xs font-semibold text-muted uppercase mb-1">Details</label>
            <textarea id="report-details" rows="3" placeholder="Provide context regarding the violation..." class="w-full bg-surface-secondary border border-surface-border rounded-xl p-2.5 text-xs text-ivory focus:outline-none focus:border-ruby"></textarea>
          </div>

          <div class="flex gap-2 pt-2">
            <button onclick="closeModal()" class="flex-1 py-2.5 rounded-xl bg-surface-secondary text-xs text-muted hover:text-ivory transition">Cancel</button>
            <button onclick="submitUserReport('${userId}', '${userName}')" class="flex-1 py-2.5 rounded-xl bg-gradient-ruby text-white font-semibold text-xs shadow-ruby">Submit Report</button>
          </div>
        </div>
      `);
    }

    function submitUserReport(reportedId, reportedName) {
      const cat = document.getElementById('report-cat').value;
      const details = document.getElementById('report-details').value.trim();

      const newReport = {
        id: 'REP-' + Math.floor(1000 + Math.random() * 9000),
        reporterName: state.currentUser.name,
        reportedId,
        reportedName,
        category: cat,
        detail: details || 'No additional details provided.',
        date: new Date().toISOString().split('T')[0],
        status: 'Pending'
      };

      state.reports.unshift(newReport);
      if (window.JahuriyaDB && typeof window.JahuriyaDB.submitReport === 'function') {
        window.JahuriyaDB.submitReport({ ...newReport, reporterId: state.currentUser.id });
      }
      logAdminActivity('User Reported Submitted', `${reportedName} by ${state.currentUser.name}`);
      saveState();
      closeModal();
      showToast("Report submitted to moderation desk.", "success");
    }

    /**
     * SCREEN: CHATS INBOX
     */
