# Galaxy Gym

## تشغيل الموقع

شغّل خادمًا محليًا من مجلد المشروع ثم افتح `http://localhost:8000`.

```sh
python -m http.server 8000
```

## صفحات الخدمات

تفتح بطاقات الرئيسية صفحة `service.html` مع معرّف الخدمة في الرابط، مثل
`service.html?service=equipment`. توجد النصوص والترجمات في
`js/service-translations.js`، وتُحفظ اللغة المختارة في المتصفح.

لتغيير صورة، استبدل ملفها داخل `img` مع الاحتفاظ بالاسم نفسه.
مصادر الصور موثقة في [ملف المصادر](img/SERVICE-IMAGE-SOURCES.md).

## الاختبارات

```sh
node --test tests/services.test.cjs
```
