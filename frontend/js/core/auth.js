/**
 * DineHub — Auth State Manager
 */

export const AuthService = {
  _user: null,

  init() {
    const stored = localStorage.getItem('dh_user');
    if (stored) {
      try { this._user = JSON.parse(stored); } catch { this._clear(); }
    }
    this._updateUI();
  },

  get user() { return this._user; },
  get isLoggedIn() { return !!this._user; },
  get role() { return this._user?.role ?? null; },

  login(user, token) {
    this._user = user;
    localStorage.setItem('dh_user', JSON.stringify(user));
    localStorage.setItem('dh_token', token);
    this._updateUI();
    document.dispatchEvent(new CustomEvent('dinehub:login', { detail: user }));
  },

  logout() {
    this._clear();
    this._updateUI();
    document.dispatchEvent(new CustomEvent('dinehub:logout'));
    window.location.href = '/index.html';
  },

  _clear() {
    this._user = null;
    localStorage.removeItem('dh_user');
    localStorage.removeItem('dh_token');
  },

  _updateUI() {
    const loggedIn = this.isLoggedIn;
    document.querySelectorAll('[data-auth="guest"]').forEach(el => {
      el.style.display = loggedIn ? 'none' : '';
    });
    document.querySelectorAll('[data-auth="user"]').forEach(el => {
      el.style.display = loggedIn ? '' : 'none';
    });
    document.querySelectorAll('[data-auth-name]').forEach(el => {
      el.textContent = this._user?.name ?? '';
    });
  },

  requireAuth(redirectPath = '/login.html') {
    if (!this.isLoggedIn) {
      window.location.href = redirectPath;
      return false;
    }
    return true;
  },

  requireRole(requiredRole, redirectPath = '/index.html') {
    if (!this.isLoggedIn || this.role !== requiredRole) {
      window.location.href = redirectPath;
      return false;
    }
    return true;
  }
};
