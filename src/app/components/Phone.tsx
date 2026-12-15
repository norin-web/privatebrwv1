import { img } from "../utils/img";

export function Phone({ name, alt, className = "", eager = false }: { name: string; alt: string; className?: string; eager?: boolean }) {
  return <img className={`phone ${className}`} src={img(`/images/${name}`)} alt={alt} width="600" height="1234"
    loading={eager ? "eager" : "lazy"} decoding="async" />;
}
