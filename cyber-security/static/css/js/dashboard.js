/* Cyber Safe dashboard: views, 3 languages, any-input checker, simulator, app checker */
const FIREBASE_CONFIG = { apiKey: "YOUR_API_KEY", authDomain: "YOUR_PROJECT.firebaseapp.com", projectId: "YOUR_PROJECT_ID", appId: "YOUR_APP_ID" };

const T = {
en: {
  menu:"Menu", nav_home:"Home", nav_checker:"Phishing Checker", nav_sim:"Scam Simulator", nav_app:"App Checker", nav_report:"Report", nav_tips:"Suggestions", nav_settings:"Settings", logout:"Log out",
  home_title:"Welcome. How can we help you today?", d_checker:"Check a link, message or photo", d_sim:"Practise a fake police call", d_app:"Is this app safe?", d_report:"Lost money? Report now", d_tips:"Advice to stay safe", call_now:"Lost money? Call 1930",
  chk_sub:"Choose how you want to check.", tab_text:"Link or message", tab_photo:"Photo or screenshot", ph_text:"Paste the link or message here", upload:"Tap to choose a photo, or drop / paste one here",
  check:"Check now", checking:"Checking…", clear:"Clear", private:"We do not store what you check.",
  lv_safe:"Safe", lv_suspicious:"Suspicious", lv_harmful:"Harmful", found:"Warning signs found", todo:"What you should do", see_tips:"See all suggestions", share:"Share this warning with family",
  err:"Could not check right now. Please try again.", empty:"Please add a link, message or photo.", bad_img:"Please choose a photo (JPG or PNG).", photo_fb:"Photo checking needs the server. Please paste the text of the message instead.",
  basic:"Quick check on your device. The server check was not available.", links:"links found, showing the riskiest",
  r_ip:"The link uses numbers (an IP address) instead of a website name", r_look:"The website name copies a bank or famous brand", r_http:"The link is not secure (no HTTPS)", r_short:"A short link hides where it really goes",
  r_kw:"The message uses pressure words like KYC, OTP, refund, urgent or lottery", r_otp:"It asks you to share an OTP, PIN or password", r_arrest:"It threatens arrest or a case. Real officers never do this by message or video call", r_none:"No major warning signs found. Still check the sender.",
  tip_safe:"Still, never share your OTP or PIN.", tip_susp:"Do not tap the link or enter details. Check on the official website or app.", tip_harm:"Do not open it. Delete it and report on 1930 or cybercrime.gov.in.",
  sim_q:"What will you do?", sim_caller:"Unknown number", sim_msg:"This is the CBI. A parcel in your name has illegal items. You are under digital arrest. Stay on this video call and do not tell anyone. Pay ₹50,000 to clear your name.",
  simA:"Stay on the call and do what they say", simB:"Pay a small amount to be safe", simC:"Hang up and call 1930",
  fbA:"Not safe. Real officers never arrest anyone on a video call. Staying on the call is exactly what scammers want.", fbB:"Never pay. No agency asks for money to close a case. Paying once leads to more demands.", fbC:"Correct! Hang up, do not pay, and call 1930. Tell a family member right away.", again:"Try again",
  app_title:"Is this app safe?", app_sub:"Tick everything that is true.", app_btn:"Check app", app_low:"Looks low risk. Still install apps only from the Play Store.", app_mid:"Be careful. Do not install it until you verify it on the official website.", app_high:"Dangerous. Do not install it. If it is already installed, uninstall it and call 1930.",
  appItems:["It came from a WhatsApp or SMS link, or an APK file","It wants to read my SMS or OTP","It asks for accessibility or screen overlay","It asks for remote access or device admin","The developer is unknown or it has very few downloads","It asks for KYC, money or my bank details"],
  rep_title:"Report a scam", call_btn:"Call 1930", portal_btn:"Open cybercrime.gov.in",
  repSteps:["Call 1930 right away","Tell your bank to block the transaction","Save screenshots, numbers and transaction IDs","File a complaint at cybercrime.gov.in"],
  tips_title:"Suggestions for you", last:"From your last check", none:"You have not checked anything yet.", general:"Stay safe every day", done_logout:"Finished? You can log out safely.",
  genTips:["Never share your OTP, PIN or password with anyone.","Real police never arrest anyone on a video call.","Install apps only from the Play Store.","Do not tap unknown links, even if they look urgent.","If you feel scared or rushed, stop and tell a family member."],
  set_lang:"Language", set_size:"Text size", size_n:"Normal", size_l:"Large"
},
kn: {
  menu:"ಮೆನು", nav_home:"ಮುಖಪುಟ", nav_checker:"ಫಿಶಿಂಗ್ ಪರೀಕ್ಷಕ", nav_sim:"ಸ್ಕ್ಯಾಮ್ ಕರೆ ಅಭ್ಯಾಸ", nav_app:"ಆ್ಯಪ್ ಪರೀಕ್ಷೆ", nav_report:"ದೂರು ನೀಡಿ", nav_tips:"ಸಲಹೆಗಳು", nav_settings:"ಸೆಟ್ಟಿಂಗ್ಸ್", logout:"ಲಾಗ್ ಔಟ್",
  home_title:"ಸ್ವಾಗತ. ಇಂದು ನಾವು ಹೇಗೆ ಸಹಾಯ ಮಾಡಬಹುದು?", d_checker:"ಲಿಂಕ್, ಸಂದೇಶ ಅಥವಾ ಫೋಟೋ ಪರಿಶೀಲಿಸಿ", d_sim:"ನಕಲಿ ಪೊಲೀಸ್ ಕರೆಯ ಅಭ್ಯಾಸ ಮಾಡಿ", d_app:"ಈ ಆ್ಯಪ್ ಸುರಕ್ಷಿತವೇ?", d_report:"ಹಣ ಕಳೆದುಕೊಂಡಿದ್ದೀರಾ? ಈಗಲೇ ದೂರು ನೀಡಿ", d_tips:"ಸುರಕ್ಷಿತವಾಗಿರಲು ಸಲಹೆಗಳು", call_now:"ಹಣ ಕಳೆದುಕೊಂಡಿರಾ? 1930ಗೆ ಕರೆ ಮಾಡಿ",
  chk_sub:"ಹೇಗೆ ಪರಿಶೀಲಿಸಬೇಕು ಎಂದು ಆಯ್ಕೆಮಾಡಿ.", tab_text:"ಲಿಂಕ್ ಅಥವಾ ಸಂದೇಶ", tab_photo:"ಫೋಟೋ ಅಥವಾ ಸ್ಕ್ರೀನ್‌ಶಾಟ್", ph_text:"ಲಿಂಕ್ ಅಥವಾ ಸಂದೇಶವನ್ನು ಇಲ್ಲಿ ಅಂಟಿಸಿ", upload:"ಫೋಟೋ ಆಯ್ಕೆ ಮಾಡಲು ಒತ್ತಿ, ಅಥವಾ ಇಲ್ಲಿ ಡ್ರಾಪ್ / ಪೇಸ್ಟ್ ಮಾಡಿ",
  check:"ಈಗ ಪರಿಶೀಲಿಸಿ", checking:"ಪರಿಶೀಲಿಸಲಾಗುತ್ತಿದೆ…", clear:"ಅಳಿಸಿ", private:"ನೀವು ಪರಿಶೀಲಿಸಿದ್ದನ್ನು ನಾವು ಸಂಗ್ರಹಿಸುವುದಿಲ್ಲ.",
  lv_safe:"ಸುರಕ್ಷಿತ", lv_suspicious:"ಅನುಮಾನಾಸ್ಪದ", lv_harmful:"ಅಪಾಯಕಾರಿ", found:"ಕಂಡುಬಂದ ಎಚ್ಚರಿಕೆ ಸೂಚನೆಗಳು", todo:"ನೀವು ಏನು ಮಾಡಬೇಕು", see_tips:"ಎಲ್ಲಾ ಸಲಹೆಗಳನ್ನು ನೋಡಿ", share:"ಈ ಎಚ್ಚರಿಕೆಯನ್ನು ಮನೆಯವರೊಂದಿಗೆ ಹಂಚಿಕೊಳ್ಳಿ",
  err:"ಈಗ ಪರಿಶೀಲಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ. ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.", empty:"ದಯವಿಟ್ಟು ಲಿಂಕ್, ಸಂದೇಶ ಅಥವಾ ಫೋಟೋ ಸೇರಿಸಿ.", bad_img:"ದಯವಿಟ್ಟು ಫೋಟೋ ಆಯ್ಕೆಮಾಡಿ (JPG ಅಥವಾ PNG).", photo_fb:"ಫೋಟೋ ಪರಿಶೀಲನೆಗೆ ಸರ್ವರ್ ಬೇಕು. ದಯವಿಟ್ಟು ಸಂದೇಶದ ಪಠ್ಯವನ್ನು ಅಂಟಿಸಿ.",
  basic:"ನಿಮ್ಮ ಸಾಧನದಲ್ಲಿ ತ್ವರಿತ ಪರಿಶೀಲನೆ. ಸರ್ವರ್ ಪರಿಶೀಲನೆ ಲಭ್ಯವಿಲ್ಲ.", links:"ಲಿಂಕ್‌ಗಳು ಸಿಕ್ಕಿವೆ, ಅತ್ಯಂತ ಅಪಾಯಕಾರಿಯದನ್ನು ತೋರಿಸಲಾಗಿದೆ",
  r_ip:"ಲಿಂಕ್ ವೆಬ್‌ಸೈಟ್ ಹೆಸರಿನ ಬದಲು ಸಂಖ್ಯೆಗಳನ್ನು (ಐಪಿ ವಿಳಾಸ) ಬಳಸುತ್ತದೆ", r_look:"ವೆಬ್‌ಸೈಟ್ ಹೆಸರು ಬ್ಯಾಂಕ್ ಅಥವಾ ಪ್ರಸಿದ್ಧ ಬ್ರ್ಯಾಂಡ್ ಅನ್ನು ಅನುಕರಿಸುತ್ತದೆ", r_http:"ಲಿಂಕ್ ಸುರಕ್ಷಿತವಲ್ಲ (HTTPS ಇಲ್ಲ)", r_short:"ಚಿಕ್ಕ ಲಿಂಕ್ ನಿಜವಾದ ಗಮ್ಯಸ್ಥಾನವನ್ನು ಮರೆಮಾಡುತ್ತದೆ",
  r_kw:"ಸಂದೇಶದಲ್ಲಿ ಕೆವೈಸಿ, ಒಟಿಪಿ, ರೀಫಂಡ್, ತುರ್ತು, ಲಾಟರಿ ಮುಂತಾದ ಒತ್ತಡದ ಪದಗಳಿವೆ", r_otp:"ಇದು ಒಟಿಪಿ, ಪಿನ್ ಅಥವಾ ಪಾಸ್‌ವರ್ಡ್ ಹಂಚಿಕೊಳ್ಳಲು ಕೇಳುತ್ತದೆ", r_arrest:"ಬಂಧನ ಅಥವಾ ಪ್ರಕರಣದ ಬೆದರಿಕೆ ಇದೆ. ನಿಜವಾದ ಅಧಿಕಾರಿಗಳು ಸಂದೇಶ ಅಥವಾ ವಿಡಿಯೋ ಕರೆಯಲ್ಲಿ ಹೀಗೆ ಮಾಡುವುದಿಲ್ಲ", r_none:"ಪ್ರಮುಖ ಎಚ್ಚರಿಕೆ ಸೂಚನೆಗಳಿಲ್ಲ. ಆದರೂ ಕಳುಹಿಸಿದವರನ್ನು ಪರಿಶೀಲಿಸಿ.",
  tip_safe:"ಆದರೂ ಒಟಿಪಿ ಅಥವಾ ಪಿನ್ ಹಂಚಿಕೊಳ್ಳಬೇಡಿ.", tip_susp:"ಲಿಂಕ್ ಒತ್ತಬೇಡಿ, ವಿವರ ನೀಡಬೇಡಿ. ಅಧಿಕೃತ ವೆಬ್‌ಸೈಟ್ ಅಥವಾ ಆ್ಯಪ್‌ನಲ್ಲಿ ಪರಿಶೀಲಿಸಿ.", tip_harm:"ತೆರೆಯಬೇಡಿ. ಅಳಿಸಿ ಮತ್ತು 1930 ಅಥವಾ cybercrime.gov.in ನಲ್ಲಿ ದೂರು ನೀಡಿ.",
  sim_q:"ನೀವು ಏನು ಮಾಡುತ್ತೀರಿ?", sim_caller:"ಅಜ್ಞಾತ ನಂಬರ್", sim_msg:"ಇದು ಸಿಬಿಐ. ನಿಮ್ಮ ಹೆಸರಿನ ಪಾರ್ಸೆಲ್‌ನಲ್ಲಿ ಅಕ್ರಮ ವಸ್ತುಗಳಿವೆ. ನೀವು ಡಿಜಿಟಲ್ ಅರೆಸ್ಟ್‌ನಲ್ಲಿದ್ದೀರಿ. ಈ ವಿಡಿಯೋ ಕರೆಯಲ್ಲೇ ಇರಿ, ಯಾರಿಗೂ ಹೇಳಬೇಡಿ. ಹೆಸರು ತೆರವುಗೊಳಿಸಲು ₹50,000 ಪಾವತಿಸಿ.",
  simA:"ಕರೆಯಲ್ಲೇ ಇದ್ದು ಅವರು ಹೇಳಿದಂತೆ ಮಾಡುತ್ತೇನೆ", simB:"ಸುರಕ್ಷಿತವಾಗಿರಲು ಸ್ವಲ್ಪ ಹಣ ಪಾವತಿಸುತ್ತೇನೆ", simC:"ಕರೆ ಕಟ್ ಮಾಡಿ 1930ಗೆ ಕರೆ ಮಾಡುತ್ತೇನೆ",
  fbA:"ಸುರಕ್ಷಿತವಲ್ಲ. ನಿಜವಾದ ಅಧಿಕಾರಿಗಳು ವಿಡಿಯೋ ಕರೆಯಲ್ಲಿ ಯಾರನ್ನೂ ಬಂಧಿಸುವುದಿಲ್ಲ. ಕರೆಯಲ್ಲೇ ಇರುವುದೇ ವಂಚಕರಿಗೆ ಬೇಕಾದದ್ದು.", fbB:"ಎಂದಿಗೂ ಹಣ ಪಾವತಿಸಬೇಡಿ. ಯಾವುದೇ ಸಂಸ್ಥೆ ಪ್ರಕರಣ ಮುಚ್ಚಲು ಹಣ ಕೇಳುವುದಿಲ್ಲ. ಒಮ್ಮೆ ಪಾವತಿಸಿದರೆ ಇನ್ನಷ್ಟು ಬೇಡಿಕೆ ಬರುತ್ತದೆ.", fbC:"ಸರಿ! ಕರೆ ಕಟ್ ಮಾಡಿ, ಹಣ ಕೊಡಬೇಡಿ, 1930ಗೆ ಕರೆ ಮಾಡಿ. ತಕ್ಷಣ ಮನೆಯವರಿಗೆ ತಿಳಿಸಿ.", again:"ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ",
  app_title:"ಈ ಆ್ಯಪ್ ಸುರಕ್ಷಿತವೇ?", app_sub:"ನಿಜವಾದ ಎಲ್ಲವನ್ನೂ ಗುರುತಿಸಿ.", app_btn:"ಆ್ಯಪ್ ಪರಿಶೀಲಿಸಿ", app_low:"ಕಡಿಮೆ ಅಪಾಯ ಕಾಣುತ್ತದೆ. ಆದರೂ ಆ್ಯಪ್‌ಗಳನ್ನು ಪ್ಲೇ ಸ್ಟೋರ್‌ನಿಂದಲೇ ಇನ್‌ಸ್ಟಾಲ್ ಮಾಡಿ.", app_mid:"ಎಚ್ಚರಿಕೆ. ಅಧಿಕೃತ ವೆಬ್‌ಸೈಟ್‌ನಲ್ಲಿ ಖಚಿತಪಡಿಸುವವರೆಗೆ ಇನ್‌ಸ್ಟಾಲ್ ಮಾಡಬೇಡಿ.", app_high:"ಅಪಾಯಕಾರಿ. ಇನ್‌ಸ್ಟಾಲ್ ಮಾಡಬೇಡಿ. ಈಗಾಗಲೇ ಇದ್ದರೆ ಅನ್‌ಇನ್‌ಸ್ಟಾಲ್ ಮಾಡಿ ಮತ್ತು 1930ಗೆ ಕರೆ ಮಾಡಿ.",
  appItems:["ಇದು ವಾಟ್ಸಾಪ್ ಅಥವಾ ಎಸ್‌ಎಂಎಸ್ ಲಿಂಕ್, ಅಥವಾ APK ಫೈಲ್‌ನಿಂದ ಬಂದಿದೆ","ಇದು ನನ್ನ ಎಸ್‌ಎಂಎಸ್ ಅಥವಾ ಒಟಿಪಿ ಓದಲು ಕೇಳುತ್ತದೆ","ಇದು ಅಕ್ಸೆಸಿಬಿಲಿಟಿ ಅಥವಾ ಸ್ಕ್ರೀನ್ ಓವರ್‌ಲೇ ಕೇಳುತ್ತದೆ","ಇದು ರಿಮೋಟ್ ಆಕ್ಸೆಸ್ ಅಥವಾ ಡಿವೈಸ್ ಅಡ್ಮಿನ್ ಕೇಳುತ್ತದೆ","ಡೆವಲಪರ್ ಅಜ್ಞಾತ ಅಥವಾ ಡೌನ್‌ಲೋಡ್‌ಗಳು ಬಹಳ ಕಡಿಮೆ","ಇದು ಕೆವೈಸಿ, ಹಣ ಅಥವಾ ಬ್ಯಾಂಕ್ ವಿವರ ಕೇಳುತ್ತದೆ"],
  rep_title:"ವಂಚನೆಯ ದೂರು ನೀಡಿ", call_btn:"1930ಗೆ ಕರೆ ಮಾಡಿ", portal_btn:"cybercrime.gov.in ತೆರೆಯಿರಿ",
  repSteps:["ತಕ್ಷಣ 1930ಗೆ ಕರೆ ಮಾಡಿ","ವಹಿವಾಟು ತಡೆಯಲು ಬ್ಯಾಂಕ್‌ಗೆ ತಿಳಿಸಿ","ಸ್ಕ್ರೀನ್‌ಶಾಟ್, ನಂಬರ್, ವಹಿವಾಟು ಐಡಿ ಉಳಿಸಿ","cybercrime.gov.in ನಲ್ಲಿ ದೂರು ದಾಖಲಿಸಿ"],
  tips_title:"ನಿಮಗಾಗಿ ಸಲಹೆಗಳು", last:"ನಿಮ್ಮ ಕೊನೆಯ ಪರಿಶೀಲನೆಯಿಂದ", none:"ನೀವು ಇನ್ನೂ ಏನನ್ನೂ ಪರಿಶೀಲಿಸಿಲ್ಲ.", general:"ಪ್ರತಿದಿನ ಸುರಕ್ಷಿತವಾಗಿರಿ", done_logout:"ಮುಗಿಯಿತೇ? ನೀವು ಸುರಕ್ಷಿತವಾಗಿ ಲಾಗ್ ಔಟ್ ಆಗಬಹುದು.",
  genTips:["ನಿಮ್ಮ ಒಟಿಪಿ, ಪಿನ್ ಅಥವಾ ಪಾಸ್‌ವರ್ಡ್ ಯಾರಿಗೂ ಹೇಳಬೇಡಿ.","ನಿಜವಾದ ಪೊಲೀಸರು ವಿಡಿಯೋ ಕರೆಯಲ್ಲಿ ಯಾರನ್ನೂ ಬಂಧಿಸುವುದಿಲ್ಲ.","ಆ್ಯಪ್‌ಗಳನ್ನು ಪ್ಲೇ ಸ್ಟೋರ್‌ನಿಂದ ಮಾತ್ರ ಇನ್‌ಸ್ಟಾಲ್ ಮಾಡಿ.","ಅಜ್ಞಾತ ಲಿಂಕ್‌ಗಳನ್ನು, ತುರ್ತು ಎಂದು ಕಂಡರೂ, ಒತ್ತಬೇಡಿ.","ಭಯ ಅಥವಾ ಅವಸರ ಅನಿಸಿದರೆ ನಿಲ್ಲಿ, ಮನೆಯವರಿಗೆ ತಿಳಿಸಿ."],
  set_lang:"ಭಾಷೆ", set_size:"ಅಕ್ಷರದ ಗಾತ್ರ", size_n:"ಸಾಮಾನ್ಯ", size_l:"ದೊಡ್ಡದು"
},
hi: {
  menu:"मेनू", nav_home:"होम", nav_checker:"फ़िशिंग जांच", nav_sim:"स्कैम कॉल अभ्यास", nav_app:"ऐप जांच", nav_report:"शिकायत", nav_tips:"सुझाव", nav_settings:"सेटिंग्स", logout:"लॉग आउट",
  home_title:"स्वागत है। आज हम आपकी कैसे मदद करें?", d_checker:"लिंक, संदेश या फोटो जांचें", d_sim:"नकली पुलिस कॉल का अभ्यास करें", d_app:"क्या यह ऐप सुरक्षित है?", d_report:"पैसे गए? अभी शिकायत करें", d_tips:"सुरक्षित रहने की सलाह", call_now:"पैसे गए? 1930 पर फ़ोन करें",
  chk_sub:"जांचने का तरीका चुनें।", tab_text:"लिंक या संदेश", tab_photo:"फोटो या स्क्रीनशॉट", ph_text:"लिंक या संदेश यहाँ चिपकाएँ", upload:"फोटो चुनने के लिए दबाएँ, या यहाँ ड्रॉप / पेस्ट करें",
  check:"अभी जांचें", checking:"जांच हो रही है…", clear:"साफ़ करें", private:"आप जो जांचते हैं, हम उसे सहेजते नहीं।",
  lv_safe:"सुरक्षित", lv_suspicious:"संदिग्ध", lv_harmful:"खतरनाक", found:"मिले चेतावनी संकेत", todo:"आपको क्या करना चाहिए", see_tips:"सभी सुझाव देखें", share:"यह चेतावनी परिवार को भेजें",
  err:"अभी जांच नहीं हो सकी। फिर कोशिश करें।", empty:"कृपया लिंक, संदेश या फोटो जोड़ें।", bad_img:"कृपया फोटो चुनें (JPG या PNG)।", photo_fb:"फोटो जांच के लिए सर्वर चाहिए। कृपया संदेश का पाठ चिपकाएँ।",
  basic:"आपके डिवाइस पर त्वरित जांच। सर्वर जांच उपलब्ध नहीं थी।", links:"लिंक मिले, सबसे जोखिम वाला दिखाया गया है",
  r_ip:"लिंक वेबसाइट के नाम की जगह अंकों (आईपी पता) का उपयोग करता है", r_look:"वेबसाइट का नाम किसी बैंक या मशहूर ब्रांड की नकल करता है", r_http:"लिंक सुरक्षित नहीं है (HTTPS नहीं)", r_short:"छोटा लिंक असली मंज़िल छिपाता है",
  r_kw:"संदेश में केवाईसी, ओटीपी, रिफ़ंड, तुरंत, लॉटरी जैसे दबाव वाले शब्द हैं", r_otp:"यह ओटीपी, पिन या पासवर्ड साझा करने को कहता है", r_arrest:"इसमें गिरफ़्तारी या केस की धमकी है। असली अधिकारी संदेश या वीडियो कॉल पर ऐसा नहीं करते", r_none:"कोई बड़ा चेतावनी संकेत नहीं मिला। फिर भी भेजने वाले को जांचें।",
  tip_safe:"फिर भी ओटीपी या पिन किसी को न बताएँ।", tip_susp:"लिंक पर क्लिक न करें और जानकारी न भरें। आधिकारिक वेबसाइट या ऐप पर जाँचें।", tip_harm:"इसे न खोलें। हटा दें और 1930 या cybercrime.gov.in पर शिकायत करें।",
  sim_q:"आप क्या करेंगे?", sim_caller:"अज्ञात नंबर", sim_msg:"यह सीबीआई है। आपके नाम के पार्सल में अवैध सामान मिला है। आप डिजिटल अरेस्ट में हैं। इस वीडियो कॉल पर बने रहें और किसी को न बताएँ। नाम साफ़ करने के लिए ₹50,000 दें।",
  simA:"कॉल पर रहकर वही करूँगा जो वे कहें", simB:"सुरक्षित रहने के लिए थोड़ा पैसा दे दूँगा", simC:"कॉल काटकर 1930 पर फ़ोन करूँगा",
  fbA:"सुरक्षित नहीं। असली अधिकारी वीडियो कॉल पर किसी को गिरफ़्तार नहीं करते। कॉल पर बने रहना ही ठग चाहते हैं।", fbB:"कभी पैसे न दें। कोई एजेंसी केस बंद करने के लिए पैसे नहीं माँगती। एक बार देने पर और माँग आती है।", fbC:"सही! कॉल काटें, पैसे न दें और 1930 पर फ़ोन करें। तुरंत परिवार में किसी को बताएँ।", again:"फिर कोशिश करें",
  app_title:"क्या यह ऐप सुरक्षित है?", app_sub:"जो बातें सही हैं उन पर निशान लगाएँ।", app_btn:"ऐप जांचें", app_low:"कम जोखिम दिखता है। फिर भी ऐप केवल प्ले स्टोर से इंस्टॉल करें।", app_mid:"सावधान रहें। आधिकारिक वेबसाइट पर जाँचे बिना इंस्टॉल न करें।", app_high:"खतरनाक। इंस्टॉल न करें। पहले से है तो हटाएँ और 1930 पर फ़ोन करें।",
  appItems:["यह व्हाट्सऐप या एसएमएस लिंक, या APK फ़ाइल से आया है","यह मेरे एसएमएस या ओटीपी पढ़ना चाहता है","यह एक्सेसिबिलिटी या स्क्रीन ओवरले माँगता है","यह रिमोट एक्सेस या डिवाइस एडमिन माँगता है","डेवलपर अज्ञात है या डाउनलोड बहुत कम हैं","यह केवाईसी, पैसे या बैंक विवरण माँगता है"],
  rep_title:"धोखाधड़ी की शिकायत करें", call_btn:"1930 पर फ़ोन करें", portal_btn:"cybercrime.gov.in खोलें",
  repSteps:["तुरंत 1930 पर फ़ोन करें","बैंक को लेन-देन रोकने के लिए बताएँ","स्क्रीनशॉट, नंबर और लेन-देन आईडी सहेजें","cybercrime.gov.in पर शिकायत दर्ज करें"],
  tips_title:"आपके लिए सुझाव", last:"आपकी पिछली जांच से", none:"आपने अभी कुछ नहीं जांचा है।", general:"रोज़ सुरक्षित रहें", done_logout:"हो गया? आप सुरक्षित रूप से लॉग आउट कर सकते हैं।",
  genTips:["अपना ओटीपी, पिन या पासवर्ड किसी को न बताएँ।","असली पुलिस वीडियो कॉल पर किसी को गिरफ़्तार नहीं करती।","ऐप केवल प्ले स्टोर से ही इंस्टॉल करें।","अज्ञात लिंक पर क्लिक न करें, भले ही वे जरूरी लगें।","डर या जल्दबाज़ी लगे तो रुकें और परिवार को बताएँ।"],
  set_lang:"भाषा", set_size:"अक्षरों का आकार", size_n:"सामान्य", size_l:"बड़ा"
}};

const $ = (id) => document.getElementById(id);
const add = (p, tag, text, cls) => { const e = document.createElement(tag); if (text) e.textContent = text; if (cls) e.className = cls; p.appendChild(e); return e; };
const store = { get: (k) => { try { return localStorage.getItem(k); } catch { return null; } }, set: (k, v) => { try { localStorage.setItem(k, v); } catch {} } };
let lang = store.get("lang") || "en", view = "home", lastResult = null, photoFile = null, photoMode = false;
const t = (k) => T[lang][k] ?? T.en[k] ?? k;

const ICON = {
  home:"M3 11l9-8 9 8M5 10v10h14V10",
  checker:"M10 13a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-1 1M14 11a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l1-1",
  sim:"M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z",
  app:"M7 2h10a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2zM12 18h.01",
  report:"M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1zM4 22v-7",
  tips:"M9 18h6M10 22h4M12 2a7 7 0 0 0-4 12.7c.6.5 1 1.3 1 2.3h6c0-1 .4-1.8 1-2.3A7 7 0 0 0 12 2z",
  settings:"M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6"
};
const VIEWS = Object.keys(ICON);
const svg = (d) => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;

/* ---------- build nav, tiles, chips ---------- */
VIEWS.forEach((v) => {
  const b = add($("nav"), "button", "", "navbtn"); b.dataset.view = v; b.innerHTML = svg(ICON[v]) + `<span data-i18n="nav_${v}"></span>`; b.onclick = () => go(v);
});
["checker", "sim", "app", "report", "tips"].forEach((v) => {
  const b = add($("tiles"), "button", "", "tile"); b.innerHTML = `<span class="ico">${svg(ICON[v])}</span><strong data-i18n="nav_${v}"></strong><small data-i18n="d_${v}"></small>`; b.onclick = () => go(v);
});
const LANGS = [["en", "English"], ["kn", "ಕನ್ನಡ"], ["hi", "हिन्दी"]];
[$("langs"), $("langSet")].forEach((box) => LANGS.forEach(([c, n]) => { const b = add(box, "button", n); b.type = "button"; b.dataset.lang = c; b.onclick = () => setLang(c); }));
[["n", "size_n"], ["l", "size_l"]].forEach(([c, k]) => { const b = add($("sizeSet"), "button", ""); b.type = "button"; b.dataset.size = c; b.dataset.i18n = k; b.onclick = () => setSize(c); });

/* ---------- language + size ---------- */
function setLang(c) { lang = c; store.set("lang", c); applyLang(); }
function setSize(c) { document.documentElement.classList.toggle("large", c === "l"); store.set("size", c); document.querySelectorAll("[data-size]").forEach((b) => b.setAttribute("aria-pressed", b.dataset.size === c)); }
function applyLang() {
  document.documentElement.lang = lang;
  document.querySelectorAll("[data-i18n]").forEach((e) => { e.textContent = t(e.dataset.i18n); });
  document.querySelectorAll("[data-ph]").forEach((e) => { e.placeholder = t(e.dataset.ph); });
  document.querySelectorAll("[data-lang]").forEach((b) => b.setAttribute("aria-pressed", b.dataset.lang === lang));
  document.title = "Cyber Safe | " + t("nav_" + view);
  renderApp(); renderSim(); renderReport(); renderTips();
}

/* ---------- views ---------- */
function go(v) {
  if (!VIEWS.includes(v)) v = "home";
  view = v;
  VIEWS.forEach((x) => { $("v-" + x).hidden = x !== v; });
  document.querySelectorAll(".navbtn[data-view]").forEach((b) => b.toggleAttribute("aria-current", b.dataset.view === v));
  document.title = "Cyber Safe | " + t("nav_" + v);
  if (v === "tips") renderTips();
  closeMenu(); window.scrollTo(0, 0);
  if (location.hash !== "#" + v) history.replaceState(null, "", "#" + v);
}
const closeMenu = () => { $("side").classList.remove("open"); $("scrim").classList.remove("show"); };
$("menuBtn").onclick = () => { $("side").classList.add("open"); $("scrim").classList.add("show"); };
$("scrim").onclick = closeMenu;
window.addEventListener("hashchange", () => go(location.hash.slice(1)));

/* ---------- result card (used by checker, app checker, suggestions) ---------- */
function renderResult(box, d, buttons = true) {
  box.replaceChildren(); box.className = "result " + d.level; box.hidden = false;
  add(add(box, "p"), "span", t("lv_" + d.level), "badge");
  const m = add(box, "div", "", "meter"); const bar = add(m, "i"); bar.style.width = Math.max(6, Math.min(100, d.score)) + "%";
  if (d.note) add(box, "p", d.note, "note");
  if (d.reasons?.length) { add(box, "h3", t("found")); const ul = add(box, "ul"); d.reasons.forEach((r) => add(ul, "li", r)); }
  if (d.tips?.length) { add(box, "h3", t("todo")); const ul = add(box, "ul"); d.tips.forEach((r) => add(ul, "li", r)); }
  if (buttons) {
    const a = add(box, "button", t("see_tips"), "btn primary"); a.type = "button"; a.onclick = () => go("tips");
    const s = add(box, "button", t("share"), "btn"); s.type = "button"; s.onclick = () => shareResult(d);
    if (d.level !== "safe") { const r = add(box, "a", t("call_btn"), "btn"); r.href = "tel:1930"; }
  }
}
async function shareResult(d) {
  const text = `Cyber Safe: ${t("lv_" + d.level)}. ${(d.tips && d.tips[0]) || ""} (1930)`;
  try { if (navigator.share) await navigator.share({ text }); else await navigator.clipboard.writeText(text); } catch {}
}

/* ---------- checker: link / message / photo ---------- */
const URL_RE = /(?:https?:\/\/|www\.)[^\s<>"')]+|\b(?:\d{1,3}\.){3}\d{1,3}(?:[:\/][^\s]*)?|\b(?:[a-z0-9-]+\.)+(?:com|in|net|org|info|xyz|top|co|me|ly|app|link|site|online|click|live)\b(?:\/[^\s]*)?/gi;
const SHORT = ["bit.ly", "tinyurl.com", "t.co", "goo.gl", "is.gd", "cutt.ly", "rb.gy", "shorturl.at", "ow.ly", "tiny.cc"];
const BRANDS = { sbi: ["sbi.co.in", "onlinesbi.sbi"], hdfc: ["hdfcbank.com"], icici: ["icicibank.com"], axis: ["axisbank.com"], paytm: ["paytm.com"], phonepe: ["phonepe.com"], amazon: ["amazon.in", "amazon.com"], flipkart: ["flipkart.com"], irctc: ["irctc.co.in"], uidai: ["uidai.gov.in"], aadhaar: ["uidai.gov.in"], incometax: ["incometax.gov.in"], indiapost: ["indiapost.gov.in"], whatsapp: ["whatsapp.com"], google: ["google.com"] };
const KW_RE = /\b(kyc|otp|refund|urgent|urgently|lottery|prize|winner|blocked|suspended|expire[sd]?|verify|claim|work from home|part[- ]time job|parcel|customs)\b/i;
const OTP_RE = /(share|send|give|enter|tell|provide|submit).{0,25}\b(otp|pin|password|cvv)\b|\b(otp|pin|cvv)\b.{0,20}\b(share|send)/i;
const ARREST_RE = /digital arrest|arrest warrant|under arrest|money laundering|narcotics|illegal items|\bcbi\b/i;

function scoreUrl(raw) {
  const reasons = []; let score = 0;
  let u; try { u = new URL(/^[a-z]+:\/\//i.test(raw) ? raw : "http://" + raw); } catch { return { score, reasons }; }
  const host = u.hostname.toLowerCase().replace(/^www\./, "");
  if (/^\d{1,3}(\.\d{1,3}){3}$/.test(host)) { score += 25; reasons.push(t("r_ip")); }
  for (const [b, official] of Object.entries(BRANDS)) if (host.includes(b) && !official.some((o) => host === o || host.endsWith("." + o))) { score += 25; reasons.push(t("r_look")); break; }
  if (/^http:\/\//i.test(raw)) { score += 15; reasons.push(t("r_http")); }
  if (SHORT.includes(host)) { score += 15; reasons.push(t("r_short")); }
  return { score, reasons };
}
function analyze(text) {
  const urls = [...new Set(text.match(URL_RE) || [])].slice(0, 20);
  let best = { score: 0, reasons: [] };
  urls.forEach((u) => { const r = scoreUrl(u); if (r.score > best.score) best = r; });
  let { score } = best; const reasons = [...best.reasons];
  if (KW_RE.test(text)) { score += 15; reasons.push(t("r_kw")); }
  if (OTP_RE.test(text)) { score += 30; reasons.push(t("r_otp")); }
  if (ARREST_RE.test(text)) { score += 40; reasons.push(t("r_arrest")); }
  const level = score >= 60 ? "harmful" : score >= 30 ? "suspicious" : "safe";
  if (!reasons.length) reasons.push(t("r_none"));
  const d = { level, score, reasons, tips: [t(level === "safe" ? "tip_safe" : level === "suspicious" ? "tip_susp" : "tip_harm")] };
  if (urls.length > 1) d.note = `${urls.length} ${t("links")}`;
  return d;
}
async function shrink(file) {
  try {
    const bmp = await createImageBitmap(file); const k = Math.min(1, 1280 / Math.max(bmp.width, bmp.height));
    const c = document.createElement("canvas"); c.width = Math.round(bmp.width * k); c.height = Math.round(bmp.height * k);
    c.getContext("2d").drawImage(bmp, 0, 0, c.width, c.height);
    return await new Promise((r) => c.toBlob(r, "image/jpeg", 0.82));
  } catch { return file; }
}
async function callServer(text) {
  const ctl = new AbortController(); const timer = setTimeout(() => ctl.abort(), 20000);
  try {
    let res;
    if (photoMode) { const fd = new FormData(); fd.append("image", await shrink(photoFile), "check.jpg"); fd.append("lang", lang); res = await fetch("/api/check-image", { method: "POST", body: fd, signal: ctl.signal }); }
    else res = await fetch("/api/check", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ input: text, lang }), signal: ctl.signal });
    if (!res.ok) throw new Error("server");
    const d = await res.json();
    return { level: String(d.level).toLowerCase(), score: Number(d.score) || 0, reasons: d.reasons || [], tips: d.tips || [] };
  } finally { clearTimeout(timer); }
}
function showErr(msg) { const b = $("chkResult"); b.replaceChildren(); b.className = "result err"; b.textContent = msg; b.hidden = false; }
function setMode(photo) {
  photoMode = photo;
  $("mText").setAttribute("aria-selected", !photo); $("mPhoto").setAttribute("aria-selected", photo);
  $("chkText").hidden = photo; $("drop").hidden = !photo; $("chkResult").hidden = true;
}
function setPhoto(f) {
  if (!f || !f.type.startsWith("image/")) return showErr(t("bad_img"));
  photoFile = f; $("prev").src = URL.createObjectURL(f); $("prev").hidden = false; $("chkResult").hidden = true;
}
$("mText").onclick = () => setMode(false);
$("mPhoto").onclick = () => setMode(true);
$("chkFile").onchange = (e) => setPhoto(e.target.files[0]);
$("drop").ondragover = (e) => e.preventDefault();
$("drop").ondrop = (e) => { e.preventDefault(); setPhoto(e.dataTransfer.files[0]); };
document.addEventListener("paste", (e) => { const f = [...(e.clipboardData?.files || [])].find((x) => x.type.startsWith("image/")); if (f && view === "checker") { setMode(true); setPhoto(f); } });
$("clearBtn").onclick = () => { $("chkText").value = ""; photoFile = null; $("prev").hidden = true; $("chkFile").value = ""; $("chkResult").hidden = true; };
$("chkForm").onsubmit = async (e) => {
  e.preventDefault();
  const text = $("chkText").value.trim().slice(0, 5000);
  if (photoMode ? !photoFile : !text) return showErr(t("empty"));
  const btn = $("chkBtn"); btn.disabled = true; btn.textContent = t("checking");
  try {
    let d;
    try { d = await callServer(text); }
    catch { if (photoMode) throw new Error("photo"); d = analyze(text); d.note = [t("basic"), d.note].filter(Boolean).join(" "); }
    lastResult = d; renderResult($("chkResult"), d); $("chkResult").scrollIntoView({ behavior: "smooth", block: "nearest" });
  } catch (err) { showErr(err.message === "photo" ? t("photo_fb") : t("err")); }
  btn.disabled = false; btn.textContent = t("check");
};

/* ---------- scam simulator ---------- */
function renderSim() {
  const box = $("simBox"); box.replaceChildren();
  const c = add(box, "div", "", "call"); add(c, "small", t("sim_caller")); add(c, "p", t("sim_msg"));
  add(box, "h2", t("sim_q"));
  ["A", "B", "C"].forEach((k) => { const b = add(box, "button", t("sim" + k), "opt"); b.type = "button"; b.onclick = () => {
    box.querySelectorAll(".opt").forEach((o) => { o.disabled = true; });
    add(box, "p", t("fb" + k), "fb " + (k === "C" ? "good" : "bad"));
    const again = add(box, "button", t("again"), "btn"); again.type = "button"; again.onclick = renderSim;
  }; });
}

/* ---------- app checker ---------- */
const WEIGHTS = [1, 2, 2, 2, 1, 2];
function renderApp() {
  const box = $("appList"), old = [...box.querySelectorAll("input")].map((i) => i.checked); box.replaceChildren();
  t("appItems").forEach((txt, i) => { const l = add(box, "label"); const c = add(l, "input"); c.type = "checkbox"; c.checked = !!old[i]; add(l, "span", txt); });
  $("appResult").hidden = true;
}
$("appBtn").onclick = () => {
  const on = [...$("appList").querySelectorAll("input")].map((i, n) => (i.checked ? n : -1)).filter((n) => n >= 0);
  const score = on.reduce((s, n) => s + WEIGHTS[n], 0);
  const level = score >= 5 ? "harmful" : score >= 2 ? "suspicious" : "safe";
  const d = { level, score: Math.min(100, score * 14), reasons: on.map((n) => t("appItems")[n]), tips: [t(level === "safe" ? "app_low" : level === "suspicious" ? "app_mid" : "app_high")] };
  lastResult = d; renderResult($("appResult"), d);
};

/* ---------- report, suggestions ---------- */
function renderReport() { const ol = $("repSteps"); ol.replaceChildren(); t("repSteps").forEach((s) => add(ol, "li", s)); }
function renderTips() {
  const box = $("lastBox"); box.replaceChildren();
  add(box, "h2", t("last"));
  if (lastResult) { const r = add(box, "div"); renderResult(r, lastResult, false); } else add(box, "p", t("none"), "sub");
  const ul = $("genTips"); ul.replaceChildren(); t("genTips").forEach((s) => add(ul, "li", s));
}

/* ---------- logout ---------- */
async function logout() {
  try {
    const { initializeApp } = await import("https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js");
    const { getAuth, signOut } = await import("https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js");
    await signOut(getAuth(initializeApp(FIREBASE_CONFIG)));
  } catch {}
  window.location.href = "/login";
}
$("logoutBtn").onclick = logout; $("logoutBtn2").onclick = logout;

/* ---------- start ---------- */
setSize(store.get("size") || "n");
applyLang();
go(location.hash.slice(1) || "home");