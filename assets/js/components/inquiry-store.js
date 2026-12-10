/* ============================================================
 چوب‌آرا | State سراسری «لیست استعلام» (inquiry-store.js)
 ids() فهرست شناسه‌ها و items() محصولات همراه quantity را می‌دهد؛
 count() مجموع ورق‌هاست. شناسه‌های نسخه قدیمی با تعداد ۱ خوانده می‌شوند.
 ============================================================ */

(function () {
  'use strict';

  var STORAGE_KEY = 'choobara-inquiry';

  function catalog() {
    var data = window.CHOOBARA_DATA;
    if (!data) return [];
    return (data.products || []).concat(data.inquiryProducts || []);
  }

  function findProduct(id) {
    var list = catalog();
    for (var i = 0; i < list.length; i++) {
      if (list[i].id === id) return list[i];
    }
    return null;
  }

  function emptyQuantities() {
    return Object.create(null);
  }

  function normalize(parsed) {
    var quantities = emptyQuantities();

    if (Array.isArray(parsed)) {
      parsed.forEach(function (id) {
        if (typeof id === 'string' && findProduct(id)) quantities[id] = 1;
      });
      return quantities;
    }

    if (!parsed || typeof parsed !== 'object') return quantities;

    Object.keys(parsed).forEach(function (id) {
      var quantity = parsed[id];
      if (findProduct(id) && Number.isInteger(quantity) && quantity > 0) {
        quantities[id] = quantity;
      }
    });
    return quantities;
  }

  function read() {
    var raw;
    try {
      raw = window.localStorage.getItem(STORAGE_KEY);
    } catch (error) {
      console.warn('Could not read the inquiry list from local storage.', error);
      return emptyQuantities();
    }

    if (!raw) return emptyQuantities();

    try {
      return normalize(JSON.parse(raw));
    } catch (error) {
      console.warn('Could not parse the saved inquiry list.', error);
      return emptyQuantities();
    }
  }

  var currentQuantities = read();

  function ids() {
    return Object.keys(currentQuantities);
  }

  function count() {
    return ids().reduce(function (total, id) {
      return total + currentQuantities[id];
    }, 0);
  }

  function emit() {
    document.dispatchEvent(
      new CustomEvent('inquiry:change', {
        detail: { ids: ids(), count: count() }
      })
    );
  }

  function write(quantities) {
    currentQuantities = normalize(quantities);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(currentQuantities));
    } catch (error) {
      console.warn('Could not save the inquiry list to local storage.', error);
    }
    emit();
  }

  window.ChoobaraInquiry = {
    ids: ids,

    items: function () {
      return ids()
        .map(function (id) {
          var product = findProduct(id);
          return product ? Object.assign({}, product, { quantity: currentQuantities[id] }) : null;
        })
        .filter(function (product) {
          return product !== null;
        });
    },

    count: count,

    has: function (id) {
      return Boolean(currentQuantities[id]);
    },

    quantity: function (id) {
      return currentQuantities[id] || 0;
    },

    add: function (id, quantity) {
      if (!findProduct(id)) return;
      var amount = quantity === undefined ? 1 : quantity;
      if (!Number.isInteger(amount) || amount < 1) {
        console.error('Invalid inquiry quantity: ' + amount);
        return;
      }
      var quantities = Object.assign(emptyQuantities(), currentQuantities);
      quantities[id] = (quantities[id] || 0) + amount;
      write(quantities);
    },

    decrement: function (id) {
      if (!currentQuantities[id]) return;
      var quantities = Object.assign(emptyQuantities(), currentQuantities);
      quantities[id] -= 1;
      if (quantities[id] === 0) delete quantities[id];
      write(quantities);
    },

    remove: function (id) {
      if (!this.has(id)) return;
      var quantities = Object.assign(emptyQuantities(), currentQuantities);
      delete quantities[id];
      write(quantities);
    },

    toggle: function (id) {
      if (this.has(id)) this.remove(id);
      else this.add(id);
    },

    clear: function () {
      write(emptyQuantities());
    },

    refresh: function () {
      write(currentQuantities);
    }
  };
})();
