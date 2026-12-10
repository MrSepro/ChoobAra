/* ============================================================
   چوب‌آرا | آماده‌سازی تم روشن/تاریک (theme-init.js)
   در <head> و پیش از CSS لود می‌شود تا صفحه با تم درست و بدون
   پرش رنگ باز شود. انتخاب کاربر در localStorage ذخیره می‌شود؛
   اگر انتخابی نباشد، تنظیم دستگاه (prefers-color-scheme) اولویت دارد.
   دکمه تغییر تم در site-header.js است و در main.js وصل می‌شود.
   ============================================================ */

(function () {
  'use strict';

  var KEY = 'choobara-theme';
  var root = document.documentElement;

  function stored() {
    try {
      return window.localStorage.getItem(KEY);
    } catch (error) {
      return null;
    }
  }

  function system() {
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches
      ? 'dark'
      : 'light';
  }

  function apply(theme) {
    root.setAttribute('data-theme', theme === 'dark' ? 'dark' : 'light');
  }

  var saved = stored();
  apply(saved === 'dark' || saved === 'light' ? saved : system());

  window.ChoobaraTheme = {
    key: KEY,
    current: function () {
      return root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
    },
    system: system,
    set: function (theme) {
      var next = theme === 'dark' ? 'dark' : 'light';
      apply(next);
      try {
        window.localStorage.setItem(KEY, next);
      } catch (error) {}
    },
    reset: function () {
      try {
        window.localStorage.removeItem(KEY);
      } catch (error) {}
      apply(system());
    }
  };

  /* تا وقتی کاربر خودش انتخابی نکرده، تم دستگاه دنبال می‌شود */
  if (window.matchMedia) {
    var query = window.matchMedia('(prefers-color-scheme: dark)');
    var onChange = function (event) {
      if (!stored()) apply(event.matches ? 'dark' : 'light');
    };
    if (query.addEventListener) query.addEventListener('change', onChange);
    else if (query.addListener) query.addListener(onChange);
  }
})();
