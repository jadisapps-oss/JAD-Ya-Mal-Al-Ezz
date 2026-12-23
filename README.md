# يا مال العز | مدارس جاد العالمية
نسخة منظمة من تطبيق المدارس، جاهزة للاستضافة الثابتة. جميع الخدمات والخيارات وتصميم الجوال محفوظة كما في النسخة المستقلة.

## هيكل المشروع
- index.html — واجهات التطبيق والنصوص الثابتة وإدخال البيانات.
- style.css — الألوان والخطوط وتنظيم الشاشات وتجاوب الجوال والطباعة.
- app.js — عبارات الإهداء والولاء، التحقق من البيانات، المعاينة، توليد الشهادات، التنزيل والطباعة.
- assets/ — الصور والشعاران والخطان المستخدمان، دون أي اعتماد على روابط خارجية.

## تشغيل النسخة محليًا
ينصح بتشغيل المشروع عبر خادم HTTP محلي لا بفتح index.html مباشرةً من المجلد، لأن تنزيل المستند المولّد قد يتأثر بقيود المتصفح على الملفات المحلية. إذا كان Python 3 مثبتًا، افتح موجه الأوامر في المجلد واكتب:
```
python -m http.server 8000
```
ثم افتح http://localhost:8000 في المتصفح. لإيقاف الخادم اضغط Ctrl+C.

## نشر نسخة Cloudflare Pages مرتبطة بـ GitHub
1. أنشئ مستودعًا خاصًا في GitHub باسم JAD-Ya-Mal-Al-Ezz.
2. فك الضغط وارفع محتويات المجلد، بما فيها assets/، إلى جذر المستودع بحيث يكون index.html في الجذر.
3. من Cloudflare Dashboard افتح Workers & Pages ثم أنشئ مشروع Pages باستخدام Import an existing Git repository.
4. اختر المستودع، وحدد main فرعًا للإنتاج، وFramework preset: None، وBuild command: exit 0، وBuild output directory: . (جذر المستودع).
5. احفظ وانشر المشروع. اختبر الرابط على الجوال والكمبيوتر قبل مشاركته.
6. عند تعديل الملفات داخل المستودع وحفظ التغييرات في فرع الإنتاج، يتم نشر التحديث تلقائيًا على الرابط نفسه.

## التعديلات المستقبلية
- تعديل عبارات الإهداء: HERO_PHRASES وFAMILY_PHRASES وSTAFF_HERO_PHRASES داخل app.js.
- تعديل عبارات بطاقة الولاء: LOYALTY_QUOTES داخل app.js.
- تعديل تصميم المخرجات: drawCertificate وdrawLetter وdrawLoyalty داخل app.js.
- تعديل تصميم الشاشات: style.css. قواعد #home الخاصة بالجوال في نهاية الملف.
- تغيير الشعار أو الخلفية: استبدل الملف المناسب في assets/ مع الحفاظ على اسمه وامتداده.
- لا تحذف العنصر printPageStyle من index.html؛ يتم تحديثه تلقائيًا لتحديد اتجاه ورقة A4.
- لا تضع بيانات الطلاب أو الموظفين أو كلمات السر داخل مستودع الكود. الإصدار الحالي ينشئ المخرجات محليًا في متصفح المستخدم ولا يخزّن بياناتهم مركزيًا.

روابط المساعدة الرسمية:
https://developers.cloudflare.com/pages/framework-guides/deploy-anything/
https://developers.cloudflare.com/pages/configuration/git-integration/
https://docs.github.com/en/repositories/working-with-files/managing-files/adding-a-file-to-a-repository
