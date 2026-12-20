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
    renderReviews();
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

  /* ---------- نظرات و تجربه خریداران (متصل به واریانت انتخابی) ---------- */
  var REVIEWS_KEY = 'choobara-reviews:' + product.id;

  function currentVariantMeta() {
    if (!hasVariants) {
      return {
        key: 'base',
        thickness: product.thickness,
        thicknessLabel: toFa(product.thickness) + ' میل',
        finishId: null,
        finishLabel: ''
      };
    }
    var option = thicknessOption(state.thickness);
    var finish = detail.finishes.find(function (item) {
      return item.id === state.finish;
    });
    return {
      key: state.thickness + '-' + state.finish,
      thickness: state.thickness,
      thicknessLabel: option ? option.label + ' میل' : '',
      finishId: state.finish,
      finishLabel: finish ? finish.label : ''
    };
  }

  function variantText(meta) {
    return [meta.thicknessLabel, meta.finishLabel].filter(Boolean).join(' · ');
  }

  function loadReviews() {
    try {
      var stored = JSON.parse(window.localStorage.getItem(REVIEWS_KEY) || '[]');
      if (Array.isArray(stored) && stored.length) return stored;
    } catch (error) {
      /* اگر localStorage در دسترس نبود، لیست خالی برگردانده می‌شود. */
    }
    return [];
  }

  function saveReviews(list) {
    try {
      window.localStorage.setItem(REVIEWS_KEY, JSON.stringify(list));
    } catch (error) {
      console.error('Could not save product review.');
    }
  }

  function formatReviewDate(value) {
    try {
      return new Intl.DateTimeFormat('fa-IR', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      }).format(new Date(value));
    } catch (error) {
      return '';
    }
  }

  function starsText(rating) {
    var full = Math.max(0, Math.min(5, Math.round(rating)));
    return '★★★★★'.slice(0, full) + '☆☆☆☆☆'.slice(0, 5 - full);
  }

  function renderReviewSummary(list) {
    var container = document.querySelector('[data-detail-review-summary]');
    if (!container) return;

    if (!list.length) {
      container.innerHTML =
        '<p class="product-detail__review-summary-title">تجربه خریداران این محصول</p>' +
        '<p class="product-detail__review-empty">هنوز نظری برای این ورق ثبت نشده است.</p>' +
        '<p class="product-detail__review-empty-note">اولین تجربه خرید خود را ثبت کنید.</p>';
      return;
    }

    var total = list.reduce(function (sum, item) {
      return sum + item.rating;
    }, 0);
    var average = Math.round((total / list.length) * 10) / 10;
    var bars = [5, 4, 3, 2, 1].map(function (score) {
      var count = list.filter(function (item) {
        return item.rating === score;
      }).length;
      var percent = Math.round((count / list.length) * 100);
      return (
        '<li class="product-detail__review-bar">' +
        '<span class="product-detail__review-bar-score">' + toFa(score) + '</span>' +
        '<span class="product-detail__review-bar-track"><span class="product-detail__review-bar-fill" style="width: ' +
        percent + '%"></span></span>' +
        '<span class="product-detail__review-bar-count">' + toFa(count) + '</span>' +
        '</li>'
      );
    }).join('');

    container.innerHTML =
      '<p class="product-detail__review-summary-title">تجربه خریداران این محصول</p>' +
      '<div class="product-detail__review-score">' +
      '<strong class="product-detail__review-average">' + toFa(average.toFixed(1)) + '</strong>' +
      '<div class="product-detail__review-score-meta">' +
      '<span class="product-detail__review-stars" aria-label="میانگین ' + toFa(average) +
      ' از ۵">' + starsText(average) + '</span>' +
      '<span class="product-detail__review-score-label">میانگین امتیاز</span>' +
      '<span class="product-detail__review-count">' + toFa(list.length) + ' نظر</span>' +
      '</div>' +
      '</div>' +
      '<ul class="product-detail__review-bars">' + bars + '</ul>';
  }

  function renderReviewList(list) {
    var container = document.querySelector('[data-detail-reviews-list]');
    if (!container) return;

    if (!list.length) {
      container.innerHTML =
        '<p class="product-detail__review-list-empty">هنوز نظری برای این مشخصات ثبت نشده است.</p>';
      return;
    }

    container.innerHTML = list.slice().sort(function (a, b) {
      return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    }).map(function (item) {
      var meta = [item.name];
      if (item.thicknessLabel) meta.push(item.thicknessLabel);
      if (item.finishLabel) meta.push(item.finishLabel);
      if (item.usage) meta.push('کاربرد: ' + item.usage);
      var date = formatReviewDate(item.createdAt);
      return (
        '<article class="product-detail__review-card">' +
        '<div class="product-detail__review-card-head">' +
        '<span class="product-detail__review-stars" aria-label="' + toFa(item.rating) +
        ' از ۵">' + starsText(item.rating) + '</span>' +
        (date ? '<time class="product-detail__review-date" datetime="' +
          escapeHtml(item.createdAt) + '">' + escapeHtml(date) + '</time>' : '') +
        '</div>' +
        '<h4 class="product-detail__review-card-title">' + escapeHtml(item.title) + '</h4>' +
        '<p class="product-detail__review-card-body">' + escapeHtml(item.body) + '</p>' +
        '<p class="product-detail__review-card-meta">' + escapeHtml(meta.join(' · ')) + '</p>' +
        '</article>'
      );
    }).join('');
  }

  function renderReviews() {
    var section = document.querySelector('[data-detail-reviews]');
    if (!section) return;
    var meta = currentVariantMeta();
    var variantEl = document.querySelector('[data-detail-reviews-variant]');
    var formVariantEl = document.querySelector('[data-detail-review-variant]');
    var text = variantText(meta);
    if (variantEl) {
      variantEl.textContent = text ? 'ورق ' + text : '';
      variantEl.hidden = !text;
    }
    if (formVariantEl) {
      formVariantEl.textContent = text || 'این محصول';
    }
    var list = loadReviews().filter(function (item) {
      return item && item.variantKey === meta.key;
    });
    renderReviewSummary(list);
    renderReviewList(list);
  }

  function bindReviewEvents() {
    var formToggle = document.querySelector('[data-detail-review-form-toggle]');
    var formPanel = document.querySelector('[data-detail-review-form-panel]');
    if (formToggle && formPanel) {
      formToggle.addEventListener('click', function () {
        var expanded = formToggle.getAttribute('aria-expanded') === 'true';
        formToggle.setAttribute('aria-expanded', expanded ? 'false' : 'true');
        formPanel.classList.toggle('is-open', !expanded);
        if (expanded) formPanel.setAttribute('inert', '');
        else formPanel.removeAttribute('inert');
      });
    }

    var form = document.querySelector('[data-detail-review-form]');
    if (!form) return;
    var errorEl = form.querySelector('[data-detail-review-error]');
    var successEl = form.querySelector('[data-detail-review-success]');
    var noteEl = form.querySelector('[data-detail-star-note]');

    form.addEventListener('change', function (event) {
      if (event.target.name !== 'detail-review-rating' || !noteEl) return;
      noteEl.textContent = 'امتیاز شما: ' + toFa(event.target.value) + ' از ۵';
    });

    form.addEventListener('submit', function (event) {
      event.preventDefault();
      if (errorEl) errorEl.hidden = true;
      if (successEl) successEl.hidden = true;

      var ratingInput = form.querySelector('input[name="detail-review-rating"]:checked');
      var titleInput = form.querySelector('#review-title');
      var bodyInput = form.querySelector('#review-body');
      var nameInput = form.querySelector('#review-name');
      var usageInput = form.querySelector('#review-usage');
      var title = titleInput ? titleInput.value.trim() : '';
      var body = bodyInput ? bodyInput.value.trim() : '';
      var name = nameInput ? nameInput.value.trim() : '';
      var message = '';
      var invalidField = null;

      if (!ratingInput) {
        message = 'امتیاز را از ۱ تا ۵ انتخاب کنید.';
      } else if (title.length < 3) {
        message = 'عنوان نظر را بنویسید.';
        invalidField = titleInput;
      } else if (body.length < 10) {
        message = 'متن تجربه استفاده را کامل‌تر بنویسید.';
        invalidField = bodyInput;
      } else if (!name) {
        message = 'نام نمایشی را بنویسید.';
        invalidField = nameInput;
      }

      if (message) {
        if (errorEl) {
          errorEl.textContent = message;
          errorEl.hidden = false;
        }
        if (invalidField) invalidField.focus();
        return;
      }

      var meta = currentVariantMeta();
      var list = loadReviews();
      list.push({
        id: 'review-' + Date.now(),
        productId: product.id,
        variantKey: meta.key,
        thickness: meta.thickness,
        thicknessLabel: meta.thicknessLabel,
        finishId: meta.finishId,
        finishLabel: meta.finishLabel,
        rating: Number(ratingInput.value),
        title: title,
        body: body,
        usage: usageInput ? usageInput.value.trim() : '',
        name: name,
        createdAt: new Date().toISOString()
      });
      saveReviews(list);
      form.reset();
      if (noteEl) noteEl.textContent = 'برای ثبت امتیاز روی ستاره بزنید.';
      if (successEl) successEl.hidden = false;
      renderReviews();
    });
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
  bindReviewEvents();
})();
