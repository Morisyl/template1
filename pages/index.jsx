import Head from 'next/head';
import Link from 'next/link';
import siteData from '../data/data.json';

// Components
import Header from '../components/Header';
import Footer from '../components/Footer';
import CTAButton from '../components/CTAButton';
import ScrollReveal from '../components/ScrollReveal';
import ServiceCard from '../components/ServiceCard';

// Using getStaticProps ensures the page is pre-rendered at build time, 
// making it incredibly fast and cheap to host on Netlify/Vercel.
export async function getStaticProps() {
  return {
    props: {
      site: siteData.site,
      home: siteData.home,
      services: siteData.services.list
    }
  };
}

export default function Home({ site, home, services }) {
  return (
    <>
      <Head>
        <title>{site.logoText} | Home</title>
        <meta name="description" content={home.heroSubtext} />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <Header />

      <main>
        {/* ================= HERO SECTION ================= */}
        <section className="section hero-section">
          <div className="container hero-grid">
            <ScrollReveal className="hero-content">
              <h1>{home.heroHeadline}</h1>
              <p>{home.heroSubtext}</p>
              <div className="hero-action">
                <CTAButton />
              </div>
            </ScrollReveal>

            <ScrollReveal delay={200} className="hero-image-wrapper">
              <img 
                src={home.heroGraphicUrl} 
                alt="Main presentation graphic" 
                // Native img tag handles GIFs perfectly
              />
            </ScrollReveal>
          </div>
        </section>

        {/* ================= VALIDATION BANNER ================= */}
        <section className="section validation-section">
          <div className="container">
            <div className="validation-banner">
              {home.validation.map((item, index) => (
                <ScrollReveal 
                  key={index} 
                  delay={index * 150} 
                  className="validation-item"
                >
                  <div className="validation-icon">
                    <img src={item.graphicUrl} alt={item.label} loading="lazy" />
                  </div>
                  <span>{item.label}</span>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>

        {/* ================= ABOUT US PREVIEW ================= */}
        <section className="section about-preview-section">
          <div className="container">
            <ScrollReveal className="about-preview-box">
              <div className="about-preview-content">
                <h2>{home.aboutPreview.heading}</h2>
                <p>{home.aboutPreview.content}</p>
                <Link href="/about" className="read-more-link">
                  Read more &rarr;
                </Link>
              </div>
              <div className="about-preview-image">
                <img 
                  src={home.aboutPreview.imageUrl} 
                  alt="About Us summary" 
                  loading="lazy" 
                />
              </div>
            </ScrollReveal>
          </div>
        </section>

        {/* ================= SERVICES PREVIEW STRIP ================= */}
        <section className="section services-preview-section">
          <div className="container">
            <ScrollReveal>
              <h2 className="section-title">Our Services</h2>
            </ScrollReveal>
            
            {/* The CSS for this scroll container was provided in ServiceCard.jsx */}
            <div className="services-scroll-container">
              {services.map((service, index) => (
                <ScrollReveal key={service.id} delay={index * 100}>
                  <ServiceCard service={service} />
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}