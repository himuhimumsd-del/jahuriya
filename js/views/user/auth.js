/**
 * VYRA Auth, Welcome, Registration & Onboarding Views
 */
function renderWelcomeScreen(container) {
  const isPreRendered = container && container.querySelector('#cloud-shader-canvas');
  if (!isPreRendered && container) {
    container.innerHTML = `
    <!-- Landing Hero Container (Full Viewport Fit on Mobile 100dvh) -->
    <div class="relative w-full h-[100dvh] min-h-[100dvh] max-h-[100dvh] flex flex-col justify-between shrink-0 overflow-hidden selection:bg-[#680256] selection:text-white bg-[#FFFCFF]">
      
      <!-- =========================================================================
           TOP ATMOSPHERIC CLOUD SHADER (High-Visibility Billow Cloud Canopy)
           ========================================================================= -->
      <div class="absolute top-0 inset-x-0 w-full h-[38vh] sm:h-[44vh] pointer-events-none z-10 overflow-hidden" style="-webkit-mask-image: linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,1) 75%, rgba(0,0,0,0) 100%); mask-image: linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,1) 75%, rgba(0,0,0,0) 100%);">
        <canvas id="cloud-shader-canvas" class="w-full h-full block"></canvas>
      </div>

      <!-- Multi-layered Ambient Light & Atmospheric Mesh -->
      <div class="absolute -top-40 -left-40 w-[550px] h-[550px] bg-[#F6E5EF]/60 rounded-full blur-[110px] pointer-events-none z-0"></div>
      <div class="absolute top-16 -right-36 w-[520px] h-[520px] bg-[#F0E2EF]/65 rounded-full blur-[110px] pointer-events-none z-0"></div>
      
      <!-- Subtle Decorative Grid Lines -->
      <div class="absolute inset-0 bg-[linear-gradient(to_right,#68025608_1px,transparent_1px),linear-gradient(to_bottom,#68025608_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_40%,#000_70%,transparent_100%)] pointer-events-none z-0"></div>

      <!-- =========================================================================
           TOP TRANSLUCENT FLOATING APP BAR (Upper Jahuriya & Controls)
           ========================================================================= -->
      <header class="w-full max-w-md mx-auto px-4 pt-2.5 sm:pt-3.5 pb-1 z-40 relative">
        <div class="landing-glass-header rounded-full py-2 px-4 flex items-center justify-between shadow-[0_4px_20px_rgba(104,2,86,0.06)]">
          <!-- Left: Brand mark icon + wordmark text -->
          <div class="flex items-center gap-2 cursor-pointer select-none" onclick="navigateTo('welcome')">
            <div class="w-7 h-7 rounded-full bg-gradient-to-br from-[#FFF0F6] to-[#F7D4E8] flex items-center justify-center p-1 border border-[#F3C4E0] shadow-sm">
              <svg viewBox="0 0 24 24" class="w-full h-full fill-[#8B0058]" stroke="none">
                <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
              </svg>
            </div>
            <span class="font-serif font-black text-lg tracking-tight text-[#29212A]">Jahuriya</span>
          </div>

          <!-- Right: Notification Bell & Hamburger Menu -->
          <div class="flex items-center gap-2">
            <button onclick="toggleWelcomeNotifications()" class="relative w-8 h-8 rounded-full bg-white/70 hover:bg-white flex items-center justify-center text-[#680256] transition shadow-sm border border-white/80 active:scale-95" aria-label="Notifications" title="Notifications">
              <i data-lucide="bell" class="w-4 h-4"></i>
              <span class="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-[#E11D48] ring-2 ring-white animate-pulse"></span>
            </button>
            <button onclick="toggleWelcomeDrawer()" class="w-8 h-8 rounded-full bg-white/70 hover:bg-white flex items-center justify-center text-[#29212A] transition shadow-sm border border-white/80 active:scale-95" aria-label="Navigation Menu" title="Menu">
              <i data-lucide="menu" class="w-4 h-4"></i>
            </button>
          </div>
        </div>

        <!-- Accessible Hamburger Drawer Menu -->
        <div id="welcome-drawer" class="hidden absolute top-14 right-4 w-60 bg-surface/95 backdrop-blur-xl border border-surface-border rounded-2xl p-2.5 shadow-2xl z-50 transition-all">
          <a href="/about/" class="w-full text-left px-3 py-2.5 rounded-xl hover:bg-surface-secondary text-xs font-semibold text-ivory flex items-center gap-2.5 transition">
            <i data-lucide="info" class="w-4 h-4 text-ruby"></i>
            <span>About Jahuriya</span>
          </a>
          <a href="/features/" class="w-full text-left px-3 py-2.5 rounded-xl hover:bg-surface-secondary text-xs font-semibold text-ivory flex items-center gap-2.5 transition">
            <i data-lucide="sparkles" class="w-4 h-4 text-ruby"></i>
            <span>Features</span>
          </a>
          <a href="/safety/" class="w-full text-left px-3 py-2.5 rounded-xl hover:bg-surface-secondary text-xs font-semibold text-ivory flex items-center gap-2.5 transition">
            <i data-lucide="shield-check" class="w-4 h-4 text-ruby"></i>
            <span>Safety Centre</span>
          </a>
          <div class="h-px bg-surface-border my-1.5"></div>
          <a href="/terms-and-conditions/" class="w-full text-left px-3 py-2 rounded-xl hover:bg-surface-secondary text-xs font-semibold text-ivory flex items-center gap-2.5 transition">
            <i data-lucide="file-text" class="w-4 h-4 text-ruby"></i>
            <span>Terms of Service</span>
          </a>
          <a href="/privacy-policy/" class="w-full text-left px-3 py-2 rounded-xl hover:bg-surface-secondary text-xs font-semibold text-ivory flex items-center gap-2.5 transition">
            <i data-lucide="lock" class="w-4 h-4 text-ruby"></i>
            <span>Privacy Policy</span>
          </a>
        </div>
      </header>

      <!-- =========================================================================
           CENTER HERO SECTION (Exact placement matching reference mockup)
           ========================================================================= -->
      <main class="w-full max-w-md mx-auto px-4 pt-0.5 pb-1 sm:pb-2 text-center flex flex-col items-center z-30 relative my-auto">
        
        <!-- Official Jahuriya Centered Logo (Enlarged Standout Major Highlight) -->
        <div class="landing-brand-logo w-full max-w-[290px] xs:max-w-[325px] sm:max-w-[420px] md:max-w-[460px] mx-auto mt-0 mb-1.5 sm:mb-2.5 flex flex-col items-center justify-center transition-transform hover:scale-[1.02] duration-300 select-none">
          <img 
            src="assets/images/welcome/jahuriya-logo-tagline.png" 
            onerror="if (this.src.indexOf('jahuriya-logo-tagline.png') !== -1) { this.src = 'assets/images/welcome/Jahuriya%20Heart%20Logo%20with%20Tagline.png'; }"
            alt="Jahuriya — Chalo Kuchh Baat Karte Hien... ♡" 
            class="w-full h-auto object-contain drop-shadow-[0_10px_35px_rgba(104,2,86,0.20)]"
            loading="eager"
          />
        </div>

        <!-- 3 Translucent Glowing Feature Cards (18+ Verified, Safe & Discreet, Mini Games) -->
        <div class="flex items-center justify-center gap-1.5 sm:gap-2.5 mb-1.5 sm:mb-2 w-full max-w-md mx-auto">
          <div class="landing-glowing-chip flex-1 py-1 sm:py-1.5 px-2 sm:px-2.5 rounded-2xl flex items-center justify-center gap-1 cursor-default select-none">
            <img src="assets/icons/icon-verified.svg" class="w-3.5 h-3.5 shrink-0" alt="Verified">
            <span class="text-[10px] sm:text-[11px] font-bold text-[#29212A] whitespace-nowrap">18+ Verified</span>
          </div>
          <div class="landing-glowing-chip flex-1 py-1 sm:py-1.5 px-2 sm:px-2.5 rounded-2xl flex items-center justify-center gap-1 cursor-default select-none">
            <img src="assets/icons/icon-lock.svg" class="w-3.5 h-3.5 shrink-0" alt="Safe">
            <span class="text-[10px] sm:text-[11px] font-bold text-[#29212A] whitespace-nowrap">Safe &amp; Discreet</span>
          </div>
          <div class="landing-glowing-chip flex-1 py-1 sm:py-1.5 px-2 sm:px-2.5 rounded-2xl flex items-center justify-center gap-1 cursor-default select-none">
            <img src="assets/icons/icon-games.svg" class="w-3.5 h-3.5 shrink-0" alt="Games">
            <span class="text-[10px] sm:text-[11px] font-bold text-[#29212A] whitespace-nowrap">Mini Games</span>
          </div>
        </div>

        <!-- Hero Artwork Illustration: Resized, Flush Above Button with Grounding Bottom Drop Shadow -->
        <div class="relative w-full max-w-[305px] xs:max-w-[335px] sm:max-w-[380px] mx-auto mt-0 mb-0 translate-y-1 sm:translate-y-1.5 flex items-center justify-center select-none z-10">
          <!-- Warm halo glow -->
          <div class="absolute inset-x-8 bottom-3 h-20 bg-gradient-to-t from-[#F8DCEB] to-transparent rounded-full blur-xl pointer-events-none -z-10"></div>
          
          <!-- Bottom Drop Shadow grounding blend right where asset meets button -->
          <div class="absolute bottom-0 inset-x-8 h-4 bg-gradient-to-t from-black/35 via-black/15 to-transparent blur-[4px] pointer-events-none rounded-full z-20"></div>

          <img 
            src="assets/illustrations/jahuriya-hero-illustration.png" 
            alt="Jahuriya Community" 
            class="w-full h-auto object-contain max-h-[160px] xs:max-h-[185px] sm:max-h-[220px] drop-shadow-[0_12px_16px_rgba(40,10,35,0.30)] drop-shadow-[0_4px_8px_rgba(104,2,86,0.22)]"
            loading="eager"
          />
          <img src="assets/decorations/heart-outline.svg" class="absolute right-1 top-10 w-6 h-6 animate-pulse pointer-events-none opacity-85" alt="Heart" />
        </div>

        <!-- =========================================================================
             CALL-TO-ACTION BUTTON CLUSTER (Compact, Sleek, Seamlessly Blended)
             ========================================================================= -->
        <div class="w-full max-w-md mx-auto space-y-1.5 sm:space-y-2 z-30 relative px-1 mt-0">
          <!-- Primary CTA Button: Create 18+ Account (Sleek Compact Size) -->
          <button onclick="navigateTo('register')" class="landing-cta-primary w-full py-2.5 sm:py-3 px-4 sm:px-5 rounded-full text-white font-bold text-xs sm:text-sm flex items-center justify-between cursor-pointer group active:scale-[0.98] shadow-[0_6px_22px_rgba(126,0,84,0.35)]">
            <div class="flex items-center gap-2">
              <i data-lucide="user-plus" class="w-4 h-4 text-white/95"></i>
              <span class="tracking-wide">Create 18+ Account</span>
            </div>
            <span class="w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-white text-[#7E0054] flex items-center justify-center font-black shadow-sm group-hover:translate-x-1 transition-transform">
              <i data-lucide="arrow-right" class="w-3.5 h-3.5 stroke-[2.5]"></i>
            </span>
          </button>

          <!-- Secondary Glass Pill: Member Sign-in -->
          <button onclick="openLoginScreen()" class="landing-glowing-chip w-full py-2 sm:py-2.5 px-4 rounded-full text-[#29212A] hover:text-[#680256] font-semibold text-xs flex items-center justify-center gap-1.5 active:scale-[0.98]">
            <i data-lucide="log-in" class="w-3.5 h-3.5 text-[#7E0054]"></i>
            <span>Already a Member? Sign In</span>
          </button>
        </div>
      </main>

      <!-- =========================================================================
           BOTTOM DARK DEEP SHADOW & CROWD BLEND
           ========================================================================= -->
      <!-- Layer 1: Background Atmospheric Dark Shadow behind characters -->
      <div class="absolute bottom-0 inset-x-0 h-[44vh] sm:h-[48vh] bg-gradient-to-t from-[#09020C] via-[#16061B] via-[#2A0930]/90 to-transparent pointer-events-none z-[6]"></div>

      <!-- Layer 2: Walking Crowd Canvas (Active, Moving, Scaled from bottom to Admin card) -->
      <canvas id="crowd-canvas" class="absolute bottom-0 inset-x-0 w-full h-[45vh] sm:h-[50vh] pointer-events-none z-[12]"></canvas>

      <!-- Layer 3: Foreground Blend Shadow (Feather-blends lower torso/waist into dark floor) -->
      <div class="absolute bottom-0 inset-x-0 h-[20vh] sm:h-[24vh] bg-gradient-to-t from-[#09020C] via-[#09020C]/95 via-[#120417]/65 to-transparent pointer-events-none z-[14]"></div>

      <!-- =========================================================================
           BOTTOM SOCIAL PROOF & ADULT TRUST STATEMENT (Honest & Transparent)
           ========================================================================= -->
      <footer class="w-full max-w-md mx-auto px-4 pb-2.5 sm:pb-5 flex flex-col items-center gap-1.5 sm:gap-2 text-center z-30 relative pointer-events-auto">
        <!-- Honest Adult Community Trust Statement (No fabricated member counts) -->
        <div class="flex items-center justify-center gap-3 my-0.5">
          <div class="px-3.5 py-1 sm:py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center gap-2 text-white shadow-sm">
            <span class="w-2 h-2 rounded-full bg-[#10B981] shadow-[0_0_8px_#10B981] animate-pulse"></span>
            <span class="text-xs font-semibold tracking-wide">Adult Verified Community</span>
            <span class="text-white/40">•</span>
            <span class="text-[11px] text-[#F9D6EE]/90 font-medium">Strict 18+ Privacy</span>
          </div>
        </div>

        <!-- 18+ Age Disclaimer -->
        <div class="text-[10px] sm:text-[11px] text-white/80 font-medium flex items-center justify-center gap-1.5 text-center px-2 select-none drop-shadow-sm">
          <i data-lucide="shield-check" class="w-3.5 h-3.5 text-[#E88EBA] shrink-0"></i>
          <span>By entering, you confirm you are at least 18 years of age.</span>
        </div>
      </footer>
    </div>
  `;
  }

  // Initialize WebGL High-Visibility Cloud Shader at Top of Screen
  if (typeof initCloudShader === 'function') {
    initCloudShader('cloud-shader-canvas', {
      speed: 1.0,
      count: 5,
      cloudColor: '#FFFFFF',
      skyTopColor: '#7E1B68',
      skyBottomColor: '#FDECF6'
    });
  }

  // Initialize Active Walking Crowd Canvas Animation
  if (typeof initCrowdCanvas === 'function') {
    initCrowdCanvas('crowd-canvas', {
      src: 'assets/crowd-peeps.png',
      rows: 15,
      cols: 7
    });
  }

  // Render Lucide Icons
  if (typeof lucide !== 'undefined' && lucide.createIcons) {
    lucide.createIcons();
  }
}

// Global UI Handlers for Welcome Header Controls
window.toggleWelcomeDrawer = function () {
  const drawer = document.getElementById('welcome-drawer');
  if (drawer) drawer.classList.toggle('hidden');
};

window.toggleWelcomeNotifications = function () {
  if (typeof showToast === 'function') {
    showToast("Welcome to Jahuriya! Discover verified adult connections nearby.", "info");
  }
};

window.openLoginScreen = function () {
  currentAuthMode = 'login';
  navigateTo('register');
};

/**
 * SCREEN: AUTHENTICATION (REGISTER 18+ & LOGIN)
 */
let currentAuthMode = 'register'; // 'register' | 'login'

function renderRegisterScreen(container) {
  const currentDev = state.registeredDevices.find(d => d.deviceId === state.currentDeviceId);
  const activeSlotCount = currentDev ? currentDev.accounts.length : 1;
  const maxSlots = currentDev ? currentDev.maxAllowed : 2;
  const today = new Date();
  const eighteenYearsAgo = new Date(today.getFullYear() - 18, today.getMonth(), today.getDate()).toISOString().split('T')[0];

  container.innerHTML = `
        <div class="min-h-[calc(100vh-45px)] flex flex-col justify-center items-center px-4 py-8 bg-charcoal">
          <div class="w-full max-w-md bg-surface border border-surface-border rounded-3xl p-6 sm:p-8 shadow-card relative">
            <button onclick="navigateTo('welcome')" class="absolute top-6 left-6 text-muted hover:text-ivory transition" aria-label="Back">
              <i data-lucide="arrow-left" class="w-5 h-5"></i>
            </button>

            <div class="text-center mt-2 mb-5">
              <div class="inline-flex p-3 rounded-2xl bg-vyra-selected border border-[#E0CFDF] text-ruby mb-2.5 shadow-sm">
                <i data-lucide="shield-check" class="w-7 h-7"></i>
              </div>
              <h2 id="auth-title" class="text-xl font-bold text-ivory">
                ${currentAuthMode === 'login' ? 'Log In to Jahuriya' : 'Create 18+ Account'}
              </h2>
              <p id="auth-subtitle" class="text-xs text-muted mt-1">
                ${currentAuthMode === 'login' ? 'Enter your registered phone number to access your account' : 'Age Verification &amp; Device Policy Protected'}
              </p>
            </div>

            <!-- Auth Mode Switcher Pills -->
            <div class="flex p-1 bg-surface-secondary rounded-2xl mb-4 border border-surface-border">
              <button type="button" onclick="switchAuthMode('register')" id="tab-register"
                class="flex-1 py-2 text-xs font-semibold rounded-xl transition ${currentAuthMode === 'register' ? 'bg-gradient-ruby text-white shadow-ruby-sm' : 'text-muted hover:text-ivory'}">
                New Account (18+)
              </button>
              <button type="button" onclick="switchAuthMode('login')" id="tab-login"
                class="flex-1 py-2 text-xs font-semibold rounded-xl transition ${currentAuthMode === 'login' ? 'bg-gradient-ruby text-white shadow-ruby-sm' : 'text-muted hover:text-ivory'}">
                Log In
              </button>
            </div>

            <!-- Registration / Login Form -->
            <form id="reg-form" onsubmit="handleAuthSubmit(event)" class="space-y-4">
              <div>
                <label class="block text-xs font-semibold uppercase tracking-wider text-muted mb-1.5">Email Address</label>
                <input type="email" id="reg-email" required placeholder="you@example.com" value="${state.currentUser && state.currentUser.email ? state.currentUser.email : ''}"
                  class="w-full bg-surface-secondary border border-surface-border rounded-xl px-3 py-2.5 text-sm text-ivory focus:outline-none focus:border-ruby transition">
              </div>

              <div>
                <label class="block text-xs font-semibold uppercase tracking-wider text-muted mb-1.5">Password (Min 6 chars)</label>
                <input type="password" id="reg-password" required minlength="6" placeholder="••••••••"
                  class="w-full bg-surface-secondary border border-surface-border rounded-xl px-3 py-2.5 text-sm text-ivory focus:outline-none focus:border-ruby transition">
              </div>

              <div id="phone-container" class="${currentAuthMode === 'login' ? 'hidden' : 'block'}">
                <label class="block text-xs font-semibold uppercase tracking-wider text-muted mb-1.5">Phone Number</label>
                <div class="flex">
                  <span class="inline-flex items-center px-3 rounded-l-xl border border-r-0 border-surface-border bg-surface-secondary text-muted text-sm">+91</span>
                  <input type="tel" id="reg-phone" ${currentAuthMode === 'register' ? 'required' : ''} placeholder="98765 00000" maxlength="10" pattern="[0-9]{10}"
                    class="w-full bg-surface-secondary border border-surface-border rounded-r-xl px-3 py-2.5 text-sm text-ivory focus:outline-none focus:border-ruby transition">
                </div>
                <div class="flex items-center justify-between mt-1 text-[10px] text-muted">
                  <span>1 account per phone number</span>
                  <span class="font-mono text-ruby font-medium">Device: ${activeSlotCount}/${maxSlots} slots</span>
                </div>
              </div>

              <!-- Date of Birth (Shown in Register Mode Only) -->
              <div id="dob-container" class="${currentAuthMode === 'login' ? 'hidden' : 'block'} space-y-1">
                <label class="block text-xs font-semibold uppercase tracking-wider text-muted mb-1">Date of Birth (Strictly 18+)</label>
                <input type="date" id="reg-dob" ${currentAuthMode === 'register' ? 'required' : ''} max="${eighteenYearsAgo}"
                  class="w-full bg-surface-secondary border border-surface-border rounded-xl px-3 py-2.5 text-sm text-ivory focus:outline-none focus:border-ruby transition">
                <div id="age-calc-feedback" class="text-xs mt-1 font-medium hidden"></div>
              </div>

              <div class="p-3.5 rounded-2xl bg-surface-secondary border border-surface-border text-xs text-muted space-y-1">
                <div class="flex items-center gap-1.5 text-ivory font-medium">
                  <i data-lucide="shield-check" class="w-3.5 h-3.5 text-ruby"></i> Verified 18+ Community
                </div>
                <p id="auth-helper-text">${currentAuthMode === 'login' ? 'Sign in instantly with your Email &amp; Password.' : 'One-time 6-digit OTP is sent to your email to verify your account.'}</p>
              </div>

              <button type="submit" id="auth-submit-btn" class="w-full py-3.5 rounded-2xl bg-gradient-ruby text-white font-semibold text-sm shadow-ruby hover:opacity-95 transition active:scale-[0.98]">
                ${currentAuthMode === 'login' ? 'Log In with Password' : 'Verify Age &amp; Create Account'}
              </button>

              <button type="button" id="btn-otp-fallback" onclick="handleEmailOtpFallbackLogin()" class="${currentAuthMode === 'login' ? 'block' : 'hidden'} w-full py-2 text-xs text-ruby font-semibold hover:underline">
                Forgot password? Login with 1-time Email OTP
              </button>
            </form>

            <div class="mt-4 pt-3 border-t border-surface-border text-center">
              <p class="text-[11px] text-muted">
                By continuing, you confirm you are at least 18 years old and agree to our
                <a href="/terms-and-conditions/" class="text-ruby underline">Terms</a> and
                <a href="/privacy-policy/" class="text-ruby underline">Privacy Policy</a>.
              </p>
            </div>
          </div>
        </div>
      `;

  // DOB listener for real-time age verification
  const dobInput = document.getElementById('reg-dob');
  const feedback = document.getElementById('age-calc-feedback');
  if (dobInput && feedback) {
    dobInput.addEventListener('change', () => {
      const birth = new Date(dobInput.value);
      if (isNaN(birth)) return;
      const today = new Date();
      let age = today.getFullYear() - birth.getFullYear();
      const m = today.getMonth() - birth.getMonth();
      if (m < 0 || (m === 0 && today.getDate() < birth.getDate())) age--;

      feedback.classList.remove('hidden');
      if (age < 18) {
        feedback.className = 'text-xs mt-1 font-medium text-vyra-danger';
        feedback.textContent = `Age: ${age} years old. Underage access prohibited. Minimum 18 years required.`;
      } else {
        feedback.className = 'text-xs mt-1 font-medium text-vyra-success font-semibold';
        feedback.textContent = `Age verified: ${age} years old. Eligible for ${BRAND_NAME}.`;
      }
    });
  }

  if (typeof lucide !== 'undefined' && lucide.createIcons) {
    lucide.createIcons();
  }
}

window.switchAuthMode = function (mode) {
  currentAuthMode = mode;
  const title = document.getElementById('auth-title');
  const subtitle = document.getElementById('auth-subtitle');
  const tabReg = document.getElementById('tab-register');
  const tabLogin = document.getElementById('tab-login');
  const phoneContainer = document.getElementById('phone-container');
  const phoneInput = document.getElementById('reg-phone');
  const dobContainer = document.getElementById('dob-container');
  const dobInput = document.getElementById('reg-dob');
  const submitBtn = document.getElementById('auth-submit-btn');
  const helperText = document.getElementById('auth-helper-text');
  const otpFallback = document.getElementById('btn-otp-fallback');

  if (mode === 'login') {
    if (title) title.textContent = 'Log In to Jahuriya';
    if (subtitle) subtitle.textContent = 'Sign in with your Email & Password';
    if (tabReg) tabReg.className = 'flex-1 py-2 text-xs font-semibold rounded-xl transition text-muted hover:text-ivory';
    if (tabLogin) tabLogin.className = 'flex-1 py-2 text-xs font-semibold rounded-xl transition bg-gradient-ruby text-white shadow-ruby-sm';
    if (phoneContainer) phoneContainer.classList.add('hidden');
    if (phoneInput) phoneInput.removeAttribute('required');
    if (dobContainer) dobContainer.classList.add('hidden');
    if (dobInput) dobInput.removeAttribute('required');
    if (submitBtn) submitBtn.innerHTML = 'Log In with Password';
    if (helperText) helperText.innerHTML = 'Sign in instantly with your Email &amp; Password.';
    if (otpFallback) otpFallback.classList.remove('hidden');
  } else {
    if (title) title.textContent = 'Create 18+ Account';
    if (subtitle) subtitle.textContent = 'Age Verification & Device Policy Protected';
    if (tabReg) tabReg.className = 'flex-1 py-2 text-xs font-semibold rounded-xl transition bg-gradient-ruby text-white shadow-ruby-sm';
    if (tabLogin) tabLogin.className = 'flex-1 py-2 text-xs font-semibold rounded-xl transition text-muted hover:text-ivory';
    if (phoneContainer) phoneContainer.classList.remove('hidden');
    if (phoneInput) phoneInput.setAttribute('required', 'required');
    if (dobContainer) dobContainer.classList.remove('hidden');
    if (dobInput) dobInput.setAttribute('required', 'required');
    if (submitBtn) submitBtn.innerHTML = 'Verify Age &amp; Create Account';
    if (helperText) helperText.innerHTML = 'One-time 6-digit OTP is sent to your email to verify your account.';
    if (otpFallback) otpFallback.classList.add('hidden');
  }
};

window.freeDemoDeviceSlot = function () {
  const currentDev = state.registeredDevices.find(d => d.deviceId === state.currentDeviceId);
  if (currentDev) {
    // Keep at most 1 slot or clear mock duplicates
    currentDev.accounts = currentDev.accounts.filter(acc => acc !== '+91 98111 22334');
    if (currentDev.accounts.length >= currentDev.maxAllowed) {
      currentDev.accounts = [currentDev.accounts[0]]; // Retain only primary account
    }
    saveState();
    showToast("Demo slot freed up! You can now use your number.", "success");
    renderCurrentRoute();
  }
};

window.handleEmailOtpFallbackLogin = async function () {
  const emailInput = document.getElementById('reg-email');
  const email = emailInput ? emailInput.value.trim() : '';
  if (!email || !email.includes('@')) {
    showToast("Enter your registered email address first.", "error");
    return;
  }
  await triggerEmailOtpFlow({ mode: 'login', email, phone: (state.currentUser && state.currentUser.phone) || '' });
};

async function handleAuthSubmit(e) {
  e.preventDefault();
  const emailInput = document.getElementById('reg-email');
  const passwordInput = document.getElementById('reg-password');
  const email = emailInput ? emailInput.value.trim() : '';
  const password = passwordInput ? passwordInput.value : '';
  const phoneInputEl = document.getElementById('reg-phone');
  const phoneInput = phoneInputEl ? phoneInputEl.value.trim() : '';
  const formattedPhone = phoneInput ? '+91 ' + phoneInput : (state.currentUser && state.currentUser.phone) || '';

  if (!email || !email.includes('@')) {
    showToast("Please enter a valid email address.", "error");
    return;
  }
  if (!password || password.length < 6) {
    showToast("Password must be at least 6 characters.", "error");
    return;
  }

  // Handle LOGIN mode with Email + Password
  if (currentAuthMode === 'login') {
    const submitBtn = document.getElementById('auth-submit-btn');
    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = 'Signing In...';
    }
    const res = window.JahuriyaDB && typeof window.JahuriyaDB.signInWithPassword === 'function'
      ? await window.JahuriyaDB.signInWithPassword(email, password)
      : { ok: false, error: 'Auth service unavailable.' };

    if (submitBtn) {
      submitBtn.disabled = false;
      submitBtn.innerHTML = 'Log In with Password';
    }

    if (!res.ok) {
      showToast(res.error || "Invalid email or password.", "error");
      return;
    }

    state.currentUser.email = email;
    if (res.user && res.user.id) {
      state.currentUser.id = res.user.id;
    }
    completeLogin(formattedPhone);
    return;
  }

  // Handle REGISTER mode
  if (!phoneInput || phoneInput.length < 10) {
    showToast("Please enter a valid 10-digit phone number.", "error");
    return;
  }
  const dobVal = document.getElementById('reg-dob').value;
  const birth = new Date(dobVal);
  const today = new Date();
  let age = today.getFullYear() - birth.getFullYear();
  const m = today.getMonth() - birth.getMonth();
  if (m < 0 || (m === 0 && today.getDate() < birth.getDate())) age--;

  if (age < 18) {
    showToast("Access Denied: You must be at least 18 years old to join.", "error");
    return;
  }

  const currentDev = state.registeredDevices.find(d => d.deviceId === state.currentDeviceId);
  if (currentDev && currentDev.accounts.length >= currentDev.maxAllowed && !currentDev.accounts.includes(formattedPhone)) {
    openModal(`
          <div class="text-center">
            <div class="p-3 bg-vyra-warning-bg text-vyra-warning rounded-full w-12 h-12 flex items-center justify-center mx-auto mb-3 border border-[#FBE3A4]">
              <i data-lucide="shield-alert" class="w-6 h-6"></i>
            </div>
            <h3 class="text-lg font-bold text-ivory">Device Slot Allocation</h3>
            <p class="text-xs text-muted mt-2">
              Under Jahuriya integrity policies, a maximum of <strong>${currentDev.maxAllowed} accounts</strong> can be registered on this hardware identifier (${currentDev.deviceId}).
            </p>
            <div class="bg-surface-secondary p-3.5 rounded-2xl text-left text-xs text-muted mt-4 border border-surface-border space-y-1">
              <div>Active Device Accounts:</div>
              ${currentDev.accounts.map(acc => `<div class="font-mono text-ivory">• ${acc.slice(0, 7)}****${acc.slice(-4)} ${acc === '+91 98111 22334' ? '<span class=\"text-ruby text-[10px]\">(Mock Demo)</span>' : ''}</div>`).join('')}
            </div>

            <button onclick="freeAndProceedRegistration('${formattedPhone}', '${dobVal}', ${age}, '${email.replace(/'/g, '')}')" class="w-full mt-4 py-3 rounded-2xl bg-gradient-ruby text-white font-semibold text-xs shadow-ruby hover:opacity-95 transition active:scale-95">
              Free Up Demo Slot &amp; Register My Number
            </button>
            <button onclick="closeModal()" class="w-full mt-2 py-2 rounded-xl bg-surface-secondary text-muted text-xs hover:text-ivory transition">
              Cancel
            </button>
          </div>
        `);
    logAdminActivity('Device Limit Prompted to Free Demo Slot', `Device ${currentDev.deviceId}`);
    return;
  }

  await triggerPasswordSignUpFlow({ mode: 'register', email, password, phone: formattedPhone, dob: dobVal, age });
}

async function triggerPasswordSignUpFlow(payload) {
  const submitBtn = document.getElementById('auth-submit-btn');
  if (submitBtn) {
    submitBtn.disabled = true;
    submitBtn.textContent = 'Creating Account...';
  }

  const res = window.JahuriyaDB && typeof window.JahuriyaDB.signUpWithEmailPassword === 'function'
    ? await window.JahuriyaDB.signUpWithEmailPassword(payload.email, payload.password)
    : { ok: false, error: 'Auth service unavailable.' };

  if (submitBtn) {
    submitBtn.disabled = false;
    submitBtn.innerHTML = 'Verify Age &amp; Create Account';
  }

  if (!res.ok) {
    showToast(res.error || "Could not create account.", "error");
    return;
  }

  state.currentUser.email = payload.email;
  if (res.user && res.user.id) {
    state.currentUser.id = res.user.id;
  }

  if (res.session) {
    completeRegistration(payload.phone, payload.dob, payload.age);
    return;
  }

  window._pendingAuthPayload = payload;
  openEmailOtpModal(payload);
}

async function freeAndProceedRegistration(phone, dob, age, email) {
  closeModal();
  const currentDev = state.registeredDevices.find(d => d.deviceId === state.currentDeviceId);
  if (currentDev) {
    if (currentDev.accounts.includes('+91 98111 22334')) {
      currentDev.accounts = currentDev.accounts.filter(a => a !== '+91 98111 22334');
    } else if (currentDev.accounts.length >= currentDev.maxAllowed) {
      currentDev.accounts.pop();
    }
    saveState();
  }
  const passwordEl = document.getElementById('reg-password');
  const password = passwordEl ? passwordEl.value : '';
  if (password && password.length >= 6) {
    await triggerPasswordSignUpFlow({ mode: 'register', email, password, phone, dob, age });
  } else {
    await triggerEmailOtpFlow({ mode: 'register', email, phone, dob, age });
  }
}

async function triggerEmailOtpFlow(payload) {
  const submitBtn = document.getElementById('auth-submit-btn');
  if (submitBtn) {
    submitBtn.disabled = true;
    submitBtn.textContent = 'Sending Verification Code...';
  }

  let otpSent = false;
  if (window.JahuriyaDB && typeof window.JahuriyaDB.sendEmailOtp === 'function') {
    const res = await window.JahuriyaDB.sendEmailOtp(payload.email);
    otpSent = res.ok;
    if (!res.ok) {
      showToast(res.error || "Could not send email OTP.", "error");
    }
  }

  if (submitBtn) {
    submitBtn.disabled = false;
    submitBtn.innerHTML = payload.mode === 'login' ? 'Log In with Password' : 'Verify Age &amp; Create Account';
  }

  if (!otpSent) return;

  window._pendingAuthPayload = payload;
  openEmailOtpModal(payload);
}

function startCrossTabAuthWatcher() {
  if (window._crossTabAuthCleanup) {
    window._crossTabAuthCleanup();
  }
  const tryAutoComplete = async () => {
    if (!window._pendingAuthPayload || !window.JahuriyaDB || typeof window.JahuriyaDB.getSession !== 'function') return;
    if (!document.getElementById('btn-check-email-link')) return;
    const session = await window.JahuriyaDB.getSession();
    if (session && session.user) {
      const payload = window._pendingAuthPayload;
      window._pendingAuthPayload = null;
      if (window._crossTabAuthCleanup) window._crossTabAuthCleanup();
      state.currentUser.email = payload.email;
      state.currentUser.id = session.user.id;
      if (payload.mode === 'login') {
        completeLogin(payload.phone);
      } else {
        completeRegistration(payload.phone, payload.dob, payload.age);
      }
    }
  };

  const onStorage = (e) => {
    if (!e || !e.key || e.key.includes('auth-token') || e.key === 'jahuriya_auth_verified_at') {
      tryAutoComplete();
    }
  };
  const onFocus = () => { tryAutoComplete(); };
  const onVisibility = () => {
    if (document.visibilityState === 'visible') tryAutoComplete();
  };
  window.addEventListener('storage', onStorage);
  window.addEventListener('focus', onFocus);
  document.addEventListener('visibilitychange', onVisibility);

  const pollTimer = setInterval(() => {
    if (!document.getElementById('btn-check-email-link')) {
      if (window._crossTabAuthCleanup) window._crossTabAuthCleanup();
      return;
    }
    tryAutoComplete();
  }, 1500);

  let bc = null;
  if (typeof BroadcastChannel !== 'undefined') {
    bc = new BroadcastChannel('jahuriya_auth');
    bc.onmessage = () => { tryAutoComplete(); };
  }

  window._crossTabAuthCleanup = () => {
    clearInterval(pollTimer);
    window.removeEventListener('storage', onStorage);
    window.removeEventListener('focus', onFocus);
    document.removeEventListener('visibilitychange', onVisibility);
    if (bc) {
      try { bc.close(); } catch (e) {}
    }
    window._crossTabAuthCleanup = null;
  };
}

function openEmailOtpModal(payload) {
  startCrossTabAuthWatcher();
  openModal(`
        <div class="space-y-4">
          <div class="text-center">
            <div class="w-10 h-10 rounded-2xl bg-vyra-selected border border-[#E0CFDF] text-ruby flex items-center justify-center mx-auto mb-2">
              <i data-lucide="mail-check" class="w-5 h-5"></i>
            </div>
            <h3 class="text-lg font-bold text-ivory">Check Your Email</h3>
            <p class="text-xs text-muted mt-1">
              We sent a login link to <strong>${payload.email}</strong>. Click the link in your email to sign in automatically (or enter a 6-digit code if shown).
            </p>
          </div>
          <button type="button" id="btn-check-email-link" onclick="checkEmailLinkVerified()" class="w-full py-3.5 rounded-2xl bg-gradient-ruby text-white font-semibold text-sm shadow-ruby active:scale-[0.98]">
            I Clicked the Link in Email &rarr; Continue
          </button>
          <p id="email-modal-status" class="text-xs text-center text-vyra-danger font-medium hidden"></p>
          <div class="pt-1 border-t border-surface-border space-y-2">
            <input type="text" id="email-otp-code" maxlength="6" inputmode="numeric" placeholder="Optional 6-digit OTP"
              class="w-full h-11 text-center text-base font-bold tracking-[0.3em] bg-surface-secondary border border-surface-border rounded-xl text-ivory focus:outline-none focus:border-ruby">
            <button id="btn-verify-email-otp" onclick="submitEmailOtpVerification()" class="w-full py-2.5 rounded-xl bg-surface-secondary border border-surface-border text-ivory font-semibold text-xs hover:border-ruby transition">
              Verify 6-Digit Code Instead
            </button>
          </div>
          <button type="button" id="btn-resend-email-otp" onclick="resendPendingEmailOtp()" class="w-full py-1.5 text-xs text-muted hover:text-ivory transition">
            Didn't receive email? Resend
          </button>
        </div>
      `);
}

window.checkEmailLinkVerified = async function () {
  const btn = document.getElementById('btn-check-email-link');
  const payload = window._pendingAuthPayload;
  if (!payload || !window.JahuriyaDB || typeof window.JahuriyaDB.getSession !== 'function') return;
  if (btn) {
    btn.disabled = true;
    btn.textContent = 'Checking verification...';
  }
  const session = await window.JahuriyaDB.getSession();
  if (session && session.user) {
    state.currentUser.email = payload.email;
    state.currentUser.id = session.user.id;
    if (payload.mode === 'login') {
      completeLogin(payload.phone);
    } else {
      completeRegistration(payload.phone, payload.dob, payload.age);
    }
    return;
  }
  if (btn) {
    btn.disabled = false;
    btn.innerHTML = 'I Clicked the Link in Email &rarr; Continue';
  }
  const statusEl = document.getElementById('email-modal-status');
  if (statusEl) {
    statusEl.textContent = 'Session not detected yet. Click the email link (it opens a new logged-in tab) or sign in with your Password.';
    statusEl.classList.remove('hidden');
  }
  showToast("Please click the link in your email first, then tap Continue.", "info");
};

window.resendPendingEmailOtp = async function () {
  const btn = document.getElementById('btn-resend-email-otp');
  const payload = window._pendingAuthPayload;
  if (!payload || !window.JahuriyaDB) return;
  if (btn) {
    btn.disabled = true;
    btn.textContent = 'Sending...';
  }
  const res = await window.JahuriyaDB.sendEmailOtp(payload.email);
  if (res.ok) {
    showToast("New OTP sent to " + payload.email, "success");
  } else {
    showToast(res.error || "Failed to resend OTP", "error");
  }
  let secs = 30;
  const timer = setInterval(() => {
    secs--;
    if (!btn) { clearInterval(timer); return; }
    if (secs <= 0) {
      clearInterval(timer);
      btn.disabled = false;
      btn.textContent = "Didn't receive code? Resend OTP";
    } else {
      btn.textContent = `Resend available in ${secs}s`;
    }
  }, 1000);
};

window.submitEmailOtpVerification = async function () {
  const codeInput = document.getElementById('email-otp-code');
  const btn = document.getElementById('btn-verify-email-otp');
  const payload = window._pendingAuthPayload;
  if (!codeInput || !payload) return;

  const token = codeInput.value.trim();
  if (token.length < 6) {
    showToast("Please enter the 6-digit OTP from your email.", "error");
    return;
  }

  if (btn) {
    btn.disabled = true;
    btn.textContent = 'Verifying...';
  }

  const res = await window.JahuriyaDB.verifyEmailOtp(payload.email, token);
  if (!res.ok) {
    showToast(res.error || "Invalid or expired OTP.", "error");
    if (btn) {
      btn.disabled = false;
      btn.textContent = 'Verify & Continue';
    }
    return;
  }

  state.currentUser.email = payload.email;
  if (res.user && res.user.id) {
    state.currentUser.id = res.user.id;
  }

  if (payload.mode === 'login') {
    completeLogin(payload.phone);
  } else {
    completeRegistration(payload.phone, payload.dob, payload.age);
  }
};

async function completeLogin(phone) {
  closeModal();
  if (phone) state.currentUser.phone = phone;
  window.__jahuriyaAuthed = true;
  state.currentUser.isAuthenticated = true;
  state.currentUser.accountStatus = 'active';

  // Ensure this phone is in current device registered list
  const currentDev = state.registeredDevices.find(d => d.deviceId === state.currentDeviceId);
  if (phone && currentDev && !currentDev.accounts.includes(phone)) {
    if (currentDev.accounts.length >= currentDev.maxAllowed) {
      currentDev.accounts = currentDev.accounts.filter(a => a !== '+91 98111 22334');
    }
    if (!currentDev.accounts.includes(phone)) {
      currentDev.accounts.push(phone);
    }
  }

  let hasCompletedProfile = !!(state.currentUser.profileCompleted && state.currentUser.name && state.currentUser.name !== 'Alex Mercer');

  if (window.JahuriyaDB && typeof window.JahuriyaDB.fetchUserProfile === 'function' && state.currentUser.id) {
    const remoteProfile = await window.JahuriyaDB.fetchUserProfile(state.currentUser.id);
    if (remoteProfile && remoteProfile.name && remoteProfile.name !== 'Alex Mercer' && remoteProfile.name !== 'Jahuriya Member') {
      state.currentUser.name = remoteProfile.name;
      if (remoteProfile.bio) state.currentUser.bio = remoteProfile.bio;
      if (remoteProfile.city) state.currentUser.city = remoteProfile.city;
      if (remoteProfile.avatar) state.currentUser.avatar = remoteProfile.avatar;
      if (remoteProfile.age) state.currentUser.age = remoteProfile.age;
      if (remoteProfile.phone) state.currentUser.phone = remoteProfile.phone;
      if (typeof remoteProfile.lat === 'number') state.currentUser.lat = remoteProfile.lat;
      if (typeof remoteProfile.lng === 'number') state.currentUser.lng = remoteProfile.lng;
      state.currentUser.isVip = !!remoteProfile.is_vip;
      state.currentUser.profileCompleted = true;
      hasCompletedProfile = true;
    }
  }

  logAdminActivity('User Logged In', state.currentUser.email || state.currentUser.phone || state.currentUser.id);
  saveState();

  if (typeof window.bindRealtimeChatListener === 'function') {
    window.bindRealtimeChatListener();
  }

  if (!hasCompletedProfile) {
    state.currentUser.profileCompleted = false;
    saveState();
    showToast("Let's set up your profile first!", "info");
    navigateTo('profile-setup');
    return;
  }

  if (window.JahuriyaDB && typeof window.JahuriyaDB.syncUserProfile === 'function') {
    window.JahuriyaDB.syncUserProfile(state.currentUser, true);
  }
  showToast("Welcome back! Logged in successfully.", "success");
  navigateTo('explore');
}

function completeRegistration(phone, dob, age) {
  closeModal();
  window.__jahuriyaAuthed = true;
  state.currentUser.isAuthenticated = true;
  state.currentUser.phone = phone;
  state.currentUser.dob = dob;
  state.currentUser.age = age;
  state.currentUser.accountStatus = 'active';

  // Save to device
  const currentDev = state.registeredDevices.find(d => d.deviceId === state.currentDeviceId);
  if (currentDev) {
    if (currentDev.accounts.includes('+91 98111 22334')) {
      currentDev.accounts = currentDev.accounts.filter(a => a !== '+91 98111 22334');
    }
    if (!currentDev.accounts.includes(phone)) {
      currentDev.accounts.push(phone);
    }
  }
  saveState();

  if (window.JahuriyaDB && typeof window.JahuriyaDB.syncUserProfile === 'function') {
    window.JahuriyaDB.syncUserProfile(state.currentUser);
  }

  logAdminActivity('New Account Registered', `${phone} (Age: ${age})`);
  showToast("Phone verified successfully!", "success");
  navigateTo('profile-setup');
}

/**
 * SCREEN: PROFILE SETUP & LOCATION DEMO
 */
const INDIAN_CITIES_COORDS = [
  { city: 'Mumbai', state: 'Maharashtra', lat: 19.0760, lng: 72.8777 },
  { city: 'Pune', state: 'Maharashtra', lat: 18.5204, lng: 73.8567 },
  { city: 'Nagpur', state: 'Maharashtra', lat: 21.1458, lng: 79.0882 },
  { city: 'Delhi', state: 'Delhi', lat: 28.6139, lng: 77.2090 },
  { city: 'Bengaluru', state: 'Karnataka', lat: 12.9716, lng: 77.5946 },
  { city: 'Hyderabad', state: 'Telangana', lat: 17.3850, lng: 78.4867 },
  { city: 'Chennai', state: 'Tamil Nadu', lat: 13.0827, lng: 80.2707 },
  { city: 'Kolkata', state: 'West Bengal', lat: 22.5726, lng: 88.3639 },
  { city: 'Ahmedabad', state: 'Gujarat', lat: 23.0225, lng: 72.5714 },
  { city: 'Surat', state: 'Gujarat', lat: 21.1702, lng: 72.8311 },
  { city: 'Jaipur', state: 'Rajasthan', lat: 26.9124, lng: 75.7873 },
  { city: 'Raipur', state: 'Chhattisgarh', lat: 21.2514, lng: 81.6296 },
  { city: 'Bhopal', state: 'Madhya Pradesh', lat: 23.2599, lng: 77.4126 },
  { city: 'Indore', state: 'Madhya Pradesh', lat: 22.7196, lng: 75.8577 },
  { city: 'Lucknow', state: 'Uttar Pradesh', lat: 26.8467, lng: 80.9462 },
  { city: 'Chandigarh', state: 'Punjab', lat: 30.7333, lng: 76.7794 },
  { city: 'Patna', state: 'Bihar', lat: 25.5941, lng: 85.1376 },
  { city: 'Kochi', state: 'Kerala', lat: 9.9312, lng: 76.2673 },
  { city: 'Goa', state: 'Goa', lat: 15.2993, lng: 74.1240 }
];

function renderProfileSetupScreen(container) {
  container.innerHTML = `
        <div class="min-h-[calc(100vh-45px)] flex flex-col justify-center items-center px-4 py-6 sm:py-10 bg-charcoal">
          <div class="w-full max-w-lg bg-surface border border-surface-border rounded-3xl p-5 sm:p-8 shadow-card space-y-5">
            <div class="text-center">
              <h2 class="text-xl sm:text-2xl font-black text-ivory">Complete Your Profile</h2>
              <p class="text-xs text-muted mt-1">Set how other verified members discover you</p>
            </div>

            <form id="profile-setup-form" onsubmit="handleSaveInitialProfile(event)" class="space-y-4">
              <!-- Avatar Upload & Selection -->
              <div class="flex flex-col items-center gap-2.5">
                <input type="file" id="user-avatar-upload" accept="image/*" class="hidden" onchange="handleUserAvatarUpload(event)">
                
                <div class="relative group cursor-pointer" onclick="document.getElementById('user-avatar-upload').click()" title="Click to upload your own photo">
                  <img id="avatar-preview" src="${state.currentUser.avatar}" alt="Preview" 
                    class="w-24 h-24 rounded-2xl object-cover border-2 border-ruby shadow-md transition-transform group-hover:scale-105">
                  <div class="absolute -bottom-1.5 -right-1.5 w-8 h-8 rounded-full bg-gradient-ruby text-white flex items-center justify-center shadow-ruby border-2 border-surface">
                    <i data-lucide="camera" class="w-4 h-4"></i>
                  </div>
                </div>

                <!-- Upload Own Photo Button -->
                <div class="flex flex-wrap items-center justify-center gap-2 pt-0.5">
                  <button type="button" onclick="document.getElementById('user-avatar-upload').click()" 
                    class="px-3.5 py-1.5 rounded-xl bg-surface-secondary hover:bg-surface text-ivory font-semibold text-xs border border-surface-border flex items-center gap-1.5 transition active:scale-95 shadow-sm">
                    <i data-lucide="upload" class="w-3.5 h-3.5 text-ruby"></i> Upload Your Photo
                  </button>
                </div>

                <!-- Sample Presets Row -->
                <div class="flex items-center gap-2 text-[11px] text-muted">
                  <span class="text-[10px] uppercase font-bold text-muted/80">or preset:</span>
                  <button type="button" onclick="selectSampleAvatar(1)" class="px-2.5 py-0.5 rounded-lg bg-surface-secondary hover:bg-surface text-muted hover:text-ivory border border-surface-border transition text-[11px]">Avatar 1</button>
                  <button type="button" onclick="selectSampleAvatar(2)" class="px-2.5 py-0.5 rounded-lg bg-surface-secondary hover:bg-surface text-muted hover:text-ivory border border-surface-border transition text-[11px]">Avatar 2</button>
                  <button type="button" onclick="selectSampleAvatar(3)" class="px-2.5 py-0.5 rounded-lg bg-surface-secondary hover:bg-surface text-muted hover:text-ivory border border-surface-border transition text-[11px]">Avatar 3</button>
                </div>
              </div>

              <!-- Display Name -->
              <div>
                <label class="block text-xs font-semibold text-muted uppercase tracking-wider mb-1">Display Name</label>
                <input type="text" id="setup-name" value="${state.currentUser.name}" required placeholder="Your preferred name or alias"
                  class="w-full bg-surface-secondary border border-surface-border rounded-xl px-3.5 py-2.5 text-sm text-ivory focus:outline-none focus:border-ruby transition">
              </div>

              <!-- About Me (Bio) with comfortable height and line-spacing -->
              <div>
                <label class="block text-xs font-semibold text-muted uppercase tracking-wider mb-1">About Me (Bio)</label>
                <textarea id="setup-bio" rows="3" required placeholder="Tell nearby members what you enjoy, your vibe, hobbies, or conversation starters..."
                  class="w-full bg-surface-secondary border border-surface-border rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-ivory focus:outline-none focus:border-ruby leading-relaxed resize-none transition">${state.currentUser.bio}</textarea>
              </div>

              <!-- Resized & Auto-Detecting Location Card -->
              <div class="p-3.5 rounded-2xl bg-surface-secondary/70 border border-surface-border space-y-2.5 shadow-sm">
                <div class="flex items-center justify-between gap-2">
                  <div class="flex items-center gap-1.5 min-w-0">
                    <i data-lucide="map-pin" class="w-4 h-4 text-ruby shrink-0"></i>
                    <span class="text-xs font-bold text-ivory">Your Location</span>
                  </div>
                  <button type="button" id="btn-detect-location" onclick="detectUserLocation(false)" 
                    class="px-2.5 py-1 rounded-xl bg-vyra-selected hover:bg-[#E5D2E4] text-ruby text-[11px] font-semibold flex items-center gap-1 border border-[#E0CFDF] transition active:scale-95 shrink-0" title="Request device GPS location">
                    <i data-lucide="crosshair" class="w-3.5 h-3.5 text-ruby"></i>
                    <span>Auto-Detect</span>
                  </button>
                </div>

                <div id="location-status-badge" class="text-[10px] text-muted leading-tight">
                  Approximate proximity perimeter used (exact coordinates never shared).
                </div>

                <div class="grid grid-cols-2 gap-2 pt-0.5">
                  <div>
                    <label class="text-[10px] font-bold uppercase tracking-wider text-muted block mb-1">City</label>
                    <select id="setup-city" onchange="syncLocationStateFromCity(this.value)" class="w-full bg-surface border border-surface-border rounded-xl text-xs py-2 px-2.5 text-ivory focus:outline-none focus:border-ruby transition font-medium">
                      <option value="Mumbai" ${state.currentUser.city === 'Mumbai' ? 'selected' : ''}>Mumbai</option>
                      <option value="Pune" ${state.currentUser.city === 'Pune' ? 'selected' : ''}>Pune</option>
                      <option value="Nagpur" ${state.currentUser.city === 'Nagpur' ? 'selected' : ''}>Nagpur</option>
                      <option value="Delhi" ${state.currentUser.city === 'Delhi' ? 'selected' : ''}>Delhi NCR</option>
                      <option value="Bengaluru" ${state.currentUser.city === 'Bengaluru' ? 'selected' : ''}>Bengaluru</option>
                      <option value="Hyderabad" ${state.currentUser.city === 'Hyderabad' ? 'selected' : ''}>Hyderabad</option>
                      <option value="Chennai" ${state.currentUser.city === 'Chennai' ? 'selected' : ''}>Chennai</option>
                      <option value="Kolkata" ${state.currentUser.city === 'Kolkata' ? 'selected' : ''}>Kolkata</option>
                      <option value="Ahmedabad" ${state.currentUser.city === 'Ahmedabad' ? 'selected' : ''}>Ahmedabad</option>
                      <option value="Surat" ${state.currentUser.city === 'Surat' ? 'selected' : ''}>Surat</option>
                      <option value="Jaipur" ${state.currentUser.city === 'Jaipur' ? 'selected' : ''}>Jaipur</option>
                      <option value="Raipur" ${state.currentUser.city === 'Raipur' ? 'selected' : ''}>Raipur (CG)</option>
                      <option value="Bhopal" ${state.currentUser.city === 'Bhopal' ? 'selected' : ''}>Bhopal</option>
                      <option value="Indore" ${state.currentUser.city === 'Indore' ? 'selected' : ''}>Indore</option>
                      <option value="Lucknow" ${state.currentUser.city === 'Lucknow' ? 'selected' : ''}>Lucknow</option>
                      <option value="Chandigarh" ${state.currentUser.city === 'Chandigarh' ? 'selected' : ''}>Chandigarh</option>
                      <option value="Patna" ${state.currentUser.city === 'Patna' ? 'selected' : ''}>Patna</option>
                      <option value="Kochi" ${state.currentUser.city === 'Kochi' ? 'selected' : ''}>Kochi</option>
                      <option value="Goa" ${state.currentUser.city === 'Goa' ? 'selected' : ''}>Goa</option>
                    </select>
                  </div>
                  <div>
                    <label class="text-[10px] font-bold uppercase tracking-wider text-muted block mb-1">State</label>
                    <select id="setup-state" class="w-full bg-surface border border-surface-border rounded-xl text-xs py-2 px-2.5 text-ivory focus:outline-none focus:border-ruby transition font-medium">
                      <option value="Maharashtra" ${state.currentUser.state === 'Maharashtra' ? 'selected' : ''}>Maharashtra</option>
                      <option value="Delhi" ${state.currentUser.state === 'Delhi' ? 'selected' : ''}>Delhi</option>
                      <option value="Karnataka" ${state.currentUser.state === 'Karnataka' ? 'selected' : ''}>Karnataka</option>
                      <option value="Telangana" ${state.currentUser.state === 'Telangana' ? 'selected' : ''}>Telangana</option>
                      <option value="Tamil Nadu" ${state.currentUser.state === 'Tamil Nadu' ? 'selected' : ''}>Tamil Nadu</option>
                      <option value="West Bengal" ${state.currentUser.state === 'West Bengal' ? 'selected' : ''}>West Bengal</option>
                      <option value="Gujarat" ${state.currentUser.state === 'Gujarat' ? 'selected' : ''}>Gujarat</option>
                      <option value="Rajasthan" ${state.currentUser.state === 'Rajasthan' ? 'selected' : ''}>Rajasthan</option>
                      <option value="Chhattisgarh" ${state.currentUser.state === 'Chhattisgarh' ? 'selected' : ''}>Chhattisgarh</option>
                      <option value="Madhya Pradesh" ${state.currentUser.state === 'Madhya Pradesh' ? 'selected' : ''}>Madhya Pradesh</option>
                      <option value="Uttar Pradesh" ${state.currentUser.state === 'Uttar Pradesh' ? 'selected' : ''}>Uttar Pradesh</option>
                      <option value="Punjab" ${state.currentUser.state === 'Punjab' ? 'selected' : ''}>Punjab</option>
                      <option value="Bihar" ${state.currentUser.state === 'Bihar' ? 'selected' : ''}>Bihar</option>
                      <option value="Kerala" ${state.currentUser.state === 'Kerala' ? 'selected' : ''}>Kerala</option>
                      <option value="Goa" ${state.currentUser.state === 'Goa' ? 'selected' : ''}>Goa</option>
                    </select>
                  </div>
                </div>
              </div>

              <button type="submit" class="w-full py-3.5 rounded-2xl bg-gradient-ruby text-white font-semibold text-sm shadow-ruby hover:opacity-95 transition active:scale-[0.98]">
                Enter Social Discovery
              </button>
            </form>
          </div>
        </div>
      `;

  if (typeof lucide !== 'undefined' && lucide.createIcons) {
    lucide.createIcons();
  }

  // Proactively detect device location with permission request
  setTimeout(() => {
    detectUserLocation(true);
  }, 350);
}

window.syncLocationStateFromCity = function (city) {
  const match = INDIAN_CITIES_COORDS.find(c => c.city.toLowerCase() === city.toLowerCase());
  if (match) {
    const stateSelect = document.getElementById('setup-state');
    if (stateSelect) {
      stateSelect.value = match.state;
    }
  }
};

window.detectUserLocation = function (silent = false) {
  const badge = document.getElementById('location-status-badge');
  const btn = document.getElementById('btn-detect-location');

  if (!navigator.geolocation) {
    if (!silent && badge) {
      badge.innerHTML = `<span class="text-vyra-warning font-medium">Geolocation not supported by device. Select manually.</span>`;
    }
    return;
  }

  if (badge && !silent) {
    badge.innerHTML = `<span class="text-ruby font-medium flex items-center gap-1"><span class="animate-ping inline-flex h-2 w-2 rounded-full bg-ruby opacity-75"></span> Fetching GPS location...</span>`;
  }

  navigator.geolocation.getCurrentPosition(
    pos => {
      const { latitude, longitude } = pos.coords;
      // Find nearest Indian reference city
      let nearest = INDIAN_CITIES_COORDS[0];
      let minDistance = Infinity;

      INDIAN_CITIES_COORDS.forEach(item => {
        const dLat = (item.lat - latitude) * (Math.PI / 180);
        const dLng = (item.lng - longitude) * (Math.PI / 180);
        const a = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
          Math.cos(latitude * (Math.PI / 180)) * Math.cos(item.lat * (Math.PI / 180)) *
          Math.sin(dLng / 2) * Math.sin(dLng / 2);
        const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
        const dist = 6371 * c; // Earth radius in km
        if (dist < minDistance) {
          minDistance = dist;
          nearest = item;
        }
      });

      // Update inputs
      const citySelect = document.getElementById('setup-city');
      const stateSelect = document.getElementById('setup-state');
      if (citySelect) citySelect.value = nearest.city;
      if (stateSelect) stateSelect.value = nearest.state;

      if (badge) {
        badge.innerHTML = `<span class="text-vyra-success font-semibold flex items-center gap-1">✓ Detected: ${nearest.city}, ${nearest.state} (~${Math.round(minDistance)} km)</span>`;
      }
      if (btn) {
        btn.classList.add('bg-vyra-success-bg', 'text-vyra-success', 'border-[#BCE4CD]');
        btn.innerHTML = `<i data-lucide="check" class="w-3.5 h-3.5 text-vyra-success"></i> Detected`;
        if (typeof lucide !== 'undefined' && lucide.createIcons) lucide.createIcons();
      }

      if (!silent) {
        showToast(`Location set to ${nearest.city}, ${nearest.state}`, "success");
      }
    },
    err => {
      if (badge) {
        badge.innerHTML = `<span class="text-muted">Location access skipped or denied. Using manual city selection.</span>`;
      }
    },
    { timeout: 7000, enableHighAccuracy: false, maximumAge: 60000 }
  );
};

window.handleUserAvatarUpload = function (event) {
  const file = event.target.files && event.target.files[0];
  if (!file) return;

  if (!file.type.startsWith('image/')) {
    showToast("Please choose a valid image (PNG, JPG, WebP)", "error");
    return;
  }

  if (file.size > 8 * 1024 * 1024) {
    showToast("Image too large (Max 8MB allowed)", "error");
    return;
  }

  const reader = new FileReader();
  reader.onload = function (e) {
    const dataUrl = e.target.result;
    state.currentUser.avatar = dataUrl;
    const preview = document.getElementById('avatar-preview');
    if (preview) {
      preview.src = dataUrl;
    }
    showToast("Profile photo uploaded!", "success");
  };
  reader.readAsDataURL(file);
};

function selectSampleAvatar(index) {
  const urls = [
    'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=600',
    'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=600',
    'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&q=80&w=600'
  ];
  state.currentUser.avatar = urls[index - 1];
  const preview = document.getElementById('avatar-preview');
  if (preview) preview.src = state.currentUser.avatar;
}

function handleSaveInitialProfile(e) {
  e.preventDefault();
  state.currentUser.name = document.getElementById('setup-name').value;
  state.currentUser.bio = document.getElementById('setup-bio').value;
  state.currentUser.city = document.getElementById('setup-city').value;
  state.currentUser.state = document.getElementById('setup-state').value;
  state.currentUser.profileCompleted = true;

  const cityMatch = INDIAN_CITIES_COORDS.find(c => c.city.toLowerCase() === (state.currentUser.city || '').toLowerCase());
  if (cityMatch) {
    state.currentUser.lat = cityMatch.lat;
    state.currentUser.lng = cityMatch.lng;
  }
  saveState();

  if (window.JahuriyaDB && typeof window.JahuriyaDB.syncUserProfile === 'function') {
    window.JahuriyaDB.syncUserProfile(state.currentUser, true);
  }
  if (typeof window.bindRealtimeChatListener === 'function') {
    window.bindRealtimeChatListener();
  }

  showToast("Profile updated! Welcome to Explore.", "success");
  navigateTo('explore');
}

/**
 * NIMBUS UI · LIQUID GLASS NAVBAR ("WATERLINE")
 * Audio-Synthesized Plip Feedback (Web Audio API)
 */
function playNimbusPlip() {
  try {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    if (!window._nimbusAudioCtx) window._nimbusAudioCtx = new AC();
    const ctx = window._nimbusAudioCtx;
    if (ctx.state === 'suspended') ctx.resume();
    const t = ctx.currentTime;
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.type = "sine";
    o.frequency.setValueAtTime(420 + Math.random() * 80, t);
    o.frequency.exponentialRampToValueAtTime(1500, t + 0.07);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(0.15, t + 0.008);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.16);
    o.connect(g);
    g.connect(ctx.destination);
    o.start(t);
    o.stop(t + 0.17);
  } catch (e) { }
}

function updateNimbusDrop() {
  const dock = document.getElementById('nimbus-bottom-dock');
  const drop = document.getElementById('nimbus-drop-indicator');
  if (!dock || !drop) return;
  const activeBtn = dock.querySelector('.nimbus-item.active');
  if (activeBtn) {
    drop.style.left = activeBtn.offsetLeft + 'px';
    drop.style.width = activeBtn.offsetWidth + 'px';
    drop.style.opacity = '1';
  } else {
    drop.style.opacity = '0';
  }
}

window.addEventListener('resize', updateNimbusDrop);

function handleNimbusNav(target, evt) {
  playNimbusPlip();

  if (evt && evt.currentTarget) {
    const ico = evt.currentTarget.querySelector('.nv-ico');
    const fx = evt.currentTarget.getAttribute('data-fx');
    if (ico && fx) {
      ico.removeAttribute('data-fx');
      void ico.offsetWidth; // force CSS reflow to re-trigger micro-animation
      ico.setAttribute('data-fx', fx);
    }
  }

  if (target === 'hide') {
    toggleHideSocial();
    return;
  }
  if (target === 'explore') {
    navigateTo('explore');
  } else if (target === 'chats') {
    navigateTo('chats');
  } else if (target === 'settings') {
    navigateTo('settings');
  }
}

/**
 * BOTTOM NAVIGATION COMPONENT (FOR USER APP)
 * Upgraded Nimbus UI Liquid Glass Navbar with 4 items: Explore, Chats, Hide, Profile
 */
function renderPersistentBottomNav(activeTab) {
  const dock = document.getElementById('user-bottom-nav-dock');
  if (!dock) return;

  if (!activeTab || state.hiddenSocialMode) {
    dock.innerHTML = '';
    dock.classList.add('hidden');
    return;
  }

  dock.classList.remove('hidden');
  const hasUnread = state.chats && state.chats.some(c => c.unreadCount > 0);
  const unreadBadge = hasUnread ? '<span class="absolute top-1.5 right-2 w-2 h-2 rounded-full bg-ruby ring-2 ring-white"></span>' : '';

  dock.innerHTML = `
        <div class="w-full flex justify-center items-center pb-2.5 pt-1 px-4 pointer-events-none" style="padding-bottom: max(0.65rem, calc(0.45rem + env(safe-area-inset-bottom, 0px)));">
          <nav class="nimbus-nav pointer-events-auto" id="nimbus-bottom-dock" role="navigation" aria-label="Bottom Navigation">
            <span class="nimbus-drop" id="nimbus-drop-indicator"></span>

            <button onclick="handleNimbusNav('explore', event)" class="nimbus-item ${activeTab === 'explore' ? 'active' : ''}" data-fx="spin" aria-label="Explore">
              <span class="nv-ico"><i data-lucide="compass" class="w-4 h-4"></i></span>
              <span class="nimbus-label">Explore</span>
            </button>

            <button onclick="handleNimbusNav('chats', event)" class="nimbus-item relative ${activeTab === 'chats' ? 'active' : ''}" data-fx="pop" aria-label="Chats">
              <span class="nv-ico"><i data-lucide="message-square" class="w-4 h-4"></i></span>
              <span class="nimbus-label">Chats</span>
              ${unreadBadge}
            </button>

            <button onclick="handleNimbusNav('hide', event)" class="nimbus-item ${activeTab === 'hide' ? 'active' : ''}" data-fx="drop" aria-label="Conceal Social Discovery" title="Conceal Social Discovery & Enter Games">
              <span class="nv-ico"><i data-lucide="shield" class="w-4 h-4"></i></span>
              <span class="nimbus-label">Hide</span>
            </button>

            <button onclick="handleNimbusNav('settings', event)" class="nimbus-item ${activeTab === 'settings' ? 'active' : ''}" data-fx="wave" aria-label="Profile">
              <span class="nv-ico"><i data-lucide="user" class="w-4 h-4"></i></span>
              <span class="nimbus-label">Profile</span>
            </button>
          </nav>
        </div>
      `;

  if (typeof lucide !== 'undefined' && lucide.createIcons) {
    lucide.createIcons();
  }

  requestAnimationFrame(() => {
    updateNimbusDrop();
    setTimeout(updateNimbusDrop, 40);
    setTimeout(updateNimbusDrop, 150);
  });
}

function getUserBottomNav(activeTab) {
  renderPersistentBottomNav(activeTab);
  return '';
}

/**
 * SCREEN: EXPLORE PROFILE GRID
 */
