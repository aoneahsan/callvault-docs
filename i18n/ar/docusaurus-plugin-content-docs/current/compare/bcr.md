---
title: "الانتقال من BCR إلى CallVault"
description: "كيفية الانتقال من BCR إلى CallVault خطوة بخطوة، وما الذي يتغير عند انتقالك، ومن ينبغي أن يبقى مع BCR. تم التحقق من الحقائق في 26 ديسمبر 2026."
sidebar_label: "BCR"
sidebar_position: 4
topics: [المقارنة, الانتقال]
---

# الانتقال من BCR إلى CallVault

‏Basic Call Recorder: مسجّل مفتوح المصدر للهواتف التي عليها روت أو نظام مخصص. الحقائق عنه مأخوذة من <a href="https://github.com/chenxiaolong/BCR" target="_blank" rel="noopener noreferrer nofollow">صفحته</a>، وآخر تحقق منها في 26 ديسمبر 2026. والأسعار والمقارنة الأوسع في [موقع CallVault](https://callvault.aoneahsan.com/compare/bcr).

## هل ينبغي أن تنتقل؟ {#should-you-move}

البقاء مع BCR أنسب إذا انطبق عليك أحد هذه:

- هاتفك عليه روت أو نظام مخصص: يعمل BCR على ذلك المستوى، بينما يعمل CallVault كتطبيق عادي.
- ترغب في تطبيق بلا إذن شبكة إطلاقًا. يذكر ملف README الخاص به أنه لا يصل إلى الشبكة ولن يصل إليها أبدًا.
- ترغب في قراءة الشيفرة المصدرية: ترخيصه GPL-3.0.

الانتقال أنسب إذا كان ما يلي أهم لديك:

- يعمل على هاتف بنظامه الأصلي من دون روت.
- نسخ احتياطي خاص اختياري ومكتبة ويب، وهذا ما لا يمكن أن يقدمه تطبيق بلا وصول إلى الشبكة.
- يمكن لـCallVault الاستيراد من مجلد متوافق مع BCR، لذا يمكنك استخدام الاثنين معًا.

## كيف تنتقل؟ {#how-do-you-move}

1. [تثبيت CallVault](/getting-started/install) وتسجيل مكالمة حقيقية واحدة، ثم تشغيلها قبل تغيير أي شيء آخر. يتوقف ما يصل إلى CallVault من صوت على هاتفك.
2. ترك تسجيلات BCR في مكانها إلى أن تبدو تلك المكالمة التجريبية سليمة.
3. لنقل التسجيلات القديمة، [يمكنك توجيه CallVault إلى المجلد الموجودة فيه](/user-guide/recording#import-from-another-recorder). يقرأ CallVault تلك الملفات ولا يغيّرها أبدًا. وهو مبني حول مسجّلات الشركات المصنّعة للهواتف والمسجّلات المتوافقة مع BCR، ولم نختبر ملفات BCR، لذا يُستحسن تجربة ملف واحد أولًا.

## ما الفرق بينهما؟ {#how-do-they-differ}

| ما يفعله | CallVault | BCR |
|---|---|---|
| يسجّل المكالمات الهاتفية على Android | نعم | نعم (<a href="https://github.com/chenxiaolong/BCR" target="_blank" rel="noopener noreferrer nofollow">المصدر</a>) |
| يبدأ التسجيل من تلقاء نفسه | نعم | نعم (<a href="https://github.com/chenxiaolong/BCR" target="_blank" rel="noopener noreferrer nofollow">المصدر</a>) |
| يسجّل مكالمات WhatsApp وغيرها من مكالمات الإنترنت | لا | غير مذكور في موقعه |
| صوت الطرف الآخر واضح من دون مكبر الصوت | جزئيًا | غير مذكور في موقعه |
| يُعلن التسجيل أثناء المكالمة | لا | غير مذكور في موقعه |
| يعمل من دون روت للهاتف | نعم | لا (<a href="https://github.com/chenxiaolong/BCR" target="_blank" rel="noopener noreferrer nofollow">المصدر</a>) |
| يُثبَّت من Google Play | لا | غير مذكور في موقعه |
| يذكر أن التسجيلات تبقى على الهاتف | نعم | نعم (<a href="https://github.com/chenxiaolong/BCR" target="_blank" rel="noopener noreferrer nofollow">المصدر</a>) |
| ينسخ التسجيلات إلى خارج الهاتف | نعم | لا (<a href="https://github.com/chenxiaolong/BCR" target="_blank" rel="noopener noreferrer nofollow">المصدر</a>) |
| يشغّل التسجيلات في مكتبة ويب | نعم | غير مذكور في موقعه |
| يستورد تسجيلات أجرتها تطبيقات أخرى | نعم | غير مذكور في موقعه |
| يكتب نص المكالمة | لا | غير مذكور في موقعه |
| لا إعلانات من جهات خارجية | نعم | غير مذكور في موقعه |
| مفتوح المصدر | لا | نعم (<a href="https://github.com/chenxiaolong/BCR" target="_blank" rel="noopener noreferrer nofollow">المصدر</a>) |

[المقارنة التالية: ⁨CallVault⁩ أم ⁨Phone by Google⁩](/compare/phone-by-google)
