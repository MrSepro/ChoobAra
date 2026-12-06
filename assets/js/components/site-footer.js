/* ============================================================
   چوب‌آرا | کامپوننت فوتر (site-footer.js)
   فوتر و ظاهرش هر دو همین‌جا معرفی می‌شوند؛ صفحات فقط یک عنصر
   <footer data-component="site-footer"> دارند و بس.
   سال جاری را main.js داخل [data-year] می‌گذارد.
   ============================================================ */

(function () {
  'use strict';

  function render() {
    return (
      '    <div class="container site-footer__inner">\n' +
      '      <p>© <span data-year></span> چوب‌آرا — تمام حقوق محفوظ است.</p>\n' +
      '      <p class="muted">تهران، خاوران</p>\n' +
      '    </div>\n'
    );
  }

  window.ChoobaraComponents = window.ChoobaraComponents || {};
  window.ChoobaraComponents['site-footer'] = {
    /* ظاهرش در assets/css/components/site-footer.css است
       که با assets/css/components.css در صفحه لینک شده. */
    render: render
  };
})();
