---
title: "डेवलपर के लिए बदलावों की सूची"
description: "CallVault के API, MCP सर्वर, वेबहुक और दो-चरण साइन इन में हुए बदलाव, सबसे नए सबसे ऊपर, हर बदलाव के लाइव होने की तारीख और उससे जुड़े हिस्से के साथ।"
sidebar_label: "बदलावों की सूची"
sidebar_position: 7
topics: [डेवलपर, बदलावों की सूची]
keywords: [callvault api changelog, callvault mcp changes, callvault webhooks changes]
---

# डेवलपर के लिए बदलावों की सूची

बाहरी ऐप्स CallVault के साथ क्या कर सकते हैं, उसमें हुए बदलाव, सबसे नए सबसे ऊपर। ऐप की अपनी रिलीज़ [मुख्य बदलावों की सूची](/changelog) में हैं।

## 22 नवंबर 2026 {#22-november-2026}

पहली रिलीज़।

- **API v1**, सिर्फ़ पढ़ने के लिए: [रिकॉर्डिंग, नोट, ऑडियो लिंक, प्लान और इस्तेमाल, परिवार](/developers/api), कर्सर वाले पेजों के साथ, [OpenAPI 3.1 दस्तावेज़](/developers/api) और [सिर्फ़ पढ़ने वाली एक्सेस कुंजियां](/developers/authentication), जो “कभी नहीं”, 30 दिन में, 90 दिन में या एक साल में बंद होती हैं।
- Claude, ChatGPT, Claude Code और Cursor के लिए **MCP सर्वर**, जिसमें सिर्फ़ पढ़ने वाले छह टूल हैं और एक [सहमति वाला पेज](/developers/assistants#the-page-that-asks-you), जहां चुने बिना ऑडियो बंद रहता है।
- **वेबहुक**: [`recording.created` और `recording.upload_finished`](/developers/webhooks#events), जिन पर Standard Webhooks के तरीके से हस्ताक्षर होते हैं, और करीब 28 घंटे में आठ कोशिशें।
- फ़ोन पर और वेब लाइब्रेरी में **दो-चरण साइन इन**, दस रिकवरी कोड और सात दिन तक याद रखे जाने वाले फ़ोन या ब्राउज़र के विकल्प के साथ। [यह कैसे काम करता है](/developers/two-step-sign-in)।
- **सुरक्षा** और **अन्य ऐप्स**, Android ऐप के साथ-साथ वेब लाइब्रेरी में भी।
