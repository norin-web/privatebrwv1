import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { Header } from "./components/Header";
import { Footer } from "./components/Footer";
import { site } from "./content/site";

const titles: Record<string, string> = {
  "/": "Web Browser for iPhone",
  "/app": "App",
  "/about": "About",
  "/support": "Support",
  "/contact": "Contact",
  "/feedback": "Contact",
  "/privacy": "Privacy Policy",
  "/terms": "Terms of Use",
};

export default function Root() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    const normalized = pathname.length > 1 ? pathname.replace(/\/$/, "") : pathname;
    document.title = `${site.brand} — ${titles[normalized] || "Page not found"}`;
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView();
    else window.scrollTo(0, 0);
  }, [pathname, hash]);

  return (
    <>
      <a href="#main" className="skip-link" onClick={event => {
        event.preventDefault();
        const main = document.getElementById("main");
        main?.focus({ preventScroll: true });
        main?.scrollIntoView();
      }}>Skip to content</a>
      <Header />
      <main id="main" tabIndex={-1}><Outlet /></main>
      <Footer />
    </>
  );
}
