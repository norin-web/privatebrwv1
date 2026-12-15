import { Link } from "react-router-dom";
import { Check } from "lucide-react";
import { Download } from "../components/Download";
import { Phone } from "../components/Phone";
import { Faq } from "../components/Faq";
import { DownloadPanel } from "../components/DownloadPanel";
import { features, homeContent } from "../content/site";
import { img } from "../utils/img";

function FeatureCards() {
  return (
    <section className="container features-section" id="features">
      <div className="section-heading center">
        <h2>{homeContent.featuresTitle}</h2>
        <p>{homeContent.featuresDescription}</p>
      </div>
      <div className="feature-grid">
        {features.map(feature => <article key={feature.key} className={`feature-card feature-card--${feature.key}`}>
          <div className="feature-art">
            <img className="feature-crop" src={img(`/images/${feature.art}`)} alt={feature.alt} loading="lazy" decoding="async" />
          </div>
          <div className="feature-copy">
            <h3>{feature.title}</h3>
            <p>{feature.description}</p>
          </div>
        </article>)}
      </div>
    </section>
  );
}

function WideFeature({ reverse, title, description, points, screen, alt, crop, cropAlt }: {
  reverse?: boolean; title: string; description: string; points: string[]; screen: string; alt: string; crop?: string; cropAlt?: string;
}) {
  return (
    <article className={`wide-feature${reverse ? " wide-feature--reverse" : ""}`}>
      <div className="wide-visual">
        <div className="wide-screen">
          <Phone name={screen} alt={alt} />
          {crop && <img className="mode-detail" src={img(`/images/${crop}`)} alt={cropAlt || ""} loading="lazy" decoding="async" />}
        </div>
      </div>
      <div className="wide-copy">
        <h2>{title}</h2>
        <p>{description}</p>
        <ul className="point-list">
          {points.map(point => <li key={point}><Check size={19} strokeWidth={1.8} aria-hidden="true" />{point}</li>)}
        </ul>
        <Link className="text-link" to="/app">Explore the app</Link>
      </div>
    </article>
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
            <Phone name="home.webp" className="hero-side hero-side--left" alt="" eager />
            <Phone name="controls.webp" className="hero-main" alt="Private Browser home screen with browsing controls and favorites" eager />
            <Phone name="bookmarks.webp" className="hero-side hero-side--right" alt="" eager />
          </div>
        </div>
      </section>
      <FeatureCards />
      <section className="container detail-section" aria-label="Explore browser tools">
        <WideFeature title={homeContent.privateTitle} description={homeContent.privateBody}
          points={homeContent.privatePoints} screen={features[0].screen} alt={features[0].fullAlt} crop={features[0].art} cropAlt={features[0].alt} />
        <WideFeature reverse title={homeContent.tabsTitle} description={homeContent.tabsBody}
          points={homeContent.tabsPoints} screen="bookmarks.webp" alt="Private Browser bookmarks list" crop={features[3].art} cropAlt={features[3].alt} />
      </section>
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
