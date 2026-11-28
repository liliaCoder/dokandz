DZ-Hanoute (Offline-First PWA)

تطبيق ويب تقدمي (Progressive Web App) لإدارة نقاط البيع والمخزون والديون، يعمل محلياً بالكامل (Offline-First) باستخدام LocalStorage و Service Workers.

1.	البنية التقنية والملفات
- index.html الواجهة الرئيسية (Single Page Architecture) مزودة بسياسة أمان المحتوى CSP.
- style.css تنسيق متجاوب يدعم الوضع المظلم (Dark Mode) والطباعة المباشرة (@media print).
- app.js المنطق البرمجي للتطبيق (إدارة الحالة، التشفير، ومعالجة الجداول).
- sw.js إدارة التخزين المؤقت (Cache-First Strategy) للعمل بدون اتصال بالإنترنت.
- manifest.json إعدادات التثبيت كـ PWA على أنظمة Android و iOS وسطح المكتب.
- html5-qrcode.min.js مكتبة محلية لمسح الباركود عبر واجهة MediaDevices (تتطلب HTTPS).
- exceljs.min.js مكتبة محلية لتوليد وقراءة ملفات .xlsx متعددة الأوراق (RTL).

2.	الأمان والترخيص (Security & Licensing)

- تشفير كلمات المرور خوارزمية SHA-256 عبر Web Crypto API (crypto.subtle.digest).
- الحماية من XSS تعقيم المدخلات عبر escapeHTML والاعتماد على insertAdjacentHTML و replaceChildren.
- نظام الفترة التجريبية قفل زمني مدته 48 ساعة (hanout_install_time) مع كشف التلاعب بساعة النظام.
- كود التفعيل الافتراضي DZ-GHARDAIA-2026
- كود استرجاع الحساب (Master Reset) 1962

3.	دورة التطوير والنشر (Build & Deployment)

1. التعديل يتم العمل على النسخة المصدرية النظيفة في هذا المستودع.
2. التدقيق فحص الكود والروابط عبر node audit.js.
3. التشويش (Obfuscation) معالجة app.js عبر obfuscator.io (مستوى Medium، تفعيل String Array و Self Defending، مع إبقاء Rename Globals معطلاً للحفاظ على ربط دوال DOM).
4.	النشر تحديث CACHE_NAME في sw.js والرفع اليدوي إلى https//netlify.app.
