import { Download } from "./Download";
import { homeContent } from "../content/site";
import { img } from "../utils/img";

export function DownloadPanel() {
  return (
    <section className="container bottom-cta">
      <div className="download-panel">
        <div className="panel-copy">
          <h2>{homeContent.ctaTitle}</h2>
          <p>{homeContent.ctaDescription}</p>
          <Download />
        </div>
        <img className="panel-icon" src={img("/images/app-icon.png")} alt="" width="256" height="256" loading="lazy" />
      </div>
    </section>
  );
}
