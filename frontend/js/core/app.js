/**
 * DineHub — Application Bootstrap
 * Initialises global services, scroll effects, and navigation.
 */

import { initNavbar } from '../components/navbar.js';
import { initScrollReveal } from '../components/scroll-reveal.js';
import { initToast } from '../components/toast.js';
import { AuthService } from './auth.js';

const App = {
  init() {
    this.bindGlobalEvents();
    initNavbar();
    initScrollReveal();
    initToast();
    AuthService.init();
    this.initScrollProgress();
    this.dispatchPageInit();
  },

  bindGlobalEvents() {
    // Prevent flash of unstyled content
    document.documentElement.classList.remove('no-js');

    // Smooth scroll for all anchor links
    document.addEventListener('click', (e) => {
      const anchor = e.target.closest('a[href^="#"]');
      if (!anchor) return;
      const target = document.querySelector(anchor.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  },

  initScrollProgress() {
    const bar = document.getElementById('scroll-progress');
    if (!bar) return;
    window.addEventListener('scroll', () => {
      const scrolled = window.scrollY;
      const total = document.documentElement.scrollHeight - window.innerHeight;
      bar.style.width = `${(scrolled / total) * 100}%`;
    }, { passive: true });
  },

  dispatchPageInit() {
    // Each page module listens for this
    document.dispatchEvent(new CustomEvent('dinehub:ready'));
  }
};

document.addEventListener('DOMContentLoaded', () => App.init());

export { App };
