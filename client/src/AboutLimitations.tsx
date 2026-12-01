import { CircleHelp, ShieldCheck } from "lucide-react";
import type { TranslationKey } from "./i18n";

const sections: Array<{
  heading: TranslationKey;
  content: TranslationKey;
}> = [
  { heading: "aboutPurposeHeading", content: "aboutPurposeText" },
  { heading: "aboutToolsHeading", content: "aboutToolsText" },
  { heading: "aboutAIHeading", content: "aboutAIText" },
  { heading: "aboutPrivacyHeading", content: "aboutPrivacyText" },
  { heading: "aboutLimitsHeading", content: "aboutLimitsText" },
  { heading: "aboutReportingHeading", content: "aboutReportingText" },
];

export default function AboutLimitations({
  t,
}: {
  t: (key: TranslationKey) => string;
}) {
  return (
    <section aria-labelledby="about-heading" className="content-page">
      <div className="analyzer-heading">
        <div>
          <div className="eyebrow">
            <span className="eyebrow-mark" />
            {t("aboutEyebrow")}
          </div>
          <h1 id="about-heading">{t("about")}</h1>
          <p>{t("aboutIntro")}</p>
        </div>
        <span aria-hidden="true" className="analyzer-shield">
          <CircleHelp size={25} />
        </span>
      </div>

      <div className="about-limits-list">
        {sections.map((section) => (
          <article className="about-limit" key={section.heading}>
            <h2>{t(section.heading)}</h2>
            <p>{t(section.content)}</p>
          </article>
        ))}
      </div>

      <p className="about-disclaimer">
        <ShieldCheck aria-hidden="true" size={16} />
        {t("aboutDisclaimer")}
      </p>
    </section>
  );
}
