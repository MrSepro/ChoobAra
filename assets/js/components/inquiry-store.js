/* ============================================================
   چوب‌آرا | State سراسری «لیست استعلام» (inquiry-store.js)
   تنها منبع حقیقت لیست استعلام در کل سایت.
   همه‌ی صفحات، هدر، کارت‌ها و کشو فقط از همین API استفاده می‌کنند
   تا لیست بین همه صفحات همگام بماند (ذخیره در localStorage).

   API:
     ChoobaraInquiry.ids()        → شناسه‌های ذخیره‌شده
     ChoobaraInquiry.items()      → محصولات کامل از CHOOBARA_DATA
     ChoobaraInquiry.count()      → تعداد
     ChoobaraInquiry.has(id)
     ChoobaraInquiry.add(id) / remove(id) / toggle(id) / clear()
   رویداد: document → "inquiry:change" با detail: { ids, count }
   ============================================================ */

(function () {
  'use strict';

  var STORAGE_KEY = 'choobara-inquiry';

  function catalog() {
    var data = window.CHOOBARA_DATA;
    return (data && data.products) || [];
  }

  function findProduct(id) {
    var list = catalog();
    for (var i = 0; i < list.length; i++) {
      if (list[i].id === id) return list[i];
    }
    return null;
  }

  function read() {
    try {
      var raw = window.localStorage.getItem(STORAGE_KEY);
      var parsed = raw ? JSON.parse(raw) : [];
      if (!Array.isArray(parsed)) return [];
      return parsed.filter(function (id) {
        return typeof id === 'string' && findProduct(id);
      });
    } catch (error) {
      return [];
    }
  }

  var currentIds = read();

  function emit() {
    document.dispatchEvent(
      new CustomEvent('inquiry:change', {
        detail: { ids: currentIds.slice(), count: currentIds.length }
      })
    );
  }

  function write(ids) {
    currentIds = ids.filter(function (id, index) {
      return ids.indexOf(id) === index;
    });
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(currentIds));
    } catch (error) {
      /* حالت خصوصی مرورگر: لیست فقط در همین صفحه می‌ماند */
    }
    emit();
  }

  window.ChoobaraInquiry = {
    ids: function () {
      return currentIds.slice();
    },

    items: function () {
      return currentIds
        .map(findProduct)
        .filter(function (product) {
          return product !== null;
        });
    },

    count: function () {
      return currentIds.length;
    },

    has: function (id) {
      return currentIds.indexOf(id) !== -1;
    },

    add: function (id) {
      if (!findProduct(id) || this.has(id)) return;
      write(currentIds.concat(id));
    },

    remove: function (id) {
      if (!this.has(id)) return;
      write(
        currentIds.filter(function (item) {
          return item !== id;
        })
      );
    },

    toggle: function (id) {
      if (this.has(id)) this.remove(id);
      else this.add(id);
    },

    clear: function () {
      write([]);
    },

    refresh: function () {
      write(currentIds.slice());
    }
  };
})();
