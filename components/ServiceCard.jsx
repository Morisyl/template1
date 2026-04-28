import Link from 'next/link';

export default function ServiceCard({ service }) {
  return (
    <Link href="/services" className="service-card">
      <div className="service-card-image">
        <img 
          src={service.graphicUrl} 
          alt={service.name} 
          loading="lazy" 
        />
      </div>
      <div className="service-card-content">
        <h3>{service.name}</h3>
        {/* The line-clamp class ensures uniform card heights */}
        <p className="line-clamp">{service.description}</p>
      </div>
    </Link>
  );
}