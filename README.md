# भाजपा फैंस नेटवर्क — Aman Bajpai द्वारा निर्मित

यह वेबसाइट Aman Bajpai द्वारा डिज़ाइन और निर्मित एक स्वतंत्र, अनौपचारिक सूचना एवं समर्थक समुदाय मंच है। यह भारतीय जनता पार्टी, भारत सरकार या उत्तर प्रदेश सरकार की आधिकारिक वेबसाइट नहीं है।

## वेबसाइट चलाएँ
- `index.html` को Chrome या Edge में खोलें।
- नेता सेक्शन में तस्वीरें इंटरनेट उपलब्ध होने पर Wikipedia के सार्वजनिक लेखों के thumbnails से लोड करने की कोशिश की जाती हैं।
- जिन व्यक्तियों के हिंदी Wikipedia लेख में thumbnail उपलब्ध नहीं होगा, वहाँ initials दिखाई देंगे। कार्ड में अपनी फ़ोटो चुनने का विकल्प भी है।
- फ़ोटो स्रोत लिंक कार्ड की तस्वीर पर दिखाई देगा।

## GitHub Pages पर प्रकाशित करें
1. GitHub में नया repository बनाएँ, مثلاً `bhajpa-fans-network`।
2. इस ZIP के अंदर की सभी files और `.github` folder सहित repository के root में upload करें।
3. Repository → **Settings → Pages** खोलें।
4. **Build and deployment → Source** में **GitHub Actions** चुनें।
5. Actions workflow चलने के बाद Pages URL Settings → Pages में दिखेगा।

वैकल्पिक: GitHub Pages को `main` branch के root folder से publish करने के लिए `index.html` को root में रखें और Settings → Pages में Deploy from a branch → `main` → `/ (root)` चुनें।

## डेटा और गोपनीयता
- भारत के dashboard में रिपोर्ट-आधारित आँकड़े हैं; वे live आँकड़े नहीं हैं। हर चार्ट पर स्रोत/अवधि देखें।
- सदस्यता, OTP और feedback अभी demo/browser-local storage हैं। इन्हें production या सुरक्षित ऑनलाइन अकाउंट सिस्टम न समझें।
- सार्वजनिक repository और GitHub Pages वेबसाइट इंटरनेट पर सार्वजनिक हो सकती है। निजी फोन नंबर, पासवर्ड, OTP, पहचान-पत्र या अन्य निजी डेटा इसमें न डालें।

## मुख्य संदर्भ
- GitHub Pages: https://docs.github.com/en/pages
- Economic Survey 2024-25: https://www.indiabudget.gov.in/budget2025-26/economicsurvey/
- PIB: https://www.pib.gov.in/
- Wikipedia API: https://www.mediawiki.org/wiki/API:Main_page

## टेक्नोलॉजी
HTML, CSS और JavaScript. GitHub Pages इस static website को होस्ट कर सकता है; यह server-side backend नहीं चलाता।
