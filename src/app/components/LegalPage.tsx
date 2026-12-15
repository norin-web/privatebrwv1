import { Link } from "react-router-dom";
import { legalDocuments } from "../content/legal";
import { site } from "../content/site";

export default function LegalPage({ document }: { document: keyof typeof legalDocuments }) {
  const legal = legalDocuments[document];
  return (
    <article className="container legal-page">
      <header className="legal-heading">
        <Link to="/">{site.brand}</Link>
        <h1>{legal.title}</h1>
      </header>
      <div className="legal-text">
        {legal.body.split(/\n\n+/).map((part, i) => {
          if (part.startsWith("## ")) return <h2 key={i}>{part.slice(3)}</h2>;
          if (part.endsWith(site.email)) {
            return <p key={i}>{part.slice(0, -site.email.length)}<a href={`mailto:${site.email}`}>{site.email}</a></p>;
          }
          return <p key={i}>{part}</p>;
        })}
      </div>
    </article>
  );
}
