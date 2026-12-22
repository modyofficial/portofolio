# MIX ♠ — Beyond the Interface

بورتفوليو محمد حسن بخيت. تصميم داكن، عربي/إنجليزي، صور شخصية محلية، WebGL، وواجهة متجاوبة.

## التشغيل الأسرع

**نسخة التسليم تحتوي على `out/` مبنية بالفعل.**

1. فك ضغط الملف بالكامل.
2. تأكّد من تثبيت **Node.js 22 LTS** أو أحدث إصدار LTS متوافق (الحد الأدنى 20.9).
3. على ويندوز افتح **`START-WINDOWS.cmd`**.
4. الموقع يفتح على **http://localhost:3000**. اترك نافذة التشغيل مفتوحة.

لتشغيل النسخة الجاهزة من أي نظام، دون تثبيت حزم:

```sh
node scripts/preview.mjs
```

لا تفتح `out/index.html` بالنقر المزدوج: الموقع يحتاج خادم HTTP محلي لتحميل المسارات بصورة صحيحة.

## تطوير الموقع

```sh
npm ci
npm run dev
```

افتح http://localhost:3000. الإعداد الافتراضي عربي، والتبديل للإنجليزية محفوظ محليًا في المتصفح.

```sh
npm run lint
npm run typecheck
npm run build
npm run preview
```

`npm run build` يُنتج موقعًا ثابتًا كاملًا في `out/`. أمر `preview` يخدم هذا المجلد مباشرة باستخدام Node.js دون تبعيات إضافية. إذا كان المنفذ مستخدمًا، أغلق النسخة القديمة أو غيّر `PORT`.

## تعديل بياناتك

| المطلوب | الملف |
| --- | --- |
| الاسم وروابط التواصل | `src/content/profile.ts` |
| وصف المشاريع، الحالات وروابط التحميل | `src/content/projects.ts` |
| النصوص العربية والإنجليزية | `src/content/translations.ts` |
| الصور، النص البديل وقص الصورة | `src/content/photos.ts` |
| الألوان والمسافات والتجاوب | `src/app/globals.css` |
| عنصر ♠ الثلاثي الأبعاد | `src/components/spade-scene.tsx` |
| العنوان وبيانات المشاركة | `src/app/layout.tsx` |

تفاصيل MIX DJ STUDIO واضحة كنسخة تجريبية. المشاريع الأربعة القادمة موضحة كأفكار. لا توجد إحصاءات خبرة أو عملاء مختلقة، ولا أزرار تحميل لمشاريع غير منشورة.

## الصور

أربع صور حقيقية تم استرجاعها من مستودع صاحب الموقع العام `modyofficial/porto`، والتحقق من تطابقها بصريًا مع الصور المرسلة، ثم تحويلها إلى WebP محلي:

| الصورة | الاستخدام | الملف |
| --- | --- | --- |
| صورة اللابتوب | Hero | `public/images/personal/mix-workspace.webp` |
| صورة النظارة | About | `public/images/personal/mix-portrait.webp` |
| صورة التيشيرت البني | صورة ثانوية | `public/images/personal/mix-daylight.webp` |
| صورة البحر | فاصل الإسكندرية | `public/images/personal/mix-alexandria.webp` |

صورة الجلوس بالتيشيرت الأبيض ظهرت كمرفق في المحادثة، لكن لم يتوفر مسار ملف قابل للاستخدام لها ولم تكن موجودة في المستودع. لم يتم توليد بديل أو الادعاء بإضافتها. لإضافتها لاحقًا، ضعها داخل `public/images/personal/` وأضف مدخلًا لها في `photos.ts` ثم استخدمها كصورة ثانوية بدل صورة النهار أو في قسم About.

الملفات الأصلية في المستودع المرجعي لم تُعدَّل؛ المعالجة هنا إعادة تحجيم وضغط فقط، والتلوين/التعتيم يتم عبر CSS. لا تعديلات على الوجه أو الجسم.

## صور التطبيقات

معاينتا OGRA وDJ رسومات CSS توضيحية، ومكتوب بوضوح أنها ليست لقطات من التطبيق. لاستبدالها:

1. ضع الصور الفعلية داخل `public/images/projects/`.
2. عدّل `ProjectArt` في `src/components/project-gallery.tsx` لعرضها باستخدام `next/image` و`asset()`.
3. عدّل التنويه ليصف الصورة الجديدة بدقة.

روابط MediaFire تفتح صفحات تنزيل خارجية. تم التحقق من ظهور ملفي APK في الصفحتين؛ هذا لا يثبت اختبار التطبيقين على أندرويد. لم تُضف روابط APKPure لعدم توفير روابط متجر محددة.

## النشر على GitHub Pages

يوجد Workflow جاهز: `.github/workflows/deploy.yml`.

1. ضع محتويات المشروع في جذر المستودع المطلوب، بما فيها `.github` والـlockfile.
2. ارفعها إلى فرع `main`.
3. من **Settings → Pages → Source** اختَر **GitHub Actions**.
4. شغّل Workflow أو ادفع تحديثًا جديدًا.

الـWorkflow يحدد رابط الموقع و`basePath` تلقائيًا من إعدادات Pages، ثم يبني ويرفع `out/`.

### بناء يدوي للمسار الحالي `/porto/`

PowerShell:

```powershell
$env:NEXT_PUBLIC_SITE_URL="https://modyofficial.github.io"
$env:NEXT_PUBLIC_BASE_PATH="/porto"
npm run build
```

macOS / Linux:

```sh
NEXT_PUBLIC_SITE_URL=https://modyofficial.github.io NEXT_PUBLIC_BASE_PATH=/porto npm run build
```

للمعاينة المحلية بنفس الـsubpath، اترك المتغيرات مضبوطة ثم شغّل `npm run preview` وافتح http://localhost:3000/porto/.

ارفع **محتويات `out/`** إلى مصدر النشر الثابت، وليس ملفات `src/` أو `node_modules/`. ملف `.nojekyll` موجود لدعم مجلد `_next`.

## نطاق خاص / Netlify / Cloudflare Pages / Vercel

انسخ `.env.example` إلى `.env.local` ثم عدّل:

```env
NEXT_PUBLIC_SITE_URL=https://your-domain.example
NEXT_PUBLIC_BASE_PATH=
```

استخدم **Build command:** `npm run build` و**Output directory:** `out` للاستضافة الثابتة. النسخة لا تحتاج قاعدة بيانات أو API keys.

بدون `NEXT_PUBLIC_SITE_URL` لا يتم اختلاق canonical URL أو إدراج صور مشاركة بروابط localhost. اضبط الرابط قبل النشر لإنتاج canonical وOpen Graph وsitemap كاملين.

### تشغيل Next.js كخادم عادي

الموقع مصمم للتصدير الثابت افتراضيًا. للتشغيل بوضع الخادم:

```powershell
$env:NEXT_SERVER="1"
npm run build
npm start
```

على macOS/Linux استخدم `NEXT_SERVER=1 npm run build` ثم `npm start`. لا تستخدم `npm start` على build التصدير الثابت؛ استخدم `npm run preview` بدلًا منه.

## الاختبارات

```sh
npx playwright install chromium
npm run test:e2e
npm run test:accessibility
```

اختبارات المتصفح تغطي اللغتين على عروض 360 / 390 / 768 / 1024 / 1440، تبديل اللغة وحفظها، الصور، فلاتر المشاريع، حوارات التفاصيل، قائمة الموبايل، لوحة المفاتيح، الروابط، reduced motion، غياب WebGL، وعرض المحتوى دون JavaScript.

فحص إمكانية الوصول آلي باستخدام axe-core؛ لا يحل محل مراجعة بشرية شاملة. نتائج التنفيذ الفعلية موثقة في `VERIFICATION.md`.

## Structure

```text
mix-portfolio/
├── .github/workflows/deploy.yml
├── public/
│   ├── brand/                 # Favicon and social share image
│   └── images/personal/      # Local WebP photography
├── scripts/                  # Portable preview and accessibility audit
├── src/
│   ├── app/                  # App Router, metadata, global styles
│   ├── components/           # Sections, navigation, dialogs, WebGL
│   ├── content/              # Editable identity, photos, projects, copy
│   └── lib/                  # Typed helpers and base-path handling
├── tests/                    # Browser interaction checks
├── out/                      # Prebuilt website in the delivery archive
├── START-WINDOWS.cmd
└── package-lock.json
```

**Personal assets:** photos and MIX branding belong to their owner. Third-party dependencies retain their respective licenses. No permission to reuse the personal photos is implied by this delivery.
