/**
 * DineHub — Shared HTML Partials (Header + Footer)
 * Injects the common header and footer into every page.
 */

const HEADER_TRANSPARENT = `
<header class="site-header transparent" id="site-header" data-theme="dark">
  <div class="container">
    <nav class="nav-inner" role="navigation" aria-label="Main navigation">
      <a href="/index.html" class="nav-logo" aria-label="DineHub Home">
        <div class="nav-logo__mark" aria-hidden="true">D</div>
        <span class="nav-logo__text">Dine<span class="accent">Hub</span></span>
      </a>

      <ul class="nav-links" role="list">
        <li><a href="/index.html" class="nav-link">Home</a></li>
        <li><a href="/restaurants.html" class="nav-link">Restaurants</a></li>
        <li><a href="/reservations.html" class="nav-link">Reserve</a></li>
        <li><a href="/offers.html" class="nav-link">Offers</a></li>
        <li><a href="/blog.html" class="nav-link">Stories</a></li>
        <li><a href="/about.html" class="nav-link">About</a></li>
      </ul>

      <div class="nav-actions">
        <a href="/cart.html" class="nav-cart-btn" aria-label="Shopping cart" id="nav-cart-btn">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>
          <span class="nav-cart-count" style="display:none" aria-label="items in cart">0</span>
        </a>
        <a href="/login.html" class="btn btn-ghost btn-sm" data-auth="guest">Sign in</a>
        <a href="/register.html" class="btn btn-primary btn-sm" data-auth="guest">Get Started</a>
        <a href="/dashboard-customer.html" class="btn btn-ghost btn-sm" data-auth="user" style="display:none">
          <span data-auth-name>Account</span>
        </a>
        <button class="nav-hamburger" id="nav-hamburger" aria-label="Toggle menu" aria-expanded="false">
          <span></span><span></span><span></span>
        </button>
      </div>
    </nav>
  </div>
</header>

<nav class="mobile-nav" id="mobile-nav" role="navigation" aria-label="Mobile navigation">
  <ul class="mobile-nav__links" role="list">
    <li><a href="/index.html" class="mobile-nav__link">🏠 Home</a></li>
    <li><a href="/restaurants.html" class="mobile-nav__link">🍽️ Restaurants</a></li>
    <li><a href="/reservations.html" class="mobile-nav__link">📅 Reserve a Table</a></li>
    <li><a href="/offers.html" class="mobile-nav__link">🏷️ Offers & Deals</a></li>
    <li><a href="/blog.html" class="mobile-nav__link">📖 Food Stories</a></li>
    <li><a href="/about.html" class="mobile-nav__link">💡 About DineHub</a></li>
    <li><a href="/contact.html" class="mobile-nav__link">✉️ Contact</a></li>
  </ul>
  <div style="display:flex;flex-direction:column;gap:12px">
    <a href="/login.html" class="btn btn-outline" data-auth="guest">Sign in</a>
    <a href="/register.html" class="btn btn-primary" data-auth="guest">Get Started Free</a>
  </div>
</nav>`;

const HEADER_LIGHT = HEADER_TRANSPARENT
  .replace('transparent" id="site-header" data-theme="dark"', 'light-header" id="site-header"');

const FOOTER = `
<footer class="site-footer" role="contentinfo">
  <div class="container">
    <div class="footer-main">
      <div class="footer-brand">
        <div class="footer-brand__logo">
          <div class="nav-logo__mark" style="width:36px;height:36px;font-size:18px" aria-hidden="true">D</div>
          <span style="font-family:var(--font-display);font-size:var(--text-xl);font-weight:700;color:#fff">
            Dine<span style="color:var(--color-primary-400)">Hub</span>
          </span>
        </div>
        <p class="footer-brand__tagline">
          Discover the best restaurants in your city. Order online, reserve a table, or explore new cuisines — all in one place.
        </p>
        <div class="footer-social">
          <a href="#" class="footer-social-link" aria-label="Instagram">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
          </a>
          <a href="#" class="footer-social-link" aria-label="Twitter/X">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
          </a>
          <a href="#" class="footer-social-link" aria-label="Facebook">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
          </a>
          <a href="#" class="footer-social-link" aria-label="LinkedIn">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
          </a>
        </div>
        <div class="footer-apps">
          <a href="#" class="app-badge">
            <span class="app-badge__icon">🍎</span>
            <div>
              <div class="app-badge__text-sm">Download on the</div>
              <div class="app-badge__text-lg">App Store</div>
            </div>
          </a>
          <a href="#" class="app-badge">
            <span class="app-badge__icon">▶</span>
            <div>
              <div class="app-badge__text-sm">Get it on</div>
              <div class="app-badge__text-lg">Google Play</div>
            </div>
          </a>
        </div>
      </div>

      <div class="footer-col">
        <div class="footer-col__title">Discover</div>
        <ul class="footer-nav" role="list">
          <li><a href="/restaurants.html" class="footer-nav-link">Browse Restaurants</a></li>
          <li><a href="/restaurants.html?cuisine=indian" class="footer-nav-link">Indian Cuisine</a></li>
          <li><a href="/restaurants.html?cuisine=chinese" class="footer-nav-link">Chinese Cuisine</a></li>
          <li><a href="/restaurants.html?cuisine=italian" class="footer-nav-link">Italian Cuisine</a></li>
          <li><a href="/offers.html" class="footer-nav-link">Today's Offers</a></li>
          <li><a href="/reservations.html" class="footer-nav-link">Reserve a Table</a></li>
        </ul>
      </div>

      <div class="footer-col">
        <div class="footer-col__title">DineHub</div>
        <ul class="footer-nav" role="list">
          <li><a href="/about.html" class="footer-nav-link">About Us</a></li>
          <li><a href="/blog.html" class="footer-nav-link">Food Stories</a></li>
          <li><a href="/contact.html" class="footer-nav-link">Contact</a></li>
          <li><a href="/restaurant-partner.html" class="footer-nav-link">Partner With Us</a></li>
          <li><a href="#" class="footer-nav-link">Careers</a></li>
          <li><a href="#" class="footer-nav-link">Press Kit</a></li>
        </ul>
      </div>

      <div class="footer-col">
        <div class="footer-col__title">Support</div>
        <ul class="footer-nav" role="list">
          <li><a href="#" class="footer-nav-link">Help Centre</a></li>
          <li><a href="#" class="footer-nav-link">Track Your Order</a></li>
          <li><a href="#" class="footer-nav-link">Refund Policy</a></li>
          <li><a href="#" class="footer-nav-link">Restaurant FAQ</a></li>
          <li><a href="/contact.html" class="footer-nav-link">Report an Issue</a></li>
        </ul>
      </div>
    </div>

    <div class="footer-bottom">
      <p class="footer-bottom__copy">© 2026 DineHub Technologies Pvt. Ltd. All rights reserved.</p>
      <div class="footer-bottom__links">
        <a href="#" class="footer-bottom__link">Privacy Policy</a>
        <a href="#" class="footer-bottom__link">Terms of Service</a>
        <a href="#" class="footer-bottom__link">Cookie Settings</a>
      </div>
    </div>
  </div>
</footer>`;

export { HEADER_TRANSPARENT, HEADER_LIGHT, FOOTER };
