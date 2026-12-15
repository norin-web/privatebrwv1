import { ChevronDown } from "lucide-react";
import { faq } from "../content/site";

export function Faq({ limit }: { limit?: number }) {
  return (
    <div className="faq">
      {faq.slice(0, limit ?? faq.length).map(({question, answer}) => (
        <details key={question} className="faq-item">
          <summary>{question}<ChevronDown size={22} strokeWidth={1.6} aria-hidden="true" /></summary>
          <p>{answer}</p>
        </details>
      ))}
    </div>
  );
}
