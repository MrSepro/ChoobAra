/* ============================================================
   CHOOBARA DESIGN SYSTEM PLAYGROUND
   Preview-only interactions. No production business logic.
   ES5-compatible to match the current project architecture.
   ============================================================ */
(function () {
  'use strict';

  var STORAGE_KEY = 'choobara-ds-palette';
  var allowedPalettes = ['a', 'b', 'c'];
  var root = document.documentElement;

  function isAllowedPalette(value) {
    return allowedPalettes.indexOf(value) !== -1;
  }

  function setPalette(name, persist) {
    var palette = isAllowedPalette(name) ? name : 'a';
    root.setAttribute('data-palette', palette);

    var buttons = document.querySelectorAll('[data-palette-set]');
    Array.prototype.forEach.call(buttons, function (button) {
      var active = button.getAttribute('data-palette-set') === palette;
      button.setAttribute('aria-pressed', active ? 'true' : 'false');
    });

    if (persist) savePalette(palette);
  }

  function readPalette() {
    try {
      var saved = window.localStorage.getItem(STORAGE_KEY);
      return isAllowedPalette(saved) ? saved : 'a';
    } catch (error) {
      return 'a';
    }
  }

  function savePalette(name) {
    try {
      window.localStorage.setItem(STORAGE_KEY, name);
    } catch (error) {
      /* Storage may be unavailable in private browsing. */
    }
  }

  function bindPaletteSwitch() {
    var buttons = document.querySelectorAll('[data-palette-set]');
    Array.prototype.forEach.call(buttons, function (button) {
      button.addEventListener('click', function () {
        setPalette(button.getAttribute('data-palette-set'), true);
      });
    });
    setPalette(readPalette(), false);
  }

  function bindViewportReadout() {
    var widthOut = document.querySelector('[data-viewport-w]');
    var hintOut = document.querySelector('[data-viewport-hint]');
    if (!widthOut) return;

    function update() {
      var width = window.innerWidth || document.documentElement.clientWidth;
      widthOut.textContent = width + 'px';
      if (hintOut) {
        if (width >= 1280) hintOut.textContent = 'دسکتاپ';
        else if (width >= 768) hintOut.textContent = 'تبلت';
        else if (width >= 390) hintOut.textContent = 'موبایل';
        else hintOut.textContent = 'نمایشگر کوچک';
      }
    }

    update();
    window.addEventListener('resize', update);
    window.addEventListener('orientationchange', update);
    if (typeof window.ResizeObserver === 'function') {
      new window.ResizeObserver(update).observe(document.documentElement);
    }
  }

  function bindGallery() {
    var main = document.querySelector('[data-gallery-main]');
    var buttons = document.querySelectorAll('[data-gallery-target]');
    if (!main || !buttons.length) return;

    Array.prototype.forEach.call(buttons, function (button) {
      button.addEventListener('click', function () {
        var variant = button.getAttribute('data-gallery-target');
        if (!variant) return;
        main.className = 'ds-gallery__main ds-product-media ds-product-media--' + variant;
        main.setAttribute('data-gallery-current', variant);
        main.innerHTML = '<span>' + button.textContent.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;') + ' · پیش‌نمایش نمونه</span>';
        Array.prototype.forEach.call(buttons, function (item) {
          var active = item === button;
          item.classList.toggle('is-selected', active);
          item.setAttribute('aria-pressed', active ? 'true' : 'false');
        });
      });
    });
  }

  function bindTabs() {
    var groups = document.querySelectorAll('[data-tabs]');
    Array.prototype.forEach.call(groups, function (group) {
      var tabs = group.querySelectorAll('[data-tab-button]');
      var panels = group.querySelectorAll('[data-tab-panel]');

      function activate(tab, moveFocus) {
        var key = tab.getAttribute('data-tab-button');
        Array.prototype.forEach.call(tabs, function (item) {
          var active = item === tab;
          item.setAttribute('aria-selected', active ? 'true' : 'false');
          item.setAttribute('tabindex', active ? '0' : '-1');
        });
        Array.prototype.forEach.call(panels, function (panel) {
          panel.hidden = panel.getAttribute('data-tab-panel') !== key;
        });
        if (moveFocus) tab.focus();
      }

      Array.prototype.forEach.call(tabs, function (tab, index) {
        tab.addEventListener('click', function () { activate(tab, false); });
        tab.addEventListener('keydown', function (event) {
          var next = index;
          if (event.key === 'ArrowLeft' || event.key === 'ArrowDown') next = (index + 1) % tabs.length;
          else if (event.key === 'ArrowRight' || event.key === 'ArrowUp') next = (index - 1 + tabs.length) % tabs.length;
          else if (event.key === 'Home') next = 0;
          else if (event.key === 'End') next = tabs.length - 1;
          else return;
          event.preventDefault();
          activate(tabs[next], true);
        });
      });
    });
  }

  function bindDialogs() {
    var openers = document.querySelectorAll('[data-dialog-open]');
    Array.prototype.forEach.call(openers, function (opener) {
      opener.addEventListener('click', function () {
        var id = opener.getAttribute('data-dialog-open');
        var dialog = document.getElementById(id);
        if (!dialog) return;
        if (typeof dialog.showModal === 'function') dialog.showModal();
        else dialog.setAttribute('open', 'open');
      });
    });

    var closers = document.querySelectorAll('[data-dialog-close]');
    Array.prototype.forEach.call(closers, function (closer) {
      closer.addEventListener('click', function () {
        var dialog = closer.closest ? closer.closest('dialog') : null;
        if (!dialog) return;
        if (typeof dialog.close === 'function') dialog.close();
        else dialog.removeAttribute('open');
      });
    });
  }


  function bindMobileDemoToggle() {
    var toggle = document.querySelector('[data-mobile-demo-toggle]');
    var panel = document.querySelector('[data-mobile-demo-panel]');
    if (!toggle || !panel) return;
    toggle.addEventListener('click', function () {
      var expanded = toggle.getAttribute('aria-expanded') === 'true';
      toggle.setAttribute('aria-expanded', expanded ? 'false' : 'true');
      panel.hidden = expanded;
      toggle.textContent = expanded ? 'باز کردن منو' : 'بستن منو';
    });
  }

  function bindDemoForms() {
    var forms = document.querySelectorAll('[data-demo-form]');
    Array.prototype.forEach.call(forms, function (form) {
      form.addEventListener('submit', function (event) {
        event.preventDefault();
        var feedback = form.querySelector('.ds-form-feedback');
        if (feedback) {
          feedback.textContent = 'این فرم نمایشی است؛ هیچ اطلاعاتی ارسال یا ذخیره نشد.';
          feedback.setAttribute('data-state', 'success');
        }
      });
    });
  }

  function bindCopyButtons() {
    var buttons = document.querySelectorAll('[data-copy-value]');
    Array.prototype.forEach.call(buttons, function (button) {
      button.addEventListener('click', function () {
        var value = button.getAttribute('data-copy-value') || '';
        var original = button.textContent;
        if (navigator.clipboard && window.isSecureContext) {
          navigator.clipboard.writeText(value).then(function () {
            button.textContent = 'کپی شد';
            window.setTimeout(function () { button.textContent = original; }, 1200);
          }).catch(function () {
            button.textContent = 'کپی نشد';
          });
        } else {
          button.textContent = 'در این محیط کپی در دسترس نیست';
          window.setTimeout(function () { button.textContent = original; }, 1600);
        }
      });
    });
  }

  function bindActiveAnchor() {
    var links = document.querySelectorAll('.ds-sidebar__nav a');
    if (!('IntersectionObserver' in window)) return;
    var sections = [];
    Array.prototype.forEach.call(links, function (link) {
      var id = link.getAttribute('href');
      var section = id && id.charAt(0) === '#' ? document.querySelector(id) : null;
      if (section) sections.push({ section: section, link: link });
    });

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        sections.forEach(function (item) {
          if (item.section === entry.target) item.link.setAttribute('aria-current', 'location');
          else item.link.removeAttribute('aria-current');
        });
      });
    }, { rootMargin: '-20% 0px -65% 0px' });
    sections.forEach(function (item) { observer.observe(item.section); });
  }

  function init() {
    bindPaletteSwitch();
    bindViewportReadout();
    bindGallery();
    bindTabs();
    bindDialogs();
    bindMobileDemoToggle();
    bindDemoForms();
    bindCopyButtons();
    bindActiveAnchor();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
