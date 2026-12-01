const STORAGE_KEY = "scamshield-history-v1";

const translations = {
  en: {
    navDashboard: "Overview", navMessage: "Message checker", navUrl: "Link checker",
    navCheckup: "Safety checkup", navEmergency: "Fraud response", navHistory: "Analysis history",
    navSafety: "Safety centre", navAbout: "About & limits", privacyTitle: "Your privacy matters",
    privacyText: "Analysis runs here; your input isn't uploaded.", personalSpace: "Personal space",
    workspace: "Workspace", localOnly: "Private · local only", footerDisclaimer: "Awareness support, not a guarantee of fraud detection.",
    titleDashboard: "Overview", titleMessage: "Message checker", titleUrl: "Link checker",
    titleCheckup: "Safety checkup", titleEmergency: "Fraud response", titleHistory: "Analysis history",
    titleSafety: "Safety centre", titleAbout: "About & limits", openMessage: "Check a message",
    openUrl: "Check a link", save: "Save result", saved: "Saved to local history.",
    clear: "Clear", analyze: "Review message", checkUrl: "Review link", delete: "Delete",
    noHistory: "No saved analyses yet.", historyHint: "Your saved checks appear here, stored only on this device.",
    results: "Assessment", indicators: "Observable indicators", saferActions: "Safer next steps",
    localNote: "This is a basic, rule-based check performed in your browser. No AI service, threat-intelligence database, or external URL lookup is connected.",
    emptyResults: "Enter content to get an assessment.", dashboardWelcome: "A clearer view of what's safe online.",
    dashboardSub: "Review a suspicious message or link, learn what to look for, and decide your next step with confidence.",
    quickTools: "Tools for everyday safety", quickToolsSub: "Start with a quick, private check.",
    messageCard: "Review text for urgency and unusual requests.", urlCard: "Inspect link structure without opening it.",
    checkupCard: "Build safer habits with a simple self-check.", emergencyCard: "Find practical steps after a suspected incident.",
    safetyCard: "Browse guidance for common scams.", historyCard: "View or delete summaries saved on this device.",
    messageEyebrow: "LOCAL MESSAGE REVIEW", urlEyebrow: "LOCAL URL REVIEW", checkupEyebrow: "PRIVATE SELF-CHECK",
    emergencyEyebrow: "INCIDENT SUPPORT", safetyEyebrow: "PRACTICAL GUIDANCE", aboutEyebrow: "TRANSPARENCY",
    safetyNote: "SAFETY NOTE", paymentSafety: "PAYMENT SAFETY", markCompleted: "Mark action completed",
    historyEyebrow: "LOCAL STORAGE", viewAssessment: "View assessment",
    scoreProgress: "answered. Complete all questions to see your checklist score.", chooseLanguage: "Choose language",
    recentActivity: "Recent activity", recentNone: "Your saved checks will show up here.",
    dailyTip: "A small habit, a safer day", tipTitle: "Pause before you pay", tipBody: "A real bank or government agency will never ask you to share an OTP or PIN over a call or message.",
    awarenessOnly: "ScamShield offers educational, rule-based checks—not verified threat intelligence. A low-risk result does not mean something is safe.",
    messageTitle: "Check a suspicious message", messageSub: "Paste a text message or chat to review common scam warning signs. This check stays in your browser.",
    messageInputLabel: "Message text", messagePlaceholder: "Paste the suspicious SMS, WhatsApp, or social media message here…",
    messageHelper: "Don't include passwords, OTPs, PINs, or bank details.", messagePrivacy: "Your message stays in this browser and is not sent to an AI service.",
    lookFor: "What this check looks for", msgRule1: "Urgency, threats, or too-good-to-be-true rewards",
    msgRule2: "Requests for OTPs, PINs, passwords, or payment", msgRule3: "Links and unfamiliar contact details",
    urlTitle: "Check a suspicious link", urlSub: "Inspect URL structure without visiting the destination. Nothing is fetched or opened.",
    urlInputLabel: "URL to review", urlPlaceholder: "https://example.com/verify-account",
    urlHelper: "Paste the full link. Do not open it to check it.", urlPrivacy: "The address is parsed locally; the destination is never contacted.",
    urlLooksFor: "What this check looks for", urlRule1: "IP address or unusual hostname structure",
    urlRule2: "URL shorteners, deceptive subdomains, and encoded characters",
    urlRule3: "Sensitive-looking words or unusual URL length",
    high: "High caution", medium: "Use caution", low: "Fewer signals found",
    inconclusive: "Inconclusive", safeActions: "Don't click, reply, or share sensitive information. Verify through a known official channel.",
    safeLinkActions: "Don't open the link. Visit the service using its official app or a web address you type yourself.",
    noSignals: "This basic check found no obvious warning signs. That does not prove the message is genuine.",
    noLinkSignals: "No obvious structural warning signs were detected. This does not verify the website or its reputation.",
    emptyMessage: "Enter a message to review.", emptyUrl: "Enter a URL to review.",
    messageRisk: "Potential warning signs found in this message. Treat it carefully and verify any request independently.",
    urlRisk: "Potentially suspicious URL patterns were found. Do not visit it based on this check.",
    highUrgency: "Uses urgent or threatening language to pressure you into acting quickly.",
    credentialAsk: "Asks for an OTP, PIN, password, or banking details. Legitimate services should not ask for these in a message.",
    paymentAsk: "Appears to request payment, a fee, or a money transfer.",
    rewardAsk: "Promises a prize, reward, or unusually attractive offer that may be used to prompt a response.",
    hasLink: "Contains a link. Its destination has not been opened or verified.",
    unfamiliarSender: "Mentions an unfamiliar number, sender, or support contact. Verify independently.",
    shortener: "Uses a URL shortener, which hides the final destination.",
    ipHost: "Uses an IP address instead of a recognizable domain name.",
    nonHttps: "Does not use HTTPS. Even HTTPS alone does not prove that a site is safe.",
    userInfo: "Contains text before the hostname that could make the address misleading.",
    encoded: "Contains encoded or non-standard characters that can obscure parts of an address.",
    suspiciousTerms: "The address contains sign-in, verification, or payment-related terms.",
    longUrl: "The address is unusually long, which can make it harder to inspect.",
    manySubdomains: "Has several subdomain levels. Check the actual domain carefully.",
    invalidUrl: "This doesn't look like a complete, valid URL. Check it and try again.",
    notHttp: "Only HTTP and HTTPS web addresses can be reviewed here.",
    historyTitle: "Saved locally", historyClearConfirm: "Delete all saved analysis records from this browser?",
    checkupTitle: "Personal safety checkup", checkupSub: "A short, private self-assessment to help you spot useful next steps. This is not a security audit.",
    scoreTitle: "Your self-check progress", scoreBefore: "Complete the questions to see a transparent checklist score.",
    scoreAfter: "of recommended habits checked. This is educational guidance, not an audit.",
    basics: "Account basics", devices: "Devices & browsing",
    qMfa: "Do you use multi-factor authentication on important accounts?", qUnique: "Do you use unique passwords for important accounts?",
    qUpdates: "Do you install phone and computer updates promptly?", qLock: "Do your devices have a screen lock?",
    qBackup: "Do you keep a backup of important files?", qLinks: "Do you verify unexpected links before opening them?",
    qRecovery: "Are your account recovery options current?", qWifi: "Do you avoid sensitive activity on untrusted Wi-Fi?",
    yes: "Yes", no: "Not yet", unsure: "Not sure", recommendations: "Suggested next steps",
    emergencyTitle: "What happened?", emergencySub: "Choose the closest situation to see practical first steps. If money was taken, act quickly and contact your bank.",
    clicked: "Clicked a suspicious link", clickedSub: "You opened a link or webpage",
    otp: "Shared an OTP or password", otpSub: "You shared a code or login detail",
    money: "Money sent or payment fraud", moneySub: "You sent money or see an unknown payment",
    app: "Installed an unfamiliar app", appSub: "You installed an APK or remote-access app",
    identity: "Possible identity misuse", identitySub: "Someone may be using your personal details",
    emergencyHeading: "Prioritize these steps", emergencyCall: "If money was lost, contact your bank/payment provider immediately using its official app or the number on your card. In India, call 1930 promptly to report suspected cyber financial fraud.",
    emergencyPortal: "You can also report at the official National Cyber Crime Reporting Portal. ScamShield cannot block accounts, reverse transactions, or file reports for you.",
    preserve: "Preserve evidence such as messages, transaction IDs, phone numbers, and screenshots. Do not delete the original conversation.",
    clickedAction1: "Stop interacting with the page. If you entered a password, change it from the official app/site and enable MFA.",
    clickedAction2: "If a file was downloaded, don't open it. Run your device's built-in security scan and seek trusted technical help if unsure.",
    otpAction1: "Contact the affected bank or service immediately using an official channel; ask them to secure the account and review recent activity.",
    otpAction2: "Change the exposed password from the official app/site. If reused elsewhere, update those accounts too.",
    moneyAction1: "Contact your bank/payment provider now using its official app or the number on your card; ask them to flag the transaction.",
    moneyAction2: "In India, call 1930 promptly and report at cybercrime.gov.in. Keep transaction IDs and screenshots.",
    appAction1: "Disconnect the device from the internet if you suspect remote access. Do not open banking apps on that device.",
    appAction2: "Use a trusted device to contact your bank if needed. Get help removing the app; don't factory-reset before preserving evidence if a report is needed.",
    identityAction1: "Secure affected accounts: change passwords from official apps/sites, enable MFA, and review recovery details and recent sessions.",
    identityAction2: "Contact relevant institutions through verified channels and ask what protective steps they recommend.",
    call1930: "Call 1930", officialPortal: "Official cybercrime portal ↗",
    noEmergency: "Select a situation above to show tailored guidance.",
    safetyTitle: "Practical steps for common scams", safetySub: "Quick guidance you can use before or after a suspicious contact.",
    bankTitle: "Banking & fake KYC", bankText: "Never share OTPs, PINs, or passwords. Contact your bank using the number on your card or the official app—not a number in an unexpected message.",
    upiTitle: "UPI & payment requests", upiText: "Entering a UPI PIN authorizes a payment; it is not needed to receive money. Check the payee and amount before approving any request.",
    qrTitle: "QR codes", qrText: "A QR code can lead to a payment or a webpage. Preview the destination and never enter credentials or approve a payment you did not intend.",
    linkTitle: "Unexpected links", linkText: "Avoid signing in from message links. Open the official app or type the organization's known web address yourself.",
    accessTitle: "Remote-access requests", accessText: "Do not install remote-control apps or share your screen for unsolicited support. Hang up and contact the company through a verified channel.",
    reportTitle: "Report suspected cyber financial fraud in India", reportText: "Call the official helpline 1930 promptly and visit the Government of India's National Cyber Crime Reporting Portal.",
    aboutTitle: "What ScamShield does—and doesn't do", aboutSub: "A straightforward explanation of this prototype's capabilities and limitations.",
    aboutChecks: "Current checks", aboutChecksText: "Message and URL assessments use simple, visible pattern checks that run in your browser. They do not use AI, contact websites, or consult a verified threat-intelligence source.",
    aboutLimits: "Important limitations", aboutLimitsText: "Checks can miss scams or flag legitimate content. A reassuring result does not establish that a sender, link, or offer is trustworthy. Do not rely on this tool for urgent financial or security decisions.",
    aboutPrivacy: "Data & privacy", aboutPrivacyText: "Analyses run locally in this browser. Only saved summaries are kept in this browser's local storage; you can remove one or clear them all from Analysis history. Avoid submitting secrets or financial credentials.",
    aboutAi: "AI & reporting", aboutAiText: "No AI service, account blocking, payment reversal, or official report submission is implemented in this prototype.",
    messageRecordLabel: "Message check", urlRecordLabel: "Link check",
    close: "Close", seeAll: "See all"
  },
  hi: {
    navDashboard: "होम", navMessage: "मैसेज जाँच", navUrl: "लिंक जाँच", navCheckup: "सुरक्षा जाँच",
    navEmergency: "धोखाधड़ी सहायता", navHistory: "जाँच इतिहास", navSafety: "सुरक्षा केंद्र",
    navAbout: "जानकारी और सीमाएँ", privacyTitle: "आपकी निजता महत्वपूर्ण है",
    privacyText: "जाँच यहीं होती है; आपकी सामग्री अपलोड नहीं होती।", personalSpace: "आपका क्षेत्र",
    workspace: "कार्यस्थल", localOnly: "निजी · केवल यहीं", footerDisclaimer: "जागरूकता सहायता; धोखाधड़ी पहचानने की गारंटी नहीं।",
    titleDashboard: "होम", titleMessage: "मैसेज जाँच", titleUrl: "लिंक जाँच", titleCheckup: "सुरक्षा जाँच",
    titleEmergency: "धोखाधड़ी सहायता", titleHistory: "जाँच इतिहास", titleSafety: "सुरक्षा केंद्र", titleAbout: "जानकारी और सीमाएँ",
    openMessage: "मैसेज जाँचें", openUrl: "लिंक जाँचें", save: "परिणाम सहेजें", saved: "स्थानीय इतिहास में सहेजा गया।",
    clear: "मिटाएँ", analyze: "मैसेज की समीक्षा करें", checkUrl: "लिंक की समीक्षा करें", delete: "हटाएँ",
    noHistory: "अभी कोई जाँच सहेजी नहीं गई है।", historyHint: "सहेजी गई जाँच केवल इसी डिवाइस पर दिखेगी।",
    results: "आकलन", indicators: "दिखने वाले संकेत", saferActions: "सुरक्षित अगले कदम",
    localNote: "यह आपके ब्राउज़र में किया गया एक बुनियादी नियम-आधारित परीक्षण है। कोई AI सेवा, खतरा-जानकारी डेटाबेस या बाहरी URL जाँच जुड़ी नहीं है।",
    emptyResults: "आकलन के लिए सामग्री दर्ज करें।", dashboardWelcome: "ऑनलाइन सुरक्षा की स्पष्ट समझ।",
    dashboardSub: "संदिग्ध संदेश या लिंक की समीक्षा करें, संकेतों को समझें और सोच-समझकर अगला कदम चुनें।",
    quickTools: "रोज़मर्रा की सुरक्षा के उपकरण", quickToolsSub: "एक निजी त्वरित जाँच से शुरू करें।",
    messageCard: "जल्दबाज़ी और असामान्य अनुरोध देखने के लिए संदेश जाँचें।", urlCard: "लिंक खोले बिना उसकी संरचना देखें।",
    checkupCard: "छोटी स्व-जाँच से सुरक्षित आदतें अपनाएँ।", emergencyCard: "संदिग्ध घटना के बाद व्यावहारिक कदम जानें।",
    safetyCard: "आम धोखाधड़ी से बचाव की सलाह पढ़ें।", historyCard: "इस डिवाइस पर सहेजी जाँच देखें या हटाएँ।",
    messageEyebrow: "स्थानीय मैसेज जाँच", urlEyebrow: "स्थानीय लिंक जाँच", checkupEyebrow: "निजी स्व-जाँच",
    emergencyEyebrow: "घटना सहायता", safetyEyebrow: "व्यावहारिक मार्गदर्शन", aboutEyebrow: "पारदर्शिता",
    safetyNote: "सुरक्षा सूचना", paymentSafety: "भुगतान सुरक्षा", markCompleted: "कदम पूरा हुआ चिह्नित करें",
    historyEyebrow: "स्थानीय संग्रहण", viewAssessment: "आकलन देखें",
    scoreProgress: "जवाब दिए। स्कोर देखने के लिए सभी प्रश्न पूरे करें।", chooseLanguage: "भाषा चुनें",
    recentActivity: "हाल की गतिविधि", recentNone: "सहेजी गई जाँच यहाँ दिखाई देंगी।",
    dailyTip: "छोटी आदत, बेहतर सुरक्षा", tipTitle: "भुगतान से पहले रुकें", tipBody: "बैंक या सरकारी संस्था कभी भी कॉल या संदेश पर OTP या PIN साझा करने को नहीं कहती।",
    awarenessOnly: "ScamShield शैक्षिक, नियम-आधारित जाँच देता है—सत्यापित खतरा जानकारी नहीं। कम जोखिम का अर्थ सुरक्षित होना नहीं है।",
    messageTitle: "संदिग्ध संदेश जाँचें", messageSub: "आम धोखाधड़ी संकेत देखने के लिए संदेश यहाँ डालें। जाँच इसी ब्राउज़र में होती है।",
    messageInputLabel: "संदेश", messagePlaceholder: "संदिग्ध SMS, WhatsApp या सोशल मीडिया संदेश यहाँ डालें…",
    messageHelper: "पासवर्ड, OTP, PIN या बैंक विवरण शामिल न करें।", messagePrivacy: "आपका संदेश इसी ब्राउज़र में रहता है; AI सेवा को नहीं भेजा जाता।",
    lookFor: "इस जाँच में देखे जाने वाले संकेत", msgRule1: "जल्दबाज़ी, धमकी या असामान्य इनाम",
    msgRule2: "OTP, PIN, पासवर्ड या भुगतान की माँग", msgRule3: "लिंक और अनजान संपर्क जानकारी",
    high: "अधिक सावधानी", medium: "सावधानी रखें", low: "कम संकेत मिले", inconclusive: "निष्कर्ष स्पष्ट नहीं",
    safeActions: "क्लिक, जवाब या संवेदनशील जानकारी साझा न करें। आधिकारिक माध्यम से स्वतंत्र रूप से पुष्टि करें।",
    safeLinkActions: "लिंक न खोलें। आधिकारिक ऐप इस्तेमाल करें या सेवा का पता स्वयं टाइप करें।",
    noSignals: "इस बुनियादी जाँच में स्पष्ट चेतावनी संकेत नहीं मिले। इससे संदेश असली साबित नहीं होता।",
    noLinkSignals: "URL में स्पष्ट संरचनात्मक संकेत नहीं मिले। वेबसाइट या उसकी विश्वसनीयता की पुष्टि नहीं हुई है।",
    emptyMessage: "जाँच के लिए संदेश लिखें।", emptyUrl: "जाँच के लिए URL लिखें।",
    messageRisk: "इस संदेश में संभावित चेतावनी संकेत मिले। सावधानी रखें और अनुरोध की स्वतंत्र रूप से पुष्टि करें।",
    urlRisk: "URL में संभावित संदिग्ध पैटर्न मिले। इस जाँच के आधार पर इसे न खोलें।",
    highUrgency: "जल्द कार्रवाई के लिए दबाव बनाने वाली जल्दी या धमकी भरी भाषा।",
    credentialAsk: "OTP, PIN, पासवर्ड या बैंक विवरण माँगता है। वैध सेवाओं को संदेश में यह नहीं माँगना चाहिए।",
    paymentAsk: "भुगतान, शुल्क या पैसे भेजने का अनुरोध दिखता है।",
    rewardAsk: "इनाम या असामान्य रूप से आकर्षक ऑफ़र का वादा करता है।",
    hasLink: "इसमें लिंक है। उसका गंतव्य खोला या सत्यापित नहीं किया गया।",
    unfamiliarSender: "अनजान नंबर, भेजने वाले या सहायता संपर्क का उल्लेख है। अलग से पुष्टि करें।",
    shortener: "URL छोटा करने वाली सेवा का उपयोग है, जिससे असली पता छिपा रहता है।",
    ipHost: "पहचाने जाने वाले डोमेन के बजाय IP पता इस्तेमाल होता है।",
    nonHttps: "HTTPS का उपयोग नहीं है। केवल HTTPS होना भी सुरक्षा का प्रमाण नहीं है।",
    userInfo: "होस्टनाम से पहले ऐसा टेक्स्ट है जो पते को भ्रामक बना सकता है।",
    encoded: "पते में एन्कोड किए गए या असामान्य अक्षर हैं।",
    suspiciousTerms: "पते में साइन-इन, सत्यापन या भुगतान से जुड़े शब्द हैं।",
    longUrl: "पता असामान्य रूप से लंबा है और जाँचने में कठिन हो सकता है।",
    manySubdomains: "कई सबडोमेन स्तर हैं। वास्तविक डोमेन ध्यान से जाँचें।",
    invalidUrl: "यह पूरा, मान्य URL नहीं लगता। जाँच कर फिर कोशिश करें।",
    notHttp: "यहाँ केवल HTTP और HTTPS वेब पते जाँचे जा सकते हैं।",
    historyTitle: "स्थानीय रूप से सहेजा गया", historyClearConfirm: "इस ब्राउज़र से सभी सहेजे गए रिकॉर्ड हटाएँ?",
    checkupTitle: "व्यक्तिगत सुरक्षा जाँच", checkupSub: "अगले कदम पहचानने के लिए छोटी, निजी स्व-मूल्यांकन सूची। यह सुरक्षा ऑडिट नहीं है।",
    scoreTitle: "आपकी स्व-जाँच प्रगति", scoreBefore: "सूची पूरी करें और जाँच का स्कोर देखें।",
    scoreAfter: "सुझाई गई आदतें अपनाई गईं। यह शैक्षिक मार्गदर्शन है, ऑडिट नहीं।",
    basics: "खाते की बुनियादी सुरक्षा", devices: "डिवाइस और ब्राउज़िंग",
    qMfa: "क्या महत्वपूर्ण खातों पर बहु-कारक प्रमाणीकरण चालू है?", qUnique: "क्या महत्वपूर्ण खातों के पासवर्ड अलग-अलग हैं?",
    qUpdates: "क्या फोन और कंप्यूटर के अपडेट जल्दी इंस्टॉल करते हैं?", qLock: "क्या आपके डिवाइस पर स्क्रीन लॉक है?",
    qBackup: "क्या जरूरी फ़ाइलों का बैकअप रखते हैं?", qLinks: "क्या अनजान लिंक खोलने से पहले जाँचते हैं?",
    qRecovery: "क्या खाता रिकवरी जानकारी अपडेट है?", qWifi: "क्या अनजान Wi-Fi पर संवेदनशील काम से बचते हैं?",
    yes: "हाँ", no: "अभी नहीं", unsure: "पता नहीं", recommendations: "सुझाए गए अगले कदम",
    emergencyTitle: "क्या हुआ?", emergencySub: "करीबी स्थिति चुनें और पहले कदम देखें। पैसे का नुकसान हुआ हो तो तुरंत बैंक से संपर्क करें।",
    clicked: "संदिग्ध लिंक खोला", clickedSub: "आपने लिंक या वेबपेज खोला",
    otp: "OTP या पासवर्ड साझा किया", otpSub: "कोड या लॉगिन जानकारी साझा की",
    money: "पैसे भेजे या भुगतान धोखाधड़ी", moneySub: "पैसे भेजे या अनजान भुगतान दिखा",
    app: "अनजान ऐप इंस्टॉल किया", appSub: "APK या रिमोट एक्सेस ऐप इंस्टॉल किया",
    identity: "पहचान का संभावित दुरुपयोग", identitySub: "कोई आपकी निजी जानकारी इस्तेमाल कर सकता है",
    emergencyHeading: "इन कदमों को प्राथमिकता दें", emergencyCall: "पैसे का नुकसान हुआ हो तो बैंक/पेमेंट सेवा को आधिकारिक ऐप या कार्ड के नंबर से तुरंत संपर्क करें। भारत में संदिग्ध साइबर वित्तीय धोखाधड़ी की सूचना 1930 पर तुरंत दें।",
    emergencyPortal: "आधिकारिक राष्ट्रीय साइबर अपराध पोर्टल पर भी रिपोर्ट करें। ScamShield खाता ब्लॉक, पैसे वापस या रिपोर्ट दर्ज नहीं कर सकता।",
    preserve: "संदेश, लेन-देन ID, फ़ोन नंबर और स्क्रीनशॉट जैसे सबूत सुरक्षित रखें। मूल बातचीत न मिटाएँ।",
    clickedAction1: "पेज पर आगे कुछ न करें। पासवर्ड दर्ज किया हो तो आधिकारिक ऐप/साइट से बदलें और MFA चालू करें।",
    clickedAction2: "फ़ाइल डाउनलोड हुई हो तो न खोलें। डिवाइस का सुरक्षा स्कैन चलाएँ और संदेह होने पर भरोसेमंद तकनीकी मदद लें।",
    otpAction1: "प्रभावित बैंक या सेवा से आधिकारिक माध्यम से तुरंत संपर्क करें; खाते को सुरक्षित करने और हाल की गतिविधि देखने को कहें।",
    otpAction2: "आधिकारिक ऐप/साइट से उजागर पासवर्ड बदलें। कहीं और भी वही पासवर्ड हो तो वहाँ भी बदलें।",
    moneyAction1: "बैंक/पेमेंट सेवा के आधिकारिक ऐप या कार्ड के नंबर से अभी संपर्क करें और लेन-देन को चिह्नित करने को कहें।",
    moneyAction2: "भारत में तुरंत 1930 पर कॉल करें और cybercrime.gov.in पर रिपोर्ट करें। लेन-देन ID और स्क्रीनशॉट रखें।",
    appAction1: "रिमोट एक्सेस का संदेह हो तो डिवाइस को इंटरनेट से डिस्कनेक्ट करें। उस पर बैंकिंग ऐप न खोलें।",
    appAction2: "ज़रूरत पर भरोसेमंद डिवाइस से बैंक को संपर्क करें। ऐप हटाने में मदद लें; सबूत सुरक्षित रखने से पहले फ़ैक्टरी रीसेट न करें।",
    identityAction1: "प्रभावित खाते सुरक्षित करें: आधिकारिक ऐप/साइट से पासवर्ड बदलें, MFA चालू करें और रिकवरी जानकारी व हाल के सत्र देखें।",
    identityAction2: "संबंधित संस्थाओं से सत्यापित माध्यम से संपर्क कर सुरक्षा के अगले कदम पूछें।",
    call1930: "1930 पर कॉल करें", officialPortal: "आधिकारिक साइबर अपराध पोर्टल ↗",
    noEmergency: "संबंधित सलाह के लिए ऊपर एक स्थिति चुनें।",
    safetyTitle: "आम धोखाधड़ी से बचाव", safetySub: "संदिग्ध संपर्क से पहले या बाद में काम आने वाली सलाह।",
    bankTitle: "बैंकिंग और नकली KYC", bankText: "OTP, PIN या पासवर्ड साझा न करें। बैंक से कार्ड पर दिए नंबर या आधिकारिक ऐप से संपर्क करें—अनजान संदेश के नंबर से नहीं।",
    upiTitle: "UPI और भुगतान अनुरोध", upiText: "UPI PIN डालना भुगतान की अनुमति देता है; पैसे पाने के लिए इसकी जरूरत नहीं। मंजूरी से पहले पाने वाले और रकम की जाँच करें।",
    qrTitle: "QR कोड", qrText: "QR कोड भुगतान या वेबसाइट खोल सकता है। गंतव्य देखें और अनचाहा भुगतान मंजूर न करें।",
    linkTitle: "अनजान लिंक", linkText: "संदेश के लिंक से साइन-इन न करें। आधिकारिक ऐप खोलें या पता स्वयं टाइप करें।",
    accessTitle: "रिमोट एक्सेस अनुरोध", accessText: "अनचाही सहायता के लिए रिमोट कंट्रोल ऐप इंस्टॉल न करें और स्क्रीन साझा न करें। सत्यापित माध्यम से संपर्क करें।",
    reportTitle: "भारत में साइबर वित्तीय धोखाधड़ी की रिपोर्ट करें", reportText: "आधिकारिक हेल्पलाइन 1930 पर तुरंत कॉल करें और भारत सरकार के राष्ट्रीय साइबर अपराध रिपोर्टिंग पोर्टल पर जाएँ।",
    aboutTitle: "ScamShield क्या करता है—और क्या नहीं", aboutSub: "इस प्रोटोटाइप की क्षमताओं और सीमाओं की स्पष्ट जानकारी।",
    aboutChecks: "मौजूदा जाँच", aboutChecksText: "संदेश और URL की जाँच ब्राउज़र में चलने वाले सरल पैटर्न से होती है। AI, वेबसाइट संपर्क या सत्यापित खतरा-स्रोत का उपयोग नहीं होता।",
    aboutLimits: "महत्वपूर्ण सीमाएँ", aboutLimitsText: "जाँच धोखाधड़ी पहचानने में चूक सकती है या सही संदेश को गलत बता सकती है। भरोसेमंद परिणाम भी संदेश या लिंक को प्रमाणित नहीं करता।",
    aboutPrivacy: "डेटा और निजता", aboutPrivacyText: "जाँच ब्राउज़र में होती है। केवल सहेजे गए सारांश इसी ब्राउज़र के स्टोरेज में रहते हैं; इतिहास से हटाएँ। गोपनीय जानकारी न डालें।",
    aboutAi: "AI और रिपोर्टिंग", aboutAiText: "इस प्रोटोटाइप में AI सेवा, खाता ब्लॉक, भुगतान वापसी या आधिकारिक रिपोर्ट जमा करने की सुविधा नहीं है।",
    urlTitle: "संदिग्ध लिंक जाँचें", urlSub: "गंतव्य खोले बिना URL की संरचना देखें। कुछ भी डाउनलोड या खोला नहीं जाता।",
    urlInputLabel: "जाँचने के लिए URL", urlPlaceholder: "https://example.com/verify-account",
    urlHelper: "पूरा लिंक डालें। जाँचने के लिए उसे न खोलें।", urlPrivacy: "पते की जाँच यहीं होती है; गंतव्य से संपर्क नहीं किया जाता।",
    urlLooksFor: "इस जाँच में देखे जाने वाले संकेत", urlRule1: "IP पता या असामान्य होस्टनाम संरचना",
    urlRule2: "छोटे URL, भ्रामक सबडोमेन और एन्कोड किए गए अक्षर",
    urlRule3: "संवेदनशील दिखने वाले शब्द या असामान्य रूप से लंबा URL",
    messageRecordLabel: "मैसेज जाँच", urlRecordLabel: "लिंक जाँच",
    close: "बंद करें", seeAll: "सभी देखें"
  },
  bn: {
    navDashboard: "হোম", navMessage: "বার্তা যাচাই", navUrl: "লিংক যাচাই", navCheckup: "নিরাপত্তা যাচাই",
    navEmergency: "জালিয়াতিতে করণীয়", navHistory: "বিশ্লেষণের ইতিহাস", navSafety: "নিরাপত্তা কেন্দ্র",
    navAbout: "পরিচিতি ও সীমাবদ্ধতা", privacyTitle: "আপনার গোপনীয়তা গুরুত্বপূর্ণ",
    privacyText: "পরীক্ষা এখানেই হয়; আপনার লেখা আপলোড হয় না।", personalSpace: "ব্যক্তিগত পরিসর",
    workspace: "কর্মক্ষেত্র", localOnly: "ব্যক্তিগত · শুধু স্থানীয়", footerDisclaimer: "সচেতনতার সহায়তা; জালিয়াতি শনাক্তের নিশ্চয়তা নয়।",
    titleDashboard: "হোম", titleMessage: "বার্তা যাচাই", titleUrl: "লিংক যাচাই", titleCheckup: "নিরাপত্তা যাচাই",
    titleEmergency: "জালিয়াতিতে করণীয়", titleHistory: "বিশ্লেষণের ইতিহাস", titleSafety: "নিরাপত্তা কেন্দ্র", titleAbout: "পরিচিতি ও সীমাবদ্ধতা",
    openMessage: "বার্তা যাচাই করুন", openUrl: "লিংক যাচাই করুন", save: "ফলাফল সংরক্ষণ", saved: "স্থানীয় ইতিহাসে সংরক্ষিত হয়েছে।",
    clear: "মুছুন", analyze: "বার্তা পর্যালোচনা করুন", checkUrl: "লিংক পর্যালোচনা করুন", delete: "মুছুন",
    noHistory: "এখনও কোনো বিশ্লেষণ সংরক্ষিত নেই।", historyHint: "সংরক্ষিত বিশ্লেষণ শুধু এই ডিভাইসেই থাকবে।",
    results: "মূল্যায়ন", indicators: "দৃশ্যমান সতর্কতার লক্ষণ", saferActions: "নিরাপদ পরবর্তী পদক্ষেপ",
    localNote: "এটি আপনার ব্রাউজারে চলা একটি সাধারণ নিয়মভিত্তিক পরীক্ষা। কোনো AI, হুমকি-তথ্য ডেটাবেস বা বাইরের URL যাচাই যুক্ত নেই।",
    emptyResults: "মূল্যায়নের জন্য তথ্য লিখুন।", dashboardWelcome: "অনলাইনে কী নিরাপদ, তা আরও স্পষ্টভাবে জানুন।",
    dashboardSub: "সন্দেহজনক বার্তা বা লিংক পর্যালোচনা করুন, সতর্কতার লক্ষণ বুঝুন এবং পরবর্তী পদক্ষেপ ঠিক করুন।",
    quickTools: "দৈনন্দিন নিরাপত্তার সরঞ্জাম", quickToolsSub: "দ্রুত, ব্যক্তিগত পরীক্ষা দিয়ে শুরু করুন।",
    messageCard: "তাড়াহুড়ো ও অস্বাভাবিক অনুরোধ দেখতে বার্তা পরীক্ষা করুন।", urlCard: "লিংক না খুলেই তার গঠন দেখুন।",
    checkupCard: "ছোট স্ব-মূল্যায়নে নিরাপদ অভ্যাস গড়ুন।", emergencyCard: "সন্দেহজনক ঘটনার পর করণীয় জানুন।",
    safetyCard: "সাধারণ জালিয়াতি সম্পর্কে পরামর্শ দেখুন।", historyCard: "এই ডিভাইসে সংরক্ষিত বিশ্লেষণ দেখুন বা মুছুন।",
    messageEyebrow: "স্থানীয় বার্তা যাচাই", urlEyebrow: "স্থানীয় লিংক যাচাই", checkupEyebrow: "ব্যক্তিগত স্ব-মূল্যায়ন",
    emergencyEyebrow: "ঘটনায় সহায়তা", safetyEyebrow: "ব্যবহারিক নির্দেশনা", aboutEyebrow: "স্বচ্ছতা",
    safetyNote: "নিরাপত্তা টিপস", paymentSafety: "পেমেন্ট নিরাপত্তা", markCompleted: "কাজটি সম্পন্ন হিসেবে চিহ্নিত করুন",
    historyEyebrow: "স্থানীয় স্টোরেজ", viewAssessment: "মূল্যায়ন দেখুন",
    scoreProgress: "টি উত্তর দেওয়া হয়েছে। স্কোর দেখতে সব প্রশ্নের উত্তর দিন।", chooseLanguage: "ভাষা বেছে নিন",
    recentActivity: "সাম্প্রতিক কার্যকলাপ", recentNone: "সংরক্ষিত বিশ্লেষণ এখানে দেখা যাবে।",
    dailyTip: "ছোট অভ্যাস, নিরাপদ দিন", tipTitle: "পেমেন্টের আগে থামুন", tipBody: "ব্যাংক বা সরকারি সংস্থা কখনও কল বা বার্তায় OTP বা PIN চাইবে না।",
    awarenessOnly: "ScamShield শিক্ষামূলক, নিয়মভিত্তিক পরীক্ষা করে—যাচাইকৃত হুমকি-তথ্য নয়। কম ঝুঁকি মানেই নিরাপদ নয়।",
    messageTitle: "সন্দেহজনক বার্তা যাচাই করুন", messageSub: "সাধারণ জালিয়াতির লক্ষণ দেখতে বার্তাটি এখানে দিন। পরীক্ষা এই ব্রাউজারেই হয়।",
    messageInputLabel: "বার্তার লেখা", messagePlaceholder: "সন্দেহজনক SMS, WhatsApp বা সোশ্যাল মিডিয়ার বার্তা এখানে দিন…",
    messageHelper: "পাসওয়ার্ড, OTP, PIN বা ব্যাংকের তথ্য দেবেন না।", messagePrivacy: "বার্তা এই ব্রাউজারেই থাকে; AI পরিষেবায় পাঠানো হয় না।",
    lookFor: "এই পরীক্ষায় যা খোঁজা হয়", msgRule1: "তাড়াহুড়ো, হুমকি বা অবিশ্বাস্য পুরস্কারের প্রতিশ্রুতি",
    msgRule2: "OTP, PIN, পাসওয়ার্ড বা পেমেন্টের অনুরোধ", msgRule3: "লিংক এবং অপরিচিত যোগাযোগের তথ্য",
    high: "উচ্চ সতর্কতা", medium: "সতর্ক থাকুন", low: "কম লক্ষণ পাওয়া গেছে", inconclusive: "সিদ্ধান্ত অনিশ্চিত",
    safeActions: "ক্লিক, উত্তর বা সংবেদনশীল তথ্য দেবেন না। পরিচিত সরকারি মাধ্যমে আলাদাভাবে যাচাই করুন।",
    safeLinkActions: "লিংক খুলবেন না। পরিষেবার অফিসিয়াল অ্যাপ ব্যবহার করুন বা ঠিকানা নিজে টাইপ করুন।",
    noSignals: "এই সাধারণ পরীক্ষায় স্পষ্ট সতর্কতার লক্ষণ মেলেনি। এতে বার্তাটি আসল প্রমাণ হয় না।",
    noLinkSignals: "URL-এ স্পষ্ট গঠনগত সতর্কতা মেলেনি। ওয়েবসাইট বা তার সুনাম যাচাই হয়নি।",
    emptyMessage: "পর্যালোচনার জন্য বার্তা লিখুন।", emptyUrl: "পর্যালোচনার জন্য URL লিখুন।",
    messageRisk: "বার্তায় সম্ভাব্য সতর্কতার লক্ষণ পাওয়া গেছে। সতর্ক থাকুন এবং অনুরোধটি আলাদাভাবে যাচাই করুন।",
    urlRisk: "URL-এ সম্ভাব্য সন্দেহজনক ধরন পাওয়া গেছে। এই পরীক্ষার ভিত্তিতে এটি খুলবেন না।",
    highUrgency: "দ্রুত পদক্ষেপে চাপ দিতে জরুরি বা হুমকির ভাষা ব্যবহার করা হয়েছে।",
    credentialAsk: "OTP, PIN, পাসওয়ার্ড বা ব্যাংকের তথ্য চাওয়া হয়েছে। বৈধ পরিষেবার বার্তায় এগুলি চাওয়া উচিত নয়।",
    paymentAsk: "পেমেন্ট, ফি বা টাকা পাঠানোর অনুরোধ বলে মনে হচ্ছে।",
    rewardAsk: "পুরস্কার বা অস্বাভাবিক আকর্ষণীয় অফারের প্রতিশ্রুতি রয়েছে।",
    hasLink: "এতে একটি লিংক আছে। সেটি খোলা বা যাচাই করা হয়নি।",
    unfamiliarSender: "অপরিচিত নম্বর, প্রেরক বা সহায়তা যোগাযোগের উল্লেখ আছে। আলাদাভাবে যাচাই করুন।",
    shortener: "URL সংক্ষিপ্ত করার পরিষেবা ব্যবহার হয়েছে, তাই আসল গন্তব্য লুকানো।",
    ipHost: "চেনা ডোমেনের বদলে IP ঠিকানা ব্যবহার হয়েছে।",
    nonHttps: "HTTPS ব্যবহার করা হয়নি। শুধু HTTPS থাকলেই সাইট নিরাপদ প্রমাণ হয় না।",
    userInfo: "হোস্টনামের আগে এমন লেখা আছে যা ঠিকানাটিকে বিভ্রান্তিকর করতে পারে।",
    encoded: "ঠিকানায় এনকোড করা বা অস্বাভাবিক অক্ষর আছে।",
    suspiciousTerms: "ঠিকানায় সাইন-ইন, যাচাই বা পেমেন্ট-সম্পর্কিত শব্দ আছে।",
    longUrl: "ঠিকানাটি অস্বাভাবিক দীর্ঘ, তাই ভালো করে দেখা কঠিন।",
    manySubdomains: "একাধিক সাবডোমেন স্তর আছে। আসল ডোমেনটি সাবধানে দেখুন।",
    invalidUrl: "এটি সম্পূর্ণ, বৈধ URL বলে মনে হচ্ছে না। যাচাই করে আবার চেষ্টা করুন।",
    notHttp: "এখানে শুধু HTTP ও HTTPS ওয়েব ঠিকানা পর্যালোচনা করা যাবে।",
    historyTitle: "স্থানীয়ভাবে সংরক্ষিত", historyClearConfirm: "এই ব্রাউজার থেকে সব সংরক্ষিত বিশ্লেষণ মুছবেন?",
    checkupTitle: "ব্যক্তিগত নিরাপত্তা যাচাই", checkupSub: "পরবর্তী পদক্ষেপ বুঝতে ছোট, ব্যক্তিগত স্ব-মূল্যায়ন। এটি নিরাপত্তা অডিট নয়।",
    scoreTitle: "আপনার স্ব-মূল্যায়নের অগ্রগতি", scoreBefore: "প্রশ্নগুলি সম্পূর্ণ করে তালিকার স্কোর দেখুন।",
    scoreAfter: "প্রস্তাবিত অভ্যাস অনুসরণ করা হয়েছে। এটি শিক্ষামূলক নির্দেশনা, অডিট নয়।",
    basics: "অ্যাকাউন্টের মৌলিক নিরাপত্তা", devices: "ডিভাইস ও ব্রাউজিং",
    qMfa: "গুরুত্বপূর্ণ অ্যাকাউন্টে কি বহু-ধাপ যাচাইকরণ ব্যবহার করেন?", qUnique: "গুরুত্বপূর্ণ অ্যাকাউন্টে কি আলাদা পাসওয়ার্ড ব্যবহার করেন?",
    qUpdates: "ফোন ও কম্পিউটারের আপডেট কি দ্রুত ইনস্টল করেন?", qLock: "আপনার ডিভাইসে কি স্ক্রিন লক আছে?",
    qBackup: "গুরুত্বপূর্ণ ফাইলের ব্যাকআপ রাখেন?", qLinks: "অপরিচিত লিংক খোলার আগে যাচাই করেন?",
    qRecovery: "অ্যাকাউন্ট পুনরুদ্ধারের তথ্য কি আপডেট আছে?", qWifi: "অবিশ্বস্ত Wi-Fi-তে সংবেদনশীল কাজ এড়িয়ে চলেন?",
    yes: "হ্যাঁ", no: "এখনও নয়", unsure: "নিশ্চিত নই", recommendations: "পরবর্তী পদক্ষেপের পরামর্শ",
    emergencyTitle: "কী ঘটেছে?", emergencySub: "কাছাকাছি পরিস্থিতিটি বেছে নিয়ে প্রথম পদক্ষেপ দেখুন। টাকা হারালে দ্রুত ব্যাংকের সঙ্গে যোগাযোগ করুন।",
    clicked: "সন্দেহজনক লিংকে ক্লিক করেছি", clickedSub: "লিংক বা ওয়েবপেজ খুলেছেন",
    otp: "OTP বা পাসওয়ার্ড দিয়েছি", otpSub: "কোড বা লগইনের তথ্য ভাগ করেছেন",
    money: "টাকা পাঠিয়েছি বা পেমেন্ট জালিয়াতি", moneySub: "টাকা পাঠিয়েছেন বা অজানা পেমেন্ট দেখেছেন",
    app: "অপরিচিত অ্যাপ ইনস্টল করেছি", appSub: "APK বা রিমোট-অ্যাক্সেস অ্যাপ ইনস্টল করেছেন",
    identity: "পরিচয় অপব্যবহারের আশঙ্কা", identitySub: "কেউ আপনার ব্যক্তিগত তথ্য ব্যবহার করতে পারে",
    emergencyHeading: "এই পদক্ষেপগুলিকে অগ্রাধিকার দিন", emergencyCall: "টাকা হারালে ব্যাংক/পেমেন্ট পরিষেবার অফিসিয়াল অ্যাপ বা কার্ডের নম্বরে অবিলম্বে যোগাযোগ করুন। ভারতে সন্দেহজনক সাইবার আর্থিক জালিয়াতি দ্রুত 1930 নম্বরে জানান।",
    emergencyPortal: "সরকারি National Cyber Crime Reporting Portal-এও রিপোর্ট করুন। ScamShield অ্যাকাউন্ট বন্ধ, টাকা ফেরত বা রিপোর্ট জমা দিতে পারে না।",
    preserve: "বার্তা, লেনদেনের ID, ফোন নম্বর ও স্ক্রিনশটের মতো প্রমাণ রাখুন। মূল কথোপকথন মুছবেন না।",
    clickedAction1: "পেজে আর কোনো কাজ করবেন না। পাসওয়ার্ড দিলে অফিসিয়াল অ্যাপ/সাইট থেকে বদলে MFA চালু করুন।",
    clickedAction2: "ফাইল ডাউনলোড হলে খুলবেন না। ডিভাইসের নিরাপত্তা স্ক্যান চালান; সন্দেহ হলে বিশ্বস্ত প্রযুক্তিগত সহায়তা নিন।",
    otpAction1: "প্রভাবিত ব্যাংক বা পরিষেবায় অফিসিয়াল মাধ্যমে দ্রুত যোগাযোগ করুন; অ্যাকাউন্ট সুরক্ষিত ও সাম্প্রতিক কার্যকলাপ পর্যালোচনা করতে বলুন।",
    otpAction2: "অফিসিয়াল অ্যাপ/সাইট থেকে প্রকাশিত পাসওয়ার্ড বদলান। অন্যত্র একই পাসওয়ার্ড থাকলে সেখানেও বদলান।",
    moneyAction1: "ব্যাংক/পেমেন্ট পরিষেবার অফিসিয়াল অ্যাপ বা কার্ডের নম্বরে এখনই যোগাযোগ করে লেনদেনটি চিহ্নিত করতে বলুন।",
    moneyAction2: "ভারতে দ্রুত 1930 নম্বরে কল করুন এবং cybercrime.gov.in-এ রিপোর্ট করুন। লেনদেনের ID ও স্ক্রিনশট রাখুন।",
    appAction1: "রিমোট অ্যাক্সেসের সন্দেহ হলে ডিভাইসের ইন্টারনেট সংযোগ বিচ্ছিন্ন করুন। ওই ডিভাইসে ব্যাংকিং অ্যাপ খুলবেন না।",
    appAction2: "প্রয়োজনে বিশ্বস্ত ডিভাইস থেকে ব্যাংকে যোগাযোগ করুন। অ্যাপ সরাতে সহায়তা নিন; প্রমাণ রাখার আগে ফ্যাক্টরি রিসেট করবেন না।",
    identityAction1: "প্রভাবিত অ্যাকাউন্ট সুরক্ষিত করুন: অফিসিয়াল অ্যাপ/সাইটে পাসওয়ার্ড বদলান, MFA চালু করুন, পুনরুদ্ধারের তথ্য ও সাম্প্রতিক সেশন দেখুন।",
    identityAction2: "প্রাসঙ্গিক প্রতিষ্ঠানে যাচাইকৃত মাধ্যমে যোগাযোগ করে সুরক্ষার পরবর্তী পদক্ষেপ জানুন।",
    call1930: "1930 নম্বরে কল করুন", officialPortal: "সরকারি সাইবার অপরাধ পোর্টাল ↗",
    noEmergency: "প্রাসঙ্গিক পরামর্শ দেখতে উপরের পরিস্থিতি বেছে নিন।",
    safetyTitle: "সাধারণ জালিয়াতি থেকে সুরক্ষা", safetySub: "সন্দেহজনক যোগাযোগের আগে বা পরে কাজে লাগবে এমন পরামর্শ।",
    bankTitle: "ব্যাংক ও ভুয়ো KYC", bankText: "OTP, PIN বা পাসওয়ার্ড দেবেন না। কার্ডে লেখা নম্বর বা অফিসিয়াল অ্যাপ দিয়ে ব্যাংকে যোগাযোগ করুন—অপরিচিত বার্তার নম্বরে নয়।",
    upiTitle: "UPI ও পেমেন্ট অনুরোধ", upiText: "UPI PIN দিলে টাকা পাঠানোর অনুমতি হয়; টাকা পেতে এটি লাগে না। অনুমোদনের আগে প্রাপক ও পরিমাণ দেখুন।",
    qrTitle: "QR কোড", qrText: "QR কোড পেমেন্ট বা ওয়েবপেজ খুলতে পারে। গন্তব্য দেখে নিন; অনিচ্ছাকৃত পেমেন্ট অনুমোদন করবেন না।",
    linkTitle: "অপরিচিত লিংক", linkText: "বার্তার লিংক দিয়ে সাইন-ইন করবেন না। অফিসিয়াল অ্যাপ খুলুন বা পরিচিত ঠিকানা নিজে লিখুন।",
    accessTitle: "রিমোট-অ্যাক্সেস অনুরোধ", accessText: "অপ্রত্যাশিত সহায়তার জন্য রিমোট-কন্ট্রোল অ্যাপ ইনস্টল বা স্ক্রিন শেয়ার করবেন না। যাচাইকৃত মাধ্যমে যোগাযোগ করুন।",
    reportTitle: "ভারতে সাইবার আর্থিক জালিয়াতির রিপোর্ট", reportText: "সরকারি হেল্পলাইন 1930-এ দ্রুত কল করুন এবং ভারত সরকারের National Cyber Crime Reporting Portal-এ যান।",
    aboutTitle: "ScamShield কী করে—এবং কী করে না", aboutSub: "এই প্রোটোটাইপের সক্ষমতা ও সীমাবদ্ধতার স্পষ্ট ব্যাখ্যা।",
    aboutChecks: "বর্তমান পরীক্ষা", aboutChecksText: "বার্তা ও URL-এর সহজ প্যাটার্ন ব্রাউজারেই পরীক্ষা হয়। AI, ওয়েবসাইট যোগাযোগ বা যাচাইকৃত হুমকি-তথ্য ব্যবহার হয় না।",
    aboutLimits: "গুরুত্বপূর্ণ সীমাবদ্ধতা", aboutLimitsText: "পরীক্ষায় জালিয়াতি বাদ পড়তে বা বৈধ বিষয় ভুল ধরা পড়তে পারে। কম ঝুঁকি দেখালেও প্রেরক বা লিংক বিশ্বাসযোগ্য প্রমাণ হয় না।",
    aboutPrivacy: "তথ্য ও গোপনীয়তা", aboutPrivacyText: "পরীক্ষা ব্রাউজারেই হয়। শুধু সংরক্ষিত সারাংশ এই ব্রাউজারের স্থানীয় স্টোরেজে থাকে; ইতিহাস থেকে মুছতে পারবেন। গোপন তথ্য দেবেন না।",
    aboutAi: "AI ও রিপোর্টিং", aboutAiText: "এই প্রোটোটাইপে AI পরিষেবা, অ্যাকাউন্ট বন্ধ, পেমেন্ট ফেরত বা সরকারি রিপোর্ট জমা দেওয়ার সুবিধা নেই।",
    urlTitle: "সন্দেহজনক লিংক যাচাই করুন", urlSub: "গন্তব্যে না গিয়েই URL-এর গঠন পরীক্ষা করুন। কিছু খোলা বা আনা হয় না।",
    urlInputLabel: "পর্যালোচনার URL", urlPlaceholder: "https://example.com/verify-account",
    urlHelper: "সম্পূর্ণ লিংক দিন। যাচাই করতে এটি খুলবেন না।", urlPrivacy: "ঠিকানাটি স্থানীয়ভাবে পরীক্ষা হয়; গন্তব্যে যোগাযোগ করা হয় না।",
    urlLooksFor: "এই পরীক্ষায় যা খোঁজা হয়", urlRule1: "IP ঠিকানা বা অস্বাভাবিক হোস্টনামের গঠন",
    urlRule2: "URL সংক্ষিপ্তকারী, বিভ্রান্তিকর সাবডোমেন ও এনকোড করা অক্ষর",
    urlRule3: "সংবেদনশীল-দেখানো শব্দ বা অস্বাভাবিক দীর্ঘ URL",
    messageRecordLabel: "বার্তা যাচাই", urlRecordLabel: "লিংক যাচাই",
    close: "বন্ধ করুন", seeAll: "সব দেখুন"
  }
};

const pageNames = {
  dashboard: "titleDashboard",
  message: "titleMessage",
  url: "titleUrl",
  checkup: "titleCheckup",
  emergency: "titleEmergency",
  history: "titleHistory",
  safety: "titleSafety",
  about: "titleAbout"
};

const state = { page: "dashboard", language: "en", result: null, emergencyScenario: null, toastTimer: null };
const view = document.getElementById("view");
const titleNode = document.getElementById("page-title");
const toastNode = document.getElementById("toast");

function t(key) {
  return translations[state.language][key] || translations.en[key] || key;
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (char) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[char]);
}

function getHistory() {
  try {
    const data = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    return Array.isArray(data) ? data.filter((item) => item && typeof item.id === "string") : [];
  } catch (error) {
    console.error("Could not read local analysis history.", error);
    return [];
  }
}

function setHistory(items) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items.slice(0, 30)));
    updateHistoryCount();
    return true;
  } catch (error) {
    console.error("Could not save local analysis history.", error);
    showToast("Could not save history. Your browser storage may be full or unavailable.");
    return false;
  }
}

function updateHistoryCount() {
  document.getElementById("history-count").textContent = String(getHistory().length);
}

function showToast(message) {
  toastNode.textContent = message;
  toastNode.classList.add("show");
  window.clearTimeout(state.toastTimer);
  state.toastTimer = window.setTimeout(() => toastNode.classList.remove("show"), 2800);
}

function setPage(page, focus = false) {
  state.page = pageNames[page] ? page : "dashboard";
  state.result = null;
  document.querySelectorAll(".nav-link").forEach((link) => {
    const active = link.dataset.page === state.page;
    link.classList.toggle("active", active);
    if (active) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  });
  titleNode.textContent = t(pageNames[state.page]);
  document.title = `ScamShield AI — ${t(pageNames[state.page])}`;
  document.getElementById("sidebar").classList.remove("open");
  renderPage();
  if (focus) view.focus({ preventScroll: true });
}

function navigateTo(page) {
  if (!pageNames[page]) return;
  if (location.hash === `#${page}`) setPage(page);
  else location.hash = page;
}

function renderPage() {
  const pages = {
    dashboard: renderDashboard,
    message: renderMessagePage,
    url: renderUrlPage,
    checkup: renderCheckupPage,
    emergency: renderEmergencyPage,
    history: renderHistoryPage,
    safety: renderSafetyPage,
    about: renderAboutPage
  };
  view.innerHTML = pages[state.page]();
  bindPageEvents();
}

function renderDashboard() {
  const recent = getHistory().slice(0, 2);
  return `
    <section class="hero">
      <div class="hero-content">
        <div class="eyebrow"><span class="eyebrow-dot"></span> ${escapeHtml(t("navDashboard"))} · SCAMSHIELD AI</div>
        <h1>${escapeHtml(t("dashboardWelcome"))}</h1>
        <p>${escapeHtml(t("dashboardSub"))}</p>
        <div class="hero-actions">
          <button class="button button-primary" data-navigate="message">${escapeHtml(t("openMessage"))} <span aria-hidden="true">→</span></button>
          <button class="button button-secondary" data-navigate="url">${escapeHtml(t("openUrl"))} <span aria-hidden="true">↗</span></button>
        </div>
      </div>
    </section>
    <div class="section-heading"><div><h2>${escapeHtml(t("quickTools"))}</h2><p>${escapeHtml(t("quickToolsSub"))}</p></div></div>
    <section class="tool-grid" aria-label="${escapeHtml(t("quickTools"))}">
      ${toolCard("▤", "message", "navMessage", "messageCard", "orange")}
      ${toolCard("↗", "url", "navUrl", "urlCard", "blue")}
      ${toolCard("◉", "checkup", "navCheckup", "checkupCard", "purple")}
      ${toolCard("✳", "emergency", "navEmergency", "emergencyCard", "")}
      ${toolCard("♡", "safety", "navSafety", "safetyCard", "orange")}
      ${toolCard("◷", "history", "navHistory", "historyCard", "blue")}
    </section>
    <section class="lower-grid">
      <div class="panel">
        <div class="panel-head"><h2>${escapeHtml(t("recentActivity"))}</h2><a class="text-link" href="#history">${escapeHtml(t("seeAll"))} →</a></div>
        ${recent.length ? `<div class="history-list" style="padding: 10px 13px">${recent.map((item) => historyRow(item, true)).join("")}</div>` : `<div class="history-empty"><div><span aria-hidden="true">◷</span><p>${escapeHtml(t("recentNone"))}</p></div></div>`}
      </div>
      <div class="panel">
        <div class="panel-head"><h2>${escapeHtml(t("dailyTip"))}</h2><span class="muted-label">${escapeHtml(t("safetyNote"))}</span></div>
        <div class="tip-content"><div class="tip-label">${escapeHtml(t("paymentSafety"))}</div><h3>${escapeHtml(t("tipTitle"))}</h3><p>${escapeHtml(t("tipBody"))}</p></div>
      </div>
    </section>
    <div class="alert-strip"><span class="alert-symbol" aria-hidden="true">ⓘ</span><span>${escapeHtml(t("awarenessOnly"))}</span></div>`;
}

function toolCard(icon, page, titleKey, descriptionKey, color) {
  const description = t(descriptionKey);
  return `<a class="tool-card" href="#${page}" data-page-link="${page}">
    <div class="tool-card-top"><span class="tool-icon ${color}">${icon}</span><span class="tool-arrow">↗</span></div>
    <h3>${escapeHtml(t(titleKey))}</h3><p>${escapeHtml(description)}</p>
  </a>`;
}

function renderMessagePage() {
  return `<section class="page-intro"><div class="eyebrow"><span class="eyebrow-dot"></span> ${escapeHtml(t("messageEyebrow"))}</div><h1>${escapeHtml(t("messageTitle"))}</h1><p class="subtitle">${escapeHtml(t("messageSub"))}</p></section>
    <div class="content-grid">
      <section>
        <div class="panel form-panel">
          <h2>${escapeHtml(t("messageInputLabel"))}</h2><p>${escapeHtml(t("messageSub"))}</p>
          <label class="field-label" for="message-input">${escapeHtml(t("messageInputLabel"))}<span class="field-hint">${escapeHtml(t("messageHelper"))}</span></label>
          <textarea id="message-input" maxlength="10000" placeholder="${escapeHtml(t("messagePlaceholder"))}"></textarea>
          <div class="form-actions"><button class="button button-primary" id="analyze-message">${escapeHtml(t("analyze"))} <span aria-hidden="true">→</span></button><button class="button button-quiet" id="clear-message">${escapeHtml(t("clear"))}</button></div>
          <p class="privacy-inline">${escapeHtml(t("messagePrivacy"))}</p>
          <div id="message-result" aria-live="polite"></div>
        </div>
      </section>
      <aside class="panel info-panel">
        <h3>${escapeHtml(t("lookFor"))}</h3><ul class="info-list">
          <li><span class="list-check">✓</span>${escapeHtml(t("msgRule1"))}</li>
          <li><span class="list-check">✓</span>${escapeHtml(t("msgRule2"))}</li>
          <li><span class="list-check">✓</span>${escapeHtml(t("msgRule3"))}</li>
        </ul>
        <div class="info-divider"></div>
        <div class="risk-overview"><span aria-hidden="true">!</span><div><strong>${escapeHtml(t("awarenessOnly").split(".")[0])}</strong>${escapeHtml(t("localNote"))}</div></div>
      </aside>
    </div>`;
}

function renderUrlPage() {
  return `<section class="page-intro"><div class="eyebrow"><span class="eyebrow-dot"></span> ${escapeHtml(t("urlEyebrow"))}</div><h1>${escapeHtml(t("urlTitle"))}</h1><p class="subtitle">${escapeHtml(t("urlSub"))}</p></section>
    <div class="content-grid">
      <section class="panel form-panel">
        <h2>${escapeHtml(t("urlInputLabel"))}</h2><p>${escapeHtml(t("urlSub"))}</p>
        <label class="field-label" for="url-input">${escapeHtml(t("urlInputLabel"))}<span class="field-hint">${escapeHtml(t("urlHelper"))}</span></label>
        <input id="url-input" type="text" inputmode="url" autocomplete="off" maxlength="2048" placeholder="${escapeHtml(t("urlPlaceholder"))}">
        <div class="form-actions"><button class="button button-primary" id="analyze-url">${escapeHtml(t("checkUrl"))} <span aria-hidden="true">→</span></button><button class="button button-quiet" id="clear-url">${escapeHtml(t("clear"))}</button></div>
        <p class="privacy-inline">${escapeHtml(t("urlPrivacy"))}</p>
        <div id="url-result" aria-live="polite"></div>
      </section>
      <aside class="panel info-panel">
        <h3>${escapeHtml(t("urlLooksFor"))}</h3><ul class="info-list">
          <li><span class="list-check">✓</span>${escapeHtml(t("urlRule1"))}</li>
          <li><span class="list-check">✓</span>${escapeHtml(t("urlRule2"))}</li>
          <li><span class="list-check">✓</span>${escapeHtml(t("urlRule3"))}</li>
        </ul><div class="info-divider"></div>
        <p class="privacy-inline">${escapeHtml(t("localNote"))}</p>
      </aside>
    </div>`;
}

function renderResult(result, kind) {
  const riskKey = result.risk === "high" ? "high" : result.risk === "medium" ? "medium" : result.risk === "low" ? "low" : "inconclusive";
  const summary = result.summary;
  const recommendations = kind === "url" ? t("safeLinkActions") : t("safeActions");
  return `<article class="result-card">
    <div class="result-heading"><h3>${escapeHtml(t("results"))}</h3><span class="risk-badge ${result.risk}">${escapeHtml(t(riskKey))}</span></div>
    <p class="result-summary">${escapeHtml(summary)}</p>
    ${result.indicators.length ? `<div class="result-section-title">${escapeHtml(t("indicators"))}</div><ul class="result-items">${result.indicators.map((item) => `<li>${escapeHtml(t(item))}</li>`).join("")}</ul>` : ""}
    <div class="result-section-title">${escapeHtml(t("saferActions"))}</div><p class="result-summary">${escapeHtml(recommendations)}</p>
    <p class="result-note">${escapeHtml(t("localNote"))}</p>
    <div class="result-footer"><button class="button button-secondary button-small" data-save-result="${escapeHtml(result.id)}">${escapeHtml(t("save"))}</button></div>
  </article>`;
}

function analyzeMessage(text) {
  const value = text.trim();
  const indicators = [];
  const patterns = [
    { key: "highUrgency", regex: /\b(?:urgent|immediately|act now|within 24 hours|suspended|blocked)\b|அவசரம்|तुरंत|तत्काल|बंद होगा|নইলে|এখনই|জরুরি/i },
    { key: "credentialAsk", regex: /\b(?:otp|one.time.password|pin|password|passcode|cvv|bank details|login details|verify your account|share.*code)\b|ओटीपी|पासवर्ड|पिन|கடவுச்சொல்|ওটিপি|পাসওয়ার্ড/i },
    { key: "paymentAsk", regex: /\b(?:pay|payment|transfer|send money|fee|upi|refund|transaction|pay now)\b|भुगतान|पैसे भेज|शुल्क|रिफंड|টাকা পাঠান|পেমেন্ট|ফি/i },
    { key: "rewardAsk", regex: /\b(?:prize|winner|won|lottery|reward|claim your|free gift|cashback)\b|इनाम|लॉटरी|जीत गए|पुरस्कार|উপহার|লটারি|পুরস্কার/i },
    { key: "hasLink", regex: /(?:https?:\/\/|www\.)\S+/i },
    { key: "unfamiliarSender", regex: /\b(customer care|support team|bank officer|police officer|customs|courier|delivery agent|कस्टमर केयर|बैंक अधिकारी|पुलिस अधिकारी|কাস্টমার কেয়ার)\b/i }
  ];
  patterns.forEach((item) => { if (item.regex.test(value)) indicators.push(item.key); });
  let risk = "low";
  if (indicators.includes("credentialAsk") || (indicators.includes("paymentAsk") && indicators.includes("highUrgency")) || indicators.length >= 4) risk = "high";
  else if (indicators.length >= 2 || indicators.includes("highUrgency") || indicators.includes("paymentAsk")) risk = "medium";
  else if (!indicators.length && value.length < 10) risk = "inconclusive";
  else if (!indicators.length) risk = "low";
  const id = createId();
  return {
    id, kind: "message", risk, indicators,
    summary: indicators.length ? t("messageRisk") : value.length < 10 ? t("emptyMessage") : t("noSignals"),
    createdAt: new Date().toISOString()
  };
}

const shortenerHosts = new Set(["bit.ly", "tinyurl.com", "t.co", "goo.gl", "ow.ly", "is.gd", "buff.ly", "cutt.ly", "rb.gy", "tiny.cc"]);
const suspiciousUrlWords = /\b(login|signin|verify|verification|account|secure|update|payment|wallet|bank|auth|password|kyc)\b/i;
const ipHostPattern = /^(?:\d{1,3}\.){3}\d{1,3}$|^\[[\da-f:]+\]$/i;

function analyzeUrl(raw) {
  const input = raw.trim();
  if (!input) return { error: "empty" };
  let parsed;
  try {
    parsed = new URL(input);
  } catch (error) {
    try { parsed = new URL(`https://${input}`); }
    catch (nestedError) { return { error: "invalid" }; }
  }
  if (!["http:", "https:"].includes(parsed.protocol)) return { error: "protocol" };

  const indicators = [];
  const hostname = parsed.hostname.toLowerCase();
  if (ipHostPattern.test(hostname)) indicators.push("ipHost");
  if (parsed.protocol !== "https:") indicators.push("nonHttps");
  if (parsed.username || parsed.password) indicators.push("userInfo");
  if (/%[0-9a-f]{2}/i.test(input) || /[^\x00-\x7F]/.test(input)) indicators.push("encoded");
  if (shortenerHosts.has(hostname)) indicators.push("shortener");
  if (suspiciousUrlWords.test(`${hostname}${parsed.pathname}${parsed.search}`)) indicators.push("suspiciousTerms");
  if (input.length > 120) indicators.push("longUrl");
  if (hostname.split(".").length > 4) indicators.push("manySubdomains");

  let risk = "low";
  if (indicators.includes("ipHost") || indicators.includes("userInfo") || (indicators.includes("shortener") && indicators.includes("suspiciousTerms"))) risk = "high";
  else if (indicators.length >= 2 || indicators.includes("shortener") || indicators.includes("encoded")) risk = "medium";
  const id = createId();
  return {
    id, kind: "url", risk, indicators,
    summary: indicators.length ? t("urlRisk") : t("noLinkSignals"),
    createdAt: new Date().toISOString()
  };
}

function createId() {
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
}

function addResult(target, result) {
  target.innerHTML = renderResult(result, result.kind);
  state.result = result;
  const saveButton = target.querySelector("[data-save-result]");
  saveButton.addEventListener("click", () => {
    const items = getHistory();
    items.unshift(result);
    if (setHistory(items)) showToast(t("saved"));
  });
}

function historyRow(item, compact = false) {
  const riskKey = ["high", "medium", "low"].includes(item.risk) ? item.risk : "inconclusive";
  const date = new Date(item.createdAt);
  const dateText = Number.isNaN(date.getTime()) ? "" : date.toLocaleString();
  const row = `<div class="history-row">
    <span class="history-kind" aria-hidden="true">${item.kind === "url" ? "↗" : "▤"}</span>
    <div class="history-details"><strong>${escapeHtml(t(item.kind === "url" ? "urlRecordLabel" : "messageRecordLabel"))}</strong><small>${escapeHtml(item.kind === "url" ? t("navUrl") : t("navMessage"))} · ${escapeHtml(dateText)}</small></div>
    <div class="history-controls"><span class="risk-badge ${riskKey}">${escapeHtml(t(riskKey))}</span>${compact ? "" : `<button class="button button-quiet button-small" data-delete-history="${escapeHtml(item.id)}" aria-label="${escapeHtml(t("delete"))}">${escapeHtml(t("delete"))}</button>`}</div>
  </div>`;
  if (compact) return row;
  const indicators = Array.isArray(item.indicators) ? item.indicators.filter((key) => typeof key === "string") : [];
  return `<div class="history-entry">${row}<details class="saved-detail"><summary>${escapeHtml(t("viewAssessment"))}</summary>
    <p>${escapeHtml(item.summary || "")}</p>
    ${indicators.length ? `<strong>${escapeHtml(t("indicators"))}</strong><ul class="result-items">${indicators.map((key) => `<li>${escapeHtml(t(key))}</li>`).join("")}</ul>` : ""}
    <p class="result-note">${escapeHtml(t("localNote"))}</p>
  </details></div>`;
}

function renderHistoryPage() {
  const items = getHistory();
  return `<section class="page-intro"><div class="eyebrow"><span class="eyebrow-dot"></span> ${escapeHtml(t("historyEyebrow"))}</div><h1>${escapeHtml(t("titleHistory"))}</h1><p class="subtitle">${escapeHtml(t("historyHint"))}</p></section>
    <div class="panel">
      <div class="panel-head"><h2>${escapeHtml(t("historyTitle"))}</h2>${items.length ? `<button class="button button-danger button-small" id="clear-history">${escapeHtml(t("clear"))}</button>` : ""}</div>
      <div style="padding: 13px">${items.length ? `<div class="history-list">${items.map((item) => historyRow(item)).join("")}</div>` : `<div class="empty-state"><div class="empty-icon">◷</div><h3>${escapeHtml(t("noHistory"))}</h3><p>${escapeHtml(t("historyHint"))}</p></div>`}</div>
    </div>
    <p class="privacy-inline" style="margin-top: 13px">${escapeHtml(t("localNote"))}</p>`;
}

const checkupQuestions = [
  { group: "basics", items: [["mfa", "qMfa"], ["unique", "qUnique"], ["recovery", "qRecovery"], ["links", "qLinks"]] },
  { group: "devices", items: [["updates", "qUpdates"], ["lock", "qLock"], ["backup", "qBackup"], ["wifi", "qWifi"]] }
];

function renderCheckupPage() {
  const questions = checkupQuestions.map((group) => `<fieldset class="checkup-group"><legend class="sr-only">${escapeHtml(t(group.group))}</legend><h3>${escapeHtml(t(group.group))}</h3>
      ${group.items.map(([id, key]) => `<div class="checkup-question"><span>${escapeHtml(t(key))}</span><div class="radio-options">
        ${[["yes", "yes"], ["no", "no"], ["unsure", "unsure"]].map(([value, label]) => `<label><input type="radio" name="${id}" value="${value}"> ${escapeHtml(t(label))}</label>`).join("")}
      </div></div>`).join("")}</fieldset>`).join("");
  return `<section class="page-intro"><div class="eyebrow"><span class="eyebrow-dot"></span> ${escapeHtml(t("checkupEyebrow"))}</div><h1>${escapeHtml(t("checkupTitle"))}</h1><p class="subtitle">${escapeHtml(t("checkupSub"))}</p></section>
    <div class="content-grid"><section>
      <div class="score-card"><div class="score-ring" id="checkup-score">0/8</div><div class="score-copy"><strong>${escapeHtml(t("scoreTitle"))}</strong><p id="score-description">${escapeHtml(t("scoreBefore"))}</p></div></div>
      <form id="checkup-form">${questions}<div class="form-actions"><button class="button button-primary" type="button" id="checkup-update">${escapeHtml(t("recommendations"))} →</button><button class="button button-quiet" type="reset" id="checkup-reset">${escapeHtml(t("clear"))}</button></div></form>
      <div id="checkup-recommendations"></div>
    </section>
    <aside class="panel info-panel"><h3>${escapeHtml(t("aboutLimits"))}</h3><p class="privacy-inline">${escapeHtml(t("checkupSub"))}</p><div class="info-divider"></div><p class="privacy-inline">${escapeHtml(t("messageHelper"))}</p></aside></div>`;
}

const scenarios = [
  { id: "clicked", icon: "↗", title: "clicked", sub: "clickedSub" },
  { id: "otp", icon: "⌁", title: "otp", sub: "otpSub" },
  { id: "money", icon: "₹", title: "money", sub: "moneySub" },
  { id: "app", icon: "▣", title: "app", sub: "appSub" },
  { id: "identity", icon: "◎", title: "identity", sub: "identitySub" }
];

function scenarioGuidance(id) {
  const common = ["preserve"];
  const actions = {
    clicked: ["clickedAction1", "clickedAction2"],
    otp: ["otpAction1", "otpAction2"],
    money: ["moneyAction1", "moneyAction2"],
    app: ["appAction1", "appAction2"],
    identity: ["identityAction1", "identityAction2"]
  };
  return [...(actions[id] || []), ...common];
}

function renderEmergencyPage() {
  return `<section class="page-intro"><div class="eyebrow"><span class="eyebrow-dot"></span> ${escapeHtml(t("emergencyEyebrow"))}</div><h1>${escapeHtml(t("emergencyTitle"))}</h1><p class="subtitle">${escapeHtml(t("emergencySub"))}</p></section>
    <div class="scenario-grid">${scenarios.map((scenario) => `<button class="scenario-option ${state.emergencyScenario === scenario.id ? "selected" : ""}" type="button" data-scenario="${scenario.id}">
      <span class="scenario-icon">${scenario.icon}</span><span><strong>${escapeHtml(t(scenario.title))}</strong><small>${escapeHtml(t(scenario.sub))}</small></span>
    </button>`).join("")}</div>
    <div id="emergency-guidance">${state.emergencyScenario ? renderEmergencyGuidance(state.emergencyScenario) : `<div class="empty-state"><div class="empty-icon">✳</div><h3>${escapeHtml(t("emergencyTitle"))}</h3><p>${escapeHtml(t("noEmergency"))}</p></div>`}</div>`;
}

function renderEmergencyGuidance(id) {
  const actions = scenarioGuidance(id);
  return `<section class="panel form-panel"><h2>${escapeHtml(t("emergencyHeading"))}</h2><ul class="check-list" style="margin-top: 15px">${actions.map((action) => `<li><input type="checkbox" aria-label="${escapeHtml(t("markCompleted"))}"><span>${escapeHtml(t(action))}</span></li>`).join("")}</ul>
    <div class="alert-strip"><span class="alert-symbol">!</span><span>${escapeHtml(t("emergencyCall"))}</span></div>
    <div class="form-actions"><a class="button button-primary" href="tel:1930">${escapeHtml(t("call1930"))}</a><a class="button button-secondary" href="https://www.cybercrime.gov.in" target="_blank" rel="noopener noreferrer">${escapeHtml(t("officialPortal"))}</a></div>
    <p class="privacy-inline">${escapeHtml(t("emergencyPortal"))}</p></section>`;
}

function renderSafetyPage() {
  const resources = [
    ["bankTitle", "bankText", "₹", ""],
    ["upiTitle", "upiText", "⌁", "orange"],
    ["qrTitle", "qrText", "▦", "purple"],
    ["linkTitle", "linkText", "↗", "blue"],
    ["accessTitle", "accessText", "▣", ""],
    ["reportTitle", "reportText", "✳", "orange"]
  ];
  return `<section class="page-intro"><div class="eyebrow"><span class="eyebrow-dot"></span> ${escapeHtml(t("safetyEyebrow"))}</div><h1>${escapeHtml(t("safetyTitle"))}</h1><p class="subtitle">${escapeHtml(t("safetySub"))}</p></section>
    <div class="resource-grid">${resources.map(([title, body, icon, color]) => `<article class="resource-card"><span class="tool-icon ${color}">${icon}</span><h3>${escapeHtml(t(title))}</h3><p>${escapeHtml(t(body))}</p>${title === "reportTitle" ? `<a href="https://www.cybercrime.gov.in" target="_blank" rel="noopener noreferrer">${escapeHtml(t("officialPortal"))}</a>` : ""}</article>`).join("")}</div>`;
}

function renderAboutPage() {
  return `<section class="page-intro"><div class="eyebrow"><span class="eyebrow-dot"></span> ${escapeHtml(t("aboutEyebrow"))}</div><h1>${escapeHtml(t("aboutTitle"))}</h1><p class="subtitle">${escapeHtml(t("aboutSub"))}</p></section>
    <section class="about-block"><h3>${escapeHtml(t("aboutChecks"))}</h3><p>${escapeHtml(t("aboutChecksText"))}</p></section>
    <section class="about-block"><h3>${escapeHtml(t("aboutLimits"))}</h3><p>${escapeHtml(t("aboutLimitsText"))}</p></section>
    <section class="about-block"><h3>${escapeHtml(t("aboutPrivacy"))}</h3><p>${escapeHtml(t("aboutPrivacyText"))}</p></section>
    <section class="about-block"><h3>${escapeHtml(t("aboutAi"))}</h3><p>${escapeHtml(t("aboutAiText"))}</p></section>`;
}

function updateCheckup() {
  const form = document.getElementById("checkup-form");
  const values = checkupQuestions.flatMap((group) => group.items.map(([id]) => form.querySelector(`input[name="${id}"]:checked`)));
  const answered = values.filter(Boolean).length;
  const score = values.filter((input) => input && input.value === "yes").length;
  document.getElementById("checkup-score").textContent = `${score}/8`;
  document.getElementById("score-description").textContent = answered === 8 ? `${score}/8 ${t("scoreAfter")}` : `${answered}/8 ${t("scoreProgress")}`;
  const recommendations = checkupQuestions.flatMap((group) => group.items).filter(([id]) => {
    const selected = form.querySelector(`input[name="${id}"]:checked`);
    return !selected || selected.value !== "yes";
  });
  const target = document.getElementById("checkup-recommendations");
  target.innerHTML = recommendations.length
    ? `<div class="panel form-panel" style="margin-top: 15px"><h2>${escapeHtml(t("recommendations"))}</h2><ul class="result-items" style="margin-top: 12px">${recommendations.map(([, key]) => `<li>${escapeHtml(t(key))}</li>`).join("")}</ul></div>`
    : `<div class="panel form-panel" style="margin-top: 15px"><h2>${escapeHtml(t("recommendations"))}</h2><p>${escapeHtml(t("scoreAfter"))}</p></div>`;
}

function bindPageEvents() {
  view.querySelectorAll("[data-navigate]").forEach((button) => button.addEventListener("click", () => navigateTo(button.dataset.navigate)));
  view.querySelectorAll("[data-page-link]").forEach((link) => link.addEventListener("click", (event) => {
    event.preventDefault();
    navigateTo(link.dataset.pageLink);
  }));
  const messageButton = document.getElementById("analyze-message");
  if (messageButton) messageButton.addEventListener("click", () => {
    const input = document.getElementById("message-input");
    const target = document.getElementById("message-result");
    if (!input.value.trim()) {
      input.setAttribute("aria-invalid", "true");
      target.innerHTML = `<p class="privacy-inline" role="alert">${escapeHtml(t("emptyMessage"))}</p>`;
      input.focus();
      return;
    }
    input.removeAttribute("aria-invalid");
    addResult(target, analyzeMessage(input.value));
  });
  const clearMessage = document.getElementById("clear-message");
  if (clearMessage) clearMessage.addEventListener("click", () => {
    document.getElementById("message-input").value = "";
    document.getElementById("message-result").innerHTML = "";
    state.result = null;
  });
  const urlButton = document.getElementById("analyze-url");
  if (urlButton) urlButton.addEventListener("click", () => {
    const input = document.getElementById("url-input");
    const target = document.getElementById("url-result");
    const result = analyzeUrl(input.value);
    if (result.error) {
      const message = result.error === "empty" ? t("emptyUrl") : result.error === "protocol" ? t("notHttp") : t("invalidUrl");
      input.setAttribute("aria-invalid", "true");
      target.innerHTML = `<p class="privacy-inline" role="alert">${escapeHtml(message)}</p>`;
      input.focus();
      return;
    }
    input.removeAttribute("aria-invalid");
    addResult(target, result);
  });
  const clearUrl = document.getElementById("clear-url");
  if (clearUrl) clearUrl.addEventListener("click", () => {
    document.getElementById("url-input").value = "";
    document.getElementById("url-result").innerHTML = "";
    state.result = null;
  });
  const clearHistory = document.getElementById("clear-history");
  if (clearHistory) clearHistory.addEventListener("click", () => {
    if (window.confirm(t("historyClearConfirm"))) {
      if (setHistory([])) renderPage();
    }
  });
  view.querySelectorAll("[data-delete-history]").forEach((button) => button.addEventListener("click", () => {
    const id = button.dataset.deleteHistory;
    if (setHistory(getHistory().filter((item) => item.id !== id))) renderPage();
  }));
  const checkupUpdate = document.getElementById("checkup-update");
  if (checkupUpdate) checkupUpdate.addEventListener("click", updateCheckup);
  const checkupForm = document.getElementById("checkup-form");
  if (checkupForm) checkupForm.addEventListener("reset", () => window.setTimeout(() => {
    document.getElementById("checkup-score").textContent = "0/8";
    document.getElementById("score-description").textContent = t("scoreBefore");
    document.getElementById("checkup-recommendations").innerHTML = "";
  }, 0));
  view.querySelectorAll("[data-scenario]").forEach((button) => button.addEventListener("click", () => {
    state.emergencyScenario = button.dataset.scenario;
    renderPage();
  }));
}

document.querySelectorAll(".nav-link").forEach((link) => link.addEventListener("click", (event) => {
  event.preventDefault();
  navigateTo(link.dataset.page);
}));

document.getElementById("language-select").addEventListener("change", (event) => {
  state.language = translations[event.target.value] ? event.target.value : "en";
  titleNode.textContent = t(pageNames[state.page]);
  document.title = `ScamShield AI — ${t(pageNames[state.page])}`;
  document.documentElement.lang = state.language;
  event.target.setAttribute("aria-label", t("chooseLanguage"));
  document.querySelectorAll("[data-i18n]").forEach((node) => { node.textContent = t(node.dataset.i18n); });
  renderPage();
});

document.getElementById("mobile-menu").addEventListener("click", () => {
  document.getElementById("sidebar").classList.toggle("open");
});

window.addEventListener("hashchange", () => setPage(location.hash.slice(1) || "dashboard"));
updateHistoryCount();
setPage(location.hash.slice(1) || "dashboard");
