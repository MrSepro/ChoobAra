/* ============================================================
   چوب‌آرا | کشوی «لیست استعلام من» (inquiry-drawer.js)
   کشو خودش به body تزریق می‌شود تا همه صفحات بدون کد اضافه
   یک کشوی یکسان داشته باشند. داده از inquiry-store.js می‌آید.
   ظاهر در assets/css/components/inquiry-drawer.css است.
   ============================================================ */

(function () {
  'use strict';

  var toFa = window.ChoobaraToFa || function (value) {
    return String(value).replace(/[0-9]/g, function (digit) {
      return '۰۱۲۳۴۵۶۷۸۹'[Number(digit)];
    });
  };

  var ICON_CLOSE =
    '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">' +
    '<path d="M6 6l12 12M18 6 6 18"/></svg>';

  var ICON_TRASH =
    '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">' +
    '<path d="M5 7h14M9 7V5h6v2M7 7l1 12h8l1-12"/></svg>';

  var ICON_EMPTY =
    '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">' +
    '<rect x="5" y="3.5" width="14" height="17" rx="3"/><path d="M9 9h6M9 13h6M9 17h3.5"/></svg>';

  var closeTimer = null;

  function itemHtml(product) {
    var meta = [
      product.brand,
      toFa(product.thickness) + ' میل',
      product.finish,
      product.size,
      product.sku ? 'کد ' + product.sku : '',
      toFa(product.quantity) + ' ورق'
    ].filter(Boolean).join(' · ');

    return (
      '<li class="inquiry-item">' +
      '<img class="inquiry-item__thumb" src="' + product.image + '" alt="" width="1184" height="880" loading="lazy">' +
      '<div class="inquiry-item__body">' +
      '<p class="inquiry-item__title">' + product.title + '</p>' +
      '<p class="inquiry-item__meta num">' + meta + '</p>' +
      '</div>' +
      '<button class="inquiry-item__remove" type="button" data-inquiry-remove="' + product.id + '" ' +
      'aria-label="حذف ' + product.title + ' از لیست استعلام">' + ICON_TRASH + '</button>' +
      '</li>'
    );
  }

  function renderList() {
    var items = window.ChoobaraInquiry.items();
    var list = document.querySelector('[data-inquiry-list]');
    var total = document.querySelector('[data-inquiry-total]');
    var submit = document.querySelector('[data-inquiry-submit]');
    var clear = document.querySelector('[data-inquiry-clear]');

    if (!list) return;

    if (!items.length) {
      list.innerHTML =
        '<div class="inquiry-empty">' +
        '<span class="inquiry-empty__icon">' + ICON_EMPTY + '</span>' +
        '<p class="inquiry-empty__title">هنوز ورقی به لیست استعلام اضافه نکرده‌اید.</p>' +
        '<p class="inquiry-empty__text">از کاتالوگ محصولات، ورق‌های مورد نظر را انتخاب کنید تا اینجا جمع شوند.</p>' +
        '<a class="btn btn--secondary btn--sm" href="' + window.ChoobaraUrl('/pages/products/') + '">رفتن به کاتالوگ محصولات</a>' +
        '</div>';
    } else {
      list.innerHTML = '<ul class="inquiry-list">' + items.map(itemHtml).join('') + '</ul>';
    }

    var totalCount = window.ChoobaraInquiry.count();
    if (total) {
      total.textContent =
        totalCount === 0 ? '۰ ورق' : toFa(totalCount) + ' ورق';
    }

    if (submit) {
      var disabled = totalCount === 0;
      submit.setAttribute('aria-disabled', disabled ? 'true' : 'false');
      submit.classList.toggle('btn--disabled', disabled);
      if (disabled) submit.setAttribute('tabindex', '-1');
      else submit.removeAttribute('tabindex');
    }

    if (clear) clear.hidden = items.length === 0;
  }

  function syncCounts() {
    var count = window.ChoobaraInquiry.count();
    document.querySelectorAll('[data-inquiry-count]').forEach(function (el) {
      el.textContent = toFa(count);
    });
  }

  /* کشو از پایین هدر چسبان شروع می‌شود تا هدر همیشه در دسترس بماند */
  function applyHeaderOffset(drawer, backdrop) {
    var header = document.querySelector('.site-header');
    var top = header ? Math.round(header.getBoundingClientRect().bottom) : 0;
    drawer.style.top = top + 'px';
    backdrop.style.top = top + 'px';
  }

  function openDrawer() {
    var drawer = document.querySelector('[data-inquiry-drawer]');
    var backdrop = document.querySelector('[data-inquiry-backdrop]');
    if (!drawer) return;
    window.clearTimeout(closeTimer);
    closeTimer = null;
    renderList();
    backdrop.hidden = false;
    drawer.hidden = false;
    applyHeaderOffset(drawer, backdrop);
    document.documentElement.classList.add('is-locked');
    void drawer.offsetWidth;
    backdrop.classList.add('is-visible');
    drawer.classList.add('is-open');
    var close = drawer.querySelector('[data-inquiry-close]');
    if (close) close.focus();
  }

  function closeDrawer() {
    var drawer = document.querySelector('[data-inquiry-drawer]');
    var backdrop = document.querySelector('[data-inquiry-backdrop]');
    if (!drawer || drawer.hidden) return;
    drawer.classList.remove('is-open');
    backdrop.classList.remove('is-visible');
    document.documentElement.classList.remove('is-locked');
    var lastTrigger = document.querySelector('[data-inquiry-open]');
    if (lastTrigger) lastTrigger.focus();
    window.clearTimeout(closeTimer);
    closeTimer = window.setTimeout(function () {
      drawer.hidden = true;
      backdrop.hidden = true;
      closeTimer = null;
    }, 180);
  }

  function build() {
    if (document.querySelector('[data-inquiry-drawer]')) return;

    var markup =
      '<div class="inquiry-backdrop" data-inquiry-backdrop hidden></div>' +
      '<aside class="inquiry-drawer" data-inquiry-drawer role="dialog" aria-modal="true" aria-labelledby="inquiry-title" hidden>' +
      '<header class="inquiry-drawer__head">' +
      '<div>' +
      '<h2 class="inquiry-drawer__title" id="inquiry-title">لیست استعلام من</h2>' +
      '<p class="inquiry-drawer__note">تأیید قیمت روز و موجودی پیش از ثبت نهایی</p>' +
      '</div>' +
      '<button class="icon-btn" type="button" data-inquiry-close aria-label="بستن لیست استعلام">' + ICON_CLOSE + '</button>' +
      '</header>' +
      '<div class="inquiry-drawer__body" data-inquiry-list></div>' +
      '<footer class="inquiry-drawer__foot">' +
      '<div class="inquiry-drawer__total"><span>تعداد کل ورق انتخابی:</span> <b class="num" data-inquiry-total>۰ ورق</b></div>' +
      '<a class="btn btn--primary btn--block" data-inquiry-submit href="' + window.ChoobaraUrl('/pages/contact/') + '">ارسال لیست برای استعلام قیمت روز</a>' +
      '<p class="inquiry-drawer__hint">قیمت و موجودی پس از بررسی انبار خاوران اعلام می‌شود.</p>' +
      '<button class="inquiry-drawer__clear" type="button" data-inquiry-clear>پاک کردن لیست</button>' +
      '</footer>' +
      '</aside>';

    document.body.insertAdjacentHTML('beforeend', markup);

    var drawer = document.querySelector('[data-inquiry-drawer]');
    var backdrop = document.querySelector('[data-inquiry-backdrop]');

    drawer.addEventListener('click', function (event) {
      var remove = event.target.closest('[data-inquiry-remove]');
      if (remove) {
        window.ChoobaraInquiry.remove(remove.getAttribute('data-inquiry-remove'));
      }
      if (event.target.closest('[data-inquiry-close]')) closeDrawer();
      if (event.target.closest('[data-inquiry-clear]')) window.ChoobaraInquiry.clear();
    });

    backdrop.addEventListener('click', closeDrawer);

    document.addEventListener('click', function (event) {
      if (event.target.closest('[data-inquiry-open]')) {
        event.preventDefault();
        openDrawer();
      }
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') closeDrawer();
    });

    window.addEventListener('resize', function () {
      if (!drawer.hidden) applyHeaderOffset(drawer, backdrop);
    });

    document.addEventListener('inquiry:change', function () {
      syncCounts();
      renderList();
    });

    document.addEventListener('components:ready', function () {
      syncCounts();
    });

    renderList();
    syncCounts();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', build);
  } else {
    build();
  }
})();
