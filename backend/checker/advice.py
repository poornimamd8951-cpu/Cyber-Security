"""Plain-language reasons and problem-specific advice in English, Kannada and Hindi."""
LANGS = ("en", "kn", "hi")

REASONS = {
 "ip": {"en": "The link uses numbers (an IP address) instead of a website name", "kn": "ಲಿಂಕ್ ವೆಬ್‌ಸೈಟ್ ಹೆಸರಿನ ಬದಲು ಸಂಖ್ಯೆಗಳನ್ನು (ಐಪಿ ವಿಳಾಸ) ಬಳಸುತ್ತದೆ", "hi": "लिंक वेबसाइट के नाम की जगह अंकों (आईपी पता) का उपयोग करता है"},
 "lookalike": {"en": "The website name copies a bank or famous brand", "kn": "ವೆಬ್‌ಸೈಟ್ ಹೆಸರು ಬ್ಯಾಂಕ್ ಅಥವಾ ಪ್ರಸಿದ್ಧ ಬ್ರ್ಯಾಂಡ್ ಅನ್ನು ಅನುಕರಿಸುತ್ತದೆ", "hi": "वेबसाइट का नाम किसी बैंक या मशहूर ब्रांड की नकल करता है"},
 "http": {"en": "The link is not secure (no HTTPS)", "kn": "ಲಿಂಕ್ ಸುರಕ್ಷಿತವಲ್ಲ (HTTPS ಇಲ್ಲ)", "hi": "लिंक सुरक्षित नहीं है (HTTPS नहीं)"},
 "short": {"en": "A short link hides where it really goes", "kn": "ಚಿಕ್ಕ ಲಿಂಕ್ ನಿಜವಾದ ಗಮ್ಯಸ್ಥಾನವನ್ನು ಮರೆಮಾಡುತ್ತದೆ", "hi": "छोटा लिंक असली मंज़िल छिपाता है"},
 "safe_browsing": {"en": "Google Safe Browsing lists this site as unsafe", "kn": "ಗೂಗಲ್ ಸೇಫ್ ಬ್ರೌಸಿಂಗ್ ಈ ಸೈಟ್ ಅನ್ನು ಅಸುರಕ್ಷಿತ ಎಂದು ಪಟ್ಟಿ ಮಾಡಿದೆ", "hi": "गूगल सेफ़ ब्राउज़िंग ने इस साइट को असुरक्षित बताया है"},
 "kw": {"en": "The message uses pressure words like KYC, OTP, refund, urgent or lottery", "kn": "ಸಂದೇಶದಲ್ಲಿ ಕೆವೈಸಿ, ಒಟಿಪಿ, ರೀಫಂಡ್, ತುರ್ತು, ಲಾಟರಿ ಮುಂತಾದ ಒತ್ತಡದ ಪದಗಳಿವೆ", "hi": "संदेश में केवाईसी, ओटीपी, रिफ़ंड, तुरंत, लॉटरी जैसे दबाव वाले शब्द हैं"},
 "otp": {"en": "It asks you to share an OTP, PIN or password", "kn": "ಇದು ಒಟಿಪಿ, ಪಿನ್ ಅಥವಾ ಪಾಸ್‌ವರ್ಡ್ ಹಂಚಿಕೊಳ್ಳಲು ಕೇಳುತ್ತದೆ", "hi": "यह ओटीपी, पिन या पासवर्ड साझा करने को कहता है"},
 "arrest": {"en": "It threatens arrest or a case. Real officers never do this by message or video call", "kn": "ಬಂಧನ ಅಥವಾ ಪ್ರಕರಣದ ಬೆದರಿಕೆ ಇದೆ. ನಿಜವಾದ ಅಧಿಕಾರಿಗಳು ಸಂದೇಶ ಅಥವಾ ವಿಡಿಯೋ ಕರೆಯಲ್ಲಿ ಹೀಗೆ ಮಾಡುವುದಿಲ್ಲ", "hi": "इसमें गिरफ़्तारी या केस की धमकी है। असली अधिकारी संदेश या वीडियो कॉल पर ऐसा नहीं करते"},
 "apk": {"en": "It pushes you to install an app from a link or file (APK)", "kn": "ಲಿಂಕ್ ಅಥವಾ ಫೈಲ್ (APK) ಮೂಲಕ ಆ್ಯಪ್ ಇನ್‌ಸ್ಟಾಲ್ ಮಾಡಲು ಹೇಳುತ್ತದೆ", "hi": "यह लिंक या फ़ाइल (APK) से ऐप इंस्टॉल करने को कहता है"},
 "pay": {"en": "It asks you to send money or pay a fee", "kn": "ಹಣ ಕಳುಹಿಸಲು ಅಥವಾ ಶುಲ್ಕ ಪಾವತಿಸಲು ಕೇಳುತ್ತದೆ", "hi": "यह पैसे भेजने या फीस देने को कहता है"},
 "none": {"en": "No major warning signs found. Still check the sender.", "kn": "ಪ್ರಮುಖ ಎಚ್ಚರಿಕೆ ಸೂಚನೆಗಳಿಲ್ಲ. ಆದರೂ ಕಳುಹಿಸಿದವರನ್ನು ಪರಿಶೀಲಿಸಿ.", "hi": "कोई बड़ा चेतावनी संकेत नहीं मिला। फिर भी भेजने वाले को जांचें।"},
}

SAFE_TIP = {"en": "Still, never share your OTP or PIN.", "kn": "ಆದರೂ ಒಟಿಪಿ ಅಥವಾ ಪಿನ್ ಹಂಚಿಕೊಳ್ಳಬೇಡಿ.", "hi": "फिर भी ओटीपी या पिन किसी को न बताएँ।"}

ADVICE = {
 "digital_arrest": {
  "en": ["Hang up. No real officer arrests anyone on a video call or asks for money.", "Do not pay or share any ID, Aadhaar or bank details.", "Tell a family member and call 1930 or report at cybercrime.gov.in."],
  "kn": ["ಕರೆ ಕಟ್ ಮಾಡಿ. ನಿಜವಾದ ಅಧಿಕಾರಿ ವಿಡಿಯೋ ಕರೆಯಲ್ಲಿ ಬಂಧಿಸುವುದಿಲ್ಲ, ಹಣವೂ ಕೇಳುವುದಿಲ್ಲ.", "ಹಣ ಪಾವತಿಸಬೇಡಿ, ಯಾವುದೇ ಐಡಿ, ಆಧಾರ್ ಅಥವಾ ಬ್ಯಾಂಕ್ ವಿವರ ಹಂಚಿಕೊಳ್ಳಬೇಡಿ.", "ಮನೆಯವರಿಗೆ ತಿಳಿಸಿ ಮತ್ತು 1930ಗೆ ಕರೆ ಮಾಡಿ ಅಥವಾ cybercrime.gov.in ನಲ್ಲಿ ದೂರು ನೀಡಿ."],
  "hi": ["कॉल काट दें। कोई असली अधिकारी वीडियो कॉल पर गिरफ़्तार नहीं करता और पैसे नहीं माँगता।", "पैसे न दें और कोई आईडी, आधार या बैंक विवरण साझा न करें।", "परिवार में किसी को बताएँ और 1930 पर फ़ोन करें या cybercrime.gov.in पर शिकायत करें।"]},
 "bank_otp": {
  "en": ["Never share your OTP, PIN or password. Banks never ask for them.", "Do not tap the link. Open your bank's official app or website yourself.", "If you already shared details, call your bank to block the card or account, then call 1930."],
  "kn": ["ಒಟಿಪಿ, ಪಿನ್ ಅಥವಾ ಪಾಸ್‌ವರ್ಡ್ ಯಾರಿಗೂ ಹೇಳಬೇಡಿ. ಬ್ಯಾಂಕ್ ಎಂದಿಗೂ ಕೇಳುವುದಿಲ್ಲ.", "ಲಿಂಕ್ ಒತ್ತಬೇಡಿ. ನಿಮ್ಮ ಬ್ಯಾಂಕಿನ ಅಧಿಕೃತ ಆ್ಯಪ್ ಅಥವಾ ವೆಬ್‌ಸೈಟ್ ನೀವೇ ತೆರೆಯಿರಿ.", "ಈಗಾಗಲೇ ವಿವರ ಹಂಚಿಕೊಂಡಿದ್ದರೆ, ಕಾರ್ಡ್ ಅಥವಾ ಖಾತೆ ತಡೆಯಲು ಬ್ಯಾಂಕ್‌ಗೆ ಕರೆ ಮಾಡಿ, ನಂತರ 1930ಗೆ ಕರೆ ಮಾಡಿ."],
  "hi": ["ओटीपी, पिन या पासवर्ड किसी को न बताएँ। बैंक कभी नहीं माँगता।", "लिंक पर क्लिक न करें। अपने बैंक का आधिकारिक ऐप या वेबसाइट खुद खोलें।", "अगर जानकारी दे दी है तो कार्ड या खाता ब्लॉक कराने के लिए बैंक को फ़ोन करें, फिर 1930 पर फ़ोन करें।"]},
 "app": {
  "en": ["Do not install apps from links, WhatsApp or APK files. Use the Play Store only.", "If you already installed it, uninstall it and turn off any special permissions.", "Change your banking passwords from a safe phone and call 1930 if money is at risk."],
  "kn": ["ಲಿಂಕ್, ವಾಟ್ಸಾಪ್ ಅಥವಾ APK ಫೈಲ್‌ನಿಂದ ಆ್ಯಪ್ ಇನ್‌ಸ್ಟಾಲ್ ಮಾಡಬೇಡಿ. ಪ್ಲೇ ಸ್ಟೋರ್ ಮಾತ್ರ ಬಳಸಿ.", "ಈಗಾಗಲೇ ಇನ್‌ಸ್ಟಾಲ್ ಮಾಡಿದ್ದರೆ ಅನ್‌ಇನ್‌ಸ್ಟಾಲ್ ಮಾಡಿ ಮತ್ತು ವಿಶೇಷ ಅನುಮತಿಗಳನ್ನು ಆಫ್ ಮಾಡಿ.", "ಸುರಕ್ಷಿತ ಫೋನ್‌ನಿಂದ ಬ್ಯಾಂಕ್ ಪಾಸ್‌ವರ್ಡ್ ಬದಲಿಸಿ; ಹಣಕ್ಕೆ ಅಪಾಯವಿದ್ದರೆ 1930ಗೆ ಕರೆ ಮಾಡಿ."],
  "hi": ["लिंक, व्हाट्सऐप या APK फ़ाइल से ऐप इंस्टॉल न करें। केवल प्ले स्टोर का उपयोग करें।", "अगर इंस्टॉल कर लिया है तो उसे हटाएँ और विशेष अनुमतियाँ बंद करें।", "सुरक्षित फ़ोन से बैंक के पासवर्ड बदलें; पैसों को खतरा हो तो 1930 पर फ़ोन करें।"]},
 "job": {
  "en": ["Genuine employers never ask you to pay a fee or deposit to get a job.", "Do not share Aadhaar, PAN or bank details with unknown recruiters. Verify the company on its official website.", "Stop replying, block the sender and report on 1930 or cybercrime.gov.in."],
  "kn": ["ನಿಜವಾದ ಕಂಪನಿಗಳು ಕೆಲಸಕ್ಕಾಗಿ ಶುಲ್ಕ ಅಥವಾ ಠೇವಣಿ ಕೇಳುವುದಿಲ್ಲ.", "ಅಪರಿಚಿತ ನೇಮಕಾತಿದಾರರಿಗೆ ಆಧಾರ್, ಪ್ಯಾನ್ ಅಥವಾ ಬ್ಯಾಂಕ್ ವಿವರ ನೀಡಬೇಡಿ. ಕಂಪನಿಯನ್ನು ಅಧಿಕೃತ ವೆಬ್‌ಸೈಟ್‌ನಲ್ಲಿ ಪರಿಶೀಲಿಸಿ.", "ಉತ್ತರಿಸುವುದನ್ನು ನಿಲ್ಲಿಸಿ, ಕಳುಹಿಸಿದವರನ್ನು ಬ್ಲಾಕ್ ಮಾಡಿ ಮತ್ತು 1930 ಅಥವಾ cybercrime.gov.in ನಲ್ಲಿ ದೂರು ನೀಡಿ."],
  "hi": ["असली कंपनियाँ नौकरी के लिए फीस या जमा राशि नहीं माँगतीं।", "अनजान भर्तीकर्ता को आधार, पैन या बैंक विवरण न दें। कंपनी को उसकी आधिकारिक वेबसाइट पर जाँचें।", "जवाब देना बंद करें, भेजने वाले को ब्लॉक करें और 1930 या cybercrime.gov.in पर शिकायत करें।"]},
 "lottery": {
  "en": ["You cannot win a prize you never entered. Do not pay any fee to claim it.", "Do not click the link or share personal or bank details.", "Delete the message, block the sender and report it on 1930 or cybercrime.gov.in."],
  "kn": ["ನೀವು ಭಾಗವಹಿಸದ ಬಹುಮಾನವನ್ನು ಗೆಲ್ಲಲು ಸಾಧ್ಯವಿಲ್ಲ. ಪಡೆಯಲು ಯಾವುದೇ ಶುಲ್ಕ ಪಾವತಿಸಬೇಡಿ.", "ಲಿಂಕ್ ಒತ್ತಬೇಡಿ, ವೈಯಕ್ತಿಕ ಅಥವಾ ಬ್ಯಾಂಕ್ ವಿವರ ನೀಡಬೇಡಿ.", "ಸಂದೇಶ ಅಳಿಸಿ, ಕಳುಹಿಸಿದವರನ್ನು ಬ್ಲಾಕ್ ಮಾಡಿ ಮತ್ತು 1930 ಅಥವಾ cybercrime.gov.in ನಲ್ಲಿ ದೂರು ನೀಡಿ."],
  "hi": ["जिस इनाम में आपने हिस्सा ही नहीं लिया, उसे जीत नहीं सकते। इनाम पाने के लिए कोई फीस न दें।", "लिंक पर क्लिक न करें और निजी या बैंक विवरण न दें।", "संदेश हटाएँ, भेजने वाले को ब्लॉक करें और 1930 या cybercrime.gov.in पर शिकायत करें।"]},
 "parcel": {
  "en": ["Check the parcel yourself on the courier's official app or website. Do not use the link in the message.", "Do not pay a 'customs' or 'redelivery' fee through a link.", "If someone threatens a case over a parcel, hang up and call 1930."],
  "kn": ["ಪಾರ್ಸೆಲ್ ಅನ್ನು ಕೊರಿಯರ್‌ನ ಅಧಿಕೃತ ಆ್ಯಪ್ ಅಥವಾ ವೆಬ್‌ಸೈಟ್‌ನಲ್ಲಿ ನೀವೇ ಪರಿಶೀಲಿಸಿ. ಸಂದೇಶದ ಲಿಂಕ್ ಬಳಸಬೇಡಿ.", "ಲಿಂಕ್ ಮೂಲಕ 'ಕಸ್ಟಮ್ಸ್' ಅಥವಾ 'ಮರುವಿತರಣೆ' ಶುಲ್ಕ ಪಾವತಿಸಬೇಡಿ.", "ಪಾರ್ಸೆಲ್ ಬಗ್ಗೆ ಯಾರಾದರೂ ಪ್ರಕರಣದ ಬೆದರಿಕೆ ಹಾಕಿದರೆ, ಕರೆ ಕಟ್ ಮಾಡಿ 1930ಗೆ ಕರೆ ಮಾಡಿ."],
  "hi": ["पार्सल को कूरियर के आधिकारिक ऐप या वेबसाइट पर खुद जाँचें। संदेश के लिंक का उपयोग न करें।", "लिंक के जरिए 'कस्टम' या 'दोबारा डिलीवरी' की फीस न दें।", "पार्सल को लेकर कोई केस की धमकी दे तो कॉल काटें और 1930 पर फ़ोन करें।"]},
 "link": {
  "en": ["Do not open the link or enter any details.", "If you think it is real, open the official website or app yourself and check there.", "Delete the message and report it on 1930 or cybercrime.gov.in."],
  "kn": ["ಲಿಂಕ್ ತೆರೆಯಬೇಡಿ, ಯಾವುದೇ ವಿವರ ನಮೂದಿಸಬೇಡಿ.", "ನಿಜವೆಂದು ಅನಿಸಿದರೆ ಅಧಿಕೃತ ವೆಬ್‌ಸೈಟ್ ಅಥವಾ ಆ್ಯಪ್ ಅನ್ನು ನೀವೇ ತೆರೆದು ಪರಿಶೀಲಿಸಿ.", "ಸಂದೇಶ ಅಳಿಸಿ ಮತ್ತು 1930 ಅಥವಾ cybercrime.gov.in ನಲ್ಲಿ ದೂರು ನೀಡಿ."],
  "hi": ["लिंक न खोलें और कोई जानकारी न भरें।", "असली लगे तो आधिकारिक वेबसाइट या ऐप खुद खोलकर वहीं जाँचें।", "संदेश हटाएँ और 1930 या cybercrime.gov.in पर शिकायत करें।"]},
}

ERRORS = {
 "empty": {"en": "Please send some text.", "kn": "ದಯವಿಟ್ಟು ಸ್ವಲ್ಪ ಪಠ್ಯ ಕಳುಹಿಸಿ.", "hi": "कृपया कुछ पाठ भेजें।"},
 "no_text": {"en": "We could not read any text in this photo. Try a clearer screenshot, or paste the message.", "kn": "ಈ ಫೋಟೋದಲ್ಲಿ ಪಠ್ಯ ಓದಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ. ಸ್ಪಷ್ಟವಾದ ಸ್ಕ್ರೀನ್‌ಶಾಟ್ ಬಳಸಿ ಅಥವಾ ಸಂದೇಶವನ್ನು ಅಂಟಿಸಿ.", "hi": "इस फोटो में पाठ पढ़ा नहीं जा सका। साफ़ स्क्रीनशॉट आज़माएँ या संदेश चिपकाएँ।"},
 "too_many": {"en": "Too many checks. Please wait a minute.", "kn": "ಹೆಚ್ಚು ಪರಿಶೀಲನೆಗಳು. ದಯವಿಟ್ಟು ಒಂದು ನಿಮಿಷ ಕಾಯಿರಿ.", "hi": "बहुत ज़्यादा जांच हुईं। कृपया एक मिनट रुकें।"},
}


def pick(table, key, lang):
    row = table[key]
    return row.get(lang) or row["en"]