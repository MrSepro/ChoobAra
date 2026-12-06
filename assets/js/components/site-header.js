/* ============================================================
   چوب‌آرا | کامپوننت هدر (site-header.js)
   هدر و ظاهرش هر دو همین‌جا معرفی می‌شوند؛ صفحات فقط یک عنصر
   <header data-component="site-header"> دارند و بس.
   برای تغییر منو، فقط آرایه NAV_LINKS را ویرایش کنید.
   ============================================================ */

(function () {
  'use strict';

  /* منوی اصلی سایت — ترتیب همین آرایه، ترتیب نمایش است.
     match: مسیرهایی که این آیتم را «صفحه فعلی» حساب می‌کنند.
     (برای صفحات زیرمجموعه، مثل /pages/products/mdf/، کافی است
      مسیر با match شروع شود.) */
  var NAV_LINKS = [
    { href: '/pages/home/', label: 'خانه', match: ['/', '/pages/home/'] },
    { href: '/pages/products/', label: 'محصولات', match: ['/pages/products/'] },
    { href: '/pages/contact/', label: 'تماس و استعلام', match: ['/pages/contact/'] }
  ];

  /* آیا این آیتم مربوط به صفحه‌ای است که الان باز است؟ */
  function isCurrent(link, pathname) {
    var matches = link.match || [link.href];
    for (var i = 0; i < matches.length; i++) {
      var target = matches[i];
      // ریشه («/») فقط دقیقاً خانه است، نه هر صفحه‌ای.
      if (target === '/') {
        if (pathname === '/') return true;
      } else if (pathname === target || pathname.indexOf(target) === 0) {
        return true;
      }
    }
    return false;
  }

  /* ساخت HTML هدر (کلاس‌ها در site-header.css تعریف شده‌اند) */
  function render() {
    var pathname = window.location.pathname;

    var items = NAV_LINKS.map(function (link) {
      var current = isCurrent(link, pathname) ? ' aria-current="page"' : '';
      return (
        '          <li><a href="' + link.href + '"' + current + '>' +
        link.label +
        '</a></li>\n'
      );
    }).join('');

    return (
      '    <div class="container site-header__inner">\n' +
      '      <a class="brand" href="/pages/home/">چوب‌آرا <span>Choobara</span></a>\n' +
      '      <button class="nav-toggle" type="button" data-nav-toggle aria-expanded="false" aria-controls="site-nav">منو</button>\n' +
      '      <nav class="site-nav" id="site-nav" data-nav aria-label="منوی اصلی">\n' +
      '        <ul>\n' +
      items +
      '        </ul>\n' +
      '      </nav>\n' +
      '    </div>\n'
    );
  }

  window.ChoobaraComponents = window.ChoobaraComponents || {};
  window.ChoobaraComponents['site-header'] = {
    /* ظاهرش در assets/css/components/site-header.css است
       که با assets/css/components.css در صفحه لینک شده. */
    render: render
  };
})();
