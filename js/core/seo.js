/**
 * Jahuriya Centralized Metadata & Technical SEO Engine
 * Handles canonical URLs, Open Graph, Twitter Cards, robots indexing directives,
 * and eliminates duplicate tags across client navigations.
 */
(function() {
  'use strict';

  const PRODUCTION_DOMAIN = 'https://jahuriya.com';

  const ROUTE_SEO_MAP = {
    'welcome': {
      title: 'Jahuriya – Discover Genuine Connections & Meet New People',
      description: 'Discover Jahuriya, an 18+ social discovery platform designed to help adults connect, meet new people and enjoy interactive experiences in a safe and respectful environment.',
      path: '/',
      robots: 'index, follow',
      isPublic: true
    },
    'about': {
      title: 'About Jahuriya – Our Mission for Genuine, Respectful Connections',
      description: 'Learn about Jahuriya, our mission to create a safe, respectful, and entertaining social discovery space for adults in India, built on privacy and authenticity.',
      path: '/about/',
      robots: 'index, follow',
      isPublic: true
    },
    'features': {
      title: 'Jahuriya Features – Social Discovery, Mini-Games & Stealth Mode',
      description: 'Explore Jahuriya features: distance-based discovery, interactive mini-games like 3D Ludo, discreet privacy concealment, and verified adult profiles.',
      path: '/features/',
      robots: 'index, follow',
      isPublic: true
    },
    'how-it-works': {
      title: 'How Jahuriya Works – Simple, Safe & Interactive Connections',
      description: 'Step-by-step guide to finding connections on Jahuriya: create an 18+ profile, explore nearby people, break the ice with games, and connect securely.',
      path: '/how-it-works/',
      robots: 'index, follow',
      isPublic: true
    },
    'safety': {
      title: 'Safety Centre – Protection, Reporting & Privacy on Jahuriya',
      description: 'Your safety is our highest priority. Read our safety guidelines, reporting protocols, scam prevention advice, and discreet communication tools on Jahuriya.',
      path: '/safety/',
      robots: 'index, follow',
      isPublic: true
    },
    'privacy-policy': {
      title: 'Privacy Policy – How Jahuriya Protects Your Data & Discretion',
      description: 'Review Jahuriya\'s comprehensive Privacy Policy. Learn how we handle account data, device storage, location privacy, and discrete communication.',
      path: '/privacy-policy/',
      robots: 'index, follow',
      isPublic: true
    },
    'terms-and-conditions': {
      title: 'Terms and Conditions of Use – Jahuriya',
      description: 'Read the Terms and Conditions governing your use of Jahuriya. Clarifying 18+ eligibility requirements, acceptable conduct, and platform rules.',
      path: '/terms-and-conditions/',
      robots: 'index, follow',
      isPublic: true
    },
    'community-guidelines': {
      title: 'Community Guidelines – Fostering Respectful Connections | Jahuriya',
      description: 'Our community rules prohibit harassment, hate speech, non-consensual sharing, and impersonation. Read our expectations for all Jahuriya members.',
      path: '/community-guidelines/',
      robots: 'index, follow',
      isPublic: true
    },
    'contact': {
      title: 'Contact Us & Help Desk – Jahuriya Support',
      description: 'Need assistance or want to report an issue? Contact the Jahuriya team for support, verification inquiries, and safety feedback.',
      path: '/contact/',
      robots: 'index, follow',
      isPublic: true
    },
    'blog': {
      title: 'Jahuriya Safety & Connection Blog – Tips for Modern Social Discovery',
      description: 'Helpful guides and safety advice on navigating online social discovery, setting boundaries, meeting in public, and keeping your digital life discrete.',
      path: '/blog/',
      robots: 'index, follow',
      isPublic: true
    },

    // PRIVATE APPLICATION ROUTES (STRICT NOINDEX)
    'explore': {
      title: 'Explore Nearby Connections – Jahuriya',
      description: 'Private social discovery dashboard for verified 18+ adult members.',
      path: '/app/explore/',
      robots: 'noindex, nofollow, noarchive',
      isPublic: false
    },
    'chats': {
      title: 'Private Messages – Jahuriya',
      description: 'Encrypted peer conversation inbox.',
      path: '/app/chats/',
      robots: 'noindex, nofollow, noarchive',
      isPublic: false
    },
    'games': {
      title: 'Mini-Games Arena – Jahuriya',
      description: 'Recreational social games and icebreakers.',
      path: '/app/games/',
      robots: 'noindex, nofollow, noarchive',
      isPublic: false
    },
    'settings': {
      title: 'Account Settings – Jahuriya',
      description: 'User profile and privacy preferences.',
      path: '/app/settings/',
      robots: 'noindex, nofollow, noarchive',
      isPublic: false
    },
    'register': {
      title: 'Create 18+ Account – Jahuriya',
      description: 'Private registration portal for adult members.',
      path: '/register/',
      robots: 'noindex, nofollow',
      isPublic: false
    },
    'admin-dashboard': {
      title: 'Admin Control Center – Jahuriya',
      description: 'Internal telemetry and content moderation.',
      path: '/admin/',
      robots: 'noindex, nofollow, noarchive',
      isPublic: false
    }
  };

  function setOrCreateMeta(attrName, attrValue, content) {
    let el = document.querySelector(`meta[${attrName}="${attrValue}"]`);
    if (!el) {
      el = document.createElement('meta');
      el.setAttribute(attrName, attrValue);
      document.head.appendChild(el);
    }
    el.setAttribute('content', content);
    return el;
  }

  function setOrCreateCanonical(href) {
    let el = document.querySelector('link[rel="canonical"]');
    if (!el) {
      el = document.createElement('link');
      el.setAttribute('rel', 'canonical');
      document.head.appendChild(el);
    }
    el.setAttribute('href', href);
    return el;
  }

  const JahuriyaSEO = {
    domain: PRODUCTION_DOMAIN,

    updateRouteSEO(route) {
      const config = ROUTE_SEO_MAP[route] || {
        title: 'Jahuriya – Premium Social Discovery',
        description: 'Adult social discovery and interactive connections platform.',
        path: window.location.pathname || '/',
        robots: 'noindex, nofollow',
        isPublic: false
      };

      // 1. Title
      document.title = config.title;

      // 2. Meta Description
      setOrCreateMeta('name', 'description', config.description);

      // 3. Robots Directives
      setOrCreateMeta('name', 'robots', config.robots);

      // 4. Canonical URL
      const canonicalUrl = `${PRODUCTION_DOMAIN}${config.path}`;
      setOrCreateCanonical(canonicalUrl);

      // 5. Open Graph Metadata
      setOrCreateMeta('property', 'og:title', config.title);
      setOrCreateMeta('property', 'og:description', config.description);
      setOrCreateMeta('property', 'og:url', canonicalUrl);
      setOrCreateMeta('property', 'og:type', config.isPublic ? 'website' : 'article');
      setOrCreateMeta('property', 'og:site_name', 'Jahuriya');
      setOrCreateMeta('property', 'og:image', `${PRODUCTION_DOMAIN}/assets/images/welcome/Jahuriya%20Heart%20Logo%20with%20Tagline.png`);

      // 6. Twitter Card Metadata
      setOrCreateMeta('name', 'twitter:card', 'summary_large_image');
      setOrCreateMeta('name', 'twitter:title', config.title);
      setOrCreateMeta('name', 'twitter:description', config.description);
      setOrCreateMeta('name', 'twitter:image', `${PRODUCTION_DOMAIN}/assets/images/welcome/Jahuriya%20Heart%20Logo%20with%20Tagline.png`);

      // 7. Theme Color
      setOrCreateMeta('name', 'theme-color', '#680256');

      return config;
    },

    getRouteConfig(route) {
      return ROUTE_SEO_MAP[route] || null;
    }
  };

  /**
   * Interactive In-App Public Information Modal Host
   * Delivers an instant, rich, beautifully styled modal for public resources
   * while preserving genuine static hrefs for SEO web crawlers.
   */
  const PUBLIC_MODAL_DATA = {
    'about': {
      title: 'About Jahuriya',
      subtitle: 'Chalo Kuchh Baat Karte Hien... ♡',
      badge: 'About Our Platform',
      icon: 'heart',
      sections: [
        {
          heading: 'Our Mission',
          body: 'Jahuriya is created for discerning adults in India seeking genuine, respectful social discovery without the invasiveness and harassment common to modern apps. We combine proximity discovery with fun icebreakers and stealth privacy.'
        },
        {
          heading: 'Why We Are Different',
          bullets: [
            'Mathematical Location Jitter — your exact pin is never exposed.',
            'Interactive Mini-Games — play 3D Ludo and Cyber Runner to break the ice naturally.',
            'Instant Stealth Mode — 1-tap camouflage transforms the screen into a casual game.',
            'Zero Fake Member Counts — honest, transparent adult community.'
          ]
        },
        {
          heading: 'Community First',
          body: 'Every member must be 18+. We enforce active moderation to keep conversations authentic, safe, and consensual.'
        }
      ]
    },
    'features': {
      title: 'Platform Features',
      subtitle: 'Engineered for Privacy, Fun & Genuine Connection',
      badge: 'Core Capabilities',
      icon: 'sparkles',
      sections: [
        {
          heading: '1. Proximity Discovery with Location Jitter',
          body: 'Find people nearby (from 500m up to 25km). Mathematical fuzzing protects your precise home or office location while keeping matches local and relevant.'
        },
        {
          heading: '2. Real-Time 3D Ludo & Icebreakers',
          body: 'Skip boring small talk. Challenge nearby matches to live 3D Ludo Royal or Cyber Runner to bond effortlessly over gameplay.'
        },
        {
          heading: '3. Instant Stealth Concealment',
          body: 'Browsing in public? Tap Hide in the navigation bar to conceal social discovery behind an arcade game. A secret double-tap gesture anywhere restores the app.'
        },
        {
          heading: '4. Verified 18+ Profiles',
          body: 'Mandatory age screening and strict device policies prevent automated bot spam and ensure mature interactions.'
        }
      ]
    },
    'how-it-works': {
      title: 'How Jahuriya Works',
      subtitle: 'Simple, Safe & Engaging in 4 Quick Steps',
      badge: 'Member Guide',
      icon: 'help-circle',
      sections: [
        {
          heading: 'Step 1: Age Verification & Profile',
          body: 'Verify your 18+ eligibility. Add your interests, languages, and set your privacy preferences in under 2 minutes.'
        },
        {
          heading: 'Step 2: Explore Nearby People',
          body: 'Browse adult profiles in your vicinity. Filter by distance radius, state, city, and preferred spoken languages.'
        },
        {
          heading: 'Step 3: Play & Break The Ice',
          body: 'Send a mini-game challenge or curated conversation card. Mutual engagement makes first words effortless.'
        },
        {
          heading: 'Step 4: Connect with Total Discretion',
          body: 'Chat in real time with end-to-end user privacy. Use Hide mode whenever you need immediate privacy in crowded spaces.'
        }
      ]
    },
    'safety': {
      title: 'Safety Centre',
      subtitle: 'Your Protection & Discretion Are Paramount',
      badge: 'Safety Protocols',
      icon: 'shield-check',
      sections: [
        {
          heading: 'Zero Exact Location Sharing',
          body: 'We never publish your GPS coordinates, residential address, or exact map location. All distances are calculated using approximate proximity bands.'
        },
        {
          heading: 'Strict 18+ Age Protection',
          body: 'Jahuriya is strictly for consenting adults. Underage accounts are immediately blocked and permanently banned.'
        },
        {
          heading: '1-Tap Block & In-App Reporting',
          body: 'Block unwanted contacts instantly. Our 24/7 moderation team investigates reports within hours to ensure safe spaces.'
        },
        {
          heading: 'Golden Rules for Real-World Meetings',
          bullets: [
            'Always meet for the first time in a well-lit, public location.',
            'Inform a trusted friend or family member of your plans.',
            'Never share financial details, bank accounts, or OTPs.',
            'Stay in control of your own transportation.'
          ]
        }
      ]
    },
    'privacy-policy': {
      title: 'Privacy Policy',
      subtitle: 'Transparent, Minimal & Private by Design',
      badge: 'Data Protection',
      icon: 'lock',
      sections: [
        {
          heading: '1. What We Collect',
          body: 'We collect only essential details needed to operate the service: phone number (for login verification), birth date (for 18+ confirmation), and approximate location.'
        },
        {
          heading: '2. What We Never Do',
          bullets: [
            'We NEVER sell your personal information or contact details to data brokers.',
            'We NEVER broadcast your exact real-time GPS coordinates.',
            'We NEVER inject third-party ad tracking scripts into your private chats.'
          ]
        },
        {
          heading: '3. Data Retention & Deletion',
          body: 'You have complete sovereignty over your profile. You can update, export, or permanently delete your account directly inside Settings.'
        }
      ]
    },
    'terms-and-conditions': {
      title: 'Terms of Service',
      subtitle: 'Community Agreement & Terms of Use',
      badge: 'Legal Terms',
      icon: 'file-text',
      sections: [
        {
          heading: '1. 18+ Eligibility Requirement',
          body: 'You must be at least 18 years old to access Jahuriya. Providing false date of birth information is a direct violation of our terms.'
        },
        {
          heading: '2. Permitted Device Limit',
          body: 'To prevent fraud and maintain integrity, a maximum of 2 accounts per physical device is permitted under our fair use policy.'
        },
        {
          heading: '3. Prohibited Conduct',
          bullets: [
            'Harassment, hate speech, bullying, or intimidation.',
            'Sharing unsolicited explicit or non-consensual media.',
            'Commercial solicitation, spamming, or fraudulent scams.',
            'Impersonation of any individual or public figure.'
          ]
        },
        {
          heading: '4. Enforcement & Termination',
          body: 'Violating these terms results in immediate account suspension or permanent hardware-level ban.'
        }
      ]
    },
    'community-guidelines': {
      title: 'Community Guidelines',
      subtitle: 'Fostering Respectful, Authentic Connections',
      badge: 'Member Code',
      icon: 'users',
      sections: [
        {
          heading: 'Treat Everyone with Dignity',
          body: 'Jahuriya is a community of diverse adults. Respect cultural differences, boundaries, and personal preferences without judgment.'
        },
        {
          heading: 'Consent is Fundamental',
          body: 'Consent is required in all interactions. A "no" or unresponsiveness means no. Continuing to message someone after they decline is strictly prohibited.'
        },
        {
          heading: 'Authenticity Matters',
          body: 'Use your own genuine pictures and honest descriptions. Fake profiles and deceptive personas are removed immediately.'
        },
        {
          heading: 'Report Violations Promptly',
          body: 'Help us maintain a stellar standard. If you witness abusive behavior or suspicious activity, report it directly from the user profile.'
        }
      ]
    },
    'contact': {
      title: 'Contact & Support',
      subtitle: 'We Are Here to Assist You 24/7',
      badge: 'Help Desk',
      icon: 'mail',
      sections: [
        {
          heading: 'Customer Support Desk',
          body: 'For general assistance, account recovery, or feedback: <br><strong class="text-[#680256]">support@jahuriya.com</strong>'
        },
        {
          heading: 'Safety & Emergency Desk',
          body: 'For urgent safety concerns, harassment reports, or impersonation investigations: <br><strong class="text-[#680256]">safety@jahuriya.com</strong>'
        },
        {
          heading: 'Response Time Commitment',
          body: 'All urgent safety reports are acknowledged and escalated within 2 to 4 hours. General support tickets are resolved within 24 hours.'
        },
        {
          heading: 'In-App Account Appeals',
          body: 'If your account was placed under review, you can submit an appeal directly via the Banned screen in the application.'
        }
      ]
    },
    'blog': {
      title: 'Safety & Dating Blog',
      subtitle: 'Insights & Guides for Modern Social Discovery',
      badge: 'Resource Hub',
      icon: 'book-open',
      sections: [
        {
          heading: 'Article: The Psychology of Icebreakers in Modern Dating',
          body: 'Why mini-games break social awkwardness faster than traditional texting, creating organic laughter and shared competition.'
        },
        {
          heading: 'Article: Digital Discretion in Urban India',
          body: 'How location jitter and one-tap stealth concealment empower young professionals to explore connections privately.'
        },
        {
          heading: 'Article: First Date Safety Checklist',
          body: 'Five essential public-place safety protocols every adult should follow before meeting someone in real life.'
        }
      ]
    }
  };

  window.openPublicInfoModal = function(slug) {
    const data = PUBLIC_MODAL_DATA[slug];
    if (!data) return;

    let sectionsHtml = '';
    data.sections.forEach(sec => {
      sectionsHtml += `
        <div class="p-4 rounded-2xl bg-[#F8F2F8]/70 border border-[#E7DCE6]/80">
          <h4 class="font-serif font-bold text-sm text-[#29212A] mb-1.5">${sec.heading}</h4>
          ${sec.body ? `<p class="text-xs text-[#766876] leading-relaxed">${sec.body}</p>` : ''}
          ${sec.bullets ? `
            <ul class="mt-2 space-y-1.5 text-xs text-[#766876]">
              ${sec.bullets.map(b => `<li class="flex items-start gap-2"><span class="w-1.5 h-1.5 rounded-full bg-[#680256] mt-1.5 shrink-0"></span><span>${b}</span></li>`).join('')}
            </ul>
          ` : ''}
        </div>
      `;
    });

    const modalContent = `
      <div class="relative text-[#29212A]">
        <!-- Top Close Button -->
        <button onclick="closeModal()" class="absolute -top-1 -right-1 w-8 h-8 rounded-full bg-surface-secondary hover:bg-surface text-muted hover:text-ivory transition flex items-center justify-center border border-surface-border" aria-label="Close dialog">
          <i data-lucide="x" class="w-4 h-4"></i>
        </button>

        <!-- Header -->
        <div class="flex items-center gap-2 mb-2">
          <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F6E5EF] text-[#680256] text-[11px] font-bold tracking-wide uppercase border border-[#E7DCE6]">
            <i data-lucide="${data.icon}" class="w-3.5 h-3.5"></i>
            ${data.badge}
          </span>
        </div>

        <h3 class="font-serif text-xl sm:text-2xl font-black text-[#29212A] tracking-tight mb-1">${data.title}</h3>
        <p class="text-xs text-[#766876] mb-5">${data.subtitle}</p>

        <!-- Scrollable Sections -->
        <div class="space-y-3.5 mb-6 max-h-[58vh] overflow-y-auto pr-1">
          ${sectionsHtml}
        </div>

        <!-- Footer Actions -->
        <div class="pt-3 border-t border-surface-border flex items-center justify-between gap-3">
          <button onclick="closeModal()" class="flex-1 py-2.5 px-4 rounded-xl bg-surface-secondary hover:bg-[#EAE0E9] text-xs font-semibold text-[#29212A] transition border border-surface-border text-center">
            Close
          </button>
          <button onclick="closeModal(); enterUserDemo();" class="flex-1 py-2.5 px-4 rounded-xl bg-gradient-to-r from-[#680256] to-[#510143] text-white text-xs font-bold transition shadow-sm hover:brightness-110 flex items-center justify-center gap-1.5">
            <span>Explore App</span>
            <i data-lucide="arrow-right" class="w-3.5 h-3.5"></i>
          </button>
        </div>
      </div>
    `;

    if (typeof openModal === 'function') {
      openModal(modalContent);
    } else {
      const backdrop = document.getElementById('modal-backdrop');
      const container = document.getElementById('modal-container');
      if (backdrop && container) {
        container.innerHTML = modalContent;
        backdrop.classList.remove('hidden');
        if (typeof lucide !== 'undefined' && lucide.createIcons) lucide.createIcons();
      }
    }
  };

  window.JahuriyaSEO = JahuriyaSEO;
})();

