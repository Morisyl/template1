import Head from 'next/head';
import siteData from '../data/data.json';

// Components
import Header from '../components/Header';
import Footer from '../components/Footer';
import CTAButton from '../components/CTAButton';
import ScrollReveal from '../components/ScrollReveal';
import ServiceRow from '../components/ServiceRow';

export async function getStaticProps() {
  return {
    props: {
      site: siteData.site,
      services: siteData.services
    }
  };
}

export default function Services({ site, services }) {
  return (
    <>
      <Head>
        <title>{site.logoText} | {services.pageTitle}</title>
        {/* Generates a dynamic SEO description based on your first service */}
        <meta 
          name="description" 
          content={`Explore our services including ${services.list[0]?.name}. ${site.footerTagline}`} 
        />
      </Head>

      <Header />

      <main className="services-page">
        
        {/* ================= PAGE HERO ================= */}
        <section className="section services-hero">
          <div className="container">
            <ScrollReveal className="services-hero-layout">
              <h1>{services.pageTitle}</h1>
              <CTAButton />
            </ScrollReveal>
          </div>
        </section>

        {/* ================= SERVICES FEED ================= */}
        <section className="section services-feed-section pt-0">
          <div className="container">
            <div className="services-feed">
              {services.list.map((service, index) => (
                <ServiceRow 
                  key={service.id} 
                  service={service} 
                  index={index} 
                />
              ))}
            </div>
          </div>
        </section>

      </main>

      <Footer />
    </>
  );
}