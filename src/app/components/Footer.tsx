import { Link } from "react-router-dom";
import { nav, site } from "../content/site";
import { legalDocuments } from "../content/legal";
import { Brand } from "./Header";
import { ArrowUp } from "lucide-react";

export function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-main">
          <div className="footer-brand">
            <Brand footer />
            <p>A browser for iPhone with private tabs and built-in ad blocking.</p>
          </div>
          <div className="footer-group">
            <h2>Explore</h2>
            {nav.map(link => <Link key={link.to} to={link.to}>{link.label}</Link>)}
          </div>
          <div className="footer-group">
            <h2>Help</h2>
            <Link to="/support">Support</Link>
            <Link to="/contact">Feedback</Link>
            {legalDocuments.privacy.body.trim() && <Link to="/privacy">Privacy Policy</Link>}
            {legalDocuments.terms.body.trim() && <Link to="/terms">Terms of Use</Link>}
          </div>
          <div className="footer-group footer-download">
            <h2>Get the app</h2>
            <a href={site.appUrl}>App Store</a>
            <a className="footer-email" href={`mailto:${site.email}`}>{site.email}</a>
          </div>
        </div>
        <div className="footer-base">
          <span>© {new Date().getFullYear()} {site.operator || site.brand}</span>
          <button className="back-top" type="button" onClick={() => window.scrollTo({ top: 0, behavior: "instant" })}>Back to top <ArrowUp size={16} aria-hidden="true" /></button>
        </div>
      </div>
    </footer>
  );
}
