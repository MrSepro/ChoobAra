/* ============================================================
   چوب‌آرا | کامپوننت هدر (site-header.js)
   نوار اصلی: لوگو، جستجوی زنده با نتایج، لیست استعلام
   نوار ناوبری: دکمه مگامنوی دسته‌بندی ورق‌ها + دسته‌های اصلی محصول
   ظاهر در assets/css/components/site-header.css است.
   منوی موبایل و کشوی استعلام در همین کامپوننت / inquiry-drawer.js.
   ============================================================ */

(function () {
  'use strict';

  /* ارقام فارسی؛ main.js دیرتر از این کامپوننت لود می‌شود. */
  function fa(value) {
    return String(value).replace(/[0-9]/g, function (digit) {
      return '۰۱۲۳۴۵۶۷۸۹'[Number(digit)];
    });
  }

  function detailUrl(id) {
    return window.ChoobaraUrl('/pages/product-detail/?id=' + encodeURIComponent(id));
  }

  var ICON = {
    mdf:
      '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">' +
      '<path d="M4 7.5 12 3.5l8 4-8 4-8-4Z"/><path d="m4 12.2 8 4 8-4"/><path d="m4 16.8 8 4 8-4"/></svg>',
    gloss:
      '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">' +
      '<rect x="4" y="4" width="16" height="16" rx="4"/><path d="m8.5 14.5 6-6M12 15.5l3.5-3.5"/></svg>',
    fantoni:
      '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">' +
      '<rect x="4" y="4" width="16" height="16" rx="4"/><path d="M9 4v16M15 4v16M4 12h16"/></svg>',
    chipboard:
      '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">' +
      '<rect x="3.5" y="5" width="17" height="14" rx="3.5"/><path d="M8 9.5h1.5M14 10h1.5M8.5 14H10M14.5 14.5H16M11.5 12h1"/></svg>',
    plywood:
      '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">' +
      '<rect x="4" y="5.5" width="16" height="13" rx="3"/><path d="M4 10h16M4 14h16M10 5.5V10M14 10v4M10 14v4.5"/></svg>',
    pvc:
      '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">' +
      '<path d="m12 3.5 5 6.7c1.4 2 .7 5-1.5 6.5-2.1 1.4-4.9 1.4-7 0-2.2-1.5-2.9-4.5-1.5-6.5l5-6.7Z"/><path d="M5 20.5h14"/></svg>',
    estimate:
      '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">' +
      '<rect x="5" y="3.5" width="14" height="17" rx="3"/><path d="M9 9h6M9 13h6M9 17h3.5"/></svg>',
    dimensions:
      '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">' +
      '<path d="M5 7h14M5 17h14M12 7v10"/><path d="m9.5 9.5 2.5-2.5 2.5 2.5m-5 5L12 17l2.5-2.5"/></svg>',
    warehouse:
      '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">' +
      '<rect x="3" y="7" width="11" height="9" rx="2"/><path d="M14 10h4l3 3v3h-7"/><circle cx="7.5" cy="17.5" r="1.5"/><circle cx="17.5" cy="17.5" r="1.5"/></svg>',
    check:
      '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">' +
      '<circle cx="12" cy="12" r="8.5"/><path d="m8.5 12.2 2.5 2.5 4.8-4.9"/></svg>',
    pin:
      '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">' +
      '<path d="M12 21s7-5.6 7-11a7 7 0 1 0-14 0c0 5.4 7 11 7 11Z"/><circle cx="12" cy="10" r="2.5"/></svg>',
    clock:
      '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">' +
      '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/></svg>',
    phone:
      '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">' +
      '<path d="M5.5 4.5H9l2 4.5-2.5 1.5c1.1 2.2 2.8 3.9 5 5l1.5-2.5 4.5 2v3.5c0 .8-.7 1.5-1.5 1.5-7.7 0-14-6.3-14-14 0-.8.7-1.5 1.5-1.5Z"/></svg>',
    chat:
      '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">' +
      '<path d="M5 6.5C5 5.1 6.1 4 7.5 4h9C17.9 4 19 5.1 19 6.5v8c0 1.4-1.1 2.5-2.5 2.5H9l-4 3V6.5Z"/><path d="M9 9.5h6M9 12.5h4"/></svg>',
    search:
      '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">' +
      '<circle cx="11" cy="11" r="6"/><path d="m20 20-4.2-4.2"/></svg>',
    menu:
      '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">' +
      '<path d="M4.5 7.5h15M4.5 12h15M4.5 16.5h15"/></svg>',
    chevron:
      '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">' +
      '<path d="m9 6 6 6-6 6"/></svg>',
    close:
      '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">' +
      '<path d="M5 5l14 14M19 5 5 19"/></svg>',
    filter:
      '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">' +
      '<path d="M4 6h16M7 12h10M10 18h4"/></svg>',
    sun:
      '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">' +
      '<circle cx="12" cy="12" r="4"/><path d="M12 3v2m0 14v2M3 12h2m14 0h2M5.6 5.6 7 7m10 10 1.4 1.4m0-12.8L17 7M7 17l-1.4 1.4"/></svg>',
    moon:
      '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">' +
      '<path d="M20.5 14.8A8.8 8.8 0 0 1 9.2 3.5a8.8 8.8 0 1 0 11.3 11.3Z"/></svg>'
  };

  function categories() {
    var data = window.CHOOBARA_DATA;
    var list = (data && data.categories) || [];
    var products = (data && data.products) || [];

    /* زیرآیتم‌های هر گروه از همان فهرست محصولات ساخته می‌شود */
    return list.map(function (cat) {
      var items = products.filter(function (product) {
        return product.group === cat.id;
      });
      return {
        id: cat.id,
        title: cat.title,
        note: cat.note,
        count: items.length,
        items: items
      };
    });
  }

  function brand() {
    return (
      '<a class="brand" href="' + window.ChoobaraUrl('/') + '">' +
      '<img class="brand__logo" src="' + window.ChoobaraUrl('/assets/img/choobara-logo.png') + '" alt="چوب‌آرا — تأمین ورق و متریال چوبی" width="1600" height="540">' +
      '</a>'
    );
  }

  function searchForm(variant) {
    var id = variant === 'mobile' ? 'search-mobile' : 'search-desktop';
    var resultsId = 'search-results-' + variant;
    return (
      '<form class="search search--' +
      variant +
      '" action="' + window.ChoobaraUrl('/pages/products/') + '" method="get" role="search" data-search-form>' +
      '<label class="visually-hidden" for="' +
      id +
      '">جستجو در محصولات چوب‌آرا</label>' +
      '<input class="search__input" id="' +
      id +
      '" type="search" name="q" placeholder="جستجو: MDF خام، هایگلاس، فانتونی…" autocomplete="off" aria-expanded="false" aria-controls="' +
      resultsId +
      '">' +
      '<button class="search__submit" type="submit" aria-label="جستجو">' +
      ICON.search +
      '</button>' +
      '<div class="search__results" id="' +
      resultsId +
      '" data-search-results role="region" aria-label="نتایج جستجو" hidden></div>' +
      '</form>'
    );
  }

  function themeToggle() {
    return (
      '<button class="icon-btn theme-toggle" type="button" data-theme-toggle aria-pressed="false" aria-label="تغییر به حالت تاریک" title="تغییر حالت روشن و تاریک">' +
      '<span class="theme-toggle__icon theme-toggle__icon--sun" aria-hidden="true">' + ICON.sun + '</span>' +
      '<span class="theme-toggle__icon theme-toggle__icon--moon" aria-hidden="true">' + ICON.moon + '</span>' +
      '</button>'
    );
  }

  function inquiryTrigger(variant) {
    return (
      '<button class="inquiry-trigger inquiry-trigger--' +
      variant +
      '" type="button" data-inquiry-open aria-label="لیست استعلام من" aria-haspopup="dialog">' +
      ICON.estimate +
      '<span class="inquiry-trigger__label inquiry-trigger__label--full">لیست استعلام من</span>' +
      '<span class="inquiry-trigger__label inquiry-trigger__label--short">استعلام</span>' +
      '<span class="inquiry-trigger__count num" data-inquiry-count>۰</span>' +
      '</button>'
    );
  }

  /* مگامنوی دسته‌بندی: هر گروه یک ستون با زیرآیتم‌های همان گروه */
  function megaMenu() {
    var cats = categories();
    var total = cats.reduce(function (sum, cat) {
      return sum + cat.count;
    }, 0);

    var columns = cats
      .map(function (cat) {
        var items = cat.items
          .map(function (product) {
            return (
              '<li><a class="megamenu__item" href="' + detailUrl(product.id) + '">' +
              '<span class="megamenu__item-title">' + product.title + '</span>' +
              '<span class="megamenu__item-meta">' + product.brand + ' · ' + fa(product.thickness) + ' میل</span>' +
              '</a></li>'
            );
          })
          .join('');

        return (
          '<section class="megamenu__col">' +
          '<a class="megamenu__cat" data-group="' + cat.id + '" href="' +
          window.ChoobaraUrl('/pages/products/?group=' + cat.id) +
          '">' +
          '<span class="megamenu__icon" aria-hidden="true">' + ICON[cat.id] + '</span>' +
          '<span class="megamenu__cat-copy"><span class="megamenu__cat-title">' + cat.title + '</span>' +
          '<span class="megamenu__cat-note">' + cat.note + '</span></span>' +
          '<span class="megamenu__badge num">' + fa(cat.count) + '</span>' +
          '</a>' +
          '<ul class="megamenu__list">' + items + '</ul>' +
          '<a class="megamenu__more" href="' +
          window.ChoobaraUrl('/pages/products/?group=' + cat.id) +
          '">همه محصولات این گروه ' + ICON.chevron + '</a>' +
          '</section>'
        );
      })
      .join('');

    return (
      '<div class="megamenu" data-cat-menu hidden>' +
      '<div class="megamenu__head">' +
      '<p class="megamenu__heading">دسته‌بندی ورق‌ها<span class="megamenu__sub">' +
      fa(cats.length) + ' گروه · ' + fa(total) + ' محصول</span></p>' +
      '<a class="link-arrow megamenu__all" href="' + window.ChoobaraUrl('/pages/products/') + '">همه ورق‌ها ' +
      ICON.chevron +
      '</a>' +
      '</div>' +
      '<div class="megamenu__grid">' + columns + '</div>' +
      '<div class="megamenu__foot">' +
      '<span>استعلام قیمت روز و موجودی انبار خاوران</span>' +
      '<div class="megamenu__foot-actions">' +
      '<a class="btn btn--soft btn--sm" href="' + window.ChoobaraUrl('/pages/contact/') + '">تماس با کارشناس</a>' +
      '<a class="btn btn--primary btn--sm" href="' + window.ChoobaraUrl('/pages/contact/') + '">ثبت استعلام</a>' +
      '</div>' +
      '</div>' +
      '</div>'
    );
  }

  /* نوار ناوبری: دسته‌های اصلی محصول به‌جای لینک‌های عمومی */
  function navLinks(pathname) {
    var onCatalog = pathname.indexOf('/pages/products/') !== -1;
    var params = new URLSearchParams(window.location.search);
    var activeGroup = onCatalog ? params.get('group') : null;

    return categories()
      .map(function (cat) {
        var current = activeGroup === cat.id ? ' aria-current="page"' : '';
        return (
          '<li><a class="navlink" data-group="' + cat.id + '" href="' +
          window.ChoobaraUrl('/pages/products/?group=' + cat.id) +
          '"' + current + '>' + cat.title + '</a></li>'
        );
      })
      .join('');
  }

  function drawerContactHtml() {
    var contact = window.CHOOBARA_CONTACT || {};
    var api = window.ChoobaraContact || null;
    var telHref = api ? api.telHref() : '';
    var pendingPhone = (api && api.pendingPhoneText) || 'شماره تماس ثبت نشده است';
    var line = [contact.addressShort || 'تهران، خاوران', contact.hours || 'شنبه تا پنجشنبه، ۸ تا ۱۸'].join(' · ');
    var phone = telHref
      ? '<p class="drawer__contact-phone num" dir="ltr">' + contact.phone + '</p>'
      : '<p class="drawer__contact-pending">' + pendingPhone + '</p>';
    var callBtn = telHref
      ? '<a class="btn btn--primary btn--block" href="' + telHref + '">تماس تلفنی</a>'
      : '';

    return (
      '<div class="drawer__contact">' +
      '<p class="drawer__contact-title">' + line + '</p>' +
      phone +
      '<div class="drawer__actions">' +
      callBtn +
      '<a class="btn ' + (telHref ? 'btn--secondary' : 'btn--primary') + ' btn--block" href="' + window.ChoobaraUrl('/pages/contact/') + '">ثبت استعلام</a>' +
      '</div>' +
      '</div>'
    );
  }

  function mobileDrawer(pathname) {
    var cats = categories()
      .map(function (cat) {
        return (
          '<a class="drawer__sublink" data-group="' + cat.id + '" href="' + window.ChoobaraUrl('/pages/products/?group=' + cat.id) + '">' +
          '<span class="drawer__category-icon" aria-hidden="true">' + ICON[cat.id] + '</span>' +
          '<span class="drawer__category-title">' + cat.title + '</span>' +
          '<span class="drawer__count num">' + cat.count + '</span>' +
          '</a>'
        );
      })
      .join('');

    return (
      '<div class="drawer-backdrop" data-nav-backdrop hidden></div>' +
      '<aside class="drawer" id="nav-drawer" data-nav-drawer role="dialog" aria-modal="true" aria-label="منوی کامل موبایل" hidden>' +
      '<nav class="drawer__nav" aria-label="منوی موبایل">' +
      '<ul>' +
      '<li><a class="drawer__link" href="' + window.ChoobaraUrl('/') + '">صفحه اصلی' + ICON.chevron + '</a></li>' +
      '<li>' +
      '<button class="drawer__link drawer__link--toggle" type="button" data-drawer-cat-toggle aria-expanded="false" aria-controls="drawer-cats">' +
      '<span>گروه‌های ورق</span>' + ICON.mdf +
      '</button>' +
      '<div class="drawer__panel" id="drawer-cats" aria-hidden="true" inert hidden>' +
      '<div class="drawer__panel-inner">' + cats + '</div>' +
      '</div>' +
      '</li>' +
      '<li><a class="drawer__link" href="' + window.ChoobaraUrl('/pages/products/') + '">کاتالوگ کامل محصولات' + ICON.chevron + '</a></li>' +
      '<li><a class="drawer__link" href="' + window.ChoobaraUrl('/pages/contact/') + '">تماس و استعلام' + ICON.chevron + '</a></li>' +
      '</ul>' +
      '</nav>' +
      drawerContactHtml() +
      '</aside>'
    );
  }

  function render() {
    var pathname = window.location.pathname;

    return (
      '<div class="header-accent" aria-hidden="true"></div>' +

      /* ---------- نوار اصلی ---------- */
      '<div class="header-main">' +
      '<div class="container header-main__inner">' +
      brand() +
      searchForm('desktop') +
      '<div class="header-main__actions">' +
      themeToggle() +
      inquiryTrigger('bar') +
      '<button class="icon-btn header-main__menu" type="button" data-nav-toggle aria-expanded="false" aria-controls="nav-drawer" aria-label="باز کردن منو">' +
      '<span class="header-main__menu-icon header-main__menu-icon--open" aria-hidden="true">' + ICON.menu + '</span>' +
      '<span class="header-main__menu-icon header-main__menu-icon--close" aria-hidden="true">' + ICON.close + '</span>' +
      '</button>' +
      '</div>' +
      '</div>' +
      '<div class="container header-main__mobile">' +
      searchForm('mobile') +
      '</div>' +
      '</div>' +

      /* ---------- نوار ناوبری ---------- */
      '<nav class="header-nav" aria-label="ناوبری اصلی">' +
      '<div class="container header-nav__inner">' +
      '<div class="catnav" data-catnav>' +
      '<button class="catnav__toggle" type="button" data-cat-toggle aria-expanded="false" aria-haspopup="true">' +
      ICON.mdf +
      '<span>دسته‌بندی ورق‌ها</span>' +
      ICON.chevron +
      '</button>' +
      megaMenu() +
      '</div>' +
      '<ul class="header-nav__links">' + navLinks(pathname) + '</ul>' +
      '</div>' +
      '</nav>' +

      /* ---------- نوار دسترسی سریع موبایل ---------- */
      '<div class="header-collapse header-collapse--quicknav">' +
      '<div class="header-collapse__inner">' +
      '<div class="quicknav">' +
      '<a class="quicknav__item" href="' + window.ChoobaraUrl('/pages/products/') + '">' + ICON.mdf + 'همه ورق‌ها</a>' +
      '</div>' +
      '</div>' +
      '</div>' +

      mobileDrawer(pathname)
    );
  }

  window.ChoobaraComponents = window.ChoobaraComponents || {};
  window.ChoobaraComponents['site-header'] = { render: render };
  window.ChoobaraIcons = ICON;
})();
