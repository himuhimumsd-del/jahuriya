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

  // Account & authentication guard for all protected user/app routes
  const isUserRoute = ['explore', 'profile', 'chats', 'chat', 'games', 'game-play', 'settings', 'edit-profile', 'profile-setup'].includes(currentRoute);
  const isAuthed = !!(window.__jahuriyaAuthed || (state.currentUser && state.currentUser.isAuthenticated === true));
  if (isUserRoute && (!isAuthed || (state.currentUser && state.currentUser.accountStatus === 'logged_out'))) {
    currentRoute = 'welcome';
    if (window.history && window.history.replaceState && window.location.protocol !== 'file:') {
      window.history.replaceState({}, '', '/');
    }
    renderWelcomeScreen(root);
    lucide.createIcons();
    if (typeof renderPersistentBottomNav === 'function') renderPersistentBottomNav(null);
    if (typeof showToast === 'function') {
      showToast("Please sign in to access Jahuriya.", "info");
    }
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
