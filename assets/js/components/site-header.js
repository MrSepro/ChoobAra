/* ============================================================
   چوب‌آرا | کامپوننت هدر سه‌لایه (site-header.js)
   لایه ۱: نوار اطلاع‌رسانی تیره (آدرس، ساعت کاری، تماس)
   لایه ۲: نوار اصلی سفید (لوگو، جستجو، لیست استعلام)
   لایه ۳: نوار ناوبری کرم (گروه‌ها، لینک‌های اصلی)
   ظاهر در assets/css/components/site-header.css است.
   منوی موبایل و کشوی استعلام در همین کامپوننت / inquiry-drawer.js.
   ============================================================ */

(function () {
  'use strict';

  /* منوی اصلی سایت — ترتیب همین آرایه، ترتیب نمایش است. */
  var NAV_LINKS = [
    { href: window.ChoobaraUrl('/pages/home/'), label: 'صفحه اصلی', match: ['/', '/pages/home/'] },
    { href: window.ChoobaraUrl('/pages/products/'), label: 'کاتالوگ محصولات', match: ['/pages/products/'] },
    { href: window.ChoobaraUrl('/pages/contact/'), label: 'تماس با ما', match: ['/pages/contact/'] }
  ];

  var ICON = {
    pin:
      '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">' +
      '<path d="M12 21s7-5.6 7-11a7 7 0 1 0-14 0c0 5.4 7 11 7 11Z"/><circle cx="12" cy="10" r="2.5"/></svg>',
    clock:
      '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">' +
      '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/></svg>',
    phone:
      '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">' +
      '<path d="M6 3.5h3l1.5 4-2 1.5a11 11 0 0 0 5 5l1.5-2 4 1.5v3a2 2 0 0 1-2.2 2A15.5 15.5 0 0 1 4 5.7 2 2 0 0 1 6 3.5Z"/></svg>',
    chat:
      '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">' +
      '<path d="M20.5 11.5a8 8 0 0 1-11.7 7.2L4 20l1.3-4.6A8 8 0 1 1 20.5 11.5Z"/></svg>',
    search:
      '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">' +
      '<circle cx="11" cy="11" r="6.5"/><path d="m16 16 4 4"/></svg>',
    grid:
      '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">' +
      '<rect x="4" y="4" width="7" height="7" rx="1.5"/><rect x="13" y="4" width="7" height="7" rx="1.5"/>' +
      '<rect x="4" y="13" width="7" height="7" rx="1.5"/><rect x="13" y="13" width="7" height="7" rx="1.5"/></svg>',
    list:
      '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">' +
      '<path d="M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01"/></svg>',
    menu:
      '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">' +
      '<path d="M3.5 6.5h17M3.5 12h17M3.5 17.5h11"/></svg>',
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
      '<circle cx="12" cy="12" r="4.5"/>' +
      '<path d="M12 2.5v2.5M12 19v2.5M2.5 12H5M19 12h2.5M5.3 5.3 7 7M17 17l1.7 1.7M18.7 5.3 17 7M7 17l-1.7 1.7"/></svg>',
    moon:
      '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">' +
      '<path d="M20.5 14.8A8.8 8.8 0 0 1 9.2 3.5a8.8 8.8 0 1 0 11.3 11.3Z"/></svg>'
  };

  function isCurrent(link, pathname) {
    var matches = link.match || [link.href];
    for (var i = 0; i < matches.length; i++) {
      var target = matches[i];
      if (target === '/') {
        if (pathname === '/') return true;
      } else if (pathname === target || pathname.indexOf(target) === 0) {
        return true;
      }
    }
    return false;
  }

  function categories() {
    var data = window.CHOOBARA_DATA;
    var list = (data && data.categories) || [];
    var products = (data && data.products) || [];

    /* تعداد محصولات هر گروه از همان داده‌ی مشترک محاسبه می‌شود */
    return list.map(function (cat) {
      var count = products.filter(function (product) {
        return product.group === cat.id;
      }).length;
      return { id: cat.id, title: cat.title, note: cat.note, count: count };
    });
  }

  function groupOptions() {
    return (
      '<option value="">همه ورق‌ها</option>' +
      categories()
        .map(function (cat) {
          return '<option value="' + cat.id + '">' + cat.title + '</option>';
        })
        .join('')
    );
  }

  function brand() {
    return (
      '<a class="brand" href="' + window.ChoobaraUrl('/pages/home/') + '">' +
      '<img class="brand__logo" src="' + window.ChoobaraUrl('/assets/img/choobara-logo.png') + '" alt="چوب‌آرا — تأمین ورق و متریال چوبی" width="1600" height="540">' +
      '</a>'
    );
  }

  function searchForm(variant) {
    var id = variant === 'mobile' ? 'search-mobile' : 'search-desktop';
    return (
      '<form class="search search--' +
      variant +
      '" action="' + window.ChoobaraUrl('/pages/products/') + '" method="get" role="search" data-search-form>' +
      (variant === 'desktop'
        ? '<label class="search__group">' +
          '<span class="visually-hidden">فیلتر گروه ورق</span>' +
          '<select class="search__select" name="group" aria-label="فیلتر گروه ورق">' +
          groupOptions() +
          '</select></label>'
        : '') +
      '<label class="visually-hidden" for="' +
      id +
      '">جستجو در محصولات چوب‌آرا</label>' +
      '<input class="search__input" id="' +
      id +
      '" type="search" name="q" placeholder="جستجو: MDF خام، هایگلاس، فانتونی…" autocomplete="off">' +
      '<button class="search__submit" type="submit" aria-label="جستجو">' +
      ICON.search +
      '</button>' +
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
      ICON.list +
      '<span class="inquiry-trigger__label">لیست استعلام من</span>' +
      '<span class="inquiry-trigger__count num" data-inquiry-count>۰</span>' +
      '</button>'
    );
  }

  function categoryMenu() {
    var items = categories()
      .map(function (cat) {
        return (
          '<li><a class="catmenu__link" href="' + window.ChoobaraUrl('/pages/products/?group=' +
          cat.id +
          '') + '">' +
          '<span class="catmenu__title">' +
          cat.title +
          '</span>' +
          '<span class="catmenu__note">' +
          cat.note +
          '</span>' +
          ICON.chevron +
          '</a></li>'
        );
      })
      .join('');

    return (
      '<div class="catmenu" data-cat-menu hidden>' +
      '<div class="catmenu__head">' +
      '<p class="catmenu__heading">گروه‌های محصول چوب‌آرا</p>' +
      '<a class="link-arrow catmenu__all" href="' + window.ChoobaraUrl('/pages/products/') + '">همه ورق‌ها ' +
      ICON.chevron +
      '</a>' +
      '</div>' +
      '<ul class="catmenu__list">' +
      items +
      '</ul>' +
      '<div class="catmenu__foot">' +
      '<span>استعلام قیمت روز و موجودی انبار خاوران</span>' +
      '<a class="btn btn--primary btn--sm" href="' + window.ChoobaraUrl('/pages/contact/') + '">ثبت استعلام</a>' +
      '</div>' +
      '</div>'
    );
  }

  function navLinks(pathname) {
    return NAV_LINKS.map(function (link) {
      var current = isCurrent(link, pathname) ? ' aria-current="page"' : '';
      return '<li><a class="navlink" href="' + link.href + '"' + current + '>' + link.label + '</a></li>';
    }).join('');
  }

  function mobileDrawer(pathname) {
    var cats = categories()
      .map(function (cat) {
        return (
          '<a class="drawer__sublink" href="' + window.ChoobaraUrl('/pages/products/?group=' + cat.id) + '">' +
          '<span>' + cat.title + '</span>' +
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
      '<li><a class="drawer__link" href="' + window.ChoobaraUrl('/pages/home/') + '">صفحه اصلی' + ICON.chevron + '</a></li>' +
      '<li>' +
      '<button class="drawer__link drawer__link--toggle" type="button" data-drawer-cat-toggle aria-expanded="false" aria-controls="drawer-cats">' +
      '<span>گروه‌های ورق</span>' + ICON.grid +
      '</button>' +
      '<div class="drawer__panel" id="drawer-cats" aria-hidden="true" inert hidden>' +
      '<div class="drawer__panel-inner">' + cats + '</div>' +
      '</div>' +
      '</li>' +
      '<li><a class="drawer__link" href="' + window.ChoobaraUrl('/pages/products/') + '">کاتالوگ کامل محصولات' + ICON.chevron + '</a></li>' +
      '<li><a class="drawer__link" href="' + window.ChoobaraUrl('/pages/contact/') + '">تماس و استعلام' + ICON.chevron + '</a></li>' +
      '</ul>' +
      '</nav>' +
      '<div class="drawer__contact">' +
      '<p class="drawer__contact-title">تهران، خاوران · شنبه تا پنجشنبه (۸ تا ۱۸)</p>' +
      '<p class="drawer__contact-phone num" dir="ltr">۰۲۱-۳۳۹۰۰۰۰۰</p>' +
      '<div class="drawer__actions">' +
      '<a class="btn btn--primary btn--block" href="tel:+982133900000">تماس تلفنی</a>' +
      '<a class="btn btn--secondary btn--block" href="' + window.ChoobaraUrl('/pages/contact/') + '">ثبت استعلام</a>' +
      '</div>' +
      '</div>' +
      '</aside>'
    );
  }

  function render() {
    var pathname = window.location.pathname;

    return (
      /* ---------- لایه ۱: نوار اطلاع‌رسانی ---------- */
      '<div class="header-collapse header-collapse--announce">' +
      '<div class="header-collapse__inner">' +
      '<div class="announce">' +
      '<div class="container announce__inner">' +
      '<p class="announce__location">' +
      ICON.pin +
      '<span>انبار و فروشگاه مرکزی: تهران، خاوران</span>' +
      '</p>' +
      '<div class="announce__meta">' +
      '<span class="announce__live"><i class="dot" aria-hidden="true"></i><span class="announce__live-text">قیمت‌های امروز به‌روز است</span></span>' +
      '<span class="announce__hours">' + ICON.clock + 'شنبه تا پنجشنبه، ۸ تا ۱۸</span>' +
      '<div class="announce__actions">' +
      '<a class="announce__icon-btn" href="https://wa.me/982133900000" target="_blank" rel="noopener" aria-label="ارتباط در واتساپ چوب‌آرا" title="واتساپ">' +
      ICON.chat +
      '</a>' +
      '<a class="announce__icon-btn" href="tel:+982133900000" aria-label="تماس تلفنی با ۰۲۱-۳۳۹۰۰۰۰۰" title="۰۲۱-۳۳۹۰۰۰۰۰">' +
      ICON.phone +
      '</a>' +
      '</div>' +
      '</div>' +
      '</div>' +
      '</div>' +
      '</div>' +
      '</div>' +
      '<div class="header-accent" aria-hidden="true"></div>' +

      /* ---------- لایه ۲: نوار اصلی ---------- */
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

      /* ---------- لایه ۳: نوار ناوبری ---------- */
      '<nav class="header-nav" aria-label="ناوبری اصلی">' +
      '<div class="container header-nav__inner">' +
      '<div class="catnav" data-catnav>' +
      '<button class="catnav__toggle" type="button" data-cat-toggle aria-expanded="false" aria-haspopup="true">' +
      ICON.grid +
      '<span>دسته‌بندی ورق‌ها</span>' +
      '</button>' +
      categoryMenu() +
      '</div>' +
      '<ul class="header-nav__links">' + navLinks(pathname) + '</ul>' +
      '<p class="header-nav__note">فروش عمده و خرده · ارسال تهران و حومه</p>' +
      '</div>' +
      '</nav>' +

      /* ---------- نوار دسترسی سریع موبایل ---------- */
      '<div class="header-collapse header-collapse--quicknav">' +
      '<div class="header-collapse__inner">' +
      '<div class="quicknav">' +
      '<a class="quicknav__item" href="' + window.ChoobaraUrl('/pages/products/') + '">' + ICON.grid + 'همه ورق‌ها</a>' +
      '<a class="quicknav__item" href="' + window.ChoobaraUrl('/pages/products/#filters') + '">' + ICON.filter + 'فیلتر پیشرفته</a>' +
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
