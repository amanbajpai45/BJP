# दोस्तों का अपना नेटवर्क

**वेबसाइट का डिज़ाइन एवं निर्माण: Aman Bajpai**

यह HTML, CSS और JavaScript पर आधारित static website है।

## फाइलें
- `index.html` — वेबसाइट का मुख्य पेज
- `assets/css/style.css` — पूरा डिजाइन और responsive CSS
- `assets/js/app.js` — वेबसाइट की JavaScript सुविधाएँ
- `.github/workflows/pages.yml` — GitHub Pages deployment workflow
- `site.webmanifest`, `robots.txt`, `.nojekyll` — वेबसाइट सहायक फाइलें

## अपने कंप्यूटर पर चलाएँ
`index.html` को Chrome/Edge में खोलें। इंटरनेट चालू रखें ताकि ऑनलाइन तस्वीरें और Google Fonts लोड हो सकें।

## GitHub Pages पर प्रकाशित करें
1. ZIP extract करें और सभी फाइलें GitHub repository के root में upload करें।
2. Repository का default branch `main` रखें।
3. Settings → Pages में Build and deployment को GitHub Actions पर रखें।
4. `main` पर push करने पर workflow वेबसाइट deploy करेगा।

## तस्वीरों के बारे में
मोदी-योगी स्लाइडर और नेता सूची की ऑनलाइन तस्वीरें Wikimedia Commons / Wikipedia से इंटरनेट पर लोड होती हैं। अलग-अलग तस्वीरों के लाइसेंस और attribution की जानकारी संबंधित source page पर जाँचें। कुछ नामों के लिए सार्वजनिक portrait उपलब्ध न होने पर initials दिखेंगे।

## जरूरी नोट
यह एक अनौपचारिक community/fan website है; यह किसी राजनीतिक दल या सरकारी कार्यालय की आधिकारिक वेबसाइट नहीं है। सदस्य/OTP और feedback जैसे demo features browser के local storage में रहते हैं; इन्हें production authentication या सुरक्षित server database न समझें। सार्वजनिक repository में निजी जानकारी या credentials न डालें।


## अतिरिक्त अनुभाग
- समाचार पेज दैनिक जागरण के उपलब्ध उत्तर प्रदेश (लखनऊ) RSS फ़ीड से शीर्षक/थंबनेल लोड करने का प्रयास करता है। फ़ीड/तृतीय-पक्ष सेवा उपलब्ध न होने पर आधिकारिक Jagran सेक्शन लिंक काम करेंगे।
- RSS थंबनेल तभी दिखेंगे जब फ़ीड में उपलब्ध हों। दैनिक जागरण की सभी तस्वीरों को स्वतः कॉपी या पुनर्प्रकाशित नहीं किया जाता; प्रकाशक की शर्तें और कॉपीराइट लागू होते हैं।
- होम पेज पर ऐतिहासिक BJP-नेतृत्व वाली NDA केंद्र सरकारों की समयरेखा जोड़ी गई है। स्रोत लिंक वेबसाइट पर दिए हैं।
- निजी मोबाइल नंबर सार्वजनिक वेबसाइट पर नहीं जोड़ा गया है। अलग सार्वजनिक संपर्क नंबर जोड़ने से पहले अभिभावक की सहमति लें।
