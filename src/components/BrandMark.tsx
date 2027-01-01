import Image from "next/image";

export function BrandMark() {
  return <span className="brand-lockup">
    <Image src="/images/products/cia-label-badge.webp" alt="" width={39} height={48} />
    <span><span className="brand-name">Cia Natural</span><span className="brand-place">Uli Campus</span></span>
  </span>;
}

