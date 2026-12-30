import { useEffect, useState, type FormEvent, type ReactNode } from "react";
import { ArrowDownLeft, ArrowLeft, ArrowRight, ArrowUpLeft, ArrowUpRight, BookOpen, Check, ChevronDown, Crosshair, Fingerprint, Globe2, LockKeyhole, Menu, Network, ScanSearch, Shield, ShieldCheck, Sparkles, Terminal, X } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { siteCopy } from "@/lib/siteCopy";
import PriceGroup from "@/components/PriceGroup";

const WHATSAPP = "https://wa.me/967782699824";
const HERO_IMAGE = "/manus-storage/public/async-images/6MmzkIMvm5NQ2EXakao6sU/image-1.webp";
const serviceIcons: LucideIcon[] = [Crosshair, ScanSearch, Network, Fingerprint, ShieldCheck, Sparkles];

function BrandMark() {
  return <span className="brand-mark" aria-hidden="true"><span>M</span><i /></span>;
}

function SectionHeading({ eyebrow, title, body, light = false }: { eyebrow: string; title: string; body?: string; light?: boolean }) {
  return <div className={`section-heading ${light ? "section-heading-light" : ""}`}><div className="eyebrow"><span className="eyebrow-dot" />{eyebrow}</div><h2>{title.split("\n").map((line, index) => <span key={line + index}>{line}{index < title.split("\n").length - 1 && <br />}</span>)}</h2>{body && <p>{body}</p>}</div>;
}

function ArrowLink({ children, href, onClick }: { children: ReactNode; href?: string; onClick?: () => void }) {
  const { direction } = useLanguage();
  const Icon = direction === "rtl" ? ArrowUpLeft : ArrowUpRight;
  return href ? <a className="arrow-link" href={href}>{children}<Icon size={16} strokeWidth={1.7} /></a> : <button className="arrow-link" type="button" onClick={onClick}>{children}<Icon size={16} strokeWidth={1.7} /></button>;
}

export default function Home() {
  const { locale, toggleLocale, direction } = useLanguage();
  const t = siteCopy[locale];
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeService, setActiveService] = useState("");
  const [requestReady, setRequestReady] = useState(false);
  const [formError, setFormError] = useState(false);
  const isRTL = direction === "rtl";
  const Go = isRTL ? ArrowLeft : ArrowRight;

  useEffect(() => {
    document.title = locale === "ar" ? "MUHAMMAD AL-FATIH | الأمن السيبراني المسؤول" : "MUHAMMAD AL-FATIH | Responsible Cybersecurity";
    const description = locale === "ar"
      ? "خدمات أمن سيبراني وتدريب متخصص بتفويض واضح ونطاق محدد. اكتشف خدمات الفاتح التعليمية والأمنية."
      : "Cybersecurity services and learning with clear authorization and defined scope. Explore Al-Fatih security and education.";
    let meta = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    if (!meta) { meta = document.createElement("meta"); meta.name = "description"; document.head.appendChild(meta); }
    meta.content = description;
    const ogTitle = document.querySelector<HTMLMetaElement>('meta[property="og:title"]');
    if (ogTitle) ogTitle.content = document.title;
    const ogDescription = document.querySelector<HTMLMetaElement>('meta[property="og:description"]');
    if (ogDescription) ogDescription.content = description;
  }, [locale]);

  const resolveService = (value: string) => {
    const v = value.toLowerCase();
    const options = t.contact.serviceOptions;
    if (/training|course|تدريب|دورة|linux|أساسيات/.test(v)) return options[7];
    if (/penet|اختراق/.test(v)) return options[2];
    if (/network|شبك/.test(v)) return options[3];
    if (/audit|تدقيق/.test(v)) return options[4];
    if (/vulnerab|ثغر/.test(v)) return options[5];
    if (/consult|استشار/.test(v)) return options[6];
    return options[1];
  };

  useEffect(() => {
    if (activeService) {
      const localized = resolveService(activeService);
      if (localized !== activeService) setActiveService(localized);
    }
  }, [locale]);

  const moveToRequest = (service = "") => {
    if (service) setActiveService(resolveService(service));
    setMenuOpen(false);
    window.setTimeout(() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth", block: "start" }), 30);
  };

  const navItems = [
    [t.nav.about, "#about"], [t.nav.services, "#services"], [t.nav.academy, "#academy"], [t.nav.insights, "#insights"], [t.nav.pricing, "#pricing"],
  ];

  const submitRequest = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;
    const data = new FormData(form);
    if (!data.get("authorization")) { setFormError(true); return; }
    setFormError(false);
    const fields = [
      [t.contact.name, data.get("name")], [t.contact.email, data.get("email")], [t.contact.phone, data.get("phone")],
      [t.contact.country, data.get("country")], [t.contact.service, data.get("service")], [t.contact.package, data.get("package")],
      [t.contact.url, data.get("url")], [t.contact.date, data.get("date")], [t.contact.message, data.get("message")],
    ].filter(([, value]) => typeof value === "string" && value.trim());
    const message = `${locale === "ar" ? "طلب استفسار أمني — MUHAMMAD AL-FATIH" : "Security service inquiry — MUHAMMAD AL-FATIH"}\n\n${fields.map(([label, value]) => `${label}: ${value}`).join("\n")}\n\n${t.contact.consent}`;
    window.open(`${WHATSAPP}?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
    setRequestReady(true);
  };

  return <div className="site-shell" dir={direction}>
    <div className="topline"><span><span className="topline-pulse" />{t.hero.scope}</span><span className="topline-right"><Globe2 size={13} />{locale === "ar" ? "متاحون عالميًا" : "Available worldwide"}</span></div>
    <header className="site-header">
      <a className="brand" href="#home" aria-label="MUHAMMAD AL-FATIH home"><BrandMark /><span className="brand-copy"><strong>MUHAMMAD AL-FATIH</strong><small>BEYOND THE DIGITAL FRONTIER.</small></span></a>
      <nav className="desktop-nav" aria-label={locale === "ar" ? "التنقل الرئيسي" : "Main navigation"}>{navItems.map(([label, href]) => <a key={href} href={href}>{label}</a>)}<a href="#contact">{t.nav.contact}</a></nav>
      <div className="header-actions"><button className="language-toggle" type="button" onClick={toggleLocale} aria-label={locale === "ar" ? "Switch language to English" : "تغيير اللغة إلى العربية"} title={locale === "ar" ? "Switch to English" : "التبديل إلى العربية"}><Globe2 size={15} /><span>{t.nav.language}</span></button><button className="header-cta" type="button" onClick={() => moveToRequest()}>{t.nav.request}<Go size={15} /></button><button className="menu-toggle" type="button" aria-label={menuOpen ? t.nav.close : t.nav.menu} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button></div>
      {menuOpen && <nav className="mobile-nav" aria-label={locale === "ar" ? "التنقل" : "Navigation"}>{navItems.map(([label, href]) => <a key={href} href={href} onClick={() => setMenuOpen(false)}>{label}</a>)}<a href="#contact" onClick={() => setMenuOpen(false)}>{t.nav.contact}</a><button onClick={toggleLocale} type="button"><Globe2 size={16} />{t.nav.language}</button></nav>}
    </header>

    <main>
      <section className="hero-section" id="home">
        <div className="hero-gridline" aria-hidden="true" />
        <div className="hero-copy"><div className="eyebrow"><span className="eyebrow-dot" />{t.hero.eyebrow}</div><h1>{t.hero.title.split("\n").map((line, index) => <span key={line}>{line}{index === 0 && <br />}</span>)}</h1><p className="hero-description">{t.hero.body}</p><div className="hero-actions"><a className="button-primary" href="#services">{t.hero.primary}<Go size={17} /></a><a className="button-quiet" href="#method">{t.hero.secondary}<ChevronDown size={16} /></a></div><div className="hero-proof"><div className="proof-icon"><ShieldCheck size={16} /></div><span>{locale === "ar" ? "مصرح به · موثق · مسؤول" : "Authorized · Documented · Responsible"}</span></div></div>
        <div className="hero-visual"><img src={HERO_IMAGE} alt={t.hero.imageAlt} /><div className="visual-vignette" /><div className="visual-frame-corner top-left" /><div className="visual-frame-corner bottom-right" /><div className="visual-top-label"><span className="signal-dot" />{t.hero.status}<span className="visual-label-id">/ 001</span></div><div className="visual-console"><div className="console-top"><Terminal size={13} /><span>{t.hero.live}</span><span className="console-live"><i />LIVE</span></div><div className="console-row"><span>AUTHORIZATION</span><b><Check size={11} /> VERIFIED</b></div><div className="console-row"><span>ASSESSMENT SCOPE</span><b>DEFINED</b></div><div className="console-row"><span>APPROACH</span><b>DEFENSIVE</b></div></div><div className="visual-orbit orbit-one"/><div className="visual-orbit orbit-two"/><div className="visual-caption"><span>SECURITY, WITH INTENT</span><span>37° 34′ N / DIGITAL FRONTIER</span></div></div>
      </section>

      <section className="proof-strip" aria-label={locale === "ar" ? "مبادئ العمل" : "Working principles"}><div className="proof-strip-intro">{locale === "ar" ? "كل تعاون يبدأ من" : "Every engagement starts with"}</div>{t.stats.map((item, index) => <div className="proof-point" key={item.value}><span className="proof-index">{item.value}</span><span>{item.label}</span>{index < t.stats.length - 1 && <i />}</div>)}</section>

      <section className="intro-section section-pad" id="about"><div className="intro-aside"><span className="intro-aside-num">01 <span>/ 04</span></span><div className="intro-aside-line"/><span className="intro-aside-label">{t.intro.label}</span></div><div className="intro-content"><SectionHeading eyebrow={t.intro.eyebrow} title={t.intro.title} body={t.intro.body}/><a className="text-link" href="#method">{t.intro.cta}<Go size={16}/></a></div><div className="intro-emblem" aria-hidden="true"><span className="emblem-ring ring-a"/><span className="emblem-ring ring-b"/><span className="emblem-core"><BrandMark/></span><span className="emblem-cross cross-h"/><span className="emblem-cross cross-v"/><span className="emblem-caption">AF / EST. INTEGRITY</span></div></section>

      <section className="services-section section-pad" id="services"><div className="services-head"><SectionHeading eyebrow={t.services.eyebrow} title={t.services.title} body={t.services.body}/><div className="services-aside"><span className="index-label">CAPABILITIES / 06</span><p>{locale === "ar" ? "ابدأ من الخطر الذي يهمك، لا من قائمة الأدوات." : "Start with the risk that matters, not a list of tools."}</p></div></div><div className="service-grid">{t.services.cards.map((service, i) => {const Icon = serviceIcons[i]; return <article className="service-card" key={service.title}><div className="service-card-top"><span className="service-number">0{i + 1}</span><span className="service-icon"><Icon size={18} strokeWidth={1.5}/></span></div><div className="service-tag">{service.tag}</div><h3>{service.title}</h3><p>{service.body}</p><button type="button" className="service-action" onClick={() => moveToRequest(service.title)}><span>{locale === "ar" ? "ناقش الخدمة" : "Discuss this service"}</span><Go size={16}/></button></article>;})}</div><div className="scope-ribbon"><span className="scope-ribbon-icon"><LockKeyhole size={15}/></span><p>{locale === "ar" ? <>لا وصول غير مصرح به، ولا اختبار خارج التفويض. <strong>نحدد النطاق قبل أن نبدأ.</strong></> : <>No unauthorized access and no testing outside permission. <strong>We define scope before we begin.</strong></>}</p><span className="scope-ribbon-mark">AF / 001</span></div></section>

      <section className="method-section section-pad" id="method"><div className="method-heading"><SectionHeading eyebrow={t.method.eyebrow} title={t.method.title} body={t.method.body}/><span className="method-index">PROTOCOL<br/>/ 01—04</span></div><div className="method-steps">{t.method.steps.map((step, index) => <article className="method-step" key={step.n}><div className="method-step-head"><span>{step.n}</span><span className="method-step-mark">{index === 0 ? <Shield size={15}/> : index === 1 ? <ScanSearch size={15}/> : index === 2 ? <BookOpen size={15}/> : <Check size={15}/>}</span></div><h3>{step.title}</h3><p>{step.body}</p><div className="step-line"><i style={{ width: `${(index + 1) * 25}%` }}/></div></article>)}</div><div className="method-note"><span className="signal-dot"/><span>{t.method.note}</span></div></section>

      <section className="academy-section section-pad" id="academy"><div className="academy-copy"><SectionHeading eyebrow={t.academy.eyebrow} title={t.academy.title} body={t.academy.body}/><button className="text-link" type="button" onClick={() => moveToRequest(locale === "ar" ? "تدريب" : "Training")}>{t.academy.cta}<Go size={16}/></button><div className="academy-orbit" aria-hidden="true"><div className="academy-orbit-inner"><BookOpen size={25}/></div><span className="orbit-node node-a"/><span className="orbit-node node-b"/><span className="orbit-node node-c"/></div></div><div className="academy-tracks">{t.academy.tracks.map((track, index) => <button className="track-card" type="button" key={track.title} onClick={() => moveToRequest(track.title)}><span className="track-count">0{index + 1}</span><div className="track-body"><span className="track-level">{track.level}</span><h3>{track.title}</h3><p>{track.body}</p></div><span className="track-arrow"><Go size={17}/></span></button>)}</div></section>

      <section className="insights-section section-pad" id="insights"><div className="insights-copy"><SectionHeading eyebrow={t.insights.eyebrow} title={t.insights.title} body={t.insights.body}/><a className="text-link" href="#academy">{t.insights.cta}<Go size={16}/></a></div><div className="insights-panel"><div className="insights-panel-top"><span><span className="signal-dot"/>{locale === "ar" ? "محاور التعلّم" : "LEARNING THEMES"}</span><span>AF / NOTES</span></div><div className="insight-tags">{t.insights.tags.map((tag, i) => <div className="insight-tag" key={tag}><span>0{i + 1}</span><strong>{tag}</strong><Go size={15}/></div>)}</div><div className="insights-panel-foot"><span>{locale === "ar" ? "معرفة عملية. مسؤولية دائمة." : "Practical knowledge. Lasting responsibility."}</span><span>AF / ETHICAL SECURITY</span></div></div></section>

      <section className="pricing-section section-pad" id="pricing"><div className="pricing-heading"><SectionHeading eyebrow={t.pricing.eyebrow} title={t.pricing.title} body={t.pricing.body}/><div className="pricing-note"><span className="pricing-note-icon"><ShieldCheck size={16}/></span><p>{locale === "ar" ? "لا نَعِد بنتيجة أمنية مضمونة. تتحدد قيمة كل عمل حسب الأصول والنطاق المتفق عليه." : "No guaranteed security outcome. Each engagement is priced against the assets and agreed scope."}</p></div></div><div className="price-groups"><PriceGroup label={t.pricing.serviceLabel} items={t.pricing.items.filter(item => item.type === "service")} unit={t.pricing.unit} onSelect={moveToRequest} Arrow={Go}/><PriceGroup label={t.pricing.trainingLabel} items={t.pricing.items.filter(item => item.type === "training")} unit={t.pricing.unit} onSelect={moveToRequest} Arrow={Go}/></div><p className="pricing-fineprint">{locale === "ar" ? "الأسعار بالدولار الأمريكي · المدة والمخرجات والقيود تُحدد بعد مراجعة النطاق." : "Prices in USD · Timing, deliverables and limitations are defined after scope review."}</p></section>

      <section className="faq-section section-pad" id="faq"><div className="faq-heading"><SectionHeading eyebrow={t.faq.eyebrow} title={t.faq.title}/><div className="faq-callout"><span className="faq-callout-mark">?</span><p>{locale === "ar" ? "الوضوح قبل الالتزام." : "Clarity before commitment."}</p></div></div><div className="faq-list">{t.faq.items.map((item, index) => <details className="faq-item" key={item.q} open={index === 0}><summary><span className="faq-index">0{index + 1}</span><span>{item.q}</span><ChevronDown size={17}/></summary><p>{item.a}</p></details>)}</div></section>

      <section className="contact-section section-pad" id="contact"><div className="contact-left"><SectionHeading eyebrow={t.contact.eyebrow} title={t.contact.title} body={t.contact.body}/><div className="contact-assurance"><span><LockKeyhole size={14}/></span><div><strong>{t.contact.authorization}</strong><small>{locale === "ar" ? "لا ترسل بيانات اعتماد أو أسرار وصول." : "Never send credentials or access secrets."}</small></div></div><a className="whatsapp-link" href={WHATSAPP} target="_blank" rel="noreferrer"><span className="whatsapp-link-icon"><ArrowDownLeft size={15}/></span>{t.contact.whatsapp}<span className="whatsapp-number" dir="ltr">+967 782 699 824</span></a><div className="contact-geo"><span>{locale === "ar" ? "تفويض واضح" : "CLEAR AUTHORIZATION"}</span><i/><span>{locale === "ar" ? "نطاق محدد" : "DEFINED SCOPE"}</span><i/><span>{locale === "ar" ? "مسؤولية دائمة" : "RESPONSIBLE BY DESIGN"}</span></div></div><form className="request-form" onSubmit={submitRequest} onChange={() => { if (requestReady) setRequestReady(false); }}><div className="form-heading"><span>{locale === "ar" ? "تفاصيل الطلب" : "REQUEST DETAILS"}</span><span><i/>01 — 09</span></div><div className="form-grid"><label>{t.contact.name}<input name="name" required autoComplete="name" placeholder={locale === "ar" ? "اسمك" : "Your name"}/></label><label>{t.contact.email}<input name="email" type="email" required autoComplete="email" placeholder="you@example.com" dir="ltr"/></label><label>{t.contact.phone}<input name="phone" type="tel" required autoComplete="tel" placeholder="+967" dir="ltr"/></label><label>{t.contact.country}<input name="country" required autoComplete="country-name" placeholder={locale === "ar" ? "الدولة" : "Country"}/></label><label className="form-wide">{t.contact.service}<select name="service" required value={activeService ? activeService : ""} onChange={event => setActiveService(event.target.value)}><option value="" disabled>{t.contact.serviceOptions[0]}</option>{t.contact.serviceOptions.slice(1).map(option => <option key={option} value={option}>{option}</option>)}</select></label><label>{t.contact.package}<input name="package" placeholder={locale === "ar" ? "مثال: أساسي" : "e.g. Basic"}/></label><label>{t.contact.date}<input name="date" type="date"/></label><label className="form-wide">{t.contact.url}<input name="url" type="url" placeholder="https://example.com" dir="ltr"/></label><label className="form-wide">{t.contact.message}<textarea name="message" rows={3} required placeholder={locale === "ar" ? "ما الأصل الذي تريد حمايته؟ وما الذي تحتاج معرفته؟" : "What do you want to protect, and what would you like to know?"}/></label></div><label className="authorization-check"><input type="checkbox" name="authorization" required/><span>{t.contact.consent}</span></label>{formError && <p className="form-error" role="alert">{t.contact.required}</p>}{requestReady && <p className="form-success" role="status"><Check size={16}/>{t.contact.success}</p>}<button className="form-submit" type="submit">{t.contact.submit}<Go size={16}/></button><p className="form-privacy"><LockKeyhole size={12}/>{t.contact.privacy}</p></form></section>
    </main>

    <section className="legal-section" aria-label={locale === "ar" ? "الخصوصية والشروط" : "Privacy and terms"}>
      <article className="legal-card" id="privacy"><span className="legal-label">AF / 01</span><h2>{t.footer.privacy}</h2><p>{t.legal.privacy}</p></article>
      <article className="legal-card" id="terms"><span className="legal-label">AF / 02</span><h2>{t.footer.terms}</h2><p>{t.legal.terms}</p></article>
    </section>

    <footer className="site-footer"><div className="footer-main"><a className="brand footer-brand" href="#home"><BrandMark/><span className="brand-copy"><strong>MUHAMMAD AL-FATIH</strong><small>BEYOND THE DIGITAL FRONTIER.</small></span></a><div className="footer-promise">{t.footer.statement}<br/><span>{t.footer.description}</span></div><div className="footer-nav"><a href="#services">{t.nav.services}</a><a href="#academy">{t.nav.academy}</a><a href="#pricing">{t.nav.pricing}</a><a href="#faq">FAQ</a></div><a className="footer-top" href="#home"><span>{locale === "ar" ? "العودة للأعلى" : "BACK TO TOP"}</span><span className="footer-top-icon">↑</span></a></div><div className="footer-bottom"><span>© {new Date().getFullYear()} MUHAMMAD AL-FATIH. {t.footer.rights}</span><span>{t.footer.location}</span><div><a href="#privacy">{t.footer.privacy}</a><a href="#terms">{t.footer.terms}</a><button type="button" onClick={toggleLocale}>{t.nav.language}</button></div></div></footer>
  </div>;
}
