/* ============================================================
   چوب‌آرا | اسکریپت صفحه کاتالوگ (products.js)
   فیلترها: جستجوی متنی، موجودی، گروه، ضخامت و برند.
   وضعیت فیلترها با پارامترهای آدرس همگام می‌شود (?q=&group=&thickness=&brand=&stock=1)
   تا لینک نتیجه قابل اشتراک و آماده‌ی ایندکس باشد.
   ============================================================ */

(function () {
  'use strict';

  var data = window.CHOOBARA_DATA;
  if (!data) return;

  var gridEl = document.querySelector('[data-product-grid]');
  var countEl = document.querySelector('[data-result-count]');
  var emptyEl = document.querySelector('[data-empty]');
  var chipsEl = document.querySelector('[data-active-chips]');
  var qInput = document.querySelector('[data-filter-q]');
  var stockBtn = document.querySelector('[data-filter-stock]');
  var groupsEl = document.querySelector('[data-filter-groups]');
  var thicknessEl = document.querySelector('[data-filter-thickness]');
  var brandsEl = document.querySelector('[data-filter-brands]');
  var filtersPanel = document.querySelector('[data-filters]');
  var filtersBackdrop = document.querySelector('[data-filters-backdrop]');

  var state = {
    q: '',
    group: 'all',
    thickness: [],
    brands: [],
    inStock: false
  };

  /* ---------- کمک‌کننده‌ها ---------- */
  function toLatinDigits(value) {
    return String(value)
      .replace(/[۰-۹]/g, function (d) {
        return String('۰۱۲۳۴۵۶۷۸۹'.indexOf(d));
      })
      .replace(/[٠-٩]/g, function (d) {
        return String('٠١٢٣٤٥٦٧٨٩'.indexOf(d));
      });
  }

  function normalize(value) {
    return toLatinDigits(value).toLowerCase().replace(/ي/g, 'ی').replace(/ك/g, 'ک').trim();
  }

  function toFa(value) {
    return window.ChoobaraToFa ? window.ChoobaraToFa(value) : String(value);
  }

  function readUrl() {
    var params = new URLSearchParams(window.location.search);
    state.q = (params.get('q') || '').trim();
    state.group = params.get('group') || 'all';
    state.thickness = (params.get('thickness') || '')
      .split(',')
      .filter(Boolean)
      .map(Number)
      .filter(function (value) {
        return !isNaN(value);
      });
    state.brands = (params.get('brand') || '')
      .split(',')
      .filter(Boolean);
    state.inStock = params.get('stock') === '1';
  }

  function writeUrl() {
    var params = new URLSearchParams();
    if (state.q) params.set('q', state.q);
    if (state.group !== 'all') params.set('group', state.group);
    if (state.thickness.length) params.set('thickness', state.thickness.join(','));
    if (state.brands.length) params.set('brand', state.brands.join(','));
    if (state.inStock) params.set('stock', '1');

    var query = params.toString();
    var url = window.location.pathname + (query ? '?' + query : '');
    window.history.replaceState(null, '', url);
  }

  function matches(product, overrides) {
    var s = overrides || state;

    if (s.inStock && product.status !== 'available') return false;
    if (s.group !== 'all' && product.group !== s.group) return false;
    if (s.thickness.length && s.thickness.indexOf(product.thickness) === -1) return false;
    if (s.brands.length && s.brands.indexOf(product.brand) === -1) return false;

    if (s.q) {
      var haystack = normalize(product.title + ' ' + product.desc + ' ' + product.brand + ' ' + product.group);
      if (haystack.indexOf(normalize(s.q)) === -1) return false;
    }
    return true;
  }

  function filtered() {
    return data.products.filter(function (product) {
      return matches(product);
    });
  }

  function groupTitle(id) {
    for (var i = 0; i < data.categories.length; i++) {
      if (data.categories[i].id === id) return data.categories[i].title;
    }
    return id;
  }

  /* ---------- ساخت کنترل‌های فیلتر ---------- */
  function renderFilterControls() {
    if (groupsEl) {
      var groupOptions =
        '<label class="filter-option"><input type="radio" name="group" value="all"' +
        (state.group === 'all' ? ' checked' : '') +
        '><span>همه گروه‌ها</span><span class="filter-option__count num">' +
        toFa(data.products.length) +
        '</span></label>' +
        data.categories
          .map(function (cat) {
            var count = data.products.filter(function (product) {
              return matches(product, {
                q: state.q,
                group: cat.id,
                thickness: state.thickness,
                brands: state.brands,
                inStock: state.inStock
              });
            }).length;
            return (
              '<label class="filter-option"><input type="radio" name="group" value="' + cat.id + '"' +
              (state.group === cat.id ? ' checked' : '') +
              '><span>' + cat.title + '</span>' +
              '<span class="filter-option__count num">' + toFa(count) + '</span></label>'
            );
          })
          .join('');
      groupsEl.innerHTML = groupOptions;
    }

    if (thicknessEl) {
      thicknessEl.innerHTML = data.thicknesses
        .map(function (value) {
          var active = state.thickness.indexOf(value) !== -1;
          return (
            '<button class="chip' + (active ? ' is-active' : '') + '" type="button" data-thickness-option="' + value + '" aria-pressed="' + (active ? 'true' : 'false') + '">' +
            toFa(value) + ' میل</button>'
          );
        })
        .join('');
    }

    if (brandsEl) {
      brandsEl.innerHTML = data.brands
        .map(function (brandName) {
          var active = state.brands.indexOf(brandName) !== -1;
          return (
            '<label class="filter-option"><input type="checkbox" value="' + brandName + '"' +
            (active ? ' checked' : '') +
            ' data-brand-option><span>' + brandName + '</span></label>'
          );
        })
        .join('');
    }

    if (qInput) qInput.value = state.q;

    if (stockBtn) {
      stockBtn.setAttribute('aria-pressed', state.inStock ? 'true' : 'false');
      stockBtn.classList.toggle('is-active', state.inStock);
    }
  }

  /* ---------- برچسب فیلترهای فعال ---------- */
  function renderActiveChips() {
    if (!chipsEl) return;

    var chips = [];

    if (state.q) {
      chips.push({ kind: 'q', value: state.q, label: 'جستجو: ' + state.q });
    }
    if (state.group !== 'all') {
      chips.push({ kind: 'group', value: state.group, label: groupTitle(state.group) });
    }
    state.thickness.forEach(function (value) {
      chips.push({ kind: 'thickness', value: value, label: toFa(value) + ' میل' });
    });
    state.brands.forEach(function (brandName) {
      chips.push({ kind: 'brand', value: brandName, label: brandName });
    });
    if (state.inStock) {
      chips.push({ kind: 'stock', value: '1', label: 'فقط موجود در انبار' });
    }

    chipsEl.innerHTML = chips
      .map(function (chip) {
        return (
          '<button class="chip chip--remove" type="button" data-remove-chip="' + chip.kind + '" data-chip-value="' +
          String(chip.value) +
          '" aria-label="حذف فیلتر ' + chip.label + '">' +
          chip.label +
          '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>' +
          '</button>'
        );
      })
      .join('');
  }

  /* ---------- رندر نتایج ---------- */
  function render() {
    var items = filtered();
    var card = window.ChoobaraComponents['product-card'];

    if (gridEl) {
      gridEl.innerHTML = items
        .map(function (product) {
          return card.render(product);
        })
        .join('');
    }

    if (countEl) {
      countEl.textContent =
        'نمایش ' + toFa(items.length) + ' محصول از ' + toFa(data.products.length);
    }

    if (emptyEl) emptyEl.hidden = items.length > 0;

    /* وضعیت «این محصول در لیست است» را بعد از رندر دوباره اعمال کن */
    if (window.ChoobaraInquiry) {
      document.dispatchEvent(
        new CustomEvent('inquiry:change', {
          detail: { ids: window.ChoobaraInquiry.ids(), count: window.ChoobaraInquiry.count() }
        })
      );
    }
  }

  function update() {
    writeUrl();
    renderFilterControls();
    renderActiveChips();
    render();
  }

  /* ---------- رویدادها ---------- */
  function bindEvents() {
    var debounce;
    if (qInput) {
      qInput.addEventListener('input', function () {
        window.clearTimeout(debounce);
        debounce = window.setTimeout(function () {
          state.q = qInput.value.trim();
          update();
        }, 220);
      });
    }

    if (stockBtn) {
      stockBtn.addEventListener('click', function () {
        state.inStock = !state.inStock;
        update();
      });
    }

    if (groupsEl) {
      groupsEl.addEventListener('change', function (event) {
        if (event.target.name !== 'group') return;
        state.group = event.target.value;
        update();
      });
    }

    if (thicknessEl) {
      thicknessEl.addEventListener('click', function (event) {
        var button = event.target.closest('[data-thickness-option]');
        if (!button) return;
        var value = Number(button.getAttribute('data-thickness-option'));
        var index = state.thickness.indexOf(value);
        if (index === -1) state.thickness.push(value);
        else state.thickness.splice(index, 1);
        update();
      });
    }

    if (brandsEl) {
      brandsEl.addEventListener('change', function (event) {
        if (!event.target.matches('[data-brand-option]')) return;
        var value = event.target.value;
        var index = state.brands.indexOf(value);
        if (event.target.checked && index === -1) state.brands.push(value);
        if (!event.target.checked && index !== -1) state.brands.splice(index, 1);
        update();
      });
    }

    if (chipsEl) {
      chipsEl.addEventListener('click', function (event) {
        var chip = event.target.closest('[data-remove-chip]');
        if (!chip) return;
        var kind = chip.getAttribute('data-remove-chip');
        var value = chip.getAttribute('data-chip-value');

        if (kind === 'q') state.q = '';
        if (kind === 'group') state.group = 'all';
        if (kind === 'stock') state.inStock = false;
        if (kind === 'thickness') {
          state.thickness = state.thickness.filter(function (item) {
            return item !== Number(value);
          });
        }
        if (kind === 'brand') {
          state.brands = state.brands.filter(function (item) {
            return item !== value;
          });
        }
        update();
      });
    }

    document.querySelectorAll('[data-clear-filters]').forEach(function (button) {
      button.addEventListener('click', function () {
        state.q = '';
        state.group = 'all';
        state.thickness = [];
        state.brands = [];
        state.inStock = false;
        update();
      });
    });

    /* شیت فیلتر موبایل */
    function openFilters() {
      filtersBackdrop.hidden = false;
      void filtersPanel.offsetWidth;
      filtersPanel.classList.add('is-open');
      filtersBackdrop.classList.add('is-visible');
      document.documentElement.classList.add('is-locked');
      var closeBtn = filtersPanel.querySelector('[data-filters-close]');
      if (closeBtn) closeBtn.focus();
    }

    function closeFilters() {
      filtersPanel.classList.remove('is-open');
      filtersBackdrop.classList.remove('is-visible');
      document.documentElement.classList.remove('is-locked');
      window.setTimeout(function () {
        filtersBackdrop.hidden = true;
      }, 250);
    }

    document.querySelectorAll('[data-filters-open]').forEach(function (button) {
      button.addEventListener('click', openFilters);
    });

    document.querySelectorAll('[data-filters-close]').forEach(function (button) {
      button.addEventListener('click', closeFilters);
    });

    if (filtersBackdrop) filtersBackdrop.addEventListener('click', closeFilters);

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && filtersPanel.classList.contains('is-open')) closeFilters();
    });
  }

  readUrl();
  renderFilterControls();
  bindEvents();
  renderActiveChips();
  render();
})();
