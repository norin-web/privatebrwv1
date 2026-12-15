import { Download } from "./Download";
import { Phone } from "./Phone";
import { homeContent } from "../content/site";

export function DownloadPanel() {
  return (
    <section className="container bottom-cta">
      <div className="download-panel">
        <div className="panel-copy">
          <h2>{homeContent.ctaTitle}</h2>
          <p>{homeContent.ctaDescription}</p>
          <Download />
        </div>
        <div className="panel-product">
          <Phone name="home.webp" alt="Private Browser home screen" />
        </div>
      </div>
    </section>
  );
}
