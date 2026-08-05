/**
 * DineHub Shared Footer — auto-injects site footer into every page.
 * Add <script src="/js/footer.js" defer></script> before </body>
 */
(function () {
  if (document.querySelector('.site-footer')) return;

  const footerHTML = `
<footer class="site-footer" role="contentinfo">
  <div class="container">
    <div class="footer-main">

      <!-- Brand Column -->
      <div class="footer-brand">
        <div class="footer-brand__logo">
          <a href="/index.html" class="nav-logo" aria-label="DineHub home">
            <div class="nav-logo__mark" aria-hidden="true">D</div>
            <span class="nav-logo__text">Dine<span class="accent">Hub</span></span>
          </a>
        </div>
        <p class="footer-brand__tagline">Discover, book, and enjoy the best dining experiences in your city — from street eats to fine dining.</p>
        <div class="footer-social" role="list" aria-label="Social media">
          <a href="#" class="footer-social-link" role="listitem" aria-label="Twitter / X">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
          </a>
          <a href="#" class="footer-social-link" role="listitem" aria-label="Instagram">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
          </a>
          <a href="#" class="footer-social-link" role="listitem" aria-label="LinkedIn">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>
          </a>
        </div>
      </div>

      <!-- Discover -->
      <div>
        <div class="footer-col__title">Discover</div>
        <nav class="footer-nav" aria-label="Discover navigation">
          <a href="/restaurants.html" class="footer-nav-link">Browse Restaurants</a>
          <a href="/reservations.html" class="footer-nav-link">Reserve a Table</a>
          <a href="/offers.html" class="footer-nav-link">Deals &amp; Offers</a>
          <a href="/blog.html" class="footer-nav-link">Food Stories</a>
        </nav>
      </div>

      <!-- Company -->
      <div>
        <div class="footer-col__title">Company</div>
        <nav class="footer-nav" aria-label="Company navigation">
          <a href="/about.html" class="footer-nav-link">About Us</a>
          <a href="/contact.html" class="footer-nav-link">Contact</a>
          <a href="#" class="footer-nav-link">Careers</a>
          <a href="#" class="footer-nav-link">Press</a>
        </nav>
      </div>

      <!-- Partners -->
      <div>
        <div class="footer-col__title">For Partners</div>
        <nav class="footer-nav" aria-label="Partner navigation">
          <a href="/register.html?role=partner" class="footer-nav-link">List Your Restaurant</a>
          <a href="/dashboard-restaurant.html" class="footer-nav-link">Partner Dashboard</a>
          <a href="#" class="footer-nav-link">Partner Guidelines</a>
          <a href="#" class="footer-nav-link">Support Centre</a>
        </nav>
      </div>

    </div>

    <!-- Bottom Bar -->
    <div class="footer-bottom">
      <p class="footer-bottom__copy">
        &copy; ${new Date().getFullYear()} DineHub Technologies Pvt. Ltd. All rights reserved.
      </p>
      <div class="footer-bottom__links">
        <a href="#" class="footer-bottom__link">Privacy Policy</a>
        <a href="#" class="footer-bottom__link">Terms of Service</a>
        <a href="#" class="footer-bottom__link">Cookie Policy</a>
      </div>
    </div>
  </div>
</footer>`;

  document.body.insertAdjacentHTML('beforeend', footerHTML);
})();
