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
      tileTitle: 'MDF و ملامینه',
      tileLabel: '۳ تا ۱۸ میل',
      note: '۳ تا ۱۸ میل · خام، سفید و رنگی',
      showcaseNote: 'مناسب رنگ و CNC',
      thicknessLabel: '۳ تا ۱۸ میل',
      alt: 'ورق MDF خام و ملامینه',
      image: window.ChoobaraUrl('/assets/img/cat-mdf.jpg')
    },
    {
      id: 'gloss',
      title: 'ورق هایگلاس',
      tileTitle: 'ورق هایگلاس',
      tileLabel: 'براق و سوپرمات',
      note: 'براق و سوپرمات نمای کابینت',
      showcaseNote: 'براق و سوپرمات',
      thicknessLabel: '۱۸ میل',
      alt: 'ورق هایگلاس براق',
      image: window.ChoobaraUrl('/assets/img/cat-gloss.jpg')
    },
    {
      id: 'fantoni',
      title: 'ورق فانتونی',
      tileTitle: 'ورق فانتونی',
      tileLabel: '۸ و ۱۸ میل',
      note: 'روکش خارجی و طرح‌های خاص',
      showcaseNote: 'طرح‌های خاص معماری',
      thicknessLabel: '۸ و ۱۸ میل',
      alt: 'ورق فانتونی',
      image: window.ChoobaraUrl('/assets/img/cat-fantoni.jpg')
    },
    {
      id: 'chipboard',
      title: 'نئوپان',
      tileTitle: 'نئوپان',
      tileLabel: '۱۶ میل بدنه',
      note: 'روکش‌دار و خام برای بدنه و سازه',
      showcaseNote: 'بدنه، کمد و قفسه',
      thicknessLabel: '۱۶ میل',
      alt: 'نئوپان خام و ملامینه',
      image: window.ChoobaraUrl('/assets/img/cat-chipboard.jpg')
    },
    {
      id: 'plywood',
      title: 'تخته چندلایی',
      tileTitle: 'تخته چندلایی',
      tileLabel: '۱۸ میل سازه',
      note: 'مقاوم در برابر فشار و رطوبت',
      showcaseNote: 'سازه و قالب‌بندی',
      thicknessLabel: '۱۸ میل',
      alt: 'تخته چندلایی',
      image: window.ChoobaraUrl('/assets/img/cat-plywood.jpg')
    },
    {
      id: 'pvc',
      title: 'PVC و پلیمری',
      tileTitle: 'PVC و پلیمری',
      tileLabel: '۱۶ میل ضدآب',
      note: 'ضد آب برای فضاهای مرطوب',
      showcaseNote: 'ضدآب محیط مرطوب',
      thicknessLabel: '۱۶ میل',
      alt: 'ورق PVC و پلیمری',
      image: window.ChoobaraUrl('/assets/img/cat-pvc.jpg')
    }
  ];

  /* کارت‌های بخش «کدام ورق برای چه کاری؟» (بنو + پنجره توضیحات).
     ترتیب آرایه همان چیدمان بنتو را می‌سازد؛ group به دسته کاتالوگ وصل است. */
  var sheetGuides = [
    {
      id: 'mdf',
      group: 'mdf',
      texture: 'mdf',
      large: true,
      title: 'MDF و ملامینه',
      badge: 'پرفروش‌ترین و همه‌کاره',
      thickness: '۳ تا ۱۸ میل',
      thicknessFull: 'ضخامت رایج: ۳ تا ۱۸ میل',
      cardDesc: 'مناسب رنگ، روکش و CNC. سطحی یکدست و تراکم مناسب باعث می‌شود بهترین گزینه برای کابینت، کمد دیواری و دکوراسیون داخلی باشد.',
      cardTags: ['کابینت آشپزخانه', 'کمد و کشو', 'درب CNC و رنگ'],
      desc: 'ورق MDF از فشرده‌سازی الیاف چوب ساخته می‌شود و سطحی کاملاً صاف و متراکم دارد. به همین دلیل برای رنگ‌کاری، روکش ملامینه، وکیوم و حکاکی CNC یکی از بهترین و کاربردی‌ترین انتخاب‌هاست.',
      samples: ['کابینت آشپزخانه', 'کمد دیواری و کشو', 'درب‌های ابزارخورده CNC', 'میز اداری و کتابخانه'],
      stats: { water: 40, scratch: 75, cnc: 95 }
    },
    {
      id: 'gloss',
      group: 'gloss',
      texture: 'gloss',
      title: 'ورق هایگلاس',
      badge: 'نمای مدرن',
      thickness: '۱۸ میل',
      thicknessFull: 'ضخامت رایج: ۱۸ میل',
      cardDesc: 'براق و سوپرمات؛ انعکاس نور بالا و نظافت آسان',
      cardTags: ['درب آشپزخانه', 'میز تلویزیون'],
      desc: 'هایگلاس با روکش پلکسی‌گلاس براق یا سوپرمات، نور را در فضا منعکس می‌کند و ظاهری بسیار مدرن و تمیز به آشپزخانه و نشیمن می‌دهد.',
      samples: ['درب کابینت مدرن', 'جزیره آشپزخانه', 'میز تلویزیون (TV Wall)', 'دکور فروشگاهی'],
      stats: { water: 60, scratch: 65, cnc: 45 }
    },
    {
      id: 'pvc',
      group: 'pvc',
      texture: 'pvc',
      title: 'PVC و پلیمری',
      badge: '۱۰۰٪ ضدآب',
      thickness: '۱۶ میل',
      thicknessFull: 'ضخامت رایج: ۱۶ میل',
      cardDesc: 'ضد رطوبت، قارچ و موریانه بدون بادکردگی',
      cardTags: ['کابینت روشویی', 'زیر سینک'],
      desc: 'کاملاً ضدآب، ضد رطوبت و مقاوم در برابر قارچ و موریانه. در محیط‌های کاملاً خیس برعکس ورق‌های چوبی دچار تورم یا پوسیدگی نمی‌شود.',
      samples: ['کابینت روشویی سرویس بهداشتی', 'بدنه زیر سینک ظرفشویی', 'استخر و سونا', 'پارتیشن فضاهای مرطوب'],
      stats: { water: 100, scratch: 70, cnc: 80 }
    },
    {
      id: 'fantoni',
      group: 'fantoni',
      texture: 'fantoni',
      title: 'ورق فانتونی',
      badge: '',
      thickness: '۸ و ۱۸ میل',
      thicknessFull: 'ضخامت رایج: ۸ و ۱۸ میل',
      cardDesc: 'طرح‌های خاص معماری و برجسته',
      cardTags: ['دیوارپوش و دکور'],
      desc: 'ورق‌های دکوراتیو و خاص با طرح‌های معماری و بافت‌های مدرن که برای ایجاد نقطه‌ی کانونی در فضاهای لوکس و اداری استفاده می‌شوند.',
      samples: ['دیوارپوش لابی و پذیرایی', 'دکور کافه و بوتیک', 'میز پذیرش و کانتر', 'پارتیشن دکوراتیو'],
      stats: { water: 45, scratch: 80, cnc: 85 }
    },
    {
      id: 'plywood',
      group: 'plywood',
      texture: 'plywood',
      title: 'تخته چندلایی',
      badge: '',
      thickness: '۱۸ میل',
      thicknessFull: 'ضخامت رایج: ۱۸ میل',
      cardDesc: 'مقاومت سازه‌ای و پیچ‌خوری عالی',
      cardTags: ['سازه و قالب‌بندی'],
      desc: 'از قرار گرفتن لایه‌های نازک چوب به صورت عمود بر هم ساخته می‌شود و استحکام بسیار بالایی در برابر فشار، ضربه و پیچ‌خوری دارد.',
      samples: ['سازه‌های چوبی و اسکلت', 'قالب‌بندی بتن', 'پله و کف‌سازی', 'مبلمان مقاوم'],
      stats: { water: 70, scratch: 60, cnc: 75 }
    },
    {
      id: 'chipboard',
      group: 'chipboard',
      texture: 'chipboard',
      title: 'نئوپان',
      badge: 'اقتصادی',
      thickness: '۱۶ میل',
      thicknessFull: 'ضخامت رایج: ۱۶ میل',
      cardDesc: 'سبک و مقرون‌به‌صرفه برای بدنه',
      cardTags: ['کمد و قفسه‌بندی'],
      desc: 'گزینه‌ای سبک و اقتصادی که برای بخش‌های داخلی و کم‌تنشِ مبلمان (بدون تماس مستقیم با آب) بسیار مقرون‌به‌صرفه است.',
      samples: ['بدنه کمد و جاکفشی', 'قفسه‌بندی داخلی', 'پشت‌کار و تخت خواب', 'پروژه‌های اقتصادی'],
      stats: { water: 20, scratch: 55, cnc: 30 }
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
      featured: true,
      swatch: true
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
      featured: true,
      swatch: true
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
      featured: false,
      swatch: true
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
      featured: true,
      swatch: true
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
      featured: true,
      swatch: true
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
      featured: true,
      swatch: true
    }
  ];

  /* برندهای همکار — برای بخش «برندهای همکار چوب‌آرا» در صفحه اصلی.
     filter فقط برای برندهایی است که محصولی در کاتالوگ دارند؛ بقیه به
     کاتالوگ کامل لینک می‌شوند تا فیلتر برند خالی نمایش داده نشود. */
  var brandProfiles = [
    { icon: 'pakchoob', image: window.ChoobaraUrl('/assets/img/brands/pakchoob.webp'), imageWidth: 520, imageHeight: 129, title: 'پاک‌چوب', latin: 'PAKCHOOB', note: 'MDF و هایگلاس', filter: 'پاک‌چوب' },
    { icon: 'isofam', image: window.ChoobaraUrl('/assets/img/brands/isofam.webp'), imageWidth: 469, imageHeight: 95, title: 'ایزوفام', latin: 'ISOFAM', note: 'سوپرمات و ملامینه', filter: 'ایزوفام' },
    { icon: 'fantoni', image: window.ChoobaraUrl('/assets/img/brands/fantoni.webp'), imageWidth: 520, imageHeight: 142, title: 'فانتونی', latin: 'FANTONI', note: 'روکش ایتالیایی', filter: 'فانتونی' },
    { icon: 'arta', image: window.ChoobaraUrl('/assets/img/brands/arta.webp'), imageWidth: 464, imageHeight: 190, title: 'آرتا', latin: 'ARTA', note: 'چندلایی و MDF', filter: 'آرتا' },
    { icon: 'tisan', image: window.ChoobaraUrl('/assets/img/brands/tisan.webp'), imageWidth: 469, imageHeight: 185, title: 'تیسان', latin: 'TISAN', note: 'هایگلاس و صفحه' },
    { icon: 'pars', image: window.ChoobaraUrl('/assets/img/brands/pars.webp'), imageWidth: 520, imageHeight: 163, title: 'پارس نئوپان', latin: 'PARS', note: 'نئوپان استاندارد' }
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
    sheetGuides: sheetGuides,
    products: products,
    productDetail: productDetail,
    productDetails: { 'mdf-raw-18': productDetail },
    inquiryProducts: inquiryProducts,
    status: STATUS,
    brands: ['پاک‌چوب', 'ایزوفام', 'آرتا', 'فانتونی'],
    brandProfiles: brandProfiles,
    thicknesses: [3, 8, 16, 18]
  };
})();
