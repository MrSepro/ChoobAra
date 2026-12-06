/* ============================================================
   چوب‌آرا | اسکریپت مشترک (main.js)
   این فایل در همه صفحات لود می‌شود.
   فقط رفتارهای عمومی سایت اینجا باشند (منو، فوتر، ابزارها).
   کد مخصوص هر صفحه فقط در js همان پوشه صفحه نوشته شود.

   توجه: هدر با JS تزریق می‌شود، پس رفتارها باید بعد از تزریق
   وصل شوند و دوباره‌وصل‌شدنشان مشکلی ایجاد نکند (bind-idempotent).
   ============================================================ */

/* باز و بسته کردن منو در موبایل */
function bindNavToggle() {
  var toggle = document.querySelector('[data-nav-toggle]');
  var nav = document.querySelector('[data-nav]');

  if (!toggle || !nav) return;
  if (toggle.dataset.bound === 'true') return;
  toggle.dataset.bound = 'true';

  toggle.addEventListener('click', function () {
    var isOpen = nav.classList.toggle('is-open');
    toggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
  });
}

/* درج سال جاری در فوتر */
function bindYear() {
  document.querySelectorAll('[data-year]').forEach(function (el) {
    el.textContent = String(new Date().getFullYear());
  });
}

function init() {
  bindNavToggle();
  bindYear();
}

document.addEventListener('DOMContentLoaded', init);
document.addEventListener('components:ready', init);
