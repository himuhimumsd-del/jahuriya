/**
 * VYRA Router, Modals & Navigation Helpers
 */
const ROUTE_PATH_MAP = {
  'welcome': '/',
  'explore': '/app/explore/',
  'chats': '/app/chats/',
  'chat': '/app/chats/',
  'games': '/app/games/',
  'game-play': '/app/games/',
  'settings': '/app/settings/',
  'edit-profile': '/app/settings/',
  'register': '/register/',
  'profile-setup': '/profile-setup/',
  'admin-dashboard': '/admin/',
  'admin-users': '/admin/',
  'admin-appeals': '/admin/',
  'admin-games': '/admin/',
  'admin-reports': '/admin/',
  'admin-devices': '/admin/',
  'admin-settings': '/admin/',
  'admin-activity': '/admin/',
  'banned': '/banned/',
  'appeal-submitted': '/appeal-submitted/'
};

function navigateTo(route, params = {}, pushState = true) {
  currentRoute = route;
  routeParams = params;
  renderCurrentRoute();
  window.scrollTo(0, 0);
  const root = document.getElementById('app-root');
  if (root) root.scrollTo(0, 0);

  // HTML5 History API Integration
  if (pushState && window.history && window.history.pushState) {
    if (window.location.protocol !== 'file:') {
      const targetPath = ROUTE_PATH_MAP[route] || '/';
      if (window.location.pathname !== targetPath) {
        try {
          window.history.pushState({ route, params }, '', targetPath);
        } catch (err) {
          console.warn('History pushState suppressed:', err);
        }
      }
    }
  }
}

// Browser Back / Forward History Support
window.addEventListener('popstate', (e) => {
  if (e.state && e.state.route) {
    navigateTo(e.state.route, e.state.params || {}, false);
  } else {
    const path = window.location.pathname.replace(/\/$/, '') || '/';
    let matched = 'welcome';
    if (path.startsWith('/app/explore')) matched = 'explore';
    else if (path.startsWith('/app/chats')) matched = 'chats';
    else if (path.startsWith('/app/games')) matched = 'games';
    else if (path.startsWith('/app/settings')) matched = 'settings';
    else if (path.startsWith('/register')) matched = 'register';
    else if (path.startsWith('/admin')) matched = 'admin-dashboard';
    navigateTo(matched, {}, false);
  }
});

function enterUserDemo() {
  // Check current user status
  if (state.currentUser.accountStatus === 'banned') {
    navigateTo('banned');
    return;
  }
  if (state.hiddenSocialMode) {
    navigateTo('games');
  } else {
    navigateTo('explore');
  }
}

function enterAdminDemo() {
  if (sessionStorage.getItem('jahuriya_admin_session') === 'true') {
    navigateTo('admin-dashboard');
  } else {
    openAdminPasscodeModal(() => navigateTo('admin-dashboard'));
  }
}

function openAdminPasscodeModal(onSuccess) {
  if (typeof openModal !== 'function') return;
  openModal(`
        <div class="space-y-4 text-center">
          <div class="w-12 h-12 mx-auto rounded-2xl bg-gradient-ruby flex items-center justify-center text-white shadow-ruby">
            <i data-lucide="shield-alert" class="w-6 h-6"></i>
          </div>
          <div>
            <h3 class="text-base font-bold text-ivory">Restricted Administrator Area</h3>
            <p class="text-xs text-muted mt-1">Please enter the master security passcode to access the Jahuriya Control Console.</p>
          </div>

          <form onsubmit="handleAdminPasscodeSubmit(event)" class="space-y-3 pt-2">
            <input type="password" id="admin-security-pin" placeholder="Enter Master Admin Key" required autofocus
              class="w-full bg-surface-secondary border border-surface-border rounded-xl px-4 py-2.5 text-sm text-ivory text-center tracking-widest focus:outline-none focus:border-ruby transition">
            
            <div class="flex gap-2">
              <button type="button" onclick="closeModal(); navigateTo('welcome');" class="flex-1 py-2.5 rounded-xl bg-surface-secondary text-muted text-xs hover:text-ivory transition">
                Cancel
              </button>
              <button type="submit" class="flex-1 py-2.5 rounded-xl bg-gradient-ruby text-white font-semibold text-xs shadow-ruby hover:opacity-95 transition">
                Unlock Console
              </button>
            </div>
          </form>
        </div>
      `);
  if (window.lucide) lucide.createIcons();
}

window.handleAdminPasscodeSubmit = async function (e) {
  if (e && e.preventDefault) e.preventDefault();
  const input = document.getElementById('admin-security-pin');
  if (!input) return;
  const pin = input.value.trim();
  if (!pin) return;

  const submitBtn = e && e.target ? e.target.querySelector('button[type="submit"]') : null;
  if (submitBtn) {
    submitBtn.disabled = true;
    submitBtn.textContent = 'Verifying...';
  }

  try {
    const res = await fetch('/api/admin-auth', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ passcode: pin })
    });
    const data = await res.json().catch(() => ({}));
    if (res.ok && data.ok) {
      sessionStorage.setItem('jahuriya_admin_session', 'true');
      closeModal();
      showToast("Administrator access granted.", "success");
      renderCurrentRoute();
      return;
    }
    showToast(data.error || "Access Denied: Invalid security passcode.", "error");
  } catch (err) {
    showToast("Admin verification requires live server (/api/admin-auth).", "error");
  } finally {
    if (submitBtn) {
      submitBtn.disabled = false;
      submitBtn.textContent = 'Unlock Console';
    }
    input.value = '';
    input.focus();
  }
};

window.handleAdminLogout = function () {
  sessionStorage.removeItem('jahuriya_admin_session');
  showToast("Administrator signed out.", "info");
  navigateTo('welcome');
};

function toggleHideSocial() {
  state.hiddenSocialMode = !state.hiddenSocialMode;
  saveState();
  if (state.hiddenSocialMode) {
    showToast("Social Discovery concealed. Mini-Games ready.", "info");
    navigateTo('games');
  } else {
    showToast("Social Discovery restored.", "success");
    navigateTo('explore');
  }
}

// Secret Double-Tap Gesture to Unhide & Restore Social Discovery
let lastGlobalTapTime = 0;
let lastTapX = 0;
let lastTapY = 0;

window.addEventListener('pointerup', function (e) {
  if (!state.hiddenSocialMode) return;

  // Don't trigger if user is interacting with form inputs
  if (e.target && e.target.closest && e.target.closest('input, textarea, select')) {
    return;
  }

  const now = Date.now();
  const timeDiff = now - lastGlobalTapTime;
  const dist = Math.hypot((e.clientX || 0) - lastTapX, (e.clientY || 0) - lastTapY);

  if (timeDiff > 60 && timeDiff < 450 && dist < 70) {
    lastGlobalTapTime = 0;
    if (typeof playNimbusPlip === 'function') {
      playNimbusPlip();
    }
    if (navigator.vibrate) {
      try { navigator.vibrate([40, 50, 40]); } catch (err) { }
    }
    toggleHideSocial();
  } else {
    lastGlobalTapTime = now;
    lastTapX = e.clientX || 0;
    lastTapY = e.clientY || 0;
  }
}, { passive: true });

/**
 * RENDER ROUTER DISPATCHER
 */
function renderCurrentRoute() {
  const root = document.getElementById('app-root');

  // Update Canonical, Title & Meta Directives
  if (typeof JahuriyaSEO !== 'undefined' && JahuriyaSEO.updateRouteSEO) {
    JahuriyaSEO.updateRouteSEO(currentRoute);
  }

  // If welcome screen is already pre-rendered on initial HTML load, avoid clearing it
  const isInitialWelcome = currentRoute === 'welcome' && root && root.querySelector('#cloud-shader-canvas');
  if (!isInitialWelcome && root) {
    root.innerHTML = '';
  }

  // Clean up welcome canvas tickers if navigating away from welcome
  if (currentRoute !== 'welcome') {
    if (typeof destroyCrowdCanvas === 'function') destroyCrowdCanvas();
    if (typeof destroyCloudShader === 'function') destroyCloudShader();
  }

  // Account status guard for user routes
  const isUserRoute = ['explore', 'profile', 'chats', 'chat', 'settings', 'edit-profile'].includes(currentRoute);
  if (isUserRoute && state.currentUser && state.currentUser.accountStatus === 'logged_out') {
    navigateTo('welcome');
    showToast("Please sign in or create an account to access Jahuriya.", "info");
    return;
  }
  if (isUserRoute && state.currentUser && state.currentUser.accountStatus === 'banned') {
    renderBannedScreen(root);
    lucide.createIcons();
    if (typeof renderPersistentBottomNav === 'function') {
      renderPersistentBottomNav(null);
    }
    return;
  }

  // Security guard for all administrative routes
  if (currentRoute.startsWith('admin-')) {
    if (sessionStorage.getItem('jahuriya_admin_session') !== 'true') {
      openAdminPasscodeModal(() => renderCurrentRoute());
      return;
    }
  }

  switch (currentRoute) {
    case 'welcome':
      renderWelcomeScreen(root);
      break;
    case 'register':
      renderRegisterScreen(root);
      break;
    case 'profile-setup':
      renderProfileSetupScreen(root);
      break;
    case 'explore':
      renderExploreScreen(root);
      break;
    case 'profile':
      renderProfileDetailScreen(root, routeParams.id);
      break;
    case 'chats':
      renderChatsInboxScreen(root);
      break;
    case 'chat':
      renderChatRoomScreen(root, routeParams.id);
      break;
    case 'games':
      renderGamesLibraryScreen(root);
      break;
    case 'game-play':
      renderGamePlayHost(root, routeParams.gameId, routeParams.mode, routeParams.context);
      break;
    case 'settings':
      renderSettingsScreen(root);
      break;
    case 'edit-profile':
      renderEditProfileScreen(root);
      break;
    case 'banned':
      renderBannedScreen(root);
      break;
    case 'appeal-submitted':
      renderAppealSubmittedScreen(root);
      break;

    // ADMIN ROUTES
    case 'admin-dashboard':
      renderAdminShell(root, renderAdminDashboardView);
      break;
    case 'admin-users':
      renderAdminShell(root, renderAdminUsersView);
      break;
    case 'admin-appeals':
      renderAdminShell(root, renderAdminAppealsView);
      break;
    case 'admin-games':
      renderAdminShell(root, renderAdminGamesView);
      break;
    case 'admin-reports':
      renderAdminShell(root, renderAdminReportsView);
      break;
    case 'admin-devices':
      renderAdminShell(root, renderAdminDevicesView);
      break;
    case 'admin-settings':
      renderAdminShell(root, renderAdminSettingsView);
      break;
    case 'admin-activity':
      renderAdminShell(root, renderAdminActivityView);
      break;

    default:
      renderWelcomeScreen(root);
  }

  lucide.createIcons();

  // Persistent Viewport Bottom Navigation Dock Handler
  const bottomNavTabMap = {
    'explore': 'explore',
    'profile': 'explore',
    'chats': 'chats',
    'settings': 'settings',
    'edit-profile': 'settings'
  };

  if (typeof renderPersistentBottomNav === 'function') {
    if (bottomNavTabMap[currentRoute]) {
      renderPersistentBottomNav(bottomNavTabMap[currentRoute]);
    } else {
      renderPersistentBottomNav(null);
    }
  }

  // Trigger GSAP Route Entrance & Micro-Animations
  if (typeof VyraMotion !== 'undefined') {
    VyraMotion.animateRouteEntrance(root);
    VyraMotion.attachTapEffects();

    if (currentRoute === 'welcome') {
      VyraMotion.animateWelcomePage(root);
    } else if (currentRoute === 'explore') {
      VyraMotion.animateStaggerCards('.group.bg-surface', root);
    } else if (currentRoute === 'chats') {
      VyraMotion.animateStaggerCards('.shadow-card', root);
    } else if (currentRoute === 'games') {
      VyraMotion.animateStaggerCards('.shadow-card', root);
    }
  }
}
