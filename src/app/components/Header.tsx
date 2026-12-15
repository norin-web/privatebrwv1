import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { nav, site } from "../content/site";
import { img } from "../utils/img";
import { Download } from "./Download";

export function Brand({ footer = false }: { footer?: boolean }) {
  return (
    <Link className={`brand${footer ? " brand--footer" : ""}`} to="/" aria-label={`${site.brand} home`}>
      <img src={img("/images/app-icon.png")} width={footer ? 44 : 36} height={footer ? 44 : 36} alt="" />
      <span>{site.brand}</span>
    </Link>
  );
}

export function Header() {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const menuButton = useRef<HTMLButtonElement>(null);

  useEffect(() => { setOpen(false); }, [location.pathname]);

  useEffect(() => {
    if (!open) return;
    const escape = (event: KeyboardEvent) => {
      if (event.key === "Escape") { setOpen(false); menuButton.current?.focus(); }
    };
    document.addEventListener("keydown", escape);
    return () => document.removeEventListener("keydown", escape);
  }, [open]);

  return (
    <header className="header">
      <div className="header-inner container">
        <Brand />
        <nav className="desktop-nav" aria-label="Main navigation">
          {nav.map(({to,label}) => <NavLink key={to} to={to} end={to === "/"}>{label}</NavLink>)}
        </nav>
        <div className="header-actions">
          <Download compact />
          <button ref={menuButton} className="menu-toggle" type="button" aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open} aria-controls="mobile-navigation" onClick={() => setOpen(v => !v)}>
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>
      {open && <nav id="mobile-navigation" className="mobile-nav container" aria-label="Mobile navigation">
        {nav.map(({to,label}) => <NavLink key={to} to={to} end={to === "/"} onClick={() => setOpen(false)}>{label}</NavLink>)}
      </nav>}
    </header>
  );
}
