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

  function toFa(value) {
    return window.ChoobaraToFa ? window.ChoobaraToFa(value) : String(value);
  }

  function badge(status, inline) {
    var data = (window.CHOOBARA_DATA && window.CHOOBARA_DATA.status) || {};
    var item = data[status] || data.available;
    return (
      '<span class="pcard__status pcard__status--' + item.tone +
      (inline ? ' pcard__status--inline' : '') + '">' +
      '<span class="pcard__status-long">' + item.label + '</span>' +
      '<span class="pcard__status-short">' + (item.short || item.label) + '</span>' +
      '</span>'
    );
  }

  function action(product, quantityControls) {
    if (product.status === 'unavailable') {
      return (
        '<button class="pcard__add" type="button" disabled aria-disabled="true">' +
        'ناموجود' +
        '</button>'
      );
    }
    if (quantityControls) {
      return (
        '<div class="pcard__quantity-control" data-inquiry-quantity-control="' + product.id + '">' +
        '<button class="pcard__add pcard__add--quantity" type="button" data-add-to-inquiry="' +
        product.id + '" data-inquiry-quantity-action aria-label="افزودن یک ورق ' + product.title +
        ' به لیست استعلام">' +
        PLUS_ICON +
        '<span class="pcard__add-label pcard__add-label--short">استعلام</span></button>' +
        '<div class="pcard__stepper" data-inquiry-stepper hidden>' +
        '<button type="button" data-inquiry-decrement="' + product.id +
        '" aria-label="کاهش تعداد ' + product.title + '"><span aria-hidden="true">−</span></button>' +
        '<span class="pcard__quantity-value num" data-inquiry-quantity-value aria-live="polite">۱</span>' +
        '<button type="button" data-inquiry-increment="' + product.id +
        '" aria-label="افزایش تعداد ' + product.title + '"><span aria-hidden="true">+</span></button>' +
        '</div></div>'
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

  /* کارت نمونه متریال ویترین خانه: قاب کرم، تصویر مربع، نشان وضعیت،
     نشان ضخامت تیره و دکمه تمام‌عرض استعلام. منطق تعداد همان است. */
  function swatch(product, opts) {
    var heading = opts.heading || 'h3';
    var disabled = product.status === 'unavailable';
    var detailsHref = opts.detailsHref || (
      window.ChoobaraUrl
        ? window.ChoobaraUrl('/pages/product-detail/?id=' + encodeURIComponent(product.id))
        : ''
    );

    return (
      '<article class="pcard pcard--swatch' +
      (disabled ? ' pcard--disabled' : '') +
      '" id="' +
      product.id +
      '" data-status="' +
      product.status +
      '">' +
      (detailsHref
        ? '<a class="pcard__detail-link" href="' + detailsHref + '" aria-label="مشاهده جزئیات ' +
          product.title + '"></a>'
        : '') +
      '<div class="pcard__frame">' +
      '<div class="pcard__media">' +
      '<img src="' +
      product.image +
      '" alt="' +
      product.alt +
      '" width="1184" height="880" loading="lazy" decoding="async">' +
      badge(product.status) +
      '<span class="pcard__thickness num">' +
      toFa(product.thickness) +
      ' میل</span>' +
      '</div>' +
      '</div>' +
      '<div class="pcard__body">' +
      '<div class="pcard__meta">' +
      '<span class="pcard__brand">' +
      product.brand +
      '</span>' +
      '<span class="pcard__spec num">' +
      product.size +
      '</span>' +
      '</div>' +
      '<' +
      heading +
      ' class="pcard__title">' +
      product.title +
      '</' +
      heading +
      '>' +
      action(product, false) +
      '</div>' +
      '</article>'
    );
  }

  /* حالت فشرده برای موبایل: توضیحات کوتاه‌تر، بدون ردیف برند */
  function render(product, options) {
    var opts = options || {};
    if (opts.swatch === true) return swatch(product, opts);
    var compact = opts.compact === true;
    var catalog = opts.catalog === true;
    var heading = opts.heading || 'h3';
    var disabled = product.status === 'unavailable';
    var detailsHref = opts.detailsHref || (
      window.ChoobaraUrl
        ? window.ChoobaraUrl('/pages/product-detail/?id=' + encodeURIComponent(product.id))
        : ''
    );

    return (
      '<article class="pcard' +
      (catalog ? ' pcard--catalog' : '') +
      (disabled ? ' pcard--disabled' : '') +
      '" id="' +
      product.id +
      '" data-status="' +
      product.status +
      '">' +
      (detailsHref
        ? '<a class="pcard__detail-link" href="' + detailsHref + '" aria-label="مشاهده جزئیات ' +
          product.title + '"></a>'
        : '') +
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
          toFa(product.thickness) +
          ' میل<span class="pcard__size"> · ' +
          product.size +
          '</span></span>' +
          (catalog ? badge(product.status, true) : '') +
          '</div>') +
      '<' +
      heading +
      ' class="pcard__title">' +
      product.title +
      '</' +
      heading +
      '>' +
      (catalog
        ? '<p class="pcard__catalog-info num"><span>' + product.size +
          '</span><span aria-hidden="true">·</span><span>' + product.delivery + '</span></p>'
        : '') +
      (compact ? '' : '<p class="pcard__desc">' + product.desc + '</p>') +
      '<div class="pcard__foot">' +
      '<span class="pcard__delivery">' +
      product.delivery +
      '</span>' +
      (catalog ? '<span class="pcard__daily">استعلام روز</span>' : '') +
      action(product, catalog) +
      '</div>' +
      '</div>' +
      '</article>'
    );
  }

  window.ChoobaraComponents = window.ChoobaraComponents || {};
  window.ChoobaraComponents['product-card'] = { render: render };
})();
