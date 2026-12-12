/* ============================================================
   چوب‌آرا | صفحه جزئیات محصول
   محتوای عمومی از محصول انتخاب‌شده و variantهای اختصاصی از data می‌آیند.
   ============================================================ */

(function () {
  'use strict';

  var data = window.CHOOBARA_DATA;
  if (!data || !Array.isArray(data.products)) {
    console.error('Product catalog data is unavailable.');
    return;
  }

  var requestedId = new URLSearchParams(window.location.search).get('id') ||
    (data.productDetail && data.productDetail.id);
  var product = data.products.find(function (item) {
    return item.id === requestedId;
  });

  if (!product) {
    var main = document.querySelector('.product-detail');
    var actionBar = document.querySelector('.product-detail__purchase');
    if (main) {
      main.innerHTML =
        '<section class="product-detail__not-found">' +
        '<h1>محصول پیدا نشد</h1>' +
        '<p>این محصول در کاتالوگ موجود نیست یا پیوند آن معتبر نیست.</p>' +
        '<a class="btn btn--primary btn--sm" href="' +
        window.ChoobaraUrl('/pages/products/') + '">بازگشت به کاتالوگ</a>' +
        '</section>';
    }
    if (actionBar) actionBar.hidden = true;
    document.title = 'محصول پیدا نشد | چوب‌آرا';
    return;
  }

  var category = data.categories.find(function (item) {
    return item.id === product.group;
  });
  var configuredDetail = data.productDetails && data.productDetails[product.id];
  var status = data.status[product.status];
  var hasVariants = Boolean(
    configuredDetail &&
    configuredDetail.thicknesses &&
    configuredDetail.thicknesses.length &&
    configuredDetail.finishes &&
    configuredDetail.finishes.length
  );
  var detail = configuredDetail || {
    description: product.desc,
    manufacturer: product.brand,
    availability: status ? status.label : product.delivery,
    deliveryNote: product.delivery,
    gallery: [
      { src: product.image, alt: product.alt },
      {
        src: category ? category.image : product.image,
        alt: category ? category.alt : product.alt
      },
      {
        src: window.ChoobaraUrl('/assets/img/warehouse-stock.jpg'),
        alt: 'موجودی ورق در انبار خاوران'
      }
    ],
    relatedIds: []
  };
  var state = {
    thickness: hasVariants ? 18 : product.thickness,
    finish: hasVariants ? detail.finishes[0].id : null,
    quantity: 1,
    imageIndex: 0
  };

  var mainImage = document.querySelector('[data-detail-main-image]');
  var skuEl = document.querySelector('[data-detail-sku]');
  var titleEl = document.querySelector('[data-detail-title]');
  var sizeLabelEl = document.querySelector('[data-detail-size-label]');
  var finishLabelEl = document.querySelector('[data-detail-finish-label]');
  var specsSizeEl = document.querySelector('[data-detail-spec-size]');
  var specsThicknessEl = document.querySelector('[data-detail-spec-thickness]');
  var specsDeliveryEl = document.querySelector('[data-detail-spec-delivery]');
  var breadcrumbCategoryEl = document.querySelector('[data-detail-breadcrumb-category]');
  var breadcrumbTitleEl = document.querySelector('[data-detail-breadcrumb-title]');
  var quantityEl = document.querySelector('[data-detail-quantity]');
  var decrementEl = document.querySelector('[data-detail-quantity-decrement]');

  function toFa(value) {
    return window.ChoobaraToFa
      ? window.ChoobaraToFa(value)
      : String(value).replace(/[0-9]/g, function (digit) {
        return '۰۱۲۳۴۵۶۷۸۹'[Number(digit)];
      });
  }

  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function detailUrl(id) {
    return window.ChoobaraUrl('/pages/product-detail/?id=' + encodeURIComponent(id));
  }

  function thicknessOption(value) {
    if (!hasVariants) return null;
    return detail.thicknesses.find(function (option) {
      return option.value === value;
    });
  }

  function selectedVariant() {
    if (!hasVariants) return product;
    return data.inquiryProducts.find(function (item) {
      return item.variantOf === product.id &&
        item.thickness === state.thickness &&
        item.finishId === state.finish;
    });
  }

  function renderThicknessOptions() {
    var container = document.querySelector('[data-detail-thicknesses]');
    if (!container) return;
    if (!hasVariants) {
      container.innerHTML = '';
      return;
    }

    container.innerHTML = detail.thicknesses.map(function (option) {
      var active = option.value === state.thickness;
      return (
        '<button class="product-detail__choice' + (active ? ' is-active' : '') +
        '" type="button" data-detail-thickness="' + option.value +
        '" aria-pressed="' + (active ? 'true' : 'false') + '">' +
        escapeHtml(option.label) + ' میل</button>'
      );
    }).join('');
  }

  function renderFinishOptions() {
    var container = document.querySelector('[data-detail-finishes]');
    if (!container) return;
    if (!hasVariants) {
      container.innerHTML = '';
      return;
    }

    container.innerHTML = detail.finishes.map(function (finish) {
      var active = finish.id === state.finish;
      return (
        '<button class="product-detail__choice' + (active ? ' is-active' : '') +
        '" type="button" data-detail-finish="' + escapeHtml(finish.id) +
        '" aria-pressed="' + (active ? 'true' : 'false') + '">' +
        escapeHtml(finish.label) + '</button>'
      );
    }).join('');
  }

  function renderVariant() {
    var variant = selectedVariant();
    var option = hasVariants ? thicknessOption(state.thickness) : null;
    var finish = hasVariants && detail.finishes.find(function (item) {
      return item.id === state.finish;
    });

    if (!variant || (hasVariants && (!option || !finish))) {
      console.error('Invalid product detail selection for: ' + product.id);
      return;
    }

    var title = hasVariants
      ? 'MDF خام ' + option.label + ' میل استاندارد'
      : product.title;
    var thickness = hasVariants ? option.value : product.thickness;
    var size = hasVariants ? option.size : product.size;
    var sku = hasVariants ? option.sku : product.sku;

    if (skuEl) skuEl.textContent = sku || product.id.toUpperCase();
    if (titleEl) titleEl.textContent = title;
    if (breadcrumbTitleEl) breadcrumbTitleEl.textContent = title;
    if (sizeLabelEl) {
      sizeLabelEl.textContent = toFa(thickness) + ' میل (' + size + ')';
    }
    if (finishLabelEl && finish) finishLabelEl.textContent = finish.label;
    if (specsSizeEl) specsSizeEl.textContent = size + ' سانتی‌متر';
    if (specsThicknessEl) specsThicknessEl.textContent = toFa(thickness) + ' میلی‌متر';
    if (specsDeliveryEl) specsDeliveryEl.textContent = product.delivery;
    document.title = title + ' | چوب‌آرا';

    renderThicknessOptions();
    renderFinishOptions();
  }

  function renderGallery() {
    var container = document.querySelector('[data-detail-thumbnails]');
    if (!container || !mainImage) return;

    var image = detail.gallery[state.imageIndex];
    if (image && mainImage.getAttribute('src') !== image.src) {
      mainImage.onload = function () {
        mainImage.classList.remove('is-changing');
        mainImage.onload = null;
        mainImage.onerror = null;
      };
      mainImage.onerror = function () {
        mainImage.classList.remove('is-changing');
        mainImage.onload = null;
        mainImage.onerror = null;
        console.error('Could not load product image: ' + image.src);
      };
      mainImage.classList.add('is-changing');
      mainImage.src = image.src;
      mainImage.alt = image.alt;
    }

    container.innerHTML = detail.gallery.map(function (item, index) {
      var active = index === state.imageIndex;
      return (
        '<button class="product-detail__thumbnail' + (active ? ' is-active' : '') +
        '" type="button" data-detail-thumb="' + index +
        '" aria-label="نمایش تصویر ' + toFa(index + 1) +
        '" aria-pressed="' + (active ? 'true' : 'false') + '">' +
        '<img src="' + escapeHtml(item.src) + '" alt="" width="1184" height="880" loading="lazy">' +
        '</button>'
      );
    }).join('');
  }

  function relatedProducts() {
    var ids = detail.relatedIds || [];
    var items = ids.map(function (id) {
      return data.products.find(function (candidate) {
        return candidate.id === id;
      });
    }).filter(Boolean);

    if (!items.length) {
      items = data.products.filter(function (candidate) {
        return candidate.id !== product.id && candidate.group === product.group;
      });
    }
    if (!items.length) {
      items = data.products.filter(function (candidate) {
        return candidate.id !== product.id;
      });
    }
    return items.slice(0, 2);
  }

  function renderRelated() {
    var container = document.querySelector('[data-detail-related]');
    if (!container) return;

    container.innerHTML = relatedProducts().map(function (item) {
      return (
        '<article class="product-detail__related-card">' +
        '<a class="product-detail__related-link" href="' + detailUrl(item.id) +
        '" aria-label="مشاهده جزئیات ' + escapeHtml(item.title) + '"></a>' +
        '<div class="product-detail__related-image">' +
        '<img src="' + escapeHtml(item.image) + '" alt="" width="1184" height="880" loading="lazy">' +
        '</div>' +
        '<div class="product-detail__related-copy">' +
        '<div>' +
        '<p class="product-detail__related-meta">' + escapeHtml(item.brand) + ' · ' +
        toFa(item.thickness) + ' میل</p>' +
        '<h3 class="product-detail__related-title">' + escapeHtml(item.title) + '</h3>' +
        '<p class="product-detail__related-note">' + escapeHtml(item.size) + ' · ' +
        escapeHtml(item.delivery) + '</p>' +
        '</div>' +
        '<button class="product-detail__related-add" type="button" data-add-to-inquiry="' +
        escapeHtml(item.id) + '"' + (item.status === 'unavailable' ? ' disabled' : '') +
        ' aria-label="افزودن ' + escapeHtml(item.title) + ' به لیست استعلام">' +
        '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>' +
        '<span class="pcard__add-label">افزودن به استعلام</span>' +
        '<span class="pcard__add-label pcard__add-label--short">استعلام</span>' +
        '</button>' +
        '</div>' +
        '</article>'
      );
    }).join('');
  }

  function renderQuantity() {
    if (quantityEl) quantityEl.textContent = toFa(state.quantity) + ' ورق';
    if (decrementEl) decrementEl.disabled = state.quantity <= 1;
  }

  function bindEvents() {
    var thicknessContainer = document.querySelector('[data-detail-thicknesses]');
    var finishContainer = document.querySelector('[data-detail-finishes]');
    var thumbnails = document.querySelector('[data-detail-thumbnails]');
    var specsToggle = document.querySelector('[data-detail-specs-toggle]');
    var specsPanel = document.querySelector('[data-detail-specs-panel]');

    if (thicknessContainer) {
      thicknessContainer.addEventListener('click', function (event) {
        var button = event.target.closest('[data-detail-thickness]');
        if (!button) return;
        var value = Number(button.getAttribute('data-detail-thickness'));
        if (!thicknessOption(value)) {
          console.error('Unknown product thickness: ' + value);
          return;
        }
        state.thickness = value;
        renderVariant();
      });
    }

    if (finishContainer) {
      finishContainer.addEventListener('click', function (event) {
        var button = event.target.closest('[data-detail-finish]');
        if (!button) return;
        var id = button.getAttribute('data-detail-finish');
        if (!hasVariants || !detail.finishes.some(function (finish) {
          return finish.id === id;
        })) {
          console.error('Unknown product finish: ' + id);
          return;
        }
        state.finish = id;
        renderVariant();
      });
    }

    if (thumbnails) {
      thumbnails.addEventListener('click', function (event) {
        var button = event.target.closest('[data-detail-thumb]');
        if (!button) return;
        var index = Number(button.getAttribute('data-detail-thumb'));
        if (!Number.isInteger(index) || !detail.gallery[index]) {
          console.error('Unknown product image index: ' + index);
          return;
        }
        if (index === state.imageIndex) return;
        state.imageIndex = index;
        renderGallery();
      });
    }

    if (specsToggle && specsPanel) {
      specsToggle.addEventListener('click', function () {
        var expanded = specsToggle.getAttribute('aria-expanded') === 'true';
        specsToggle.setAttribute('aria-expanded', expanded ? 'false' : 'true');
        specsPanel.setAttribute('aria-hidden', expanded ? 'true' : 'false');
        if (expanded) specsPanel.setAttribute('inert', '');
        else specsPanel.removeAttribute('inert');
        specsPanel.classList.toggle('is-open', !expanded);
      });
    }

    var increment = document.querySelector('[data-detail-quantity-increment]');
    var decrement = document.querySelector('[data-detail-quantity-decrement]');
    if (increment) {
      increment.addEventListener('click', function () {
        state.quantity += 1;
        renderQuantity();
      });
    }
    if (decrement) {
      decrement.addEventListener('click', function () {
        if (state.quantity > 1) state.quantity -= 1;
        renderQuantity();
      });
    }

    var addButton = document.querySelector('[data-detail-add]');
    if (addButton) {
      addButton.addEventListener('click', function () {
        var variant = selectedVariant();
        var inquiryButton = document.querySelector('[data-inquiry-open]');
        if (!variant || !window.ChoobaraInquiry || !inquiryButton) {
          console.error('Product detail inquiry controls are unavailable.');
          return;
        }
        window.ChoobaraInquiry.add(variant.id, state.quantity);
        inquiryButton.click();
      });
    }
  }

  var brandEl = document.querySelector('[data-detail-brand]');
  var categoryEl = document.querySelector('[data-detail-category]');
  var descriptionEl = document.querySelector('[data-detail-description]');
  var availabilityEl = document.querySelector('[data-detail-availability]');
  var availabilityBadgeEl = document.querySelector('.product-detail__availability');
  var manufacturerEl = document.querySelector('[data-detail-manufacturer]');
  var deliveryNoteEl = document.querySelector('[data-detail-delivery-note]');
  var deliveryTitleEl = document.querySelector('[data-detail-delivery-title]');
  var optionsEl = document.querySelector('[data-detail-options]');
  var addButton = document.querySelector('[data-detail-add]');
  var incrementButton = document.querySelector('[data-detail-quantity-increment]');

  if (brandEl) brandEl.textContent = product.brand;
  if (categoryEl) categoryEl.textContent = category ? category.title : '';
  if (breadcrumbCategoryEl) breadcrumbCategoryEl.textContent = category ? category.title : '';
  if (descriptionEl) descriptionEl.textContent = detail.description || product.desc;
  if (availabilityEl) {
    availabilityEl.textContent = detail.availability || (status && status.label) || product.delivery;
  }
  if (availabilityBadgeEl) {
    availabilityBadgeEl.classList.toggle('product-detail__availability--partner', product.status === 'partner');
    availabilityBadgeEl.classList.toggle('product-detail__availability--unavailable', product.status === 'unavailable');
  }
  if (manufacturerEl) manufacturerEl.textContent = detail.manufacturer || product.brand;
  if (deliveryNoteEl) deliveryNoteEl.textContent = detail.deliveryNote || product.delivery;
  if (deliveryTitleEl) {
    deliveryTitleEl.textContent = product.status === 'available'
      ? 'بارگیری فوری از انبار خاوران'
      : (status ? status.label : product.delivery);
  }
  if (optionsEl) optionsEl.hidden = !hasVariants;

  if (product.status === 'unavailable') {
    if (addButton) {
      addButton.disabled = true;
      addButton.querySelector('span:last-child').textContent = 'ناموجود';
    }
    if (incrementButton) incrementButton.disabled = true;
  }

  renderVariant();
  renderGallery();
  renderRelated();
  renderQuantity();
  bindEvents();
})();
