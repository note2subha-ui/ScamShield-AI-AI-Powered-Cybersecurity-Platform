# ScamShield AI

**Think Before You Click.** A privacy-conscious digital-safety application built incrementally from the ScamShield AI project specification.

## Available modules

The dashboard and all analysis and personal-safety modules are available: Message Analyzer, URL Analyzer, QR Scanner, Email Analyzer, Phone & UPI Safety, Cyber Safety Checkup, Fraud Response Assistant, Cyber Awareness Lab, Analysis History, Safety Centre, and About & Limitations. Deterministic message, URL, QR, email, header, phone-format, UPI-syntax, and optional context checks run locally. A Gemini explanation remains limited to message/screenshot analysis after explicit consent. Submitted URLs and email links are never fetched or opened; email attachments are never opened. QR image uploads accept PNG, JPEG, WebP, or GIF up to 5 MB and are processed in memory.

The checkup and emergency guidance do not transmit or persist answers. Lab completion progress is stored in this browser only. Analysis History is opt-in per result, stores only the timestamp, tool name, assessment category, and matching indicator categories, and is capped at 100 records; original text, links, headers, identifiers, QR contents, evidence excerpts, and screenshots are not saved. History is neither synchronized nor uploaded.

The previous standalone HTML prototype is preserved in [`prototype/`](./prototype/).

## Architecture

```text
client/                 React + TypeScript + Vite + Tailwind
  src/
    App.tsx             Application shell, dashboard, module routes
    MessageAnalyzer.tsx Local checks, consent, screenshot, and AI results
    URLAnalyzer.tsx     Local-only URL form and deterministic findings
    QRScanner.tsx       Local QR upload, content classification, and results
    qr-decoder.ts       Browser QR decoding with jsQR fallback
    EmailAnalyzer.tsx   Local email, link, and pasted-header analysis
    PhoneUPIChecker.tsx Local phone-format and UPI-syntax review
    CyberSafetyCheckup.tsx
                        Local cyber-hygiene self-assessment
    FraudResponseAssistant.tsx
                        Scenario-based incident response checklists
    CyberAwarenessLab.tsx
                        Fictional, quiz-based security lessons
    AnalysisHistory.tsx Opt-in, local-only minimal analysis summaries
    SafetyCentre.tsx    Practical guidance and official reporting links
    AboutLimitations.tsx Product scope, privacy, and limitations
    history-store.ts    Bounded localStorage summaries with validation
    i18n.ts             Central English, Hindi, and Bengali labels
    styles.css          Shared design tokens and responsive components
server/                 Node.js + TypeScript + Express REST API
  src/
    app.ts              Secure middleware, analysis and screenshot routes
    ai-analysis.ts      Server-only Gemini client and structured output validation
    config.ts           Zod-validated environment configuration
    index.ts            API process entry point
shared/                 Shared risk scoring, message, URL, QR, email, and identifier rules
```

The frontend, API, and shared rules are npm workspaces. Vite proxies `/api` to the local API during development. The server never fetches submitted links.

## Requirements

- Node.js 22 or later
- npm 10 or later

## Setup and development

1. Copy `.env.example` to `.env` if you need to change the API settings. Add a Gemini API key to enable optional AI explanations; the key is read only by the server.
2. Install dependencies: `npm install`
3. Start the frontend and API: `npm run dev`
4. Open the Vite URL shown in the terminal (normally `http://127.0.0.1:5173`).

Local message and URL checks work without credentials or network access. Without `GEMINI_API_KEY`, AI requests return an explicit unavailable status; the app does not generate a substitute AI assessment. `GEMINI_MODEL` and `GEMINI_TIMEOUT_MS` can be adjusted server-side.

### URL analysis behavior

- Parsing is local using the standard URL parser. The app does not resolve DNS, fetch, preview, or navigate to submitted links.
- Malformed, blank, or over-2,048-character input is inconclusive. Inputs without a scheme are parsed with HTTPS only as a parsing default and receive a separate “scheme omitted” indicator.
- Rules flag observable patterns such as HTTP, numeric hosts, long URLs (over 200 characters), five or more hostname labels, non-ASCII hostnames, encoded delimiters, known shorteners, redirect parameters, embedded credentials, unusual ports, and executable file extensions.
- Brand/subdomain checks use a small, non-exhaustive brand and public-suffix heuristic. They can miss suspicious links and can produce false positives; they are not affiliation or reputation checks.
- Risk scoring is deterministic: any high-severity indicator yields High; any medium-severity indicator or two or more low-severity indicators yields Medium; otherwise a parsed URL is Low. Invalid or insufficient input is Inconclusive.
- HTTPS is not a safety verdict. Results are heuristic guidance, not proof that a URL is malicious or safe.

### QR scanner behavior

- The scanner accepts PNG, JPEG, WebP, and GIF files up to 5 MB and limits decoded image dimensions to 4,096 pixels per side and 16 megapixels.
- QR decoding runs in the browser. The native `BarcodeDetector` is used when available; the local `jsQR` decoder is the fallback and may return only one code per image.
- Web-address payloads reuse the shared URL analyzer. Credentials, sensitive query values, and unusually long URL parameters are hidden in the displayed address.
- Wi-Fi QR details omit the password. Payment QR details show available recipient and amount fields with an explicit unverified-recipient warning.
- Other QR payloads are rendered as text only. No links or app actions are opened, no payment is initiated, and no QR content is sent to the server.

### Email analyzer behavior

- Subject, sender address, body, and optional pasted headers are analyzed locally. Email URLs reuse the shared URL analyzer; link results do not retain or display the original URL. Links and attachments are not opened or fetched.
- Supported pasted header fields include `From`, `Reply-To`, `Return-Path`, `Authentication-Results`, `Received-SPF`, and `Received`. Folded fields are parsed; unsupported or malformed lines are not treated as authentication evidence. Sender, Reply-To, and Return-Path domain differences are presented as heuristic inconsistencies, not proof of fraud.
- SPF, DKIM, and DMARC results are shown only when explicit supported values appear in the pasted headers. Pasted headers can be forged, so the app does not independently verify authentication or sender identity. Missing results are not treated as a failed test.
- Email indicators are deterministic heuristics. A clean or low-concern result does not prove that an email is safe.

### Phone and UPI checker behavior

- Phone numbers are checked for a basic international format and an explicit country-code prefix. UPI IDs are checked against a conservative syntax pattern. Neither check confirms that an identifier exists, is active, belongs to a person, or has a trustworthy reputation.
- Optional message context reuses the local message indicators. Phone numbers and UPI IDs are not included in analysis results, uploaded, logged, or saved.
- Guidance recommends independently verifying callers and payment recipients and reporting suspected fraud through official bank/payment-provider and local cybercrime channels. The app does not initiate payments or connect to a reputation service.

### Cyber Safety Checkup

- The 11-question self-assessment runs in the browser and does not ask for passwords, OTPs, PINs, or financial information.
- Scoring is transparent: Yes = 2, Not sure = 1, No = 0; Not applicable is excluded. The score is calculated only after every question is answered and is not a professional audit or proof of security.
- Responses are held in page memory and are not saved.

### Fraud Response Assistant

- Scenario-specific checklists cover link clicks, exposed OTPs/passwords/banking details, UPI fraud, suspicious APKs, remote access, QR codes, identity theft, and other incidents.
- Users can mark steps complete. For link clicks, follow-up questions distinguish a click from credential entry, downloads, granted permissions, or shared codes.
- Financial guidance links only to the official Indian cybercrime portal (`https://www.cybercrime.gov.in`) and provides helpline 1930 where relevant. These links do not file a report or contact a bank. The app cannot block accounts or reverse transactions; recovery is never promised.

### Cyber Awareness Lab and Safety Centre

- The lab contains 14 short topics, fictional scenarios, a safety-focused quiz, and browser-local completion progress. No real people, companies, or credentials appear in examples.
- The Safety Centre provides general banking, UPI, fake KYC, lottery, job, investment, QR, phishing, remote-access, and identity-theft guidance. The only external reporting link is labeled as the official Indian cybercrime portal and opens in a separate tab.

### Analysis History

- A summary is saved only when the user explicitly selects **Save summary on this device** after an analysis.
- Records contain only the module, risk/review category, timestamp, an internal record ID, and matching indicator categories. They never include submitted text, full URLs, email headers, phone/UPI identifiers, QR contents, evidence excerpts, or screenshots.
- History is local to the current browser, limited to 100 records, and can be individually deleted, cleared, or exported as selected metadata (without internal IDs). Browser storage errors are surfaced in the UI.

## Validation

- `npm test` — shared, client, and server tests
- `npm run typecheck` — strict TypeScript checks
- `npm run build` — production builds

## Security and known limitations

- API headers use Helmet; browser origins are restricted to `CLIENT_ORIGIN`.
- JSON request bodies are size-limited, and API routes are rate-limited.
- API errors do not return stack traces or request content.
- Local message and URL rules look for common patterns; they do not prove content is fraudulent or safe.
- Email header results are parsed from user-supplied text and can be forged; no SPF, DKIM, DMARC, sender, phone-number, or UPI-recipient verification is performed by this app.
- AI processing sends submitted text or screenshot to Google Gemini only after consent. Do not send passwords, one-time codes, payment details, or other sensitive information.
- Screenshot bytes are limited to 5 MB, checked against their declared type and file signature, held in memory only, and not logged or stored by the app.
- The AI response is schema-validated but may still be inaccurate. It does not verify senders, links, claims, or current threat intelligence.
- Local storage can be disabled or cleared by the browser; this can prevent history/progress storage or remove previously saved information.
- Local development defaults bind the API and Vite to loopback interfaces.
