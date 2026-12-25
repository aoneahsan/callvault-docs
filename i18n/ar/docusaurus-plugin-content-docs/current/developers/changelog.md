---
title: "سجل تغييرات المطوّرين"
description: "التغييرات في واجهة API وخادم MCP وإشعارات Webhook وتسجيل الدخول بخطوتين في CallVault، الأحدث أولًا، مع تاريخ وصول كل تغيير إلى الخدمة والجزء الذي شمله."
sidebar_label: سجل التغييرات
sidebar_position: 7
topics: [المطوّرون, سجل التغييرات]
keywords: [callvault api changelog, callvault mcp changes, callvault webhooks changes]
---

# سجل تغييرات المطوّرين

التغييرات فيما يمكن للتطبيقات الخارجية فعله مع CallVault، الأحدث أولًا. أما إصدارات التطبيق نفسه ففي [سجل التغييرات الرئيسي](/changelog).

## 22 نوفمبر 2026 {#22-november-2026}

الإصدار الأول.

- **API v1**، للقراءة فقط: [التسجيلات والملاحظات وروابط الصوت والخطة والاستخدام والعائلة](/developers/api)، مع صفحات بالمؤشر، و[مستند OpenAPI 3.1](/developers/api)، و[مفاتيح وصول للقراءة فقط](/developers/authentication) خيارات توقفها هي «أبدًا» أو بعد 30 يومًا أو 90 يومًا أو سنة.
- **خادم MCP** لكل من Claude وChatGPT وClaude Code وCursor، مع ست أدوات للقراءة فقط و[صفحة موافقة](/developers/assistants#the-page-that-asks-you) يكون الصوت فيها متوقفًا ما لم يُحدَّد.
- **Webhook**: الحدثان [`recording.created` و`recording.upload_finished`](/developers/webhooks#events)، موقّعان بطريقة Standard Webhooks، مع ثماني محاولات خلال نحو 28 ساعة.
- **تسجيل الدخول بخطوتين** على الهاتف وفي مكتبة الويب، مع عشرة رموز استرداد وهاتف أو متصفح محفوظ اختياريًا لسبعة أيام. [كيف يعمل](/developers/two-step-sign-in).
- **الأمان** و**تطبيقات أخرى** في مكتبة الويب كما في تطبيق Android.
