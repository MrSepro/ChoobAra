/* ============================================================
   چوب‌آرا | اسکریپت صفحه تماس
   فقط فرم «درخواست تماس» را وصل می‌کند: ارسال تازه، پیام موفقیت.
   ============================================================ */

(function () {
  'use strict';

  function initContactForm() {
    var form = document.getElementById('contact-callback-form');
    var success = document.getElementById('contact-form-success');
    if (!form || !success) return;
    if (form.dataset.bound === 'true') return;
    form.dataset.bound = 'true';

    form.addEventListener('submit', function (event) {
      event.preventDefault();
      success.hidden = false;
      form.reset();
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initContactForm);
  } else {
    initContactForm();
  }
})();
