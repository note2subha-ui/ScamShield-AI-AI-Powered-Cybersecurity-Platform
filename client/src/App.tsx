import { lazy, Suspense, useState } from "react";
import {
  ArrowUpRight,
  BookOpen,
  ChevronRight,
  CircleHelp,
  ClipboardList,
  Clock3,
  FileSearch,
  History,
  LayoutDashboard,
  LifeBuoy,
  Link2,
  Mail,
  Menu,
  Phone,
  QrCode,
  Shield,
  ShieldAlert,
  ShieldCheck,
  Siren,
  X,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import MessageAnalyzer from "./MessageAnalyzer";
import URLAnalyzer from "./URLAnalyzer";
import {
  Link,
  NavLink,
  Route,
  Routes,
  useLocation,
  useParams,
} from "react-router-dom";
import { translate, type Language, type TranslationKey } from "./i18n";

const EmailAnalyzer = lazy(() => import("./EmailAnalyzer"));
const PhoneUPIChecker = lazy(() => import("./PhoneUPIChecker"));
const QRScanner = lazy(() => import("./QRScanner"));
const CyberSafetyCheckup = lazy(() => import("./CyberSafetyCheckup"));
const FraudResponseAssistant = lazy(() => import("./FraudResponseAssistant"));
const CyberAwarenessLab = lazy(() => import("./CyberAwarenessLab"));
const AnalysisHistory = lazy(() => import("./AnalysisHistory"));
const SafetyCentre = lazy(() => import("./SafetyCentre"));
const AboutLimitations = lazy(() => import("./AboutLimitations"));

type Module = {
  id: string;
  title: TranslationKey;
  description: TranslationKey;
  icon: LucideIcon;
  group: "analysis" | "safety";
  available?: boolean;
};

const modules: Module[] = [
  {
    id: "message",
    title: "message",
    description: "messageDescription",
    icon: FileSearch,
    group: "analysis",
    available: true,
  },
  {
    id: "url",
    title: "url",
    description: "urlDescription",
    icon: Link2,
    group: "analysis",
    available: true,
  },
  {
    id: "qr",
    title: "qr",
    description: "qrDescription",
    icon: QrCode,
    group: "analysis",
    available: true,
  },
  {
    id: "email",
    title: "email",
    description: "emailDescription",
    icon: Mail,
    group: "analysis",
    available: true,
  },
  {
    id: "phone",
    title: "phone",
    description: "phoneDescription",
    icon: Phone,
    group: "analysis",
    available: true,
  },
  {
    id: "checkup",
    title: "checkup",
    description: "checkupDescription",
    icon: ShieldCheck,
    group: "safety",
    available: true,
  },
  {
    id: "emergency",
    title: "emergency",
    description: "emergencyDescription",
    icon: Siren,
    group: "safety",
    available: true,
  },
  {
    id: "lab",
    title: "lab",
    description: "labDescription",
    icon: BookOpen,
    group: "safety",
    available: true,
  },
  {
    id: "history",
    title: "history",
    description: "historyDescription",
    icon: History,
    group: "safety",
    available: true,
  },
  {
    id: "safety",
    title: "safety",
    description: "safetyDescription",
    icon: LifeBuoy,
    group: "safety",
    available: true,
  },
  {
    id: "about",
    title: "about",
    description: "aboutDescription",
    icon: CircleHelp,
    group: "safety",
    available: true,
  },
];

function App() {
  const [language, setLanguage] = useState<Language>("en");
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const t = (key: TranslationKey) => translate(language, key);
  const location = useLocation();
  const activeModuleId = location.pathname.split("/")[2];
  const activeModule = modules.find((module) => module.id === activeModuleId);
  const pageTitle = activeModule ? t(activeModule.title) : t("dashboard");

  const closeMobileNav = () => setMobileNavOpen(false);

  return (
    <div className="app-shell min-h-screen bg-slate-950 text-slate-50">
      {mobileNavOpen && (
        <button
          aria-label="Close navigation"
          className="mobile-backdrop"
          onClick={closeMobileNav}
          type="button"
        />
      )}
      <aside className={`sidebar ${mobileNavOpen ? "sidebar-open" : ""}`}>
        <div className="brand">
          <Link
            aria-label="ScamShield AI dashboard"
            className="brand-home"
            onClick={closeMobileNav}
            to="/"
          >
            <span className="brand-mark">
              <Shield aria-hidden="true" size={21} />
            </span>
            <span className="brand-name">
              ScamShield<span>AI</span>
              <small>THINK BEFORE YOU CLICK</small>
            </span>
          </Link>
          <button
            aria-label="Close navigation"
            className="mobile-close"
            onClick={(event) => {
              event.preventDefault();
              event.stopPropagation();
              closeMobileNav();
            }}
            type="button"
          >
            <X size={18} />
          </button>
        </div>

        <nav aria-label="Main navigation" className="sidebar-nav">
          <span className="nav-section-label">{t("workspace")}</span>
          <NavLink
            className={({ isActive }) =>
              `nav-item ${isActive ? "nav-item-active" : ""}`
            }
            onClick={closeMobileNav}
            to="/"
          >
            <LayoutDashboard aria-hidden="true" size={17} />
            {t("dashboard")}
            <span className="available-dot" title={t("available")} />
          </NavLink>
          <span className="nav-section-label nav-section-spaced">
            {t("analysis")}
          </span>
          {modules
            .filter((module) => module.group === "analysis")
            .map((module) => (
              <ModuleNavItem
                key={module.id}
                module={module}
                onNavigate={closeMobileNav}
                t={t}
              />
            ))}
          <span className="nav-section-label nav-section-spaced">
            {t("personalSafety")}
          </span>
          {modules
            .filter((module) => module.group === "safety")
            .map((module) => (
              <ModuleNavItem
                key={module.id}
                module={module}
                onNavigate={closeMobileNav}
                t={t}
              />
            ))}
        </nav>
        <div className="sidebar-bottom">
          <div className="privacy-card">
            <ShieldCheck aria-hidden="true" size={17} />
            <div>
              <strong>{t("privacy")}</strong>
              <p>{t("localData")}</p>
            </div>
          </div>
          <div className="version-label">SCAMSHIELD AI · PERSONAL SAFETY</div>
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <button
            aria-expanded={mobileNavOpen}
            aria-label="Open navigation"
            className="menu-button"
            onClick={() => setMobileNavOpen(true)}
            type="button"
          >
            <Menu size={19} />
          </button>
          <div className="topbar-context">
            <span>{t("workspace")}</span>
            <ChevronRight aria-hidden="true" size={13} />
            <strong>{pageTitle}</strong>
          </div>
          <label className="language-control">
            <span>{t("language")}</span>
            <select
              aria-label={t("language")}
              onChange={(event) => {
                if (isLanguage(event.currentTarget.value))
                  setLanguage(event.currentTarget.value);
              }}
              value={language}
            >
              <option value="en">English</option>
              <option value="hi">हिन्दी</option>
              <option value="bn">বাংলা</option>
            </select>
          </label>
        </header>
        <div className="content-wrap">
          <Suspense
            fallback={
              <div className="empty-results" role="status">
                {t("moduleLoading")}
              </div>
            }
          >
            <Routes>
              <Route element={<Dashboard t={t} />} path="/" />
              <Route
                element={<MessageAnalyzer t={t} />}
                path="/modules/message"
              />
              <Route element={<URLAnalyzer t={t} />} path="/modules/url" />
              <Route element={<QRScanner t={t} />} path="/modules/qr" />
              <Route element={<EmailAnalyzer t={t} />} path="/modules/email" />
              <Route
                element={<PhoneUPIChecker t={t} />}
                path="/modules/phone"
              />
              <Route
                element={<CyberSafetyCheckup t={t} />}
                path="/modules/checkup"
              />
              <Route
                element={<FraudResponseAssistant t={t} />}
                path="/modules/emergency"
              />
              <Route
                element={<CyberAwarenessLab t={t} />}
                path="/modules/lab"
              />
              <Route
                element={<AnalysisHistory language={language} t={t} />}
                path="/modules/history"
              />
              <Route element={<SafetyCentre t={t} />} path="/modules/safety" />
              <Route
                element={<AboutLimitations t={t} />}
                path="/modules/about"
              />
              <Route
                element={<PlannedModule t={t} />}
                path="/modules/:moduleId"
              />
              <Route element={<NotFound t={t} />} path="*" />
            </Routes>
          </Suspense>
        </div>
        <footer className="footer">
          <span>© ScamShield AI</span>
          <span>{t("noticeDescription")}</span>
        </footer>
      </main>
    </div>
  );
}

function ModuleNavItem({
  module,
  onNavigate,
  t,
}: {
  module: Module;
  onNavigate: () => void;
  t: (key: TranslationKey) => string;
}) {
  const Icon = module.icon;
  return (
    <NavLink
      className={({ isActive }) =>
        `nav-item ${isActive ? "nav-item-active" : ""}`
      }
      onClick={onNavigate}
      to={`/modules/${module.id}`}
    >
      <Icon aria-hidden="true" size={17} />
      <span className="nav-item-label">{t(module.title)}</span>
      {module.available ? (
        <span className="available-dot" title={t("available")} />
      ) : (
        <span className="planned-mark" title={t("planned")}>
          ·
        </span>
      )}
    </NavLink>
  );
}

function Dashboard({ t }: { t: (key: TranslationKey) => string }) {
  return (
    <>
      <section className="hero-panel">
        <div className="hero-copy">
          <div className="eyebrow">
            <span className="eyebrow-mark" />
            {t("tagline")}
          </div>
          <h1>{t("welcome")}</h1>
          <p>{t("introduction")}</p>
        </div>
        <div aria-hidden="true" className="hero-shield">
          <ShieldAlert size={67} strokeWidth={1.15} />
        </div>
        <div className="hero-footnote">
          <ShieldCheck aria-hidden="true" size={14} />
          {t("noMetrics")}
        </div>
      </section>

      <section aria-labelledby="modules-heading" className="modules-section">
        <div className="section-heading">
          <div>
            <h2 id="modules-heading">{t("modulesHeading")}</h2>
            <p>{t("modulesDescription")}</p>
          </div>
          <span className="phase-label">{t("phaseLabel")}</span>
        </div>
        <div className="module-grid">
          {modules.map((module) => {
            const Icon = module.icon;
            return (
              <Link
                className="module-card"
                key={module.id}
                to={`/modules/${module.id}`}
              >
                <span className="module-icon">
                  <Icon aria-hidden="true" size={18} />
                </span>
                <span className="module-card-copy">
                  <strong>{t(module.title)}</strong>
                  <span>{t(module.description)}</span>
                </span>
                <span className="module-card-meta">
                  <span
                    className={
                      module.available ? "status-available" : "status-planned"
                    }
                  >
                    {t(module.available ? "available" : "planned")}
                  </span>
                  <ArrowUpRight aria-hidden="true" size={15} />
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      <section aria-label={t("noticeTitle")} className="notice-panel">
        <span className="notice-icon">
          <ClipboardList aria-hidden="true" size={17} />
        </span>
        <div>
          <strong>{t("noticeTitle")}</strong>
          <p>{t("phaseNotice")}</p>
        </div>
      </section>
    </>
  );
}

function PlannedModule({ t }: { t: (key: TranslationKey) => string }) {
  const { moduleId } = useParams();
  const module = modules.find((item) => item.id === moduleId);
  if (!module) return <NotFound t={t} />;
  const Icon = module.icon;
  return (
    <section className="planned-page">
      <div className="eyebrow">
        <span className="eyebrow-mark" />
        {t("planned")}
      </div>
      <span className="planned-page-icon">
        <Icon aria-hidden="true" size={27} />
      </span>
      <h1>{t(module.title)}</h1>
      <p>{t("moduleStatus")}</p>
      <Link className="button-primary" to="/">
        {t("backToDashboard")} <ArrowUpRight aria-hidden="true" size={15} />
      </Link>
    </section>
  );
}

function NotFound({ t }: { t: (key: TranslationKey) => string }) {
  return (
    <section className="planned-page">
      <span className="planned-page-icon">
        <Clock3 aria-hidden="true" size={27} />
      </span>
      <h1>404</h1>
      <p>{t("notFound")}</p>
      <Link className="button-primary" to="/">
        {t("backToDashboard")}
      </Link>
    </section>
  );
}

function isLanguage(value: string): value is Language {
  return value === "en" || value === "hi" || value === "bn";
}

export default App;
