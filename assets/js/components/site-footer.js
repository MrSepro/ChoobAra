/* ============================================================
   چوب‌آرا | کامپوننت فوتر (site-footer.js)
   ساختار در همین فایل، ظاهر در site-footer.css.
   سال جاری را main.js داخل [data-year] می‌گذارد.
   ============================================================ */

(function () {
  'use strict';

  var ICON = {
    pin:
      '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">' +
      '<path d="M12 21s7-5.6 7-11a7 7 0 1 0-14 0c0 5.4 7 11 7 11Z"/><circle cx="12" cy="10" r="2.5"/></svg>',
    clock:
      '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">' +
      '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/></svg>',
    phone:
      '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">' +
      '<path d="M6 3.5h3l1.5 4-2 1.5a11 11 0 0 0 5 5l1.5-2 4 1.5v3a2 2 0 0 1-2.2 2A15.5 15.5 0 0 1 4 5.7 2 2 0 0 1 6 3.5Z"/></svg>'
  };

  function categoryLinks() {
    var data = window.CHOOBARA_DATA;
    var categories = (data && data.categories) || [];
    return categories
      .map(function (cat) {
        return (
          '<li><a class="footer__link" href="' + window.ChoobaraUrl('/pages/products/?group=' + cat.id) + '">' + cat.title + '</a></li>'
        );
      })
      .join('');
  }

  function render() {
    var contact = window.CHOOBARA_CONTACT || {};
    var api = window.ChoobaraContact || null;
    var telHref = api ? api.telHref() : '';
    var pendingPhone = (api && api.pendingPhoneText) || 'شماره تماس ثبت نشده است';
    var phoneItem = telHref
      ? '<li>' + ICON.phone + '<a class="footer__link num" href="' + telHref + '" dir="ltr">' + contact.phone + '</a></li>'
      : '<li>' + ICON.phone + '<span class="footer__pending">' + pendingPhone + '</span></li>';

    return (
      '<div class="container">' +
      '<div class="footer__grid">' +
      '<div class="footer__brand">' +
      '<span class="footer__logo-plate">' +
      '<img src="' + window.ChoobaraUrl('/assets/img/choobara-logo.png') + '" alt="چوب‌آرا" width="1600" height="540">' +
      '</span>' +
      '<p class="footer__about">چوب‌آرا؛ مرجع تخصصی تأمین ورق‌های MDF خام و ملامینه، هایگلاس، فانتونی، نئوپان، تخته چندلایی و PVC در خاوران تهران.</p>' +
      '</div>' +

      '<nav class="footer__col" aria-label="گروه‌های محصول">' +
      '<h2 class="footer__title">گروه‌های محصول</h2>' +
      '<ul class="footer__list">' + categoryLinks() +
      '<li><a class="footer__link" href="' + window.ChoobaraUrl('/pages/products/') + '">کاتالوگ کامل محصولات</a></li>' +
      '</ul>' +
      '</nav>' +

      '<div class="footer__col">' +
      '<h2 class="footer__title">انبار و ارتباط مستقیم</h2>' +
      '<ul class="footer__list footer__list--contact">' +
      '<li>' + ICON.pin + '<span>' + (contact.addressShort || 'تهران، خاوران') + '</span></li>' +
      '<li>' + ICON.clock + '<span>' + (contact.hours || 'شنبه تا پنجشنبه، ۸ تا ۱۸') + '</span></li>' +
      phoneItem +
      '</ul>' +
      '<a class="btn btn--secondary btn--sm footer__cta" href="' + window.ChoobaraUrl('/pages/contact/') + '">ثبت استعلام قیمت</a>' +
      '</div>' +
      '</div>' +
      '</div>' +

      '<div class="footer__strip">' +
      '<div class="container footer__bottom">' +
      '<p class="footer__copy">© <span data-year></span> چوب‌آرا — تمام حقوق محفوظ است.</p>' +
      '<p class="footer__tagline">چوب‌آرا · تأمین مطمئن متریال معماری و صنایع چوب</p>' +
      '</div>' +
      '</div>'
    );
  }

  window.ChoobaraComponents = window.ChoobaraComponents || {};
  window.ChoobaraComponents['site-footer'] = { render: render };
})();
