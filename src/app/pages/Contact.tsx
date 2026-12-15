import { useState, type FormEvent } from "react";
import { site } from "../content/site";
import { Link } from "react-router-dom";
import { Mail } from "lucide-react";

export default function Contact() {
  const [draftOpened, setDraftOpened] = useState(false);
  function openDraft(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const subject = String(data.get("subject") ?? "Private Browser support");
    const body = `${data.get("message")}\n\nFrom: ${data.get("name")}\nEmail: ${data.get("email")}`;
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setDraftOpened(true);
  }
  return (
    <section className="container contact-page">
      <div className="contact-intro">
        <h1>Contact</h1>
        <p>Have a question about Private Browser or feedback about the app? Send us a message.</p>
        <a className="contact-address" href={`mailto:${site.email}`}><Mail size={22} strokeWidth={1.6} />{site.email}</a>
        <p className="contact-hint">Looking for a quick answer? <Link to="/support">Visit Support</Link>.</p>
      </div>
      <form className="contact-form" onSubmit={openDraft}>
        <div className="form-row">
          <label>Name <input name="name" autoComplete="name" required maxLength={100} /></label>
          <label>Email <input name="email" type="email" autoComplete="email" required maxLength={254} /></label>
        </div>
        <label>Subject
          <select name="subject" defaultValue="App support">
            <option>App support</option><option>Report an issue</option><option>Feedback</option><option>Other question</option>
          </select>
        </label>
        <label>Message <textarea name="message" rows={6} required maxLength={3000} /></label>
        <div className="form-bottom">
          <button className="download" type="submit">Open email draft</button>
          <p>This opens your email app so you can review and send the message.</p>
        </div>
        {draftOpened && <p className="form-status" role="status">If your email app did not open, email us directly at {site.email}.</p>}
      </form>
    </section>
  );
}
