import { Link } from "react-router-dom";
import { legalDocuments } from "../content/legal";

export default function LegalPage({ document }: { document: keyof typeof legalDocuments }) {
  const legal = legalDocuments[document];
  const body: string = legal.body;
  return (
    <article className="container legal-page">
      <header className="legal-heading">
        <Link to="/">Private Browser</Link>
        <h1>{legal.title}</h1>
      </header>
      {body.trim() ? <div className="legal-text">
        {body.split(/\n\n+/).map((part, i) => {
          if (part.startsWith("## ")) return <h2 key={i}>{part.slice(3)}</h2>;
          if (part.startsWith("### ")) return <h3 key={i}>{part.slice(4)}</h3>;
          if (part.split("\n").every(line => line.startsWith("- "))) return <ul key={i}>{part.split("\n").map((line, j) => <li key={j}>{line.slice(2)}</li>)}</ul>;
          return <p key={i}>{part}</p>;
        })}
      </div> : <div className="legal-text"><p>This document has not been published yet.</p></div>}
    </article>
  );
}
