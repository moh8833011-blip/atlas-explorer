<div dir="rtl" lang="ar">

# Atlas — تطبيق سفر بـ React

مشروع واجهة أمامية (Front-end) مبني بـ **React + Vite**. الموقع كتالوج سفر: ١٢ وجهة، كل واحدة بصفحة كاملة فيها صور ومعالم وخطة أربعة أيام، مع بحث وفلاتر وقائمة محفوظات تتخزن في المتصفح.

## المميزات

- **Hero** بصورة كبيرة وبحث سريع (وجهة + منطقة + ميزانية).
- **صفحة استكشاف** فيها بحث فوري (مع debounce)، فلترة بالمنطقة والتصنيف والسعر، وترتيب النتائج. الفلاتر كلها محفوظة في الـ URL، فتقدر تشارك رابط فيه نفس النتائج.
- **صفحة تفاصيل** لكل وجهة: جاليري بصور كبيرة مع Lightbox، معالم، أكورديون لخطة الأيام، وكارت سعر ثابت أثناء التمرير.
- **قائمة محفوظات** (My trip) بتتخزن في `localStorage`، مع حساب إجمالي تقديري.
- **نموذج "Plan a trip"** فيه تحقق حقيقي من المدخلات (اسم، إيميل، تاريخ في المستقبل، عدد المسافرين) وحالة نجاح بعد الإرسال.
- **Dark mode** كامل، بيتحفظ اختياره وبيتبع إعداد النظام أول مرة.
- **حالات واجهة**: تحميل (Skeleton)، لا نتائج، خطأ مع زر إعادة المحاولة، وصفحة 404.
- **أنيميشن** هادي: ظهور العناصر مع التمرير (IntersectionObserver)، انتقالات hover، وصفحة بتدخل بأنيميشن.
- **متجاوب** بالكامل (موبايل، تابلت، ديسكتوب) مع قائمة موبايل.

## التشغيل

```bash
npm install
npm run dev
```

هيفتح على `http://localhost:5173`.

للبناء النهائي:

```bash
npm run build     # يحط الناتج في dist/
npm run preview   # يشغل نسخة الـ build
```

محتاج **Node.js 18** أو أحدث.

## هيكل الملفات

```
atlas-explorer/
├─ public/
│  ├─ images/              # كل صور المشروع (تعمل أوفلاين، مفيش روابط خارجية)
│  └─ favicon.svg
├─ src/
│  ├─ components/          # مكونات قابلة لإعادة الاستخدام
│  │  ├─ Navbar.jsx        # الهيدر + قائمة الموبايل + زر الوضع الليلي
│  │  ├─ Footer.jsx
│  │  ├─ Layout.jsx        # الإطار العام + انتقالات الصفحات
│  │  ├─ HeroSearch.jsx    # فورم البحث في الصفحة الرئيسية
│  │  ├─ DestinationCard.jsx
│  │  ├─ FavoriteButton.jsx
│  │  ├─ Gallery.jsx       # جاليري + Lightbox بلوحة المفاتيح
│  │  ├─ Accordion.jsx     # خطة الأيام
│  │  ├─ Rating.jsx
│  │  ├─ Reveal.jsx        # الظهور مع التمرير
│  │  ├─ Skeletons.jsx     # شكل التحميل
│  │  ├─ StatePanel.jsx    # لا نتائج / خطأ
│  │  ├─ Toasts.jsx
│  │  ├─ ScrollToTop.jsx
│  │  └─ Icons.jsx         # أيقونات SVG مكتوبة يدوي (بدون مكتبة)
│  ├─ context/             # الحالة العامة
│  │  ├─ ThemeContext.jsx
│  │  ├─ FavoritesContext.jsx
│  │  └─ ToastContext.jsx
│  ├─ hooks/               # منطق قابل لإعادة الاستخدام
│  │  ├─ useLocalStorage.js
│  │  ├─ useDebounce.js
│  │  ├─ useDestinations.js
│  │  ├─ useReveal.js
│  │  └─ useDocumentTitle.js
│  ├─ data/
│  │  └─ destinations.json # بيانات الـ ١٢ وجهة
│  ├─ pages/
│  │  ├─ Home.jsx
│  │  ├─ Explore.jsx
│  │  ├─ DestinationDetail.jsx
│  │  ├─ Trip.jsx
│  │  ├─ PlanTrip.jsx
│  │  └─ NotFound.jsx
│  ├─ styles/
│  │  └─ global.css        # نظام تصميم كامل بـ CSS variables
│  ├─ App.jsx              # الـ Routes
│  └─ main.jsx             # نقطة البداية + الـ Providers
├─ index.html
├─ vite.config.js
└─ package.json
```

## الصفحات (Routes)

| المسار | الصفحة |
| --- | --- |
| `/` | الرئيسية: hero، وجهات مميزة، تصنيفات، نشرة بريدية |
| `/explore` | كل الوجهات مع بحث وفلاتر وترتيب |
| `/destinations/:slug` | تفاصيل وجهة واحدة |
| `/trip` | المحفوظات والإجمالي التقديري |
| `/plan` | نموذج تخطيط رحلة |
| `*` | صفحة 404 |

## ملاحظات تقنية

- **مفيش باك إند**: البيانات في ملف JSON، والصور جوه المشروع، والمحفوظات والوضع الليلي في `localStorage`. يعني المشروع بيشتغل من غير إنترنت.
- **الأيقونات** كلها SVG مكتوبة يدوي، فمفيش مكتبة أيقونات.
- **الأنيميشن** كله CSS مع `prefers-reduced-motion` للناس اللي بتقفل الحركة.
- **إمكانية الوصول**: `aria-label` و`aria-pressed` و`aria-expanded`، تنقل بالكيبورد في الـ Lightbox (Esc و الأسهم)، و`focus-visible` واضح.
- **الصور** من [Wikimedia Commons](https://commons.wikimedia.org) ومرخّصة للاستخدام الحر. مصادرها في `public/images`.
- لعرض حالة الخطأ أثناء التطوير: ضيف `?fail=1` على أي رابط، زي `/explore?fail=1`.

## النشر على GitHub Pages

الموقع منشور على GitHub Pages من فرع `gh-pages`:
<https://moh8833011-blip.github.io/atlas-explorer/>

- `base: '/atlas-explorer/'` في `vite.config.js`، و`BrowserRouter` بياخد الـ basename من `import.meta.env.BASE_URL`، فالروابط كلها بتشتغل تحت مسار المشروع مش تحت الدومين.
- الصور والأيقونات بتعدي على `asset()` في `src/lib/asset.js` عشان تتظبط على الـ base.
- `npm run build:pages` بيعمل build وبعدها بينسخ `dist/index.html` لـ `dist/404.html`. GitHub Pages بيقدّم `404.html` لأي مسار مش موجود، والتطبيق بيرجع يقرأ المسار ويعرض الصفحة الصح، فالتحديث على deep link مش بيرجّع 404.

بعد أي تعديل: `npm run build:pages` وبعدها محتوى `dist` هو اللي بيتنشر على فرع `gh-pages`.

## أفكار للتطوير

- إضافة اختبارات بـ Vitest و React Testing Library.
- تحويل البيانات لـ API حقيقي مع React Query.
- تسجيل دخول وحفظ القائمة على السيرفر.
- خريطة تفاعلية للوجهات (Leaflet).

</div>
