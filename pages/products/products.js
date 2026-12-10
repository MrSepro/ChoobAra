/* ============================================================
   چوب‌آرا | اسکریپت صفحه کاتالوگ (products.js)
   فیلترها: جستجوی متنی، موجودی، گروه، ضخامت و برند.
   وضعیت فیلترها با پارامترهای آدرس همگام می‌شود (?q=&group=id,id&thickness=&brand=&stock=1)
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
  var mobileCountEl = document.querySelector('[data-result-count-mobile]');
  var qInput = document.querySelector('[data-filter-q]');
  var stockButtons = document.querySelectorAll('[data-filter-stock]');
  var groupsEl = document.querySelector('[data-filter-groups]');
  var thicknessEl = document.querySelector('[data-filter-thickness]');
  var brandsEl = document.querySelector('[data-filter-brands]');
  var filtersPanel = document.querySelector('[data-filters]');
  var filtersBackdrop = document.querySelector('[data-filters-backdrop]');
  var catChipsEl = document.querySelector('[data-cat-chips]');
  var filtersOpenButton = document.querySelector('[data-filters-open]');
  var filtersCloseTimer = null;
  var lastFiltersTrigger = null;

  var state = {
    q: '',
    groups: [],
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

  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function readUrl() {
    var params = new URLSearchParams(window.location.search);
    state.q = (params.get('q') || '').trim();
    state.groups = (params.get('group') || '')
      .split(',')
      .filter(function (id, index, groups) {
        return id && id !== 'all' && groups.indexOf(id) === index &&
          data.categories.some(function (category) {
            return category.id === id;
          });
      });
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
    if (state.groups.length) params.set('group', state.groups.join(','));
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
    if (s.groups.length && s.groups.indexOf(product.group) === -1) return false;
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
        '<label class="filter-option"><input type="checkbox" name="group" value="all"' +
        (state.groups.length ? '' : ' checked') +
        '><span>همه گروه‌ها</span><span class="filter-option__count num">' +
        toFa(data.products.length) +
        '</span></label>' +
        data.categories
          .map(function (cat) {
            var count = data.products.filter(function (product) {
              return matches(product, {
                q: state.q,
                groups: [cat.id],
                thickness: state.thickness,
                brands: state.brands,
                inStock: state.inStock
              });
            }).length;
            return (
              '<label class="filter-option"><input type="checkbox" name="group" value="' + cat.id + '"' +
              (state.groups.indexOf(cat.id) !== -1 ? ' checked' : '') +
              '><span>' + cat.title + '</span>' +
              '<span class="filter-option__count num">' + toFa(count) + '</span></label>'
            );
          })
          .join('');
      groupsEl.innerHTML = groupOptions;
    }

    if (thicknessEl) {
      thicknessEl.innerHTML =
        '<button class="chip' + (state.thickness.length ? '' : ' is-active') +
        '" type="button" data-thickness-option="all" aria-pressed="' +
        (state.thickness.length ? 'false' : 'true') + '">همه ضخامت‌ها</button>' +
        data.thicknesses.map(function (value) {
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
          var count = data.products.filter(function (product) {
            return product.brand === brandName && matches(product, {
              q: state.q,
              groups: state.groups,
              thickness: state.thickness,
              brands: [],
              inStock: state.inStock
            });
          }).length;
          return (
            '<label class="filter-option"><input type="checkbox" value="' + brandName + '"' +
            (active ? ' checked' : '') +
            ' data-brand-option><span>' + brandName + '</span>' +
            '<span class="filter-option__count num">' + toFa(count) + '</span></label>'
          );
        })
        .join('');
    }

    document.querySelectorAll('[data-quick-thickness]').forEach(function (button) {
      var active = state.thickness.indexOf(Number(button.getAttribute('data-quick-thickness'))) !== -1;
      button.classList.toggle('is-active', active);
      button.setAttribute('aria-pressed', active ? 'true' : 'false');
    });

    if (qInput) qInput.value = state.q;

    stockButtons.forEach(function (button) {
      button.setAttribute('aria-pressed', state.inStock ? 'true' : 'false');
      button.classList.toggle('is-active', state.inStock);
    });
  }

  /* ---------- برچسب فیلترهای فعال ---------- */
  function renderActiveChips() {
    if (!chipsEl) return;

    var chips = [];

    if (state.q) {
      chips.push({ kind: 'q', value: state.q, label: 'جستجو: ' + state.q });
    }
    state.groups.forEach(function (id) {
      chips.push({ kind: 'group', value: id, label: 'گروه: ' + groupTitle(id) });
    });
    state.thickness.forEach(function (value) {
      chips.push({ kind: 'thickness', value: value, label: 'ضخامت: ' + toFa(value) + ' میل' });
    });
    state.brands.forEach(function (brandName) {
      chips.push({ kind: 'brand', value: brandName, label: brandName });
    });
    if (state.inStock) {
      chips.push({ kind: 'stock', value: '1', label: 'فقط موجود' });
    }

    chipsEl.innerHTML = chips
      .map(function (chip) {
        return (
          '<button class="chip chip--remove" type="button" data-remove-chip="' + chip.kind + '" data-chip-value="' +
          escapeHtml(chip.value) +
          '" aria-label="حذف فیلتر ' + escapeHtml(chip.label) + '">' +
          escapeHtml(chip.label) +
          '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5l14 14M19 5 5 19"/></svg>' +
          '</button>'
        );
      })
      .join('');
  }

  /* ---------- نوار چیپ دسته‌بندی (موبایل) ---------- */
  function renderCatChips() {
    if (!catChipsEl) return;

    var items = [{ id: 'all', title: 'همه گروه‌ها' }].concat(
      data.categories.map(function (cat) {
        return { id: cat.id, title: cat.title };
      })
    );
    var mobileTitles = {
      all: 'همه',
      gloss: 'هایگلاس',
      fantoni: 'فانتونی',
      chipboard: 'نئوپان',
      plywood: 'چندلایی',
      pvc: 'PVC'
    };

    catChipsEl.innerHTML = items
      .map(function (item) {
        var active = item.id === 'all'
          ? state.groups.length === 0
          : state.groups.indexOf(item.id) !== -1;
        var title = mobileTitles[item.id] || item.title;
        return (
          '<button class="catalog__cat-tab' + (active ? ' is-active' : '') + '" type="button" data-cat-chip="' +
          item.id + '" aria-label="' + escapeHtml(item.title) + '" aria-pressed="' + (active ? 'true' : 'false') + '">' +
          escapeHtml(title) + '</button>'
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
          var options = { catalog: true };
          if (product.id === data.productDetail.id) {
            options.detailsHref = window.ChoobaraUrl('/pages/product-detail/');
          }
          return card.render(product, options);
        })
        .join('');
    }

    var activeFilterCount = (state.q ? 1 : 0) + state.thickness.length +
      state.brands.length + (state.inStock ? 1 : 0);
    document.querySelectorAll('[data-active-filter-count]').forEach(function (el) {
      el.textContent = toFa(activeFilterCount);
      el.classList.toggle('is-empty', activeFilterCount === 0);
    });

    var resultsButton = document.querySelector('[data-filter-results]');
    if (resultsButton) resultsButton.textContent = 'مشاهده ' + toFa(items.length) + ' محصول';

    if (countEl) {
      countEl.textContent =
        'نمایش ' + toFa(items.length) + ' محصول از ' + toFa(data.products.length);
    }
    if (mobileCountEl) mobileCountEl.textContent = toFa(items.length) + ' محصول';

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
    renderCatChips();
    render();
  }

  function setFilterPanelOpen(panel, open) {
    window.clearTimeout(panel.closeTimer);

    if (open) {
      panel.hidden = false;
      panel.removeAttribute('aria-hidden');
      panel.removeAttribute('inert');
      void panel.offsetHeight;
      panel.classList.add('is-open');
      return;
    }

    panel.setAttribute('aria-hidden', 'true');
    panel.setAttribute('inert', '');
    panel.classList.remove('is-open');
    panel.closeTimer = window.setTimeout(function () {
      if (panel.getAttribute('aria-hidden') === 'true') panel.hidden = true;
    }, 180);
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

    stockButtons.forEach(function (button) {
      button.addEventListener('click', function () {
        state.inStock = !state.inStock;
        update();
      });
    });

    if (groupsEl) {
      groupsEl.addEventListener('change', function (event) {
        var input = event.target;
        if (input.name !== 'group') return;
        if (input.value === 'all') {
          if (input.checked) state.groups = [];
        } else {
          var index = state.groups.indexOf(input.value);
          if (input.checked && index === -1) state.groups.push(input.value);
          if (!input.checked && index !== -1) state.groups.splice(index, 1);
        }
        update();
      });
    }

    if (filtersPanel) {
      filtersPanel.addEventListener('click', function (event) {
        var toggle = event.target.closest('[data-filter-toggle]');
        if (!toggle) return;
        var panelId = toggle.getAttribute('aria-controls');
        var panel = document.getElementById(panelId);
        if (!panel) {
          console.error('Missing filter panel: ' + panelId);
          return;
        }
        var expanded = toggle.getAttribute('aria-expanded') === 'true';
        toggle.setAttribute('aria-expanded', expanded ? 'false' : 'true');
        setFilterPanelOpen(panel, !expanded);
      });
    }

    document.addEventListener('click', function (event) {
      var button = event.target.closest('[data-thickness-option]');
      if (!button) return;
      var option = button.getAttribute('data-thickness-option');
      if (option === 'all') {
        state.thickness = [];
        update();
        return;
      }
      var value = Number(option);
      var index = state.thickness.indexOf(value);
      if (index === -1) state.thickness.push(value);
      else state.thickness.splice(index, 1);
      update();
    });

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

    if (catChipsEl) {
      catChipsEl.addEventListener('click', function (event) {
        var chip = event.target.closest('[data-cat-chip]');
        if (!chip) return;
        var id = chip.getAttribute('data-cat-chip');
        if (id === 'all') {
          state.groups = [];
        } else {
          var index = state.groups.indexOf(id);
          if (index === -1) state.groups.push(id);
          else state.groups.splice(index, 1);
        }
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
        if (kind === 'group') {
          state.groups = state.groups.filter(function (id) {
            return id !== value;
          });
        }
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
        state.groups = [];
        state.thickness = [];
        state.brands = [];
        state.inStock = false;
        update();
      });
    });

    /* شیت فیلتر موبایل */
    function positionFiltersPanel() {
      var header = document.querySelector('.site-header');
      var top = header ? Math.round(header.getBoundingClientRect().bottom) : 0;
      filtersPanel.style.setProperty('--filters-top', top + 'px');
    }

    function openFilters(event) {
      window.clearTimeout(filtersCloseTimer);
      filtersCloseTimer = null;
      lastFiltersTrigger = event.currentTarget;
      positionFiltersPanel();
      filtersBackdrop.hidden = false;
      void filtersPanel.offsetWidth;
      filtersPanel.classList.add('is-open');
      filtersBackdrop.classList.add('is-visible');
      document.documentElement.classList.add('is-locked');
      var section = lastFiltersTrigger.getAttribute('data-filters-open');
      if (section) {
        var sectionToggle = filtersPanel.querySelector('[data-filter-toggle="' + section + '"]');
        if (sectionToggle && sectionToggle.getAttribute('aria-expanded') !== 'true') sectionToggle.click();
      }
      var closeBtn = filtersPanel.querySelector('[data-filters-close]');
      if (closeBtn) closeBtn.focus();
    }

    function closeFilters() {
      if (!filtersPanel.classList.contains('is-open')) return;
      filtersPanel.classList.remove('is-open');
      filtersBackdrop.classList.remove('is-visible');
      document.documentElement.classList.remove('is-locked');
      if (lastFiltersTrigger) lastFiltersTrigger.focus();
      else if (filtersOpenButton) filtersOpenButton.focus();
      window.clearTimeout(filtersCloseTimer);
      filtersCloseTimer = window.setTimeout(function () {
        if (!filtersPanel.classList.contains('is-open')) {
          filtersBackdrop.hidden = true;
        }
        filtersCloseTimer = null;
      }, 180);
    }

    window.addEventListener('resize', function () {
      if (filtersPanel.classList.contains('is-open')) positionFiltersPanel();
    });

    document.querySelectorAll('[data-filters-open]').forEach(function (button) {
      button.addEventListener('click', function (event) {
        openFilters(event);
      });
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
  renderCatChips();
  render();
})();
