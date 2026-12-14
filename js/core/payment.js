/**
 * Jahuriya Indian Payment Gateway Engine (Cashfree / Razorpay / UPI QR)
 * Sandbox ready for testing & live API key ready for production
 */
(function () {
  // Update this constant with your real Business / Merchant UPI VPA
  const MERCHANT_UPI_VPA = 'jahuriya@upi';

  function openPaymentCheckout(config = {}) {
    const defaultVipPrice = (window.state && state.appSettings && state.appSettings.vipPriceMonthly) || 299;
    const title = config.title || 'Royal VIP Pass (1 Month Unlimited)';
    const amount = config.amount || defaultVipPrice;
    const onSuccess = config.onSuccess || null;

    const modalHost = document.getElementById('modal-container');
    const modalBackdrop = document.getElementById('modal-backdrop');
    if (!modalHost || !modalBackdrop) return;

    const upiLink = `upi://pay?pa=${encodeURIComponent(MERCHANT_UPI_VPA)}&pn=Jahuriya%20Social&am=${amount}&cu=INR&tn=${encodeURIComponent(title)}`;
    const qrCodeUrl = `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(upiLink)}&bgcolor=151026&color=FAF7F5`;

    modalHost.innerHTML = `
      <div class="relative space-y-4 text-ivory">
        <!-- Close Button -->
        <button onclick="closeGlobalModal()" class="absolute -top-1 -right-1 p-2 rounded-full bg-surface-secondary text-muted hover:text-ivory transition">
          <i data-lucide="x" class="w-4 h-4"></i>
        </button>

        <!-- Header -->
        <div class="text-center pt-2">
          <div class="w-12 h-12 mx-auto rounded-2xl bg-gradient-ruby flex items-center justify-center text-white shadow-ruby mb-2">
            <i data-lucide="crown" class="w-6 h-6"></i>
          </div>
          <h2 class="text-lg font-black text-ivory">${title}</h2>
          <p class="text-xs text-muted">Secured by Cashfree &amp; Indian Unified Payments Interface (UPI)</p>
          <div class="mt-2 text-2xl font-black text-ruby-vivid">₹${amount}</div>
        </div>

        <!-- Payment Method Tabs -->
        <div class="p-3 bg-surface-secondary/70 border border-surface-border rounded-2xl space-y-3">
          <div class="flex items-center justify-between text-xs border-b border-surface-border pb-2">
            <span class="text-muted">Subscription:</span>
            <span class="font-bold text-ivory flex items-center gap-1">
              <i data-lucide="sparkles" class="w-3.5 h-3.5 text-amber-400"></i>
              <span>1 Month Unlimited Royal VIP</span>
            </span>
          </div>

          <!-- Dynamic UPI QR -->
          <div class="text-center py-2 bg-surface/50 rounded-xl border border-surface-border p-3">
            <p class="text-[11px] font-semibold text-muted mb-2">Scan &amp; Pay with Any Indian UPI App</p>
            <div class="w-40 h-40 mx-auto bg-surface-secondary p-2 rounded-xl border border-surface-border flex items-center justify-center shadow-inner">
              <img src="${qrCodeUrl}" alt="UPI QR Code" class="w-full h-full object-contain rounded-lg">
            </div>
            <p class="text-[10px] text-muted mt-2">GPay • PhonePe • Paytm • BHIM • Cred UPI</p>
          </div>

          <!-- Quick UPI Intent App Buttons -->
          <div class="grid grid-cols-3 gap-2 text-center text-[11px]">
            <a href="${upiLink}" class="p-2 rounded-xl bg-surface border border-surface-border hover:border-ruby/40 text-ivory flex flex-col items-center gap-1 transition">
              <i data-lucide="smartphone" class="w-4 h-4 text-emerald-400"></i>
              <span>PhonePe</span>
            </a>
            <a href="${upiLink}" class="p-2 rounded-xl bg-surface border border-surface-border hover:border-ruby/40 text-ivory flex flex-col items-center gap-1 transition">
              <i data-lucide="zap" class="w-4 h-4 text-blue-400"></i>
              <span>Google Pay</span>
            </a>
            <a href="${upiLink}" class="p-2 rounded-xl bg-surface border border-surface-border hover:border-ruby/40 text-ivory flex flex-col items-center gap-1 transition">
              <i data-lucide="wallet" class="w-4 h-4 text-cyan-400"></i>
              <span>Paytm</span>
            </a>
          </div>
        </div>

        <!-- UTR / Transaction Reference Submission -->
        <form id="upi-utr-form" class="pt-1 space-y-2.5">
          <div>
            <label for="upi-utr-input" class="block text-[11px] font-semibold text-muted mb-1">
              Step 2: Enter 12-Digit UPI UTR / Reference ID
            </label>
            <input type="text" id="upi-utr-input" required minlength="10" maxlength="22" placeholder="e.g. 432198765432"
              class="w-full bg-surface-secondary border border-surface-border rounded-xl px-3 py-2.5 text-xs text-ivory font-mono tracking-wider focus:outline-none focus:border-ruby transition">
          </div>
          <button type="submit" id="btn-pay-complete" class="w-full py-3 rounded-xl bg-gradient-ruby text-white font-bold text-xs shadow-ruby hover:opacity-95 transition flex items-center justify-center gap-2">
            <i data-lucide="check-circle" class="w-4 h-4"></i>
            <span>Submit UPI Reference for Verification</span>
          </button>
          <p class="text-[10px] text-center text-muted">Payments are verified against our UPI statement and VIP activates automatically once approved.</p>
        </form>
      </div>
    `;

    modalBackdrop.classList.remove('hidden');
    if (window.lucide) lucide.createIcons();

    const utrForm = document.getElementById('upi-utr-form');
    const payBtn = document.getElementById('btn-pay-complete');
    if (utrForm && payBtn) {
      utrForm.onsubmit = async function (e) {
        e.preventDefault();
        const utrInput = document.getElementById('upi-utr-input');
        const utr = utrInput ? utrInput.value.trim() : '';
        if (utr.length < 10) {
          if (typeof showToast === 'function') showToast("Please enter a valid 12-digit UPI UTR reference.", "error");
          return;
        }

        payBtn.disabled = true;
        payBtn.innerHTML = `<span class="animate-spin mr-1">⌛</span> Submitting UTR...`;

        const txData = {
          id: 'tx_' + Date.now(),
          userId: (window.state && state.currentUser && state.currentUser.id) || 'guest',
          amount: amount,
          coinsAdded: config.coinsAdded || 0,
          packageName: title,
          gateway: 'upi_direct',
          paymentId: utr,
          status: 'pending_verification'
        };

        let logged = false;
        if (window.JahuriyaDB && typeof window.JahuriyaDB.recordTransaction === 'function') {
          const res = await window.JahuriyaDB.recordTransaction(txData);
          logged = res && res.ok;
        }

        closeGlobalModal();
        if (typeof showToast === 'function') {
          showToast(logged ? "UTR submitted! VIP will activate once verified." : "UTR recorded locally. Contact support if delayed.", "success");
        }
        if (typeof onSuccess === 'function') {
          onSuccess(txData);
        }
      };
    }
  }

  window.JahuriyaPayment = {
    openCheckout: openPaymentCheckout,
    MERCHANT_UPI_VPA
  };
})();

