/* ============================================================
   چوب‌آرا | اسکریپت صفحه اصلی (home.js)
   رندر گروه‌های تخصصی و ورق‌های پرفروش از داده‌ی مشترک
   (assets/js/data/products.js). فیلترهای سریع فقط روی همین
   شبکه‌ی پرفروش اثر می‌گذارند؛ فیلتر کامل در صفحه کاتالوگ است.
   ============================================================ */

(function () {
  'use strict';

  var data = window.CHOOBARA_DATA;
  if (!data) return;

  var categoriesEl = document.querySelector('[data-categories]');
  var gridEl = document.querySelector('[data-home-grid]');
  var emptyEl = document.querySelector('[data-home-empty]');
  var chipRow = document.querySelector('[data-thickness-chips]');
  var stockToggle = document.querySelector('[data-stock-toggle]');

  var state = { thickness: 'all', inStock: false };

  function categoryCard(cat) {
    return (
      '<a class="category-card" href="' + window.ChoobaraUrl('/pages/products/?group=' + cat.id) + '">' +
      '<img class="category-card__img" src="' + cat.image + '" alt="' + cat.alt + '" width="1184" height="880" loading="lazy" decoding="async">' +
      '<span class="category-card__scrim" aria-hidden="true"></span>' +
      '<span class="category-card__badge">' + cat.thicknessLabel + '</span>' +
      '<span class="category-card__body">' +
      '<span class="category-card__title">' + cat.title + '</span>' +
      '<span class="category-card__note">' + cat.showcaseNote + '</span>' +
      '</span>' +
      '<span class="category-card__arrow" aria-hidden="true">' +
      '<svg class="icon" viewBox="0 0 24 24"><path d="m14 6-6 6 6 6"/></svg>' +
      '</span>' +
      '</a>'
    );
  }

  function renderCategories() {
    if (!categoriesEl) return;
    categoriesEl.innerHTML = data.categories.map(categoryCard).join('');
  }

  function featured() {
    return data.products.filter(function (product) {
      if (!product.featured) return false;
      if (state.thickness !== 'all' && product.thickness !== Number(state.thickness)) return false;
      if (state.inStock && product.status !== 'available') return false;
      return true;
    });
  }

  function renderGrid() {
    if (!gridEl) return;
    var card = window.ChoobaraComponents['product-card'];
    var items = featured();

    gridEl.innerHTML = items
      .map(function (product) {
        return card.render(product);
      })
      .join('');

    if (emptyEl) emptyEl.hidden = items.length > 0;
  }

  function bindFilters() {
    if (chipRow) {
      chipRow.addEventListener('click', function (event) {
        var chip = event.target.closest('[data-thickness]');
        if (!chip) return;
        state.thickness = chip.getAttribute('data-thickness');
        chipRow.querySelectorAll('[data-thickness]').forEach(function (item) {
          var active = item === chip;
          item.classList.toggle('is-active', active);
          item.setAttribute('aria-pressed', active ? 'true' : 'false');
        });
        renderGrid();
      });
    }

    if (stockToggle) {
      stockToggle.addEventListener('click', function () {
        state.inStock = !state.inStock;
        stockToggle.setAttribute('aria-pressed', state.inStock ? 'true' : 'false');
        stockToggle.classList.toggle('is-active', state.inStock);
        renderGrid();
      });
    }
  }

  renderCategories();
  renderGrid();
  bindFilters();

  /* بعد از هر تغییر لیست استعلام، دکمه‌های کارت‌ها به‌روز می‌شوند
     (main.js این کار را با رویداد inquiry:change انجام می‌دهد). */
})();
