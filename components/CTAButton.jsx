import Link from 'next/link';
import siteData from '../data/data.json';

export default function CTAButton({ className = '' }) {
  // Extract the button label from the JSON CDN
  const { ctaLabel } = siteData.site;

  return (
    <Link href="#contact" className={`cta-button ${className}`}>
      {ctaLabel}
    </Link>
  );
}