import { features } from "../content/site";
import { Download } from "../components/Download";
import { Phone } from "../components/Phone";
import { img } from "../utils/img";
import { DownloadPanel } from "../components/DownloadPanel";

export default function AppPage() {
  return (
    <>
      <section className="container inner-hero app-intro">
        <div>
          <h1>Meet your browser.</h1>
          <p>Explore the features of Private Browser, designed around the way you browse on iPhone.</p>
          <Download />
        </div>
        <Phone name="home.webp" alt="Private Browser home screen" eager />
      </section>
      <div className="container app-feature-list">
        {features.map((feature, index) => (
          <section className={`app-feature app-feature--${feature.key}${index % 2 ? " app-feature--reverse" : ""}`} key={feature.key}>
            <div className="app-feature-copy">
              <h2>{feature.title}</h2>
              <p>{feature.detail}</p>
              {(
                <img className="app-detail-crop" src={img(`/images/${feature.art}`)} alt={feature.alt} loading="lazy" />
              )}
            </div>
            <div className="app-feature-screen">
              <Phone name={feature.screen} alt={feature.fullAlt} />
            </div>
          </section>
        ))}
      </div>
      <DownloadPanel />
    </>
  );
}
