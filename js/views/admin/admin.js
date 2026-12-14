/**
 * VYRA Operations Dashboard & Administrative Moderation Suite
 */

const ADMIN_NAV_ITEMS = [
  { route: 'admin-dashboard', label: 'Dashboard', icon: 'layout-dashboard' },
  { route: 'admin-users', label: 'Users', icon: 'users' },
  { route: 'admin-appeals', label: 'Appeals', icon: 'shield-alert', badgeKey: 'appeals' },
  { route: 'admin-reports', label: 'Reports', icon: 'flag', badgeKey: 'reports' },
  { route: 'admin-games', label: 'Games', icon: 'gamepad-2' },
  { route: 'admin-devices', label: 'Devices', icon: 'smartphone' },
  { route: 'admin-settings', label: 'Settings', icon: 'sliders' },
  { route: 'admin-activity', label: 'Logs', icon: 'list-ordered' }
];

const ADMIN_TITLES = {
  'admin-dashboard': 'Operations Dashboard',
  'admin-users': 'User Management',
  'admin-appeals': 'Ban Appeals Desk',
  'admin-games': 'Mini-Game Catalogue',
  'admin-reports': 'Moderation Reports',
  'admin-devices': 'Device & Reg Limits',
  'admin-settings': 'Platform Settings',
  'admin-activity': 'Activity Audit Log'
};

function renderAdminShell(container, contentRenderer) {
  const pendingAppeals = state.banAppeals.filter(a => a.status === 'pending' || a.status === 'Pending').length;
  const pendingReports = state.reports.filter(r => r.status === 'Pending').length;
  const currentTitle = ADMIN_TITLES[currentRoute] || 'Admin Console';

  container.innerHTML = `
    <div class="min-h-screen flex flex-col md:flex-row bg-surface-lilac selection:bg-[#680256] selection:text-white relative">
      
      <!-- =========================================================================
           MOBILE ADMIN APP BAR (< md: Sleek, Compact Native Mobile Header)
           ========================================================================= -->
      <header class="md:hidden w-full bg-surface/95 backdrop-blur-xl border-b border-surface-border px-4 py-2.5 flex items-center justify-between sticky top-0 z-40 shadow-sm">
        <div class="flex items-center gap-2.5">
          <div class="w-7 h-7 rounded-xl bg-gradient-ruby flex items-center justify-center text-white font-bold text-xs shadow-ruby">
            J
          </div>
          <div>
            <div class="flex items-center gap-1.5">
              <span class="font-bold text-xs text-ivory tracking-wide">${BRAND_NAME} ADMIN</span>
              <span class="px-1.5 py-0.2 rounded bg-surface-secondary text-[9px] text-ruby font-mono border border-surface-border">v2.4</span>
            </div>
            <span class="text-[10px] text-muted block leading-none font-medium mt-0.5">${currentTitle}</span>
          </div>
        </div>

        <div class="flex items-center gap-1.5">
          <button onclick="navigateTo('welcome')" class="px-2 py-1 rounded-xl bg-surface-secondary hover:bg-surface text-ivory text-xs flex items-center gap-1 border border-surface-border shadow-sm transition active:scale-95" title="View Live Site">
            <i data-lucide="external-link" class="w-3.5 h-3.5 text-ruby"></i>
            <span>Site</span>
          </button>
          <button onclick="handleAdminLogout()" class="px-2 py-1 rounded-xl bg-surface-secondary hover:bg-vyra-danger-bg text-rose-400 text-xs flex items-center gap-1 border border-surface-border shadow-sm transition active:scale-95" title="Admin Sign Out">
            <i data-lucide="log-out" class="w-3.5 h-3.5"></i>
          </button>
          <button onclick="toggleAdminMobileDrawer()" class="w-8 h-8 rounded-xl bg-surface-secondary hover:bg-surface text-ivory flex items-center justify-center border border-surface-border transition active:scale-95" aria-label="All Admin Sections" title="All Sections">
            <i data-lucide="grid" class="w-4 h-4 text-ruby"></i>
          </button>
        </div>
      </header>

      <!-- =========================================================================
           MOBILE ALL-SECTIONS GRID DRAWER (< md)
           ========================================================================= -->
      <div id="admin-mobile-drawer" class="hidden md:hidden fixed inset-x-0 top-[49px] bg-surface/98 backdrop-blur-2xl border-b border-surface-border p-4 shadow-2xl z-40 transition-all">
        <div class="flex items-center justify-between mb-3 px-1">
          <span class="text-xs font-bold uppercase tracking-wider text-muted">Admin Modules</span>
          <span class="text-[11px] text-ruby font-mono">${ADMIN_NAV_ITEMS.length} Tools</span>
        </div>
        <div class="grid grid-cols-2 gap-2 text-xs">
          ${ADMIN_NAV_ITEMS.map(item => `
            <button onclick="navigateTo('${item.route}'); toggleAdminMobileDrawer();" class="p-3 rounded-2xl ${currentRoute === item.route ? 'bg-gradient-ruby text-white shadow-ruby-sm font-bold' : 'bg-surface-secondary hover:bg-surface text-ivory border border-surface-border font-medium'} flex items-center justify-between text-left transition active:scale-[0.98]">
              <div class="flex items-center gap-2 truncate">
                <i data-lucide="${item.icon}" class="w-4 h-4 shrink-0 ${currentRoute === item.route ? 'text-white' : 'text-ruby'}"></i>
                <span class="truncate">${item.label}</span>
              </div>
              ${item.badgeKey === 'appeals' && pendingAppeals > 0 ? `<span class="px-1.5 py-0.2 rounded-full ${currentRoute === item.route ? 'bg-white text-ruby' : 'bg-ruby text-white'} text-[9px] font-bold shrink-0 ml-1">${pendingAppeals}</span>` : ''}
              ${item.badgeKey === 'reports' && pendingReports > 0 ? `<span class="px-1.5 py-0.2 rounded-full ${currentRoute === item.route ? 'bg-white text-[#8A5A00]' : 'bg-[#FFF4D8] text-[#8A5A00] border border-[#FBE3A4]'} text-[9px] font-bold shrink-0 ml-1">${pendingReports}</span>` : ''}
            </button>
          `).join('')}
        </div>
        <div class="mt-3 pt-3 border-t border-surface-border flex items-center justify-between gap-2">
          <button onclick="navigateTo('welcome'); toggleAdminMobileDrawer();" class="flex-1 py-2 px-3 rounded-xl bg-surface-secondary text-ivory text-xs font-semibold flex items-center justify-center gap-1.5 border border-surface-border">
            <i data-lucide="external-link" class="w-3.5 h-3.5 text-ruby"></i> View Live Site
          </button>
          <button onclick="handleAdminLogout()" class="py-2 px-3 rounded-xl bg-surface-secondary hover:bg-vyra-danger-bg text-rose-400 text-xs font-semibold flex items-center justify-center gap-1.5 border border-surface-border">
            <i data-lucide="log-out" class="w-3.5 h-3.5"></i> Sign Out
          </button>
          <button onclick="toggleAdminMobileDrawer()" class="px-3 py-2 rounded-xl bg-surface-secondary text-muted text-xs font-medium">
            Close
          </button>
        </div>
      </div>

      <!-- =========================================================================
           DESKTOP ADMIN SIDEBAR (md+: Fixed Left Sidebar for Wide Screens)
           ========================================================================= -->
      <aside class="hidden md:flex md:w-64 bg-surface border-r border-surface-border flex-col justify-between flex-shrink-0 z-30 sticky top-0 h-screen overflow-y-auto">
        <div>
          <div class="p-4 border-b border-surface-border flex items-center justify-between">
            <div class="flex items-center gap-2">
              <div class="w-7 h-7 rounded-lg bg-gradient-ruby flex items-center justify-center text-white font-bold text-xs shadow-ruby">
                J
              </div>
              <span class="font-bold text-sm text-ivory tracking-wide">${BRAND_NAME} ADMIN</span>
            </div>
            <span class="px-2 py-0.5 rounded bg-surface-secondary text-[10px] text-ruby font-mono border border-surface-border">v2.4</span>
          </div>

          <!-- Navigation Links -->
          <nav class="p-2 space-y-1 text-xs">
            <button onclick="navigateTo('admin-dashboard')" class="w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl transition ${currentRoute === 'admin-dashboard' ? 'bg-ruby text-white font-semibold shadow-ruby-sm' : 'text-muted hover:text-ivory hover:bg-surface-secondary'}">
              <i data-lucide="layout-dashboard" class="w-4 h-4"></i> Dashboard
            </button>

            <button onclick="navigateTo('admin-users')" class="w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl transition ${currentRoute === 'admin-users' ? 'bg-ruby text-white font-semibold shadow-ruby-sm' : 'text-muted hover:text-ivory hover:bg-surface-secondary'}">
              <i data-lucide="users" class="w-4 h-4"></i> User Management
            </button>

            <button onclick="navigateTo('admin-appeals')" class="w-full flex items-center justify-between px-3 py-2.5 rounded-xl transition ${currentRoute === 'admin-appeals' ? 'bg-ruby text-white font-semibold shadow-ruby-sm' : 'text-muted hover:text-ivory hover:bg-surface-secondary'}">
              <span class="flex items-center gap-2.5">
                <i data-lucide="shield-alert" class="w-4 h-4"></i> Ban Appeals
              </span>
              ${pendingAppeals > 0 ? `
                <span class="px-1.5 py-0.2 rounded-full bg-ruby text-white text-[10px] font-bold">
                  ${pendingAppeals}
                </span>
              ` : ''}
            </button>

            <button onclick="navigateTo('admin-reports')" class="w-full flex items-center justify-between px-3 py-2.5 rounded-xl transition ${currentRoute === 'admin-reports' ? 'bg-ruby text-white font-semibold shadow-ruby-sm' : 'text-muted hover:text-ivory hover:bg-surface-secondary'}">
              <span class="flex items-center gap-2.5">
                <i data-lucide="flag" class="w-4 h-4"></i> Reports &amp; Moderation
              </span>
              ${pendingReports > 0 ? `
                <span class="px-1.5 py-0.2 rounded-full bg-vyra-warning-bg text-vyra-warning border border-[#FBE3A4] text-[10px] font-bold">
                  ${pendingReports}
                </span>
              ` : ''}
            </button>

            <button onclick="navigateTo('admin-games')" class="w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl transition ${currentRoute === 'admin-games' ? 'bg-ruby text-white font-semibold shadow-ruby-sm' : 'text-muted hover:text-ivory hover:bg-surface-secondary'}">
              <i data-lucide="gamepad-2" class="w-4 h-4"></i> Game Catalogue
            </button>

            <button onclick="navigateTo('admin-devices')" class="w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl transition ${currentRoute === 'admin-devices' ? 'bg-ruby text-white font-semibold shadow-ruby-sm' : 'text-muted hover:text-ivory hover:bg-surface-secondary'}">
              <i data-lucide="smartphone" class="w-4 h-4"></i> Device &amp; Reg Limits
            </button>

            <button onclick="navigateTo('admin-settings')" class="w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl transition ${currentRoute === 'admin-settings' ? 'bg-ruby text-white font-semibold shadow-ruby-sm' : 'text-muted hover:text-ivory hover:bg-surface-secondary'}">
              <i data-lucide="sliders" class="w-4 h-4"></i> Platform Settings
            </button>

            <button onclick="navigateTo('admin-activity')" class="w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl transition ${currentRoute === 'admin-activity' ? 'bg-ruby text-white font-semibold shadow-ruby-sm' : 'text-muted hover:text-ivory hover:bg-surface-secondary'}">
              <i data-lucide="list-ordered" class="w-4 h-4"></i> Activity Audit Log
            </button>
          </nav>
        </div>

        <!-- Admin Profile / Switch to user -->
        <div class="p-3 border-t border-surface-border space-y-2">
          <button onclick="navigateTo('welcome')" class="w-full py-2 px-3 rounded-xl bg-surface-secondary hover:bg-surface text-ivory text-xs flex items-center justify-center gap-2 border border-surface-border transition">
            <i data-lucide="external-link" class="w-3.5 h-3.5 text-ruby"></i> View Live Site
          </button>
          <button onclick="handleAdminLogout()" class="w-full py-2 px-3 rounded-xl bg-surface-secondary hover:bg-vyra-danger-bg text-rose-400 hover:text-rose-300 text-xs flex items-center justify-center gap-2 border border-surface-border transition">
            <i data-lucide="log-out" class="w-3.5 h-3.5"></i> Admin Sign Out
          </button>
        </div>
      </aside>

      <!-- =========================================================================
           MAIN ADMIN VIEW ROOT (Full Mobile Fit, pb-28 accommodates bottom dock)
           ========================================================================= -->
      <main class="flex-1 p-3.5 sm:p-6 md:p-8 pb-28 md:pb-8 overflow-y-auto w-full min-w-0" id="admin-view-root">
        <!-- Dynamic Admin View -->
      </main>

      <!-- =========================================================================
           MOBILE FLOATING BOTTOM NAVIGATION DOCK (Exact Same Style as User Panel)
           Nimbus Liquid Glass Navbar anchored at bottom with all options
           ========================================================================= -->
      <div class="md:hidden fixed bottom-0 inset-x-0 z-50 pointer-events-none flex justify-center items-center pb-2.5 pt-1 px-3" style="padding-bottom: max(0.65rem, calc(0.45rem + env(safe-area-inset-bottom, 0px)));">
        <nav class="nimbus-nav admin-nimbus-nav pointer-events-auto max-w-[calc(100vw-1.5rem)] overflow-x-auto no-scrollbar flex items-center gap-1 px-2 py-1 shadow-2xl" id="admin-bottom-dock" role="navigation" aria-label="Admin Mobile Navigation">
          ${ADMIN_NAV_ITEMS.map(item => {
            const isActive = currentRoute === item.route;
            let badgeHtml = '';
            if (item.badgeKey === 'appeals' && pendingAppeals > 0) {
              badgeHtml = `<span class="px-1.5 py-0.2 rounded-full ${isActive ? 'bg-white text-ruby' : 'bg-ruby text-white'} text-[9px] font-bold shrink-0">${pendingAppeals}</span>`;
            } else if (item.badgeKey === 'reports' && pendingReports > 0) {
              badgeHtml = `<span class="px-1.5 py-0.2 rounded-full ${isActive ? 'bg-white text-[#8A5A00]' : 'bg-[#FFF4D8] text-[#8A5A00] border border-[#FBE3A4]'} text-[9px] font-bold shrink-0">${pendingReports}</span>`;
            }

            return `
              <button onclick="navigateTo('${item.route}')" class="admin-nimbus-item ${isActive ? 'active' : ''}" data-route="${item.route}" aria-label="${item.label}">
                <i data-lucide="${item.icon}" class="w-3.5 h-3.5 shrink-0"></i>
                <span>${item.label}</span>
                ${badgeHtml}
              </button>
            `;
          }).join('')}
        </nav>
      </div>
    </div>
  `;

  const viewRoot = document.getElementById('admin-view-root');
  contentRenderer(viewRoot);

  if (typeof lucide !== 'undefined' && lucide.createIcons) {
    lucide.createIcons();
  }

  // Smooth auto-scroll to active button in bottom dock
  requestAnimationFrame(() => {
    const activeBtn = document.querySelector('.admin-nimbus-item.active');
    if (activeBtn) {
      activeBtn.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
    }
  });
}

window.toggleAdminMobileDrawer = function() {
  const drawer = document.getElementById('admin-mobile-drawer');
  if (drawer) drawer.classList.toggle('hidden');
};

    /**
     * ADMIN VIEW: DASHBOARD STATS & OVERVIEW
     */
    function renderAdminDashboardView(root) {
      const pendingAppeals = state.banAppeals.filter(a => a.status === 'pending' || a.status === 'Pending').length;
      const pendingReports = state.reports.filter(r => r.status === 'Pending').length;
      const totalActiveChats = state.chats.length;
      const activeGamesCount = state.games.filter(g => g.enabled).length;

      root.innerHTML = `
        <div class="max-w-6xl w-full mx-auto space-y-6">
          <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h1 class="text-xl sm:text-2xl font-black text-ivory">Operations Dashboard</h1>
              <p class="text-xs text-muted">Platform telemetry, moderation queues, and active sessions</p>
            </div>
            <div class="flex gap-2">
              <button onclick="advanceDemoTime(3)" class="w-full sm:w-auto px-3 py-2 rounded-xl bg-surface-secondary hover:bg-surface-elevated border border-surface-border text-xs text-ivory flex items-center justify-center gap-1.5 transition shadow-sm active:scale-95">
                <i data-lucide="fast-forward" class="w-3.5 h-3.5 text-ruby-vivid"></i> Advance Time (+3 Days)
              </button>
            </div>
          </div>

          <!-- Stats Grid -->
          <div class="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
            <div class="p-4 rounded-2xl bg-surface border border-surface-border shadow-card space-y-2">
              <span class="text-xs text-muted font-medium">Total Registered Users</span>
              <div class="flex items-baseline justify-between">
                <span class="text-2xl font-black text-ivory">${state.profiles.length + 1}</span>
                <span class="text-[10px] text-green-400 font-bold">+14% wk</span>
              </div>
            </div>

            <div class="p-4 rounded-2xl bg-surface border border-surface-border shadow-card space-y-2">
              <span class="text-xs text-muted font-medium">Online Users</span>
              <div class="flex items-baseline justify-between">
                <span class="text-2xl font-black text-ruby-vivid">${state.profiles.filter(p => p.isOnline).length}</span>
                <span class="text-[10px] text-muted">Active now</span>
              </div>
            </div>

            <div class="p-4 rounded-2xl bg-surface border border-surface-border shadow-card space-y-2">
              <span class="text-xs text-muted font-medium">Pending Reports</span>
              <div class="flex items-baseline justify-between">
                <span class="text-2xl font-black ${pendingReports > 0 ? 'text-amber-400' : 'text-ivory'}">${pendingReports}</span>
                <button onclick="navigateTo('admin-reports')" class="text-[10px] text-ruby-vivid hover:underline">Review</button>
              </div>
            </div>

            <div class="p-4 rounded-2xl bg-surface border border-surface-border shadow-card space-y-2">
              <span class="text-xs text-muted font-medium">Ban Appeals In Queue</span>
              <div class="flex items-baseline justify-between">
                <span class="text-2xl font-black ${pendingAppeals > 0 ? 'text-ruby-vivid' : 'text-ivory'}">${pendingAppeals}</span>
                <button onclick="navigateTo('admin-appeals')" class="text-[10px] text-ruby-vivid hover:underline">Inspect</button>
              </div>
            </div>
          </div>

          <!-- Quick Shortcuts & Telemetry Activity Chart Simulation -->
          <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div class="lg:col-span-2 p-5 rounded-2xl bg-surface border border-surface-border shadow-card space-y-4">
              <div class="flex items-center justify-between">
                <h3 class="text-sm font-bold text-ivory">Hourly Engagement Spectrum</h3>
                <span class="text-xs text-muted font-mono">Sessions / Minute</span>
              </div>
              
              <!-- CSS Mock Chart Bars -->
              <div class="h-44 flex items-end justify-between gap-2 pt-4 px-2 border-b border-surface-border">
                <div class="w-full bg-surface-secondary hover:bg-ruby-deep rounded-t transition-all h-[30%]"></div>
                <div class="w-full bg-surface-secondary hover:bg-ruby-deep rounded-t transition-all h-[45%]"></div>
                <div class="w-full bg-surface-secondary hover:bg-ruby-deep rounded-t transition-all h-[60%]"></div>
                <div class="w-full bg-surface-secondary hover:bg-ruby-deep rounded-t transition-all h-[80%]"></div>
                <div class="w-full bg-ruby hover:opacity-90 rounded-t transition-all h-[95%] shadow-ruby-sm"></div>
                <div class="w-full bg-surface-secondary hover:bg-ruby-deep rounded-t transition-all h-[70%]"></div>
                <div class="w-full bg-surface-secondary hover:bg-ruby-deep rounded-t transition-all h-[50%]"></div>
                <div class="w-full bg-surface-secondary hover:bg-ruby-deep rounded-t transition-all h-[65%]"></div>
              </div>
              <div class="flex justify-between text-[10px] text-muted font-mono">
                <span>04:00</span>
                <span>08:00</span>
                <span>12:00</span>
                <span>16:00</span>
                <span>20:00 (Peak)</span>
                <span>00:00</span>
              </div>
            </div>

            <!-- Quick Action Shortcuts -->
            <div class="p-5 rounded-2xl bg-surface border border-surface-border shadow-card space-y-3">
              <h3 class="text-sm font-bold text-ivory">Moderator Shortcuts</h3>
              <div class="space-y-2">
                <button onclick="navigateTo('admin-users')" class="w-full p-2.5 rounded-xl bg-surface-secondary hover:bg-surface-elevated text-left text-xs text-ivory flex items-center justify-between border border-surface-border">
                  <span>Manage User Restrictions</span>
                  <i data-lucide="chevron-right" class="w-4 h-4 text-muted"></i>
                </button>
                <button onclick="navigateTo('admin-appeals')" class="w-full p-2.5 rounded-xl bg-surface-secondary hover:bg-surface-elevated text-left text-xs text-ivory flex items-center justify-between border border-surface-border">
                  <span>Review Reinstatement Fee Appeals</span>
                  <i data-lucide="chevron-right" class="w-4 h-4 text-muted"></i>
                </button>
                <button onclick="navigateTo('admin-games')" class="w-full p-2.5 rounded-xl bg-surface-secondary hover:bg-surface-elevated text-left text-xs text-ivory flex items-center justify-between border border-surface-border">
                  <span>Toggle Game Availability</span>
                  <i data-lucide="chevron-right" class="w-4 h-4 text-muted"></i>
                </button>
                <button onclick="navigateTo('admin-devices')" class="w-full p-2.5 rounded-xl bg-surface-secondary hover:bg-surface-elevated text-left text-xs text-ivory flex items-center justify-between border border-surface-border">
                  <span>Inspect Hardware Device Limits</span>
                  <i data-lucide="chevron-right" class="w-4 h-4 text-muted"></i>
                </button>
              </div>
            </div>
          </div>

          <!-- Pending UPI / UTR VIP Approvals (Live Supabase Queue) -->
          <div class="p-5 rounded-2xl bg-surface border border-surface-border shadow-card space-y-3">
            <div class="flex items-center justify-between">
              <div>
                <h3 class="text-sm font-bold text-ivory">Pending UPI / UTR Approvals</h3>
                <p class="text-[11px] text-muted">Verify 12-digit UTR references against your bank/UPI app before activating VIP</p>
              </div>
              <button onclick="loadPendingUpiQueue()" class="px-3 py-1.5 rounded-xl bg-surface-secondary border border-surface-border text-xs text-ivory hover:border-ruby transition">
                Refresh
              </button>
            </div>
            <div id="admin-pending-upi-list" class="text-xs text-muted py-2">Loading pending transactions...</div>
          </div>
        </div>
      `;
      if (typeof loadPendingUpiQueue === 'function') loadPendingUpiQueue();
    }

    window.loadPendingUpiQueue = async function() {
      const box = document.getElementById('admin-pending-upi-list');
      if (!box) return;
      if (!window.JahuriyaDB || typeof window.JahuriyaDB.fetchPendingTransactions !== 'function') {
        box.innerHTML = '<p class="text-xs text-muted">Supabase DB adapter unavailable.</p>';
        return;
      }
      const rows = await window.JahuriyaDB.fetchPendingTransactions();
      if (!rows.length) {
        box.innerHTML = '<p class="text-xs text-muted">No pending UPI/UTR approvals right now.</p>';
        return;
      }
      box.innerHTML = rows.map(tx => `
        <div class="p-3 rounded-xl bg-surface-secondary border border-surface-border flex flex-wrap items-center justify-between gap-2 mb-2">
          <div>
            <div class="font-bold text-ivory">${tx.package_name || 'VIP Pass'} • ₹${tx.amount || 0}</div>
            <div class="text-[11px] text-muted font-mono">UTR: ${tx.payment_id || '-'} | User: ${tx.user_id}</div>
          </div>
          <button onclick="handleApproveUpiTx('${tx.id}', '${tx.user_id}')" class="px-3 py-1.5 rounded-xl bg-gradient-ruby text-white font-semibold text-xs shadow-ruby-sm hover:opacity-95 transition">
            Approve VIP
          </button>
        </div>
      `).join('');
    };

    window.handleApproveUpiTx = async function(txId, userId) {
      if (!window.JahuriyaDB || typeof window.JahuriyaDB.approveTransaction !== 'function') return;
      const res = await window.JahuriyaDB.approveTransaction(txId, userId);
      if (res.ok) {
        if (state.currentUser && state.currentUser.id === userId) {
          state.currentUser.isVip = true;
          saveState();
        }
        logAdminActivity('Approved UPI VIP Transaction', `${txId} (${userId})`);
        showToast("Transaction approved & VIP activated!", "success");
        loadPendingUpiQueue();
      } else {
        showToast(res.error || "Could not approve transaction.", "error");
      }
    };

    function advanceDemoTime(days) {
      // Simulate passage of time for temporary restrictions or suspensions
      if (state.currentUser.accountStatus === 'suspended' || state.currentUser.accountStatus === 'restricted') {
        state.currentUser.accountStatus = 'active';
        state.currentUser.suspensionExpiry = null;
        state.currentUser.restrictionExpiry = null;
        logAdminActivity(`Simulated Time Advance (+${days} days)`, 'Auto-expired restrictions restored');
        saveState();
        showToast(`Advanced ${days} days. Temporary restrictions expired. Account restored.`, "success");
      } else {
        showToast(`Advanced ${days} days into future.`, "info");
      }
      renderCurrentRoute();
    }

    /**
     * ADMIN VIEW: USER MANAGEMENT & ACTIONS
     */
    function renderAdminUsersView(root) {
      const allUsers = [
        {
          id: state.currentUser.id,
          name: state.currentUser.name + ' (Demo You)',
          phone: state.currentUser.phone,
          city: state.currentUser.city,
          state: state.currentUser.state,
          status: state.currentUser.accountStatus,
          isYou: true
        },
        ...state.profiles.map(p => ({
          id: p.id,
          name: p.name,
          phone: '+91 98' + Math.floor(10000000 + Math.random() * 90000000).toString().substring(0, 8),
          city: p.city,
          state: p.state,
          status: p.status || 'active',
          isYou: false
        }))
      ];

      root.innerHTML = `
        <div class="max-w-6xl w-full mx-auto space-y-4 sm:space-y-6">
          <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <h1 class="text-xl sm:text-2xl font-black text-ivory">User Management</h1>
              <p class="text-xs text-muted">Audit accounts, issue suspensions, restrictions, or permanent bans</p>
            </div>
            <div class="flex items-center gap-2">
              <span class="px-2.5 py-1 rounded-xl bg-surface border border-surface-border text-xs text-ivory font-bold shadow-sm">
                ${allUsers.length} Users
              </span>
            </div>
          </div>

          <!-- =========================================================================
               MOBILE CARD VIEW (< md: Touch-friendly Native Cards)
               ========================================================================= -->
          <div class="block md:hidden space-y-3">
            ${allUsers.map(u => `
              <div class="p-4 rounded-2xl bg-surface border border-surface-border shadow-card space-y-3">
                <div class="flex items-start justify-between gap-2">
                  <div>
                    <div class="font-bold text-sm text-ivory flex items-center gap-1.5">
                      <span>${u.name}</span>
                      ${u.isYou ? '<span class="px-1.5 py-0.2 rounded bg-ruby/10 text-ruby text-[9px] font-bold">YOU</span>' : ''}
                    </div>
                    <span class="text-[10px] text-muted font-mono">${u.id}</span>
                  </div>

                  <span class="px-2 py-0.5 rounded-full text-[10px] font-bold shrink-0 ${
                    u.status === 'active' ? 'bg-vyra-success-bg text-vyra-success border border-[#BCE4CD]' :
                    u.status === 'suspended' ? 'bg-vyra-warning-bg text-vyra-warning border border-[#FBE3A4]' :
                    u.status === 'restricted' ? 'bg-vyra-info-bg text-vyra-info border border-[#C6DCFD]' :
                    'bg-vyra-danger-bg text-vyra-danger border border-[#F5B8C4]'
                  }">
                    ${u.status.toUpperCase()}
                  </span>
                </div>

                <div class="grid grid-cols-2 gap-2 text-xs bg-surface-secondary/70 p-2.5 rounded-xl border border-surface-border">
                  <div>
                    <span class="text-[10px] text-muted block">Phone (Masked)</span>
                    <span class="font-mono text-ivory font-semibold text-[11px]">${u.phone.slice(0, 7)}****${u.phone.slice(-4)}</span>
                  </div>
                  <div>
                    <span class="text-[10px] text-muted block">Location</span>
                    <span class="text-ivory font-medium text-[11px] truncate block">${u.city}, ${u.state}</span>
                  </div>
                </div>

                <button onclick="openUserActionDrawer('${u.id}', '${u.name}')" class="w-full py-2.5 px-3 rounded-xl bg-surface-secondary hover:bg-surface text-ivory text-xs font-semibold border border-surface-border transition flex items-center justify-center gap-2 active:scale-[0.98]">
                  <i data-lucide="shield" class="w-3.5 h-3.5 text-ruby"></i>
                  <span>Moderate Account</span>
                </button>
              </div>
            `).join('')}
          </div>

          <!-- =========================================================================
               DESKTOP TABLE VIEW (md+: Complete Data Grid for Wide Screens)
               ========================================================================= -->
          <div class="hidden md:block bg-surface border border-surface-border rounded-2xl overflow-hidden shadow-card">
            <div class="p-4 border-b border-surface-border flex items-center justify-between">
              <span class="text-xs font-bold text-ivory">${allUsers.length} Registered Records</span>
              <span class="text-[11px] text-muted">Direct actions write to shared demo state</span>
            </div>

            <div class="overflow-x-auto">
              <table class="w-full text-left text-xs">
                <thead class="bg-surface-secondary text-muted uppercase font-mono text-[10px]">
                  <tr>
                    <th class="p-3">User</th>
                    <th class="p-3">Phone (Masked)</th>
                    <th class="p-3">Location</th>
                    <th class="p-3">Account Status</th>
                    <th class="p-3 text-right">Moderation Actions</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-surface-border">
                  ${allUsers.map(u => `
                    <tr class="hover:bg-surface-secondary/40 transition">
                      <td class="p-3">
                        <div class="font-bold text-ivory flex items-center gap-1.5">
                          ${u.name}
                          ${u.isYou ? '<span class="px-1.5 py-0.2 rounded bg-ruby/10 text-ruby text-[9px] font-bold">YOU</span>' : ''}
                        </div>
                        <span class="text-[10px] text-muted font-mono">${u.id}</span>
                      </td>
                      <td class="p-3 font-mono text-muted">
                        ${u.phone.slice(0, 7)}****${u.phone.slice(-4)}
                      </td>
                      <td class="p-3 text-muted">
                        ${u.city}, ${u.state}
                      </td>
                      <td class="p-3">
                        <span class="px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                          u.status === 'active' ? 'bg-vyra-success-bg text-vyra-success border border-[#BCE4CD]' :
                          u.status === 'suspended' ? 'bg-vyra-warning-bg text-vyra-warning border border-[#FBE3A4]' :
                          u.status === 'restricted' ? 'bg-vyra-info-bg text-vyra-info border border-[#C6DCFD]' :
                          'bg-vyra-danger-bg text-vyra-danger border border-[#F5B8C4]'
                        }">
                          ${u.status.toUpperCase()}
                        </span>
                      </td>
                      <td class="p-3 text-right">
                        <button onclick="openUserActionDrawer('${u.id}', '${u.name}')" class="px-2.5 py-1.5 rounded-lg bg-surface-secondary hover:bg-surface text-ivory border border-surface-border text-xs transition">
                          Moderate
                        </button>
                      </td>
                    </tr>
                  `).join('')}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      `;
    }

    function openUserActionDrawer(userId, userName) {
      openModal(`
        <div class="space-y-4">
          <div>
            <h3 class="text-base font-bold text-ivory">Account Moderation: ${userName}</h3>
            <p class="text-xs text-muted">Select enforcement measure according to compliance guidelines</p>
          </div>

          <div class="space-y-2 pt-2">
            <!-- 1. Restrict Account -->
            <button onclick="applyAdminUserAction('${userId}', 'restricted')" class="w-full p-3 rounded-xl bg-surface-secondary hover:bg-surface text-left text-xs border border-surface-border space-y-1 transition">
              <div class="font-bold text-vyra-info flex items-center gap-1.5">
                <i data-lucide="clock" class="w-3.5 h-3.5"></i> Restrict Account (3 Days)
              </div>
              <p class="text-[10px] text-muted">Limits discovery visibility while preserving login and chat retrieval.</p>
            </button>

            <!-- 2. Suspend Account -->
            <button onclick="applyAdminUserAction('${userId}', 'suspended')" class="w-full p-3 rounded-xl bg-surface-secondary hover:bg-surface text-left text-xs border border-surface-border space-y-1 transition">
              <div class="font-bold text-vyra-warning flex items-center gap-1.5">
                <i data-lucide="pause-circle" class="w-3.5 h-3.5"></i> Suspend Account (7 Days)
              </div>
              <p class="text-[10px] text-muted">Locks user out of active chat rooms until suspension period expires.</p>
            </button>

            <!-- 3. Permanent Ban -->
            <button onclick="applyAdminUserAction('${userId}', 'banned')" class="w-full p-3 rounded-xl bg-vyra-danger-bg hover:bg-[#FAD4DB] text-left text-xs border border-[#F5B8C4] space-y-1 transition">
              <div class="font-bold text-vyra-danger flex items-center gap-1.5">
                <i data-lucide="slash" class="w-3.5 h-3.5"></i> Permanently Ban Account
              </div>
              <p class="text-[10px] text-[#9A1D3A]">Revokes all credentials. Requires verified appeal fee to reinstate.</p>
            </button>

            <!-- Restore Active -->
            <button onclick="applyAdminUserAction('${userId}', 'active')" class="w-full p-2.5 rounded-xl bg-surface hover:bg-surface-secondary text-left text-xs text-vyra-success border border-surface-border flex items-center gap-1.5 transition">
              <i data-lucide="check" class="w-3.5 h-3.5"></i> Clear Flags / Restore Active
            </button>
          </div>

          <button onclick="closeModal()" class="w-full py-2.5 rounded-xl bg-surface-secondary text-xs text-muted hover:text-ivory">Cancel</button>
        </div>
      `);
    }

    function applyAdminUserAction(userId, newStatus) {
      closeModal();
      if (userId === state.currentUser.id) {
        state.currentUser.accountStatus = newStatus;
        if (newStatus === 'banned') {
          state.currentUser.banReason = 'Admin imposed ban via Moderator Console.';
        }
      } else {
        const p = state.profiles.find(x => x.id === userId);
        if (p) p.status = newStatus;
      }

      logAdminActivity(`Status changed to ${newStatus.toUpperCase()}`, `User ID: ${userId}`);
      saveState();
      showToast(`User status updated to ${newStatus.toUpperCase()}`, "success");
      renderCurrentRoute();
    }

    /**
     * ADMIN VIEW: BAN APPEALS & REINSTATEMENT
     */
    function renderAdminAppealsView(root) {
      root.innerHTML = `
        <div class="max-w-6xl w-full mx-auto space-y-4 sm:space-y-6">
          <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <h1 class="text-xl sm:text-2xl font-black text-ivory">Ban Appeals Desk</h1>
              <p class="text-xs text-muted">Review submitted statements and issue conditional payment approvals</p>
            </div>
          </div>

          <div class="grid grid-cols-1 gap-4">
            ${state.banAppeals.length === 0 ? `
              <div class="p-8 text-center bg-surface border border-surface-border rounded-2xl text-muted text-xs">
                No ban appeals currently in records.
              </div>
            ` : state.banAppeals.map(appeal => `
              <div class="bg-surface border border-surface-border rounded-2xl p-4 sm:p-5 shadow-card space-y-3.5">
                <div class="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h3 class="text-sm font-bold text-ivory">${appeal.userName}</h3>
                    <span class="text-[10px] text-muted font-mono">${appeal.id} • Submitted ${appeal.submittedAt}</span>
                  </div>

                  <span class="px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                    appeal.status === 'Approved' || appeal.status === 'approved' ? 'bg-vyra-success-bg text-vyra-success border border-[#BCE4CD]' :
                    appeal.status === 'Rejected' || appeal.status === 'rejected' ? 'bg-vyra-danger-bg text-vyra-danger border border-[#F5B8C4]' :
                    'bg-vyra-warning-bg text-vyra-warning border border-[#FBE3A4]'
                  }">
                    ${appeal.status.toUpperCase()} ${appeal.paid ? '(FEE PAID)' : ''}
                  </span>
                </div>

                <div class="p-3 bg-surface-secondary rounded-xl text-xs text-ivory border border-surface-border">
                  <span class="text-[10px] text-muted uppercase font-bold block mb-1">Submitted Statement:</span>
                  "${appeal.message}"
                </div>

                <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 pt-1 text-xs">
                  <div class="text-muted">
                    Reinstatement Fee: <strong class="text-ruby">₹${appeal.fee}</strong>
                    ${appeal.paid ? '<span class="text-vyra-success font-bold ml-2">✓ Verified Demo Payment</span>' : '<span class="text-muted ml-2">(Unpaid)</span>'}
                  </div>

                  ${appeal.status === 'Pending' || appeal.status === 'pending' ? `
                    <div class="flex items-center gap-2 w-full sm:w-auto">
                      <button onclick="adminRejectAppeal('${appeal.id}')" class="flex-1 sm:flex-initial py-2 px-3.5 rounded-xl bg-vyra-danger-bg hover:bg-[#FAD4DB] text-vyra-danger text-xs font-semibold border border-[#F5B8C4] transition text-center active:scale-95">
                        Reject
                      </button>
                      <button onclick="adminApproveAppeal('${appeal.id}')" class="flex-1 sm:flex-initial py-2 px-3.5 rounded-xl bg-gradient-ruby text-white font-semibold text-xs shadow-ruby transition text-center active:scale-95">
                        Approve For Payment
                      </button>
                    </div>
                  ` : `
                    <span class="text-[11px] text-muted">Case marked finalized</span>
                  `}
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      `;
    }

    function adminApproveAppeal(appealId) {
      const appeal = state.banAppeals.find(a => a.id === appealId);
      if (appeal) {
        appeal.status = 'approved';
        if (state.currentUser.appeal && state.currentUser.appeal.id === appealId) {
          state.currentUser.appeal.status = 'approved';
        }
        logAdminActivity('Appeal Conditionally Approved', `User: ${appeal.userName} (Awaiting Fee ₹${appeal.fee})`);
        saveState();
        showToast("Appeal approved for payment request.", "success");
        renderCurrentRoute();
      }
    }

    function adminRejectAppeal(appealId) {
      const appeal = state.banAppeals.find(a => a.id === appealId);
      if (appeal) {
        appeal.status = 'rejected';
        if (state.currentUser.appeal && state.currentUser.appeal.id === appealId) {
          state.currentUser.appeal.status = 'rejected';
        }
        logAdminActivity('Appeal Rejected', `User: ${appeal.userName}`);
        saveState();
        showToast("Appeal rejected.", "info");
        renderCurrentRoute();
      }
    }

    /**
     * ADMIN VIEW: GAME MANAGEMENT (ENABLE / DISABLE)
     */
    function renderAdminGamesView(root) {
      root.innerHTML = `
        <div class="max-w-6xl w-full mx-auto space-y-4 sm:space-y-6">
          <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <h1 class="text-xl sm:text-2xl font-black text-ivory">Mini-Game Catalogue</h1>
              <p class="text-xs text-muted">Enable or disable games dynamically in the user-facing Arena</p>
            </div>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-3.5 sm:gap-4">
            ${state.games.map(g => `
              <div class="p-4 sm:p-5 rounded-2xl bg-surface border ${g.enabled ? 'border-surface-border' : 'border-surface-border opacity-70'} shadow-card space-y-3">
                <div class="flex items-start justify-between gap-2">
                  <div class="flex items-center gap-3">
                    <div class="w-10 h-10 rounded-xl ${g.enabled ? 'bg-gradient-ruby text-white shadow-ruby-sm' : 'bg-surface-secondary text-muted'} flex items-center justify-center shrink-0">
                      <i data-lucide="${g.icon}" class="w-5 h-5"></i>
                    </div>
                    <div>
                      <h3 class="text-sm font-bold text-ivory">${g.name}</h3>
                      <span class="text-xs text-ruby font-medium">${g.category}</span>
                    </div>
                  </div>

                  <span class="px-2.5 py-0.5 rounded text-[10px] font-bold shrink-0 ${g.enabled ? 'bg-vyra-success-bg text-vyra-success border border-[#BCE4CD]' : 'bg-vyra-danger-bg text-vyra-danger border border-[#F5B8C4]'}">
                    ${g.enabled ? 'ACTIVE' : 'DISABLED'}
                  </span>
                </div>

                <p class="text-xs text-muted leading-relaxed">${g.description}</p>

                <div class="flex items-center justify-between pt-2 border-t border-surface-border text-xs gap-2">
                  <span class="text-muted font-mono text-[11px]">${g.sessions} matches tracked</span>
                  <button onclick="toggleGameEnabled('${g.id}')" class="px-3.5 py-1.5 rounded-xl ${g.enabled ? 'bg-vyra-danger-bg hover:bg-[#FAD4DB] text-vyra-danger border border-[#F5B8C4]' : 'bg-gradient-ruby text-white shadow-ruby'} text-xs font-semibold transition active:scale-95">
                    ${g.enabled ? 'Disable Game' : 'Enable Game'}
                  </button>
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      `;
    }

    function toggleGameEnabled(gameId) {
      const game = state.games.find(g => g.id === gameId);
      if (game) {
        game.enabled = !game.enabled;
        logAdminActivity(`Game ${game.enabled ? 'Enabled' : 'Disabled'}`, game.name);
        saveState();
        showToast(`${game.name} is now ${game.enabled ? 'Active' : 'Disabled'}.`, "info");
        renderCurrentRoute();
      }
    }

    /**
     * ADMIN VIEW: REPORTS & MODERATION
     */
    function renderAdminReportsView(root) {
      root.innerHTML = `
        <div class="max-w-6xl w-full mx-auto space-y-4 sm:space-y-6">
          <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <h1 class="text-xl sm:text-2xl font-black text-ivory">Moderation Reports</h1>
              <p class="text-xs text-muted">User submissions regarding conduct breaches</p>
            </div>
          </div>

          <div class="grid grid-cols-1 gap-3">
            ${state.reports.length === 0 ? `
              <div class="p-8 text-center bg-surface border border-surface-border rounded-2xl text-muted text-xs">No reports recorded.</div>
            ` : state.reports.map(r => `
              <div class="p-4 rounded-2xl bg-surface border border-surface-border shadow-card space-y-3">
                <div class="flex flex-wrap items-center justify-between gap-2">
                  <div class="flex items-center gap-2">
                    <span class="px-2 py-0.5 rounded bg-surface-secondary text-[10px] font-mono text-muted">${r.id}</span>
                    <span class="text-xs font-bold text-ivory">${r.category}</span>
                  </div>
                  <span class="text-[10px] px-2 py-0.5 rounded-full ${r.status === 'Pending' ? 'bg-vyra-warning-bg text-vyra-warning border border-[#FBE3A4]' : 'bg-vyra-success-bg text-vyra-success border border-[#BCE4CD]'} font-bold">
                    ${r.status}
                  </span>
                </div>

                <div class="text-xs text-muted leading-relaxed">
                  Reported User: <strong class="text-ivory">${r.reportedName}</strong> • By: <span class="text-ivory">${r.reporterName}</span> • <span class="text-[11px] font-mono">${r.date}</span>
                </div>

                <p class="text-xs text-ivory bg-surface-secondary p-2.5 rounded-xl border border-surface-border break-words">${r.detail}</p>

                ${r.status === 'Pending' ? `
                  <div class="flex flex-col sm:flex-row sm:justify-end gap-2 pt-1">
                    <button onclick="resolveReport('${r.id}', 'Dismissed')" class="w-full sm:w-auto px-3.5 py-2 rounded-xl bg-surface-secondary hover:bg-surface text-xs text-muted border border-surface-border text-center active:scale-95 transition">Dismiss</button>
                    <button onclick="resolveReport('${r.id}', 'Resolved')" class="w-full sm:w-auto px-3.5 py-2 rounded-xl bg-gradient-ruby text-white font-semibold text-xs shadow-ruby text-center active:scale-95 transition">Take Action &amp; Resolve</button>
                  </div>
                ` : ''}
              </div>
            `).join('')}
          </div>
        </div>
      `;
    }

    function resolveReport(reportId, outcome) {
      const r = state.reports.find(item => item.id === reportId);
      if (r) {
        r.status = outcome;
        logAdminActivity(`Report ${outcome}`, `${r.id} (${r.reportedName})`);
        saveState();
        showToast(`Report marked ${outcome}.`, "success");
        renderCurrentRoute();
      }
    }

    /**
     * ADMIN VIEW: DEVICE REGISTRATION LIMITS
     */
    function renderAdminDevicesView(root) {
      root.innerHTML = `
        <div class="max-w-6xl w-full mx-auto space-y-4 sm:space-y-6">
          <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <h1 class="text-xl sm:text-2xl font-black text-ivory">Device &amp; Registration Policy</h1>
              <p class="text-xs text-muted">Enforcing maximum 2 phone-number accounts per hardware identifier</p>
            </div>
          </div>

          <div class="p-4 sm:p-5 rounded-2xl bg-surface border border-surface-border shadow-card space-y-4">
            <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 pb-2 border-b border-surface-border">
              <span class="text-xs font-bold text-ivory">Registered Demo Hardware Identifiers</span>
              <span class="text-xs text-ruby font-mono font-semibold">Max Accounts: 2 / Device</span>
            </div>

            <div class="space-y-3">
              ${state.registeredDevices.map(dev => `
                <div class="p-3 sm:p-3.5 rounded-xl bg-surface-secondary border border-surface-border space-y-2">
                  <div class="flex flex-wrap items-center justify-between gap-2">
                    <span class="font-mono text-xs text-ivory font-bold flex items-center gap-1.5 break-all">
                      <i data-lucide="smartphone" class="w-3.5 h-3.5 text-ruby shrink-0"></i>
                      ${dev.deviceId}
                    </span>
                    <span class="text-[10px] px-2 py-0.5 rounded font-bold shrink-0 ${dev.accounts.length >= dev.maxAllowed ? 'bg-vyra-danger-bg text-vyra-danger border border-[#F5B8C4]' : 'bg-vyra-success-bg text-vyra-success border border-[#BCE4CD]'}">
                      ${dev.accounts.length} / ${dev.maxAllowed} Slots Occupied
                    </span>
                  </div>

                  <div class="text-xs text-muted space-y-1">
                    <div class="text-[11px] font-semibold text-muted uppercase">Associated Accounts:</div>
                    ${dev.accounts.map(acc => `
                      <div class="font-mono text-ivory pl-2 text-xs">• ${acc.slice(0, 7)}****${acc.slice(-4)}</div>
                    `).join('')}
                  </div>
                </div>
              `).join('')}
            </div>
          </div>
        </div>
      `;
    }

    /**
     * ADMIN VIEW: GLOBAL APP SETTINGS
     */
    function renderAdminSettingsView(root) {
      root.innerHTML = `
        <div class="max-w-4xl w-full mx-auto space-y-4 sm:space-y-6">
          <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <h1 class="text-xl sm:text-2xl font-black text-ivory">Global Application Settings</h1>
              <p class="text-xs text-muted">Configurable parameters controlling discovery behavior and reinstatement</p>
            </div>
          </div>

          <form onsubmit="handleSaveAppSettings(event)" class="p-4 sm:p-6 rounded-2xl bg-surface border border-surface-border shadow-card space-y-4 sm:space-y-5">
            <!-- Monetization & Dynamic Pricing Controls -->
            <div class="border-b border-surface-border pb-3">
              <h3 class="text-sm font-bold text-ivory flex items-center gap-2">
                <i data-lucide="crown" class="w-4 h-4 text-ruby-vivid"></i>
                <span>Royal VIP Unlimited Membership Pricing</span>
              </h3>
              <p class="text-[11px] text-muted">Dynamically adjust market rates for VIP Unlimited Subscription tiers across the entire platform.</p>
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label class="block text-xs font-bold text-muted uppercase mb-1.5">Royal VIP (1 Month Unlimited) Price (₹)</label>
                <div class="relative">
                  <span class="absolute left-3 top-2.5 text-xs text-muted font-bold">₹</span>
                  <input type="number" id="setting-vip-monthly" value="${state.appSettings.vipPriceMonthly || 299}" required min="1"
                    class="w-full bg-surface-secondary border border-surface-border rounded-xl pl-8 pr-3 py-2.5 text-xs text-ivory focus:outline-none focus:border-ruby-vivid">
                </div>
                <span class="text-[10px] text-muted block mt-1">Single-month unlimited access package.</span>
              </div>

              <div>
                <label class="block text-xs font-bold text-muted uppercase mb-1.5">Royal VIP (3 Months Saver) Price (₹)</label>
                <div class="relative">
                  <span class="absolute left-3 top-2.5 text-xs text-muted font-bold">₹</span>
                  <input type="number" id="setting-vip-quarterly" value="${state.appSettings.vipPriceQuarterly || 699}" required min="1"
                    class="w-full bg-surface-secondary border border-surface-border rounded-xl pl-8 pr-3 py-2.5 text-xs text-ivory focus:outline-none focus:border-ruby-vivid">
                </div>
                <span class="text-[10px] text-muted block mt-1">Discounted 3-month subscription bundle.</span>
              </div>
            </div>

            <div class="pt-2 border-t border-surface-border">
              <label class="block text-xs font-bold text-muted uppercase mb-1.5">Ban Reinstatement Fee (₹)</label>
              <div class="relative">
                <span class="absolute left-3 top-2.5 text-xs text-muted font-bold">₹</span>
                <input type="number" id="setting-fee" value="${state.appSettings.reinstatementFee}" required
                  class="w-full bg-surface-secondary border border-surface-border rounded-xl pl-8 pr-3 py-2.5 text-xs text-ivory focus:outline-none focus:border-ruby-vivid">
              </div>
              <span class="text-[10px] text-muted block mt-1">Amount requested from banned accounts whose appeals are conditionally approved.</span>
            </div>

            <div class="space-y-2">
              <label class="flex items-center justify-between p-3 rounded-xl bg-surface-secondary cursor-pointer border border-surface-border">
                <span class="text-xs text-ivory font-medium">Enable Progressive Search Fallback</span>
                <input type="checkbox" id="setting-fallback" ${state.appSettings.enableGlobalFallback ? 'checked' : ''} class="accent-ruby w-4 h-4">
              </label>
              <span class="text-[10px] text-muted block pl-1">Expands radius automatically from Selected Radius → City → State → Chhattisgarh → Global when empty.</span>
            </div>

            <button type="submit" class="w-full sm:w-auto py-3 px-6 rounded-xl bg-gradient-ruby text-white font-semibold text-xs shadow-ruby hover:opacity-95 transition text-center active:scale-95 flex items-center justify-center gap-2">
              <i data-lucide="save" class="w-4 h-4"></i>
              <span>Save Pricing &amp; Platform Settings</span>
            </button>
          </form>
        </div>
      `;
    }

    function handleSaveAppSettings(e) {
      e.preventDefault();
      state.appSettings.vipPriceMonthly = parseInt(document.getElementById('setting-vip-monthly').value, 10) || 299;
      state.appSettings.vipPriceQuarterly = parseInt(document.getElementById('setting-vip-quarterly').value, 10) || 699;
      state.appSettings.reinstatementFee = parseInt(document.getElementById('setting-fee').value, 10);
      state.appSettings.enableGlobalFallback = document.getElementById('setting-fallback').checked;
      logAdminActivity('VIP Pricing Saved', `Monthly: ₹${state.appSettings.vipPriceMonthly}, Quarterly: ₹${state.appSettings.vipPriceQuarterly}`);
      saveState();
      showToast("Royal VIP subscription pricing persisted.", "success");
      renderCurrentRoute();
    }

    /**
     * ADMIN VIEW: ACTIVITY AUDIT LOG
     */
    function renderAdminActivityView(root) {
      root.innerHTML = `
        <div class="max-w-6xl w-full mx-auto space-y-4 sm:space-y-6">
          <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <h1 class="text-xl sm:text-2xl font-black text-ivory">Admin Activity Log</h1>
              <p class="text-xs text-muted">Auditable chronicle of operations and status enforcements</p>
            </div>
            <button onclick="state.activityLog = []; saveState(); renderCurrentRoute();" class="self-start sm:self-auto text-xs text-ruby font-semibold hover:underline">Clear Log</button>
          </div>

          <div class="bg-surface border border-surface-border rounded-2xl overflow-hidden shadow-card">
            <div class="divide-y divide-surface-border">
              ${state.activityLog.map(act => `
                <div class="p-3 sm:p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 hover:bg-surface-secondary/40 text-xs">
                  <div class="space-y-0.5">
                    <span class="font-bold text-ivory">${act.event}</span>
                    <p class="text-[11px] text-muted font-mono break-all">${act.target}</p>
                  </div>
                  <div class="sm:text-right shrink-0 flex sm:flex-col items-center sm:items-end justify-between gap-1">
                    <span class="text-[10px] text-ruby-vivid font-semibold">${act.admin}</span>
                    <span class="text-[10px] text-muted font-mono">${act.timestamp}</span>
                  </div>
                </div>
              `).join('')}
            </div>
          </div>
        </div>
      `;
    }

    /**
     * INITIALIZATION
     */
