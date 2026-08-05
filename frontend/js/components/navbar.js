/**
 * DineHub — Navbar Component
 * Handles scroll effects, mobile drawer, and active link highlighting.
 */

export function initNavbar() {
  const header = document.querySelector('.site-header');
  if (!header) return;

  const hamburger = header.querySelector('.nav-hamburger');
  const mobileNav = document.querySelector('.mobile-nav');
  const isTransparent = header.classList.contains('transparent');
  const isDarkTheme = header.dataset.theme === 'dark';

  // ── Scroll Effect ──
  const onScroll = () => {
    const scrolled = window.scrollY > 20;
    if (isTransparent) {
      header.classList.toggle('scrolled', scrolled && !isDarkTheme);
      header.classList.toggle('dark-scrolled', scrolled && isDarkTheme);
    }
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // ── Hamburger Toggle ──
  hamburger?.addEventListener('click', () => {
    const isOpen = hamburger.classList.toggle('open');
    mobileNav?.classList.toggle('open', isOpen);
    document.body.style.overflow = isOpen ? 'hidden' : '';
  });

  // ── Close mobile nav on link click ──
  mobileNav?.querySelectorAll('.mobile-nav__link').forEach(link => {
    link.addEventListener('click', () => {
      hamburger?.classList.remove('open');
      mobileNav.classList.remove('open');
      document.body.style.overflow = '';
    });
  });

  // ── Active link ──
  const currentPath = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-link, .mobile-nav__link').forEach(link => {
    const href = link.getAttribute('href');
    if (href && (href === currentPath || href.endsWith(currentPath))) {
      link.classList.add('active');
    }
  });

  // ── Cart count update ──
  updateCartCount();
  document.addEventListener('dinehub:cart-updated', updateCartCount);
}

function updateCartCount() {
  const cart = JSON.parse(localStorage.getItem('dh_cart') || '[]');
  const total = cart.reduce((sum, item) => sum + item.qty, 0);
  document.querySelectorAll('.nav-cart-count').forEach(el => {
    el.textContent = total;
    el.style.display = total > 0 ? 'flex' : 'none';
  });
}
