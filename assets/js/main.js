/* ============================================================
   چوب‌آرا | اسکریپت مشترک (main.js)
   این فایل در همه صفحات لود می‌شود و فقط رفتارهای عمومی سایت را
   وصل می‌کند: منوی موبایل، منوی گروه‌ها، هدر چسبان، لیست استعلام
   و سال فوتر. کد مخصوص هر صفحه در js همان پوشه صفحه است.

   توجه: هدر با JS تزریق می‌شود، پس همه‌ی binderها بعد از رویداد
   components:ready دوباره صدا زده می‌شوند و idempotent هستند.
   ============================================================ */

/* تبدیل ارقام لاتین به فارسی برای شمارنده‌ها */
window.ChoobaraToFa = function (value) {
  return String(value).replace(/[0-9]/g, function (digit) {
    return '۰۱۲۳۴۵۶۷۸۹'[Number(digit)];
  });
};

/* ---------- منوی کامل موبایل ---------- */
function bindMobileNav() {
  var toggle = document.querySelector('[data-nav-toggle]');
  var drawer = document.querySelector('[data-nav-drawer]');
  var backdrop = document.querySelector('[data-nav-backdrop]');

  if (!toggle || !drawer || !backdrop) return;
  if (toggle.dataset.bound === 'true') return;
  toggle.dataset.bound = 'true';
  var closeTimer = null;
  var catCloseTimer = null;

  /* پایین هدر چسبان؛ کشو و بک‌دراپ دقیقاً از همین نقطه شروع می‌شوند
     تا هدر (لوگو، نوار بالا و دکمه بستن) همیشه آزاد بماند. */
  function headerBottom() {
    var header = document.querySelector('.site-header');
    return header ? header.getBoundingClientRect().bottom : 0;
  }

  function applyOffset() {
    var top = headerBottom() + 'px';
    backdrop.style.top = top;
    drawer.style.top = top;
  }

  function open() {
    window.clearTimeout(closeTimer);
    closeTimer = null;
    var header = document.querySelector('.site-header');
    if (header) header.classList.add('is-nav-open');
    document.documentElement.classList.add('is-locked');
    backdrop.hidden = false;
    drawer.hidden = false;
    applyOffset();
    /* بازخوانی اجباری چیدمان تا ترنزیشن از حالت بسته اجرا شود
       (requestAnimationFrame در تب‌های پنهان متوقف می‌ماند) */
    void drawer.offsetWidth;
    backdrop.classList.add('is-visible');
    drawer.classList.add('is-open');
    toggle.setAttribute('aria-expanded', 'true');
    toggle.setAttribute('aria-label', 'بستن منو');
    /* دکمه بستن جداگانه‌ای در کشو نیست؛ خود دکمه همبرگری به ضربدر تبدیل می‌شود. */
    if (closeBtn) closeBtn.focus();
  }

  function close() {
    drawer.classList.remove('is-open');
    backdrop.classList.remove('is-visible');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', 'باز کردن منو');
    window.clearTimeout(closeTimer);
    closeTimer = window.setTimeout(function () {
      drawer.hidden = true;
      backdrop.hidden = true;
      var header = document.querySelector('.site-header');
      if (header) header.classList.remove('is-nav-open');
      document.documentElement.classList.remove('is-locked');
      closeTimer = null;
    }, 180);
    toggle.focus();
  }

  var closeBtn = toggle;

  /* یک دکمه برای هر دو کار: باز کردن و بستن */
  toggle.addEventListener('click', function () {
    if (drawer.classList.contains('is-open')) close();
    else open();
  });

  backdrop.addEventListener('click', close);

  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && drawer.classList.contains('is-open')) close();
  });

  window.addEventListener('resize', function () {
    if (drawer.classList.contains('is-open')) applyOffset();
  });

  /* آکاردئون گروه‌ها داخل منو */
  var catToggle = drawer.querySelector('[data-drawer-cat-toggle]');
  var catPanel = drawer.querySelector('#drawer-cats');
  if (catToggle && catPanel) {
    catToggle.addEventListener('click', function () {
      var isOpen = catToggle.getAttribute('aria-expanded') === 'true';
      window.clearTimeout(catCloseTimer);
      catCloseTimer = null;

      if (isOpen) {
        catToggle.setAttribute('aria-expanded', 'false');
        catPanel.setAttribute('aria-hidden', 'true');
        catPanel.setAttribute('inert', '');
        catPanel.classList.remove('is-open');
        catCloseTimer = window.setTimeout(function () {
          if (catToggle.getAttribute('aria-expanded') === 'false') {
            catPanel.hidden = true;
          }
          catCloseTimer = null;
        }, 180);
        return;
      }

      catPanel.hidden = false;
      catPanel.removeAttribute('aria-hidden');
      catPanel.removeAttribute('inert');
      void catPanel.offsetHeight;
      catPanel.classList.add('is-open');
      catToggle.setAttribute('aria-expanded', 'true');
    });
  }
}

/* ---------- منوی گروه‌های ورق در هدر دسکتاپ ---------- */
function bindCategoryMenu() {
  var toggle = document.querySelector('[data-cat-toggle]');
  var menu = document.querySelector('[data-cat-menu]');

  if (!toggle || !menu) return;
  if (toggle.dataset.bound === 'true') return;
  toggle.dataset.bound = 'true';

  function close() {
    menu.hidden = true;
    toggle.setAttribute('aria-expanded', 'false');
  }

  /* تب‌های گروه در مگامنو: فقط پنل گروه فعال دیده می‌شود */
  var tabs = Array.prototype.slice.call(menu.querySelectorAll('[data-cat-tab]'));
  var panels = menu.querySelectorAll('[data-cat-panel]');

  function activate(id, focusTab) {
    tabs.forEach(function (tab) {
      var active = tab.getAttribute('data-cat-tab') === id;
      tab.setAttribute('aria-selected', active ? 'true' : 'false');
      tab.setAttribute('tabindex', active ? '0' : '-1');
      if (active && focusTab) tab.focus();
    });
    panels.forEach(function (panel) {
      panel.hidden = panel.getAttribute('data-cat-panel') !== id;
    });
  }

  tabs.forEach(function (tab, index) {
    tab.addEventListener('click', function () {
      activate(tab.getAttribute('data-cat-tab'), false);
    });
    tab.addEventListener('keydown', function (event) {
      var next = null;
      if (event.key === 'ArrowDown' || event.key === 'ArrowLeft') {
        next = tabs[(index + 1) % tabs.length];
      } else if (event.key === 'ArrowUp' || event.key === 'ArrowRight') {
        next = tabs[(index - 1 + tabs.length) % tabs.length];
      } else if (event.key === 'Home') {
        next = tabs[0];
      } else if (event.key === 'End') {
        next = tabs[tabs.length - 1];
      }
      if (!next) return;
      event.preventDefault();
      activate(next.getAttribute('data-cat-tab'), true);
    });
  });

  toggle.addEventListener('click', function (event) {
    event.stopPropagation();
    var isOpen = toggle.getAttribute('aria-expanded') === 'true';
    if (isOpen) {
      close();
      return;
    }
    menu.hidden = false;
    toggle.setAttribute('aria-expanded', 'true');
  });

  document.addEventListener('click', function (event) {
    if (!menu.hidden && !event.target.closest('[data-catnav]')) close();
  });

  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && !menu.hidden) {
      close();
      toggle.focus();
    }
  });
}

/* ---------- جستجوی زنده در هدر ----------
   نتایج هم‌زمان با تایپ زیر کادر جستجو نشان داده می‌شوند.
   ارسال فرم همان مسیر قبلی (کاتالوگ با پارامتر q) را می‌رود. */
function bindHeaderSearch() {
  var forms = document.querySelectorAll('[data-search-form]');
  if (!forms.length) return;

  var data = window.CHOOBARA_DATA || {};
  var products = data.products || [];
  var cats = data.categories || [];
  var LIMIT = 5;

  function groupTitle(id) {
    var found = cats.filter(function (cat) {
      return cat.id === id;
    })[0];
    return found ? found.title : '';
  }

  function detailUrl(id) {
    return window.ChoobaraUrl('/pages/product-detail/?id=' + encodeURIComponent(id));
  }

  function catalogUrl(query) {
    return window.ChoobaraUrl('/pages/products/?q=' + encodeURIComponent(query));
  }

  forms.forEach(function (form) {
    if (form.dataset.searchBound === 'true') return;

    var input = form.querySelector('.search__input');
    var panel = form.querySelector('[data-search-results]');
    if (!input || !panel) return;
    form.dataset.searchBound = 'true';
    var timer = null;

    function close() {
      panel.hidden = true;
      panel.innerHTML = '';
      input.setAttribute('aria-expanded', 'false');
    }

    function buildRow(product) {
      var link = document.createElement('a');
      link.className = 'search-result';
      link.href = detailUrl(product.id);

      var img = document.createElement('img');
      img.className = 'search-result__img';
      img.src = product.image;
      img.alt = '';
      img.loading = 'lazy';

      var copy = document.createElement('span');
      copy.className = 'search-result__copy';
      var title = document.createElement('span');
      title.className = 'search-result__title';
      title.textContent = product.title;
      var meta = document.createElement('span');
      meta.className = 'search-result__meta';
      meta.textContent = product.brand + ' · ' + groupTitle(product.group);
      copy.append(title, meta);

      link.append(img, copy);
      return link;
    }

    function render() {
      var query = input.value.trim();
      var needle = query.toLowerCase();
      var matches = query
        ? products.filter(function (product) {
            var haystack = product.title + ' ' + product.desc + ' ' + product.brand + ' ' + groupTitle(product.group);
            return haystack.toLowerCase().indexOf(needle) !== -1;
          })
        : products;

      panel.innerHTML = '';

      if (matches.length) {
        var head = document.createElement('p');
        head.className = 'search-result__head';
        head.textContent = query
          ? window.ChoobaraToFa(matches.length) + ' نتیجه برای «' + query + '»'
          : 'محصولات پرطرفدار';
        panel.appendChild(head);
        matches.slice(0, LIMIT).forEach(function (product) {
          panel.appendChild(buildRow(product));
        });
      } else {
        var empty = document.createElement('p');
        empty.className = 'search-result__empty';
        empty.textContent = 'محصولی با «' + query + '» پیدا نشد.';
        panel.appendChild(empty);
      }

      var all = document.createElement('a');
      all.className = 'search-result__all';
      all.href = catalogUrl(query);
      all.textContent = query ? (matches.length ? 'همه نتایج جستجو' : 'دیدن همه ورق‌ها') : 'دیدن همه ورق‌ها';
      panel.appendChild(all);

      panel.hidden = false;
      input.setAttribute('aria-expanded', 'true');
    }

    input.addEventListener('input', function () {
      window.clearTimeout(timer);
      timer = window.setTimeout(render, 120);
    });

    input.addEventListener('focus', function () {
      render();
    });

    input.addEventListener('click', function () {
      if (panel.hidden) render();
    });

    form.addEventListener('submit', function () {
      window.clearTimeout(timer);
      close();
    });

    document.addEventListener('click', function (event) {
      if (!panel.hidden && !form.contains(event.target)) close();
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && !panel.hidden) {
        close();
        input.focus();
      }
    });
  });
}

/* ---------- هدر چسبان (بدون پرش) ----------
   جمع‌شدن ارتفاع هدر با هیسترزیس انجام می‌شود، نه یک آستانه:
     - فقط وقتی scrollY > 180 می‌شود هدر جمع می‌شود.
     - فقط وقتی کاربر به بالای صفحه برگردد (scrollY < 12) دوباره باز می‌شود.
     - بعد از هر تغییر ارتفاع، ۳۶۰ میلی‌ثانیه قفل زمانی است تا انیمیشن
       تغییر ارتفاع تمام شود و اسکرول در میانه‌ی آن وضعیت را عوض نکند.
     - تا وقتی منوی کشویی (منوی موبایل، لیست استعلام یا شیت فیلتر)
       باز است، ارتفاع هدر اصلاً تغییر نمی‌کند. */
function bindStickyHeader() {
  var header = document.querySelector('.site-header');
  if (!header) return;
  if (header.dataset.scrollBound === 'true') return;
  header.dataset.scrollBound = 'true';

  var COLLAPSE_AT = 180; /* اسکرول بیشتر از این مقدار → جمع شدن */
  var EXPAND_AT = 12; /* برگشت به بالای صفحه → باز شدن */
  var LOCK_MS = 360; /* قفل زمانی هم‌اندازه‌ی انیمیشن ارتفاع */

  var condensed = false;
  var lockedUntil = 0;
  var ticking = false;
  var unlockTimer = null;

  /* آیا یکی از پنل‌های کشویی باز است؟ */
  function panelOpen() {
    return Boolean(
      document.querySelector(
        '.drawer.is-open, .inquiry-drawer.is-open, .filters.is-open'
      )
    );
  }

  function setCondensed(next) {
    condensed = next;
    header.classList.toggle('is-condensed', condensed);
    lockedUntil = window.performance.now() + LOCK_MS;

    /* بعد از پایان قفل، یک بار دیگر وضعیت را با موقعیت فعلی اسکرول بسنج،
       وگرنه ممکن است در همین فاصله کاربر به بالای صفحه برگردد و
       رویداد اسکرولی برای بازکردن دوباره نیاید. */
    window.clearTimeout(unlockTimer);
    unlockTimer = window.setTimeout(update, LOCK_MS + 20);
  }

  function update() {
    ticking = false;

    var y = window.scrollY;
    header.classList.toggle('is-scrolled', y > 4);

    if (window.performance.now() < lockedUntil) return;
    if (panelOpen()) return;

    if (!condensed && y > COLLAPSE_AT) setCondensed(true);
    else if (condensed && y < EXPAND_AT) setCondensed(false);
  }

  function schedule() {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(update);
  }

  window.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('resize', schedule);

  /* با بسته‌شدن هر پنل، وضعیت هدر با موقعیت فعلی اسکرول هماهنگ می‌شود */
  document.addEventListener('click', function (event) {
    if (
      event.target.closest(
        '[data-nav-toggle], [data-nav-close], [data-inquiry-open], [data-inquiry-close], [data-filters-open], [data-filters-close]'
      )
    ) {
      window.setTimeout(function () {
        lockedUntil = 0;
        schedule();
      }, LOCK_MS);
    }
  });

  update();
}

/* ---------- لیست استعلام: دکمه‌های کارت محصول ---------- */
function bindInquiryButtons() {
  if (document.body.dataset.inquiryBound === 'true') return;
  document.body.dataset.inquiryBound = 'true';

  function paint() {
    document.querySelectorAll('[data-add-to-inquiry]').forEach(function (button) {
      if (button.hasAttribute('data-inquiry-quantity-action')) return;
      var id = button.getAttribute('data-add-to-inquiry');
      var added = window.ChoobaraInquiry && window.ChoobaraInquiry.has(id);
      var label = button.querySelector('.pcard__add-label');
      var shortLabel = button.querySelector('.pcard__add-label--short');
      var icon = button.querySelector('.icon');
      var ariaLabel = button.getAttribute('aria-label');
      button.classList.toggle('is-added', Boolean(added));
      button.setAttribute('aria-pressed', added ? 'true' : 'false');
      if (ariaLabel && added) {
        ariaLabel = ariaLabel.replace(/^افزودن (.+) به لیست استعلام$/, 'حذف $1 از لیست استعلام');
      } else if (ariaLabel) {
        ariaLabel = ariaLabel.replace(/^حذف (.+) از لیست استعلام$/, 'افزودن $1 به لیست استعلام');
      }
      if (ariaLabel) button.setAttribute('aria-label', ariaLabel);
      if (label) label.textContent = added ? 'اضافه شد' : 'افزودن به استعلام';
      if (shortLabel) shortLabel.textContent = added ? 'اضافه شد' : 'استعلام';
      if (icon) {
        icon.innerHTML = added
          ? '<circle cx="12" cy="12" r="8.5"/><path d="m8.5 12.2 2.5 2.5 4.8-4.9"/>'
          : '<path d="M12 5v14M5 12h14"/>';
      }
    });

    document.querySelectorAll('[data-inquiry-quantity-control]').forEach(function (control) {
      var id = control.getAttribute('data-inquiry-quantity-control');
      var quantity = window.ChoobaraInquiry ? window.ChoobaraInquiry.quantity(id) : 0;
      var addButton = control.querySelector('[data-inquiry-quantity-action]');
      var stepper = control.querySelector('[data-inquiry-stepper]');
      var value = control.querySelector('[data-inquiry-quantity-value]');
      if (addButton) addButton.hidden = quantity > 0;
      if (stepper) stepper.hidden = quantity === 0;
      if (value) value.textContent = window.ChoobaraToFa(quantity);
    });
  }

  document.addEventListener('click', function (event) {
    var increment = event.target.closest('[data-inquiry-increment]');
    if (increment && window.ChoobaraInquiry) {
      window.ChoobaraInquiry.add(increment.getAttribute('data-inquiry-increment'));
      return;
    }

    var decrement = event.target.closest('[data-inquiry-decrement]');
    if (decrement && window.ChoobaraInquiry) {
      window.ChoobaraInquiry.decrement(decrement.getAttribute('data-inquiry-decrement'));
      return;
    }

    var button = event.target.closest('[data-add-to-inquiry]');
    if (!button || !window.ChoobaraInquiry) return;
    var id = button.getAttribute('data-add-to-inquiry');
    if (button.hasAttribute('data-inquiry-quantity-action')) window.ChoobaraInquiry.add(id);
    else window.ChoobaraInquiry.toggle(id);
  });

  document.addEventListener('inquiry:change', paint);
  document.addEventListener('components:ready', paint);
  paint();
}

/* ---------- دکمه تغییر تم روشن/تاریک ---------- */
function bindThemeToggle() {
  if (!window.ChoobaraTheme) return;

  function paint() {
    var dark = window.ChoobaraTheme.current() === 'dark';
    document.querySelectorAll('[data-theme-toggle]').forEach(function (button) {
      button.setAttribute('aria-pressed', dark ? 'true' : 'false');
      button.setAttribute('aria-label', dark ? 'تغییر به حالت روشن' : 'تغییر به حالت تاریک');
    });
  }

  document.querySelectorAll('[data-theme-toggle]').forEach(function (button) {
    if (button.dataset.themeBound === 'true') return;
    button.dataset.themeBound = 'true';
    button.addEventListener('click', function () {
      var next = window.ChoobaraTheme.current() === 'dark' ? 'light' : 'dark';
      var reduced =
        window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      var root = document.documentElement;

      /* یک گذار کوتاه رنگ روی کل صفحه؛ با prefers-reduced-motion خاموش می‌ماند */
      if (!reduced) {
        root.classList.add('is-theme-switching');
        window.setTimeout(function () {
          root.classList.remove('is-theme-switching');
        }, 300);
      }

      window.ChoobaraTheme.set(next);
      paint();
    });
  });

  paint();
}

/* ---------- سال جاری در فوتر ---------- */
function bindYear() {
  document.querySelectorAll('[data-year]').forEach(function (el) {
    el.textContent = window.ChoobaraToFa(new Date().getFullYear());
  });
}

function init() {
  bindMobileNav();
  bindCategoryMenu();
  bindHeaderSearch();
  bindStickyHeader();
  bindInquiryButtons();
  bindThemeToggle();
  bindYear();
}

document.addEventListener('DOMContentLoaded', init);
document.addEventListener('components:ready', init);
