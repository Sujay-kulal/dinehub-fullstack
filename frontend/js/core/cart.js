/**
 * DineHub — Cart Service
 * Manages the shopping cart with localStorage persistence.
 */

export const CartService = {
  _cart: [],

  init() {
    this._cart = JSON.parse(localStorage.getItem('dh_cart') || '[]');
  },

  get items() { return this._cart; },
  get count() { return this._cart.reduce((s, i) => s + i.qty, 0); },
  get total() { return this._cart.reduce((s, i) => s + (i.price * i.qty), 0); },

  add(item) {
    const existing = this._cart.find(i => i.id === item.id);
    if (existing) {
      existing.qty += 1;
    } else {
      this._cart.push({ ...item, qty: 1 });
    }
    this._save();
  },

  remove(id) {
    this._cart = this._cart.filter(i => i.id !== id);
    this._save();
  },

  updateQty(id, qty) {
    const item = this._cart.find(i => i.id === id);
    if (item) {
      item.qty = Math.max(0, qty);
      if (item.qty === 0) this.remove(id);
    }
    this._save();
  },

  clear() {
    this._cart = [];
    this._save();
  },

  _save() {
    localStorage.setItem('dh_cart', JSON.stringify(this._cart));
    document.dispatchEvent(new CustomEvent('dinehub:cart-updated', { detail: this._cart }));
  }
};
