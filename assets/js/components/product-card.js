/* ============================================================
   چوب‌آرا | کامپوننت کارت محصول (product-card.js + product-card.css)
   یک تابع رندر خالص؛ صفحه‌ها داده می‌دهند و HTML می‌گیرند.
   سه وضعیت کارت: موجود / تأمین از همکار / ناموجود.
   ============================================================ */

(function () {
  'use strict';

  var PLUS_ICON =
    '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">' +
    '<path d="M12 5v14M5 12h14"/></svg>';

  function badge(status) {
    var data = (window.CHOOBARA_DATA && window.CHOOBARA_DATA.status) || {};
    var item = data[status] || data.available;
    return (
      '<span class="pcard__status pcard__status--' + item.tone + '">' +
      '<span class="pcard__status-long">' + item.label + '</span>' +
      '<span class="pcard__status-short">' + (item.short || item.label) + '</span>' +
      '</span>'
    );
  }

  function action(product) {
    if (product.status === 'unavailable') {
      return (
        '<button class="pcard__add" type="button" disabled aria-disabled="true">' +
        'ناموجود' +
        '</button>'
      );
    }
    return (
      '<button class="pcard__add" type="button" data-add-to-inquiry="' +
      product.id +
      '" aria-label="افزودن ' +
      product.title +
      ' به لیست استعلام">' +
      PLUS_ICON +
      '<span class="pcard__add-label">افزودن به استعلام</span>' +
      '<span class="pcard__add-label pcard__add-label--short">استعلام</span></button>'
    );
  }

  /* حالت فشرده برای موبایل: توضیحات کوتاه‌تر، بدون ردیف برند */
  function render(product, options) {
    var opts = options || {};
    var compact = opts.compact === true;
    var heading = opts.heading || 'h3';
    var disabled = product.status === 'unavailable';

    return (
      '<article class="pcard' +
      (disabled ? ' pcard--disabled' : '') +
      '" id="' +
      product.id +
      '" data-status="' +
      product.status +
      '">' +
      '<div class="pcard__media">' +
      '<img src="' +
      product.image +
      '" alt="' +
      product.alt +
      '" width="1184" height="880" loading="lazy" decoding="async">' +
      badge(product.status) +
      '</div>' +
      '<div class="pcard__body">' +
      (compact
        ? ''
        : '<div class="pcard__meta">' +
          '<span class="pcard__brand">' +
          product.brand +
          '</span>' +
          '<span class="pcard__spec num">' +
          product.thickness +
          ' میل<span class="pcard__size"> · ' +
          product.size +
          '</span></span>' +
          '</div>') +
      '<' +
      heading +
      ' class="pcard__title">' +
      product.title +
      '</' +
      heading +
      '>' +
      (compact ? '' : '<p class="pcard__desc">' + product.desc + '</p>') +
      '<div class="pcard__foot">' +
      '<span class="pcard__delivery">' +
      product.delivery +
      '</span>' +
      action(product) +
      '</div>' +
      '</div>' +
      '</article>'
    );
  }

  window.ChoobaraComponents = window.ChoobaraComponents || {};
  window.ChoobaraComponents['product-card'] = { render: render };
})();
