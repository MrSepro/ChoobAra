/* ============================================================
   چوب‌آرا | داده‌های مشترک محصولات (data/products.js)
   تنها منبع داده‌ی گروه‌ها، محصولات، برندها و ضخامت‌ها.
   این داده‌ها فعلاً استاتیک‌اند؛ در پیاده‌سازی نهایی می‌توانند از
   API یا خروجی SSR/SSG همان ساختار تغذیه شوند.
   ============================================================ */

(function () {
  'use strict';

  var githubPagesMarker = '/ChoobAra/';
  var base = window.location.pathname.indexOf(githubPagesMarker) === 0
    ? githubPagesMarker
    : '/';

  window.ChoobaraUrl = function (path) {
    return base + String(path || '').replace(/^\/+/, '');
  };

  /* گروه‌های ورق — ترتیب نمایش همین است.
     count در زمان رندر از روی products محاسبه می‌شود. */
  var categories = [
    {
      id: 'mdf',
      title: 'MDF خام و ملامینه',
      note: '۳ تا ۱۸ میل · خام، سفید و رنگی',
      showcaseNote: 'مناسب رنگ و CNC',
      thicknessLabel: '۳ تا ۱۸ میل',
      alt: 'ورق MDF خام و ملامینه',
      image: window.ChoobaraUrl('/assets/img/mdf-raw-18.jpg')
    },
    {
      id: 'gloss',
      title: 'ورق هایگلاس',
      note: 'براق و سوپرمات نمای کابینت',
      showcaseNote: 'براق و سوپرمات',
      thicknessLabel: '۱۸ میل',
      alt: 'ورق هایگلاس براق',
      image: window.ChoobaraUrl('/assets/img/gloss-white-18.jpg')
    },
    {
      id: 'fantoni',
      title: 'ورق فانتونی',
      note: 'روکش خارجی و طرح‌های خاص',
      showcaseNote: 'طرح‌های خاص معماری',
      thicknessLabel: '۸ و ۱۸ میل',
      alt: 'ورق فانتونی',
      image: window.ChoobaraUrl('/assets/img/fantoni-concrete-18.jpg')
    },
    {
      id: 'chipboard',
      title: 'نئوپان',
      note: 'روکش‌دار و خام برای بدنه و سازه',
      showcaseNote: 'بدنه، کمد و قفسه',
      thicknessLabel: '۱۶ میل',
      alt: 'نئوپان خام و ملامینه',
      image: window.ChoobaraUrl('/assets/img/chipboard-white-16.jpg')
    },
    {
      id: 'plywood',
      title: 'تخته چندلایی',
      note: 'مقاوم در برابر فشار و رطوبت',
      showcaseNote: 'سازه و قالب‌بندی',
      thicknessLabel: '۱۸ میل',
      alt: 'تخته چندلایی',
      image: window.ChoobaraUrl('/assets/img/plywood-18.jpg')
    },
    {
      id: 'pvc',
      title: 'PVC و پلیمری',
      note: 'ضد آب برای فضاهای مرطوب',
      showcaseNote: 'ضدآب محیط مرطوب',
      thicknessLabel: '۱۶ میل',
      alt: 'ورق PVC و پلیمری',
      image: window.ChoobaraUrl('/assets/img/pvc-foam-16.jpg')
    }
  ];

  /* وضعیت‌های کارت — فقط همین سه حالت تعریف شده است. */
  var STATUS = {
    available: { label: 'موجود در انبار', short: 'موجود', tone: 'live' },
    partner: { label: 'تأمین از همکار', short: 'همکار', tone: 'partner' },
    unavailable: { label: 'ناموجود', short: 'ناموجود', tone: 'gone' }
  };

  /* محصولات — ترتیب پیش‌فرض نمایش در کاتالوگ. */
  var products = [
    {
      id: 'mdf-raw-18',
      title: 'MDF خام ۱۸ میل استاندارد',
      desc: 'مناسب رنگ، وکیوم و برش CNC کارگاهی',
      brand: 'پاک‌چوب',
      group: 'mdf',
      thickness: 18,
      size: '۱۸۳×۳۶۶',
      status: 'available',
      delivery: 'تحویل فوری خاوران',
      image: window.ChoobaraUrl('/assets/img/mdf-raw-18.jpg'),
      alt: 'ورق MDF خام ۱۸ میل استاندارد',
      featured: true
    },
    {
      id: 'mdf-white-3',
      title: 'فیبر MDF روکش سفید ۳ میل',
      desc: 'مناسب پشت کابینت، کشو و کارهای سبک',
      brand: 'ایزوفام',
      group: 'mdf',
      thickness: 3,
      size: '۱۸۳×۲۴۴',
      status: 'available',
      delivery: 'تحویل فوری خاوران',
      image: window.ChoobaraUrl('/assets/img/mdf-white-3.jpg'),
      alt: 'فیبر MDF روکش سفید ۳ میل',
      featured: false
    },
    {
      id: 'gloss-white-18',
      title: 'هایگلاس سفید براق نمای کابینت',
      desc: 'روکش ضد خش با فیلم محافظ کارخانه‌ای',
      brand: 'پاک‌چوب',
      group: 'gloss',
      thickness: 18,
      size: '۱۲۲×۲۸۰',
      status: 'available',
      delivery: 'تحویل فوری خاوران',
      image: window.ChoobaraUrl('/assets/img/gloss-white-18.jpg'),
      alt: 'ورق هایگلاس سفید براق ۱۸ میل',
      featured: true
    },
    {
      id: 'gloss-supermat-18',
      title: 'ورق سوپرمات طوسی آنتی‌فینگر',
      desc: 'ضد اثر انگشت مخصوص نمای کابینت مدرن',
      brand: 'ایزوفام',
      group: 'gloss',
      thickness: 18,
      size: '۱۲۲×۲۸۰',
      status: 'partner',
      delivery: 'ارسال ۱ تا ۲ روزه',
      image: window.ChoobaraUrl('/assets/img/gloss-supermat-18.jpg'),
      alt: 'ورق سوپرمات طوسی ۱۸ میل',
      featured: false
    },
    {
      id: 'fantoni-concrete-18',
      title: 'ورق فانتونی روکش خارجی طرح بتن',
      desc: 'بافت برجسته و مات مخصوص دکوراسیون مدرن',
      brand: 'فانتونی',
      group: 'fantoni',
      thickness: 18,
      size: '۱۲۲×۲۸۰',
      status: 'partner',
      delivery: 'ارسال ۱ تا ۲ روزه',
      image: window.ChoobaraUrl('/assets/img/fantoni-concrete-18.jpg'),
      alt: 'ورق فانتونی طرح بتن',
      featured: true
    },
    {
      id: 'fantoni-oak-8',
      title: 'ورق فانتونی ۸ میل دیوارکوب بلوط',
      desc: 'مناسب دیوارکوب معماری و روکش درب داخلی',
      brand: 'فانتونی',
      group: 'fantoni',
      thickness: 8,
      size: '۱۲۲×۲۸۰',
      status: 'available',
      delivery: 'تحویل فوری خاوران',
      image: window.ChoobaraUrl('/assets/img/fantoni-oak-8.jpg'),
      alt: 'فانتونی ۸ میل طرح بلوط',
      featured: false
    },
    {
      id: 'chipboard-white-16',
      title: 'نئوپان ملامینه سفید صابونی',
      desc: 'انتخاب اقتصادی برای بدنه کمد و قفسه',
      brand: 'آرتا',
      group: 'chipboard',
      thickness: 16,
      size: '۱۸۳×۳۶۶',
      status: 'available',
      delivery: 'تحویل فوری خاوران',
      image: window.ChoobaraUrl('/assets/img/chipboard-white-16.jpg'),
      alt: 'نئوپان ملامینه سفید ۱۶ میل',
      featured: true
    },
    {
      id: 'plywood-18',
      title: 'تخته چندلایی چندلایه مقاوم',
      desc: 'استحکام بالا مناسب سازه و کف‌سازی',
      brand: 'آرتا',
      group: 'plywood',
      thickness: 18,
      size: '۱۲۲×۲۴۴',
      status: 'unavailable',
      delivery: 'اتمام موجودی',
      image: window.ChoobaraUrl('/assets/img/plywood-18.jpg'),
      alt: 'تخته چندلایی ۱۸ میل صنعتی',
      featured: true
    },
    {
      id: 'pvc-16',
      title: 'ورق PVC فومیزه ضدآب سرویس',
      desc: 'مقاوم در برابر رطوبت کامل و شستشو',
      brand: 'پاک‌چوب',
      group: 'pvc',
      thickness: 16,
      size: '۱۲۲×۲۴۴',
      status: 'available',
      delivery: 'تحویل فوری خاوران',
      image: window.ChoobaraUrl('/assets/img/pvc-foam-16.jpg'),
      alt: 'ورق PVC ضدآب ۱۶ میل',
      featured: true
    }
  ];

  var productDetail = {
    id: 'mdf-raw-18',
    description: 'مغزی متراکم و یکنواخت مناسب برای تولید کابینت، بدنه و پروژه‌های دکوراسیون داخلی.',
    manufacturer: 'پاک‌چوب ایران',
    availability: 'موجود در انبار خاوران',
    deliveryNote: 'امکان تحویل حضوری یا هماهنگی ارسال با نیسان و خاور به تهران و حومه پس از تأیید استعلام.',
    gallery: [
      {
        src: window.ChoobaraUrl('/assets/img/mdf-raw-18.jpg'),
        alt: 'ورق MDF خام ۱۸ میل استاندارد'
      },
      {
        src: window.ChoobaraUrl('/assets/img/warehouse-stock.jpg'),
        alt: 'موجودی ورق در انبار خاوران'
      },
      {
        src: window.ChoobaraUrl('/assets/img/mdf-white-3.jpg'),
        alt: 'نمونه سطح سفید MDF'
      }
    ],
    thicknesses: [
      { value: 3, label: '۳', sku: 'PK-MDF-03', size: '۱۸۳×۲۴۴' },
      { value: 8, label: '۸', sku: 'PK-MDF-08', size: '۱۲۲×۲۸۰' },
      { value: 16, label: '۱۶', sku: 'PK-MDF-16', size: '۱۸۳×۳۶۶' },
      { value: 18, label: '۱۸', sku: 'PK-MDF-18', size: '۱۸۳×۳۶۶' }
    ],
    finishes: [
      { id: 'raw', label: 'خام استاندارد' },
      { id: 'soap-white', label: 'سفید صابونی' },
      { id: 'oak-veneer', label: 'روکش بلوط' }
    ],
    relatedIds: ['mdf-white-3', 'gloss-white-18']
  };

  var detailProduct = products.find(function (product) {
    return product.id === productDetail.id;
  });
  if (!detailProduct) throw new Error('Missing product detail source: ' + productDetail.id);

  var inquiryProducts = [];
  productDetail.thicknesses.forEach(function (thickness) {
    productDetail.finishes.forEach(function (finish) {
      inquiryProducts.push({
        id: 'detail-' + productDetail.id + '-' + thickness.value + '-' + finish.id,
        variantOf: productDetail.id,
        finishId: finish.id,
        finish: finish.label,
        sku: thickness.sku,
        title: 'MDF خام ' + thickness.label + ' میل استاندارد',
        desc: productDetail.description,
        brand: detailProduct.brand,
        group: detailProduct.group,
        thickness: thickness.value,
        size: thickness.size,
        status: detailProduct.status,
        delivery: detailProduct.delivery,
        image: detailProduct.image,
        alt: detailProduct.alt,
        featured: false
      });
    });
  });

  window.CHOOBARA_DATA = {
    categories: categories,
    products: products,
    productDetail: productDetail,
    productDetails: { 'mdf-raw-18': productDetail },
    inquiryProducts: inquiryProducts,
    status: STATUS,
    brands: ['پاک‌چوب', 'ایزوفام', 'آرتا', 'فانتونی'],
    thicknesses: [3, 8, 16, 18]
  };
})();
