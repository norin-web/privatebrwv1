import { Link } from "react-router-dom";
import { Download } from "../components/Download";
import { Phone } from "../components/Phone";
import { Faq } from "../components/Faq";
import { DownloadPanel } from "../components/DownloadPanel";
import { features, homeContent, screens } from "../content/site";

function FeatureCards() {
  return (
    <section className="container features-section" id="features">
      <div className="section-heading center">
        <h2>{homeContent.featuresTitle}</h2>
        <p>{homeContent.featuresDescription}</p>
      </div>
      <div className="feature-grid">
        {features.map(feature => <article key={feature.key} className={`feature-card feature-card--${feature.key}`}>
          <div className="feature-copy">
            <h3>{feature.title}</h3>
            <p>{feature.description}</p>
          </div>
        </article>)}
      </div>
      <Link className="text-link features-link" to="/app">Explore the app</Link>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="container hero-inner">
          <div className="hero-copy">
            <h1 aria-label={homeContent.title}>{homeContent.title}</h1>
            <p>{homeContent.description}</p>
            <Download />
          </div>
          <div className="hero-stage">
            <Phone {...screens.browse} className="hero-main" eager />
          </div>
        </div>
      </section>
      <FeatureCards />
      <section className="container home-faq">
        <div className="section-heading center">
          <h2>{homeContent.faqTitle}</h2>
          <p>Need more help? Visit our <Link to="/support">Support page</Link>.</p>
        </div>
        <Faq limit={5} />
      </section>
      <DownloadPanel />
    </>
  );
}
