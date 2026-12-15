import { site } from "../content/site";
import { img } from "../utils/img";

export function Download({ compact = false }: { compact?: boolean }) {
  return (
    <a className={`download${compact ? " download--compact" : ""}`} href={site.appUrl}>
      {!compact && <img className="apple-mark" src={img("/images/apple-mark.webp")} alt="" width="17" height="22" />}
      <span>{compact ? "Download" : "Download for iPhone"}</span>
    </a>
  );
}
