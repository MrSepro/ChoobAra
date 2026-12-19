/* ============================================================
   چوب‌آرا | اطلاعات تماس کسب‌وکار (contact-info.js)
   تنها منبع شماره تلفن، واتساپ، نقشه، آدرس و ساعات کاری.
   هر مقدار تأییدنشده خالی می‌ماند تا سایت آن را «ثبت نشده»
   نشان دهد و لینک ساختگی نسازد. برای فعال‌کردن هر مورد،
   فقط مقدار همان کلید را پر کن:
     phone: '021-00000000'        شماره برای نمایش
     phoneHref: '+982100000000'   شماره برای لینک tel
     whatsapp: '989120000000'     کد کشور بدون + و بدون صفر
     mapUrl: 'https://...'        لینک نقشه (گوگل یا نشان)
   ============================================================ */

(function () {
  'use strict';

  window.CHOOBARA_CONTACT = {
    phone: '',
    phoneHref: '',
    whatsapp: '',
    mapUrl: '',
    address: 'تهران، جاده خاوران، محدوده بازار چوب و متریال، انبار مرکزی چوب‌آرا',
    addressShort: 'تهران، خاوران',
    hours: 'شنبه تا پنجشنبه، ۸ تا ۱۸'
  };

  window.ChoobaraContact = {
    pendingPhoneText: 'شماره تماس ثبت نشده است',

    data: function () {
      return window.CHOOBARA_CONTACT || {};
    },

    telHref: function () {
      var c = this.data();
      var number = c.phoneHref || c.phone || '';
      return number ? 'tel:' + String(number).replace(/\s+/g, '') : '';
    },

    whatsappHref: function (text) {
      var c = this.data();
      var number = String(c.whatsapp || '').replace(/\D/g, '');
      if (!number) return '';
      var url = 'https://wa.me/' + number;
      return text ? url + '?text=' + encodeURIComponent(text) : url;
    }
  };
})();
