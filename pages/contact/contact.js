/* ============================================================
   چوب‌آرا | اسکریپت صفحه تماس
   - اطلاعات تماس را از contact-info.js می‌خواند (بدون مقدار ساختگی).
   - لیست استعلام را از inquiry-store.js می‌خواند؛ همان‌جا قابل
     ویرایش تعداد، حذف و پاک‌کردن است.
   - فرم، متن کامل درخواست را می‌سازد. چون هنوز سرویس ارسال آنلاین
     وصل نشده، موفقیت جعلی نشان نمی‌دهد؛ متن را برای کپی (و اگر
     شماره واتساپ ثبت شده باشد، ارسال در واتساپ) آماده می‌کند.
   ============================================================ */

(function () {
  'use strict';

  var toFa = window.ChoobaraToFa || function (value) {
    return String(value);
  };

  var ICON_TRASH =
    '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">' +
    '<path d="M5 7h14M9 7V5h6v2M7 7l1 12h8l1-12"/></svg>';

  function contactApi() {
    return window.ChoobaraContact || null;
  }

  /* ---------- اطلاعات تماس ---------- */
  function fillContactInfo() {
    var api = contactApi();
    var data = (api ? api.data() : window.CHOOBARA_CONTACT) || {};
    var pending = (api && api.pendingPhoneText) || 'شماره تماس ثبت نشده است';

    document.querySelectorAll('[data-contact]').forEach(function (el) {
      var key = el.getAttribute('data-contact');
      if (data[key]) el.textContent = data[key];
    });

    var phoneRow = document.querySelector('[data-contact-link="phone"]');
    if (phoneRow) {
      var tel = api ? api.telHref() : '';
      var phoneValue = phoneRow.querySelector('[data-contact-value="phone"]');
      if (tel) {
        phoneRow.setAttribute('href', tel);
        phoneRow.classList.remove('contact-row--pending');
        if (phoneValue) phoneValue.textContent = data.phone || '';
      } else {
        phoneRow.removeAttribute('href');
        phoneRow.classList.add('contact-row--pending');
        if (phoneValue) phoneValue.textContent = pending;
      }
    }

    var waRow = document.querySelector('[data-contact-link="whatsapp"]');
    if (waRow) {
      var wa = api ? api.whatsappHref() : '';
      var waValue = waRow.querySelector('[data-contact-value="whatsapp"]');
      if (wa) {
        waRow.setAttribute('href', wa);
        waRow.setAttribute('target', '_blank');
        waRow.setAttribute('rel', 'noopener');
        waRow.classList.remove('contact-row--pending');
        if (waValue) waValue.textContent = 'واتساپ فروش چوب‌آرا';
      } else {
        waRow.removeAttribute('href');
        waRow.removeAttribute('target');
        waRow.removeAttribute('rel');
        waRow.classList.add('contact-row--pending');
        if (waValue) waValue.textContent = 'شماره واتساپ ثبت نشده است';
      }
    }

    var map = document.querySelector('[data-contact-link="map"]');
    if (map) {
      if (data.mapUrl) {
        map.setAttribute('href', data.mapUrl);
        map.hidden = false;
      } else {
        map.removeAttribute('href');
        map.hidden = true;
      }
    }
  }

  /* ---------- لیست استعلام داخل فرم ---------- */
  function inquiryItemHtml(product) {
    var meta = [
      product.brand,
      product.thickness ? toFa(product.thickness) + ' میل' : '',
      product.finish,
      product.size,
      product.sku ? 'کد ' + product.sku : ''
    ].filter(Boolean).join(' · ');
    var title = product.title;

    return (
      '<li class="inquiry-item contact-inquiry__item">' +
      '<img class="inquiry-item__thumb" src="' + product.image + '" alt="" width="1184" height="880" loading="lazy">' +
      '<div class="inquiry-item__body">' +
      '<p class="inquiry-item__title">' + title + '</p>' +
      '<p class="inquiry-item__meta num">' + meta + '</p>' +
      '<div class="contact-inquiry__qty">' +
      '<button class="contact-inquiry__step" type="button" data-qty-dec="' + product.id + '" ' +
      'aria-label="کاهش تعداد ' + title + '">−</button>' +
      '<span class="contact-inquiry__count num" data-qty-value="' + product.id + '">' + toFa(product.quantity) + '</span>' +
      '<button class="contact-inquiry__step" type="button" data-qty-inc="' + product.id + '" ' +
      'aria-label="افزایش تعداد ' + title + '">+</button>' +
      '<span class="contact-inquiry__unit">ورق</span>' +
      '</div>' +
      '</div>' +
      '<button class="inquiry-item__remove contact-inquiry__remove" type="button" ' +
      'data-inquiry-remove="' + product.id + '" aria-label="حذف ' + title + ' از لیست استعلام">' + ICON_TRASH + '</button>' +
      '</li>'
    );
  }

  function renderInquiry() {
    var box = document.querySelector('[data-contact-inquiry]');
    if (!box || !window.ChoobaraInquiry) return;

    var items = window.ChoobaraInquiry.items();
    var total = window.ChoobaraInquiry.count();

    if (!items.length) {
      box.innerHTML =
        '<div class="contact-inquiry__empty">' +
        '<p class="contact-inquiry__empty-title">لیست استعلام شما خالی است.</p>' +
        '<p class="contact-inquiry__empty-text">هر ورقی را که قیمت آن را می‌خواهید از کاتالوگ انتخاب کنید تا همراه این درخواست ارسال شود.</p>' +
        '<a class="btn btn--secondary btn--sm" href="' + window.ChoobaraUrl('/pages/products/') + '">رفتن به کاتالوگ محصولات</a>' +
        '</div>';
      return;
    }

    box.innerHTML =
      '<div class="contact-inquiry__head">' +
      '<h3 class="contact-inquiry__title">لیست ورق‌های درخواستی</h3>' +
      '<span class="contact-inquiry__total num">' + toFa(total) + ' ورق</span>' +
      '</div>' +
      '<ul class="inquiry-list contact-inquiry__list">' + items.map(inquiryItemHtml).join('') + '</ul>' +
      '<button class="contact-inquiry__clear" type="button" data-inquiry-clear>پاک کردن لیست</button>';
  }

  function focusInside(selector) {
    var box = document.querySelector('[data-contact-inquiry]');
    if (!box) return;
    var target = selector ? box.querySelector(selector) : null;
    if (target) target.focus();
    else box.focus();
  }

  function bindInquiry() {
    var box = document.querySelector('[data-contact-inquiry]');
    if (!box) return;
    if (box.dataset.bound === 'true') return;
    box.dataset.bound = 'true';

    box.addEventListener('click', function (event) {
      var store = window.ChoobaraInquiry;
      if (!store) return;

      var inc = event.target.closest('[data-qty-inc]');
      var dec = event.target.closest('[data-qty-dec]');
      var remove = event.target.closest('[data-inquiry-remove]');
      var clear = event.target.closest('[data-inquiry-clear]');

      if (inc) {
        var incId = inc.getAttribute('data-qty-inc');
        store.add(incId, 1);
        focusInside('[data-qty-inc="' + incId + '"]');
      } else if (dec) {
        var decId = dec.getAttribute('data-qty-dec');
        store.decrement(decId);
        focusInside(store.has(decId) ? '[data-qty-dec="' + decId + '"]' : '[data-inquiry-clear]');
      } else if (remove) {
        store.remove(remove.getAttribute('data-inquiry-remove'));
        focusInside();
      } else if (clear) {
        store.clear();
        focusInside();
      }
    });
  }

  /* ---------- ساخت متن درخواست ---------- */
  function formValue(form, name) {
    var field = form.elements[name];
    return field && field.value ? field.value.trim() : '';
  }

  function composeRequest(form) {
    var name = formValue(form, 'name');
    var phone = formValue(form, 'phone');
    var message = formValue(form, 'message');
    var store = window.ChoobaraInquiry;
    var items = store ? store.items() : [];
    var total = store ? store.count() : 0;

    var lines = ['درخواست استعلام قیمت — چوب‌آرا', ''];
    if (name) lines.push('نام / نام کارگاه: ' + name);
    if (phone) lines.push('شماره تماس: ' + phone);
    if (message) lines.push('توضیحات: ' + message);

    if (items.length) {
      lines.push('', 'لیست ورق‌های درخواستی:');
      items.forEach(function (item, index) {
        var info = [
          item.brand,
          item.thickness ? toFa(item.thickness) + ' میل' : '',
          item.finish,
          item.size,
          item.sku ? 'کد ' + item.sku : ''
        ].filter(Boolean).join(' · ');
        lines.push(
          toFa(index + 1) + ') ' + item.title +
          (info ? ' — ' + info : '') +
          ' — ' + toFa(item.quantity) + ' ورق'
        );
      });
      lines.push('مجموع: ' + toFa(total) + ' ورق');
    } else {
      lines.push('', 'لیست استعلام: هنوز ورقی انتخاب نشده است.');
    }

    lines.push('', 'لطفاً قیمت روز و موجودی این موارد را اعلام کنید.');
    return lines.join('\n');
  }

  function bindForm() {
    var form = document.getElementById('contact-callback-form');
    var result = document.querySelector('[data-contact-result]');
    if (!form || !result) return;
    if (form.dataset.bound === 'true') return;
    form.dataset.bound = 'true';

    var preview = result.querySelector('[data-contact-preview]');
    var note = result.querySelector('[data-contact-note]');
    var waLink = result.querySelector('[data-contact-whatsapp-send]');
    var feedback = result.querySelector('[data-contact-feedback]');
    var copyBtn = result.querySelector('[data-contact-copy]');

    function hideResult() {
      result.hidden = true;
      if (feedback) feedback.textContent = '';
    }

    form.addEventListener('submit', function (event) {
      event.preventDefault();
      if (!preview) return;

      var text = composeRequest(form);
      var api = contactApi();
      var wa = api ? api.whatsappHref(text) : '';

      preview.value = text;
      if (feedback) feedback.textContent = '';
      if (note) {
        note.textContent = wa
          ? 'متن درخواست آماده شد. برای ثبت، آن را در واتساپ برای ما بفرستید یا کپی کنید.'
          : 'ارسال آنلاین فرم هنوز فعال نیست. متن درخواست را کپی کنید و از راه‌های تماس برای ما بفرستید.';
      }
      if (waLink) {
        if (wa) {
          waLink.href = wa;
          waLink.hidden = false;
        } else {
          waLink.removeAttribute('href');
          waLink.hidden = true;
        }
      }
      result.hidden = false;
    });

    form.addEventListener('input', function () {
      if (!result.hidden) hideResult();
    });

    if (copyBtn && preview) {
      copyBtn.addEventListener('click', function () {
        var text = preview.value;
        if (!text) return;

        function done(ok) {
          if (!ok) {
            preview.focus();
            preview.select();
          }
          if (feedback) {
            feedback.textContent = ok
              ? 'متن درخواست کپی شد.'
              : 'کپی خودکار ممکن نشد. متن انتخاب شد؛ آن را دستی کپی کنید.';
          }
        }

        function legacyCopy() {
          var ok = false;
          try {
            preview.focus();
            preview.select();
            ok = document.execCommand('copy');
          } catch (error) {
            ok = false;
          }
          done(ok);
        }

        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text).then(function () {
            done(true);
          }, legacyCopy);
        } else {
          legacyCopy();
        }
      });
    }
  }

  function initContactPage() {
    fillContactInfo();
    bindInquiry();
    renderInquiry();
    bindForm();

    document.addEventListener('inquiry:change', function () {
      renderInquiry();
      var result = document.querySelector('[data-contact-result]');
      if (result) result.hidden = true;
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initContactPage);
  } else {
    initContactPage();
  }
})();
