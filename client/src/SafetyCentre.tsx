import { ExternalLink, LifeBuoy } from "lucide-react";
import type { TranslationKey } from "./i18n";

type Props = {
  t: (key: TranslationKey) => string;
};

const guidance: Array<{
  title: TranslationKey;
  description: TranslationKey;
}> = [
  { title: "safetyBankTitle", description: "safetyBankText" },
  { title: "safetyUPITitle", description: "safetyUPIText" },
  { title: "safetyKYCTitle", description: "safetyKYCText" },
  { title: "safetyLotteryTitle", description: "safetyLotteryText" },
  { title: "safetyJobTitle", description: "safetyJobText" },
  { title: "safetyInvestmentTitle", description: "safetyInvestmentText" },
  { title: "safetyQRTitle", description: "safetyQRText" },
  { title: "safetyPhishingTitle", description: "safetyPhishingText" },
  { title: "safetyRemoteTitle", description: "safetyRemoteText" },
  { title: "safetyIdentityTitle", description: "safetyIdentityText" },
];

export default function SafetyCentre({ t }: Props) {
  return (
    <section aria-labelledby="safety-heading" className="content-page">
      <div className="analyzer-heading">
        <div>
          <div className="eyebrow">
            <span className="eyebrow-mark" />
            {t("safetyEyebrow")}
          </div>
          <h1 id="safety-heading">{t("safety")}</h1>
          <p>{t("safetyIntro")}</p>
        </div>
        <span aria-hidden="true" className="analyzer-shield">
          <LifeBuoy size={25} />
        </span>
      </div>

      <div className="safety-resource-grid">
        {guidance.map((item) => (
          <article className="safety-resource" key={item.title}>
            <h2>{t(item.title)}</h2>
            <p>{t(item.description)}</p>
          </article>
        ))}
        <article className="safety-resource safety-reporting">
          <h2>{t("safetyReportingTitle")}</h2>
          <p>{t("safetyReportingText")}</p>
          <a
            href="https://www.cybercrime.gov.in"
            rel="noopener noreferrer"
            target="_blank"
          >
            {t("safetyOfficialPortal")}
            <ExternalLink aria-hidden="true" size={14} />
          </a>
          <p className="safety-resource-note">{t("safetyOfficialNote")}</p>
        </article>
      </div>
    </section>
  );
}
