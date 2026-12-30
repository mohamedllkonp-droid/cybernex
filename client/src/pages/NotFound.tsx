import { Button } from "@/components/ui/button";
import { AlertCircle, Home } from "lucide-react";
import { useEffect } from "react";
import { useLocation } from "wouter";
import { useLanguage } from "@/contexts/LanguageContext";

const NOT_FOUND_PATH = "/404";

export default function NotFound() {
  const [, setLocation] = useLocation();
  const { locale, direction } = useLanguage();
  const isArabic = locale === "ar";

  useEffect(() => {
    const robots = document.createElement("meta");
    robots.name = "robots";
    robots.content = "noindex";
    document.head.appendChild(robots);
    document.title = isArabic ? "الصفحة غير موجودة | MUHAMMAD AL-FATIH" : "Page not found | MUHAMMAD AL-FATIH";
    if (window.location.pathname.replace(/\/$/, "") !== NOT_FOUND_PATH) {
      window.location.replace(NOT_FOUND_PATH);
    }
    return () => robots.remove();
  }, [isArabic]);

  return <main className="site-shell not-found-page" dir={direction}>
    <div className="not-found-card">
      <div className="not-found-mark"><AlertCircle size={28}/></div>
      <p className="eyebrow"><span className="eyebrow-dot"/>MUHAMMAD AL-FATIH / 404</p>
      <h1>404</h1>
      <h2>{isArabic ? "الصفحة غير موجودة" : "Page not found"}</h2>
      <p>{isArabic ? "الرابط الذي فتحته غير متاح. ارجع إلى الصفحة الرئيسية لمتابعة الاستكشاف." : "The link you opened is unavailable. Return to the home page to continue exploring."}</p>
      <Button onClick={() => setLocation("/")} className="not-found-button"><Home size={16}/>{isArabic ? "العودة للرئيسية" : "Back to home"}</Button>
    </div>
  </main>;
}
