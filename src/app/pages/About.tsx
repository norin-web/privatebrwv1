import { Link } from "react-router-dom";
import { site } from "../content/site";
import { Phone } from "../components/Phone";
import { Download } from "../components/Download";

export default function About() {
  return (
    <>
      <section className="container about-intro">
        <div className="about-heading">
          <h1>About Private Browser</h1>
          <p>A privacy-oriented browser built around simple controls for everyday web browsing.</p>
        </div>
        <div className="about-product">
          <Phone name="controls.webp" alt="Private Browser home screen with browsing controls" eager />
          <Phone name="bookmarks.webp" alt="Private Browser bookmarks list" eager />
        </div>
      </section>
      <section className="container about-story">
        <h2>A familiar way to explore</h2>
        <div>
          <p>Private Browser brings together private browsing, built-in ad blocking, tab management, and bookmarks in one iPhone app. Its interface keeps those features close while you move around the web.</p>
          {site.operator && <p>Private Browser is provided by {site.operator}.</p>}
          <p>For questions about the app, visit <Link to="/support">Support</Link> or reach out to us directly at <a href={`mailto:${site.email}`}>{site.email}</a>.</p>
          <Download />
        </div>
      </section>
    </>
  );
}
