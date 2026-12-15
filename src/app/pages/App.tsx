import { features, screens } from "../content/site";
import { Download } from "../components/Download";
import { Phone } from "../components/Phone";
import { DownloadPanel } from "../components/DownloadPanel";

export default function AppPage() {
  return (
    <>
      <section className="container inner-hero app-intro">
        <div>
          <h1>Meet your browser.</h1>
          <p>Explore the web with private browsing and straightforward controls, designed for your iPhone.</p>
          <Download />
        </div>
        <Phone {...screens.browse} eager />
      </section>
      <section className="container app-feature-list" aria-label="Browser features">
        {features.map(feature => (
          <article key={feature.key} className="app-feature">
            <h2>{feature.title}</h2>
            <p>{feature.description}</p>
          </article>
        ))}
      </section>
      <DownloadPanel />
    </>
  );
}
