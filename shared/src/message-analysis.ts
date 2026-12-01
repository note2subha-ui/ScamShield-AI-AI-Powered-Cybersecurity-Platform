import { assessRisk, type RiskSeverity } from "./risk-assessment.js";

export type MessageRisk = "high" | "medium" | "low" | "inconclusive";

export type MessageIndicatorId =
  | "urgency"
  | "sensitive_request"
  | "payment_request"
  | "reward_offer"
  | "link_present"
  | "impersonation";

export type MessageIndicator = {
  id: MessageIndicatorId;
  severity: RiskSeverity;
  evidence: string;
};

export type LocalMessageAnalysis = {
  risk: MessageRisk;
  indicators: MessageIndicator[];
};

type Rule = {
  id: MessageIndicatorId;
  severity: MessageIndicator["severity"];
  pattern: RegExp;
};

const rules: Rule[] = [
  {
    id: "urgency",
    severity: "medium",
    pattern:
      /\b(?:urgent|immediately|act now|within\s+\d+\s+hours?|account.{0,20}(?:suspend|block)|suspend.{0,20}account)\b|तुरंत|तत्काल|अभी|खाता.{0,20}(?:बंद|निलंबित)|बंद होगा|এখনই|জরুরি|অ্যাকাউন্ট.{0,20}(?:বন্ধ|ব্লক)|বন্ধ হবে/i,
  },
  {
    id: "sensitive_request",
    severity: "high",
    pattern:
      /\b(?:(?:share|send|provide|enter|reply with|confirm|verify with).{0,30}(?:your\s+)?(?:otp|one.time.password|pin|password|passcode|cvv)|(?:otp|one.time.password|pin|password|passcode|cvv).{0,30}(?:share|send|provide|enter|reply|confirm|verify))\b|(?:ओटीपी|OTP|पिन|PIN|पासवर्ड|password).{0,25}(?:भेज|साझा|डाल|बताएं)|(?:भेज|साझा|डाल|बताएं).{0,25}(?:ओटीपी|OTP|पिन|PIN|पासवर्ड|password)|(?:ওটিপি|OTP|পিন|PIN|পাসওয়ার্ড|password).{0,25}(?:দিন|পাঠান|শেয়ার|লিখুন)|(?:দিন|পাঠান|শেয়ার|লিখুন).{0,25}(?:ওটিপি|OTP|পিন|PIN|পাসওয়ার্ড|password)/i,
  },
  {
    id: "payment_request",
    severity: "medium",
    pattern:
      /\b(?:pay\s+now|send\s+money|transfer\s+(?:funds|money)|processing\s+fee|payment\s+fee|upi\s+pin|refund\s+fee)\b|भुगतान.{0,20}(?:करें|भेजें)|पैसे भेज|शुल्क जमा|यूपीआई पिन|টাকা পাঠান|পেমেন্ট করুন|প্রসেসিং ফি|UPI PIN/i,
  },
  {
    id: "reward_offer",
    severity: "low",
    pattern:
      /\b(?:you(?:'|’)ve won|winner|lottery|prize|cashback|claim your reward|free gift|bonus)\b|इनाम|लॉटरी|जीत गए|पुरस्कार|উপহার|লটারি|পুরস্কার|ক্যাশব্যাক/i,
  },
  {
    id: "link_present",
    severity: "low",
    pattern: /(?:https?:\/\/|www\.)[^\s<>"']+/i,
  },
  {
    id: "impersonation",
    severity: "low",
    pattern:
      /\b(?:bank officer|customer care|official support|government department|police officer|courier support|account verification team)\b|बैंक अधिकारी|कस्टमर केयर|सरकारी विभाग|पुलिस अधिकारी|ব্যাংক কর্মকর্তা|কাস্টমার কেয়ার|সরকারি দপ্তর|পুলিশ কর্মকর্তা/i,
  },
];

export function analyzeMessage(message: string): LocalMessageAnalysis {
  const text = message.trim();
  if (!text) {
    return { risk: "inconclusive", indicators: [] };
  }

  const indicators: MessageIndicator[] = [];
  for (const rule of rules) {
    const match = rule.pattern.exec(text);
    if (match?.[0]) {
      indicators.push({
        id: rule.id,
        severity: rule.severity,
        evidence: match[0].slice(0, 160),
      });
    }
  }

  const ids = new Set(indicators.map((indicator) => indicator.id));
  const risk: MessageRisk = assessRisk(indicators, {
    insufficientInformation: text.length < 8 && indicators.length === 0,
    highWhen: () => ids.has("urgency") && ids.has("payment_request"),
  });

  return { risk, indicators };
}
