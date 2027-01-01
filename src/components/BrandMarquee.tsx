import { BRAND } from "../data/brand";

export function BrandMarquee() {
  return <div className="brand-strip">
    <div className="shell strip-inner">
      <span>35cl &amp; 50cl bottles</span>
      <span>Keep frozen · Shake and take</span>
      <span>{BRAND.location}</span>
    </div>
  </div>;
}

