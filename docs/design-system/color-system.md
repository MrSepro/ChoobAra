# سیستم رنگ چوب‌آرا

این سند معماری رنگ سایت چوب‌آرا را توضیح می‌دهد. تنها منبع حقیقت رنگ در پروژه
فایل `assets/css/design-tokens.css` است.

> قاعده‌ی اصلی: هیچ فایل CSS دیگری مجاز نیست مقدار رنگ خام
> (`#hex`، `rgb()`، `rgba()`) تعریف کند. همه‌ی رنگ‌ها از توکن‌های معنایی
> همین فایل می‌آیند.

---

## ۱. ساختار سه‌لایه

```
Primitives            →  مقادیر خام رنگ، بدون معنی کاربری
      ↓
Semantic              →  نقش رنگ در UI (bg, text, brand, border, …)
      ↓
Interaction           →  رفتار تعاملی مستقل از کامپوننت (hover, focus, disabled, …)
      ↓
Component CSS         →  فقط var(--token) مصرف می‌کند
```

- **لایه ۱ — Primitives:** مقدار واقعی رنگ. نام‌ها خنثی‌اند (`--palette-primary-700`،
  `--palette-accent-700`، `--palette-neutral-100`) تا هر سه پالت بتوانند همان
  مجموعه نام را با رنگ خودشان پر کنند.
- **لایه ۲ — Semantic:** نام‌های قبلی پروژه (`--color-bg`، `--color-surface`،
  `--color-text`، `--color-muted`، `--color-brand`، `--color-brand-dark`،
  `--color-accent`، `--color-border`) حفظ شده‌اند و توکن‌های تازه
  (`--color-surface-alt`، `--color-surface-notice`، `--color-on-brand`،
  `--color-card-accent`، `--color-hero-from` …) کنارشان اضافه شده‌اند.
- **لایه ۳ — Interaction:** دکمه‌ها، فیلدها و لینک‌ها فقط از
  `--interaction-*` رنگ می‌گیرند. برای تغییر ظاهر دکمه‌ها لازم نیست استایل
  کامپوننت‌ها ویرایش شود.

---

## ۲. رنگ‌های برند (پالت A — تأییدشده)

| نقش | مقدار | توکن Primitive | توکن Semantic |
| --- | --- | --- | --- |
| Forest (اکشن اصلی) | `#344C40` | `--palette-primary-700` | `--color-brand` |
| Forest تیره | `#2A3D33` | `--palette-primary-800` | `--color-brand-dark` |
| Forest تیره‌تر | `#26382F` | `--palette-primary-900` | `--color-brand-darker` |
| Clay (اکسنت) | `#8C6239` | `--palette-accent-700` | `--color-accent` |
| Clay تیره | `#744F2D` | `--palette-accent-800` | `--color-accent-dark` |
| Ink (متن) | `#252B28` | `--palette-neutral-900` | `--color-text` |
| Muted (متن کم‌رنگ) | `#55605A` | `--palette-neutral-600` | `--color-muted` |
| Warm (بستر صفحه) | `#F7F6F0` | `--palette-neutral-100` | `--color-bg` / `--color-hero-to` |
| Sage (سطح جایگزین و اطلاع) | `#E5E9E3` | `--palette-neutral-050` | `--color-surface-alt` / `--color-surface-notice` |
| مرز ملایم | `#D9DED8` | `--palette-border-subtle` | `--color-border` |
| مرز کنترل (فرم) | `#7A877E` | `--palette-border-control` | `--color-border-control` |
| سفید | `#FFFFFF` | `--palette-white` | `--color-surface` / `--color-on-brand` |

**قاعده‌ی برند:** Forest رنگ اکشن اصلی است (دکمه‌ی Primary، لینک فعال، نشانگر
منو). Clay فقط اکسنت است و هرگز رنگ دکمه‌ی اصلی نمی‌شود.

---

## ۳. توکن‌های معنایی

### بستر و متن

| توکن | کاربرد |
| --- | --- |
| `--color-bg` | پس‌زمینه‌ی صفحه |
| `--color-surface` | کارت، هدر، فوتر، پنل |
| `--color-surface-alt` | بخش جایگزین (`.section--alt`) |
| `--color-surface-notice` | سطح اطلاع‌رسانی خنثی |
| `--color-text` | متن اصلی |
| `--color-text-inverse` | متن روی پس‌زمینه‌ی تیره |
| `--color-muted` | متن کم‌رنگ (`.muted`) |

### برند، لینک و مرز

`--color-brand`، `--color-brand-dark`، `--color-brand-darker`،
`--color-on-brand`، `--color-accent`، `--color-accent-dark`،
`--color-link`، `--color-link-hover`،
`--color-border`، `--color-border-strong`، `--color-border-control`.

### سطوح ساختاری

`--color-header-bg`، `--color-header-border`، `--color-nav-text`،
`--color-nav-hover`، `--color-nav-indicator`، `--color-nav-toggle-border`،
`--color-hero-from`، `--color-hero-to`، `--color-hero-border`،
`--color-card-bg`، `--color-card-border`، `--color-card-accent`،
`--color-table-border`، `--color-table-head-bg`، `--color-table-row-hover`،
`--color-footer-bg`، `--color-footer-text`، `--color-footer-border`.

### سایه و تمرکز

`--color-shadow-soft`، `--color-shadow-strong`،
`--shadow-sm`، `--shadow-md`،
`--color-focus-ring`، `--color-focus-ring-soft`.

هیچ فایل دیگری مجاز نیست `box-shadow` را با `rgba()` بسازد؛ سایه‌ها فقط از
`--shadow-sm` و `--shadow-md` می‌آیند.

### وضعیت‌ها (ثابت در هر سه پالت)

| وضعیت | متن | سطح | مرز |
| --- | --- | --- | --- |
| موفقیت | `--color-success-text` | `--color-success-surface` | `--color-success-border` |
| هشدار | `--color-warning-text` | `--color-warning-surface` | `--color-warning-border` |
| خطا | `--color-error-text` | `--color-error-surface` | `--color-error-border` |
| اطلاع | `--color-info-text` | `--color-info-surface` | `--color-info-border` |

---

## ۴. نقشه‌ی رنگ کامپوننت‌ها

| بخش | توکن‌های مصرفی |
| --- | --- |
| هدر و ناوبری | `--color-header-bg`، `--color-header-border`، `--color-nav-text`، `--color-nav-hover`، `--color-nav-indicator`، `--color-nav-toggle-border` |
| هیرو | `--color-hero-from` → `--color-hero-to`، `--color-hero-border` |
| کارت محصول | `--color-card-bg`، `--color-card-border`، `--color-card-accent`، `--color-muted`، `--shadow-sm` |
| بخش محصولات (جزئیات) | `--color-surface`، `--color-border`، `--color-accent`، `--color-muted` |
| جدول قیمت و موجودی | `--color-table-border`، `--color-table-head-bg`، `--color-table-row-hover`، `--color-text`، `--color-muted` |
| دکمه‌ی اصلی | `--interaction-primary-bg`، `--interaction-primary-bg-hover`، `--interaction-primary-bg-active`، `--interaction-primary-text` |
| دکمه‌ی ثانویه/شبح | `--interaction-secondary-*`، `--interaction-ghost-*` |
| فرم و فیلد جستجو | `--interaction-field-bg`، `--interaction-field-text`، `--interaction-field-border`، `--interaction-field-placeholder`، `--interaction-field-border-focus`، `--interaction-field-ring-focus` |
| فوتر | `--color-footer-bg`، `--color-footer-text`، `--color-footer-border` |
| پیام موفقیت/هشدار/خطا/اطلاع | `--color-success-*`، `--color-warning-*`، `--color-error-*`، `--color-info-*` |
| سطح اطلاع‌رسانی خنثی | `--color-surface-notice` + `--color-text` / `--color-muted` |

---

## ۵. حالت‌های تعاملی

| حالت | دکمه اصلی | دکمه ثانویه/شبح | فیلد |
| --- | --- | --- | --- |
| عادی | `--interaction-primary-bg` | `--interaction-secondary-bg` / `--interaction-ghost-*` | `--interaction-field-bg`، `--interaction-field-border` |
| Hover | `--interaction-primary-bg-hover` | `--interaction-secondary-bg-hover`، `--interaction-secondary-border-hover` | `--interaction-field-border-hover` |
| Active | `--interaction-primary-bg-active` | `--interaction-secondary-border-hover` | `--interaction-field-border-focus` |
| Focus | `outline: 2px solid var(--interaction-focus-ring)` + `outline-offset` | همان | `--interaction-field-border-focus` + `--interaction-field-ring-focus` |
| Disabled | `--interaction-disabled-bg`، `--interaction-disabled-text`، `--interaction-disabled-border` | همان | همان |

Focus فقط با `:focus-visible` نمایش داده می‌شود تا کلیک ماوس حلقه‌ی تمرکز ایجاد نکند.

---

## ۶. تغییر پالت

پالت A پیش‌فرض است و نیازی به attribute ندارد. پالت‌های B و C فقط برای
آزمایش‌اند و نباید به‌عنوان انتخاب عمومی کاربر به سایت اضافه شوند.

```js
// پیش‌فرض (ChoobAra)
document.documentElement.dataset.palette = "a";

// آزمایشی: گرافیتی صنعتی
document.documentElement.dataset.palette = "b";

// آزمایشی: گرم و پرمیوم
document.documentElement.dataset.palette = "c";

// پاک کردن انتخاب → برگشت به پالت A
delete document.documentElement.dataset.palette;
```

انتخاب پالت روی `<html>` می‌نشیند؛ چون توکن‌های معنایی به primitiveها ارجاع
می‌دهند و CSS متغیرها را در زمان استفاده روی همان عنصر حل می‌کند، هیچ استایل
کامپوننتی برای تغییر پالت ویرایش نمی‌شود.

### خلاصه‌ی پالت‌ها

| نقش | A — چوب‌آرا | B — گرافیتی صنعتی | C — گرم و پرمیوم |
| --- | --- | --- | --- |
| Primary | `#344C40` | `#3A4348` | `#6B4A32` |
| Primary hover | `#2A3D33` | `#2B3236` | `#513624` |
| Primary active | `#26382F` | `#1F2427` | `#3D2818` |
| Accent | `#8C6239` | `#9E541F` | `#8A5A24` |
| Accent dark | `#744F2D` | `#82451A` | `#6F4719` |
| Text | `#252B28` | `#1E2427` | `#2B2622` |
| Muted | `#55605A` | `#5A6469` | `#5F564C` |
| Page bg | `#F7F6F0` | `#F2F3F4` | `#FBF7F1` |
| Alternate/notice | `#E5E9E3` | `#E4E6E8` | `#EFE7DA` |
| Subtle border | `#D9DED8` | `#D2D6D8` | `#E0D5C6` |
| Control border | `#7A877E` | `#6E787D` | `#857A6C` |
| Status | ثابت | ثابت | ثابت |

---

## ۷. الزامات دسترس‌پذیری (WCAG 2.2 AA)

- متن معمولی: حداقل **۴.۵:۱**؛ متن بزرگ (≥ ۲۴px یا ≥ ۱۸.۷px بولد):
  حداقل **۳:۱**.
- مرز کنترل‌های فرم و نشانگرهای تمرکز: حداقل **۳:۱** نسبت به رنگ مجاور.
- رنگ به‌تنهایی نباید حامل معنی باشد؛ پیام‌های وضعیت همیشه متن/آیکن دارند.
- نسبت‌های تأییدشده‌ی پالت A:
  - Ink روی Warm ≈ ۱۳.۳:۱
  - Forest روی Warm ≈ ۸.۶:۱ · سفید روی Forest ≈ ۹.۳:۱
  - Muted روی Warm ≈ ۶.۰:۱ · Muted روی Sage ≈ ۵.۳:۱
  - Clay روی Warm ≈ ۵.۰:۱ · Clay روی سفید ≈ ۵.۴:۱
  - Ink روی Sage ≈ ۱۱.۸:۱
  - مرز کنترل `#7A877E` روی سفید ≈ ۳.۸:۱ (پذیرش برای مرز فرم)
- Sage هرگز به‌عنوان رنگ متن یا مرز معنادار استفاده نمی‌شود
  (نسبت آن به Warm حدود ۱.۱:۱ است).
- حلقه‌ی تمرکز باید در برابر پس‌زمینه‌ی خود حداقل ۳:۱ داشته باشد؛
  `--color-focus-ring` روی پالت A این شرط را دارد (≈ ۸.۶:۱ روی Warm).

---

## ۸. نگهبان خودکار (Guardrail)

هیچ رنگ خامی بیرون از `design-tokens.css` نباید باقی بماند:

```bash
grep -rnE '#[0-9a-fA-F]{3,8}\b|rgba?\(' --include='*.css' assets pages \
  | grep -v 'design-tokens.css'
# معادل با ripgrep:
# rg -n --glob '*.css' --glob '!design-tokens.css' '#[0-9a-fA-F]{3,8}\b|rgba?\(' assets pages
```

خروجی خالی (یا فقط `transparent`) یعنی معماری رنگ سالم است. در HTML هم رنگ
inline مجاز نیست:

```bash
grep -rn 'style="' pages index.html
```

توجه: در نسخه‌ی فعلی سایت، جدول قیمت/موجودی، فرم و پیام وضعیت markup ندارند؛
توکن‌های آن‌ها (`--color-table-*`، `--interaction-field-*`،
`--color-success-*` و …) آماده‌اند و به‌محض افزودن markup قابل استفاده‌اند،
ولی در حال حاضر چیزی برای رندر کردن ندارند.
