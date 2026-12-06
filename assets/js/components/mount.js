/* ============================================================
   چوب‌آرا | تزریق کامپوننت‌ها (mount.js)
   هر عنصر با data-component در صفحه، محتوای کامپوننت هم‌نام را
   می‌گیرد. ظاهر کامپوننت‌ها با assets/css/components.css در
   <head> لینک شده است، پس این فایل کاری با CSS ندارد.
   بعد از تزریق، رویداد components:ready روی document فرستاده
   می‌شود تا رفتارها (مثل منوی موبایل) وصل شوند.
   ============================================================ */

(function () {
  'use strict';

  var registry = window.ChoobaraComponents || {};

  function mountAll() {
    var targets = document.querySelectorAll('[data-component]');
    var mounted = 0;

    targets.forEach(function (el) {
      var name = el.getAttribute('data-component');
      var component = registry[name];

      if (!component || typeof component.render !== 'function') {
        if (window.console && console.warn) {
          console.warn('کامپوننت ناشناخته: ' + name);
        }
        return;
      }

      el.innerHTML = component.render();
      mounted++;
    });

    if (mounted > 0) {
      document.dispatchEvent(new CustomEvent('components:ready'));
    }
  }

  mountAll();
})();
