import ScrollReveal from './ScrollReveal';
import CTAButton from './CTAButton';

export default function ServiceRow({ service, index }) {
  // If the index is odd (1, 3, 5), we apply the reversed class
  const isReversed = index % 2 !== 0;

  return (
    <ScrollReveal>
      <div className={`service-row ${isReversed ? 'reversed' : ''}`}>
        
        {/* Text Content Column */}
        <div className="service-row-content">
          <h2>{service.name}</h2>
          <p>{service.description}</p>
          
          {/* Secondary minimal CTA link referencing the main CTAButton component */}
          <div className="service-row-action">
            <CTAButton className="secondary-cta" />
          </div>
        </div>

        {/* Image Column */}
        <div className="service-row-image">
          <img 
            src={service.graphicUrl} 
            alt={`${service.name} illustration`} 
            loading="lazy" 
          />
        </div>
        
      </div>
    </ScrollReveal>
  );
}