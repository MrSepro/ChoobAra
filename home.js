/* ============================================================
   چوب‌آرا | اسکریپت صفحه اصلی (home.js)
   اسلایدر هیرو، رندر کاشی‌های دسته‌بندی، نمونه‌های متریال
   پرفروش و برندهای همکار از داده‌ی مشترک (assets/js/data/products.js).
   ============================================================ */

(function () {
  'use strict';

  var data = window.CHOOBARA_DATA;
  if (!data) return;

  var categoriesEl = document.querySelector('[data-categories]');
  var thicknessEl = document.querySelector('[data-thicknesses]');
  var gridEl = document.querySelector('[data-home-grid]');
  var guideEl = document.querySelector('[data-guide]');
  var brandsEl = document.querySelector('[data-brands]');

  function toFa(value) {
    return window.ChoobaraToFa ? window.ChoobaraToFa(value) : String(value);
  }

  /* ---------- اسلایدر هیرو ---------- */
  var heroSlides = [
    {
      img: window.ChoobaraUrl('/assets/img/hero-panels-showcase.jpg'),
      alt: 'نمایش لبه‌ها و روکش ورق‌های MDF، هایگلاس و فانتونی چوب‌آرا',
      badge: 'چوب‌آرا · مرجع متریال و ورق',
      title: 'تنوع بی‌نظیر ورق‌ها در یک نگاه',
      desc: 'تأمین بی‌واسطه MDF خام و ملامینه، هایگلاس، فانتونی و PVC با ضخامت‌های استاندارد و ارسال مستقیم از انبار خاوران.',
      descShort: 'تأمین بی‌واسطه MDF، هایگلاس، فانتونی و PVC با ارسال مستقیم از انبار خاوران.'
    },
    {
      img: window.ChoobaraUrl('/assets/img/cat-fantoni.jpg'),
      alt: 'کلکسیون جدید ورق فانتونی و هایگلاس',
      badge: 'بار جدید انبار خاوران',
      title: 'رسید بار جدید ورق‌های فانتونی و هایگلاس سوپرمات',
      desc: 'طرح‌های معماری، بتن و چوب طبیعی ۱۸ میل با روکش ضدخش آماده استعلام و بارگیری فوری در روز.',
      descShort: 'طرح‌های معماری، بتن و چوب طبیعی ۱۸ میل آماده استعلام و بارگیری فوری.'
    },
    {
      img: window.ChoobaraUrl('/assets/img/about-warehouse.jpg'),
      alt: 'ارسال هماهنگ سفارشات عمده و خرده چوب‌آرا',
      badge: 'رویداد ارسال تهران و حومه',
      title: 'بارگیری و ارسال هماهنگ با نیسان و خاور در همان روز',
      desc: 'سفارش‌های تأییدشده تا ساعت ۱۴ همان روز از انبار خاوران به کارگاه یا محل پروژه ارسال می‌شوند.',
      descShort: 'سفارش‌های تأییدشده تا ساعت ۱۴ همان روز از انبار خاوران ارسال می‌شوند.'
    }
  ];

  function bindHero() {
    var hero = document.querySelector('[data-hero]');
    if (!hero) return;

    var img = hero.querySelector('[data-hero-img]');
    var badge = hero.querySelector('[data-hero-badge]');
    var title = hero.querySelector('[data-hero-title]');
    var descFull = hero.querySelector('[data-hero-desc-full]');
    var descShort = hero.querySelector('[data-hero-desc-short]');
    var dots = hero.querySelectorAll('[data-hero-dot]');
    var prev = hero.querySelector('[data-hero-prev]');
    var next = hero.querySelector('[data-hero-next]');
    var index = 0;

    function render(nextIndex) {
      index = (nextIndex + heroSlides.length) % heroSlides.length;
      var slide = heroSlides[index];

      if (img) {
        img.src = slide.img;
        img.alt = slide.alt;
      }
      if (badge) badge.textContent = slide.badge;
      if (title) title.textContent = slide.title;
      if (descFull) descFull.textContent = slide.desc;
      if (descShort) descShort.textContent = slide.descShort;

      dots.forEach(function (dot, i) {
        var active = i === index;
        dot.classList.toggle('is-active', active);
        if (active) dot.setAttribute('aria-current', 'true');
        else dot.removeAttribute('aria-current');
      });
    }

    if (prev) {
      prev.addEventListener('click', function () {
        render(index - 1);
      });
    }
    if (next) {
      next.addEventListener('click', function () {
        render(index + 1);
      });
    }
    dots.forEach(function (dot) {
      dot.addEventListener('click', function () {
        var target = Number(dot.getAttribute('data-hero-dot'));
        if (!isNaN(target)) render(target);
      });
    });
  }

  /* ---------- کاشی‌های دسته‌بندی تخصصی ورق و تخته ---------- */
  var TILE_ARROW =
    '<svg class="icon category-tile__arrow" viewBox="0 0 24 24" aria-hidden="true" focusable="false">' +
    '<path d="m14 6-6 6 6 6"/></svg>';

  function categoryTile(cat) {
    return (
      '<a class="category-tile" id="cat-' + cat.id + '" href="' + window.ChoobaraUrl('/pages/products/?group=' + cat.id) + '">' +
      '<span class="category-tile__media">' +
      '<img src="' + cat.image + '" alt="' + cat.alt + '" width="800" height="600" loading="lazy" decoding="async">' +
      '<span class="category-tile__scrim" aria-hidden="true"></span>' +
      '<span class="category-tile__label num">' + cat.tileLabel + '</span>' +
      '</span>' +
      '<span class="category-tile__bar">' +
      '<span class="category-tile__title">' + (cat.tileTitle || cat.title) + '</span>' +
      TILE_ARROW +
      '</span>' +
      '</a>'
    );
  }

  function renderCategories() {
    if (!categoriesEl) return;
    categoriesEl.innerHTML = data.categories.map(categoryTile).join('');
  }

  /* ---------- دسترسی سریع بر اساس ضخامت ---------- */
  function renderThicknesses() {
    if (!thicknessEl) return;
    var list = data.thicknesses || [];
    thicknessEl.innerHTML = list
      .map(function (value) {
        return (
          '<a class="thickness-chip num" href="' +
          window.ChoobaraUrl('/pages/products/?thickness=' + value) +
          '">' +
          toFa(value) +
          ' میل</a>'
        );
      })
      .join('');
  }

  /* ---------- راهنمای انتخاب ورق: کارت‌های بنتو + پنجره توضیحات ---------- */
  var GUIDE_ARROW =
    '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">' +
    '<path d="m14 6-6 6 6 6"/></svg>';

  function guideTags(tags) {
    return (tags || [])
      .map(function (tag) {
        return '<span class="guide-card__tag">' + tag + '</span>';
      })
      .join('');
  }

  function guideCard(guide) {
    return (
      '<button type="button" class="guide-card' + (guide.large ? ' guide-card--large' : '') +
      ' guide-card--' + guide.texture + '" data-sheet="' + guide.id + '" aria-haspopup="dialog">' +
      '<span class="guide-card__bg" aria-hidden="true"></span>' +
      '<span class="guide-card__scrim" aria-hidden="true"></span>' +
      '<span class="guide-card__content">' +
      '<span class="guide-card__top">' +
      (guide.badge ? '<span class="guide-card__badge">' + guide.badge + '</span>' : '') +
      '<span class="guide-card__thickness num">' + guide.thickness + '</span>' +
      '</span>' +
      '<span class="guide-card__bottom">' +
      '<span class="guide-card__text">' +
      '<span class="guide-card__title">' + guide.title + '</span>' +
      '<span class="guide-card__desc">' + guide.cardDesc + '</span>' +
      '<span class="guide-card__tags">' + guideTags(guide.cardTags) + '</span>' +
      '</span>' +
      '<span class="guide-card__cta">' +
      '<span class="guide-card__cta-label">مشاهده توضیحات و نمونه</span>' + GUIDE_ARROW +
      '</span>' +
      '</span>' +
      '</span>' +
      '</button>'
    );
  }

  function renderSheetGuide() {
    if (!guideEl) return;
    guideEl.innerHTML = (data.sheetGuides || []).map(guideCard).join('');
  }

  function bindSheetModal() {
    if (!guideEl) return;
    var modal = document.querySelector('[data-sheet-modal]');
    if (!modal) return;

    var banner = modal.querySelector('[data-sheet-banner]');
    var title = modal.querySelector('[data-sheet-title]');
    var thickness = modal.querySelector('[data-sheet-thickness]');
    var desc = modal.querySelector('[data-sheet-desc]');
    var samples = modal.querySelector('[data-sheet-samples]');
    var link = modal.querySelector('[data-sheet-link]');
    var guides = data.sheetGuides || [];

    function findGuide(id) {
      for (var i = 0; i < guides.length; i++) {
        if (guides[i].id === id) return guides[i];
      }
      return null;
    }

    function setStat(key, value) {
      var valEl = modal.querySelector('[data-sheet-stat-val="' + key + '"]');
      var barEl = modal.querySelector('[data-sheet-stat-bar="' + key + '"]');
      if (valEl) valEl.textContent = toFa(value) + '٪';
      if (barEl) barEl.style.width = Math.max(0, Math.min(100, value)) + '%';
    }

    function fill(guide) {
      if (banner) banner.setAttribute('data-texture', guide.texture);
      if (title) title.textContent = guide.title;
      if (thickness) thickness.textContent = guide.thicknessFull || guide.thickness;
      if (desc) desc.textContent = guide.desc;
      if (samples) {
        samples.innerHTML = (guide.samples || [])
          .map(function (sample) {
            return '<span class="sheet-modal__sample">' + sample + '</span>';
          })
          .join('');
      }
      var stats = guide.stats || {};
      setStat('water', stats.water || 0);
      setStat('scratch', stats.scratch || 0);
      setStat('cnc', stats.cnc || 0);
      if (link) link.setAttribute('href', window.ChoobaraUrl('/pages/products/?group=' + guide.group));
    }

    function openModal(guide) {
      fill(guide);
      if (typeof modal.showModal === 'function') modal.showModal();
      else modal.setAttribute('open', 'open');
      document.documentElement.classList.add('is-locked');
    }

    function closeModal() {
      if (modal.open) {
        if (typeof modal.close === 'function') modal.close();
        else modal.removeAttribute('open');
      }
    }

    guideEl.addEventListener('click', function (event) {
      var card = event.target.closest ? event.target.closest('[data-sheet]') : null;
      if (!card) return;
      var guide = findGuide(card.getAttribute('data-sheet'));
      if (guide) openModal(guide);
    });

    // کلیک بیرون کادر یا دکمه‌های بستن
    modal.addEventListener('click', function (event) {
      if (event.target === modal) closeModal();
      else if (event.target.closest && event.target.closest('[data-sheet-close]')) closeModal();
    });

    // Esc برای مرورگرهایی که showModal/رویداد cancel ندارند
    modal.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') closeModal();
    });

    modal.addEventListener('close', function () {
      document.documentElement.classList.remove('is-locked');
    });
  }

  /* ---------- کارت‌های نمونه متریال پرفروش ---------- */
  function renderGrid() {
    if (!gridEl) return;
    var card = window.ChoobaraComponents['product-card'];
    var items = data.products.filter(function (product) {
      return product.swatch === true;
    });

    gridEl.innerHTML = items
      .map(function (product) {
        return card.render(product, { swatch: true });
      })
      .join('');
  }

  /* ---------- برندهای همکار (آیکون خطی اختصاصی هر برند) ---------- */
  var BRAND_ICONS = {
    pakchoob:
      '<svg class="brand-link__icon" viewBox="0 0 44 44" aria-hidden="true" focusable="false">' +
      '<rect x="7" y="8" width="13" height="28" rx="2.5"/>' +
      '<path d="M25 11C33 11 38 16.5 38 24C38 29.5 34.5 34 29 35"/>' +
      '<path d="M25 18C29 18 32 21 32 25C32 28 30 30.5 27 31.2"/>' +
      '<circle cx="13.5" cy="15.5" r="2" fill="currentColor" stroke="none"/></svg>',
    isofam:
      '<svg class="brand-link__icon" viewBox="0 0 44 44" aria-hidden="true" focusable="false">' +
      '<path d="M7 15L22 7L37 15L22 23L7 15Z"/>' +
      '<path d="M7 22.5L22 30.5L37 22.5"/>' +
      '<path d="M7 29.5L22 37.5L37 29.5"/></svg>',
    fantoni:
      '<svg class="brand-link__icon" viewBox="0 0 44 44" aria-hidden="true" focusable="false">' +
      '<path d="M10 35V9H34"/>' +
      '<path d="M10 21H27"/>' +
      '<path d="M20 27v8M26 27v8M32 27v8"/></svg>',
    arta:
      '<svg class="brand-link__icon" viewBox="0 0 44 44" aria-hidden="true" focusable="false">' +
      '<path d="M22 7L36 35H29L22 20L15 35H8L22 7Z"/>' +
      '<path d="M16 28.5H28"/></svg>',
    tisan:
      '<svg class="brand-link__icon" viewBox="0 0 44 44" aria-hidden="true" focusable="false">' +
      '<rect x="8" y="8" width="28" height="28" rx="4"/>' +
      '<path d="M14 15.5H30"/>' +
      '<path d="M22 15.5V30"/>' +
      '<path d="M14 27L18 23"/></svg>',
    pars:
      '<svg class="brand-link__icon" viewBox="0 0 44 44" aria-hidden="true" focusable="false">' +
      '<polygon points="22,7 35,14.5 35,29.5 22,37 9,29.5 9,14.5"/>' +
      '<circle cx="22" cy="22" r="3.8"/>' +
      '<circle cx="15.5" cy="16" r="1.4" fill="currentColor" stroke="none"/>' +
      '<circle cx="28.5" cy="17" r="1.4" fill="currentColor" stroke="none"/>' +
      '<circle cx="27.5" cy="28" r="1.4" fill="currentColor" stroke="none"/></svg>'
  };

  var BRAND_CTA_ARROW =
    '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">' +
    '<path d="m14 6-6 6 6 6"/></svg>';

  function brandLink(profile) {
    var href = profile.filter
      ? window.ChoobaraUrl('/pages/products/?brand=' + encodeURIComponent(profile.filter))
      : window.ChoobaraUrl('/pages/products/');

    var mark = profile.image
      ? '<span class="brand-link__logo"><img src="' + profile.image + '" alt="" width="' + (profile.imageWidth || 520) + '" height="' + (profile.imageHeight || 129) + '" loading="lazy" decoding="async"></span>'
      : (BRAND_ICONS[profile.icon] || '');
    var latin = profile.image
      ? ''
      : '<span class="brand-link__latin">' + profile.latin + '</span>';

    return (
      '<a class="brand-link" href="' + href + '">' +
      mark +
      '<span class="brand-link__name">' + profile.title + '</span>' +
      latin +
      '<span class="brand-link__cta">مشاهده کاتالوگ' + BRAND_CTA_ARROW + '</span>' +
      '</a>'
    );
  }

  /* نوار چرخان برندها: ترتیب داده‌ها حفظ می‌شود، تکرار در انتها
     دقیقاً با همان ترتیب ادامه پیدا می‌کند و همه آیتم‌ها عرض و فاصله برابر دارند. */
  function setupBrands() {
    if (!brandsEl) return;
    var viewport = document.querySelector('[data-brands-viewport]');
    var profiles = data.brandProfiles || [];
    var baseHTML = profiles.map(brandLink).join('');

    if (!viewport) {
      brandsEl.innerHTML = baseHTML;
      return;
    }

    var reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    var speed = 55;
    var items = [];
    var step = 0;
    var paused = false;
    var lastTime = 0;
    var lastNeeded = 0;
    var rafId = 0;

    function toPx(value) {
      var number = parseFloat(value);
      if (isNaN(number)) return 0;
      if (value.indexOf('rem') !== -1) {
        return number * (parseFloat(window.getComputedStyle(document.documentElement).fontSize) || 16);
      }
      return number;
    }

    function readStep() {
      var styles = window.getComputedStyle(viewport);
      var itemWidth = (items[0] && items[0].el.getBoundingClientRect().width) || 136;
      var gap = toPx(styles.getPropertyValue('--brands-gap')) || 96;
      return { itemWidth: itemWidth, step: itemWidth + gap };
    }

    /* تعداد آیتم‌ها باید مضربی از تعداد برندها باشد تا آیتمی که از چپ
       بیرون می‌رود دقیقاً جای درستِ چرخه را در سمت راست بگیرد. */
    function neededCount(width, itemStep, baseLength) {
      var minimum = Math.max(baseLength, Math.ceil((width + itemStep * 2) / itemStep));
      return Math.ceil(minimum / baseLength) * baseLength;
    }

    function render() {
      for (var i = 0; i < items.length; i++) {
        items[i].el.style.transform = 'translate3d(' + items[i].x + 'px, 0, 0)';
      }
    }

    function rebuild() {
      brandsEl.innerHTML = baseHTML;
      var base = Array.prototype.slice.call(brandsEl.children);
      if (!base.length) return;

      var metrics = readStep();
      step = metrics.step;
      var width = viewport.clientWidth || window.innerWidth;
      var needed = neededCount(width, step, base.length);
      lastNeeded = needed;

      brandsEl.innerHTML = '';
      items = [];
      for (var i = 0; i < needed; i++) {
        var el;
        if (i < base.length) {
          el = base[i];
        } else {
          el = base[i % base.length].cloneNode(true);
          el.setAttribute('aria-hidden', 'true');
          el.setAttribute('tabindex', '-1');
        }
        brandsEl.appendChild(el);
        items.push({ el: el, x: width - i * step });
      }
      render();
      lastTime = 0;
    }

    function tick(now) {
      rafId = 0;
      if (reduced.matches || !items.length) return;
      if (!paused) {
        if (!lastTime) lastTime = now;
        var dt = Math.min((now - lastTime) / 1000, 0.05);
        lastTime = now;
        var dx = speed * dt;
        var rightMost = -Infinity;

        for (var i = 0; i < items.length; i++) {
          items[i].x -= dx;
          if (items[i].x > rightMost) rightMost = items[i].x;
        }

        // آیتمی که از سمت چپ خارج شد، پشت آخرین آیتم سمت راست می‌نشیند
        for (var j = 0; j < items.length; j++) {
          if (items[j].x < -step) {
            rightMost += step;
            items[j].x = rightMost;
          }
        }
        render();
      } else {
        lastTime = 0;
      }
      rafId = window.requestAnimationFrame(tick);
    }

    function startTicking() {
      if (!rafId && !reduced.matches) rafId = window.requestAnimationFrame(tick);
    }

    function setPaused(value) {
      paused = value;
      viewport.classList.toggle('is-paused', paused);
      lastTime = 0;
    }

    function applyReduced() {
      if (reduced.matches) {
        brandsEl.innerHTML = baseHTML;
        items = [];
        viewport.classList.add('is-reduced');
        viewport.classList.remove('is-paused');
        paused = false;
      } else {
        viewport.classList.remove('is-reduced');
        paused = false;
        rebuild();
        startTicking();
      }
    }

    viewport.addEventListener('mouseenter', function () {
      if (!reduced.matches) setPaused(true);
    });

    viewport.addEventListener('mouseleave', function () {
      if (!reduced.matches) setPaused(false);
    });

    viewport.addEventListener('focusin', function () {
      if (!reduced.matches) setPaused(true);
    });

    viewport.addEventListener('focusout', function () {
      if (!reduced.matches && !viewport.matches(':hover')) setPaused(false);
    });

    if (reduced.addEventListener) reduced.addEventListener('change', applyReduced);
    else if (reduced.addListener) reduced.addListener(applyReduced);

    if (window.ResizeObserver) {
      var observer = new ResizeObserver(function () {
        if (reduced.matches) return;
        var metrics = readStep();
        var width = viewport.clientWidth || window.innerWidth;
        var needed = neededCount(width, metrics.step, profiles.length);
        if (needed !== lastNeeded) {
          rebuild();
          startTicking();
        }
      });
      observer.observe(viewport);
    }

    applyReduced();
  }

  function renderBrands() {
    setupBrands();
  }

  bindHero();
  renderCategories();
  renderThicknesses();
  renderGrid();
  renderSheetGuide();
  bindSheetModal();
  renderBrands();
})();
