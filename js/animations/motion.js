/**
 * =========================================================================
 * VYRA GSAP Motion & Micro-Animation System
 * Smooth, hardware-accelerated transitions, card staggers, modal spring physics,
 * and button tap micro-interactions using GreenSock (GSAP).
 * =========================================================================
 */

const VyraMotion = {
  // Check if GSAP is available in the window
  hasGSAP() {
    return typeof gsap !== 'undefined';
  },

  // 1. Page / Route Entrance Transition
  animateRouteEntrance(container) {
    if (!this.hasGSAP() || !container) return;
    gsap.fromTo(container, 
      { opacity: 0, y: 12 }, 
      { 
        opacity: 1, 
        y: 0, 
        duration: 0.35, 
        ease: "power2.out",
        clearProps: "transform"
      }
    );
  },

  // 2. Stagger in Discovery Cards (Explore Grid, Chat List, Game Grid)
  animateStaggerCards(selector, parent = document) {
    if (!this.hasGSAP()) return;
    const elements = parent.querySelectorAll(selector);
    if (!elements || elements.length === 0) return;

    gsap.fromTo(elements,
      { opacity: 0, y: 20, scale: 0.97 },
      { 
        opacity: 1, 
        y: 0, 
        scale: 1, 
        duration: 0.4, 
        stagger: 0.05, 
        ease: "back.out(1.2)" 
      }
    );
  },

  // 3. Modal Spring Open
  animateModalOpen(modalContainer) {
    if (!this.hasGSAP() || !modalContainer) return;
    gsap.fromTo(modalContainer,
      { opacity: 0, scale: 0.9, y: 24 },
      { opacity: 1, scale: 1, y: 0, duration: 0.32, ease: "back.out(1.5)" }
    );
  },

  // 4. Toast Notification Slide In
  animateToast(toastEl) {
    if (!this.hasGSAP() || !toastEl) return;
    gsap.fromTo(toastEl,
      { opacity: 0, x: 40, scale: 0.95 },
      { opacity: 1, x: 0, scale: 1, duration: 0.3, ease: "power3.out" }
    );
  },

  // 5. Incoming Message Bubble Pop
  animateNewMessage(bubbleEl) {
    if (!this.hasGSAP() || !bubbleEl) return;
    gsap.fromTo(bubbleEl,
      { opacity: 0, y: 10, scale: 0.96 },
      { opacity: 1, y: 0, scale: 1, duration: 0.25, ease: "power2.out" }
    );
  },

  // 6. Interactive Button Tap Micro-Interaction
  attachTapEffects(selector = '.interactive-tap, button') {
    if (!this.hasGSAP()) return;
    document.querySelectorAll(selector).forEach(btn => {
      if (btn._vyraTapBound) return;
      btn._vyraTapBound = true;

      btn.addEventListener('mousedown', () => {
        gsap.to(btn, { scale: 0.96, duration: 0.1, ease: "power1.out" });
      });
      btn.addEventListener('mouseup', () => {
        gsap.to(btn, { scale: 1, duration: 0.2, ease: "back.out(2)" });
      });
      btn.addEventListener('mouseleave', () => {
        gsap.to(btn, { scale: 1, duration: 0.15 });
      });
    });
  },

  // 7. Landing Page Orchestrated Entrance
  animateWelcomePage(container) {
    if (!this.hasGSAP() || !container) return;
    try {
      const nav = container.querySelector('header');
      const logo = container.querySelector('.landing-brand-logo');
      const icon = container.querySelector('.landing-glass-icon');
      const title = container.querySelector('h1');
      const badges = container.querySelectorAll('.pearl-orb, .landing-glass-card, .landing-glowing-chip');
      const headlines = container.querySelectorAll('h2, h3, p');
      const cta = container.querySelector('.landing-cta-primary');

      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      if (nav) tl.fromTo(nav, { opacity: 0, y: -24 }, { opacity: 1, y: 0, duration: 0.5 }, 0);
      if (logo) tl.fromTo(logo, { opacity: 0, scale: 0.9, y: 16 }, { opacity: 1, scale: 1, y: 0, duration: 0.65, ease: "back.out(1.4)", clearProps: "transform" }, 0.1);
      if (icon) tl.fromTo(icon, { opacity: 0, scale: 0.75, y: 18 }, { opacity: 1, scale: 1, y: 0, duration: 0.65, ease: "back.out(1.8)" }, 0.1);
      if (title) tl.fromTo(title, { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.45 }, 0.2);
      if (badges && badges.length) {
        tl.fromTo(badges, { opacity: 0, scale: 0.85, y: 15 }, { opacity: 1, scale: 1, y: 0, duration: 0.5, stagger: 0.05, ease: "back.out(1.4)" }, 0.25);
      }
      if (headlines && headlines.length) {
        tl.fromTo(headlines, { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.4, stagger: 0.06 }, 0.35);
      }
      if (cta) tl.fromTo(cta, { opacity: 0, y: 22, scale: 0.94 }, { opacity: 1, y: 0, scale: 1, duration: 0.55, ease: "back.out(1.5)" }, 0.45);
    } catch (e) {
      console.warn("GSAP welcome animation fallback:", e);
      if (container) {
        container.querySelectorAll('header, section, footer, div').forEach(el => el.style.opacity = '1');
      }
    }
  },

  // 8. Tinder-Style Touch & Drag Card Swipe Physics
  attachCardSwipe(cardEl, { onSwipeLeft, onSwipeRight, onSwipeUp } = {}) {
    if (!cardEl) return;
    let isDragging = false;
    let startX = 0;
    let startY = 0;
    let currentX = 0;
    let currentY = 0;

    const likeBadge = cardEl.querySelector('.swipe-badge-like');
    const passBadge = cardEl.querySelector('.swipe-badge-pass');
    const superBadge = cardEl.querySelector('.swipe-badge-super');

    const onPointerDown = (e) => {
      if (e.target.closest('button, a, select, input')) return;
      isDragging = true;
      startX = e.clientX;
      startY = e.clientY;
      currentX = 0;
      currentY = 0;
      cardEl.setPointerCapture?.(e.pointerId);
      cardEl.style.transition = 'none';
      cardEl.style.cursor = 'grabbing';
    };

    const onPointerMove = (e) => {
      if (!isDragging) return;
      currentX = e.clientX - startX;
      currentY = e.clientY - startY;

      const rotate = currentX * 0.08;
      cardEl.style.transform = `translate3d(${currentX}px, ${currentY}px, 0) rotate(${rotate}deg)`;

      if (likeBadge) {
        likeBadge.style.opacity = currentX > 15 ? Math.min(1, (currentX - 15) / 100) : 0;
      }
      if (passBadge) {
        passBadge.style.opacity = currentX < -15 ? Math.min(1, (-currentX - 15) / 100) : 0;
      }
      if (superBadge) {
        superBadge.style.opacity = (currentY < -30 && Math.abs(currentX) < 60) ? Math.min(1, (-currentY - 30) / 90) : 0;
      }
    };

    const onPointerUp = (e) => {
      if (!isDragging) return;
      isDragging = false;
      cardEl.releasePointerCapture?.(e.pointerId);
      cardEl.style.cursor = 'grab';

      const thresholdX = 100;
      const thresholdY = -120;

      if (currentX > thresholdX) {
        if (typeof gsap !== 'undefined') {
          gsap.to(cardEl, {
            x: window.innerWidth || 500,
            y: currentY * 1.5,
            rotation: 35,
            opacity: 0,
            duration: 0.35,
            ease: "power2.in",
            onComplete: () => onSwipeRight && onSwipeRight()
          });
        } else {
          onSwipeRight && onSwipeRight();
        }
      } else if (currentX < -thresholdX) {
        if (typeof gsap !== 'undefined') {
          gsap.to(cardEl, {
            x: -(window.innerWidth || 500),
            y: currentY * 1.5,
            rotation: -35,
            opacity: 0,
            duration: 0.35,
            ease: "power2.in",
            onComplete: () => onSwipeLeft && onSwipeLeft()
          });
        } else {
          onSwipeLeft && onSwipeLeft();
        }
      } else if (currentY < thresholdY && Math.abs(currentX) < 70) {
        if (typeof gsap !== 'undefined') {
          gsap.to(cardEl, {
            y: -window.innerHeight || -600,
            rotation: 0,
            opacity: 0,
            duration: 0.35,
            ease: "power2.in",
            onComplete: () => onSwipeUp && onSwipeUp()
          });
        } else {
          onSwipeUp && onSwipeUp();
        }
      } else {
        if (typeof gsap !== 'undefined') {
          gsap.to(cardEl, {
            x: 0,
            y: 0,
            rotation: 0,
            duration: 0.4,
            ease: "back.out(2)"
          });
        } else {
          cardEl.style.transform = 'translate3d(0, 0, 0) rotate(0deg)';
        }
        if (likeBadge) likeBadge.style.opacity = 0;
        if (passBadge) passBadge.style.opacity = 0;
        if (superBadge) superBadge.style.opacity = 0;
      }
    };

    cardEl.addEventListener('pointerdown', onPointerDown);
    cardEl.addEventListener('pointermove', onPointerMove);
    cardEl.addEventListener('pointerup', onPointerUp);
    cardEl.addEventListener('pointercancel', onPointerUp);
  },

  // 9. Match Celebration Confetti (Lazy Loaded on demand)
  triggerConfetti() {
    const fire = () => {
      if (typeof confetti === 'function') {
        confetti({
          particleCount: 75,
          spread: 60,
          origin: { y: 0.65 },
          colors: ['#680256', '#A064A0', '#F6E5EF', '#16794B', '#FFD700']
        });
        setTimeout(() => {
          confetti({
            particleCount: 45,
            angle: 60,
            spread: 55,
            origin: { x: 0 },
            colors: ['#680256', '#F0E2EF', '#C7208B']
          });
          confetti({
            particleCount: 45,
            angle: 120,
            spread: 55,
            origin: { x: 1 },
            colors: ['#680256', '#F0E2EF', '#C7208B']
          });
        }, 250);
      }
    };

    if (typeof confetti === 'function') {
      fire();
    } else {
      const existing = document.getElementById('confetti-script');
      if (existing) {
        existing.addEventListener('load', fire);
        return;
      }
      const s = document.createElement('script');
      s.id = 'confetti-script';
      s.src = 'https://cdn.jsdelivr.net/npm/canvas-confetti@1.6.0/dist/confetti.browser.min.js';
      s.onload = fire;
      document.head.appendChild(s);
    }
  }
};
