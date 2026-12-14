# Antigravity implementation prompt — Jahuriya welcome page

You are a senior frontend engineer and mobile-first UI designer. Update my EXISTING Jahuriya website using only HTML, CSS and vanilla JavaScript.

## First inspect, then implement
1. Inspect the current project tree and identify the actual welcome-page HTML, stylesheets, scripts, registration action, admin route/authentication, notification behavior, and any real active-member data source.
2. Before editing, list the files you intend to change and summarize the existing functionality that must remain intact.
3. Do not convert the project to a framework. Do not replace working backend logic, routes, form validation, login, registration, admin access, or API calls. Do not invent API endpoints.
4. Create a backup or use version control before editing. Do not delete unrelated files.

## Reference and assets
Use the supplied mobile screenshot as the visual reference. Use the assets in `assets/`:
- `assets/illustrations/jahuriya-hero-illustration.png`: transparent three-character hero artwork.
- `assets/backgrounds/jahuriya-page-background.svg`: background-only blush/cream/pink gradient with upper and lower wave shapes.
- `assets/decorations/wave-footer.svg`, `sparkle.svg`, `heart-outline.svg`.
- `assets/icons/icon-verified.svg`, `icon-lock.svg`, `icon-games.svg`.

Find and reuse the existing Jahuriya logo and tagline assets already in the project. Do not redraw or substitute the brand symbol. The tagline is exactly: “Chalo Kuchh Baat Karte Hain… ♡”. If the exact logo/tagline file is not present, report it and ask for it instead of approximating it with generated text artwork.

## Design direction
- Premium, warm, social-discovery landing page.
- Cream/blush base with soft pink and magenta gradients, orange accents, subtle burgundy details.
- Playfair Display for brand/headline treatment; Poppins for UI text. Use the already-loaded font files if available; otherwise add Google Fonts only if the project permits external font loading.
- Glassmorphism used sparingly for the sticky header, feature chips and secondary CTA. Keep contrast and tap targets accessible.
- Avoid excessive glow, heavy blur and unnecessary floating decorations.

## Mobile page hierarchy
1. **Sticky header:** compact rounded translucent bar. Existing Jahuriya symbol/wordmark at left; notification and hamburger controls at right only if they have real behavior. Remove the old “Jahuriya Prototype / Welcome / User Demo / Admin Panel / reset” top bar entirely.
2. **Brand hero:** centered supplied logo/wordmark and exact tagline. Do not duplicate the brand mark if the full logo already contains it.
3. **Trust chips:** “18+ Verified”, “Safe & Discreet”, “Mini Games”, each using its matching SVG icon. On narrow widths, allow horizontal scrolling or wrap cleanly; never shrink text until unreadable.
4. **Hero illustration:** place the transparent three-person image below the feature chips and above the primary CTA. Use a responsive width, `height:auto`, `object-fit:contain`; keep the whole illustration visible and do not cover faces with buttons/cards. Use a warm soft halo behind it via CSS, not a bitmap rectangle.
5. **Primary CTA:** “Create 18+ Account”. Use the existing registration handler/route. Use a high-contrast magenta-to-burgundy button and a clear arrow/user icon. Keep a minimum 48px touch target.
6. **Secondary CTA:** “Admin Control Dashboard”. Preserve the existing admin authentication and route; style it quieter than the primary CTA.
7. **Social proof:** show real member avatars/count only when actual data exists. Never display a fabricated “10,432+” count or generated faces as real users. If no verified source exists, use an honest non-numeric trust statement or omit the section.
8. **Age confirmation:** “By entering, you confirm you are at least 18 years of age.” Keep it readable and close to the bottom of the welcome content.

## Responsive behavior
- Design mobile-first and test at 320, 360, 375, 390, 430 and 480 CSS px, plus tablet and desktop.
- Use `min-height: 100svh` where appropriate, but allow the page to scroll naturally. Do not force all content into one viewport.
- Respect safe-area insets, avoid horizontal overflow, avoid fixed heights for content sections, and ensure sticky header does not obscure the hero.
- At desktop, constrain content width and preserve hierarchy rather than stretching mobile controls across the screen.

## Interaction and accessibility
- Sticky glass header with restrained blur/shadow.
- Hamburger opens/closes an accessible menu and supports Escape, outside click and keyboard focus.
- Notification button must work or be removed; no inert controls.
- Add restrained hover/press states and subtle reveal/float animation. Respect `prefers-reduced-motion`.
- Use semantic HTML, visible focus states, useful alt text, sufficient contrast, and accessible button labels.

## Implementation constraints
- Keep all text, buttons, menus, icons and cards as real DOM elements; never use a full-page screenshot as the page background.
- Background SVG is decorative only. Keep it behind content with proper layering and `pointer-events:none` where applicable.
- Use `loading="eager"` for the above-the-fold hero artwork and explicit dimensions/aspect ratio to reduce layout shift.
- Use meaningful asset paths; avoid base64 embedding and inline duplicated SVG if separate files are supplied.
- Do not fabricate testimonials, online states, avatars, member counts or verification claims.

## Completion checks
1. Run the site using the project's existing run method.
2. Inspect the welcome page at mobile and desktop widths.
3. Confirm CTA clicks trigger the original registration and admin flows.
4. Confirm menu, notifications, keyboard behavior and scroll behavior.
5. Check console/network errors, missing asset paths, layout shift, overflow and clipped content.
6. Report every changed file, any behavior preserved, what was tested, and any remaining issue. Do not claim a test passed unless it was actually run.

Implement only after the inspection summary is complete. If a route or existing handler is unclear, preserve it and ask rather than replacing it.
