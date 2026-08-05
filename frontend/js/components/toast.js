/**
 * DineHub — Toast Notification System
 */

let container;

function getContainer() {
  if (!container) {
    container = document.createElement('div');
    container.className = 'toast-container';
    document.body.appendChild(container);
  }
  return container;
}

const icons = {
  success: '✓',
  error:   '✕',
  warning: '⚠',
  info:    'ℹ',
  default: '🔔',
};

export function showToast(message, type = 'default', duration = 3500) {
  const c = getContainer();

  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.innerHTML = `
    <span class="toast__icon">${icons[type] || icons.default}</span>
    <span class="toast__message">${message}</span>
    <button class="toast__close" aria-label="Dismiss">✕</button>
  `;

  c.appendChild(toast);

  const dismiss = () => {
    toast.classList.add('hiding');
    toast.addEventListener('animationend', () => toast.remove(), { once: true });
  };

  toast.querySelector('.toast__close').addEventListener('click', dismiss);
  setTimeout(dismiss, duration);
}

export function initToast() {
  // Make showToast globally accessible for non-module contexts
  window.DineHub = window.DineHub || {};
  window.DineHub.toast = showToast;
}
