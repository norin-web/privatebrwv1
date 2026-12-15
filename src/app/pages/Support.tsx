import { Link } from "react-router-dom";
import { Faq } from "../components/Faq";
import { site } from "../content/site";
import { Mail } from "lucide-react";

export default function Support() {
  return (
    <section className="container support-page">
      <div className="page-heading center">
        <h1>Support</h1>
        <p>Find answers to common questions about using Private Browser.</p>
      </div>
      <div className="support-layout">
        <div>
          <h2>Frequently asked questions</h2>
          <Faq />
        </div>
        <aside className="support-contact">
          <Mail size={28} strokeWidth={1.6} aria-hidden="true" />
          <h2>Need more help?</h2>
          <p>Send us a message if you have a question or want to report an issue.</p>
          <a className="support-email" href={`mailto:${site.email}`}>{site.email}</a>
          <Link className="download" to="/contact">Contact us</Link>
        </aside>
      </div>
    </section>
  );
}
