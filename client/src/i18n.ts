export type Language = "en" | "hi" | "bn";

const english = {
  dashboard: "Dashboard",
  workspace: "Workspace",
  analysis: "ANALYSIS TOOLS",
  personalSafety: "PERSONAL SAFETY",
  tagline: "Think Before You Click.",
  welcome: "A clearer view of your digital safety.",
  introduction:
    "Explore practical tools to review suspicious messages, links, and everyday security habits.",
  available: "Available",
  planned: "Planned",
  dashboardDescription:
    "Your starting point for practical digital-safety tools and guidance.",
  modulesHeading: "Explore ScamShield",
  modulesDescription:
    "Practical analysis tools, personal safety guidance, and learning modules.",
  phaseNotice:
    "Analysis checks run locally. Optional message AI requires consent; original inputs are not saved. History summaries are saved only when you choose, and stay in this browser.",
  language: "Language",
  message: "Message Analyzer",
  messageDescription: "Review messages for common scam indicators.",
  analyzerIntro:
    "Check text on this device first. An optional AI explanation is sent only after you consent.",
  textLabel: "Message text",
  messagePlaceholder:
    "Paste a suspicious message here. Avoid adding passwords or private account details.",
  screenshotLabel: "Screenshot (optional)",
  screenshotHelp:
    "PNG, JPEG, WebP, or GIF · up to 5 MB. Screenshots are not stored.",
  chooseImage: "Choose screenshot",
  removeImage: "Remove screenshot",
  localAnalysis: "Check message locally",
  localOnly: "Local check only",
  localResults: "On-device findings",
  riskHigh: "High concern",
  riskMedium: "Some warning signs",
  riskLow: "Few warning signs found",
  riskInconclusive: "Not enough information",
  noIndicators: "No matching indicators were found by these simple rules.",
  indicators: "Possible indicators",
  evidenceLabel: "Matching text",
  resultDisclaimer:
    "This is an automated estimate, not proof or a guarantee. A clean result does not mean a message is safe.",
  consentLabel:
    "I consent to send this input to the ScamShield server and Google Gemini for an AI explanation.",
  consentDetails:
    "The AI provider may process submitted text or image. Do not send passwords, one-time codes, payment details, or other sensitive information. Requests are not saved by this app.",
  requestAi: "Request AI explanation",
  aiLoading: "Requesting an explanation…",
  aiResults: "AI explanation",
  aiExplanation: "Explanation",
  nextSteps: "Safer next steps",
  aiUnavailable:
    "AI is not configured on this server. Your local findings are still available.",
  aiFailed:
    "AI analysis could not be completed. Your local findings are unchanged.",
  noContent: "Enter message text or choose a screenshot first.",
  chooseOne:
    "Choose either message text or a screenshot for an AI request, not both.",
  invalidImage: "Choose a PNG, JPEG, WebP, or GIF image.",
  imageTooLarge: "Screenshot must be 5 MB or smaller.",
  shortMessage: "Enter at least 8 characters to run local checks.",
  aiRiskNote:
    "AI assessments may be wrong and do not verify a sender, link, or claim.",
  urgencyIndicator: "Urgency or pressure",
  sensitiveIndicator: "Sensitive credential request",
  paymentIndicator: "Payment request",
  rewardIndicator: "Reward or prize claim",
  linkIndicator: "Link included",
  impersonationIndicator: "Authority or support impersonation",
  url: "URL & Link Checker",
  urlDescription: "Inspect link structure without visiting the destination.",
  urlIntro:
    "Paste a URL or URL-like string. Checks run on this device and never open or fetch the link.",
  urlInputLabel: "URL to check",
  urlPlaceholder: "Paste a URL here, for example https://example.com/path",
  urlAnalyze: "Analyze URL locally",
  urlAssessment: "Local URL assessment",
  urlHost: "Parsed hostname",
  urlEvidence: "Evidence",
  urlExplanation: "Why this was flagged",
  urlRecommendation: "Safer next step",
  urlNoIndicators:
    "These deterministic checks did not find a matching warning pattern. This does not prove the link is safe.",
  urlEmpty: "Paste a URL or URL-like string first.",
  urlInvalid: "This input could not be parsed as a web address.",
  urlTooLong: "This input is longer than the 2,048-character limit.",
  urlUnsupported:
    "This protocol is not supported. The submitted content was not opened.",
  urlDisclaimer:
    "This tool only inspects URL structure on your device. It never visits the destination and does not check live reputation. HTTPS is not proof that a site is safe.",
  urlNoResult:
    "Paste a link to see local checks. Nothing is sent to the server.",
  urlRuleUnsupportedScheme: "Unsupported URL protocol",
  urlRuleMissingScheme: "URL protocol not specified",
  urlRuleInsecureHttp: "Unencrypted HTTP",
  urlRuleIpHostname: "IP address used as hostname",
  urlRuleLongUrl: "Unusually long URL",
  urlRuleManySubdomains: "Many hostname labels",
  urlRuleDeceptiveSubdomain: "Brand name appears in a subdomain",
  urlRuleLookalikeDomain: "Possible lookalike domain",
  urlRuleUnicodeHostname: "Non-ASCII characters in hostname",
  urlRuleEncodedUrl: "Encoded URL delimiters",
  urlRuleShortener: "URL-shortening service",
  urlRuleSuspiciousQuery: "Sensitive-looking query parameter",
  urlRuleExternalRedirect: "External redirect parameter",
  urlRuleExecutableFile: "Potentially executable download",
  urlRuleEmbeddedCredentials: "Credentials embedded in URL",
  urlRuleUnusualHostname: "Unusual hostname pattern",
  urlRuleSuspiciousPort: "Non-standard web port",
  urlRuleUnqualifiedHostname: "Unqualified hostname",
  urlRuleBackslashSyntax: "Backslash in URL",
  urlSeverityHigh: "High-severity pattern",
  urlSeverityMedium: "Medium-severity pattern",
  urlSeverityLow: "Low-severity pattern",
  qr: "QR Code Scanner",
  qrDescription: "Decode QR content locally and review its destination.",
  qrIntro:
    "Choose a QR image to decode it on this device. Links are never opened, and payments are never initiated.",
  qrUploadLabel: "QR image",
  qrUploadHelp:
    "PNG, JPEG, WebP, or GIF · up to 5 MB. Images are processed locally and not saved.",
  qrChooseImage: "Choose QR image",
  qrDecoding: "Decoding image…",
  qrInvalidType: "Choose a PNG, JPEG, WebP, or GIF image.",
  qrTooLarge: "The image must be 5 MB or smaller.",
  qrInvalidImage: "This file could not be decoded as an image.",
  qrImageDimensions:
    "The image dimensions are too large to process safely (maximum 4096 pixels per side).",
  qrDecodeFailed:
    "The QR decoder could not process this image. Try another image.",
  qrNoCode: "No QR code was found in this image.",
  qrLocalNote:
    "Decoding and URL checks run on this device. No links are opened or fetched, and no payment is started.",
  qrResultTitle: "QR scan results",
  qrNoResult: "Choose an image to inspect its QR content locally.",
  qrMultipleResults: "{count} QR codes decoded",
  qrDecodedContent: "Decoded content",
  qrTypeURL: "Web address",
  qrTypePayment: "Payment URI",
  qrTypeText: "Plain text",
  qrTypeContact: "Contact details",
  qrTypeWifi: "Wi-Fi network",
  qrTypeUnsupported: "Unsupported action",
  qrDisplayedContent: "Content",
  qrRedactionNote:
    "Credentials and sensitive or unusually long URL parameters are hidden in this display.",
  qrPaymentScheme: "Payment type",
  qrRecipientAddress: "Recipient address",
  qrRecipientName: "Recipient name",
  qrPaymentAmount: "Amount",
  qrPaymentSafety:
    "The recipient is unverified. Review payment details independently; ScamShield has not opened a payment app or initiated a payment.",
  qrWifiSafety:
    "The network password is intentionally hidden. ScamShield has not connected to this network.",
  qrUnsupportedSafety:
    "This content may trigger an action in another app. It has only been displayed as text and was not opened.",
  email: "Email Phishing Analyzer",
  emailDescription: "Review email content and supported header evidence.",
  emailIntro:
    "Check email text and optional pasted headers locally. Links and attachments are never opened.",
  emailSenderLabel: "Sender address",
  emailSenderPlaceholder: "name@example.com",
  emailSubjectLabel: "Email subject",
  emailSubjectPlaceholder: "Paste the subject line",
  emailBodyLabel: "Email body",
  emailBodyPlaceholder:
    "Paste the message body. Do not include passwords, one-time codes, or payment credentials.",
  emailHeadersOptional: "Optional: inspect pasted email headers",
  emailHeadersLabel: "Email headers",
  emailHeadersPlaceholder:
    "Paste header lines such as From, Reply-To, Authentication-Results, and Received.",
  emailAnalyze: "Analyze email locally",
  emailLocalNote:
    "Text and headers stay on this device. No links or attachments are opened, fetched, or uploaded.",
  emailResultsTitle: "Local email assessment",
  emailNoResult: "Enter email content to review local indicators.",
  emailEmpty:
    "Enter a sender, subject, body, or supported email headers first.",
  emailTooLong: "One or more fields exceed the local analysis size limit.",
  emailInvalidSender:
    "The sender address does not match the basic email format. Other entered content was still checked.",
  emailSenderDomain: "Parsed sender domain",
  emailNoIndicators:
    "These local rules found no matching warning pattern. This does not prove the email is safe.",
  emailLinksHeading: "URL checks",
  emailNoLinks: "No URL-like text was found in the subject or body.",
  emailHeadersTitle: "Pasted header review",
  emailHeadersNotProvided: "No email headers were provided.",
  emailHeaderWarning:
    "Pasted header text can be edited or forged. These values are displayed as supplied and are not independently authenticated.",
  emailFromHeader: "From header",
  emailReplyToHeader: "Reply-To header",
  emailReturnPathHeader: "Return-Path header",
  emailAuthResultsHeading: "Reported authentication results",
  emailAuthNotReported:
    "No SPF, DKIM, or DMARC result was found in the supported pasted headers. This is not a failed test.",
  emailSPF: "SPF",
  emailDKIM: "DKIM",
  emailDMARC: "DMARC",
  emailSPFExplanation:
    "SPF describes which sending servers a domain authorizes. This app does not independently verify the supplied result.",
  emailDKIMExplanation:
    "DKIM uses a domain signature to help detect message changes. This app does not verify signatures.",
  emailDMARCExplanation:
    "DMARC applies alignment and handling policy to SPF or DKIM. A pasted result is not independently verified here.",
  emailReceivedHeading: "Received header chain",
  emailReceivedNotReported:
    "No Received fields were found in the pasted headers.",
  emailReceivedCount: "Show {count} supplied Received fields",
  emailMalformedHeaders: "{count} header line(s) could not be parsed.",
  emailAuthPass: "pass (reported)",
  emailAuthFail: "fail (reported)",
  emailAuthSoftFail: "softfail (reported)",
  emailAuthNeutral: "neutral (reported)",
  emailAuthNone: "none (reported)",
  emailAuthTempError: "temporary error (reported)",
  emailAuthPermError: "permanent error (reported)",
  emailThreatIndicator: "Threat or intimidation language",
  emailSocialEngineeringIndicator: "Secrecy or security-bypass request",
  emailAttachmentIndicator: "Attachment-related wording",
  emailLinkIndicator: "Link with warning patterns",
  emailSenderMismatchIndicator: "Sender domain differs from From header",
  emailReplyToMismatchIndicator: "Reply-To domain differs from From header",
  emailAuthenticationFailureIndicator:
    "Authentication failure reported in headers",
  emailHiddenTextIndicator: "Hidden directional text control",
  emailReturnPathMismatchIndicator:
    "Return-Path domain differs from From header",
  emailUnusualLanguageIndicator: "Unusual punctuation or wording pattern",
  emailSafetyHeading: "Safer next steps",
  emailSafetySteps:
    "Do not reply, click links, open attachments, enter credentials, or pay based on this email. Verify it through contact details you already trust.",
  emailAttachmentNote:
    "Attachment-related wording is only a text indicator; no attachment was received or inspected.",
  emailDisclaimer:
    "This local heuristic can miss scams or flag legitimate email. It does not authenticate a sender, verify pasted headers, or prove an email is safe.",
  phone: "Phone & UPI Safety",
  phoneDescription:
    "Check identifier formats and learn safe verification steps.",
  phoneIntro:
    "Review basic phone-number and UPI-ID formatting, plus optional message context. Ownership and reputation are not checked.",
  phoneInputLabel: "Phone number",
  phoneInputPlaceholder: "Use international format, for example +14155552671",
  upiInputLabel: "UPI ID",
  upiInputPlaceholder: "For example name@provider",
  contextInputLabel: "Optional message or context",
  phoneContextHelp:
    "Use only the surrounding wording. Do not enter actual OTPs, UPI PINs, passwords, or card details.",
  contextPlaceholder:
    "Paste suspicious wording to check for common pressure or credential requests.",
  phoneAnalyze: "Check formats locally",
  phoneLocalNote:
    "All checks run on this device. Phone numbers and UPI IDs are not sent or saved.",
  phoneResultsTitle: "Local identifier review",
  phoneNoResult: "Enter a phone number or UPI ID to review its basic format.",
  phoneEmpty: "Enter a phone number or UPI ID first.",
  phoneTooLong: "One or more fields exceed the local analysis size limit.",
  phoneFormatHeading: "Phone number format",
  phoneFormatConsistent:
    "The characters and length match a basic international format. This does not confirm the country, whether the number is active, or who controls it.",
  phoneCountryCodeMissing:
    "A country calling code is needed. Add + and the country code; ScamShield does not guess your country.",
  phoneFormatInvalid:
    "This does not match the basic international-number pattern. Formatting varies, and this result does not verify a number.",
  upiFormatHeading: "UPI ID format",
  upiFormatConsistent:
    "This resembles a basic UPI-ID structure. Provider rules, account existence, ownership, and recipient safety are not checked.",
  upiFormatInvalid:
    "This does not match the basic UPI-ID pattern. Provider-specific formats may vary.",
  phoneContextFindings: "Message-context indicators",
  phoneNoContextFindings:
    "No matching pressure, payment, or credential-request pattern was found in the optional context.",
  phoneSafetySteps: "Safer verification",
  phoneSafetyStepsDescription:
    "Find the organization’s official number independently and call it yourself. Never share an OTP or UPI PIN. Review the recipient and amount in your trusted payment app before approving a payment you initiated.",
  phoneReportOptions: "If you suspect fraud",
  phoneReportOptionsDescription:
    "Contact your bank or payment provider through its official app or independently verified contact details. Use your official national cybercrime reporting service or local authorities where appropriate.",
  phoneIdentityDisclaimer:
    "A plausible format does not verify identity, ownership, reputation, account existence, or whether a request is legitimate. Risk reflects only optional message-context indicators.",
  checkup: "Cyber Safety Checkup",
  checkupDescription: "Assess everyday account and device-safety habits.",
  emergency: "Fraud Response Assistant",
  emergencyDescription: "Get prioritized steps after a suspected incident.",
  lab: "Cyber Awareness Lab",
  labDescription: "Learn through fictional examples and short quizzes.",
  history: "Analysis History",
  historyDescription: "Review and delete summaries saved on this device.",
  safety: "Safety Centre",
  safetyDescription: "Browse guidance for common online scams.",
  about: "About & Limitations",
  aboutDescription: "Understand what ScamShield can and cannot verify.",
  phaseLabel: "PHASES 7–9 · PERSONAL SAFETY",
  checkupEyebrow: "Private self-assessment",
  checkupIntro:
    "Answer these 11 questions about everyday security habits. Your answers stay in this page and are not saved.",
  checkupScore: "Cyber hygiene score",
  checkupNotApplicable: "N/A",
  checkupProgress: "Assessment progress",
  checkupAnswered: "{answered} of {total} questions answered",
  checkupScoring:
    "Scoring: Yes = 2, Not sure = 1, No = 0. Not applicable is excluded. The score is points earned divided by the maximum for applicable answers.",
  checkupGroupAccounts: "Accounts and recovery",
  checkupGroupDevices: "Devices and data",
  checkupGroupHabits: "Safer online habits",
  checkupQuestionPasswords:
    "Do you use long, unique passwords or passphrases for important accounts?",
  checkupQuestionReuse: "Do you avoid reusing passwords across accounts?",
  checkupQuestionMFA:
    "Do you enable multi-factor authentication on important accounts where available?",
  checkupQuestionRecovery:
    "Are your account recovery methods current and protected?",
  checkupQuestionUpdates:
    "Do you install operating-system and application security updates?",
  checkupQuestionLock:
    "Does your device use a screen lock with a secure PIN, password, or biometric?",
  checkupQuestionBackup:
    "Do you keep important files in a backup you can access if a device is lost?",
  checkupQuestionPermissions:
    "Do you review app permissions and remove access an app does not need?",
  checkupQuestionPhishing:
    "Do you pause and independently verify urgent requests before acting?",
  checkupQuestionBrowser:
    "Do you check website addresses before entering sensitive information?",
  checkupQuestionWifi:
    "Do you avoid sensitive activity on untrusted public Wi-Fi?",
  checkupAnswerYes: "Yes",
  checkupAnswerNo: "No",
  checkupAnswerUnsure: "Not sure",
  checkupAnswerNa: "Not applicable",
  checkupActionPasswords:
    "Use long, unique passphrases; consider a reputable password manager.",
  checkupActionReuse:
    "Change reused passwords, starting with your email and financial accounts.",
  checkupActionMFA:
    "Enable MFA for important accounts, using a passkey or authenticator when available.",
  checkupActionRecovery:
    "Review recovery email addresses, phone numbers, and backup codes in official account settings.",
  checkupActionUpdates:
    "Turn on automatic security updates or check for updates regularly.",
  checkupActionLock:
    "Set a strong screen lock and a short automatic lock interval.",
  checkupActionBackup: "Create a separate, tested backup for important files.",
  checkupActionPermissions:
    "Review permissions in device settings and remove unnecessary access.",
  checkupActionPhishing:
    "Verify requests through a contact method you find independently.",
  checkupActionBrowser:
    "Check the full domain and avoid signing in through unexpected links.",
  checkupActionWifi:
    "Use a trusted network for banking and other sensitive activity.",
  checkupReset: "Reset answers",
  checkupResults: "Your self-assessment",
  checkupAllNotApplicable:
    "No applicable answers were scored. Choose another response where appropriate to see a score.",
  checkupStrengths: "Habits you marked as strengths",
  checkupWeakAreas: "Habits to improve",
  checkupPriorityActions: "Suggested priority actions",
  checkupAllStrong:
    "You marked all applicable habits as in place. Keep reviewing them as your accounts and devices change.",
  checkupDisclaimer:
    "This educational score is based only on your answers. It is not a professional security audit and does not prove that an account or device is secure.",
  emergencyEyebrow: "Guidance only — no action is taken for you",
  emergencyIntro:
    "Choose what happened to see a prioritized checklist. ScamShield cannot contact providers, block accounts, submit reports, or reverse payments.",
  emergencyClicked: "I clicked a suspicious link",
  emergencyClickedDescription:
    "A click alone does not necessarily mean your device or account is compromised.",
  emergencyOTP: "I shared an OTP or verification code",
  emergencyOTPDescription:
    "Secure the account or service that issued the code.",
  emergencyPassword: "I shared a password",
  emergencyPasswordDescription:
    "Protect the affected account and accounts using the same password.",
  emergencyBanking: "I shared banking or card details",
  emergencyBankingDescription:
    "Contact your bank through its official app or verified number.",
  emergencyUPI: "I sent money through UPI or suspect UPI fraud",
  emergencyUPIDescription:
    "Report unauthorized or disputed payment activity promptly.",
  emergencyAPK: "I installed a suspicious APK",
  emergencyAPKDescription:
    "Avoid sensitive actions on the device until it has been checked.",
  emergencyRemote: "I installed a remote-access app",
  emergencyRemoteDescription:
    "End unexpected remote access and protect accounts from a trusted device.",
  emergencyQR: "I scanned a suspicious QR code",
  emergencyQRDescription:
    "Scanning alone does not mean a payment or account was compromised.",
  emergencyIdentity: "I suspect identity theft",
  emergencyIdentityDescription:
    "Secure affected accounts and keep a record of what you notice.",
  emergencyOther: "Something else happened",
  emergencyOtherDescription:
    "Start with general account safety and preserve relevant evidence.",
  emergencyChecklist: "Prioritized response checklist",
  emergencyFollowupIntro:
    "After clicking, did you do any of the following? Choose one for each item.",
  emergencyFollowupCredentials: "Enter login, banking, or card information?",
  emergencyFollowupDownload: "Download or install a file or app?",
  emergencyFollowupPermission: "Approve access or device permissions?",
  emergencyFollowupOTP: "Share an OTP or approve a payment?",
  emergencyClickedAlone:
    "If you only opened the page and did not enter details, download anything, grant access, or share a code, that alone does not prove compromise. Close it and monitor your accounts.",
  emergencyClickedAction:
    "Close the page. Do not follow further instructions or use contact details from it.",
  emergencySecureAccounts:
    "Use the official service to review recent account activity and secure access.",
  emergencyContactProvider:
    "Contact the affected service using its official app, website, or a number you find independently.",
  emergencyPreserveEvidence:
    "Keep relevant messages, sender details, timestamps, screenshots, and transaction references. Do not edit the evidence.",
  emergencyChangePassword:
    "From a trusted device, change the exposed password to a new, unique one.",
  emergencySecureEmail:
    "Secure your email account first if it can reset other accounts.",
  emergencyRevokeSessions:
    "Review active sessions and sign out devices you do not recognize.",
  emergencyEnableMFA:
    "Enable multi-factor authentication and replace exposed recovery codes.",
  emergencyContactBank:
    "Contact your bank or payment provider immediately through its official channel.",
  emergencySecureBanking:
    "Ask the bank how to secure or block affected cards, accounts, or payment services.",
  emergencyStopApp:
    "Stop interacting with the suspicious app or remote session.",
  emergencyUseTrustedDevice:
    "Use a different trusted device for banking, email, and password changes.",
  emergencySeekSupport:
    "Ask a trusted technical professional or the device maker for help checking the device.",
  emergencyRevokeRemoteAccess:
    "End the remote session and review installed apps and accessibility permissions with trusted support.",
  emergencyQRAction:
    "Do not enter credentials or approve a payment from the QR destination. Review your payment app directly.",
  emergencyAPKAction:
    "Avoid using the device for sensitive accounts until it has been checked. Do not open the APK again.",
  emergencyStopContact:
    "Stop responding to the person or message while you verify the situation independently.",
  emergencyActionsDone: "{done} of {total} steps marked complete",
  emergencyReporting: "Reporting and evidence",
  emergencyReportGuidance:
    "For suspected financial cyber fraud in India, contact your bank promptly and use official reporting channels. Filing a report does not guarantee recovery.",
  emergencyCall1930:
    "If financial cyber fraud occurred in India, call cyber-fraud helpline 1930",
  emergencyOfficialPortal: "Official Government of India cybercrime portal",
  emergencyLimitations:
    "This checklist is guidance only. ScamShield has not contacted your bank, blocked any service, submitted a report, or reversed a transaction.",
  emergencyRecoveryScam:
    "Be wary of anyone promising to recover money for an upfront fee or asking for an OTP, PIN, or remote access.",
  labEyebrow: "Learn with fictional examples",
  labIntro:
    "Explore short lessons and answer a scenario question. Examples are invented and contain no real personal information.",
  labProgress: "Learning progress",
  labProgressCount: "{completed} of {total} topics completed",
  labResetProgress: "Reset progress",
  labStorageError:
    "Learning progress could not be read or saved in this browser. Check browser storage settings and try again.",
  labTopics: "Learning topics",
  labCompleted: "Completed",
  labLearningModule: "Learning module",
  labFictionalScenario: "Fictional example",
  labScenarioTemplate:
    "In an invented {topic} scenario, a message pressures someone to act quickly or share account or payment information.",
  labFictionDisclaimer:
    "This scenario is fictional and is not based on a real person, company, or report.",
  labQuizQuestion:
    "What is the safest response to an unexpected request involving an account, code, payment, or app?",
  labQuizChoiceVerify:
    "Pause and verify through an official source found independently.",
  labQuizChoiceFollow: "Follow the message instructions immediately.",
  labQuizChoiceShare: "Share the requested code or credentials to resolve it.",
  labCheckAnswer: "Check answer",
  labCorrect:
    "Correct. Pause and verify independently; do not use unexpected links or share security codes.",
  labIncorrect:
    "Not quite. Pause and verify using an official contact method you find yourself.",
  labTopicPhishing: "Phishing",
  labTopicSmishing: "Smishing",
  labTopicVishing: "Vishing",
  labTopicQR: "QR phishing",
  labTopicUPI: "UPI fraud",
  labTopicKYC: "Fake KYC",
  labTopicLottery: "Lottery scams",
  labTopicInvestment: "Investment scams",
  labTopicSocialEngineering: "Social engineering",
  labTopicIdentityTheft: "Identity theft",
  labTopicPasswords: "Password security",
  labTopicMFA: "Multi-factor authentication",
  labTopicSafeBrowsing: "Safe browsing",
  labTopicRemoteAccess: "Remote-access scams",
  labLessonPhishing:
    "Phishing messages imitate a trusted organization and use urgency, links, or attachments to prompt action. Verify requests using a known official channel.",
  labLessonSmishing:
    "Smishing is phishing delivered by SMS or messaging apps. Do not trust a sender name or shortened link by itself; check through the official service.",
  labLessonVishing:
    "Vishing uses phone calls or voice messages to impersonate support or officials. End unexpected calls and contact the organization using a number you find independently.",
  labLessonQR:
    "A QR code can hide a web address or payment request. Preview the destination, verify the recipient and amount in your trusted app, and do not act under pressure.",
  labLessonUPI:
    "A collect request or QR scan may ask you to pay rather than receive money. Review the recipient and amount before approving anything in your payment app.",
  labLessonKYC:
    "A fake KYC message may threaten account suspension to obtain credentials or remote access. Check account status only in the official app or website.",
  labLessonLottery:
    "Unexpected prize claims often demand a fee, tax, or personal details first. Do not pay to claim an unsolicited reward; verify through official sources.",
  labLessonInvestment:
    "Scam investments may promise guaranteed returns or pressure you to act quickly. Verify registration and risks independently; never rely on screenshots of profits.",
  labLessonSocialEngineering:
    "Social engineering manipulates trust, fear, or urgency to bypass normal checks. Slow down, keep codes private, and confirm unusual requests out of band.",
  labLessonIdentityTheft:
    "Identity theft can involve misuse of personal or account information. Limit what you share, secure accounts, and contact affected providers through official channels.",
  labLessonPasswords:
    "Use a unique, long password for each important account. A reputable password manager can help; never share passwords in response to an unsolicited request.",
  labLessonMFA:
    "Multi-factor authentication adds a second check, but unexpected prompts can still be abuse. Deny prompts you did not initiate and never share one-time codes.",
  labLessonSafeBrowsing:
    "Check the full website domain before signing in. A lock icon or HTTPS does not prove that a site is legitimate.",
  labLessonRemoteAccess:
    "Fraudsters may ask you to install remote-access software to ‘fix’ an issue. Do not grant access to unsolicited callers; contact support through official channels.",
  historyLocal: "Optional local records",
  historyIntro:
    "Review analysis summaries you chose to save in this browser. Original messages, URLs, email, QR contents, phone numbers, and screenshots are not stored.",
  historyPrivacy:
    "History stays in this browser on this device and is not synced. Browser data clearing may remove it. Saved details include the timestamp, tool, assessment category, and matching indicator categories—not evidence or submitted content.",
  historySave: "Save summary on this device",
  historySaved: "Saved",
  historySavedNote:
    "Only the tool, assessment category, matching indicator categories, timestamp, and internal record ID were saved.",
  historyStorageError:
    "Browser storage is unavailable or contains invalid history. Nothing was silently discarded.",
  historyExport: "Export selected",
  historyClearAll: "Clear all history",
  historyClearCorrupt: "Clear stored history",
  historyEmptyTitle: "No saved summaries",
  historyEmpty:
    "After an analysis, choose “Save summary on this device” to add a privacy-minimized record here.",
  historyRecords: "Saved analysis summaries",
  historySelect: "Select",
  historyRecordDetail:
    "Saved indicator categories:",
  historyNoFindings: "No indicator categories were recorded.",
  historyHideDetails: "Hide details",
  historyDetails: "Details",
  historyDelete: "Delete",
  historyReviewed: "Reviewed",
  safetyEyebrow: "Practical steps for common risks",
  safetyIntro:
    "Use independently verified contact details. Do not follow unexpected links or instructions to share codes or grant device access.",
  safetyBankTitle: "Banking scams",
  safetyBankText:
    "Banks do not need your password, PIN, or one-time code over a call or message. Contact your bank through its official app or a number printed on your card or statement.",
  safetyUPITitle: "UPI payment requests",
  safetyUPIText:
    "Review the recipient and amount in your payment app. Entering a PIN or approving a collect request authorizes a payment; it is not how you receive money.",
  safetyKYCTitle: "Fake KYC messages",
  safetyKYCText:
    "Threats of immediate account closure are a pressure tactic. Check KYC status only through the institution’s official app, website, or branch.",
  safetyLotteryTitle: "Lottery and prize scams",
  safetyLotteryText:
    "Be cautious of prizes you did not enter to win, especially if a fee or tax is demanded first. Do not share identity or banking details to claim them.",
  safetyJobTitle: "Fake job offers",
  safetyJobText:
    "Verify the employer and recruiter independently. Be wary of upfront fees, requests to move money, or offers that require sensitive identity details before a verified process.",
  safetyInvestmentTitle: "Investment scams",
  safetyInvestmentText:
    "Guaranteed returns, secret tips, and pressure to transfer funds are warning signs. Check the relevant regulator and company using official sources before investing.",
  safetyQRTitle: "QR code scams",
  safetyQRText:
    "A QR code can open a fake page or create a payment request. Check the destination and payment recipient yourself before entering information or approving a transaction.",
  safetyPhishingTitle: "Phishing and messaging scams",
  safetyPhishingText:
    "Treat urgent links and attachments cautiously. Open the organization’s app or type its known address yourself rather than using a message link.",
  safetyRemoteTitle: "Remote-access scams",
  safetyRemoteText:
    "Do not install remote-control apps for unsolicited support callers. Never let a stranger view your screen or control your device.",
  safetyIdentityTitle: "Identity theft",
  safetyIdentityText:
    "Share personal documents only through verified channels. If information is misused, secure affected accounts and contact providers through official channels.",
  safetyReportingTitle: "Reporting suspected cybercrime in India",
  safetyReportingText:
    "For financial cyber fraud, contact your bank promptly and use the Government of India’s official cybercrime reporting portal. Helpline 1930 may be used for financial cyber fraud. Reporting does not guarantee recovery.",
  safetyOfficialPortal: "Open official cybercrime.gov.in",
  safetyOfficialNote:
    "External government portal. ScamShield does not submit reports or verify the status of a case.",
  aboutEyebrow: "Scope, privacy, and limitations",
  aboutIntro:
    "ScamShield is an awareness and education project, not a security product or verified threat-intelligence service.",
  aboutPurposeHeading: "Purpose",
  aboutPurposeText:
    "Help people review common warning patterns, learn safer habits, and find practical next steps without overstating certainty.",
  aboutToolsHeading: "How the tools work",
  aboutToolsText:
    "Message, URL, QR, email, phone, and UPI checks use local deterministic rules. They can miss scams or flag legitimate content. The checkup and learning modules are educational.",
  aboutAIHeading: "Optional AI",
  aboutAIText:
    "Only message or screenshot analysis can use the configured AI service, and only after explicit consent. Submitted content is sent to the ScamShield server and Google Gemini. AI can be wrong and does not verify claims or identities.",
  aboutPrivacyHeading: "Privacy and history",
  aboutPrivacyText:
    "Local analysis inputs are not uploaded by these tools. History is optional per result and stores only a timestamp, tool name, assessment category, and internal record ID in this browser. It is not cloud-synced.",
  aboutLimitsHeading: "What is not verified",
  aboutLimitsText:
    "ScamShield does not confirm the identity, ownership, safety, reputation, or live status of a sender, phone number, UPI ID, website, QR recipient, or email. HTTPS alone is not proof of trust.",
  aboutReportingHeading: "Reporting and contact",
  aboutReportingText:
    "The app provides guidance and links to the official Indian cybercrime portal, but it does not contact banks, block accounts, file reports, reverse payments, or guarantee recovery. No support contact is configured.",
  aboutDisclaimer:
    "Use official sources and your own judgment. A low-risk or clean result is not a guarantee of safety.",
  moduleStatus: "This module is planned and is not available yet.",
  moduleLoading: "Loading local analysis tool…",
  notFound: "This page does not exist.",
  backToDashboard: "Back to dashboard",
  privacy: "Privacy-first foundation",
  localData:
    "Analysis runs locally. Optional AI requires consent; history summaries are saved only when you choose.",
  noMetrics: "No fabricated activity or threat statistics",
  noticeTitle: "Clear scope, honest assessments",
  noticeDescription:
    "ScamShield is an awareness project—not antivirus or verified threat intelligence. Risk assessments will be explained and may be wrong.",
} as const;

type TranslationKey = keyof typeof english;
type Translation = Partial<Record<TranslationKey, string>>;

const hindi: Translation = {
  dashboard: "डैशबोर्ड",
  workspace: "कार्यस्थल",
  analysis: "जाँच उपकरण",
  personalSafety: "व्यक्तिगत सुरक्षा",
  tagline: "क्लिक करने से पहले सोचें।",
  welcome: "अपनी डिजिटल सुरक्षा को बेहतर समझें।",
  introduction: "संदिग्ध संदेशों, लिंक और सुरक्षा आदतों की समीक्षा के लिए उपयोगी टूल देखें।",
  available: "उपलब्ध",
  planned: "नियोजित",
  dashboardDescription: "डिजिटल सुरक्षा के टूल और मार्गदर्शन की शुरुआत।",
  modulesHeading: "ScamShield देखें",
  modulesDescription: "विश्लेषण उपकरण, व्यक्तिगत सुरक्षा मार्गदर्शन और सीखने के मॉड्यूल।",
  phaseNotice:
    "जाँच स्थानीय है। वैकल्पिक AI सहमति के बाद ही चलता है; मूल इनपुट सहेजे नहीं जाते। इतिहास सारांश आपकी पसंद से इसी ब्राउज़र में सहेजे जाते हैं।",
  language: "भाषा",
  message: "संदेश विश्लेषक",
  messageDescription: "धोखाधड़ी के सामान्य संकेतों के लिए संदेश देखें।",
  analyzerIntro:
    "पहले इस डिवाइस पर संदेश जाँचें। आपकी सहमति के बाद ही वैकल्पिक AI व्याख्या भेजी जाएगी।",
  textLabel: "संदेश का पाठ",
  messagePlaceholder:
    "संदिग्ध संदेश यहाँ चिपकाएँ। पासवर्ड या निजी खाते की जानकारी न जोड़ें।",
  screenshotLabel: "स्क्रीनशॉट (वैकल्पिक)",
  screenshotHelp: "PNG, JPEG, WebP या GIF · अधिकतम 5 MB। स्क्रीनशॉट सहेजे नहीं जाते।",
  chooseImage: "स्क्रीनशॉट चुनें",
  removeImage: "स्क्रीनशॉट हटाएँ",
  localAnalysis: "संदेश की स्थानीय जाँच करें",
  localOnly: "केवल स्थानीय जाँच",
  localResults: "डिवाइस पर मिले संकेत",
  riskHigh: "ज़्यादा चिंता",
  riskMedium: "कुछ चेतावनी संकेत",
  riskLow: "कम चेतावनी संकेत मिले",
  riskInconclusive: "पर्याप्त जानकारी नहीं",
  noIndicators: "इन सरल नियमों से कोई मेल खाता संकेत नहीं मिला।",
  indicators: "संभावित संकेत",
  evidenceLabel: "मिलता हुआ पाठ",
  resultDisclaimer:
    "यह स्वचालित अनुमान है, प्रमाण या गारंटी नहीं। साफ़ परिणाम का अर्थ यह नहीं कि संदेश सुरक्षित है।",
  consentLabel:
    "मैं AI व्याख्या के लिए यह सामग्री ScamShield सर्वर और Google Gemini को भेजने की सहमति देता/देती हूँ।",
  consentDetails:
    "AI प्रदाता भेजे गए पाठ या छवि को संसाधित कर सकता है। पासवर्ड, OTP, भुगतान या अन्य संवेदनशील जानकारी न भेजें। यह ऐप अनुरोध सहेजता नहीं है।",
  requestAi: "AI व्याख्या माँगें",
  aiLoading: "व्याख्या माँगी जा रही है…",
  aiResults: "AI व्याख्या",
  aiExplanation: "व्याख्या",
  nextSteps: "सुरक्षित अगले कदम",
  aiUnavailable: "इस सर्वर पर AI कॉन्फ़िगर नहीं है। स्थानीय संकेत उपलब्ध हैं।",
  aiFailed: "AI जाँच पूरी नहीं हो सकी। स्थानीय निष्कर्ष नहीं बदले हैं।",
  noContent: "पहले संदेश लिखें या स्क्रीनशॉट चुनें।",
  chooseOne: "AI अनुरोध के लिए संदेश या स्क्रीनशॉट में से एक चुनें, दोनों नहीं।",
  invalidImage: "PNG, JPEG, WebP या GIF छवि चुनें।",
  imageTooLarge: "स्क्रीनशॉट 5 MB या उससे छोटा होना चाहिए।",
  shortMessage: "स्थानीय जाँच के लिए कम से कम 8 अक्षर लिखें।",
  aiRiskNote: "AI आकलन गलत हो सकते हैं; वे प्रेषक, लिंक या दावे की पुष्टि नहीं करते।",
  urgencyIndicator: "जल्दी करने का दबाव",
  sensitiveIndicator: "गोपनीय जानकारी माँगी गई",
  paymentIndicator: "भुगतान का अनुरोध",
  rewardIndicator: "इनाम या पुरस्कार का दावा",
  linkIndicator: "लिंक शामिल है",
  impersonationIndicator: "अधिकारी या सहायता बनकर संदेश",
  url: "URL और लिंक जाँच",
  urlDescription: "गंतव्य खोले बिना लिंक की संरचना देखें।",
  urlIntro:
    "URL या URL जैसा पाठ चिपकाएँ। जाँच इसी डिवाइस पर होगी; लिंक खोला या फ़ेच नहीं किया जाएगा।",
  urlInputLabel: "जाँचने के लिए URL",
  urlPlaceholder: "यहाँ URL चिपकाएँ, जैसे https://example.com/path",
  urlAnalyze: "URL की स्थानीय जाँच करें",
  urlAssessment: "स्थानीय URL आकलन",
  urlHost: "पार्स किया गया होस्टनेम",
  urlEvidence: "साक्ष्य",
  urlExplanation: "यह संकेत क्यों मिला",
  urlRecommendation: "सुरक्षित अगला कदम",
  urlNoIndicators:
    "इन नियमों में कोई मेल खाता चेतावनी संकेत नहीं मिला। इससे लिंक सुरक्षित साबित नहीं होता।",
  urlEmpty: "पहले URL या URL जैसा पाठ चिपकाएँ।",
  urlInvalid: "इस पाठ को वेब पते के रूप में पार्स नहीं किया जा सका।",
  urlTooLong: "यह पाठ 2,048 अक्षरों की सीमा से अधिक है।",
  urlUnsupported: "यह प्रोटोकॉल समर्थित नहीं है। दी गई सामग्री खोली नहीं गई।",
  urlDisclaimer:
    "यह टूल केवल आपके डिवाइस पर URL की संरचना जाँचता है। यह गंतव्य नहीं खोलता और लाइव प्रतिष्ठा नहीं जाँचता। HTTPS सुरक्षा का प्रमाण नहीं है।",
  urlNoResult: "स्थानीय जाँच देखने के लिए लिंक चिपकाएँ। कुछ भी सर्वर पर नहीं भेजा जाएगा।",
  urlRuleUnsupportedScheme: "असमर्थित URL प्रोटोकॉल",
  urlRuleMissingScheme: "URL प्रोटोकॉल नहीं दिया गया",
  urlRuleInsecureHttp: "बिना एन्क्रिप्शन वाला HTTP",
  urlRuleIpHostname: "होस्टनेम के रूप में IP पता",
  urlRuleLongUrl: "असामान्य रूप से लंबा URL",
  urlRuleManySubdomains: "होस्टनेम में कई भाग",
  urlRuleDeceptiveSubdomain: "सबडोमेन में ब्रांड का नाम",
  urlRuleLookalikeDomain: "मिलता-जुलता डोमेन हो सकता है",
  urlRuleUnicodeHostname: "होस्टनेम में गैर-ASCII अक्षर",
  urlRuleEncodedUrl: "एन्कोड किए गए URL विभाजक",
  urlRuleShortener: "URL छोटा करने वाली सेवा",
  urlRuleSuspiciousQuery: "संवेदनशील दिखने वाला पैरामीटर",
  urlRuleExternalRedirect: "बाहरी रीडायरेक्ट पैरामीटर",
  urlRuleExecutableFile: "चलने योग्य फ़ाइल डाउनलोड हो सकती है",
  urlRuleEmbeddedCredentials: "URL में लॉगिन जानकारी",
  urlRuleUnusualHostname: "होस्टनेम का असामान्य रूप",
  urlRuleSuspiciousPort: "गैर-मानक वेब पोर्ट",
  urlRuleUnqualifiedHostname: "अपूर्ण होस्टनेम",
  urlRuleBackslashSyntax: "URL में बैकस्लैश",
  urlSeverityHigh: "उच्च गंभीरता वाला पैटर्न",
  urlSeverityMedium: "मध्यम गंभीरता वाला पैटर्न",
  urlSeverityLow: "कम गंभीरता वाला पैटर्न",
  qr: "QR कोड स्कैनर",
  qrDescription: "QR सामग्री स्थानीय रूप से पढ़ें और गंतव्य जाँचें।",
  qrIntro:
    "इस डिवाइस पर QR पढ़ने के लिए छवि चुनें। लिंक नहीं खोले जाते और भुगतान शुरू नहीं होता।",
  qrUploadLabel: "QR छवि",
  qrUploadHelp:
    "PNG, JPEG, WebP या GIF · अधिकतम 5 MB। छवियाँ स्थानीय रूप से संसाधित होती हैं और सहेजी नहीं जातीं।",
  qrChooseImage: "QR छवि चुनें",
  qrDecoding: "छवि पढ़ी जा रही है…",
  qrInvalidType: "PNG, JPEG, WebP या GIF छवि चुनें।",
  qrTooLarge: "छवि 5 MB या उससे छोटी होनी चाहिए।",
  qrInvalidImage: "यह फ़ाइल छवि के रूप में पढ़ी नहीं जा सकी।",
  qrImageDimensions:
    "सुरक्षित रूप से संसाधित करने के लिए छवि बहुत बड़ी है (प्रति दिशा अधिकतम 4096 पिक्सेल)।",
  qrDecodeFailed: "QR डिकोडर यह छवि नहीं पढ़ सका। दूसरी छवि आज़माएँ।",
  qrNoCode: "इस छवि में कोई QR कोड नहीं मिला।",
  qrLocalNote:
    "डिकोडिंग और URL जाँच इसी डिवाइस पर होती है। कोई लिंक खोला या फ़ेच नहीं किया जाता और भुगतान शुरू नहीं होता।",
  qrResultTitle: "QR जाँच के परिणाम",
  qrNoResult: "QR सामग्री स्थानीय रूप से जाँचने के लिए छवि चुनें।",
  qrMultipleResults: "{count} QR कोड पढ़े गए",
  qrDecodedContent: "डिकोड की गई सामग्री",
  qrTypeURL: "वेब पता",
  qrTypePayment: "भुगतान URI",
  qrTypeText: "साधारण पाठ",
  qrTypeContact: "संपर्क विवरण",
  qrTypeWifi: "Wi-Fi नेटवर्क",
  qrTypeUnsupported: "असमर्थित कार्रवाई",
  qrDisplayedContent: "सामग्री",
  qrRedactionNote:
    "इस दृश्य में लॉगिन जानकारी और संवेदनशील या बहुत लंबे URL पैरामीटर छिपाए गए हैं।",
  qrPaymentScheme: "भुगतान प्रकार",
  qrRecipientAddress: "प्राप्तकर्ता का पता",
  qrRecipientName: "प्राप्तकर्ता का नाम",
  qrPaymentAmount: "राशि",
  qrPaymentSafety:
    "प्राप्तकर्ता सत्यापित नहीं है। भुगतान विवरण अलग से जाँचें; ScamShield ने भुगतान ऐप नहीं खोला और भुगतान शुरू नहीं किया।",
  qrWifiSafety:
    "नेटवर्क पासवर्ड जानबूझकर छिपाया गया है। ScamShield इस नेटवर्क से कनेक्ट नहीं हुआ।",
  qrUnsupportedSafety:
    "यह सामग्री किसी अन्य ऐप में कार्रवाई कर सकती है। इसे केवल पाठ के रूप में दिखाया गया है, खोला नहीं गया।",
  email: "ईमेल फ़िशिंग विश्लेषक",
  emailDescription: "ईमेल सामग्री और उपलब्ध हेडर संकेतों की समीक्षा करें।",
  emailIntro:
    "ईमेल पाठ और वैकल्पिक हेडर की स्थानीय जाँच करें। लिंक या अटैचमेंट नहीं खोले जाते।",
  emailSenderLabel: "प्रेषक का पता",
  emailSenderPlaceholder: "name@example.com",
  emailSubjectLabel: "ईमेल विषय",
  emailSubjectPlaceholder: "विषय पंक्ति चिपकाएँ",
  emailBodyLabel: "ईमेल का मुख्य पाठ",
  emailBodyPlaceholder:
    "संदेश का पाठ चिपकाएँ। पासवर्ड, OTP या भुगतान संबंधी गोपनीय जानकारी न डालें।",
  emailHeadersOptional: "वैकल्पिक: ईमेल हेडर देखें",
  emailHeadersLabel: "ईमेल हेडर",
  emailHeadersPlaceholder:
    "From, Reply-To, Authentication-Results और Received जैसी हेडर पंक्तियाँ चिपकाएँ।",
  emailAnalyze: "ईमेल की स्थानीय जाँच करें",
  emailLocalNote:
    "पाठ और हेडर इसी डिवाइस पर रहते हैं। लिंक या अटैचमेंट खोले, फ़ेच या अपलोड नहीं किए जाते।",
  emailResultsTitle: "स्थानीय ईमेल आकलन",
  emailNoResult: "स्थानीय संकेत देखने के लिए ईमेल सामग्री लिखें।",
  emailEmpty: "पहले प्रेषक, विषय, मुख्य पाठ या समर्थित ईमेल हेडर दें।",
  emailTooLong: "एक या अधिक फ़ील्ड स्थानीय जाँच की सीमा से बड़े हैं।",
  emailInvalidSender:
    "प्रेषक का पता बुनियादी ईमेल प्रारूप से मेल नहीं खाता। अन्य सामग्री की जाँच फिर भी हुई।",
  emailSenderDomain: "पार्स किया गया प्रेषक डोमेन",
  emailNoIndicators:
    "स्थानीय नियमों को कोई मेल खाता चेतावनी संकेत नहीं मिला। इससे ईमेल सुरक्षित साबित नहीं होता।",
  emailLinksHeading: "URL जाँच",
  emailNoLinks: "विषय या मुख्य पाठ में URL जैसा पाठ नहीं मिला।",
  emailHeadersTitle: "दिए गए हेडर की समीक्षा",
  emailHeadersNotProvided: "ईमेल हेडर नहीं दिए गए।",
  emailHeaderWarning:
    "चिपकाए गए हेडर बदले या जाली हो सकते हैं। यहाँ उन्हें दिए गए रूप में दिखाया जाता है; स्वतंत्र पुष्टि नहीं होती।",
  emailFromHeader: "From हेडर",
  emailReplyToHeader: "Reply-To हेडर",
  emailReturnPathHeader: "Return-Path हेडर",
  emailAuthResultsHeading: "हेडर में बताए गए प्रमाणीकरण परिणाम",
  emailAuthNotReported:
    "दिए गए हेडर में SPF, DKIM या DMARC परिणाम नहीं मिला। इसका अर्थ असफल जाँच नहीं है।",
  emailSPF: "SPF",
  emailDKIM: "DKIM",
  emailDMARC: "DMARC",
  emailSPFExplanation:
    "SPF बताता है कि डोमेन किन सर्वरों को ईमेल भेजने की अनुमति देता है। ऐप दिए गए परिणाम की स्वतंत्र पुष्टि नहीं करता।",
  emailDKIMExplanation:
    "DKIM डोमेन हस्ताक्षर से संदेश में बदलाव पहचानने में मदद करता है। ऐप हस्ताक्षर सत्यापित नहीं करता।",
  emailDMARCExplanation:
    "DMARC, SPF या DKIM के साथ डोमेन मेल और नीति लागू करता है। चिपकाए गए परिणाम की यहाँ स्वतंत्र पुष्टि नहीं होती।",
  emailReceivedHeading: "Received हेडर शृंखला",
  emailReceivedNotReported: "दिए गए हेडर में Received फ़ील्ड नहीं मिला।",
  emailReceivedCount: "{count} दिए गए Received फ़ील्ड दिखाएँ",
  emailMalformedHeaders: "{count} हेडर पंक्तियाँ पार्स नहीं हो सकीं।",
  emailAuthPass: "पास (हेडर में बताया गया)",
  emailAuthFail: "असफल (हेडर में बताया गया)",
  emailAuthSoftFail: "सॉफ्ट-फेल (हेडर में बताया गया)",
  emailAuthNeutral: "तटस्थ (हेडर में बताया गया)",
  emailAuthNone: "कोई परिणाम नहीं (हेडर में बताया गया)",
  emailAuthTempError: "अस्थायी त्रुटि (हेडर में बताई गई)",
  emailAuthPermError: "स्थायी त्रुटि (हेडर में बताई गई)",
  emailThreatIndicator: "धमकी या डराने वाली भाषा",
  emailSocialEngineeringIndicator: "गोपनीयता या सुरक्षा बायपास का अनुरोध",
  emailAttachmentIndicator: "अटैचमेंट से जुड़ी भाषा",
  emailLinkIndicator: "चेतावनी संकेत वाला लिंक",
  emailSenderMismatchIndicator: "प्रेषक डोमेन From हेडर से अलग है",
  emailReplyToMismatchIndicator: "Reply-To डोमेन From हेडर से अलग है",
  emailAuthenticationFailureIndicator: "हेडर में प्रमाणीकरण विफलता बताई गई",
  emailHiddenTextIndicator: "छिपा हुआ दिशात्मक टेक्स्ट नियंत्रण",
  emailReturnPathMismatchIndicator: "Return-Path डोमेन From हेडर से अलग है",
  emailUnusualLanguageIndicator: "असामान्य विराम चिह्न या भाषा का पैटर्न",
  emailSafetyHeading: "अगले सुरक्षित कदम",
  emailSafetySteps:
    "इस ईमेल के आधार पर उत्तर न दें, लिंक न खोलें, अटैचमेंट न खोलें, गोपनीय जानकारी न डालें और भुगतान न करें। पहले से विश्वसनीय संपर्क जानकारी से पुष्टि करें।",
  emailAttachmentNote:
    "अटैचमेंट का उल्लेख केवल पाठ का संकेत है; कोई अटैचमेंट प्राप्त या जाँचा नहीं गया।",
  emailDisclaimer:
    "ये स्थानीय अनुमान धोखाधड़ी चूक सकते हैं या वैध ईमेल को चिह्नित कर सकते हैं। ये प्रेषक या दिए गए हेडर को प्रमाणित नहीं करते और सुरक्षा का प्रमाण नहीं हैं।",
  phone: "फ़ोन और UPI सुरक्षा",
  phoneDescription: "पहचान प्रारूप जाँचें और सत्यापन के सुरक्षित तरीके जानें।",
  phoneIntro:
    "फ़ोन नंबर और UPI ID का बुनियादी प्रारूप तथा वैकल्पिक संदेश संदर्भ देखें। स्वामित्व या प्रतिष्ठा की जाँच नहीं होती।",
  phoneInputLabel: "फ़ोन नंबर",
  phoneInputPlaceholder: "अंतरराष्ट्रीय प्रारूप, जैसे +14155552671",
  upiInputLabel: "UPI ID",
  upiInputPlaceholder: "जैसे name@provider",
  contextInputLabel: "वैकल्पिक संदेश या संदर्भ",
  phoneContextHelp:
    "केवल आसपास का संदेश दें। असली OTP, UPI PIN, पासवर्ड या कार्ड जानकारी न डालें।",
  contextPlaceholder:
    "दबाव या गोपनीय जानकारी माँगने वाले आम संकेत देखने के लिए संदेश चिपकाएँ।",
  phoneAnalyze: "प्रारूप की स्थानीय जाँच करें",
  phoneLocalNote:
    "सभी जाँच इसी डिवाइस पर होती हैं। फ़ोन नंबर और UPI ID भेजे या सहेजे नहीं जाते।",
  phoneResultsTitle: "स्थानीय पहचान समीक्षा",
  phoneNoResult: "बुनियादी प्रारूप देखने के लिए फ़ोन नंबर या UPI ID दें।",
  phoneEmpty: "पहले फ़ोन नंबर या UPI ID दें।",
  phoneTooLong: "एक या अधिक फ़ील्ड स्थानीय जाँच की सीमा से बड़े हैं।",
  phoneFormatHeading: "फ़ोन नंबर प्रारूप",
  phoneFormatConsistent:
    "अक्षर और लंबाई बुनियादी अंतरराष्ट्रीय प्रारूप से मेल खाते हैं। इससे देश, सक्रियता या स्वामित्व की पुष्टि नहीं होती।",
  phoneCountryCodeMissing:
    "देश का कॉलिंग कोड चाहिए। + और देश कोड जोड़ें; ScamShield देश का अनुमान नहीं लगाता।",
  phoneFormatInvalid:
    "यह बुनियादी अंतरराष्ट्रीय नंबर प्रारूप से मेल नहीं खाता। प्रारूप अलग हो सकते हैं; इससे नंबर सत्यापित नहीं होता।",
  upiFormatHeading: "UPI ID प्रारूप",
  upiFormatConsistent:
    "यह बुनियादी UPI ID संरचना जैसा है। प्रदाता के नियम, खाता, स्वामित्व और प्राप्तकर्ता की सुरक्षा जाँची नहीं जाती।",
  upiFormatInvalid:
    "यह बुनियादी UPI ID संरचना से मेल नहीं खाता। प्रदाता के अनुसार प्रारूप बदल सकता है।",
  phoneContextFindings: "संदेश संदर्भ के संकेत",
  phoneNoContextFindings:
    "वैकल्पिक संदर्भ में दबाव, भुगतान या गोपनीय जानकारी माँगने का मेल खाता संकेत नहीं मिला।",
  phoneSafetySteps: "सुरक्षित सत्यापन",
  phoneSafetyStepsDescription:
    "संगठन का आधिकारिक नंबर स्वतंत्र रूप से ढूँढकर स्वयं कॉल करें। OTP या UPI PIN साझा न करें। अपने विश्वसनीय भुगतान ऐप में प्राप्तकर्ता और राशि जाँचें; केवल वही भुगतान मंज़ूर करें जो आपने शुरू किया हो।",
  phoneReportOptions: "धोखाधड़ी का संदेह हो तो",
  phoneReportOptionsDescription:
    "बैंक या भुगतान प्रदाता से उसके आधिकारिक ऐप या स्वतंत्र रूप से सत्यापित संपर्क से बात करें। ज़रूरत पड़ने पर आधिकारिक राष्ट्रीय साइबर अपराध सेवा या स्थानीय अधिकारियों को रिपोर्ट करें।",
  phoneIdentityDisclaimer:
    "मेल खाता प्रारूप पहचान, स्वामित्व, प्रतिष्ठा, खाते के अस्तित्व या अनुरोध की वैधता साबित नहीं करता। जोखिम केवल वैकल्पिक संदेश संदर्भ के संकेतों पर आधारित है।",
  checkup: "साइबर सुरक्षा जाँच",
  checkupDescription: "खाते और डिवाइस की रोज़मर्रा की सुरक्षा आदतें जाँचें।",
  emergency: "धोखाधड़ी सहायता",
  emergencyDescription: "संदिग्ध घटना के बाद प्राथमिक कदम जानें।",
  lab: "साइबर जागरूकता लैब",
  labDescription: "काल्पनिक उदाहरणों और छोटे क्विज़ से सीखें।",
  history: "जाँच इतिहास",
  historyDescription: "इस डिवाइस पर सहेजे सारांश देखें या हटाएँ।",
  safety: "सुरक्षा केंद्र",
  safetyDescription: "आम ऑनलाइन धोखाधड़ी के बारे में मार्गदर्शन देखें।",
  about: "जानकारी और सीमाएँ",
  aboutDescription: "जानें ScamShield क्या सत्यापित कर सकता है और क्या नहीं।",
  phaseLabel: "चरण 7–9 · व्यक्तिगत सुरक्षा",
  checkupEyebrow: "निजी स्व-मूल्यांकन",
  checkupIntro:
    "रोज़मर्रा की सुरक्षा आदतों के बारे में 11 प्रश्नों के उत्तर दें। उत्तर इसी पेज पर रहेंगे और सहेजे नहीं जाएँगे।",
  checkupScore: "साइबर सुरक्षा स्कोर",
  checkupNotApplicable: "लागू नहीं",
  checkupProgress: "मूल्यांकन की प्रगति",
  checkupAnswered: "{total} में से {answered} प्रश्नों के उत्तर दिए",
  checkupScoring:
    "स्कोर: हाँ = 2, निश्चित नहीं = 1, नहीं = 0। लागू नहीं को हटाया जाता है।",
  checkupGroupAccounts: "खाते और रिकवरी",
  checkupGroupDevices: "डिवाइस और डेटा",
  checkupGroupHabits: "सुरक्षित ऑनलाइन आदतें",
  checkupQuestionPasswords: "क्या आप महत्वपूर्ण खातों के लिए लंबे और अलग पासवर्ड रखते हैं?",
  checkupQuestionReuse: "क्या आप अलग-अलग खातों में एक ही पासवर्ड का उपयोग नहीं करते?",
  checkupQuestionMFA: "क्या आप महत्वपूर्ण खातों में बहु-कारक प्रमाणीकरण चालू रखते हैं?",
  checkupQuestionRecovery: "क्या खाते की रिकवरी जानकारी अद्यतन और सुरक्षित है?",
  checkupQuestionUpdates: "क्या आप सिस्टम और ऐप के सुरक्षा अपडेट इंस्टॉल करते हैं?",
  checkupQuestionLock: "क्या आपके डिवाइस पर सुरक्षित स्क्रीन लॉक है?",
  checkupQuestionBackup: "क्या महत्वपूर्ण फ़ाइलों का अलग बैकअप है?",
  checkupQuestionPermissions: "क्या आप ऐप अनुमतियों की समीक्षा करते हैं?",
  checkupQuestionPhishing:
    "क्या आप जल्दबाज़ी वाले अनुरोधों को पहले स्वतंत्र रूप से जाँचते हैं?",
  checkupQuestionBrowser: "क्या संवेदनशील जानकारी भरने से पहले वेबसाइट का पता जाँचते हैं?",
  checkupQuestionWifi:
    "क्या आप अविश्वसनीय सार्वजनिक Wi-Fi पर संवेदनशील काम से बचते हैं?",
  checkupAnswerYes: "हाँ",
  checkupAnswerNo: "नहीं",
  checkupAnswerUnsure: "निश्चित नहीं",
  checkupAnswerNa: "लागू नहीं",
  checkupActionPasswords:
    "लंबे और अलग पासवर्ड रखें; विश्वसनीय पासवर्ड मैनेजर पर विचार करें।",
  checkupActionReuse: "दोहराए गए पासवर्ड बदलें, पहले ईमेल और वित्तीय खातों के।",
  checkupActionMFA: "जहाँ उपलब्ध हो, महत्वपूर्ण खातों में MFA चालू करें।",
  checkupActionRecovery: "आधिकारिक खाता सेटिंग में रिकवरी जानकारी की समीक्षा करें।",
  checkupActionUpdates: "स्वचालित सुरक्षा अपडेट चालू करें या नियमित रूप से जाँचें।",
  checkupActionLock: "मज़बूत स्क्रीन लॉक और छोटा ऑटो-लॉक समय सेट करें।",
  checkupActionBackup: "महत्वपूर्ण फ़ाइलों का अलग, जाँचा हुआ बैकअप बनाएँ।",
  checkupActionPermissions: "डिवाइस सेटिंग में अनावश्यक ऐप अनुमतियाँ हटाएँ।",
  checkupActionPhishing: "अनुरोध को स्वयं ढूँढे गए संपर्क माध्यम से सत्यापित करें।",
  checkupActionBrowser: "साइन-इन से पहले पूरा डोमेन जाँचें।",
  checkupActionWifi: "बैंकिंग के लिए विश्वसनीय नेटवर्क का उपयोग करें।",
  checkupReset: "उत्तर रीसेट करें",
  checkupResults: "स्व-मूल्यांकन का परिणाम",
  checkupAllNotApplicable: "कोई लागू उत्तर स्कोर नहीं किया गया।",
  checkupStrengths: "मज़बूत आदतें",
  checkupWeakAreas: "सुधार की आदतें",
  checkupPriorityActions: "सुझाए गए प्राथमिक कदम",
  checkupAllStrong:
    "आपने सभी लागू आदतों को अपनाया बताया। समय-समय पर फिर समीक्षा करें।",
  checkupDisclaimer:
    "यह शैक्षिक स्कोर केवल आपके उत्तरों पर आधारित है। यह पेशेवर सुरक्षा ऑडिट या सुरक्षा का प्रमाण नहीं है।",
  emergencyEyebrow: "केवल मार्गदर्शन — कोई कार्रवाई आपकी ओर से नहीं",
  emergencyIntro:
    "घटना चुनकर प्राथमिक कदम देखें। ScamShield खाते ब्लॉक, रिपोर्ट जमा या भुगतान वापस नहीं कर सकता।",
  emergencyClicked: "मैंने संदिग्ध लिंक खोला",
  emergencyClickedDescription:
    "केवल क्लिक करने से यह साबित नहीं होता कि डिवाइस या खाता प्रभावित है।",
  emergencyOTP: "मैंने OTP या सत्यापन कोड साझा किया",
  emergencyOTPDescription: "कोड जारी करने वाले खाते या सेवा को सुरक्षित करें।",
  emergencyPassword: "मैंने पासवर्ड साझा किया",
  emergencyPasswordDescription:
    "प्रभावित खाते और समान पासवर्ड वाले खातों को सुरक्षित करें।",
  emergencyBanking: "मैंने बैंक या कार्ड विवरण साझा किए",
  emergencyBankingDescription: "बैंक से उसके आधिकारिक ऐप या सत्यापित नंबर से संपर्क करें।",
  emergencyUPI: "मैंने UPI से पैसे भेजे या धोखाधड़ी का संदेह है",
  emergencyUPIDescription: "अनधिकृत भुगतान की तुरंत सूचना दें।",
  emergencyAPK: "मैंने संदिग्ध APK इंस्टॉल किया",
  emergencyAPKDescription: "जाँच होने तक डिवाइस पर संवेदनशील काम से बचें।",
  emergencyRemote: "मैंने रिमोट एक्सेस ऐप इंस्टॉल किया",
  emergencyRemoteDescription:
    "अनपेक्षित एक्सेस रोकें और विश्वसनीय डिवाइस से खाते सुरक्षित करें।",
  emergencyQR: "मैंने संदिग्ध QR कोड स्कैन किया",
  emergencyQRDescription: "स्कैन करने से भुगतान या खाता प्रभावित होना निश्चित नहीं है।",
  emergencyIdentity: "मुझे पहचान की चोरी का संदेह है",
  emergencyIdentityDescription: "खाते सुरक्षित करें और देखी गई घटनाओं का रिकॉर्ड रखें।",
  emergencyOther: "कुछ और हुआ",
  emergencyOtherDescription: "खातों की सुरक्षा से शुरू करें और साक्ष्य सुरक्षित रखें।",
  emergencyChecklist: "प्राथमिक प्रतिक्रिया सूची",
  emergencyFollowupIntro: "लिंक खोलने के बाद क्या इनमें से कुछ किया? हर एक का उत्तर दें।",
  emergencyFollowupCredentials: "लॉगिन, बैंक या कार्ड की जानकारी भरी?",
  emergencyFollowupDownload: "फ़ाइल या ऐप डाउनलोड/इंस्टॉल किया?",
  emergencyFollowupPermission: "अनुमति या डिवाइस एक्सेस मंज़ूर किया?",
  emergencyFollowupOTP: "OTP साझा किया या भुगतान मंज़ूर किया?",
  emergencyClickedAlone:
    "केवल पेज खोलना, बिना जानकारी भरने या एक्सेस देने के, समझौते का प्रमाण नहीं है। पेज बंद करें और खातों पर नज़र रखें।",
  emergencyActionsDone: "{total} में से {done} कदम पूरे चिह्नित",
  emergencyReporting: "रिपोर्टिंग और साक्ष्य",
  emergencyReportGuidance:
    "भारत में वित्तीय साइबर धोखाधड़ी पर बैंक से तुरंत संपर्क करें और आधिकारिक रिपोर्टिंग माध्यम उपयोग करें। रिपोर्ट से पैसे वापसी की गारंटी नहीं।",
  emergencyCall1930: "भारत में वित्तीय साइबर धोखाधड़ी पर हेल्पलाइन 1930 पर कॉल करें",
  emergencyOfficialPortal: "भारत सरकार का आधिकारिक साइबर अपराध पोर्टल",
  emergencyLimitations:
    "यह केवल मार्गदर्शन है। ScamShield ने बैंक से संपर्क, खाता ब्लॉक, रिपोर्ट जमा या भुगतान वापस नहीं किया।",
  emergencyRecoveryScam:
    "पैसे वापसी का वादा कर अग्रिम शुल्क, OTP, PIN या रिमोट एक्सेस माँगने वालों से सावधान रहें।",
  labEyebrow: "काल्पनिक उदाहरणों से सीखें",
  labIntro: "छोटे पाठ पढ़ें और परिदृश्य प्रश्न हल करें। उदाहरण काल्पनिक हैं।",
  labProgress: "सीखने की प्रगति",
  labProgressCount: "{total} में से {completed} विषय पूरे",
  labResetProgress: "प्रगति रीसेट करें",
  labStorageError: "इस ब्राउज़र में सीखने की प्रगति पढ़ी या सहेजी नहीं जा सकी।",
  labTopics: "सीखने के विषय",
  labCompleted: "पूरा",
  labLearningModule: "सीखने का पाठ",
  labFictionalScenario: "काल्पनिक उदाहरण",
  labScenarioTemplate:
    "काल्पनिक {topic} स्थिति में कोई संदेश जल्दबाज़ी कराता है या खाते/भुगतान की जानकारी माँगता है।",
  labFictionDisclaimer:
    "यह उदाहरण काल्पनिक है; यह किसी असली व्यक्ति, कंपनी या रिपोर्ट पर आधारित नहीं है।",
  labQuizQuestion:
    "अचानक खाते, कोड, भुगतान या ऐप से जुड़ा अनुरोध आए तो सबसे सुरक्षित जवाब क्या है?",
  labQuizChoiceVerify: "रुकें और स्वयं ढूँढे गए आधिकारिक स्रोत से पुष्टि करें।",
  labQuizChoiceFollow: "तुरंत संदेश के निर्देश मानें।",
  labQuizChoiceShare: "समस्या हल करने के लिए कोड या पासवर्ड साझा करें।",
  labCheckAnswer: "उत्तर जाँचें",
  labCorrect: "सही। रुकें और स्वतंत्र पुष्टि करें; अनपेक्षित लिंक या सुरक्षा कोड साझा न करें।",
  labIncorrect: "ऐसा नहीं। स्वयं ढूँढे गए आधिकारिक संपर्क से पुष्टि करें।",
  labTopicPhishing: "फ़िशिंग",
  labTopicSmishing: "SMS फ़िशिंग",
  labTopicVishing: "वॉइस फ़िशिंग",
  labTopicQR: "QR फ़िशिंग",
  labTopicUPI: "UPI धोखाधड़ी",
  labTopicKYC: "नकली KYC",
  labTopicLottery: "लॉटरी धोखाधड़ी",
  labTopicInvestment: "निवेश धोखाधड़ी",
  labTopicSocialEngineering: "सोशल इंजीनियरिंग",
  labTopicIdentityTheft: "पहचान की चोरी",
  labTopicPasswords: "पासवर्ड सुरक्षा",
  labTopicMFA: "बहु-कारक प्रमाणीकरण",
  labTopicSafeBrowsing: "सुरक्षित ब्राउज़िंग",
  labTopicRemoteAccess: "रिमोट एक्सेस धोखाधड़ी",
  historyLocal: "वैकल्पिक स्थानीय रिकॉर्ड",
  historyIntro:
    "इस ब्राउज़र में आपके द्वारा सहेजे गए विश्लेषण सारांश देखें। मूल सामग्री सहेजी नहीं जाती।",
  historyPrivacy:
    "इतिहास इसी डिवाइस के ब्राउज़र में रहता है और क्लाउड में सिंक नहीं होता। इसमें टूल, आकलन श्रेणी और संकेतक श्रेणियाँ सहेजी जाती हैं—साक्ष्य या भेजी गई सामग्री नहीं।",
  historySave: "इस डिवाइस पर सारांश सहेजें",
  historySaved: "सहेजा गया",
  historySavedNote:
    "केवल टूल, आकलन श्रेणी, संकेतक श्रेणियाँ, समय और आंतरिक रिकॉर्ड ID सहेजे गए।",
  historyStorageError: "ब्राउज़र स्टोरेज उपलब्ध नहीं है या इतिहास अमान्य है।",
  historyExport: "चुने हुए निर्यात करें",
  historyClearAll: "पूरा इतिहास मिटाएँ",
  historyClearCorrupt: "सहेजा इतिहास मिटाएँ",
  historyEmptyTitle: "कोई सहेजा सारांश नहीं",
  historyEmpty: "विश्लेषण के बाद “इस डिवाइस पर सारांश सहेजें” चुनें।",
  historyRecords: "सहेजे गए विश्लेषण सारांश",
  historySelect: "चुनें",
  historyRecordDetail:
    "सहेजी गई संकेतक श्रेणियाँ:",
  historyNoFindings: "कोई संकेतक श्रेणी दर्ज नहीं की गई।",
  historyHideDetails: "विवरण छिपाएँ",
  historyDetails: "विवरण",
  historyDelete: "मिटाएँ",
  historyReviewed: "समीक्षा की गई",
  safetyEyebrow: "आम जोखिमों से बचाव के व्यावहारिक तरीके",
  safetyIntro:
    "अचानक आए लिंक से बचें। OTP साझा न करें और अनजान व्यक्ति को डिवाइस एक्सेस न दें।",
  safetyBankTitle: "बैंकिंग धोखाधड़ी",
  safetyUPITitle: "UPI भुगतान अनुरोध",
  safetyKYCTitle: "नकली KYC संदेश",
  safetyLotteryTitle: "लॉटरी और इनाम धोखाधड़ी",
  safetyJobTitle: "नकली नौकरी प्रस्ताव",
  safetyInvestmentTitle: "निवेश धोखाधड़ी",
  safetyQRTitle: "QR कोड धोखाधड़ी",
  safetyPhishingTitle: "फ़िशिंग और मैसेजिंग धोखाधड़ी",
  safetyRemoteTitle: "रिमोट एक्सेस धोखाधड़ी",
  safetyIdentityTitle: "पहचान की चोरी",
  safetyReportingTitle: "भारत में साइबर अपराध की रिपोर्ट",
  safetyReportingText:
    "वित्तीय साइबर धोखाधड़ी पर बैंक से तुरंत संपर्क करें। 1930 हेल्पलाइन या भारत सरकार के आधिकारिक पोर्टल का उपयोग करें। रिपोर्ट से पैसे वापसी की गारंटी नहीं।",
  safetyOfficialPortal: "आधिकारिक cybercrime.gov.in खोलें",
  safetyOfficialNote: "बाहरी सरकारी पोर्टल। ScamShield रिपोर्ट जमा नहीं करता।",
  aboutEyebrow: "दायरा, निजता और सीमाएँ",
  aboutIntro:
    "ScamShield जागरूकता और शिक्षा के लिए है, सुरक्षा उत्पाद या सत्यापित खतरा-सेवा नहीं।",
  aboutPurposeHeading: "उद्देश्य",
  aboutToolsHeading: "टूल कैसे काम करते हैं",
  aboutAIHeading: "वैकल्पिक AI",
  aboutPrivacyHeading: "निजता और इतिहास",
  aboutLimitsHeading: "क्या सत्यापित नहीं है",
  aboutReportingHeading: "रिपोर्टिंग और संपर्क",
  aboutDisclaimer:
    "आधिकारिक स्रोतों और अपने विवेक का उपयोग करें। साफ़ या कम-जोखिम परिणाम सुरक्षा की गारंटी नहीं है।",
  moduleStatus: "यह मॉड्यूल अभी नियोजित है और उपलब्ध नहीं है।",
  moduleLoading: "स्थानीय जाँच उपकरण लोड हो रहा है…",
  notFound: "यह पेज मौजूद नहीं है।",
  backToDashboard: "डैशबोर्ड पर लौटें",
  privacy: "निजता-प्रथम आधार",
  localData:
    "विश्लेषण स्थानीय है। AI सहमति के बाद; इतिहास सारांश आपकी पसंद से ही सहेजे जाते हैं।",
  noMetrics: "कोई काल्पनिक गतिविधि या खतरे के आँकड़े नहीं",
  noticeTitle: "स्पष्ट दायरा, ईमानदार आकलन",
  noticeDescription:
    "ScamShield जागरूकता के लिए है—एंटीवायरस या सत्यापित खतरा जानकारी नहीं। आकलन समझाए जाएँगे और गलत हो सकते हैं।",
};

const bengali: Translation = {
  dashboard: "ড্যাশবোর্ড",
  workspace: "কর্মক্ষেত্র",
  analysis: "বিশ্লেষণের সরঞ্জাম",
  personalSafety: "ব্যক্তিগত নিরাপত্তা",
  tagline: "ক্লিক করার আগে ভাবুন।",
  welcome: "আপনার ডিজিটাল নিরাপত্তা আরও স্পষ্টভাবে জানুন।",
  introduction:
    "সন্দেহজনক বার্তা, লিংক ও দৈনন্দিন নিরাপত্তার অভ্যাস পর্যালোচনার সরঞ্জাম দেখুন।",
  available: "উপলভ্য",
  planned: "পরিকল্পিত",
  dashboardDescription: "ডিজিটাল নিরাপত্তার সরঞ্জাম ও নির্দেশনার শুরু।",
  modulesHeading: "ScamShield দেখুন",
  modulesDescription:
    "বিশ্লেষণের সরঞ্জাম, ব্যক্তিগত নিরাপত্তার নির্দেশনা ও শেখার মডিউল।",
  phaseNotice:
    "যাচাই স্থানীয়ভাবে হয়। ঐচ্ছিক AI সম্মতির পর চলে; আসল ইনপুট সংরক্ষিত হয় না। ইতিহাসের সারাংশ আপনার পছন্দে এই ব্রাউজারে রাখা হয়।",
  language: "ভাষা",
  message: "বার্তা বিশ্লেষক",
  messageDescription: "সাধারণ জালিয়াতির লক্ষণ খুঁজতে বার্তা পর্যালোচনা করুন।",
  analyzerIntro:
    "প্রথমে এই ডিভাইসেই বার্তা যাচাই করুন। আপনার সম্মতি ছাড়া AI ব্যাখ্যা পাঠানো হবে না।",
  textLabel: "বার্তার লেখা",
  messagePlaceholder:
    "সন্দেহজনক বার্তা এখানে পেস্ট করুন। পাসওয়ার্ড বা ব্যক্তিগত তথ্য দেবেন না।",
  screenshotLabel: "স্ক্রিনশট (ঐচ্ছিক)",
  screenshotHelp:
    "PNG, JPEG, WebP বা GIF · সর্বোচ্চ 5 MB। স্ক্রিনশট সংরক্ষণ করা হয় না।",
  chooseImage: "স্ক্রিনশট বাছুন",
  removeImage: "স্ক্রিনশট সরান",
  localAnalysis: "ডিভাইসেই বার্তা যাচাই করুন",
  localOnly: "শুধু স্থানীয় যাচাই",
  localResults: "ডিভাইসে পাওয়া লক্ষণ",
  riskHigh: "উচ্চ সতর্কতা",
  riskMedium: "কিছু সতর্কতার লক্ষণ",
  riskLow: "কম সতর্কতার লক্ষণ পাওয়া গেছে",
  riskInconclusive: "পর্যাপ্ত তথ্য নেই",
  noIndicators: "এই সাধারণ নিয়মে মেলা কোনো লক্ষণ পাওয়া যায়নি।",
  indicators: "সম্ভাব্য লক্ষণ",
  evidenceLabel: "মেলা লেখা",
  resultDisclaimer:
    "এটি স্বয়ংক্রিয় অনুমান, প্রমাণ বা নিশ্চয়তা নয়। পরিষ্কার ফল মানেই বার্তা নিরাপদ নয়।",
  consentLabel:
    "AI ব্যাখ্যার জন্য এই তথ্য ScamShield সার্ভার ও Google Gemini-কে পাঠাতে সম্মতি দিচ্ছি।",
  consentDetails:
    "AI প্রদানকারী পাঠানো লেখা বা ছবি প্রক্রিয়া করতে পারে। পাসওয়ার্ড, OTP, পেমেন্ট বা সংবেদনশীল তথ্য পাঠাবেন না। অ্যাপ অনুরোধ সংরক্ষণ করে না।",
  requestAi: "AI ব্যাখ্যা চান",
  aiLoading: "ব্যাখ্যার অনুরোধ চলছে…",
  aiResults: "AI ব্যাখ্যা",
  aiExplanation: "ব্যাখ্যা",
  nextSteps: "নিরাপদ পরবর্তী পদক্ষেপ",
  aiUnavailable: "এই সার্ভারে AI কনফিগার করা নেই। স্থানীয় ফল পাওয়া যাবে।",
  aiFailed: "AI বিশ্লেষণ সম্পূর্ণ হয়নি। স্থানীয় ফল অপরিবর্তিত আছে।",
  noContent: "আগে বার্তা লিখুন অথবা স্ক্রিনশট বাছুন।",
  chooseOne: "AI অনুরোধে বার্তা অথবা স্ক্রিনশট—একটি বাছুন, দুটো নয়।",
  invalidImage: "PNG, JPEG, WebP অথবা GIF ছবি বাছুন।",
  imageTooLarge: "স্ক্রিনশট 5 MB বা তার কম হতে হবে।",
  shortMessage: "স্থানীয় যাচাইয়ের জন্য অন্তত 8টি অক্ষর লিখুন।",
  aiRiskNote:
    "AI মূল্যায়ন ভুল হতে পারে; এটি প্রেরক, লিংক বা দাবির সত্যতা যাচাই করে না।",
  urgencyIndicator: "তাড়াহুড়োর চাপ",
  sensitiveIndicator: "সংবেদনশীল তথ্য চাওয়া",
  paymentIndicator: "পেমেন্টের অনুরোধ",
  rewardIndicator: "পুরস্কার বা উপহারের দাবি",
  linkIndicator: "লিংক রয়েছে",
  impersonationIndicator: "কর্তৃপক্ষ বা সহায়তা সেজে বার্তা",
  url: "URL ও লিংক যাচাই",
  urlDescription: "গন্তব্যে না গিয়েই লিংকের গঠন পরীক্ষা করুন।",
  urlIntro:
    "URL বা URL-এর মতো লেখা পেস্ট করুন। যাচাই এই ডিভাইসেই হবে; লিংক খোলা বা আনা হবে না।",
  urlInputLabel: "যাচাই করার URL",
  urlPlaceholder: "এখানে URL পেস্ট করুন, যেমন https://example.com/path",
  urlAnalyze: "ডিভাইসেই URL যাচাই করুন",
  urlAssessment: "স্থানীয় URL মূল্যায়ন",
  urlHost: "পার্স করা হোস্টনেম",
  urlEvidence: "প্রমাণ",
  urlExplanation: "কেন এটি চিহ্নিত হয়েছে",
  urlRecommendation: "নিরাপদ পরবর্তী পদক্ষেপ",
  urlNoIndicators:
    "এই নিয়মে মেলা কোনো সতর্কতার লক্ষণ পাওয়া যায়নি। এতে লিংকটি নিরাপদ প্রমাণ হয় না।",
  urlEmpty: "আগে URL বা URL-এর মতো লেখা পেস্ট করুন।",
  urlInvalid: "এই লেখাকে ওয়েব ঠিকানা হিসেবে পার্স করা যায়নি।",
  urlTooLong: "এই লেখা 2,048 অক্ষরের সীমার চেয়ে বড়।",
  urlUnsupported: "এই প্রোটোকল সমর্থিত নয়। দেওয়া তথ্য খোলা হয়নি।",
  urlDisclaimer:
    "এই টুল শুধু আপনার ডিভাইসে URL-এর গঠন পরীক্ষা করে। এটি গন্তব্যে যায় না বা লাইভ সুনাম যাচাই করে না। HTTPS নিরাপত্তার প্রমাণ নয়।",
  urlNoResult: "স্থানীয় যাচাই দেখতে লিংক পেস্ট করুন। সার্ভারে কিছু পাঠানো হয় না।",
  urlRuleUnsupportedScheme: "অসমর্থিত URL প্রোটোকল",
  urlRuleMissingScheme: "URL প্রোটোকল দেওয়া হয়নি",
  urlRuleInsecureHttp: "এনক্রিপশনহীন HTTP",
  urlRuleIpHostname: "হোস্টনেম হিসেবে IP ঠিকানা",
  urlRuleLongUrl: "অস্বাভাবিক দীর্ঘ URL",
  urlRuleManySubdomains: "হোস্টনেমে অনেক অংশ",
  urlRuleDeceptiveSubdomain: "সাবডোমেনে ব্র্যান্ডের নাম",
  urlRuleLookalikeDomain: "মিল-থাকা ডোমেইন হতে পারে",
  urlRuleUnicodeHostname: "হোস্টনেমে নন-ASCII অক্ষর",
  urlRuleEncodedUrl: "এনকোড করা URL বিভাজক",
  urlRuleShortener: "URL ছোট করার পরিষেবা",
  urlRuleSuspiciousQuery: "সংবেদনশীল মনে হওয়া প্যারামিটার",
  urlRuleExternalRedirect: "বাহ্যিক রিডাইরেক্ট প্যারামিটার",
  urlRuleExecutableFile: "চালানো যায় এমন ফাইল ডাউনলোড হতে পারে",
  urlRuleEmbeddedCredentials: "URL-এ লগইন তথ্য",
  urlRuleUnusualHostname: "হোস্টনেমের অস্বাভাবিক ধরন",
  urlRuleSuspiciousPort: "নন-স্ট্যান্ডার্ড ওয়েব পোর্ট",
  urlRuleUnqualifiedHostname: "অসম্পূর্ণ হোস্টনেম",
  urlRuleBackslashSyntax: "URL-এ ব্যাকস্ল্যাশ",
  urlSeverityHigh: "উচ্চ-গুরুত্বের ধরন",
  urlSeverityMedium: "মাঝারি-গুরুত্বের ধরন",
  urlSeverityLow: "কম-গুরুত্বের ধরন",
  qr: "QR কোড স্ক্যানার",
  qrDescription: "স্থানীয়ভাবে QR পড়ুন এবং গন্তব্য পর্যালোচনা করুন।",
  qrIntro:
    "এই ডিভাইসে QR পড়তে একটি ছবি বাছুন। কোনো লিংক খোলা হয় না এবং পেমেন্ট শুরু হয় না।",
  qrUploadLabel: "QR ছবি",
  qrUploadHelp:
    "PNG, JPEG, WebP বা GIF · সর্বোচ্চ 5 MB। ছবি স্থানীয়ভাবে প্রক্রিয়াকৃত হয়, সংরক্ষিত হয় না।",
  qrChooseImage: "QR ছবি বাছুন",
  qrDecoding: "ছবি পড়া হচ্ছে…",
  qrInvalidType: "PNG, JPEG, WebP অথবা GIF ছবি বাছুন।",
  qrTooLarge: "ছবির আকার 5 MB বা তার কম হতে হবে।",
  qrInvalidImage: "ফাইলটিকে ছবি হিসেবে পড়া যায়নি।",
  qrImageDimensions:
    "নিরাপদে প্রক্রিয়া করার জন্য ছবিটি খুব বড় (প্রতি পাশে সর্বোচ্চ 4096 পিক্সেল)।",
  qrDecodeFailed: "QR ডিকোডার ছবিটি পড়তে পারেনি। অন্য ছবি চেষ্টা করুন।",
  qrNoCode: "ছবিতে কোনো QR কোড পাওয়া যায়নি।",
  qrLocalNote:
    "ডিকোড ও URL যাচাই এই ডিভাইসেই হয়। কোনো লিংক খোলা বা আনা হয় না এবং পেমেন্ট শুরু হয় না।",
  qrResultTitle: "QR স্ক্যানের ফল",
  qrNoResult: "QR-এর তথ্য স্থানীয়ভাবে দেখতে একটি ছবি বাছুন।",
  qrMultipleResults: "{count}টি QR কোড পড়া হয়েছে",
  qrDecodedContent: "ডিকোড করা তথ্য",
  qrTypeURL: "ওয়েব ঠিকানা",
  qrTypePayment: "পেমেন্ট URI",
  qrTypeText: "সাধারণ লেখা",
  qrTypeContact: "যোগাযোগের তথ্য",
  qrTypeWifi: "Wi-Fi নেটওয়ার্ক",
  qrTypeUnsupported: "অসমর্থিত কাজ",
  qrDisplayedContent: "তথ্য",
  qrRedactionNote:
    "এই প্রদর্শনে পরিচয়-তথ্য এবং সংবেদনশীল বা অস্বাভাবিক দীর্ঘ URL প্যারামিটার লুকানো হয়।",
  qrPaymentScheme: "পেমেন্টের ধরন",
  qrRecipientAddress: "প্রাপকের ঠিকানা",
  qrRecipientName: "প্রাপকের নাম",
  qrPaymentAmount: "পরিমাণ",
  qrPaymentSafety:
    "প্রাপক যাচাইকৃত নন। পেমেন্টের তথ্য আলাদাভাবে যাচাই করুন; ScamShield কোনো পেমেন্ট অ্যাপ খোলেনি বা পেমেন্ট শুরু করেনি।",
  qrWifiSafety:
    "নেটওয়ার্কের পাসওয়ার্ড ইচ্ছাকৃতভাবে লুকানো হয়েছে। ScamShield এই নেটওয়ার্কে সংযোগ করেনি।",
  qrUnsupportedSafety:
    "এই তথ্য অন্য অ্যাপে কোনো কাজ শুরু করতে পারে। এটি শুধু লেখা হিসেবে দেখানো হয়েছে, খোলা হয়নি।",
  email: "ইমেল ফিশিং বিশ্লেষক",
  emailDescription: "ইমেল ও উপলভ্য হেডারের প্রমাণ পর্যালোচনা করুন।",
  emailIntro:
    "ইমেলের লেখা ও ঐচ্ছিক পেস্ট করা হেডার স্থানীয়ভাবে যাচাই করুন। লিংক বা সংযুক্তি খোলা হয় না।",
  emailSenderLabel: "প্রেরকের ঠিকানা",
  emailSenderPlaceholder: "name@example.com",
  emailSubjectLabel: "ইমেলের বিষয়",
  emailSubjectPlaceholder: "বিষয় লাইন পেস্ট করুন",
  emailBodyLabel: "ইমেলের মূল লেখা",
  emailBodyPlaceholder:
    "বার্তার লেখা পেস্ট করুন। পাসওয়ার্ড, OTP বা পেমেন্টের গোপন তথ্য দেবেন না।",
  emailHeadersOptional: "ঐচ্ছিক: পেস্ট করা ইমেল হেডার দেখুন",
  emailHeadersLabel: "ইমেল হেডার",
  emailHeadersPlaceholder:
    "From, Reply-To, Authentication-Results ও Received-এর মতো হেডার লাইন পেস্ট করুন।",
  emailAnalyze: "স্থানীয়ভাবে ইমেল যাচাই করুন",
  emailLocalNote:
    "লেখা ও হেডার এই ডিভাইসেই থাকে। কোনো লিংক বা সংযুক্তি খোলা, আনা বা আপলোড করা হয় না।",
  emailResultsTitle: "স্থানীয় ইমেল মূল্যায়ন",
  emailNoResult: "স্থানীয় লক্ষণ পর্যালোচনা করতে ইমেলের তথ্য দিন।",
  emailEmpty: "আগে প্রেরক, বিষয়, মূল লেখা অথবা সমর্থিত ইমেল হেডার দিন।",
  emailTooLong: "এক বা একাধিক ক্ষেত্র স্থানীয় যাচাইয়ের সীমার চেয়ে বড়।",
  emailInvalidSender:
    "প্রেরকের ঠিকানাটি সাধারণ ইমেল ফরম্যাটের সঙ্গে মেলে না। অন্য দেওয়া তথ্য তবুও যাচাই হয়েছে।",
  emailSenderDomain: "পার্স করা প্রেরক ডোমেইন",
  emailNoIndicators:
    "স্থানীয় নিয়মে মেলা কোনো সতর্কতার ধরন পাওয়া যায়নি। এতে ইমেল নিরাপদ প্রমাণ হয় না।",
  emailLinksHeading: "URL যাচাই",
  emailNoLinks: "বিষয় বা মূল লেখায় URL-এর মতো কোনো লেখা পাওয়া যায়নি।",
  emailHeadersTitle: "পেস্ট করা হেডার পর্যালোচনা",
  emailHeadersNotProvided: "কোনো ইমেল হেডার দেওয়া হয়নি।",
  emailHeaderWarning:
    "পেস্ট করা হেডার বদলানো বা জাল করা যেতে পারে। মানগুলো দেওয়া লেখা হিসেবেই দেখানো হয়; স্বাধীনভাবে সত্যতা যাচাই হয় না।",
  emailFromHeader: "From হেডার",
  emailReplyToHeader: "Reply-To হেডার",
  emailReturnPathHeader: "Return-Path হেডার",
  emailAuthResultsHeading: "হেডারে জানানো প্রমাণীকরণ ফল",
  emailAuthNotReported:
    "সমর্থিত পেস্ট করা হেডারে SPF, DKIM বা DMARC ফল পাওয়া যায়নি। এটি ব্যর্থ পরীক্ষার অর্থ নয়।",
  emailSPF: "SPF",
  emailDKIM: "DKIM",
  emailDMARC: "DMARC",
  emailSPFExplanation:
    "SPF জানায় কোন সার্ভারগুলোকে ডোমেইন ইমেল পাঠাতে অনুমতি দেয়। অ্যাপ দেওয়া ফল স্বাধীনভাবে যাচাই করে না।",
  emailDKIMExplanation:
    "DKIM ডোমেইন স্বাক্ষরের মাধ্যমে বার্তার পরিবর্তন শনাক্তে সাহায্য করে। অ্যাপ স্বাক্ষর যাচাই করে না।",
  emailDMARCExplanation:
    "DMARC, SPF বা DKIM-এর সঙ্গে ডোমেইন মেলানো ও নীতি প্রয়োগ করে। পেস্ট করা ফল এখানে স্বাধীনভাবে যাচাই হয় না।",
  emailReceivedHeading: "Received হেডার শৃঙ্খল",
  emailReceivedNotReported: "পেস্ট করা হেডারে Received ক্ষেত্র পাওয়া যায়নি।",
  emailReceivedCount: "দেওয়া {count}টি Received ক্ষেত্র দেখুন",
  emailMalformedHeaders: "{count}টি হেডার লাইন পার্স করা যায়নি।",
  emailAuthPass: "পাস (হেডারে জানানো)",
  emailAuthFail: "ব্যর্থ (হেডারে জানানো)",
  emailAuthSoftFail: "সফটফেল (হেডারে জানানো)",
  emailAuthNeutral: "নিরপেক্ষ (হেডারে জানানো)",
  emailAuthNone: "কোনো ফল নেই (হেডারে জানানো)",
  emailAuthTempError: "সাময়িক ত্রুটি (হেডারে জানানো)",
  emailAuthPermError: "স্থায়ী ত্রুটি (হেডারে জানানো)",
  emailThreatIndicator: "হুমকি বা ভয় দেখানোর ভাষা",
  emailSocialEngineeringIndicator: "গোপনীয়তা বা নিরাপত্তা এড়ানোর অনুরোধ",
  emailAttachmentIndicator: "সংযুক্তি-সম্পর্কিত কথা",
  emailLinkIndicator: "সতর্কতার ধরনযুক্ত লিংক",
  emailSenderMismatchIndicator: "প্রেরকের ডোমেইন From হেডার থেকে আলাদা",
  emailReplyToMismatchIndicator: "Reply-To ডোমেইন From হেডার থেকে আলাদা",
  emailAuthenticationFailureIndicator:
    "হেডারে প্রমাণীকরণ ব্যর্থতার কথা জানানো হয়েছে",
  emailHiddenTextIndicator: "লুকানো দিক-নির্দেশক টেক্সট নিয়ন্ত্রণ",
  emailReturnPathMismatchIndicator: "Return-Path ডোমেইন From হেডার থেকে আলাদা",
  emailUnusualLanguageIndicator: "অস্বাভাবিক যতিচিহ্ন বা শব্দের ধরন",
  emailSafetyHeading: "নিরাপদ পরবর্তী পদক্ষেপ",
  emailSafetySteps:
    "এই ইমেলের ভিত্তিতে উত্তর দেবেন না, লিংক বা সংযুক্তি খুলবেন না, গোপন তথ্য দেবেন না বা পেমেন্ট করবেন না। আগে থেকে বিশ্বস্ত যোগাযোগের তথ্য দিয়ে যাচাই করুন।",
  emailAttachmentNote:
    "সংযুক্তির উল্লেখ শুধু লেখার একটি লক্ষণ; কোনো সংযুক্তি পাওয়া বা পরীক্ষা করা হয়নি।",
  emailDisclaimer:
    "এই স্থানীয় নিয়ম জালিয়াতি ধরতে ব্যর্থ হতে পারে বা বৈধ ইমেলকে চিহ্নিত করতে পারে। এটি প্রেরক বা পেস্ট করা হেডারকে প্রমাণীকরণ করে না এবং নিরাপত্তার নিশ্চয়তা দেয় না।",
  phone: "ফোন ও UPI নিরাপত্তা",
  phoneDescription: "পরিচয়ের ফরম্যাট যাচাই ও নিরাপদ পদ্ধতি জানুন।",
  phoneIntro:
    "ফোন নম্বর ও UPI ID-এর সাধারণ ফরম্যাট এবং ঐচ্ছিক বার্তার প্রসঙ্গ দেখুন। মালিকানা বা সুনাম যাচাই হয় না।",
  phoneInputLabel: "ফোন নম্বর",
  phoneInputPlaceholder: "আন্তর্জাতিক ফরম্যাট, যেমন +14155552671",
  upiInputLabel: "UPI ID",
  upiInputPlaceholder: "যেমন name@provider",
  contextInputLabel: "ঐচ্ছিক বার্তা বা প্রসঙ্গ",
  phoneContextHelp:
    "শুধু আশেপাশের কথাগুলো দিন। আসল OTP, UPI PIN, পাসওয়ার্ড বা কার্ডের তথ্য দেবেন না।",
  contextPlaceholder:
    "চাপ সৃষ্টি বা গোপন তথ্য চাওয়ার সাধারণ লক্ষণ দেখতে সন্দেহজনক লেখা পেস্ট করুন।",
  phoneAnalyze: "স্থানীয়ভাবে ফরম্যাট যাচাই করুন",
  phoneLocalNote:
    "সব যাচাই এই ডিভাইসেই হয়। ফোন নম্বর ও UPI ID পাঠানো বা সংরক্ষণ করা হয় না।",
  phoneResultsTitle: "স্থানীয় পরিচয়-তথ্য পর্যালোচনা",
  phoneNoResult: "সাধারণ ফরম্যাট দেখতে ফোন নম্বর বা UPI ID দিন।",
  phoneEmpty: "আগে ফোন নম্বর বা UPI ID দিন।",
  phoneTooLong: "এক বা একাধিক ক্ষেত্র স্থানীয় যাচাইয়ের সীমার চেয়ে বড়।",
  phoneFormatHeading: "ফোন নম্বরের ফরম্যাট",
  phoneFormatConsistent:
    "অক্ষর ও দৈর্ঘ্য সাধারণ আন্তর্জাতিক ফরম্যাটের সঙ্গে মেলে। এতে দেশ, নম্বর সক্রিয় কি না বা কে ব্যবহার করেন তা নিশ্চিত হয় না।",
  phoneCountryCodeMissing:
    "দেশের কলিং কোড দরকার। + ও দেশের কোড যোগ করুন; ScamShield দেশ অনুমান করে না।",
  phoneFormatInvalid:
    "এটি সাধারণ আন্তর্জাতিক নম্বরের ফরম্যাটের সঙ্গে মেলে না। ফরম্যাট ভিন্ন হতে পারে; এতে নম্বর যাচাই হয় না।",
  upiFormatHeading: "UPI ID-এর ফরম্যাট",
  upiFormatConsistent:
    "এটি সাধারণ UPI ID কাঠামোর মতো। প্রদানকারীর নিয়ম, অ্যাকাউন্টের অস্তিত্ব, মালিকানা বা প্রাপকের নিরাপত্তা যাচাই হয় না।",
  upiFormatInvalid:
    "এটি সাধারণ UPI ID কাঠামোর সঙ্গে মেলে না। প্রদানকারীভেদে ফরম্যাট ভিন্ন হতে পারে।",
  phoneContextFindings: "বার্তার প্রসঙ্গের লক্ষণ",
  phoneNoContextFindings:
    "ঐচ্ছিক প্রসঙ্গে চাপ, পেমেন্ট বা গোপন তথ্য চাওয়ার মেলা কোনো ধরন পাওয়া যায়নি।",
  phoneSafetySteps: "নিরাপদ যাচাই",
  phoneSafetyStepsDescription:
    "প্রতিষ্ঠানের অফিসিয়াল নম্বর নিজে খুঁজে নিয়ে কল করুন। OTP বা UPI PIN কখনো দেবেন না। নিজের বিশ্বস্ত পেমেন্ট অ্যাপে প্রাপক ও পরিমাণ যাচাই করে শুধু নিজের শুরু করা পেমেন্ট অনুমোদন করুন।",
  phoneReportOptions: "জালিয়াতির সন্দেহ হলে",
  phoneReportOptionsDescription:
    "ব্যাংক বা পেমেন্ট প্রদানকারীর অফিসিয়াল অ্যাপ অথবা স্বাধীনভাবে যাচাই করা যোগাযোগের মাধ্যমে কথা বলুন। প্রযোজ্য হলে সরকারি জাতীয় সাইবার অপরাধ রিপোর্টিং পরিষেবা বা স্থানীয় কর্তৃপক্ষকে জানান।",
  phoneIdentityDisclaimer:
    "ফরম্যাট মিলে গেলেও পরিচয়, মালিকানা, সুনাম, অ্যাকাউন্টের অস্তিত্ব বা অনুরোধের বৈধতা প্রমাণ হয় না। ঝুঁকি শুধু ঐচ্ছিক বার্তার প্রসঙ্গের লক্ষণ থেকে নির্ধারিত।",
  checkup: "সাইবার নিরাপত্তা যাচাই",
  checkupDescription: "অ্যাকাউন্ট ও ডিভাইসের দৈনন্দিন নিরাপত্তার অভ্যাস দেখুন।",
  emergency: "জালিয়াতিতে করণীয়",
  emergencyDescription: "সন্দেহজনক ঘটনার পর অগ্রাধিকারমূলক পদক্ষেপ জানুন।",
  lab: "সাইবার সচেতনতা ল্যাব",
  labDescription: "কাল্পনিক উদাহরণ ও ছোট কুইজের মাধ্যমে শিখুন।",
  history: "বিশ্লেষণের ইতিহাস",
  historyDescription: "এই ডিভাইসে সংরক্ষিত সারাংশ দেখুন বা মুছুন।",
  safety: "নিরাপত্তা কেন্দ্র",
  safetyDescription: "সাধারণ অনলাইন জালিয়াতি সম্পর্কে নির্দেশনা দেখুন।",
  about: "পরিচিতি ও সীমাবদ্ধতা",
  aboutDescription: "ScamShield কী যাচাই করতে পারে ও পারে না তা জানুন।",
  phaseLabel: "পর্যায় ৭–৯ · ব্যক্তিগত নিরাপত্তা",
  checkupEyebrow: "ব্যক্তিগত স্ব-মূল্যায়ন",
  checkupIntro:
    "দৈনন্দিন নিরাপত্তার অভ্যাস নিয়ে ১১টি প্রশ্নের উত্তর দিন। উত্তর এই পাতাতেই থাকবে, সংরক্ষিত হবে না।",
  checkupScore: "সাইবার নিরাপত্তার স্কোর",
  checkupNotApplicable: "প্রযোজ্য নয়",
  checkupProgress: "মূল্যায়নের অগ্রগতি",
  checkupAnswered: "{total}টির মধ্যে {answered}টি প্রশ্নের উত্তর",
  checkupScoring:
    "স্কোর: হ্যাঁ = ২, নিশ্চিত নই = ১, না = ০। প্রযোজ্য নয় বাদ দেওয়া হয়।",
  checkupGroupAccounts: "অ্যাকাউন্ট ও পুনরুদ্ধার",
  checkupGroupDevices: "ডিভাইস ও তথ্য",
  checkupGroupHabits: "নিরাপদ অনলাইন অভ্যাস",
  checkupQuestionPasswords:
    "গুরুত্বপূর্ণ অ্যাকাউন্টে কি দীর্ঘ ও আলাদা পাসওয়ার্ড ব্যবহার করেন?",
  checkupQuestionReuse: "বিভিন্ন অ্যাকাউন্টে একই পাসওয়ার্ড ব্যবহার এড়িয়ে চলেন?",
  checkupQuestionMFA: "গুরুত্বপূর্ণ অ্যাকাউন্টে কি বহু-ধাপ যাচাইকরণ চালু করেন?",
  checkupQuestionRecovery: "অ্যাকাউন্ট পুনরুদ্ধারের তথ্য কি হালনাগাদ ও সুরক্ষিত?",
  checkupQuestionUpdates: "অপারেটিং সিস্টেম ও অ্যাপের নিরাপত্তা আপডেট ইনস্টল করেন?",
  checkupQuestionLock: "ডিভাইসে কি নিরাপদ স্ক্রিন লক ব্যবহার করেন?",
  checkupQuestionBackup: "গুরুত্বপূর্ণ ফাইলের কি আলাদা ব্যাকআপ আছে?",
  checkupQuestionPermissions:
    "অ্যাপের অনুমতি পর্যালোচনা করে অপ্রয়োজনীয় অনুমতি সরান?",
  checkupQuestionPhishing: "জরুরি অনুরোধে কাজ করার আগে কি স্বাধীনভাবে যাচাই করেন?",
  checkupQuestionBrowser: "গোপন তথ্য দেওয়ার আগে ওয়েবসাইটের ঠিকানা পরীক্ষা করেন?",
  checkupQuestionWifi: "অবিশ্বস্ত পাবলিক Wi-Fi-তে সংবেদনশীল কাজ এড়িয়ে চলেন?",
  checkupAnswerYes: "হ্যাঁ",
  checkupAnswerNo: "না",
  checkupAnswerUnsure: "নিশ্চিত নই",
  checkupAnswerNa: "প্রযোজ্য নয়",
  checkupActionPasswords:
    "দীর্ঘ ও আলাদা পাসওয়ার্ড ব্যবহার করুন; বিশ্বস্ত পাসওয়ার্ড ম্যানেজার বিবেচনা করুন।",
  checkupActionReuse: "পুনর্ব্যবহৃত পাসওয়ার্ড বদলান, আগে ইমেল ও আর্থিক অ্যাকাউন্টের।",
  checkupActionMFA: "যেখানে পাওয়া যায়, গুরুত্বপূর্ণ অ্যাকাউন্টে MFA চালু করুন।",
  checkupActionRecovery: "অফিসিয়াল সেটিংসে পুনরুদ্ধারের তথ্য পর্যালোচনা করুন।",
  checkupActionUpdates: "স্বয়ংক্রিয় নিরাপত্তা আপডেট চালু করুন বা নিয়মিত পরীক্ষা করুন।",
  checkupActionLock: "শক্তিশালী স্ক্রিন লক ও অল্প সময়ের অটো-লক সেট করুন।",
  checkupActionBackup: "গুরুত্বপূর্ণ ফাইলের আলাদা ও পরীক্ষিত ব্যাকআপ রাখুন।",
  checkupActionPermissions: "ডিভাইস সেটিংসে অপ্রয়োজনীয় অ্যাপের অনুমতি সরান।",
  checkupActionPhishing: "নিজে খুঁজে পাওয়া যোগাযোগের মাধ্যমে অনুরোধ যাচাই করুন।",
  checkupActionBrowser: "সাইন ইন করার আগে সম্পূর্ণ ডোমেইন পরীক্ষা করুন।",
  checkupActionWifi: "ব্যাংকিংয়ের জন্য বিশ্বস্ত নেটওয়ার্ক ব্যবহার করুন।",
  checkupReset: "উত্তর মুছুন",
  checkupResults: "স্ব-মূল্যায়নের ফল",
  checkupAllNotApplicable: "কোনো প্রযোজ্য উত্তর স্কোর করা হয়নি।",
  checkupStrengths: "আপনার ভালো অভ্যাস",
  checkupWeakAreas: "যে অভ্যাস উন্নত করা দরকার",
  checkupPriorityActions: "প্রস্তাবিত অগ্রাধিকারমূলক পদক্ষেপ",
  checkupAllStrong:
    "সব প্রযোজ্য অভ্যাস চালু আছে বলেছেন। সময়ে সময়ে আবার পর্যালোচনা করুন।",
  checkupDisclaimer:
    "এই শিক্ষামূলক স্কোর শুধু আপনার উত্তরের ভিত্তিতে। এটি পেশাদার নিরাপত্তা নিরীক্ষা বা নিরাপত্তার প্রমাণ নয়।",
  emergencyEyebrow: "শুধু নির্দেশনা — আপনার হয়ে কোনো কাজ করা হয় না",
  emergencyIntro:
    "ঘটনা বেছে অগ্রাধিকারমূলক তালিকা দেখুন। ScamShield অ্যাকাউন্ট বন্ধ, রিপোর্ট জমা বা পেমেন্ট ফেরত দিতে পারে না।",
  emergencyClicked: "সন্দেহজনক লিংকে ক্লিক করেছি",
  emergencyClickedDescription:
    "শুধু ক্লিক করলেই ডিভাইস বা অ্যাকাউন্ট আক্রান্ত হয়েছে প্রমাণ হয় না।",
  emergencyOTP: "OTP বা যাচাইকরণ কোড শেয়ার করেছি",
  emergencyOTPDescription: "কোড দেওয়া অ্যাকাউন্ট বা পরিষেবা সুরক্ষিত করুন।",
  emergencyPassword: "পাসওয়ার্ড শেয়ার করেছি",
  emergencyPasswordDescription:
    "প্রভাবিত অ্যাকাউন্ট ও একই পাসওয়ার্ড ব্যবহার করা অ্যাকাউন্ট সুরক্ষিত করুন।",
  emergencyBanking: "ব্যাংক বা কার্ডের তথ্য দিয়েছি",
  emergencyBankingDescription:
    "অফিসিয়াল অ্যাপ বা যাচাই করা নম্বরে ব্যাংকের সঙ্গে যোগাযোগ করুন।",
  emergencyUPI: "UPI-তে টাকা পাঠিয়েছি বা জালিয়াতির সন্দেহ",
  emergencyUPIDescription: "অননুমোদিত বা বিতর্কিত পেমেন্ট দ্রুত জানান।",
  emergencyAPK: "সন্দেহজনক APK ইনস্টল করেছি",
  emergencyAPKDescription:
    "ডিভাইস পরীক্ষা না হওয়া পর্যন্ত সংবেদনশীল কাজ এড়িয়ে চলুন।",
  emergencyRemote: "রিমোট-অ্যাক্সেস অ্যাপ ইনস্টল করেছি",
  emergencyRemoteDescription:
    "অপ্রত্যাশিত অ্যাক্সেস বন্ধ করে বিশ্বস্ত ডিভাইস থেকে অ্যাকাউন্ট সুরক্ষিত করুন।",
  emergencyQR: "সন্দেহজনক QR কোড স্ক্যান করেছি",
  emergencyQRDescription: "স্ক্যান করলেই পেমেন্ট বা অ্যাকাউন্ট আক্রান্ত হয় না।",
  emergencyIdentity: "পরিচয় চুরির সন্দেহ হচ্ছে",
  emergencyIdentityDescription: "অ্যাকাউন্ট সুরক্ষিত করুন এবং ঘটনাগুলোর রেকর্ড রাখুন।",
  emergencyOther: "অন্য কিছু ঘটেছে",
  emergencyOtherDescription:
    "অ্যাকাউন্টের নিরাপত্তা দিয়ে শুরু করুন এবং প্রমাণ সংরক্ষণ করুন।",
  emergencyChecklist: "অগ্রাধিকারমূলক পদক্ষেপের তালিকা",
  emergencyFollowupIntro:
    "লিংকে যাওয়ার পরে নিচের কিছু করেছেন? প্রতিটির উত্তর দিন।",
  emergencyFollowupCredentials: "লগইন, ব্যাংক বা কার্ডের তথ্য দিয়েছেন?",
  emergencyFollowupDownload: "ফাইল বা অ্যাপ ডাউনলোড/ইনস্টল করেছেন?",
  emergencyFollowupPermission: "অ্যাক্সেস বা ডিভাইসের অনুমতি দিয়েছেন?",
  emergencyFollowupOTP: "OTP দিয়েছেন বা পেমেন্ট অনুমোদন করেছেন?",
  emergencyClickedAlone:
    "শুধু পেজ খুলে কোনো তথ্য বা অ্যাক্সেস না দিলে তা আক্রান্ত হওয়ার প্রমাণ নয়। পেজ বন্ধ করে অ্যাকাউন্ট পর্যবেক্ষণ করুন।",
  emergencyActionsDone: "{total}টির মধ্যে {done}টি পদক্ষেপ সম্পন্ন চিহ্নিত",
  emergencyReporting: "রিপোর্ট ও প্রমাণ",
  emergencyReportGuidance:
    "ভারতে আর্থিক সাইবার জালিয়াতির ক্ষেত্রে দ্রুত ব্যাংকের সঙ্গে যোগাযোগ করুন এবং সরকারি রিপোর্টিং চ্যানেল ব্যবহার করুন। রিপোর্টে টাকা ফেরতের নিশ্চয়তা নেই।",
  emergencyCall1930:
    "ভারতে আর্থিক সাইবার জালিয়াতির ক্ষেত্রে হেল্পলাইন ১৯৩০-এ কল করুন",
  emergencyOfficialPortal: "ভারত সরকারের অফিসিয়াল সাইবার অপরাধ পোর্টাল",
  emergencyLimitations:
    "এটি শুধু নির্দেশনা। ScamShield ব্যাংকে যোগাযোগ, অ্যাকাউন্ট বন্ধ, রিপোর্ট জমা বা পেমেন্ট ফেরত দেয়নি।",
  emergencyRecoveryScam:
    "টাকা ফেরতের প্রতিশ্রুতি দিয়ে আগাম ফি, OTP, PIN বা রিমোট অ্যাক্সেস চাওয়া ব্যক্তিদের এড়িয়ে চলুন।",
  labEyebrow: "কাল্পনিক উদাহরণে শিখুন",
  labIntro: "ছোট পাঠ পড়ুন ও পরিস্থিতিভিত্তিক প্রশ্নের উত্তর দিন। উদাহরণগুলো কাল্পনিক।",
  labProgress: "শেখার অগ্রগতি",
  labProgressCount: "{total}টির মধ্যে {completed}টি বিষয় সম্পন্ন",
  labResetProgress: "অগ্রগতি মুছুন",
  labStorageError: "এই ব্রাউজারে শেখার অগ্রগতি পড়া বা সংরক্ষণ করা যায়নি।",
  labTopics: "শেখার বিষয়",
  labCompleted: "সম্পন্ন",
  labLearningModule: "শেখার পাঠ",
  labFictionalScenario: "কাল্পনিক উদাহরণ",
  labScenarioTemplate:
    "কাল্পনিক {topic} পরিস্থিতিতে একটি বার্তা দ্রুত কাজ করতে বা অ্যাকাউন্ট/পেমেন্টের তথ্য দিতে চাপ দেয়।",
  labFictionDisclaimer:
    "এই উদাহরণ কাল্পনিক; বাস্তব ব্যক্তি, কোম্পানি বা রিপোর্টের উপর ভিত্তি করে নয়।",
  labQuizQuestion:
    "অ্যাকাউন্ট, কোড, পেমেন্ট বা অ্যাপ নিয়ে অপ্রত্যাশিত অনুরোধ এলে নিরাপদ পদক্ষেপ কী?",
  labQuizChoiceVerify: "থামুন এবং নিজে খুঁজে পাওয়া অফিসিয়াল উৎসে যাচাই করুন।",
  labQuizChoiceFollow: "সঙ্গে সঙ্গে বার্তার নির্দেশ মানুন।",
  labQuizChoiceShare: "সমস্যা মেটাতে কোড বা পরিচয়-তথ্য দিন।",
  labCheckAnswer: "উত্তর যাচাই করুন",
  labCorrect:
    "ঠিক। থামুন ও স্বাধীনভাবে যাচাই করুন; অপ্রত্যাশিত লিংক বা নিরাপত্তা কোড শেয়ার করবেন না।",
  labIncorrect: "ঠিক নয়। নিজে খুঁজে পাওয়া অফিসিয়াল যোগাযোগে যাচাই করুন।",
  labTopicPhishing: "ফিশিং",
  labTopicSmishing: "এসএমএস ফিশিং",
  labTopicVishing: "ভয়েস ফিশিং",
  labTopicQR: "QR ফিশিং",
  labTopicUPI: "UPI জালিয়াতি",
  labTopicKYC: "ভুয়া KYC",
  labTopicLottery: "লটারি জালিয়াতি",
  labTopicInvestment: "বিনিয়োগ জালিয়াতি",
  labTopicSocialEngineering: "সোশ্যাল ইঞ্জিনিয়ারিং",
  labTopicIdentityTheft: "পরিচয় চুরি",
  labTopicPasswords: "পাসওয়ার্ড নিরাপত্তা",
  labTopicMFA: "বহু-ধাপ যাচাইকরণ",
  labTopicSafeBrowsing: "নিরাপদ ব্রাউজিং",
  labTopicRemoteAccess: "রিমোট-অ্যাক্সেস জালিয়াতি",
  historyLocal: "ঐচ্ছিক স্থানীয় রেকর্ড",
  historyIntro:
    "এই ব্রাউজারে আপনার সংরক্ষিত বিশ্লেষণের সারাংশ দেখুন। আসল বার্তা বা তথ্য রাখা হয় না।",
  historyPrivacy:
    "ইতিহাস এই ডিভাইসের ব্রাউজারেই থাকে, ক্লাউডে সিঙ্ক হয় না। এতে টুল, মূল্যায়নের ধরন ও মেলা সূচকের ধরন থাকে—প্রমাণ বা জমা দেওয়া বিষয়বস্তু নয়।",
  historySave: "এই ডিভাইসে সারাংশ সংরক্ষণ",
  historySaved: "সংরক্ষিত",
  historySavedNote:
    "শুধু টুল, মূল্যায়নের ধরন, মেলা সূচকের ধরন, সময় ও অভ্যন্তরীণ রেকর্ড ID সংরক্ষিত হয়েছে।",
  historyStorageError: "ব্রাউজার স্টোরেজ নেই অথবা ইতিহাসে ভুল তথ্য আছে।",
  historyExport: "নির্বাচিত রপ্তানি",
  historyClearAll: "সব ইতিহাস মুছুন",
  historyClearCorrupt: "সংরক্ষিত ইতিহাস মুছুন",
  historyEmptyTitle: "কোনো সংরক্ষিত সারাংশ নেই",
  historyEmpty: "বিশ্লেষণের পরে “এই ডিভাইসে সারাংশ সংরক্ষণ” বেছে নিন।",
  historyRecords: "সংরক্ষিত বিশ্লেষণ সারাংশ",
  historySelect: "নির্বাচন",
  historyRecordDetail:
    "সংরক্ষিত সূচকের ধরন:",
  historyNoFindings: "কোনো সূচকের ধরন নথিবদ্ধ হয়নি।",
  historyHideDetails: "বিবরণ লুকান",
  historyDetails: "বিবরণ",
  historyDelete: "মুছুন",
  historyReviewed: "পর্যালোচিত",
  safetyEyebrow: "সাধারণ ঝুঁকির ব্যবহারিক প্রতিকার",
  safetyIntro:
    "অপ্রত্যাশিত লিংক এড়ান। OTP দেবেন না বা অপরিচিতকে ডিভাইস অ্যাক্সেস দেবেন না।",
  safetyBankTitle: "ব্যাংকিং জালিয়াতি",
  safetyUPITitle: "UPI পেমেন্ট অনুরোধ",
  safetyKYCTitle: "ভুয়া KYC বার্তা",
  safetyLotteryTitle: "লটারি ও পুরস্কার জালিয়াতি",
  safetyJobTitle: "ভুয়া চাকরির প্রস্তাব",
  safetyInvestmentTitle: "বিনিয়োগ জালিয়াতি",
  safetyQRTitle: "QR কোড জালিয়াতি",
  safetyPhishingTitle: "ফিশিং ও মেসেজিং জালিয়াতি",
  safetyRemoteTitle: "রিমোট-অ্যাক্সেস জালিয়াতি",
  safetyIdentityTitle: "পরিচয় চুরি",
  safetyReportingTitle: "ভারতে সাইবার অপরাধ রিপোর্ট",
  safetyReportingText:
    "আর্থিক সাইবার জালিয়াতিতে দ্রুত ব্যাংকে জানান। ১৯৩০ হেল্পলাইন বা ভারত সরকারের অফিসিয়াল পোর্টাল ব্যবহার করুন। টাকা ফেরতের নিশ্চয়তা নেই।",
  safetyOfficialPortal: "অফিসিয়াল cybercrime.gov.in খুলুন",
  safetyOfficialNote: "বাহ্যিক সরকারি পোর্টাল। ScamShield রিপোর্ট জমা দেয় না।",
  aboutEyebrow: "পরিধি, গোপনীয়তা ও সীমাবদ্ধতা",
  aboutIntro:
    "ScamShield সচেতনতা ও শিক্ষার প্রকল্প; এটি নিরাপত্তা পণ্য বা যাচাইকৃত হুমকি-তথ্য পরিষেবা নয়।",
  aboutPurposeHeading: "উদ্দেশ্য",
  aboutToolsHeading: "টুলগুলো কীভাবে কাজ করে",
  aboutAIHeading: "ঐচ্ছিক AI",
  aboutPrivacyHeading: "গোপনীয়তা ও ইতিহাস",
  aboutLimitsHeading: "যা যাচাই করা হয় না",
  aboutReportingHeading: "রিপোর্ট ও যোগাযোগ",
  aboutDisclaimer:
    "অফিসিয়াল উৎস ও নিজের বিচার ব্যবহার করুন। কম ঝুঁকি বা পরিষ্কার ফল নিরাপত্তার নিশ্চয়তা নয়।",
  moduleStatus: "এই মডিউলটি পরিকল্পিত; এখনো উপলভ্য নয়।",
  moduleLoading: "স্থানীয় যাচাইয়ের সরঞ্জাম লোড হচ্ছে…",
  notFound: "এই পৃষ্ঠাটি নেই।",
  backToDashboard: "ড্যাশবোর্ডে ফিরুন",
  privacy: "গোপনীয়তা-প্রথম ভিত্তি",
  localData:
    "বিশ্লেষণ স্থানীয়ভাবে হয়। সম্মতির পরে AI ঐচ্ছিক; আপনার পছন্দেই ইতিহাসের সারাংশ সংরক্ষিত হয়।",
  noMetrics: "কোনো কাল্পনিক কার্যকলাপ বা হুমকির পরিসংখ্যান নেই",
  noticeTitle: "স্পষ্ট সীমা, ব্যাখ্যাযোগ্য মূল্যায়ন",
  noticeDescription:
    "ScamShield সচেতনতার জন্য—অ্যান্টিভাইরাস বা যাচাইকৃত হুমকি-তথ্য নয়। মূল্যায়নে ব্যাখ্যা থাকবে, তবুও ভুল হতে পারে।",
};

const dictionaries: Record<Language, Translation> = {
  en: english,
  hi: hindi,
  bn: bengali,
};

export function translate(language: Language, key: TranslationKey): string {
  return dictionaries[language][key] ?? english[key];
}

export type { TranslationKey };
